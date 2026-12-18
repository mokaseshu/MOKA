const Q = {"A1": "Your Google profile exists and you have claimed it", "A2": "The main category is the right one for your business", "A3": "Extra categories are added for your other services", "A4": "Name, address and phone are the same on Maps, website, Instagram and JustDial", "A5": "Opening hours and holiday hours are set", "A6": "20 or more photos, with at least one from the last 30 days", "A7": "The description names your services and your area", "A8": "Your products or services are listed on the profile", "A9": "You posted on Google in the last 30 days", "A10": "Questions on your profile have answers", "B1": "You have a website", "B2": "It works well on a phone", "B3": "It loads fast on a phone (PageSpeed 70 or more)", "B4": "It shows the lock icon (HTTPS)", "B5": "The first screen says what you do, where, and for whom", "B6": "A WhatsApp or call button is visible without scrolling", "B7": "Services and prices are shown", "B8": "Photos are your own, not stock", "B9": "Each page has its own title and description", "B10": "The map and address are on the site", "B11": "The enquiry form or booking link works", "B12": "Google Analytics or Meta Pixel is installed", "C1": "You have as many Google reviews as your top 3 competitors", "C2": "Your average rating is 4.5 or higher", "C3": "You got new reviews in the last 90 days", "C4": "You reply to most reviews", "C5": "You reply within 2 days", "C6": "You reply politely to 1 to 3 star reviews", "C7": "No complaint keeps repeating in your reviews", "C8": "You have reviews on JustDial, Practo, Zomato or similar", "D1": "You show up for “[your service] near me”", "D2": "You show up for “[your service] in [your city]”", "D3": "Searching your name shows your business first", "D4": "You are listed on JustDial, IndiaMART, Sulekha or similar", "D5": "Name, address and phone match on every listing", "D6": "Your site has a page for each area you serve", "D7": "Local websites link to your site", "D8": "Your site has LocalBusiness schema", "E1": "You use a WhatsApp Business account", "E2": "The business profile has hours, address and description", "E3": "Your catalogue is set up", "E4": "Greeting and away messages are on", "E5": "You reply to enquiries within an hour", "E6": "You use quick replies and labels", "E7": "You call back every missed call", "F1": "Instagram is a business profile", "F2": "The bio says what, where, and how to contact you", "F3": "You post 12 or more times a month", "F4": "At least a third of your posts are reels", "F5": "People like and comment on your posts", "F6": "Highlights show prices, reviews and location", "F7": "Your Facebook page posted this month", "F8": "You post YouTube Shorts or videos", "F9": "Your posts look and sound like one brand", "G1": "Your main offer is clear", "G2": "Prices are visible online", "G3": "Your prices are in line with competitors", "G4": "What makes you different is written down", "G5": "Logo and colours are the same everywhere", "G6": "You post or write in Telugu or Hindi too", "G7": "You run festival or seasonal offers", "H1": "You know your top 3 competitors", "H2": "Your review count is close to theirs", "H3": "Your rating is close to theirs", "H4": "You post as often as they do", "H5": "You know if they run ads", "H6": "You know what they do that you don’t", "I1": "You keep a customer list", "I2": "You collect phone numbers", "I3": "You give repeat-customer offers", "I4": "You send WhatsApp broadcasts", "I5": "You have a loyalty or referral scheme", "I6": "You ask for feedback after a sale", "I7": "You use your billing or POS data", "J1": "You run Meta (Facebook/Instagram) ads", "J2": "You run Google ads", "J3": "Ads lead to WhatsApp or a landing page", "J4": "Your ad creatives look good", "J5": "Ads target the area around your shop", "J6": "You track cost per lead"};
const AGENTS = [[1, "Shop Scan Agent"], [2, "Root Cause Agent"], [3, "Google Profile Agent"], [4, "Review Reply Agent"], [5, "Review Request Agent"], [6, "Content Planner Agent"], [7, "Post Creator Agent"], [8, "Social Scheduler Agent"], [9, "Monthly Report Agent"], [10, "WhatsApp Receptionist Agent"], [11, "Lead Follow-up Agent"], [12, "Broadcast & Offers Agent"], [13, "Reel Script Agent"], [14, "Local SEO Agent"], [15, "Competitor Watch Agent"], [16, "Website Builder Agent"], [17, "Ads Agent"], [18, "Video Edit Agent"], [19, "Customer Insights Agent"], [20, "Loyalty & Referral Agent"]];
const PLACES = "https://places.googleapis.com/v1/";
const PSI = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
const GENERIC = new Set(["point_of_interest", "establishment", "store", "food", "health", "finance", "premise"]);
const AI_IDS = ["A2", "A4", "B5", "B7", "C7", "D5", "D6", "F2", "G1", "G2", "G3", "G4", "G7", "H6"];
const UA = "Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 Chrome/131 Mobile Safari/537.36 RootFixScan/1.0";

