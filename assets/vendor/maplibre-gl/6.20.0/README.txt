MapLibre GL JS 6.20.0
====================
Vendored on 2026-12-03 from the official npm release:
https://registry.npmjs.org/maplibre-gl/-/maplibre-gl-6.20.0.tgz
Upstream source: https://github.com/maplibre/maplibre-gl-js/tree/v6.20.0

The following upstream files are unmodified. See LICENSE.txt for the BSD
3-Clause license and bundled notices. No npm install is needed to build the site.

SHA-256:
maplibre-gl.mjs
3e7652abcc851c11130c2cf8420466a6406fa21005b7dead60c3cbd822daf5f9
maplibre-gl-worker.mjs
03106a5a6e0cff7d459d36f6ca0c3fdea15cfcacec85b5ad19370a49512de598
maplibre-gl.css
a90798a1953017790e590f7e1bd35ff103a8a4263972cb47290b78adf86f8c20
LICENSE.txt
ee5fc05a0677eaf69601d2c7db0d9ecd6cc27c3abc1d0733bc9ed34707cf8ef2

The engine, CSS and worker are loaded only near the Travel map viewport.
The larger source maps/development bundles are intentionally omitted.
Browser debugging may report the missing optional source maps; normal map
rendering does not request or depend on them.

To update: choose a fixed official release, replace all four files together,
record its checksums, and update the version paths in _includes/travel-map.html.
Check the upstream migration guide before upgrading, then verify ESM/worker
MIME types, style compatibility, theme switching and local fallback behavior.

Basemap/data/service credits are in assets/maps/NOTICE.txt.
