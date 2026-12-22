# ATLAS Classic

[Open ATLAS](https://atlas-classic-smoky.vercel.app). Select a model above the command field. Timers, simple calculations and quick commands run in the page. Reset session clears recent context and the access code.

## Setup

### Local Mistral 7B

Install [Ollama](https://ollama.com/download/windows) and run `ollama pull mistral:7b`. Keep Ollama running. For a fully offline page, download index.html to its own folder and run `py -m http.server 8000 --bind 127.0.0.1` there with Python installed. Open http://127.0.0.1:8000 and choose Mistral 7B. Type prompts because browser speech services may use the internet.

For the hosted page, the browser may ask for local network access. Ollama may also require OLLAMA_ORIGINS set to https://atlas-classic-smoky.vercel.app followed by restarting Ollama. This grants that origin access to your local Ollama API. Prefer localhost if you do not want to grant this. Never use a wildcard or expose port 11434 publicly.

### Cloud

In [Vercel project settings](https://vercel.com/sanjaim-9292/atlas-classic/settings/environment-variables), add two sensitive Production variables and redeploy the latest deployment.

* MISTRAL_API_KEY from [Mistral](https://console.mistral.ai/)
* ATLAS_ACCESS_CODE, a separate random password with at least 20 characters. Use a password manager to generate it.

Enter only the access code on the HTTPS app. Keep both secrets private. Set provider spending limits. Requests are limited per running server instance. Auto uses Codestral for coding keywords, Large for analysis or long prompts and Small otherwise. Codestral is deprecated and may be unavailable. No silent model substitution. Each selected mode retains up to three recent exchanges in tab memory. Cloud calls transmit those messages to Vercel and Mistral. The offline model never falls back to cloud.