const clean = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
const norm = s => clean(s, 200).toLowerCase().replace(/[^a-z0-9\u0C00-\u0C7F\u0900-\u097F]/g, "");
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
const safeUrl = u => /^https?:\/\//i.test(String(u || "")) ? clean(u, 400) : "";
const normUrl = u => {
  u = clean(u, 300);
  if (!u) return "";
  if (!/^https?:\/\//i.test(u)) u = "https://" + u;
  try {
    const x = new URL(u);
    if (/^(localhost|127\.|10\.|192\.168\.|0\.|169\.254\.)/.test(x.hostname) || !x.hostname.includes(".")) return "";
    return x.href;
  } catch { return ""; }
};
const handle = h => {
  h = clean(h, 120);
  const m = h.match(/instagram\.com\/([A-Za-z0-9._]+)/i);
  if (m) h = m[1];
  h = h.replace(/^@/, "").replace(/[^A-Za-z0-9._]/g, "").slice(0, 30);
  return ["p", "reel", "reels", "explore", "accounts", "stories", "tv"].includes(h.toLowerCase()) ? "" : h;
};
const km = (a, b) => {
  const r = x => x * Math.PI / 180, dLa = r(b.latitude - a.latitude), dLo = r(b.longitude - a.longitude);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.latitude)) * Math.cos(r(b.latitude)) * Math.sin(dLo / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)) * 10) / 10;
};
const timed = (p, ms) => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(new Error("timeout")), ms); })]).finally(() => clearTimeout(t)); };
const visible = html => html
  .replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&rsquo;|&apos;/g, "'").replace(/&quot;/g, "\"").replace(/&#8377;/g, "₹")
  .replace(/\s+/g, " ").trim();

const json = (o, status, headers) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", ...headers } });

export default {
  async fetch(req, env) {
    const origin = req.headers.get("origin") || "";
    const allowed = String(env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
    const ok = !allowed.length || allowed.includes(origin);
    const cors = { "access-control-allow-origin": ok && origin ? origin : allowed[0] || "*", "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type", "access-control-max-age": "86400", vary: "origin" };
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (req.method !== "POST" || !ok) return json({ error: "Not allowed" }, 403, cors);
    let body;
    try { body = await req.json(); } catch { return json({ error: "Send JSON" }, 400, cors); }
    const path = new URL(req.url).pathname;
    try {
      if (path.endsWith("/find")) return json(await find(body, env), 200, cors);
      if (path.endsWith("/scan")) return json(await scan(body, env), 200, cors);
      return json({ error: "Not found" }, 404, cors);
    } catch (e) {
      return json({ error: clean(e && e.message || e, 300) }, 500, cors);
    }
  }
};

async function places(env, path, mask, body) {
  if (!env.GOOGLE_KEY) throw new Error("GOOGLE_KEY is not set");
  const r = await timed(fetch(PLACES + path, {
    method: body ? "POST" : "GET",
    headers: { "content-type": "application/json", "x-goog-api-key": env.GOOGLE_KEY, "x-goog-fieldmask": mask },
    body: body ? JSON.stringify(body) : undefined
  }), 15000);
  if (!r.ok) throw new Error("Places " + r.status + " " + clean(await r.text(), 200));
  return r.json();
}

async function mapsPin(link) {
  let u = clean(link, 600);
  if (!u || !/(google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\.)/i.test(u)) return null;
  if (!/^https?:/i.test(u)) u = "https://" + u;
  for (let i = 0; i < 4 && /goo\.gl/i.test(u); i++) {
    const r = await timed(fetch(u, { redirect: "manual", headers: { "user-agent": UA } }), 6000).catch(() => null);
    const loc = r && r.headers.get("location");
    if (!loc) break;
    u = new URL(loc, u).href;
  }
  const nm = u.match(/\/place\/([^/@?]+)/);
  const c = u.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) || u.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) || u.match(/[?&](?:q|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/);
  let name = "";
  if (nm) { try { name = decodeURIComponent(nm[1].replace(/\+/g, " ")); } catch { name = nm[1].replace(/\+/g, " "); } }
  if (!name && !c) return null;
  return { name: clean(name, 100), lat: c ? +c[1] : null, lng: c ? +c[2] : null };
}

async function find(b, env) {
  const name = clean(b.name, 80), city = clean(b.city, 60);
  if (!name || !city) throw new Error("Business name and city are needed");
  const pin = await mapsPin(b.maps).catch(() => null);
  const req = { textQuery: `${pin && pin.name || name} ${city}`, pageSize: 3, languageCode: "en", regionCode: "IN" };
  if (pin && pin.lat != null) req.locationBias = { circle: { center: { latitude: pin.lat, longitude: pin.lng }, radius: 500 } };
  const r = await places(env, "places:searchText", "places.id,places.displayName,places.formattedAddress,places.primaryTypeDisplayName", req);
  return { matches: (r.places || []).map(p => ({ id: p.id, name: p.displayName && p.displayName.text || "", address: p.formattedAddress || "", type: p.primaryTypeDisplayName && p.primaryTypeDisplayName.text || "" })) };
}

const DETAILS = "id,displayName,formattedAddress,location,types,primaryType,primaryTypeDisplayName,businessStatus,googleMapsUri,photos,regularOpeningHours,currentOpeningHours,nationalPhoneNumber,websiteUri,rating,userRatingCount,priceLevel,reviews,editorialSummary";
const placeDetails = (env, id) => places(env, "places/" + encodeURIComponent(id) + "?languageCode=en&regionCode=IN", DETAILS);

async function textIds(env, q, center, radius) {
  const r = await places(env, "places:searchText", "places.id", { textQuery: q, pageSize: 20, languageCode: "en", regionCode: "IN", locationBias: { circle: { center, radius } } });
  return (r.places || []).map(p => p.id);
}

async function rivals(env, q, g) {
  const r = await places(env, "places:searchText", "places.id,places.displayName,places.rating,places.userRatingCount,places.priceLevel,places.location", { textQuery: q, pageSize: 20, languageCode: "en", regionCode: "IN", locationBias: { circle: { center: g.location, radius: 3000 } } });
  const all = r.places || [];
  const list = all
    .filter(p => p.id !== g.id && p.userRatingCount && (!p.location || km(g.location, p.location) <= 5))
    .sort((a, b) => b.userRatingCount - a.userRatingCount)
    .slice(0, 3)
    .map(p => ({ name: p.displayName && p.displayName.text || "", rating: p.rating || null, reviews: p.userRatingCount || 0, price: p.priceLevel || "", km: p.location ? km(g.location, p.location) : null }));
  return { rank: all.findIndex(p => p.id === g.id), list };
}

async function readSite(u) {
  const r = await timed(fetch(u, { redirect: "follow", headers: { "user-agent": UA, accept: "text/html,*/*" } }), 15000);
  if (r.status >= 400) throw new Error("Website answered " + r.status);
  const html = (await r.text()).slice(0, 160000);
  const url = r.url || u, base = new URL(url), text = visible(html);
  const meta = n => (html.match(new RegExp(`<meta[^>]+(?:name|property)=["']${n}["'][^>]*content=["']([^"']*)`, "i")) || html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:name|property)=["']${n}["']`, "i")) || [])[1] || "";
  const tag = t => ((html.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)<\\/${t}>`, "i")) || [])[1] || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const inner = [], seen = new Set([base.pathname]);
  for (const m of html.matchAll(/<a\b[^>]*href=["']([^"'#][^"']*)["'][^>]*>([\s\S]{0,200}?)<\/a>/gi)) {
    try {
      const x = new URL(m[1], base);
      if (x.hostname === base.hostname && /^https?:$/.test(x.protocol) && !/\.(jpe?g|png|webp|gif|pdf|svg|zip|mp4)$/i.test(x.pathname) && !seen.has(x.pathname)) {
        seen.add(x.pathname);
        inner.push({ u: x.href, t: m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() });
      }
    } catch {}
    if (inner.length >= 40) break;
  }
  const titles = await Promise.all(inner.slice(0, 2).map(x => timed(fetch(x.u, { headers: { "user-agent": UA } }), 8000)
    .then(res => res.text())
    .then(h => ((h.slice(0, 60000).match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "").replace(/\s+/g, " ").trim())
    .catch(() => "")));
  const igm = html.match(/instagram\.com\/([A-Za-z0-9._]{2,30})/i);
  return {
    url, https: url.startsWith("https:"), title: tag("title"), desc: meta("description"), h1: tag("h1"),
    viewport: /<meta[^>]+name=["']viewport/i.test(html),
    tel: /href=["']tel:/i.test(html),
    wa: /(wa\.me\/|api\.whatsapp\.com|whatsapp:\/\/|web\.whatsapp\.com\/send)/i.test(html),
    waBiz: /wa\.me\/message\//i.test(html), waCat: /wa\.me\/c\//i.test(html),
    map: /(google\.[a-z.]+\/maps|maps\.google\.|goo\.gl\/maps|maps\.app\.goo\.gl)/i.test(html),
    schema: /"@type"\s*:\s*\[?\s*"(LocalBusiness|[A-Za-z]*(Store|Shop|Restaurant|Cafe|Bakery|Dentist|Physician|Clinic|MedicalBusiness|BeautySalon|HairSalon|DaySpa|AutoRepair|ProfessionalService|HomeAndConstructionBusiness|FoodEstablishment|ExerciseGym|LodgingBusiness|Hotel|School|RealEstateAgent|Pharmacy|Optician|Jeweler|Florist))"/i.test(html),
    form: /<form[\s>]/i.test(html),
    booking: /(calendly\.com|book now|book an appointment|appointment|booking)/i.test(html),
    analytics: /(googletagmanager\.com|google-analytics\.com|gtag\()/i.test(html),
    pixel: /(connect\.facebook\.net|fbq\()/i.test(html),
    gads: /AW-\d{6,}/.test(html),
    stock: (html.match(/(unsplash|pexels|shutterstock|istockphoto|freepik|pixabay|gettyimages)/i) || [])[1] || "",
    prices: /(₹\s?\d|\brs\.?\s?\d|\binr\s?\d|\d\s?\/-)/i.test(text),
    telugu: /[\u0C00-\u0C7F]/.test(text), hindi: /[\u0900-\u097F]/.test(text),
    insta: igm ? handle(igm[1]) : "",
    titles, inner: inner.slice(0, 30).map(x => x.t || x.u),
    phones: [...new Set((text.match(/(?:\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}/g) || []).map(p => p.replace(/\D/g, "").slice(-10)))].slice(0, 5),
    text: text.slice(0, 2500)
  };
}

async function speed(env, u) {
  const q = new URLSearchParams({ url: u, strategy: "mobile" });
  ["performance", "seo", "best-practices"].forEach(c => q.append("category", c));
  const fields = "lighthouseResult(categories(performance(score),seo(score)),audits(viewport(score),is-on-https(score),largest-contentful-paint(displayValue)))";
  const key = env.PSI_KEY || env.GOOGLE_KEY;
  const go = (withKey, withFields) => timed(fetch(PSI + "?" + q + (withKey && key ? "&key=" + encodeURIComponent(key) : "") + (withFields ? "&fields=" + encodeURIComponent(fields) : "")), 70000);
  let r = await go(true, true);
  if (r.status === 400) r = await go(true, false);
  if (r.status === 403) r = await go(false, true);
  if (!r.ok) throw new Error("PageSpeed " + r.status);
  const d = await r.json(), L = d.lighthouseResult || {}, A = L.audits || {}, C = L.categories || {};
  return {
    score: Math.round((C.performance && C.performance.score || 0) * 100),
    seo: Math.round((C.seo && C.seo.score || 0) * 100),
    lcp: A["largest-contentful-paint"] && A["largest-contentful-paint"].displayValue || "",
    viewport: !!(A.viewport && A.viewport.score === 1),
    https: !!(A["is-on-https"] && A["is-on-https"].score === 1)
  };
}

async function insta(env, h) {
  const f = `business_discovery.username(${h}){username,name,biography,website,followers_count,media_count,media.limit(25){caption,timestamp,media_type,media_product_type,like_count,comments_count}}`;
  const r = await timed(fetch(`https://graph.facebook.com/${env.GRAPH_VERSION || "v26.0"}/${env.IG_USER_ID}?fields=${encodeURIComponent(f)}&access_token=${encodeURIComponent(env.IG_TOKEN)}`), 15000);
  const d = await r.json().catch(() => ({}));
  const bd = d.business_discovery;
  if (!r.ok || !bd) return { handle: h, found: false, error: "not a business profile" };
  const media = bd.media && bd.media.data || [], now = Date.now(), day = 864e5;
  const recent = media.filter(m => now - Date.parse(m.timestamp) <= 30 * day);
  const eng = media.length ? media.reduce((s, m) => s + (m.like_count || 0) + (m.comments_count || 0), 0) / media.length : 0;
  const caps = media.map(m => m.caption || "").join("\n");
  return {
    handle: bd.username || h, found: true, name: bd.name || "", bio: clean(bd.biography, 300), website: bd.website || "",
    followers: bd.followers_count || 0, posts: bd.media_count || 0, posts30: recent.length,
    reelsShare: media.length ? media.filter(m => m.media_product_type === "REELS").length / media.length : 0,
    engagement: eng, engRate: bd.followers_count ? eng / bd.followers_count : 0,
    telugu: /[\u0C00-\u0C7F]/.test(caps), hindi: /[\u0900-\u097F]/.test(caps),
    captions: media.slice(0, 10).map(m => clean(m.caption, 160))
  };
}

async function claude(env, body) {
  if (!env.ANTHROPIC_KEY) throw new Error("ANTHROPIC_KEY is not set");
  let messages = body.messages, d;
  for (let i = 0; i < 3; i++) {
    const r = await timed(fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_KEY, "anthropic-version": env.ANTHROPIC_VERSION || "2023-06-01" },
      body: JSON.stringify({ model: env.MODEL || "claude-haiku-5-5", ...body, messages })
    }), 60000);
    d = await r.json();
    if (!r.ok) throw new Error("Claude " + r.status + " " + clean(d.error && d.error.message, 200));
    if (d.stop_reason !== "pause_turn") return d;
    messages = [...messages, { role: "assistant", content: d.content }];
  }
  return d;
}
const textAfterTools = d => {
  const c = d && d.content || [];
  let last = -1;
  c.forEach((b, i) => { if (/tool_result$/.test(b.type)) last = i; });
  return c.slice(last + 1).filter(b => b.type === "text").map(b => b.text).join("");
};
const parseJson = t => {
  const a = t.indexOf("{"), b = t.lastIndexOf("}");
  if (a < 0 || b <= a) return null;
  try { return JSON.parse(t.slice(a, b + 1)); } catch { return null; }
};

