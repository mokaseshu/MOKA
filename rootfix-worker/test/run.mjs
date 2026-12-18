import worker from "../src/index.js";
import { log } from "./mocks.mjs";
const env = { GOOGLE_KEY: "g", ANTHROPIC_KEY: "a", IG_TOKEN: "t", IG_USER_ID: "1", ALLOWED_ORIGINS: "https://mokaseshu.github.io,https://rootfix.in" };
const call = (path, body, origin = "https://mokaseshu.github.io", e = env) => worker.fetch(new Request("https://rootfix-scan.workers.dev" + path, { method: "POST", headers: { origin, "content-type": "application/json" }, body: JSON.stringify(body) }), e).then(async r => [r.status, await r.json(), r.headers.get("access-control-allow-origin")]);
const ok = (c, m) => { if (!c) { console.log("FAIL", m); process.exitCode = 1; } else console.log("ok  ", m); };

let [st, f, ao] = await call("/api/find", { name: "Sri Lakshmi Bakery", city: "Guntur", maps: "https://maps.app.goo.gl/abc" });
ok(st === 200 && f.matches.length === 2 && f.matches[0].id === "PLACE_ME", "find returns matches");
ok(ao === "https://mokaseshu.github.io", "cors origin echoed");
[st] = await call("/api/find", { name: "x", city: "y" }, "https://evil.example");
ok(st === 403, "other origins refused");
[st, f] = await call("/api/find", { name: "", city: "" });
ok(st === 500 && /needed/.test(f.error), "missing fields error");

log.length = 0;
let [s1, r] = await call("/api/scan", { id: "PLACE_ME", name: "Sri Lakshmi Bakery", city: "Guntur", type: "Bakery" });
ok(s1 === 200 && r.ok, "scan ok");
const C = r.checks, ids = Object.keys(C);
console.log("checks answered:", ids.length, ids.sort().join(" "));
ok(C.A1[0] === "y" && /photos added/.test(C.A1[1]), "A1 claimed via owner photo");
ok(C.A3[0] === "y", "A3 extra categories");
ok(C.A5[0] === "p", "A5 hours, no holidays");
ok(C.C2[0] === "p" && C.C3[0] === "y", "C2 rating, C3 recent review");
ok(C.C1[0] === "n" && /average/.test(C.C1[1]), "C1 vs competitors");
ok(r.profile.rivals.length === 3 && !r.profile.rivals.some(x => x.name === "Far Away Cakes"), "rivals within 5 km, top 3");
ok(C.D1[0] === "y" && /Position 3/.test(C.D1[1]), "D1 near-me rank");
ok(C.D2[0] === "y" && C.D2[1].includes("Position 2"), "D2 city rank");
ok(C.B3[0] === "n" && /41/.test(C.B3[1]), "B3 speed");
ok(C.B6[0] === "y" && C.B8[0] === "n" && C.B9[0] === "p" && C.B10[0] === "y" && C.B12[0] === "y" && C.D8[0] === "y", "website checks");
ok(C.G6[0] === "y", "Telugu detected");
ok(C.F1[0] === "y" && C.F3[0] === "n" && C.F4[0] === "y" && C.F5[0] === "p", "instagram checks");
ok(C.C8[0] === "y" && C.D4[0] === "p" && C.D7[0] === "p", "web listings");
ok(r.profile.web.listings.every(x => /^https?:/.test(x.url)) && r.profile.web.listings.length === 2, "unsafe URLs dropped");
ok(C.A2[0] === "y" && C.A2[2] === "ai" && !C.ZZ && !C.G3, "AI checks merged, bad ids and u ignored");
ok(r.ideas.length === 2 && r.ideas[0].agent === 10 && r.ideas[0].checks.includes("E5"), "ideas passed through");
ok(r.hints.w1 === true && r.hints.a1 === false, "hints");
ok(r.summary && r.strengths.length === 2, "summary and strengths");
console.log("calls:", [...new Set(log)].length, "distinct endpoints;", log.length, "calls");

const e2 = { ...env, IG_TOKEN: "" };
[s1, r] = await call("/api/scan", { name: "New Shop", city: "Guntur", type: "Salon", insta: "@newshop" }, undefined, e2);
ok(s1 === 200 && r.profile.google === null && r.checks.A1[0] === "n", "no Google id: A1 no");
ok(r.profile.insta && r.profile.insta.error === "not connected" && !r.checks.F1, "IG not connected: F1 left for the team");
ok(r.checks.B1[0] === "n", "no website: B1 no");

const e3 = { ...env, ANTHROPIC_KEY: "" };
[s1, r] = await call("/api/scan", { id: "PLACE_ME", name: "Sri Lakshmi Bakery", city: "Guntur", type: "Bakery" }, undefined, e3);
ok(s1 === 200 && r.ideas.length === 0 && !r.profile.web && r.checks.A1, "works without Claude");
