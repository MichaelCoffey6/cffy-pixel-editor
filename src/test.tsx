
//---
import { color } from "./test2.ts"

const btn = document.querySelector('#btn') as HTMLButtonElement
btn.style.color = color

const span = <span>color: {color}</span> as unknown as HTMLSpanElement
btn.append(span)
console.log(span);
//---

export const Button: React.FC<{ children: string, id: string }> = ({ children, ...props }) => (
  <button {...props}>{children}</button>
)