async function webSearch(env, name, city, type, site) {
  const prompt = `Find where the local business "${name}" (${type || "business"}) in ${city}, India appears online. Search at most twice. Return only JSON:
{"listings":[{"site":"JustDial","url":"https://..."}],"mentions":[{"site":"name of the website","url":"https://..."}],"instagram":"","facebook":"","youtube":""}
listings: its own pages on directories and apps such as JustDial, IndiaMART, Sulekha, Practo, Zomato, Swiggy, Magicpin, TripAdvisor, Lybrate, Urban Company.
mentions: other local websites, blogs or news that name it${site ? `, not ${host(site)}` : ""}.
instagram: its Instagram username, facebook and youtube: page URLs. Include only pages clearly about this exact business in ${city}. Leave a field empty if unsure.`;
  const d = await claude(env, {
    max_tokens: 1200,
    messages: [{ role: "user", content: prompt }],
    tools: [{ type: env.SEARCH_TOOL || "web_search_20250305", name: "web_search", max_uses: 2, user_location: { type: "approximate", city: clean(city, 40), country: "IN", timezone: "Asia/Kolkata" } }]
  });
  const j = parseJson(textAfterTools(d)) || {};
  const pick = a => (Array.isArray(a) ? a : []).map(x => ({ site: clean(x && x.site, 40), url: safeUrl(x && x.url) })).filter(x => x.url).slice(0, 8);
  return { listings: pick(j.listings), mentions: pick(j.mentions), instagram: handle(j.instagram), facebook: safeUrl(j.facebook), youtube: safeUrl(j.youtube) };
}

