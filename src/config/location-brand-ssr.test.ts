import { spawn } from "node:child_process";
import { once } from "node:events";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { setTimeout } from "node:timers/promises";
import { expect, it } from "vitest";

const builtServer = ".output/server/index.mjs";

// The Web CI builds the Nitro server before running the suite.
it.skipIf(!existsSync(builtServer))(
  "serves the public Hochelaga route only on PPP and returns 404 on Taco",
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
    const url = `http://127.0.0.1:${address.port}/locations/sainte-catherine`;
    const locationPage = (host: string) =>
      fetch(url, {
        headers: { "X-Forwarded-Host": host },
        redirect: "manual",
        signal: AbortSignal.timeout(1_000),
      });

    try {
      let ppp: Response | undefined;
      for (let attempt = 0; attempt < 24; attempt++) {
        if (server.exitCode !== null) throw new Error("The built Nitro server exited");
        try {
          ppp = await locationPage("pppmtl.com");
          break;
        } catch {
          await setTimeout(250);
        }
      }

      expect(ppp?.status).toBe(200);
      expect((await ppp?.text())?.includes("3583 Rue Sainte-Catherine E")).toBe(true);
      for (const host of ["tacomontreal.ca", "www.tacomontreal.ca"]) {
        const taco = await locationPage(host);
        expect(taco.status).toBe(404);
        expect((await taco.text()).includes("PPP Pizzeria Sainte-Catherine E")).toBe(false);
      }
    } finally {
      server.kill();
      await stopped;
    }
  },
  15_000,
);
