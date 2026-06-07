import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initLenis() {
  if (prefersReduced) return;
  // Otomasyon/anlık görüntü araçları altında akıcı kaydırmanın sürekli RAF
  // döngüsü "idle" durumunu engeller; bu ortamlarda native scroll'a düşülür.
  if (navigator.webdriver) return;
  const lenis = new Lenis({
    duration: 1.05,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time: number) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Çapa bağlantıları için akıcı kaydırma
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    a.addEventListener('click', (e) => {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -90 });
      }
    });
  });
}

function initReveals() {
  // JS hazır — gizli başlangıç durumunu etkinleştir
  document.documentElement.classList.add('reveal-ready');
  if (prefersReduced) {
    gsap.set('.reveal', { opacity: 1, y: 0 });
    return;
  }

  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.09,
        overwrite: true,
      }),
  });
}

function initParallax() {
  if (prefersReduced) return;
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const speed = parseFloat(el.dataset.parallax || '0.2');
    gsap.to(el, {
      yPercent: speed * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: el.closest('[data-parallax-scope]') || el,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  });
}

function initCounters() {
  document.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
    const to = parseFloat(el.dataset.counter || '0');
    const dur = parseFloat(el.dataset.counterDuration || '2');
    const format = (v: number) => Math.round(v).toLocaleString('tr-TR');

    if (prefersReduced) {
      el.textContent = format(to);
      return;
    }
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          val: to,
          duration: dur,
          ease: 'power2.out',
          onUpdate: () => (el.textContent = format(obj.val)),
        }),
    });
  });
}

function initMapPins() {
  if (prefersReduced) return;
  const pins = gsap.utils.toArray<HTMLElement>('[data-pin]');
  if (!pins.length) return;
  gsap.set(pins, { scale: 0, opacity: 0, transformOrigin: 'center bottom' });
  ScrollTrigger.create({
    trigger: pins[0].closest('[data-map]') || pins[0],
    start: 'top 75%',
    once: true,
    onEnter: () =>
      gsap.to(pins, {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: 'back.out(2)',
        stagger: 0.08,
      }),
  });
}

function init() {
  initLenis();
  initReveals();
  initParallax();
  initCounters();
  initMapPins();
  // Görseller/yazılar yüklendikçe konumları yenile
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
