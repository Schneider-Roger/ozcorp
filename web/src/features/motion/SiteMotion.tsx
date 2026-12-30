import { useEffect } from 'react';
import { animate } from 'motion/react';

export function SiteMotion() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;
    const animations: Array<{ stop: () => void }> = [];
    const main = document.querySelector<HTMLElement>('main');
    if (!main) return;
    animations.push(animate(main, { opacity: [0, 1], y: [8, 0] }, { duration: .35, ease: 'easeOut' }));
    const hero = main.querySelector('.hero-copy');
    if (hero) {
      hero.querySelectorAll<HTMLElement>(':scope > *').forEach((item, index) => {
        animations.push(animate(item, { opacity: [0, 1], y: [24, 0] }, { delay: .08 + index * .12, duration: .6, ease: 'easeOut' }));
      });
    }
    const targets = main.querySelectorAll<HTMLElement>('section:not(.hero):not(.contact-layout), .service-line, .service-detail, .process article, .values article');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        const siblings = Array.from(element.parentElement?.children ?? []);
        const delay = element.matches('.service-line, .process article, .values article') ? Math.min(siblings.indexOf(element) * .07, .28) : 0;
        animations.push(animate(element, { opacity: [0, 1], y: [20, 0] }, { delay, duration: .5, ease: 'easeOut' }));
      });
    }, { threshold: .12 });
    targets.forEach(element => observer.observe(element));

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (!link || link.target || link.hasAttribute('download')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname || url.protocol !== 'http:' && url.protocol !== 'https:') return;
      event.preventDefault();
      const transition = animate(main, { opacity: 0, y: -8 }, { duration: .16, ease: 'easeIn' });
      transition.then(() => { window.location.href = url.href; });
    };
    document.addEventListener('click', onClick);
    return () => { observer.disconnect(); document.removeEventListener('click', onClick); animations.forEach(animation => animation.stop()); };
  }, []);
  return null;
}
