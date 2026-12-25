# planmap-parcel-fields

Keep selected attributes in a parcel layer. Requires Node.js 18+.

## How it works

```text
Parcel attributes  →  keep zone and homes  →  same parcel outlines
```

![The output retains zone and homes and drops the survey column.](docs/example.png)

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
