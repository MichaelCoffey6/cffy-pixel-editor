import { $ } from "./utils.ts"
import { ColorPicker } from "../../ColorPicker/ColorPicker.ts"
console.log(ColorPicker);

export const undoBtn = $<HTMLButtonElement>('#undoBtn')
export const redoBtn = $<HTMLButtonElement>('#redoBtn')
export const workspace = $<HTMLDivElement>('#workspace')
export const colorPicker = $<ColorPicker>('#colorPicker')
export const actionDrawBtn = $<HTMLInputElement>('#actionDrawBtn')
export const actionScrollingInp = $<HTMLInputElement>('#actionScrollingBtn')
export const actionFillBtn = $<HTMLInputElement>('#actionFillBtn')
export const actionPickerBtn = $<HTMLInputElement>('#actionPickerBtn')
export const mainCanvas = $<HTMLCanvasElement>('#mainCanvas')
export const mainCtx = mainCanvas.getContext('2d')