const canvas = document.getElementById('gpuCanvas');
const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
const fpsDisplay = document.getElementById('fps');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resolutionSelect = document.getElementById('resolution');

let animationId;
let lastTime = performance.now();
let frameCount = 0;

let numCubes = 10; // 큐브 수
let cubeAngles = Array(numCubes).fill(0);

function resizeCanvas() {
  let width, height;
  const choice = resolutionSelect.value;

  if(choice === '480') {
    width = 854; height = 480;
  } else if(choice === '720') {
    width = 1280; height = 720;
  } else {
    width = 1920; height = 1080;
  }

  canvas.width = width;
  canvas.height = height;
  gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
}

function drawCube(index) {
  // 단순 색상 랜덤화로 시각적 효과
  gl.clearColor(Math.random(), Math.random(), Math.random(), 1.0);
  gl.clear(gl.COLOR_BUFFER_BIT);
}

function draw() {
  frameCount++;
  for(let i=0;i<numCubes;i++){
    cubeAngles[i] += 0.01 + i*0.005; // 회전 각도 증가
    drawCube(i);
  }

  const now = performance.now();
  if(now - lastTime >= 1000) {
    fpsDisplay.textContent = `FPS: ${frameCount}`;
    frameCount = 0;
    lastTime = now;
  }

  animationId = requestAnimationFrame(draw);
}

startBtn.onclick = () => {
  resizeCanvas();
  draw();
};

stopBtn.onclick = () => {
  cancelAnimationFrame(animationId);
};

window.addEventListener('resize', () => {
  if(animationId) resizeCanvas();
});