function rules(F) {
  const c = {}, g = F.g, s = F.site && !F.site.error ? F.site : null, sp = F.speed, ig = F.insta, w = F.web, rv = F.rivals || [];
  const set = (id, v, e, src) => { c[id] = [v, e, src]; };
  if (g) {
    const gname = norm(g.displayName && g.displayName.text);
    const owner = (g.photos || []).some(p => (p.authorAttributions || []).some(a => gname && norm(a.displayName) === gname));
    const setUp = g.websiteUri && g.regularOpeningHours;
    set("A1", owner || setUp ? "y" : "p", owner ? "Found on Google Maps, with photos added by the business" : setUp ? "Found on Google Maps with hours and website set" : "Found on Google Maps; it may not be claimed yet", "google");
    const extra = (g.types || []).filter(t => !GENERIC.has(t) && t !== g.primaryType);
    set("A3", extra.length >= 2 ? "y" : extra.length ? "p" : "n", extra.length ? `${extra.length} extra categor${extra.length > 1 ? "ies" : "y"} on the profile` : "Only one category set", "google");
    const special = (g.currentOpeningHours && g.currentOpeningHours.specialDays || []).length;
    set("A5", g.regularOpeningHours ? (special ? "y" : "p") : "n", g.regularOpeningHours ? (special ? "Opening and holiday hours set" : "Opening hours set; no holiday hours seen") : "No opening hours on the profile", "google");
    const ph = (g.photos || []).length;
    set("A6", ph >= 10 ? "p" : "n", ph >= 10 ? "At least 10 photos; Google doesn’t show how recent they are" : `${ph} photo${ph === 1 ? "" : "s"} on the profile`, "google");
    const r = g.rating || 0, n = g.userRatingCount || 0;
    set("C2", r >= 4.5 ? "y" : r >= 4 ? "p" : "n", n ? `Rated ${r}★ from ${n} reviews` : "No reviews yet", "google");
    const rs = (g.reviews || []).map(x => ({ t: Date.parse(x.publishTime), d: x.relativePublishTimeDescription })).filter(x => x.t).sort((a, b) => b.t - a.t);
    const age = rs.length ? (Date.now() - rs[0].t) / 864e5 : 1e9;
    set("C3", age <= 90 ? "y" : age <= 365 ? "p" : "n", rs.length ? `Newest review Google shows: ${rs[0].d || "date unknown"}` : "No reviews to date", "google");
    if (rv.length) {
      const avg = rv.reduce((a, x) => a + x.reviews, 0) / rv.length, top = Math.max(...rv.map(x => x.reviews));
      const rated = rv.filter(x => x.rating), ravg = rated.length ? rated.reduce((a, x) => a + x.rating, 0) / rated.length : 0;
      set("C1", n >= avg ? "y" : n >= avg / 2 ? "p" : "n", `You have ${n} reviews; nearby competitors average ${Math.round(avg)}`, "google");
      set("H1", "p", `Your top 3 nearby: ${rv.map(x => x.name).join(", ")}`, "google");
      set("H2", n >= top * 0.8 ? "y" : n >= top * 0.4 ? "p" : "n", `${n} reviews against ${top} for the busiest nearby`, "google");
      if (ravg && r) set("H3", r >= ravg - 0.1 ? "y" : r >= ravg - 0.4 ? "p" : "n", `${r}★ against a ${ravg.toFixed(1)}★ average nearby`, "google");
    }
    const tl = g.primaryTypeDisplayName && g.primaryTypeDisplayName.text || F.type;
    const rk = (id, i, what) => { if (i == null) return; set(id, i >= 0 && i < 3 ? "y" : i >= 3 && i < 10 ? "p" : "n", i >= 0 ? `Position ${i + 1} on Google for “${what}”` : `Not in the top 20 for “${what}”`, "google"); };
    rk("D1", F.nearRank, `${tl} near me`);
    rk("D2", F.typeRank, `${tl} in ${F.city}`);
    if (F.nameRank != null) set("D3", F.nameRank === 0 ? "y" : F.nameRank > 0 && F.nameRank < 3 ? "p" : "n", F.nameRank === 0 ? "First result when people search your name" : F.nameRank > 0 ? `Position ${F.nameRank + 1} for your own name` : "Not found when people search your name", "google");
  } else {
    ["A1", "A3", "A5", "A6", "C1", "C2", "C3", "D1", "D2", "D3"].forEach(id => set(id, "n", "No Google profile found", "google"));
  }
  if (s) {
    set("B1", "y", `Website found: ${host(s.url)}`, "site");
    set("B4", s.https ? "y" : "n", s.https ? "Uses HTTPS" : "No HTTPS lock", "site");
    set("B6", s.wa ? "y" : s.tel ? "p" : "n", s.wa ? "WhatsApp link on the page" : s.tel ? "Call link, but no WhatsApp button" : "No WhatsApp or call button", "site");
    set("B8", s.stock ? "n" : "y", s.stock ? `Stock photos from ${s.stock}` : "No stock photo sites found", "site");
    const others = s.titles.filter(Boolean), dup = others.some(t => t === s.title);
    set("B9", s.title && s.desc ? (dup ? "p" : "y") : "n", s.title && s.desc ? (dup ? "Some pages share the home page title" : "Pages have their own titles") : "Missing a page title or description", "site");
    const pin = (g && g.formattedAddress || "").match(/\b\d{6}\b/), addr = pin && s.text.includes(pin[0]);
    set("B10", s.map ? "y" : addr ? "p" : "n", s.map ? "Google map on the site" : addr ? "Address shown, no map" : "No map or address found", "site");
    set("B11", s.form || s.booking || s.wa ? "y" : "n", s.form ? "Enquiry form found" : s.booking || s.wa ? "Booking or chat link found" : "No form or booking link", "site");
    set("B12", s.analytics || s.pixel ? "y" : "n", s.analytics && s.pixel ? "Analytics and Meta Pixel found" : s.analytics ? "Google Analytics found" : s.pixel ? "Meta Pixel found" : "No Analytics or Pixel", "site");
    set("D8", s.schema ? "y" : "n", s.schema ? "LocalBusiness schema found" : "No LocalBusiness schema", "site");
    if (!sp) set("B2", s.viewport ? "p" : "n", s.viewport ? "Set up for phones; speed not measured" : "Not set up for phones", "site");
  } else {
    const why = F.site && F.site.error ? "The website didn’t open" : "No website found";
    ["B1", "B2", "B3", "B4", "B6", "B8", "B9", "B10", "B11", "B12", "D8"].forEach(id => set(id, F.site && F.site.error && id === "B1" ? "p" : "n", why, "site"));
  }
  if (sp) {
    set("B2", sp.viewport ? (sp.score >= 50 ? "y" : "p") : "n", sp.viewport ? `Set up for phones; mobile speed ${sp.score}/100` : "Not set up for phones", "speed");
    set("B3", sp.score >= 70 ? "y" : sp.score >= 50 ? "p" : "n", `Mobile speed score ${sp.score}/100${sp.lcp ? `; main content shows in ${sp.lcp}` : ""}`, "speed");
  }
  if (ig && ig.found) {
    set("F1", "y", `@${ig.handle} is a business profile`, "insta");
    set("F3", ig.posts30 >= 12 ? "y" : ig.posts30 >= 4 ? "p" : "n", `${ig.posts30} post${ig.posts30 === 1 ? "" : "s"} in the last 30 days`, "insta");
    set("F4", ig.reelsShare >= 0.33 ? "y" : ig.reelsShare > 0 ? "p" : "n", `${Math.round(ig.reelsShare * 100)}% of recent posts are reels`, "insta");
    set("F5", ig.engRate >= 0.02 ? "y" : ig.engRate >= 0.005 ? "p" : "n", `About ${Math.round(ig.engagement)} likes and comments per post, ${ig.followers} followers`, "insta");
  } else if (ig && ig.error !== "not connected") {
    set("F1", "n", `@${ig.handle} isn’t a business profile, or couldn’t be read`, "insta");
  } else if (!ig) {
    ["F1", "F3", "F4", "F5"].forEach(id => set(id, "n", "No Instagram found", "insta"));
  }
  const lang = (s && (s.telugu || s.hindi)) || (ig && ig.found && (ig.telugu || ig.hindi));
  if (s || (ig && ig.found)) set("G6", lang ? "y" : "n", lang ? "Telugu or Hindi used" : "Only English found", s ? "site" : "insta");
  if (w) {
    const L = w.listings || [], tag = x => (x.site + " " + x.url).toLowerCase();
    const dirs = L.filter(x => /justdial|indiamart|sulekha|tradeindia|yellowpages|asklaila/.test(tag(x)));
    const revs = L.filter(x => /justdial|practo|zomato|swiggy|magicpin|tripadvisor|sulekha|lybrate|urbancompany/.test(tag(x)));
    const names = a => a.map(x => x.site || host(x.url)).slice(0, 3).join(", ");
    set("C8", revs.length ? "y" : "n", revs.length ? `Reviews also on ${names(revs)}` : "No JustDial, Practo or Zomato page found", "web");
    set("D4", dirs.length >= 2 ? "y" : dirs.length ? "p" : "n", dirs.length ? `Listed on ${names(dirs)}` : "No directory listings found", "web");
    const m = (w.mentions || []).length;
    set("D7", m >= 2 ? "y" : m ? "p" : "n", m ? `${m} other website${m > 1 ? "s" : ""} mention you` : "No other local websites mention you", "web");
    set("F8", w.youtube ? "y" : "n", w.youtube ? "YouTube channel found" : "No YouTube found", "web");
    if (!w.facebook) set("F7", "n", "No Facebook page found", "web");
  }
  return c;
}

