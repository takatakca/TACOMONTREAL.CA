"""Pure server-side quote validation. Caller must supply fresh authenticated Clover inventory."""
def quote(item, inventory, selections, channel):
    if channel not in ("pickup", "delivery"):
        raise ValueError("invalid channel")
    live = next((x for x in inventory["items"] if x["id"] == item["cloverItemId"]), None)
    if not live or not live["available"] or live["price"] != item["basePriceCents"]:
        raise ValueError("menu changed")
    groups = {g["id"]: g for g in inventory["modifierGroups"]}
    allowed = set(live["modifierGroupIds"])
    if set(selections) - allowed:
        raise ValueError("unknown group")
    extras = 0
    notes = []
    for gid in allowed:
        g = groups[gid]
        ids = selections.get(gid, [])
        if not isinstance(ids, list) or len(ids) != len(set(ids)) or not g["min"] <= len(ids) <= g["max"]:
            raise ValueError("invalid selection count")
        choices = {m["id"]: m for m in g["modifiers"] if m["available"]}
        for mid in ids:
            if mid not in choices:
                raise ValueError("unknown or unavailable option")
            m = choices[mid]
            extras += m["price"]
            notes.append(m["name"])
    factor = 115 if channel == "pickup" else 120
    return {"name": live["name"], "price": ((live["price"] + extras)*factor+50)//100,
            "unitQty": 1, "note": " · ".join(notes)}
