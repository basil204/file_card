<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/15UWnKiS45pF9h_LBe43iFUbMZxln8Lrz

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Create a `.env` or `.env.local` file in the project root and set the `GEMINI_API_KEY` there (the project uses a local server proxy so the key is never exposed to the browser):

```
GEMINI_API_KEY=your_api_key_here
```

3. Run the app (this starts both the Vite dev server and the local proxy server):

```
npm install
npm run dev
```
