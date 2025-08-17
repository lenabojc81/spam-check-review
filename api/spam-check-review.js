export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();
    const { text = '' } = req.body || {};
    const msg = String(text || '');
    const lc = msg.toLowerCase();

    const bad = {
        spam: ['http://', 'https://', 'www.', 'free money', 'scam', 'fraud', 'spam', 'fake'],
        insult_severe: ['idiot', 'stupid', 'moron', 'dumb', 'worthless', 'pathetic', 'trash', 'bastard'],
        profanity_harassment: ['crap', 'damn', 'hell', 'jerk', 'loser', 'ugly', 'suck', 'racist', 'sexist', 'pervert'],
        threats_violence: ['kill', 'die', 'shut up', 'abuse', 'harassment', 'obscene', 'offensive', 'insult'],
    };

    // Utility to escape regex specials
    const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const findHit = () => {
        for (const [type, words] of Object.entries(bad)) {
            for (const w of words) {
                const isUrlish = w.includes('http') || w.includes('www.');
                if (isUrlish && lc.includes(w)) return { type, word: w };

                const pattern =
                    w.trim().includes(' ')
                        ? new RegExp(`\\b${esc(w.trim())}\\b`, 'i')   // phrase with spaces
                        : new RegExp(`\\b${esc(w)}\\b`, 'i');         // single word

                if (pattern.test(msg)) return { type, word: w };
            }
        }
        return null;
    };

    const hit = findHit();

    res.json({
        allowed: !hit,
        type: hit ? hit.type : null,
        word: hit ? hit.word : null,
    });
}
