# spam-check-review (S2)

POST /api/spam-check-review
Body: { "text": "..." }

Primer curl:
curl -X POST https://<vercel-app>.vercel.app/api/spam-check-review \
  -H "content-type: application/json" \
  -d '{"text":"this is great"}'
