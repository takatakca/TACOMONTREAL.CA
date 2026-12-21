import { spawn } from "node:child_process";
import { once } from "node:events";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { setTimeout } from "node:timers/promises";
import { expect, it } from "vitest";

const builtServer = ".output/server/index.mjs";

// The Web CI builds the Nitro server before running the suite.
it.skipIf(!existsSync(builtServer))(
  "keeps the PPP Hochelaga storefront and presence links outside Taco's public pages",
  async () => {
    const reservation = createServer();
    reservation.listen(0, "127.0.0.1");
    await once(reservation, "listening");
    const address = reservation.address();
    if (!address || typeof address === "string") throw new Error("Missing loopback address");
    await new Promise<void>((resolve, reject) =>
      reservation.close((error) => (error ? reject(error) : resolve())),
    );

    const server = spawn("node", [builtServer], {
      env: {
        PATH: process.env["PATH"],
        NODE_ENV: "production",
        NITRO_HOST: "127.0.0.1",
        NITRO_PORT: String(address.port),
      },
      stdio: "ignore",
    });
    const stopped = once(server, "close");
    const origin = `http://127.0.0.1:${address.port}`;
    const storefrontPage = (host: string, path = "/locations/sainte-catherine") =>
      fetch(origin + path, {
        headers: { "X-Forwarded-Host": host },
        redirect: "manual",
        signal: AbortSignal.timeout(1_000),
      });

    try {
      let ppp: Response | undefined;
      for (let attempt = 0; attempt < 24; attempt++) {
        if (server.exitCode !== null) throw new Error("The built Nitro server exited");
        try {
          ppp = await storefrontPage("pppmtl.com");
          break;
        } catch {
          await setTimeout(250);
        }
      }

      expect(ppp?.status).toBe(200);
      expect((await ppp?.text())?.includes("3583 Rue Sainte-Catherine E")).toBe(true);
      const pppContact = await storefrontPage("pppmtl.com", "/contact");
      expect(pppContact.status).toBe(200);
      expect((await pppContact.text()).includes("Hochelaga")).toBe(true);
      const pppAbout = await storefrontPage("pppmtl.com", "/about");
      expect(pppAbout.status).toBe(200);
      const pppAboutHtml = await pppAbout.text();
      expect(pppAboutHtml).toContain("Our Story | PPP Pizzeria Montreal");
      expect(pppAboutHtml).not.toContain("Taco Mexican — our story");


      const pppPresence = await storefrontPage("pppmtl.com", "/around-the-web");
      expect(pppPresence.status).toBe(200);
      expect((await pppPresence.text()).includes("https://www.instagram.com/ppp_pizzeria/")).toBe(
        true,
      );

      const pppNdg = await storefrontPage("pppmtl.com", "/locations/ndg");
      expect(pppNdg.status).toBe(200);
      const pppNdgBody = await pppNdg.text();
      expect(pppNdgBody).toContain("<title>PPP Pizzeria NDG");
      expect(pppNdgBody).toContain("Every day, 4:00 PM to 3:00 AM the next day");
      expect(pppNdgBody).toContain('"opens":"16:00","closes":"03:00"');
      expect(pppNdgBody.match(/<div id="location-options"[^>]*>([\s\S]*?)<\/div>/)?.[1]).toContain(
        'href="/order"',
      );

      for (const host of ["tacomontreal.ca", "www.tacomontreal.ca"]) {
        const taco = await storefrontPage(host);
        expect(taco.status).toBe(404);
        expect((await taco.text()).includes("PPP Pizzeria Sainte-Catherine E")).toBe(false);
        const contact = await storefrontPage(host, "/contact");
        expect(contact.status).toBe(200);
        expect((await contact.text()).includes("Hochelaga")).toBe(false);
        const tacoAbout = await storefrontPage(host, "/about");
        expect(tacoAbout.status).toBe(200);
        const tacoAboutHtml = await tacoAbout.text();
        expect(tacoAboutHtml).toContain("À propos | Taco Mexican");
        expect(tacoAboutHtml).not.toContain("Our Story | PPP Pizzeria Montreal");


        const presence = await storefrontPage(host, "/around-the-web");
        expect(presence.status).toBe(307);
        expect(new URL(presence.headers.get("location") ?? "", origin).pathname).toBe("/contact");

        for (const [entry, target] of [
          ["/order", "/menu"],
          ["/checkout", "/contact"],
        ]) {
          const ordering = await storefrontPage(host, entry);
          expect(ordering.status).toBe(307);
          expect(new URL(ordering.headers.get("location") ?? "", origin).pathname).toBe(target);
        }

        for (const [slug, title] of [
          ["ndg", "Taco Mexican — Notre-Dame-de-Grâce"],
          ["saint-leonard", "Taco Mexican — Saint-Léonard"],
        ]) {
          const location = await storefrontPage(host, `/locations/${slug}`);
          expect(location.status).toBe(200);
          const body = await location.text();
          expect(body).toContain(`<title>${title}</title>`);
          expect(body).toContain("Tous les jours, de 11 h à 23 h");
          expect(body).toContain('"opens":"11:00","closes":"23:00"');
          expect(body).not.toContain("Tous les jours, de 16 h à 3 h le lendemain");
          const openGraph = body.match(/<meta[^>]*property="og:title"[^>]*>/)?.[0];
          expect(openGraph).toContain(title);
          const description = body.match(/<meta[^>]*name="description"[^>]*>/)?.[0];
          expect(description).toContain(
            `Find the address, phone number and directions for ${title}.`,
          );
          expect(body).not.toMatch(/<p[^>]*>(?:The flagship PPP kitchen|La cuisine phare de PPP)/i);
          const locationOptions = body.match(
            /<div id="location-options"[^>]*>([\s\S]*?)<\/div>/,
          )?.[1];
          expect(locationOptions).toContain('href="tel:+14509994999"');
          expect(locationOptions).not.toContain('href="/order"');
          expect(body).not.toMatch(
            /<p[^>]*>(?:Taco Mexican Direct only|Taco Mexican Direct seulement)/i,
          );
        }
      }
    } finally {
      server.kill();
      await stopped;
    }
  },
  15_000,
);
