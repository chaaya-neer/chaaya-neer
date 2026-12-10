<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Chaaya Neer: A-Frame Attic Cottage in Bhimtal

A Next.js (App Router) site for an A-frame attic cottage in Nishola, Bhimtal (Bhowali Range), Uttarakhand. It was originally scaffolded in Google AI Studio.

View your app in AI Studio: https://ai.studio/apps/f73a9a74-99e2-4d13-90ae-31eb3fe82860

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev` (then open http://localhost:3000)

To build the static site into `out/` and preview it, run `npm run build` and then `npm run preview`.

Pushes to `main` deploy to GitHub Pages through `.github/workflows/nextjs.yml`.
