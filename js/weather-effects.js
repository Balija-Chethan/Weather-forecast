/* 
  CHOTA Forecasting - Canvas Weather Effects Engine
  A high-performance animation script that draws real-time weather overlays (rain, lightning, clouds, snow, wind, starry skies)
  directly onto a background canvas layer.
*/

class WeatherEffectsEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.animationFrameId = null;
    this.activeEffect = 'sunny'; // Default
    this.isDay = true;
    this.width = 0;
    this.height = 0;
    
    // Lightning controller
    this.flashActive = false;
    this.flashOpacity = 0;

    this.init();
  }

  init() {
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
    this.startAnimationLoop();
  }

  resizeCanvas() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
    this.setupParticles();
  }

  setEffect(effectName, isDay = true) {
    const normEffect = effectName.toLowerCase();
    let targetEffect = 'sunny';
    
    if (normEffect.includes('sunny') || normEffect.includes('clear')) {
      targetEffect = isDay ? 'sunny' : 'night';
    } else if (normEffect.includes('rain') || normEffect.includes('drizzle') || normEffect.includes('shower')) {
      targetEffect = 'rainy';
    } else if (normEffect.includes('thunder') || normEffect.includes('storm')) {
      targetEffect = 'thunderstorm';
    } else if (normEffect.includes('cloud') || normEffect.includes('overcast') || normEffect.includes('mist')) {
      targetEffect = 'cloudy';
    } else if (normEffect.includes('fog') || normEffect.includes('haze') || normEffect.includes('dust')) {
      targetEffect = 'fog';
    } else if (normEffect.includes('snow') || normEffect.includes('ice') || normEffect.includes('sleet') || normEffect.includes('blizzard')) {
      targetEffect = 'snow';
    } else if (normEffect.includes('wind') || normEffect.includes('gale') || normEffect.includes('breeze')) {
      targetEffect = 'wind';
    } else {
      // Fallback
      targetEffect = isDay ? 'sunny' : 'night';
    }

    if (this.activeEffect !== targetEffect || this.isDay !== isDay) {
      console.log(`[Canvas Effect] Changing weather animation to: ${targetEffect} (${isDay ? 'Day' : 'Night'})`);
      this.activeEffect = targetEffect;
      this.isDay = isDay;
      this.setupParticles();
    }
  }

  setupParticles() {
    this.particles = [];
    const count = this.getParticleCount();

    if (this.activeEffect === 'rainy' || this.activeEffect === 'thunderstorm') {
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height - this.height,
          vy: 8 + Math.random() * 12,
          vx: -2 - Math.random() * 2,
          len: 15 + Math.random() * 15,
          opacity: 0.15 + Math.random() * 0.3
        });
      }
    } else if (this.activeEffect === 'snow') {
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 2 + Math.random() * 4,
          d: Math.random() * count,
          vy: 1 + Math.random() * 2,
          vx: Math.random() * 1 - 0.5
        });
      }
    } else if (this.activeEffect === 'night') {
      // Setup stars
      const starCount = Math.floor(this.width * this.height / 6000);
      for (let i = 0; i < starCount; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 0.5 + Math.random() * 1.5,
          opacity: Math.random(),
          speed: 0.01 + Math.random() * 0.02
        });
      }
    } else if (this.activeEffect === 'fog' || this.activeEffect === 'cloudy') {
      // Setup misty clouds/dust
      const fogCount = 12;
      for (let i = 0; i < fogCount; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height * 0.8,
          r: 120 + Math.random() * 150,
          vx: 0.1 + Math.random() * 0.3,
          opacity: 0.05 + Math.random() * 0.08
        });
      }
    } else if (this.activeEffect === 'wind') {
      for (let i = 0; i < 20; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          len: 100 + Math.random() * 150,
          vx: 4 + Math.random() * 4,
          vy: Math.random() * 1 - 0.5,
          opacity: 0.05 + Math.random() * 0.08
        });
      }
    } else if (this.activeEffect === 'sunny') {
      // Light dust particles float in sun rays
      for (let i = 0; i < 25; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 1.5 + Math.random() * 3,
          vx: Math.random() * 0.4 - 0.2,
          vy: -0.2 - Math.random() * 0.4,
          opacity: 0.1 + Math.random() * 0.2
        });
      }
    }
  }

  getParticleCount() {
    const isMobile = this.width < 768;
    if (this.activeEffect === 'rainy') return isMobile ? 80 : 180;
    if (this.activeEffect === 'thunderstorm') return isMobile ? 120 : 250;
    if (this.activeEffect === 'snow') return isMobile ? 50 : 120;
    return 100;
  }

  startAnimationLoop() {
    const tick = () => {
      this.draw();
      this.animationFrameId = requestAnimationFrame(tick);
    };
    tick();
  }

  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    if (this.activeEffect === 'rainy' || this.activeEffect === 'thunderstorm') {
      this.drawRain();
      if (this.activeEffect === 'thunderstorm') {
        this.drawLightning();
      }
    } else if (this.activeEffect === 'snow') {
      this.drawSnow();
    } else if (this.activeEffect === 'night') {
      this.drawStars();
    } else if (this.activeEffect === 'fog' || this.activeEffect === 'cloudy') {
      this.drawFog();
    } else if (this.activeEffect === 'wind') {
      this.drawWind();
    } else if (this.activeEffect === 'sunny') {
      this.drawSunny();
    }
  }

  drawRain() {
    this.ctx.strokeStyle = this.isDay ? 'rgba(174, 219, 240, 0.4)' : 'rgba(100, 150, 200, 0.35)';
    this.ctx.lineWidth = 1.5;
    this.ctx.lineCap = 'round';

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      this.ctx.beginPath();
      this.ctx.moveTo(p.x, p.y);
      this.ctx.lineTo(p.x + p.vx, p.y + p.len);
      this.ctx.stroke();

      // Update positions
      p.y += p.vy;
      p.x += p.vx;

      // Wrap around screen bottom
      if (p.y > this.height) {
        p.y = -p.len;
        p.x = Math.random() * this.width;
      }
    }
  }

  drawLightning() {
    // Random chance of triggering lightning flash
    if (!this.flashActive && Math.random() < 0.003) {
      this.flashActive = true;
      this.flashOpacity = 0.5 + Math.random() * 0.4;
    }

    if (this.flashActive) {
      this.ctx.fillStyle = `rgba(255, 255, 255, ${this.flashOpacity})`;
      this.ctx.fillRect(0, 0, this.width, this.height);
      
      // Decay lightning brightness
      this.flashOpacity -= 0.05 + Math.random() * 0.05;
      if (this.flashOpacity <= 0) {
        this.flashActive = false;
      }

      // Draw branching lightning lines
      if (Math.random() < 0.3) {
        this.ctx.strokeStyle = 'rgba(230, 242, 255, 0.9)';
        this.ctx.lineWidth = 3 + Math.random() * 3;
        this.ctx.beginPath();
        let currentX = Math.random() * this.width;
        let currentY = 0;
        this.ctx.moveTo(currentX, currentY);

        while (currentY < this.height * 0.7) {
          currentX += (Math.random() * 60 - 30);
          currentY += (Math.random() * 40 + 20);
          this.ctx.lineTo(currentX, currentY);
        }
        this.ctx.stroke();
      }
    }
  }

  drawSnow() {
    this.ctx.fillStyle = this.isDay ? 'rgba(255, 255, 255, 0.8)' : 'rgba(220, 240, 255, 0.6)';
    this.ctx.beginPath();

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      this.ctx.moveTo(p.x, p.y);
      this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);

      // Update position with dynamic sway
      p.y += p.vy;
      p.x += Math.sin(p.d) * 0.6 + p.vx;
      p.d += 0.01;

      // Wrap around
      if (p.y > this.height) {
        p.y = -10;
        p.x = Math.random() * this.width;
      }
      if (p.x > this.width || p.x < 0) {
        p.x = Math.random() * this.width;
      }
    }
    this.ctx.fill();
  }

  drawStars() {
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      this.ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      this.ctx.fill();

      // Twinkle twinkle
      p.opacity += p.speed;
      if (p.opacity > 1 || p.opacity < 0.1) {
        p.speed = -p.speed;
      }
    }

    // Draw crescent moon if clear night
    const moonX = this.width - 150;
    const moonY = 120;
    
    this.ctx.shadowBlur = 30;
    this.ctx.shadowColor = 'rgba(255, 255, 255, 0.2)';
    this.ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
    this.ctx.beginPath();
    this.ctx.arc(moonX, moonY, 40, 0, Math.PI * 2);
    this.ctx.fill();

    // Subtract shadow to make crescent
    this.ctx.shadowBlur = 0;
    this.ctx.fillStyle = 'rgba(2, 6, 23, 0.85)'; // Mask color (matches night bg)
    this.ctx.beginPath();
    this.ctx.arc(moonX - 15, moonY - 5, 38, 0, Math.PI * 2);
    this.ctx.fill();
  }

  drawFog() {
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const grad = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      
      const fogColor = this.isDay ? '255, 255, 255' : '100, 110, 130';
      grad.addColorStop(0, `rgba(${fogColor}, ${p.opacity})`);
      grad.addColorStop(0.5, `rgba(${fogColor}, ${p.opacity * 0.5})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      this.ctx.fillStyle = grad;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      this.ctx.fill();

      // Move drift
      p.x += p.vx;
      if (p.x - p.r > this.width) {
        p.x = -p.r;
        p.y = Math.random() * this.height * 0.8;
      }
    }
  }

  drawWind() {
    this.ctx.strokeStyle = this.isDay ? 'rgba(255, 255, 255, 0.12)' : 'rgba(56, 189, 248, 0.08)';
    this.ctx.lineWidth = 2.5;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      this.ctx.beginPath();
      this.ctx.moveTo(p.x, p.y);
      this.ctx.lineTo(p.x + p.len, p.y + p.vy);
      this.ctx.stroke();

      p.x += p.vx;
      p.y += p.vy;

      if (p.x > this.width) {
        p.x = -p.len;
        p.y = Math.random() * this.height;
      }
    }
  }

  drawSunny() {
    // Draw sunbeams/ambient sun rays in top right
    const sunX = this.width - 100;
    const sunY = 100;
    const maxRadius = Math.max(this.width, this.height) * 0.4;
    
    const grad = this.ctx.createRadialGradient(sunX, sunY, 50, sunX, sunY, maxRadius);
    grad.addColorStop(0, 'rgba(253, 224, 71, 0.2)');
    grad.addColorStop(0.3, 'rgba(249, 115, 22, 0.05)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');

    this.ctx.fillStyle = grad;
    this.ctx.fillRect(0, 0, this.width, this.height);

    // Floating sun-dust particles
    this.ctx.fillStyle = 'rgba(254, 240, 138, 0.3)';
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      this.ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.y < 0) {
        p.y = this.height + 10;
        p.x = Math.random() * this.width;
      }
      if (p.x > this.width || p.x < 0) {
        p.x = Math.random() * this.width;
      }
    }
  }
}
