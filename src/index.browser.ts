import { State } from "./scripts/state.ts"
import { $ } from "./scripts/utils.ts"
import { mainCtx, undoBtn, redoBtn } from "./scripts/const.ts"
import "./scripts/canvasZoom.ts"
import "./scripts/pointer.ts"

const colorOpts = $<HTMLDivElement>('#colorOpts')
const leftOpts = $<HTMLDivElement>('#leftOpts')
const fileOpts = $<HTMLDivElement>('#fileOpts')
const openFileOptsBtn = $<HTMLInputElement>('#openFileOptsBtn')
const leftOptsWidth = leftOpts.scrollWidth
const leftOptsHeigth = leftOpts.clientHeight
const fileOptsWidth = fileOpts.clientWidth
const fileOptsHeight = fileOpts.clientHeight
const colorOptsWidth = colorOpts.scrollWidth - colorOpts.clientWidth

colorOpts.style.setProperty('--width', `${colorOptsWidth}px`)
leftOpts.style.setProperty('--leftopts-height', `${leftOptsHeigth}px`)

openFileOptsBtn.addEventListener('change', () => {
  if (!openFileOptsBtn.checked) {
    leftOpts.style.width = ""
    leftOpts.style.height = ""
    leftOpts.scrollLeft = 0
    return
  }

  leftOpts.style.width = `${fileOptsWidth}px`
  leftOpts.style.height = `${fileOptsHeight}px`
  leftOpts.scrollLeft = leftOptsWidth + 2
})

colorOpts.addEventListener('change', ({ target }) => {
  const colorOpt = (target as HTMLDivElement).closest('label')
  const colorStr = mainCtx.fillStyle = colorOpt.style.getPropertyValue('--color')
  console.log(State.currColor = colorStr.match(/(0.)?\d+/g).map(str => +str))
})

undoBtn.addEventListener('click', () => {
  State.history.back()
})

redoBtn.addEventListener('click', () => {
  State.history.next()
})

window.addEventListener('click', ({ target }) => {
  if (!openFileOptsBtn.checked || leftOpts.contains(target as Element)) return
  
  openFileOptsBtn.checked = false
  openFileOptsBtn.dispatchEvent(new Event('change'))
})