import type { HistoryDraw } from "./HistoryDraw.ts"

export const State = {
  canvasRect: {
    x: 0,
    y: 0, 
    width: 0, 
    height: 0,
    styleWidth: 0, 
    styleHeight: 0
  },
  pointer: {
    offsetX: 0,
    offsetY: 0,
    startX: 0,
    startY: 0,
  },
  hasDrawChange: false,
  imgData: null as ImageData,
  history: null as HistoryDraw,
  pxVisited: new Set<number>(),
  currColor: [ 255, 0, 0, 1 ],
}