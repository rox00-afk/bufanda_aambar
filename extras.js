(() => {
const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
const azar = (a, b) => a + Math.random() * (b - a);
const uno = a => a[Math.floor(Math.random() * a.length)];
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const crear = (tag, cls, padre = document.body, txt = "") => {
  const e = document.createElement(tag); e.className = cls; e.textContent = txt; padre.appendChild(e); return e;
};
const svg = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const ns = 'xmlns="http://www.w3.org/2000/svg"';

const fuente = crear("link", "", document.head);
fuente.rel = "stylesheet";
fuente.href = "https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:ital,wght@0,600;1,500&family=Quicksand:wght@500;700&family=Dancing+Script:wght@700&display=swap";

const patron = svg(`<svg ${ns} width="120" height="120" fill="#c084fc" opacity=".13" font-size="18"><text x="10" y="30">♥</text><text x="70" y="90">✦</text></svg>`);
const cursor = svg(`<svg ${ns} width="28" height="28"><path d="M3 3l8 21 3-9 9-3z" fill="#a855f7" stroke="#f5d77a" stroke-width="2"/></svg>`);

crear("style", "", document.head).textContent = `
:root{--oro:#f5d77a;--suave:cubic-bezier(.2,.8,.2,1)}
html,body{cursor:${cursor} 3 3,auto}
body{background:${patron},repeating-linear-gradient(45deg,#ffffff05 0 1px,transparent 1px 4px),radial-gradient(#ffffff0c 1px,transparent 1px) 0 0/7px 7px,radial-gradient(circle at 50% 0,#4c1d7a,#170825 50%,#030104)}
.vineta,.luz{position:fixed;inset:0;pointer-events:none;z-index:4}
.vineta{box-shadow:inset 0 0 140px 40px #000c}
.luz{background:radial-gradient(220px at var(--x,50%) var(--y,30%),#c084fc30,transparent)}
.adorno{position:fixed;pointer-events:none;z-index:0;color:var(--c);font-size:var(--t);opacity:.7;text-shadow:0 0 12px currentColor;animation:var(--a) var(--d) var(--r) ease-in-out infinite alternate}
.cinta{width:8px;height:45px;background:conic-gradient(#f0abfc,#7e22ce,#f5d77a,#f0abfc);clip-path:polygon(0 0,100% 0,100% 100%,50% 75%,0 100%)}
@keyframes float{to{translate:15px -35px}}
@keyframes girar{to{rotate:360deg}}
@keyframes pulse{to{scale:1.4}}
@keyframes twinkle{to{opacity:.1;scale:.5}}
@keyframes sway{from{rotate:-25deg}to{rotate:25deg}}
@keyframes flicker{30%{opacity:.2}60%{opacity:.9}80%{opacity:.4}}
@media(max-width:699px){.adorno:nth-of-type(n+25){display:none}}
h1,h2,h3{text-shadow:0 0 8px #f5d77a99,0 2px 0 #4c1d95;letter-spacing:1px}
.portada h1{font-family:'Great Vibes',cursive}
.seccion h2{font-family:'Playfair Display',serif;font-style:italic}
.seccion h2::before,.seccion h2::after{content:" ❦ ";color:var(--oro)}
.sub,footer,.contador p{font-family:Quicksand,sans-serif;font-size:16px}
.seccion:not(.portada){position:relative;padding:55px 18px;margin:35px 0;border:3px double #f5d77a88;border-radius:30px 8px;background:#12071ecc}
.seccion::before,.seccion::after{content:"❧";position:absolute;font-size:38px;color:var(--oro);line-height:1}
.seccion::before{top:5px;left:9px}.seccion::after{bottom:5px;right:9px;rotate:180deg}
.seccion{transition:opacity .8s var(--suave),translate .8s var(--suave),scale .8s var(--suave),rotate .8s var(--suave)}
.seccion.oculta{opacity:0;translate:0 50px;scale:.93;rotate:1deg}
.collage .photo{padding:12px 12px 18px;background:#fffdf8;transform:rotate(var(--giro));transition:.6s var(--suave);outline:2px solid var(--oro);outline-offset:4px}
.collage .photo:hover{transform:rotate(0) scale(1.08);box-shadow:0 0 35px var(--oro);z-index:3}
.photo::after{content:"";position:absolute;right:0;bottom:0;width:24px;height:24px;background:linear-gradient(135deg,#c9b3da 50%,#2a1240 50%)}
.letter{position:relative;border-radius:35px 8px 45px 12px;border:8px double #a67c3d;background:radial-gradient(circle at 85% 15%,#4c1d9540 0 9px,transparent 30px),radial-gradient(circle at 8% 80%,#4c1d9533 0 5px,transparent 22px),repeating-linear-gradient(#0000 0 37px,#7e22ce18 38px),#f4e6cf}
.letter p{animation:entra 1s var(--suave) both}
@keyframes entra{from{opacity:0;translate:0 18px}}
.letter p:nth-of-type(2){animation-delay:.5s}.letter p:nth-of-type(3){animation-delay:1s}.letter p:nth-of-type(4){animation-delay:1.5s}.letter p:nth-of-type(5){animation-delay:2s}.letter p:nth-of-type(6){animation-delay:2.5s}.letter p:nth-of-type(7){animation-delay:3s}
.letter .firma{font-family:'Great Vibes',cursive;border-top:1px solid #773c91;margin-left:35%}
.sello{display:grid;place-items:center;width:85px;height:85px;border-radius:47% 53% 50% 46%;background:radial-gradient(circle at 35% 30%,#f87171,#b91c1c 45%,#6b0f0f);box-shadow:0 5px 10px #0008,inset 0 0 0 7px #991b1b,inset 3px 3px 9px #fca5a5;color:#fecaca;font:40px 'Great Vibes',cursive}
.btn{position:relative;overflow:hidden;border:2px solid var(--oro);font-family:Quicksand,sans-serif;font-weight:700;font-size:16px;animation:brilla 2s infinite alternate;transition:.4s var(--suave)}
.btn:hover{transform:scale(1.08) rotate(-2deg)}
.btn::before{content:"✿ ";color:var(--oro)}
.btn::after{content:"";position:absolute;top:0;bottom:0;width:35px;left:-60px;background:#fff7;transform:skewX(-20deg);animation:barre 3s infinite}
@keyframes barre{60%,100%{left:130%}}
@keyframes brilla{to{box-shadow:0 0 35px #f5d77aaa}}
.numero{font-family:'Playfair Display',serif;color:var(--oro);animation:latido 1.5s infinite alternate}
.numero::before,.numero::after{content:" ✦ ";font-size:25px}
@keyframes latido{to{transform:scale(1.08)}}
.reloj{font:700 22px Quicksand,sans-serif;color:#f0abfc}
.cielo{width:100%;max-width:420px;display:block;margin:auto}
.cielo circle{animation:twinkle 1.5s infinite alternate;transform-box:fill-box;transform-origin:center}
.pieza{position:fixed;z-index:20;pointer-events:none}`;

crear("div", "vineta"); const luz = crear("div", "luz");
addEventListener("pointermove", e => { luz.style.setProperty("--x", e.clientX + "px"); luz.style.setProperty("--y", e.clientY + "px"); });

const formas = ["♥","★","✨","❀","☾","🦋","✿","❦","✦",""];
const colores = ["#c084fc","#f0abfc","#f5d77a","#e9d5ff"];
const animas = ["float","girar","pulse","twinkle","sway","flicker"];
for (let i = 0; i < 40; i++) {
  const f = formas[i % formas.length];
  const e = crear("i", "adorno" + (f ? "" : " cinta"), document.body, f);
  e.style.cssText = `left:${azar(0,95)}vw;top:${azar(0,95)}vh;--t:${azar(12,32)}px;--c:${uno(colores)};--a:${animas[i % 6]};--d:${azar(2,8)}s;--r:-${azar(0,8)}s`;
}

qa(".photo").forEach(p => p.style.setProperty("--giro", azar(-6, 6) + "deg"));

const sello = crear("div", "sello", q("#carta"), "N");
sello.setAttribute("aria-hidden", "true");

const reloj = crear("p", "reloj", q(".contador"));
const tic = () => {
  const s = Math.max(0, Math.floor((Date.now() - new Date(FECHA_INICIO + "T00:00:00")) / 1000));
  reloj.textContent = `${Math.floor(s / 3600) % 24} h ❦ ${Math.floor(s / 60) % 60} min ❦ ${s % 60} s`;
};
tic(); setInterval(tic, 1000);

const sec = document.createElement("section");
sec.className = "seccion";
const pts = [[200,95],[145,45],[70,70],[65,150],[200,285],[335,150],[330,70],[255,45]];
sec.innerHTML = `<h2>Nuestra constelación</h2><svg class="cielo" viewBox="0 0 400 320" role="img" aria-label="Estrellas que forman un corazón">
<polygon points="${pts.join(" ")}" fill="none" stroke="#c084fc" stroke-dasharray="5 6"/>
${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#f5d77a" style="animation-delay:-${i * .4}s"/>`).join("")}
<text x="200" y="180" text-anchor="middle" fill="#f0d9ff" font-size="44" font-family="Great Vibes">Nélida</text></svg>`;
q("footer").before(sec);

if (quieto) return;

const obs = new IntersectionObserver(es => es.forEach(x => {
  if (x.isIntersecting) { x.target.classList.remove("oculta"); obs.unobserve(x.target); }
}), { threshold: .05 });
qa(".seccion").forEach(s => { s.classList.add("oculta"); obs.observe(s); });

addEventListener("scroll", () => { q(".lirios").style.transform = `translateY(${Math.sin(scrollY / 500) * 30}px)`; }, { passive: true });

// Reemplaza el confeti original: explosión y luego caída
window.lanzarConfeti = () => {
  for (let i = 0; i < 70; i++) {
    const p = crear("span", "pieza", document.body, uno(["♥","★","❀","✿","〰","✦"]));
    p.style.cssText = `left:50vw;top:50vh;color:${uno(colores)};font-size:${azar(14,30)}px`;
    const x = azar(-50, 50), y = azar(-45, 25);
    p.animate([
      { transform: "none" },
      { transform: `translate(${x}vw,${y}vh) rotate(${azar(-360,360)}deg)`, offset: .25 },
      { transform: `translate(${x * 1.2}vw,70vh) rotate(${azar(-900,900)}deg)`, opacity: 0 }
    ], { duration: azar(2500, 4500), easing: "ease-out", fill: "forwards" }).onfinish = () => p.remove();
  }
};
})();