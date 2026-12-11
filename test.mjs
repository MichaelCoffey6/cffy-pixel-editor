import esbuild from "esbuild"

const result = await esbuild.build({
  stdin: {
    contents: `
      import css from "./test/styles.css"
      console.log(css);
      export const Component = () => {
        return 
      }
    `,
    loader: 'js',
    resolveDir: './'
  },
  
  loader: {
    '.css': 'css'
  },
  globalName: 'CffyApp',
  write: false,
  bundle: true,
  format: 'esm',
  jsx: 'preserve',
})

const [{ text: contentsText }] = result.outputFiles
console.log(contentsText.replace(/\(\) \=\>/, `async () =>`));