# PredictiveAnalysis — Course Companion App

A course companion SPA for the Semester 7 Predictive Analytics Project course
(B.Tech CSE - Data Science). This is stage one: a static, no-backend version that
shows the official syllabus and walks students through the six-module pipeline.

## What's in this version

- **Syllabus tab** — the official course outline PDF, embedded as-is, with a download button.
- **Pipeline tab** — all 6 modules rendered as a connected pipeline. Each stage expands
  to show its objective, tools, step-by-step tasks, and the checkpoint deliverable.

No build step, no framework, no dependencies — just HTML/CSS/vanilla JS, so it runs
by opening `index.html` directly, or by serving the folder with any static file host.

## Project structure

```
predictive-analysis/
├── index.html          # page shell, tabs, markup skeleton
├── css/
│   └── styles.css       # all visual design (CSS variables at the top for easy re-theming)
├── js/
│   ├── units-data.js    # the 6 modules as structured data — edit content here
│   └── app.js           # renders the pipeline + CO pills, handles tab switching
├── assets/
│   └── syllabus.pdf     # official syllabus, converted from the source .docx, shown as-is
├── api/                 # placeholder — this is where the future backend lives
└── README.md
```

## Running it locally

Just open `index.html` in a browser, or, for a proper local server (recommended,
since some browsers restrict local iframe/PDF loading over `file://`):

```bash
# from inside the predictive-analysis/ folder
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Roadmap (what we discussed extending this into)

This is intentionally minimal right now. Next planned layers:

1. **Dataset registration** — students claim one of ~40-50 shortlisted datasets;
   claims are locked so nobody can double-claim.
2. **Google Sheets as the persistence layer** — the app reads/writes a Sheet on
   startup instead of a traditional database, so you (the instructor) can also
   eyeball/edit state directly in a familiar spreadsheet UI.
3. **Milestone/checkpoint tracking** — each of the 6 checkpoints already defined
   in `units-data.js` becomes a real, trackable status per student (Not started /
   In progress / Submitted), visible to you as an instructor grid view.
4. **Deployment** — once the backend piece exists, this becomes a small
   full-stack app, deployable on something like Coolify (self-hosted) or a
   managed platform, with Google Sheets (via its API) as the data store.

The `api/` folder is left empty on purpose — that's where the small backend
(reading/writing the Google Sheet) will live once we build it.
