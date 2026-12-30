# Kyma

Static marketing site for [kymahq.com](https://kymahq.com). The checked-in HTML, assets, sitemap and robots file work with the existing GitHub Pages publishing source. No server-side JavaScript or deployment change is required.

## Local work

Use Node 22 or newer. From the repository root run these commands.

```sh
npm ci
npm run build
npm run check
python3 -m http.server 3000
```

Open [the local homepage](http://localhost:3000/). Serve from the domain root so the canonical routes, icons and assets resolve correctly. The browser runs the demo locally using fictional data. The production hostname enables the existing analytics integration.

## Publishing from Claude or Codex

Point your agent at [the editorial workflow](_source/editorial.md). Use a feature branch, build, review a preview and commit the source plus generated output together. The current production branch is main. A push to main can publish.

- Edit articles in `_source/guides`, commercial suites in `_source/solutions`, individual tools in `_source/products`, institutions in `_source/industries` and financial products in `_source/journeys`. A filename becomes its directory URL.
- Catalogue grouping and legacy redirects live in `_source/catalogue.js`. Suite membership and industry links come from Markdown front matter. The Acquisition and Conversion illustrations live in `_source/acquisition.js` and `_source/conversion.js`. They share colours, layout and light pulses in `_source/suite-art.js`. The other optical illustrations live in `_source/optics.js`.
- Shared navigation, homepage, product links and footer live in `_source/layout.js`. Other page bodies are in `_source/pages`. Templates and metadata are in `_source/build.js`.
- Edit `styles.css`, `script.js`, `hero.js` and `demo.js` directly. The build doesn't rewrite these files.
- Add icons using the layout helper, or register runtime-only icon names in the build. Lucide and font licences are under `assets`.
- Removing or moving a source also requires removing the previously generated page and updating links. Retain important old URLs.

## Demo checks

The homepage prism combines a glass render of the Kyma mark with CSS light effects. The five illustrative examples and their markup live in `_source/hero.js`. Each pulse pairs one incoming request or business need with three results and a matching closing line. Check the single white beam and spectrum at rest and during each pulse. Clicking the artwork should have no effect. Check that all five examples rotate automatically and loop. On wide screens, the request travels with the white pulse and the results follow the coloured light. At 840px and below, only the two-line outcome accompanies the larger prism, without icons or side captions. With reduced motion enabled, the artwork and first outcome stay static.

Follow “See how Kyma sells” to the campaign demo and check each of the four conversations. With reduced motion enabled, the selected transcript is available immediately.

Follow the application links from product or solution pages (for example `/?journey=loan#demo`). Use Personal loan, Credit card and Insurance. Switch channel after the first answer and verify the second question persists. Edit an answer, decline consent and confirm the funnel remains at 52 submissions. Resume, submit and check it reaches 53. Configure WhatsApp and upfront guidance and confirm the restarted flow explains the second field. Figures are synthetic. The separate agent permission example is a roadmap concept.
