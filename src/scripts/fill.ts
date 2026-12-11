type Point = {
  x: number,
  y: number
}

export function floodFill(
  dataBuffer: ArrayBuffer,
  width: number,
  height: number,
  x: number,
  y: number,
  color: number[],
  onComplete?: (buffer: ArrayBuffer) => void
) {
  let point: Point = null;
  const colorData = new Uint8ClampedArray(dataBuffer)
  const visited = new Set<number>();
  const added = new Set<number>();
  const candidatePoints = createStaticStack(width * height);
  const startIdx = (y * width + x) * 4
  const startColor = colorData.slice(startIdx, startIdx + 4)
  const { 3: supA } = color
  const [ startR, startG, startB, startA ] = startColor
  const alpha = +(supA + (1 / 255 * startA) * (1 - supA)).toFixed(2)
  
  const [ r, g, b, a ] = !(supA > 0 && supA < 1 && startA < 255 && startA > 0)
    ? color
    : Array.from(color.slice(0, 3), (supColor, i) => {
      const { [i]: baseColor } = startColor
      return (supColor * supA) + (baseColor * (1 - supA))
    }).concat(alpha)

  console.log(r, g, b, a);
  
  candidatePoints.push({ x, y });

  function addCandidate(xCoord: number, yCoord: number) {
    if (xCoord < 0 || xCoord > width - 1 || yCoord < 0 || yCoord > height - 1) {
      return;
    }

    const idx = (yCoord * width + xCoord) * 4
    
    if (!added.has(idx) && !visited.has(idx)) {
      candidatePoints.push({
        x: xCoord,
        y: yCoord,
      });

      added.add(idx)
    }
  }
  
  function isWhite(idx: number) {
    return (
      colorData[idx] === startR &&
      colorData[idx + 1] === startG &&
      colorData[idx + 2] === startB &&
      colorData[idx + 3] === startA
    )
  }

  while (point = candidatePoints.shift()) {
    const idx = (point.y * width + point.x) * 4;

    if (visited.has(idx)) continue

    const alphaIdx = idx + 3;
    visited.add(idx)
    added.delete(idx)

    const currentPointIsWhite = isWhite(idx);
    const canFill = currentPointIsWhite;

    if (!canFill) continue
    
    addCandidate(point.x, point.y - 1);
    addCandidate(point.x, point.y + 1);
    addCandidate(point.x - 1, point.y);
    addCandidate(point.x + 1, point.y);

    colorData[idx] = r;
    colorData[idx + 1] = g;
    colorData[idx + 2] = b;
    colorData[alphaIdx] = 255 * a;
  }

  if (onComplete) {
    onComplete(colorData.buffer);
  }
}

// A very simple stack structure, that preallocates an array size and only
// supports push and shift operations
function createStaticStack(size: number) {
  const arr = new Array<Point>(size);
  let shiftNextIdx = 0;
  let pushNextIdx = 0;

  return {
    push: (item: Point) => {
      if (pushNextIdx >= arr.length) {
        arr.push(item);
        pushNextIdx = arr.length;
      } else {
        arr[pushNextIdx] = item;
        pushNextIdx++;
      }
    },
    shift: () => {
      if (shiftNextIdx < pushNextIdx) {
        const item = arr[shiftNextIdx];
        shiftNextIdx++;
        return item;
      }
      return null;
    },
  };
}