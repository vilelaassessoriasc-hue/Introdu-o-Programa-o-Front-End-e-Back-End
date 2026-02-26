/* ═══════════════════════════════════════════════════════════
   VILELA ATM DEV — PORTFOLIO SCRIPT.JS
   Autor: Marcos Henrique Vilela
   GitHub: github.com/vilelaassessoriasc-hue
   ═══════════════════════════════════════════════════════════ */

'use strict';

// ============================================================
// 1. CURSOR PERSONALIZADO
// ============================================================
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Follower suave
function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Hover nos elementos clicáveis
document.querySelectorAll('a, button, .tag, .soft-card, .projeto-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hovered');
    cursorFollower.classList.add('hovered');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hovered');
    cursorFollower.classList.remove('hovered');
  });
});

// ============================================================
// 2. NAV — SCROLL + HAMBURGER
// ============================================================
const nav       = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = navLinks.classList.contains('open');
  spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)'  : '';
  spans[1].style.opacity   = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
});

// Fechar menu ao clicar num link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '1';
    });
  });
});

// ============================================================
// 3. REVEAL — SCROLL OBSERVER
// ============================================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Delay escalonado para múltiplos elementos
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// Adiciona delays escalonados a grupos de elementos
function applyStaggerDelays(selector, delayStep = 100) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.dataset.delay = i * delayStep;
  });
}

applyStaggerDelays('.projeto-card', 120);
applyStaggerDelays('.soft-card', 80);
applyStaggerDelays('.skill-item', 60);

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ============================================================
// 4. TYPING EFFECT — HERO ROLE
// ============================================================
const typedEl = document.getElementById('typed-text');
const roles = [
  'Desenvolvedor Python',
  'Data Science Enthusiast',
  'Front-End Developer',
  'Vilela ATM DEV',
  'SENAI LAB365 — Carreira Tech',
];

let roleIndex  = 0;
let charIndex  = 0;
let isDeleting = false;
let isPaused   = false;

function typeLoop() {
  if (!typedEl) return;

  const current = roles[roleIndex];

  if (isPaused) {
    isPaused = false;
    setTimeout(typeLoop, 1800);
    return;
  }

  if (!isDeleting) {
    typedEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      isPaused   = true;
      isDeleting = true;
      setTimeout(typeLoop, 100);
      return;
    }
    setTimeout(typeLoop, 75);
  } else {
    typedEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex  = (roleIndex + 1) % roles.length;
      setTimeout(typeLoop, 350);
      return;
    }
    setTimeout(typeLoop, 40);
  }
}

// Inicia após 1s
setTimeout(typeLoop, 1000);

// ============================================================
// 5. COUNTERS — STATS HERO
// ============================================================
const statNums = document.querySelectorAll('.stat-num[data-target]');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => counterObserver.observe(el));

function animateCounter(el) {
  const target   = parseInt(el.dataset.target);
  const duration = 1500;
  const start    = performance.now();

  function tick(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

// ============================================================
// 6. SKILL BARS — ANIMAÇÃO AO ENTRAR NA TELA
// ============================================================
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fills = entry.target.querySelectorAll('.skill-bar-fill');
      fills.forEach((fill, i) => {
        setTimeout(() => {
          fill.style.width = fill.dataset.width + '%';
        }, i * 120);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.habilidades');
if (skillsSection) barObserver.observe(skillsSection);

// ============================================================
// 7. BACK TO TOP
// ============================================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backToTop.style.opacity = window.scrollY > 400 ? '1' : '0';
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================
// 8. SMOOTH ACTIVE NAV HIGHLIGHT
// ============================================================
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// CSS para active nav link
const style = document.createElement('style');
style.textContent = `.nav-link.active { color: var(--accent); }
.nav-link.active::after { transform: scaleX(1); }`;
document.head.appendChild(style);

// ============================================================
// 9. TERMINAL — EFEITO DE DIGITAÇÃO
// ============================================================
const terminalLines = document.querySelectorAll('.terminal-body .terminal-line');

const termObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      terminalLines.forEach((line, i) => {
        line.style.opacity = '0';
        setTimeout(() => {
          line.style.transition = 'opacity 0.3s ease';
          line.style.opacity    = '1';
        }, i * 200);
      });
      termObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const terminalWindow = document.querySelector('.terminal-window');
if (terminalWindow) termObserver.observe(terminalWindow);

// ============================================================
// 10. EASTER EGG — KONAMI CODE
// ============================================================
const konamiCode = [
  'ArrowUp','ArrowUp','ArrowDown','ArrowDown',
  'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight',
  'b','a'
];
let konamiPos = 0;

document.addEventListener('keydown', (e) => {
  if (e.key === konamiCode[konamiPos]) {
    konamiPos++;
    if (konamiPos === konamiCode.length) {
      konamiPos = 0;
      showEasterEgg();
    }
  } else {
    konamiPos = 0;
  }
});

function showEasterEgg() {
  const egg = document.createElement('div');
  egg.style.cssText = `
    position:fixed; inset:0; z-index:9999;
    background:rgba(8,11,15,0.97);
    display:flex; align-items:center; justify-content:center;
    font-family:'JetBrains Mono',monospace; color:#00ff88;
    text-align:center; cursor:pointer;
    animation: fadeSlideUp 0.5s ease;
  `;
  egg.innerHTML = `
    <div>
      <pre style="font-size:0.65rem;line-height:1.3;opacity:0.8">
╔══════════════════════════════════════╗
║  ✅ KONAMI CODE ATIVADO!             ║
║  > Autor  : Marcos Henrique Vilela   ║
║  > Alias  : Vilela ATM DEV          ║
║  > GitHub : vilelaassessoriasc-hue  ║
╚══════════════════════════════════════╝
      </pre>
      <p style="font-size:0.75rem;color:#8b949e;margin-top:1rem">clique para fechar</p>
    </div>
  `;
  egg.addEventListener('click', () => egg.remove());
  document.body.appendChild(egg);
}

// ============================================================
// LOG DE ASSINATURA NO CONSOLE
// ============================================================
console.log(
  '%c[ Vilela ATM DEV ]',
  'color:#00ff88;font-family:monospace;font-size:14px;font-weight:bold;'
);
console.log(
  '%cgithub.com/vilelaassessoriasc-hue · SENAI SC LAB365 · 2026',
  'color:#8b949e;font-family:monospace;font-size:11px;'
);
