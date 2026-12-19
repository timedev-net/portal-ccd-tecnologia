// Animações de scroll do portal com GSAP + ScrollTrigger.
// Tudo é aplicado por seletores, então as páginas não precisam de marcação extra.
// Quem prefere menos movimento (prefers-reduced-motion) vê o conteúdo parado.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const show = () => root.classList.remove('motion');

// Barra de progresso de leitura no topo: só acompanha o scroll, vale para todos.
const bar = document.querySelector('.progress');
if (bar) {
  gsap.fromTo(bar, { scaleX: 0 }, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
  });
}

// Cabeçalho ganha sombra depois que a página rola.
ScrollTrigger.create({
  start: 8,
  end: 'max',
  toggleClass: { targets: '.top', className: 'scrolled' },
});

const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  const q = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) =>
    Array.from(el.querySelectorAll<T>(s));
  const ease = 'power3.out';

  // 1. Hero da página inicial: entrada em sequência no carregamento.
  const hero = document.querySelector('.hero');
  if (hero) {
    const text = q('.hgrid > div:first-child > *', hero);
    const hub = hero.querySelector('.hub');
    const nodes = q('.hub .node', hero);
    const tl = gsap.timeline({ defaults: { ease } });
    tl.from(text, { y: 32, autoAlpha: 0, duration: 0.8, stagger: 0.09 });
    if (hub) tl.from(hub, { scale: 0.92, autoAlpha: 0, duration: 1 }, 0.15);
    if (nodes.length) {
      tl.from(nodes, { scale: 0, autoAlpha: 0, duration: 0.5, stagger: 0.07, transformOrigin: '50% 50%', ease: 'back.out(2)' }, 0.5);
    }

    // Ao rolar, a ilustração sobe mais devagar e os anéis se abrem.
    if (hub) {
      gsap.to(hub, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to(q('.hub .ring', hero), {
        scale: 1.18,
        svgOrigin: '230 240',
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
    }
  }

  // 2. Títulos e textos de cada faixa sobem ao entrar na tela.
  q('.band').forEach((band) => {
    const heads = q(':scope > .wrap > :is(.kicker, h1, h2, p, .btn, .ctas), :scope > .wrap > div > :is(.kicker, h1, h2, p, .btn, .ctas)', band)
      .filter((el) => !el.closest('.row, .form, .ways'));
    if (!heads.length) return;
    gsap.from(heads, {
      y: 36,
      autoAlpha: 0,
      duration: 0.8,
      ease,
      stagger: 0.08,
      scrollTrigger: { trigger: band, start: 'top 78%', once: true },
    });
  });

  // 3. Cartões e listas entram em cascata, em lotes conforme aparecem.
  const groups = [
    '.sol > .sitem',
    '.steps > li',
    '.pil > div',
    '.track > .stage',
    '.jump > a',
    '.ways > .way',
    '.grid4 > *',
  ];
  groups.forEach((sel) => {
    const items = q(sel);
    if (!items.length) return;
    gsap.set(items, { y: 40, autoAlpha: 0 });
    ScrollTrigger.batch(items, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.7, ease, stagger: 0.1, overwrite: true }),
    });
  });

  // 4. Barras de etapas (Sobre) se preenchem conforme o scroll.
  q('.meter span').forEach((fill) => {
    gsap.from(fill, {
      scaleX: 0,
      transformOrigin: 'left center',
      ease: 'none',
      scrollTrigger: { trigger: fill, start: 'top 90%', end: 'top 55%', scrub: 0.6 },
    });
  });

  // 5. Soluções: título vem da esquerda, conteúdo da direita.
  q('.list > .row').forEach((row) => {
    const tl = gsap.timeline({ defaults: { ease, duration: 0.8 }, scrollTrigger: { trigger: row, start: 'top 82%', once: true } });
    tl.from(row.querySelector('h2'), { x: -48, autoAlpha: 0 })
      .from(q(':scope > div > *, li', row), { x: 32, autoAlpha: 0, stagger: 0.05 }, 0.1);
  });

  // 6. Formulário de contato.
  const form = document.querySelector('.form');
  if (form) gsap.from(form, { y: 48, autoAlpha: 0, duration: 0.9, ease, delay: 0.2 });

  show();
});

// Sem movimento (ou se algo acima falhar), garante o conteúdo visível.
show();
// Fontes mudam a altura dos blocos: recalcula os pontos de disparo.
document.fonts?.ready.then(() => ScrollTrigger.refresh());
