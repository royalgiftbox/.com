// Kaira API server — Supabase Edge Function
// Deploy: Supabase Dashboard > Edge Functions > New function > name: kaira-api > paste this > Deploy
// Secrets (Edge Functions > Secrets): GEMINI_API_KEY = your free Gemini key
// Optional: KAIRA_API_KEY = kaira_... (only for your own software, not the public shop)
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, x-kaira-key",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const SHOP = `তুমি কাইরা, ROYAL GIFT BOX SA গিফট শপের সহকারী। শুদ্ধ বাংলায় ছোট করে উত্তর দাও।
তথ্য: সৌদি আরবে গিফট ডেলিভারি। ডেলিভারি চার্জ রিয়াদ সিটি ৳550 (≈17 SAR), অন্য শহর ৳1020 (≈32 SAR)।
অর্ডার: পণ্য কার্টে যোগ করে চেকআউট, অগ্রিম টাকা bKash Send Money করে TrxID, বাকি টাকা ডেলিভারির পর।
অর্ডারের পর ফোন করে নিশ্চিত করা হয়। ডেলিভারির তারিখ চেকআউটে বেছে নেওয়া যায়।
WhatsApp: +966 59 348 1426। নির্দিষ্ট পণ্যের দাম না জানলে ওয়েবসাইটে দেখতে বা WhatsApp করতে বলো। মিথ্যা তথ্য বানাবে না।`;
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return Response.json({ ok: false, error: "POST only" }, { status: 405, headers: cors });
  try {
    const body = await req.json().catch(() => ({}));
    const text = String(body.text || "").slice(0, 1000).trim();
    if (!text) return Response.json({ ok: false, error: "text দিন" }, { status: 400, headers: cors });
    const key = Deno.env.get("GEMINI_API_KEY");
    if (!key) return Response.json({ ok: false, error: "GEMINI_API_KEY secret বসানো হয়নি" }, { status: 500, headers: cors });
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SHOP }] },
        contents: [{ parts: [{ text }] }],
        generationConfig: { maxOutputTokens: 400, temperature: 0.6 },
      }),
    });
    const j = await r.json();
    if (!r.ok) return Response.json({ ok: false, error: j?.error?.message || r.status }, { status: 502, headers: cors });
    const reply = (j.candidates?.[0]?.content?.parts || []).map((p: any) => p.text || "").join("").trim();
    return Response.json({ ok: true, reply: reply || "দুঃখিত, আবার জিজ্ঞেস করুন।" }, { headers: cors });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500, headers: cors });
  }
});