async function judge(env, F, checks) {
  const g = F.g, s = F.site && !F.site.error ? F.site : null, ig = F.insta && F.insta.found ? F.insta : null;
  const facts = {
    shop: { name: F.name, city: F.city, type: F.type },
    google: g ? {
      name: g.displayName && g.displayName.text, category: g.primaryTypeDisplayName && g.primaryTypeDisplayName.text,
      otherCategories: (g.types || []).filter(t => !GENERIC.has(t) && t !== g.primaryType), address: g.formattedAddress, phone: g.nationalPhoneNumber,
      hours: g.regularOpeningHours && g.regularOpeningHours.weekdayDescriptions, rating: g.rating, reviews: g.userRatingCount, photos: (g.photos || []).length,
      priceLevel: g.priceLevel, about: g.editorialSummary && g.editorialSummary.text,
      latestReviews: (g.reviews || []).map(r => ({ stars: r.rating, when: r.relativePublishTimeDescription, text: clean(r.text && r.text.text || r.originalText && r.originalText.text, 280) }))
    } : "not found on Google Maps",
    competitors: (F.rivals || []).map(r => ({ name: r.name, rating: r.rating, reviews: r.reviews, priceLevel: r.price, km: r.km })),
    website: s ? { url: s.url, title: s.title, description: s.desc, h1: s.h1, pageText: s.text.slice(0, 1800), pages: s.inner.slice(0, 25), phonesOnSite: s.phones, pricesShown: s.prices, whatsappButton: s.wa } : (F.site ? "could not be opened" : "no website"),
    mobileSpeed: F.speed ? { score: F.speed.score, mainContentShowsIn: F.speed.lcp } : null,
    instagram: ig ? { handle: ig.handle, bio: ig.bio, followers: ig.followers, postsLast30Days: ig.posts30, reels: Math.round(ig.reelsShare * 100) + "%", recentCaptions: ig.captions.slice(0, 8) } : (F.insta && F.insta.handle ? "not readable" : "not found"),
    foundOnline: F.web || "not searched",
    gapsFound: Object.entries(checks).filter(([, v]) => v[0] !== "y").slice(0, 30).map(([k, v]) => `${k} ${Q[k]}: ${v[1]}`)
  };
  const prompt = `You audit small local businesses in India for RootFix AI. Use only the facts below. Never invent numbers, reviews, prices or results.

FACTS
${JSON.stringify(facts)}

Answer each check with "y" (yes), "p" (partly), "n" (no) or "u" (the facts can't tell), plus evidence of 18 words or fewer naming what you saw:
${AI_IDS.map(id => `${id}: ${Q[id]}`).join("\n")}

Then write:
summary: 2 sentences on how this business looks online to a new customer today.
strengths: 2 or 3 things already working, 12 words or fewer each, taken from the facts.
ideas: 5 improvement ideas for this exact business, most valuable first. Each has t (title, an instruction of 8 words or fewer), why (25 words or fewer, citing this business's own facts, such as its rating, a review comment, a competitor's numbers or its speed score), do (the first step to take this week, 20 words or fewer), agent (the number of the RootFix agent that does it) and checks (ids of the checks it fixes, A1 to J6).
RootFix agents: ${AGENTS.map(a => a[0] + " " + a[1]).join("; ")}.
Write plain English a shop owner understands. Return only JSON:
{"checks":{"A2":["y","evidence"]},"summary":"","strengths":[""],"ideas":[{"t":"","why":"","do":"","agent":3,"checks":["A9"]}]}`;
  const d = await claude(env, { max_tokens: 3000, messages: [{ role: "user", content: prompt }] });
  return parseJson(textAfterTools(d));
}

