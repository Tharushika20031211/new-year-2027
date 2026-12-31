// Lightweight Canvas fireworks. Respects reduced-motion preferences and page visibility.
(() => {
  const canvas = document.getElementById("fireworks");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let width = 0, height = 0, particles = [], lastLaunch = 0, frame = 0;
  const colors = ["#ffd700", "#ff69c8", "#55a8ff", "#ffffff", "#b78aff"];
  function resize() { width = canvas.width = window.innerWidth * devicePixelRatio; height = canvas.height = window.innerHeight * devicePixelRatio; canvas.style.width = window.innerWidth + "px"; canvas.style.height = window.innerHeight + "px"; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); width = window.innerWidth; height = window.innerHeight; }
  function burst(x, y) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    const count = 38 + Math.floor(Math.random() * 22);
    for (let i = 0; i < count; i++) { const a = Math.PI * 2 * i / count, speed = 1 + Math.random() * 3.2; particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:45+Math.random()*25,max:70,color,size:1+Math.random()*1.5}); }
  }
  function animate(time) {
    if (document.hidden) { requestAnimationFrame(animate); return; }
    frame++;
    ctx.fillStyle = "rgba(8,13,36,.16)"; ctx.fillRect(0,0,width,height);
    if (time - lastLaunch > 1150 && Math.random() > .18) { burst(width*(.18+Math.random()*.64), height*(.12+Math.random()*.42)); lastLaunch = time; }
    particles = particles.filter(p => p.life > 0);
    for (const p of particles) { p.x += p.vx; p.y += p.vy; p.vy += .018; p.vx *= .985; p.life--; ctx.globalAlpha = Math.max(0,p.life/p.max); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill(); }
    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }
  window.addEventListener("resize", resize, {passive:true}); resize(); requestAnimationFrame(animate);
})();