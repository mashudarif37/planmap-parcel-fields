# planmap-parcel-fields

Keep selected attributes in a parcel layer. Requires Node.js 18+.

## Install from GitHub

```sh
npm install --global github:mashudarif37/planmap-parcel-fields
```

## Use with QGIS

Export your layer as GeoJSON, then run

```sh
planmap-parcel-fields zone homes < layer.geojson > result.geojson
```

List one or more field names. Geometry and feature IDs are preserved. Absent fields are skipped.

Open the resulting GeoJSON in QGIS.