function profile(F) {
  const g = F.g, s = F.site, sp = F.speed, ig = F.insta, w = F.web;
  return {
    google: g ? { name: g.displayName && g.displayName.text || "", category: g.primaryTypeDisplayName && g.primaryTypeDisplayName.text || "", address: g.formattedAddress || "", phone: g.nationalPhoneNumber || "", rating: g.rating || null, reviews: g.userRatingCount || 0, photos: (g.photos || []).length, hours: g.regularOpeningHours && g.regularOpeningHours.weekdayDescriptions || [], maps: safeUrl(g.googleMapsUri), status: g.businessStatus || "" } : null,
    rivals: F.rivals || [],
    site: s ? (s.error ? { url: s.url, error: true } : { url: s.url, https: s.https, wa: s.wa, tel: s.tel, map: s.map, prices: s.prices, analytics: s.analytics, pixel: s.pixel, schema: s.schema }) : null,
    speed: sp ? { score: sp.score, lcp: sp.lcp } : null,
    insta: ig ? (ig.found ? { handle: ig.handle, found: true, followers: ig.followers, posts30: ig.posts30, reelsShare: ig.reelsShare, engagement: ig.engagement } : { handle: ig.handle, found: false, error: ig.error }) : null,
    web: w ? { listings: w.listings, mentions: w.mentions, youtube: w.youtube, facebook: w.facebook } : null
  };
}

