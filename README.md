# "Ask about Krithika" [get to know me better- for recruiters only :)]

A drop-in chat widget for my portfolio site (https://krithika-d.github.io/portfolio-KrithikaDharanikota/) that lets recruiters ask questions
about me and get answers grounded in my resumes. (also, my linkedin, GitHub and portfolio, OMG!!). 
It's a small retrieval system (RAG), not a general chatbot: it only answers from the facts in `krithika-rag-data.js`, so
it can't go off-script or make things up. (TRUTHS ONLY, WE DON'T HALLUCINATE OR LIE)

**No API key, no backend, no build step.** 
Everything runs client-side in the browser with vanilla JS — three `<script>` tags and one `<link>` tag. (WHY COMPLICATE RAGS?)

## Files

- `krithika-rag-data.js` — my RAG's knowledge base (education, skills, experience,
  projects, publications, role-fit summaries, contact info).
  Plain JS array — edit this file directly to update content, no rebuild needed. 
- `krithika-rag-core.js` — the retrieval engine (TF-IDF/BM25-style scoring + keyword-tag boosting, with a small built-in stemmer). No
  dependencies.
- `krithika-rag-widget.js` — builds the chat bubble + panel UI and wires it to
  the retrieval engine.
- `krithika-rag-widget.css` — styling for the widget (dark launcher button,
  bottom-right chat panel). Safe to restyle to match your site's look.
- `demo.html` — a placeholder page showing the widget wired up. Open it
  directly in a browser to try it. ( I linked it to my portfolio in later stages)
  FOR CHECKING RAW HTML, I FIRST USED : https://htmlpreview.github.io/?https://github.com/krithika-d/RAG-ask-about-krithika/blob/main/demo.html

## how did I link my RAG to Portfolio (or to any website if you have to)

BEST THING!! you don't need to copy the files into your portfolio repo at all. You can pull them straight from GitHub via jsDelivr, a free CDN that serves any public repo's files directly.
Add this right before `</body>` on any page you want the widget on:

```html
<link rel="stylesheet" href="krithika-rag-widget.css" />
<script src="krithika-rag-core.js"></script>
<script src="krithika-rag-data.js"></script>
<script src="krithika-rag-widget.js"></script>
```

Order matters: core → data → widget. That's it!!! a "Ask about Krithika"
button appears in the bottom-right corner of the page. yippee!

ALSO! One thing worth knowing: jsDelivr caches files for a few hours, so if you edit krithika-rag-data.js in the GitHub repo later to add new content, the live widget might not reflect it right away. If you ever need it to update immediately, hit https://purge.jsdelivr.net/gh/krithika-d/RAG-ask-about-krithika@main/krithika-rag-data.js in a browser and it'll force-refresh that file.

## Updating the content

Open `krithika-rag-data.js`. Each entry looks like:

```js
{
  id: "skills-genai",
  tags: ["genai", "generative ai", "llm", "rag", "prompt engineering", ...],
  title: "Generative AI & LLM Skills",
  text: "Krithika works extensively with generative AI and LLMs: ..."
}
```

- `text` is what gets shown to the recruiter, so write it as a complete,
  natural-language answer (not resume-bullet fragments).
- `tags` are extra keywords that boost matching — include synonyms recruiters
  might actually type (role titles, tech names, casual phrasing).
- Add a new entry for any new experience, project, or publication. No need to
  touch `krithika-rag-core.js` or `krithika-rag-widget.js`.

### Adding LinkedIn / GitHub / personal-site content



## How it answers

There's no LLM involved, BECAUSE this keeps it free to run and impossible to
"jailbreak" into off-topic or made-up answers. When a recruiter asks a
question, the engine:

1. Scores every knowledge-base entry against the question using term
   frequency + inverse document frequency, boosted by curated tag matches.
2. Keeps the top-scoring entry, plus any others that score within 80% of it
   (so genuinely related facts get grouped, but weakly-related ones don't
   pad out the answer).
3. If nothing scores above a confidence threshold, it says so and points the
   recruiter to your email instead of guessing.
   
<img width="1082" height="422" alt="Screenshot 2026-08-23 at 2 03 13 PM" src="https://github.com/user-attachments/assets/0d04ef4d-9e5c-474f-bd9f-9027c9baef41" />


## Testing changes

`test-retrieval.js` is a small Node script (uses no browser) that runs a set
of sample recruiter questions against the current `krithika-rag-data.js` and
prints which entries matched, so i can sanity-check new content before
publishing:

```
node test-retrieval.js
```
