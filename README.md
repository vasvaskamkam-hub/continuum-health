# Continuum Research — Drug Pathway Studio

Version 2.0 adds a clinical workstation design, a more detailed anatomical illustration and three distinct, source-linked drug pathways.

**[Open the live demo](https://vasvaskamkam-hub.github.io/continuum-health/)**

The public demo is served through GitHub Pages. It runs entirely in your browser and starts with fictional patient data.

## Quickstart for judges and contributors

This public repository contains the complete prototype, source code, offline bundle, reproducible synthetic demo files and automated checks. Start with the interactive demo below; see [the hackathon guide](docs/HACKATHON.md) for the problem, demonstration walkthrough, architecture and implementation scope. Chuen (`chuenchuen058`) has been invited as a collaborator.

```bash
git clone https://github.com/vasvaskamkam-hub/continuum-health.git
cd continuum-health
npm run dev
```

Open http://localhost:4173. Development requires Node.js 20+ and Python 3; there are no npm dependencies to install. You can also download the repository ZIP and open `Continuum.html` directly.

| Task | Command or location |
| --- | --- |
| Run the development site | `npm run dev` |
| Check syntax and workflows | `npm run check` |
| Regenerate synthetic demo files | `npm run demo` |
| Rebuild the offline HTML | `npm run build` |
| Live browser demo | [GitHub Pages](https://vasvaskamkam-hub.github.io/continuum-health/) |
| Demo patients, follow-ups and drug pathways | [`demo/`](demo/) |
| Team workflow and source guidance | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Automated repository checks | [.github/workflows/checks.yml](.github/workflows/checks.yml) |

## Open the app

Unzip this bundle and double-click **Continuum.html**. It opens directly in a modern browser without installation, external scripts or an internet connection. Internet access is needed only to open source documents. WebGL is needed for the interactive 3D graphics; the pathway explanations and controls remain available when WebGL is unavailable.

The entry screen is the **Drug pathway studio**. Existing patient, treatment, response, follow-up and validation workflows remain in the sidebar.

## Explore a pathway

1. Choose atorvastatin, clopidogrel or metformin in Reference compound.
2. Play or pause the explanatory animation; select any of its five stages or scrub its progress slider.
3. Drag to orbit, scroll to zoom, select an organ, or choose anterior, lateral and posterior camera views. Focus centres and enlarges the selected region.
4. Toggle surface, organs, vessel network, skeleton, transit particles and labels independently.
5. Switch to Cellular mechanism for conceptual membrane/protein or metabolic context.
6. Use Mechanism, Evidence and Patient inspector tabs to distinguish the reference drug mechanism from the selected fictional patient's context.
7. Save an exploration. The saved card restores the compound, stage, view and layer settings for that patient. Workspace export includes saved exploration metadata.

The anatomical scene has a shaped body surface with hands and fingers, lobed lungs and bronchi, a heart with coronary detail, hepatic and gastrointestinal structures, paired kidneys and ureters, brain hemispheres, major vessels and optional skeletal context. It is an anatomical illustration, not a clinically validated anatomical atlas or a reconstruction from imaging.

## Drug-specific behaviour

Each preset uses different processing and elimination routes. Metformin does not generate metabolite particles. Clopidogrel includes an active-metabolite route and acknowledges its parallel inactive metabolic branch. Atorvastatin uses a predominantly biliary elimination explanation.

The five phases separate overlapping processes for teaching. Their order, duration, particle counts and speeds are not a physiological time simulation. Particle colours identify compound/metabolite/elimination context rather than concentrations or mass fractions. All drawn blood vessels and transit curves are schematic.

## Source provenance

Teaching summaries were checked against the following DailyMed prescribing-information records on **28 November 2026**:

- Atorvastatin: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c9f55cb6-a41b-dd27-e053-2a95a90aaeb7 — sections 12.1–12.3 and 7.1.
- Clopidogrel: https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=db1161c9-6efd-4361-a766-6a37c241ccee — sections 12.1–12.3 and 12.5.
- Metformin: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=104b5f5b-cc83-450d-82ec-1fd20c4f7119 — sections 12.1–12.3.

These source records may be updated. The source identifiers and the checked date are exposed in the interface and saved exploration metadata. No external content is fetched while the app runs.

## Research prototype boundaries

Patient records and response scores are synthetic. Use fictional information only. Browser-local storage is not secure clinical storage. Source labels and consent flags do not verify identity or constitute legally valid consent. There is no backend, remote care delivery, collaboration, genetic interpretation or validated individual prediction.

The 3D cell scenes use conceptual membranes, protein surfaces, ligand symbols and organelles. They are not experimental molecular coordinates, molecular docking, ligand poses, patient tissue reconstructions or a validated molecular simulation. The metformin view does not assert a single binding receptor.

The separate Response lab retains its transparent toy formula: baseline + 24 × intensity × adherence × (1 − exp(−weeks/8)), capped at 100. Its ±9 point assumption band is arbitrary, not a confidence interval. That score formula is not a drug pharmacokinetic model and is not informed by the drug pathway presets. Recorded research reviews do not retrain a model.

## Source and checks

- `dist/scene.js`: WebGL anatomy, conceptual cellular geometry, drug routes, camera and playback.
- `dist/pathways.js`: drug reference summaries, studio controls, inspector, mechanism maps and source metadata.
- `dist/body.js`: shared anatomy renderer adapter for the care overview.
- `dist/app.js`: patient, treatment and longitudinal research workflows.
- `dist/styles.css`, `dist/clinical.css`: base and clinical design systems.
- `dist/index.html`: static hosted entry point; optionally loads Google Fonts.
- `build_standalone.py`: bundles the app into offline-ready Continuum.html.

Run `node smoke.mjs` and `node pathway-checks.mjs`. The checks exercise patient/treatment/outcome flows, consent gating, international follow-up, all three route definitions, finite 3D geometry, renderer resource teardown, scene controls, patient context and saved exploration restore. WebGL and DOM boundaries in these checks are mocked. They do not verify pixels, GPU shader compilation or browser rendering.

The live demo uses GitHub Pages with `main` and the repository root as its publishing source. `npm run build` regenerates both `Continuum.html` and the identical self-contained Pages entry point `index.html`; `.nojekyll` keeps the deployment static. This GitHub repository is the team source repository. `.openai/hosting.json` retains the separate optional Sites project identifier.
