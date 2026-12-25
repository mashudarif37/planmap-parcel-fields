module.exports = function transform(layer, ...fields) {
  if (layer?.type !== 'FeatureCollection' || !Array.isArray(layer.features)) {
    throw new Error('Expected a GeoJSON FeatureCollection')
  }
  return mapFeatures(layer, feature => {
    const props = Object.entries(feature.properties ?? {}).filter(([key]) => fields.includes(key))
    return { ...feature, properties: Object.fromEntries(props) }
  })
}

function mapFeatures(layer, transform) {
  return { ...layer, features: layer.features.map(transform) }
}
