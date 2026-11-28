# Demo files

These JSON files are reproducible snapshots of the prototype's seed records and drug reference summaries:

| File | Contents |
| --- | --- |
| `patients.json` | Five fictional patient records, physiology, health context, consent flags and longitudinal scores |
| `followups.json` | Local and international follow-up tasks |
| `drug-pathways.json` | Three qualitative drug pathway presets, teaching summaries, source identifiers and reference links |

Generate them from the current application sources using `npm run demo`. The app seeds its own browser-local state from `dist/app.js`; it does not automatically import these JSON files.

Use these files for developer inspection, integration experiments and presentations. Do not substitute real patient data into the public repository. Existing browser edits are separate from these seed snapshots; use the app's **Export data** control to download a local session.
