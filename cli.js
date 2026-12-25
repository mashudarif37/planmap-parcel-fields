#!/usr/bin/env node
const fs = require('node:fs')
const transform = require('./index.js')

try {
  const args = process.argv.slice(2)
  if (args.length < 1) throw new Error('Usage: planmap-parcel-fields zone homes < layer.geojson')
  const layer = JSON.parse(fs.readFileSync(0, 'utf8'))
  const result = transform(layer, ...args)
  process.stdout.write(JSON.stringify(result) + '\n')
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
