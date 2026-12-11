import { State } from "./state.ts"
import { workspace, mainCanvas, mainCtx, undoBtn, redoBtn, colorPicker, actionDrawBtn, actionScrollingInp, actionFillBtn, actionPickerBtn } from "./const.ts"
import { getOffset, Line } from "./utils.ts"
import { floodFill } from "./fill.ts"
import { HistoryDraw } from "./HistoryDraw.ts"

;(() => {
  const { width: canvasW, height: canvasH } = mainCanvas
  const { x, y, width, height } = mainCanvas.getBoundingClientRect()
  const imgData = mainCtx.getImageData(0, 0, canvasW, canvasH)

  State.canvasRect.x = x
  State.canvasRect.y = y
  State.canvasRect.width = canvasW
  State.canvasRect.height = canvasH
  State.canvasRect.styleWidth = width
  State.canvasRect.styleHeight = height
  State.imgData = imgData
  State.history = new HistoryDraw(mainCtx, undoBtn, redoBtn)

  State.history.add({
    imgData,
    x: 0,
    y: 0
  })
})()

mainCanvas.addEventListener('pointerdown', event => {
  if (actionScrollingInp.checked) return
  if (actionPickerBtn.checked) return
  if (actionFillBtn.checked) return
  
  const { canvasRect, pointer } = State
  const { width: canvasW, height: canvasH } = canvasRect
  const { offsetX, offsetY } = getOffset(event)
  const { x, y, width, height } = mainCanvas.getBoundingClientRect()
  const imgData = mainCtx.getImageData(0, 0, canvasW, canvasH)

  canvasRect.x = x
  canvasRect.y = y
  canvasRect.styleWidth = width
  canvasRect.styleHeight = height
  
  pointer.startX = pointer.offsetX = offsetX
  pointer.startY = pointer.offsetY = offsetY

  State.imgData = imgData

  console.log('pointerdown')
})

mainCanvas.addEventListener('pointermove', event => {
  if (actionScrollingInp.checked) return
  if (actionPickerBtn.checked) return
  if (actionFillBtn.checked) return
  
  const { pointer, canvasRect, pxVisited } = State
  const { startX, startY } = pointer
  const { offsetX, offsetY } = getOffset(event)

  pointer.startX = pointer.offsetX
  pointer.startY = pointer.offsetY
  pointer.offsetX = offsetX
  pointer.offsetY = offsetY

  //mainCtx.putImageData(imgData, 0, 0)
  State.hasDrawChange = true

  Line(startX, startY, offsetX, offsetY, (x, y) => {
    const idx = y * canvasRect.width + x

    if (pxVisited.has(idx)) return
    
    mainCtx.fillRect(x, y, 1, 1)
    pxVisited.add(idx)
  })

  console.log('pointermove');
})

mainCanvas.addEventListener('pointerup', event => {
  const { canvasRect, pointer, currColor, pxVisited, history } = State
  const { offsetX, offsetY } = getOffset(event)
  const { imgData } = history.now

  pointer.offsetX = offsetX
  pointer.offsetY = offsetY
  pxVisited.clear()
  
  if (actionScrollingInp.checked) return

  if (actionDrawBtn.checked) {
    const { width: canvasW, height: canvasH } = canvasRect
    const imgData = mainCtx.getImageData(0, 0, canvasW, canvasH)

    history.add({
      imgData,
      x: 0,
      y: 0
    })
  }
  else if (actionFillBtn.checked) {
    console.log('fill');

    const colorData = imgData.data.slice()
    //colorData.set(imgData.data)
    
    const newImgData = new ImageData(colorData, imgData.width, imgData.height)
    const p1 = performance.now()
    
    floodFill(colorData.buffer, imgData.width, imgData.height, offsetX, offsetY, currColor)
    console.log(performance.now() - p1);

    mainCtx.putImageData(newImgData, 0, 0)
    State.imgData = newImgData

    history.add({
      imgData: newImgData,
      x: 0,
      y: 0
    })
  }
  else if (actionPickerBtn.checked) {
    const idx = (offsetY * canvasRect.width + offsetX) * 4
    const rgba = Array.from(imgData.data.slice(idx, idx + 4))
    const [ r, g, b, a ] = State.currColor = rgba
    colorPicker.setColor('RGBA', [ r, g, b, +(1 / 255 * a).toFixed(2) ])
    console.log(idx, r, g, b, a)
  }

  console.log('pointerup');
})

workspace.addEventListener('scrollend', () => {
  const { canvasRect } = State
  const { x, y, width, height } = mainCanvas.getBoundingClientRect()
  canvasRect.x = x
  canvasRect.y = y
  canvasRect.styleWidth = width
  canvasRect.styleHeight = height

  console.log('scrollend');
})