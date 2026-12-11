import Styles from "./index.css"
import { DrawActionBtn } from "./components/DrawActionBtn.tsx"
import { FileOptBtn } from "./components/FileOptBtn.tsx"
import { ColorOptBtn } from "./components/ColorOptBtn.tsx"

const title = "Hola jsx"

//---
import "./index.browser.ts"
//---

export default () => (
  <html>
  <head id="head">
    <title>{title}</title>
    <Styles media="all" />
  </head>
  <body>
    <div id="app">
      <main>
        <section id="actions">
          <aside id="topOpts">
            <button id="undoBtn">↩️</button>
            <button id="redoBtn">↪️</button>
          </aside>
          
          <aside id="leftOpts">
            <div id="drawOpts">
              <DrawActionBtn id="openFileOptsBtn" type="checkbox">📂</DrawActionBtn>
              <DrawActionBtn id="actionDrawBtn" checked>🖍️</DrawActionBtn>
              <DrawActionBtn id="actionEraseBtn">🧼</DrawActionBtn>
              <DrawActionBtn id="actionFillBtn">🪣</DrawActionBtn>
              <DrawActionBtn id="actionPickerBtn">💉</DrawActionBtn>
              <DrawActionBtn id="actionScrollingBtn" type="checkbox">👆</DrawActionBtn>
            </div>

            <div id="fileOpts">
              <FileOptBtn icon="💾" text="Save" />
            </div>
          </aside>

          <aside id="bottomOpts">
            <button>🎲</button>

            <div id="colorOpts" role="radiogroup">
              <div id="colorOptsShadowL">
                <div></div>
              </div>
              
              {Array.from({ length: 12 }, (_, i) => (
                <ColorOptBtn 
                  checked={i === 0} 
                  color={'rgba(0, 0, 0, 1)'.replace(/0/g, () => String(~~(Math.random() * 255)))} 
                  />
              ))}

              <ColorOptBtn color="rgba(255, 0, 0, 0.5)" />
              <ColorOptBtn color="rgba(0, 0, 255, 0.5)" />
              
              <div id="colorOptsShadowR">
                <div></div>
              </div>
            </div>

            <button>🎨</button>
          </aside>
        </section>

        <section id="workspace">
          <div id="mainCanvasCont">
            <canvas id="mainCanvas" width="300px" height="200px" ></canvas>
          </div>
        </section>
      </main>
    </div>

    <button id="btn" hidden></button>
  </body>
  </html>
)