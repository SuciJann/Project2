let secret = Math.floor(Math.random()*100) + 1;

const input = document.getElementById('guess');
const result = document.getElementById('result');
const btn = document.getElementById('btn');
const clap = document.getElementById('clapSound');
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettiPieces = [];

btn.addEventListener('click', check);

function check(){
  const val = Number(input.value);

  if(!val){
    result.textContent = 'Masukkan angka!';
    return;
  }

  if(val === secret){
    result.textContent = 'Benar! Kamu menang! 🎉';
    playConfetti();
    clap.play();
  } else if(val < secret){
    result.textContent = 'Terlalu kecil!';
  } else {
    result.textContent = 'Terlalu besar!';
  }
}

// ===== Confetti =====
function playConfetti(){
  confettiPieces = [];
  for(let i=0; i<3000; i++){
    confettiPieces.push({
      x: Math.random()*canvas.width,
      y: Math.random()*-50,
      size: Math.random()*8+4,
      color: `hsl(${Math.random()*360},100%,50%)`,
      speed: Math.random()*1+1
    });
  }
  requestAnimationFrame(updateConfetti);
}

function updateConfetti(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  confettiPieces.forEach(c=>{
    c.y += c.speed;
    ctx.fillStyle = c.color;
    ctx.fillRect(c.x,c.y,c.size,c.size);
  });

  if(confettiPieces.some(c => c.y < canvas.height)){
    requestAnimationFrame(updateConfetti);
  }
}
