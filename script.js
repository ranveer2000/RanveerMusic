const canvas = document.getElementById('rainCanvas');
const ctx = canvas.getContext('2d');
ctx.lineCap = "round";

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Splash {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 4;
    this.vy = -Math.random() * 3;
    this.alpha = 1;
  }
  update() {
    this.vy += 0.2;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 0.05;
  }
  draw() {
    ctx.strokeStyle = `rgba(207,201,255,${this.alpha})`;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x + 1, this.y + 1);
    ctx.stroke();
  }
}

class Raindrop {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * -canvas.height;
    this.length = Math.random() * 20 + 15;
    this.speed = Math.random() * 8 + 8;
    this.opacity = Math.random() * 0.4 + 0.2;
    this.grounded = false;
    this.splashes = [];
  }
  update() {
    if (!this.grounded) {
      this.y += this.speed;
      if (this.y > canvas.height - 20) {
        this.grounded = true;
        for (let i = 0; i < 3; i++) {
          this.splashes.push(new Splash(this.x, canvas.height - 20));
        }
      }
    } else {
      this.splashes.forEach(s => s.update());
      this.splashes = this.splashes.filter(s => s.alpha > 0);
      if (this.splashes.length === 0) {
        this.reset();
      }
    }
  }
  draw() {
    if (!this.grounded) {
      ctx.strokeStyle = `rgba(207,201,255,${this.opacity})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x + 2, this.y + this.length);
      ctx.stroke();
    } else {
      this.splashes.forEach(s => s.draw());
    }
  }
}

const raindrops = Array.from({ length: 500 }, () => new Raindrop());

function drawRain() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  raindrops.forEach(drop => {
    drop.update();
    drop.draw();
  });
  requestAnimationFrame(drawRain);
}

const lightning = document.querySelector('.lightning');
function flashLightning() {
  lightning.style.opacity = 1;
  setTimeout(() => lightning.style.opacity = 0, 100);
  setTimeout(() => lightning.style.opacity = 1, 200);
  setTimeout(() => lightning.style.opacity = 0, 250);
}

function randomLightning() {
  setTimeout(() => {
    flashLightning();
    randomLightning();
  }, Math.random() * 5000 + 2000);
}

drawRain();
randomLightning();


const emotionsBox = document.querySelector('.emotions-box');

emotionsBox.addEventListener('mouseenter', () => {
  document.body.classList.add('emotions-hover');
});

emotionsBox.addEventListener('mouseleave', () => {
  document.body.classList.remove('emotions-hover');
});


document.addEventListener("DOMContentLoaded", function() {
  const videos = document.querySelectorAll(".post-video");

  videos.forEach(video => {
    video.addEventListener("play", () => {
      videos.forEach(otherVideo => {
        if (otherVideo !== video) {
          otherVideo.pause();
        }
      });
    });
  });
});
