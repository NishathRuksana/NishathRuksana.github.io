# nishathruksana.github.io

Portfolio website of **Nishath Ruksana**, Web/GIS Developer in Calgary, Alberta.

Live site: https://nishathruksana.github.io

Built with Next.js, Tailwind CSS, Leaflet, Turf.js and d3-geo.

## Source

The site is built with Next.js 15 and Tailwind CSS as a static export. Source lives in `app-src/`.

```
cd app-src
npm install
npm run build        # writes app-src/out
cp -r out/. ..       # copy the export to the repo root, which GitHub Pages serves
```

Live maps use City of Calgary Open Data (building permits, transit routes), CARTO basemaps and OpenStreetMap data.
