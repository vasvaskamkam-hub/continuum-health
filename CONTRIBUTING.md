# Working on Continuum

## Get the complete project

```bash
git clone https://github.com/vasvaskamkam-hub/continuum-health.git
cd continuum-health
```

Open `Continuum.html` directly for an offline demo. For development, use Node.js 20 or newer and Python 3, then run:

```bash
npm run dev
```

Open the printed local URL, normally http://localhost:4173. There are no npm dependencies to install.

## Make changes

1. Create a branch: `git switch -c feature/your-change`.
2. Edit the JavaScript, HTML or CSS in `dist/`.
3. Run `npm run check`, `npm run demo` and `npm run build`.
4. Commit the sources, regenerated `demo/` files and regenerated `Continuum.html`.
5. Push your branch and open a pull request into `main`.

`Continuum.html` is generated. Edit the source files and rebuild instead of changing that bundle by hand. Tests cover application state, pathway definitions and renderer interactions using mocked DOM/WebGL boundaries; inspect the actual browser UI separately when changing visuals.

## Data and model changes

Keep all sample patients fictional. Preserve source identifiers and checked dates when editing drug summaries. Distinguish source-backed mechanisms from illustrative geometry and animation. Patient-specific kinetics, validated predictions, genetic interpretation and a secure clinical backend are not implemented.

Browser-local sessions are not committed or synchronised through Git. Use the app's export control if you need a fictional local session for a presentation.

## Hosting

`dist/` is ready for any static web host. `.openai/hosting.json` records the existing optional Sites project; it contains no access token. The GitHub repository and downloadable standalone app can be used without that hosting service.
