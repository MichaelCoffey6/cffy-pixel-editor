import path from "node:path"
import esbuild from "esbuild"
import ts from "typescript"
import * as acorn from "acorn"
import acornJSX from "acorn-jsx"
import CffyParser from "./lib/cffy-parser.mjs"

const { watch } = await CffyParser({
  esbuild,
  ts,
  acorn,
  acornJSX,
  wasmURL: false,
  write: true,
  outDir: path.resolve('./dist/'),
  tagsURL: path.resolve('./CffyReactive/index.mjs')
})

await watch('./src/index.tsx', { once: process.argv[2] !== '--watch' })