# ToolNest

A simple, responsive collection of everyday calculators and developer utilities.

## Run locally

1. Install Node.js (LTS).
2. Open this project folder in VS Code.
3. Open the integrated terminal and run:

   ```bash
   npm install
   npm run dev -- --host 127.0.0.1 --port 3000 --strictPort
   ```

4. Open http://127.0.0.1:3000/ in your browser.

## Production build

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 3000 --strictPort
```

The directory uses a restrained light interface inspired by the supplied reference: neutral background, white cards, subtle borders, simple search and category filters. The non-working dark/light theme switch has been removed rather than exposing a broken control. Existing utility routes and their implementations are retained.
