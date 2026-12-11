import { State } from "./state.ts"

export type objStyles = {
  [key in keyof CSSStyleDeclaration]?: string |  objStyles;
} 

export const $ = <T extends Element> (sel: string, ctx: Element | Document | DocumentFragment = document): T => ctx.querySelector(sel)

export const objToSheet = (obj: Record<string, objStyles> = {}): string => 
  Object.entries(obj)
    .map(([selector, rules]) => 
      `${selector} {`.concat(
        Object.entries(rules).map(([key, value]) => {
          if (typeof value === 'object') return objToSheet({ [key]: value })
          else if (typeof value !== 'string') { return 'css error' }
          else return `${
            key.startsWith('--')
             ? key
             : key.replace(/[A-Z]/g, l => '-'.concat(l.toLowerCase()))
          }: ${value};`
        }).join(';'),
      '}')
    ).join(' ')

export const getOffset = (event: PointerEvent) => {
  const { x, y, width, height, styleWidth, styleHeight } = State.canvasRect
  const { clientX, clientY } = event instanceof TouchEvent
    ? event.changedTouches[0]
    : event
  
  const offsetX = Math.round(width / styleWidth * (clientX - x))
  const offsetY = Math.round(height / styleHeight * (clientY - y))
  
  return { offsetX, offsetY, clientX, clientY }
}

export function Line (f: number, a: number, i: number, t: number, M: (x: number, y: number) => void) {
  const h = Math.abs(i - f),
    o = f < i ? 1 : -1,
    e = -Math.abs(t - a), 
    l = a < t ? 1 : -1
  
  let r = h + e
  let n: number
  
  for (; ; ) {
    if (M(f, a), n = 2 * r, n >= e) {
      if (f === i) break;
      r += e
      f += o
    }
    
    if (n <= h) {
      if (a === t) break
      r += h
      a += l
    }
  }
}

export const fillJS: (data: Uint8ClampedArray, fill_rgba: Uint8ClampedArray | number[], ...args: number[]) => void = (
  data,
  fill_rgba,
  start_x,
  start_y,
  canvas_width,
  canvas_height
) => {
  const [fill_r, fill_g, fill_b, fill_a] = fill_rgba
  start_x = Math.max(0, Math.min(Math.floor(start_x), canvas_width - 1));
	start_y = Math.max(0, Math.min(Math.floor(start_y), canvas_height - 1));
	
	let pixel_pos = (start_y * canvas_width + start_x) * 4;
	
	const stack = [[start_x, start_y]];
	
	const start_r = data[pixel_pos + 0];
	const start_g = data[pixel_pos + 1];
	const start_b = data[pixel_pos + 2];
	const start_a = data[pixel_pos + 3];

	if (fill_r == start_r && fill_g == start_g && fill_b == start_b && fill_a == start_a) {
    return [start_r,start_g,start_b,start_a];
  }
	
	while (stack.length) {
		const new_pos = stack.pop();
		let x = new_pos[0];
		let y = new_pos[1];

		pixel_pos = (y * canvas_width + x) * 4;
		
		while (should_fill_at(pixel_pos)) {
			y--;
			pixel_pos = (y * canvas_width + x) * 4;
		}
		
		let reach_left = false;
		let reach_right = false;
		
		while (true) {
			y++;
			pixel_pos = (y * canvas_width + x) * 4;

			if (!(y < canvas_height && should_fill_at(pixel_pos))) {
				break;
			}

			do_fill_at(pixel_pos);

			if (x > 0) {
				if (should_fill_at(pixel_pos - 4)) {
					if (!reach_left) {
						stack.push([x - 1, y]);
						reach_left = true;
					}
				} else if (reach_left) {
					reach_left = false;
				}
			}

			if (x < canvas_width - 1) {
				if (should_fill_at(pixel_pos + 4)) {
					if (!reach_right) {
						stack.push([x + 1, y]);
						reach_right = true;
					}
				} else if (reach_right) {
					reach_right = false;
				}
			}

			pixel_pos += canvas_width * 4;
		}
	}
	
	function should_fill_at(pixel_pos: number) {
		return (
			// matches start color (i.e. region to fill)
			data[pixel_pos + 0] === start_r &&
			data[pixel_pos + 1] === start_g &&
			data[pixel_pos + 2] === start_b &&
			data[pixel_pos + 3] === start_a
		);
	}

	function do_fill_at(pixel_pos: number) {
		data[pixel_pos + 0] = fill_r;
		data[pixel_pos + 1] = fill_g;
		data[pixel_pos + 2] = fill_b;
		data[pixel_pos + 3] = fill_a;
	}
}