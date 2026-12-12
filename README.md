# Solari Sea Safari (original, runnable)

The original project, structured so it runs. No images are included, so the page
shows broken image placeholders. This branch exists only to run the original code
locally.

## Run it locally

```powershell
npm install
Copy-Item .env.example .env
npm run db:push
npm run db:seed
npm run dev
```

Then open http://localhost:3000
