# TraceWise

## Run locally

The browser app calls the Python function at `/api/improve`. Run the project with
the Vercel CLI so the page and function share the same origin:

```bash
vercel dev
```

Set `OPENAI_API_KEY` in your local Vercel environment or `.env.local`. The
function defaults to the `gpt-6-luna` model; set `OPENAI_MODEL` to override it.
The API key must stay in the server environment and must never be added to
`app.js` or other browser files.

## Deploy to Vercel

Import this repository into Vercel and add these project environment variables
for each environment you use:

- `OPENAI_API_KEY`: an API key created in the OpenAI API Platform.
- `OPENAI_MODEL`: optional; defaults to `gpt-6-luna`.

Deploy the project. Vercel serves the static page and maps `api/improve.py` to
`/api/improve`. There are no third-party Python packages to install.

# Contributors

## Project manager - Shafika Fathima S 
- project idea and planning. 
- design and palette colour decisions.
- frontend and UI/UX

### Worker - Sanjay M 
- developer 