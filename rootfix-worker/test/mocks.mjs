export const log = [];
const J = (o, s = 200, h = {}) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", ...h } });
const now = Date.now(), iso = d => new Date(now - d * 864e5).toISOString();
const PLACE = {
  id: "PLACE_ME", displayName: { text: "Sri Lakshmi Bakery" }, formattedAddress: "4/12 Brodipet, Guntur, Andhra Pradesh 522002, India",
  location: { latitude: 16.3008, longitude: 80.4428 }, types: ["bakery", "cake_shop", "dessert_shop", "food", "store", "point_of_interest", "establishment"],
  primaryType: "bakery", primaryTypeDisplayName: { text: "Bakery" }, businessStatus: "OPERATIONAL", googleMapsUri: "https://maps.google.com/?cid=123",
  photos: Array.from({ length: 10 }, (_, i) => ({ authorAttributions: [{ displayName: i === 0 ? "Sri Lakshmi Bakery" : "Customer " + i }] })),
  regularOpeningHours: { weekdayDescriptions: ["Monday: 8:00 AM – 10:00 PM"] }, currentOpeningHours: {}, nationalPhoneNumber: "098480 12345",
  websiteUri: "https://srilakshmibakery.in/", rating: 4.2, userRatingCount: 86, priceLevel: "PRICE_LEVEL_INEXPENSIVE",
  reviews: [{ rating: 5, relativePublishTimeDescription: "3 weeks ago", publishTime: iso(21), text: { text: "Fresh cakes, friendly staff." } }, { rating: 2, relativePublishTimeDescription: "2 months ago", publishTime: iso(60), text: { text: "Waited 30 minutes for a cake order, no one answered the phone." } }],
  editorialSummary: { text: "Local bakery." }
};
const RIVALS = [
  { id: "R1", displayName: { text: "Karachi Bakery" }, rating: 4.5, userRatingCount: 1200, location: { latitude: 16.305, longitude: 80.445 } },
  { id: "PLACE_ME", displayName: { text: "Sri Lakshmi Bakery" }, rating: 4.2, userRatingCount: 86, location: PLACE.location },
  { id: "R2", displayName: { text: "Cake Square" }, rating: 4.4, userRatingCount: 310, location: { latitude: 16.29, longitude: 80.44 } },
  { id: "R3", displayName: { text: "Bake Point" }, rating: 4.1, userRatingCount: 140, location: { latitude: 16.31, longitude: 80.43 } },
  { id: "R4", displayName: { text: "Far Away Cakes" }, rating: 4.9, userRatingCount: 5000, location: { latitude: 17.4, longitude: 78.5 } }
];
const HTML = `<!doctype html><html><head><title>Sri Lakshmi Bakery | Cakes in Guntur</title><meta name="description" content="Fresh cakes and snacks in Brodipet, Guntur."><meta name="viewport" content="width=device-width"><script async src="https://www.googletagmanager.com/gtag/js?id=G-1"></script></head>
<body><h1>Fresh cakes in Brodipet</h1><p>Birthday cakes from ₹450. ఆర్డర్ చేయండి. Call 98480 12345.</p><a href="https://wa.me/message/ABC123">Chat</a><a href="tel:+919848012345">Call</a>
<a href="/menu">Menu</a><a href="/contact">Contact</a><a href="https://instagram.com/srilakshmibakery">Instagram</a><iframe src="https://www.google.com/maps/embed?pb=1"></iframe>
<script type="application/ld+json">{"@type":"Bakery","name":"Sri Lakshmi Bakery"}</script><img src="https://images.unsplash.com/photo-1.jpg"></body></html>`;
globalThis.fetch = async (input, init = {}) => {
  const url = typeof input === "string" ? input : input.url, body = init.body ? JSON.parse(init.body) : null, mask = init.headers && init.headers["x-goog-fieldmask"];
  log.push(url.split("?")[0]);
  if (url.startsWith("https://maps.app.goo.gl/")) return new Response(null, { status: 302, headers: { location: "https://www.google.com/maps/place/Sri+Lakshmi+Bakery/@16.3008,80.4428,17z/data=!3d16.30081!4d80.44282" } });
  if (url.includes("places:searchText")) {
    if (mask === "places.id") return J({ places: [{ id: "X" }, { id: "Y" }, { id: "PLACE_ME" }] });
    if (mask.includes("userRatingCount")) return J({ places: RIVALS });
    return J({ places: [{ id: "PLACE_ME", displayName: { text: "Sri Lakshmi Bakery" }, formattedAddress: PLACE.formattedAddress, primaryTypeDisplayName: { text: "Bakery" } }, { id: "Z", displayName: { text: "Lakshmi Sweets" }, formattedAddress: "Arundelpet", primaryTypeDisplayName: { text: "Sweet shop" } }], _q: body.textQuery, _b: body.locationBias });
  }
  if (url.includes("places.googleapis.com/v1/places/")) return J(PLACE);
  if (url.includes("pagespeedonline")) return J({ lighthouseResult: { categories: { performance: { score: 0.41 }, seo: { score: 0.82 } }, audits: { viewport: { score: 1 }, "is-on-https": { score: 1 }, "largest-contentful-paint": { displayValue: "6.2 s" } } } });
  if (url === "https://srilakshmibakery.in/") { const r = new Response(HTML, { status: 200, headers: { "content-type": "text/html" } }); Object.defineProperty(r, "url", { value: url }); return r; }
  if (url.startsWith("https://srilakshmibakery.in/")) return new Response(url.endsWith("menu") ? "<title>Sri Lakshmi Bakery | Cakes in Guntur</title>" : "<title>Contact us</title>");
  if (url.includes("graph.facebook.com")) return J({ business_discovery: { username: "srilakshmibakery", name: "Sri Lakshmi Bakery", biography: "Cakes in Guntur", followers_count: 2400, media_count: 210, media: { data: [
    { caption: "Sankranti offer! 10% off", timestamp: iso(3), media_product_type: "REELS", like_count: 40, comments_count: 4 },
    { caption: "New cake", timestamp: iso(10), media_product_type: "FEED", like_count: 20, comments_count: 1 },
    { caption: "Old post", timestamp: iso(70), media_product_type: "FEED", like_count: 10, comments_count: 0 }] } } });
  if (url.includes("api.anthropic.com")) {
    if (body.tools) return J({ stop_reason: "end_turn", content: [{ type: "text", text: "I'll search." }, { type: "server_tool_use", id: "s1", name: "web_search", input: {} }, { type: "web_search_tool_result", tool_use_id: "s1", content: [] },
      { type: "text", text: '{"listings":[{"site":"JustDial","url":"https://www.justdial.com/Guntur/Sri-Lakshmi-Bakery"},{"site":"Zomato","url":"https://zomato.com/guntur/sri-lakshmi"},{"site":"bad","url":"javascript:alert(1)"}],"mentions":[{"site":"The Hans India","url":"https://thehansindia.com/x"}],"instagram":"srilakshmibakery","facebook":"","youtube":""}' }] });
    return J({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify({ checks: { A2: ["y", "Category Bakery matches"], B5: ["y", "Headline says fresh cakes in Brodipet"], B7: ["p", "Cake prices from ₹450, no full list"], C7: ["n", "Slow phone answers mentioned"], G1: ["y", "Birthday cakes"], ZZ: ["y", "bad id"], G3: ["u", "can't tell"] }, summary: "A well-liked bakery with a slow site.", strengths: ["4.2★ from 86 reviews", "Uses Telugu on the site"], ideas: [{ t: "Answer cake orders on WhatsApp fast", why: "A 2★ review says no one answered the phone for 30 minutes.", do: "Turn on away messages today.", agent: 10, checks: ["E5", "C7"] }, { t: "Speed up the website", why: "Mobile speed is 41/100; content shows after 6.2 s.", do: "Compress the home page photos.", agent: 16, checks: ["B3"] }] }) }] });
  }
  return new Response("not mocked " + url, { status: 404 });
};
