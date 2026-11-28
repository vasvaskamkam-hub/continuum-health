# Continuum — Hackathon submission guide

**Submission repository:** https://github.com/vasvaskamkam-hub/continuum-health

**Live demo:** https://vasvaskamkam-hub.github.io/continuum-health/

## The problem

Treatment, physiology, genetic results and follow-up observations can live in separate records. International patients add another continuity challenge after returning home. Researchers also need a clear way to distinguish a proposed biological explanation from an actual observed response.

Continuum explores one workspace for the treatment journey: patient context, interventions, visual pathway explanations, outcome tracking and explicit review of prediction–observation differences.

## Intended users

Hospitals and care teams following local and international patients; researchers investigating treatment differences; pharmaceutical and MedTech teams exploring intervention mechanisms and study workflows.

The submission is a synthetic research and teaching prototype. It is not a deployed clinical record system or a validated treatment decision tool.

## Run the demo

The fastest route is to open the [live demo](https://vasvaskamkam-hub.github.io/continuum-health/) in a modern browser. Alternatively, download this repository, extract it and open **Continuum.html**. No installation is needed. Hardware-accelerated WebGL enables the 3D scene.

For development, install Node.js 20+ and Python 3, then run:

```bash
git clone https://github.com/vasvaskamkam-hub/continuum-health.git
cd continuum-health
npm run dev
```

Open http://localhost:4173. The app has no npm runtime dependencies and no required API keys. Source document links need an internet connection; the standalone app itself runs offline.

## Five-minute demonstration

1. **Explore a drug pathway.** Start in Drug pathways. Choose atorvastatin, clopidogrel or metformin. Play the explanatory sequence, scrub its stages and rotate the anatomy.
2. **Inspect the mechanism.** Switch to Cellular mechanism and the Evidence inspector. Show the prescribing-information link and the distinction between a sourced mechanism and illustrative geometry.
3. **Add patient context.** Open Patient registry, inspect a fictional record or add another fictional patient. Review its health history, physiology, genetic availability and simulated consent.
4. **Track intervention and response.** Use Treatment ledger to record an intervention. In Response lab, change toy scenario assumptions and record an observed response or organ-linked symptom.
5. **Continue and review.** Open Follow-up, record a synthetic update for a patient abroad, then use Evidence & validation to compare projections with observations and queue a finding for review.

Use only fictional information. Browser edits persist locally on that device. The app's Export data control downloads a fictional session; GitHub does not synchronise browser-local sessions.

## Implementation scope

| Part of the proposed platform | What this submission implements |
| --- | --- |
| Consented patient information | Synthetic profiles, physiology, history, genetic availability and simulated consent flags |
| Treatment tracking | Medicines, procedures, technologies, recorded intensity, start date, frequency and duration |
| Biological effects | Three qualitative, source-linked drug pathway presets with animated 3D transit and conceptual cellular context |
| Individual response prediction | A transparent toy response-index scenario; no validated pharmacokinetic, pharmacogenomic or clinical prediction |
| Longitudinal follow-up | Local and international demo tasks, patient/provider-labelled observations and task completion |
| Validation and improvement | Descriptive prediction–observation comparison, review queue and recorded review rationale; no automatic model retraining |

## Architecture

The application is static HTML, CSS and JavaScript with a custom WebGL renderer. It uses browser-local storage for fictional records. The standalone build inlines all local assets into one HTML file.

| File or directory | Responsibility |
| --- | --- |
| `dist/app.js` | Registry, treatment ledger, toy scenarios, follow-up and review workflows |
| `dist/scene.js` | Procedural anatomy, vascular context, 3D route geometry, conceptual cell scenes and camera controls |
| `dist/pathways.js` | Drug reference summaries, studio controls, evidence inspector, mechanism maps and saved explorations |
| `dist/styles.css`, `dist/clinical.css` | Base and clinical workstation design |
| `demo/` | Reproducible synthetic JSON snapshots extracted from the application source |
| `build_standalone.py` | Offline HTML bundler |
| `smoke.mjs`, `pathway-checks.mjs` | Application and pathway checks using mocked DOM/WebGL boundaries |
| `.github/workflows/checks.yml` | Syntax, functional and reproducible-build checks on pushes and pull requests |

## Evidence and limitations

The drug teaching summaries link to specific DailyMed prescribing-information records and expose the source-checked date. Anatomy is procedural, not derived from patient imaging. Cell and ligand shapes are conceptual, not experimental structures or docking results. Particle counts, movement speed and stage durations do not quantify concentrations, tissue exposure, dosing or biological timing.

Real-world use would require a secure backend, verified identities and permissions, legally valid consent, authorised clinical integrations, reviewed pathway and genetic data, and independently validated models. None of those is represented as complete in this submission.

## Reproduce the deliverables

```bash
npm run check
npm run demo
npm run build
```

The first command checks syntax and workflow behaviour; the other two regenerate the demo snapshots and offline app. The automated renderer checks do not validate pixels or GPU shader compilation. Browser visual verification was unavailable in the original build environment.
