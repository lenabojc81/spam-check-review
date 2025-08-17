export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();

    const { text = '' } = req.body || {};

    const bad = ['http://', 'https://', 'buy now', 'free money'];

    const hit = bad.some(k => text.toLowerCase().includes(k));

    res.json({ allowed: !hit, score: hit ? 0.99 : 0.02 });
}