async function scan(b, env) {
  const name = clean(b.name, 80), city = clean(b.city, 60), type = clean(b.type, 60);
  if (!name || !city) throw new Error("Business name and city are needed");
  const F = { name, city, type };
  const given = normUrl(b.site);
  const searchP = env.ANTHROPIC_KEY ? webSearch(env, name, city, type, given).catch(() => null) : Promise.resolve(null);
  F.g = b.id ? await placeDetails(env, clean(b.id, 300)).catch(() => null) : null;
  const g = F.g, site = given || normUrl(g && g.websiteUri);
  const tl = g && g.primaryTypeDisplayName && g.primaryTypeDisplayName.text || type;
  const jobs = [];
  if (g && g.location) {
    jobs.push(textIds(env, `${tl} near me`, g.location, 1500).then(x => { F.nearRank = x.indexOf(g.id); }).catch(() => {}));
    jobs.push(textIds(env, `${g.displayName && g.displayName.text || name} ${city}`, g.location, 20000).then(x => { F.nameRank = x.indexOf(g.id); }).catch(() => {}));
    jobs.push(rivals(env, `${tl} in ${city}`, g).then(x => { F.typeRank = x.rank; F.rivals = x.list; }).catch(() => {}));
  }
  if (site) {
    jobs.push(readSite(site).then(x => { F.site = x; }).catch(e => { F.site = { url: site, error: clean(e.message, 120) }; }));
    jobs.push(speed(env, site).then(x => { F.speed = x; }).catch(() => {}));
  }
  await Promise.all(jobs);
  F.web = await searchP;
  const ig = handle(b.insta) || F.site && F.site.insta || F.web && F.web.instagram || "";
  if (ig) F.insta = env.IG_TOKEN && env.IG_USER_ID ? await insta(env, ig).catch(() => ({ handle: ig, found: false, error: "unavailable" })) : { handle: ig, found: false, error: "not connected" };
  const checks = rules(F);
  const j = env.ANTHROPIC_KEY ? await judge(env, F, checks).catch(() => null) : null;
  if (j && j.checks) for (const [k, v] of Object.entries(j.checks)) if (AI_IDS.includes(k) && Array.isArray(v) && /^[ypn]$/.test(v[0])) checks[k] = [v[0], clean(v[1], 160), "ai"];
  return {
    ok: true, mode: "full", profile: profile(F), checks,
    summary: clean(j && j.summary, 400),
    strengths: (j && Array.isArray(j.strengths) ? j.strengths : []).slice(0, 3).map(x => clean(x, 120)).filter(Boolean),
    ideas: (j && Array.isArray(j.ideas) ? j.ideas : []).slice(0, 5).map(i => ({ t: clean(i.t, 80), why: clean(i.why, 220), do: clean(i.do, 200), agent: +i.agent || null, checks: (Array.isArray(i.checks) ? i.checks : []).filter(x => /^[A-J]\d{1,2}$/.test(x)).slice(0, 4) })).filter(i => i.t),
    hints: { w1: !!(F.site && (F.site.waBiz || F.site.waCat)), a1: !!(F.site && F.site.pixel), a2: !!(F.site && F.site.gads) }
  };
}
