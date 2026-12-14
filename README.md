# Open Oral Exam Simulator

A lightweight, local-first web application for practicing oral examinations in any educational subject. No accounts, AI service, server or paid dependencies are required.

## Features
- Random question selection without repetitions, with topic filters.
- Per-question countdown and manual self-assessment using four rubric criteria (0–4).
- Editable custom question bank, duplicate detection, CSV/JSON imports and JSON exports.
- Session history and average score stored in the browser.
- Spanish and English interface, responsive layout, keyboard-accessible native controls.

The score reflects the learner's own ratings, not an automated assessment of the answer. All four ratings must be selected explicitly. The countdown is advisory. Notes are temporary and are not saved. Browser storage can be cleared or unavailable; export your data if you need a backup.

## Getting started
Use any static HTTP server (ES modules require HTTP rather than opening the HTML directly). From the repository root:

    python3 -m http.server 8000

Open http://localhost:8000 in a current browser. GitHub Pages can also host the root of a selected branch; deployment is not assumed to be configured.

## Data format
CSV (UTF-8, headers required):

    topic,prompt
    Science,"Explain the difference between correlation and causation."

JSON:

    [{"topic":"Science","prompt":"Explain the scientific method."}]

Imports replace the current bank after confirmation; maximum 1,000 questions and 3 MB per file. Example questions are original and generic. Do not enter confidential information.

## Development and tests
No installation is required. With Node.js 20 or newer, run:

    node --test tests/core.test.mjs

The core module handles validation, CSV parsing, randomized selection, scoring and summary statistics. For Chromium integration tests, run `npm install`, `npx playwright install chromium`, and `npm run test:browser`. GitHub Actions runs both suites. See CONTRIBUTING.md.

## Español
Simulador educativo de exámenes orales, gratuito y sin servidor. Permite crear bancos de preguntas, importar CSV/JSON, sortear preguntas por tema, controlar el tiempo y registrar autoevaluaciones. El puntaje se basa en una rúbrica manual; no califica automáticamente la respuesta. Los datos quedan en el navegador. Para ejecutar, usa un servidor HTTP estático y abre http://localhost:8000. Cambia el idioma desde la interfaz.

## Project history and license
Version 1.0 introduces a new, generic application. Earlier ACIPOL-specific versions remain in repository history and are **not** covered by the license of this new implementation. No earlier institutional question bank is included in this version. Earlier commits remain accessible; historical content must not be reused without appropriate rights. The MIT license applies only to the generic implementation and its documentation/examples present in version 1.0 and later, not to previous ACIPOL-specific materials. New code and generic examples are provided under MIT; see LICENSE. No institutional affiliation or endorsement is claimed.
