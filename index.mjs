import CffyStatic from "cffy-static"

const { watch } = await CffyStatic()

await watch({ 
  filePath: './src/index.tsx',
  outDir: './dist/',
  write: true, 
  once: process.argv[2] !== '--watch'
})