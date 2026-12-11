import { mainCanvas, mainCtx, actionScrollingInp } from "./const.ts"

// Dibuja algo de ejemplo una sola vez
function dibujarContenido() {
  mainCtx.fillStyle = '#ff6b35';
  mainCtx.fillRect(100, 100, 200, 200);
  mainCtx.fillStyle = '#4ecdc4';
  mainCtx.beginPath();
  mainCtx.arc(400, 300, 80, 0, Math.PI * 2);
  mainCtx.fill();
  mainCtx.fillStyle = '#fff';
  mainCtx.font = '32px Arial';
  mainCtx.fillText('Pinch para zoom', 250, 50);
}

dibujarContenido();

// Estado del zoom visual
let scale = 1;
const minScale = 1;
const maxScale = 5;
let initialScale = 1;

// Touch
let initialDist = 0;

function getTouchDist({ touches: [ touch1, touch2 ] }: TouchEvent) {
  const dx = touch1.clientX - touch2.clientX;
  const dy = touch1.clientY - touch2.clientY;
  return Math.sqrt(dx * dx + dy * dy);
}

function aplicarScale(nuevoScale: number) {
  scale = Math.min(maxScale, Math.max(minScale, nuevoScale));
  //mainCanvas.style.transform = `scale(${scale})`;
  mainCanvas.style.setProperty('--scale', String(scale))
}

mainCanvas.addEventListener('touchstart', (e) => {
  if (!actionScrollingInp.checked) return 
  
  if (e.touches.length === 2) {
    e.preventDefault();
    initialDist = getTouchDist(e);
    initialScale = scale;
  }
});

mainCanvas.addEventListener('touchmove', (e) => {
  if (!actionScrollingInp.checked) return 
  
  if (e.touches.length === 2) {
    e.preventDefault();
    const currentDist = getTouchDist(e);
    const delta = currentDist / initialDist;
    aplicarScale(initialScale * delta);
  }
});

// Zoom con rueda para desktop
mainCanvas.addEventListener('wheel', (e) => {
  if (!actionScrollingInp.checked) return 
  
  e.preventDefault();
  const delta = e.deltaY > 0 ? 0.9 : 1.1;
  aplicarScale(scale * delta);
});

// Doble tap para resetear
/*let lastTap = 0;
mainCanvas.addEventListener('touchend', (e) => {
  if (!actionScrollingInp.checked) return 
  
  const now = Date.now();
  if (now - lastTap < 300 && e.touches.length === 0) {
    aplicarScale(1);
  }
  lastTap = now;
});*/