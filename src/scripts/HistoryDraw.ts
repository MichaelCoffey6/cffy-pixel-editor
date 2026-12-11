export type historyEntrie = {
  imgData: ImageData,
  x: number,
  y: number
}

export class HistoryDraw extends Array<historyEntrie> {
  historyIndex = -1
  canvasCtx: CanvasRenderingContext2D
  canvas: HTMLCanvasElement
  backBtn: HTMLButtonElement
  nextBtn: HTMLButtonElement
  
  constructor (canvasCtx: CanvasRenderingContext2D, backBtn: HTMLButtonElement, nextBtn: HTMLButtonElement) {
    super()

    this.backBtn = backBtn
    this.nextBtn = nextBtn
    this.canvas = canvasCtx.canvas
    this.canvasCtx = canvasCtx
  }

  get now () {
    return this[this.historyIndex]
  }

  add (entrie: historyEntrie) {
    this.splice(++this.historyIndex)
    this.push(entrie)
    this.updateBtns()
  }

  next () {
    if (this.historyIndex === this.length - 1) return
    
    const historyIndex = ++this.historyIndex
    const { imgData, x, y } = this[historyIndex]
    
    this.canvasCtx.putImageData(imgData, x, y)
    this.updateBtns() 
  }

  back () {
    if (this.historyIndex === 0) return
    
    const historyIndex = --this.historyIndex
    const { imgData, x, y } = this[historyIndex]
    
    this.canvasCtx.putImageData(imgData, x, y)
    this.updateBtns()
  }

  clear () {
    this.splice(0, this.length)
  }

  updateBtns () {
    const { historyIndex } = this
    this.backBtn.disabled = historyIndex === 0
    this.nextBtn.disabled = historyIndex === this.length - 1
  }
}