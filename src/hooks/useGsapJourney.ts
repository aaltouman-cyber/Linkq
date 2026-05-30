import { useEffect, type RefObject } from 'react';

export function useGsapJourney(refs: {
  actor: RefObject<HTMLDivElement | null>;
  formMockup: RefObject<HTMLDivElement | null>;
  themeSlider: RefObject<HTMLDivElement | null>;
  themeSliderWrap: RefObject<HTMLDivElement | null>;
  actorStage: RefObject<HTMLElement | null>;
  walletCard: RefObject<HTMLDivElement | null>;
  walletStage: RefObject<HTMLElement | null>;
  summonFlash: RefObject<HTMLDivElement | null>;
  phoneLeft: RefObject<HTMLDivElement | null>;
  phoneRight: RefObject<HTMLDivElement | null>;
  nfcPulse: RefObject<HTMLDivElement | null>;
  nfcStage: RefObject<HTMLElement | null>;
  card3d: RefObject<HTMLDivElement | null>;
  flipStage: RefObject<HTMLElement | null>;
  onSummon: () => void;
}): void {
  useEffect(() => {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    const Flip = window.Flip;
    if (!gsap || !ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger, Flip);

    const ctx = gsap.context(() => {
      const actor = refs.actor.current;
      const form = refs.formMockup.current;
      const slider = refs.themeSlider.current;
      const sliderWrap = refs.themeSliderWrap.current;
      const actorStage = refs.actorStage.current;
      const walletCard = refs.walletCard.current;
      const walletStage = refs.walletStage.current;
      const summonFlash = refs.summonFlash.current;
      const phoneLeft = refs.phoneLeft.current;
      const phoneRight = refs.phoneRight.current;
      const nfcPulse = refs.nfcPulse.current;
      const nfcStage = refs.nfcStage.current;
      const card3d = refs.card3d.current;
      const flipStage = refs.flipStage.current;

      if (!actor || !actorStage) return;

      /* Phase 1-3: Actor scroll tracking → form reveal → horizontal theme slider pin */
      const master = gsap.timeline({
        scrollTrigger: {
          trigger: actorStage,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      master.fromTo(actor, { scale: 0.6, y: 0 }, { scale: 1, y: -40, duration: 1, ease: 'power2.out' });
      master.to(actor, { scale: 1.15, duration: 1, ease: 'power1.inOut' }, '+=0.2');

      if (form) {
        master.to(form, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.4');
      }

      if (slider && sliderWrap) {
        master.to(actor, { scale: 0.85, opacity: 0.3, duration: 0.6 }, '+=0.2');
        master.to(sliderWrap, { opacity: 1, duration: 0.4, onStart: () => sliderWrap.classList.add('active') }, '-=0.2');

        const slideCount = slider.children.length;
        const scrollWidth = slider.scrollWidth - window.innerWidth;
        master.to(slider, { x: () => -(scrollWidth + 40), duration: 2, ease: 'none' }, '+=0.1');
        master.to({}, { duration: 0.5 * slideCount * 0.01 });
      }

      /* Phase 4: Wallet drop (forced LTR) */
      if (walletStage && walletCard) {
        gsap.set(walletCard, { y: -120, opacity: 0, scale: 0.8 });
        gsap.timeline({
          scrollTrigger: {
            trigger: walletStage,
            start: 'top center',
            end: 'center center',
            scrub: 1,
          },
        }).to(walletCard, { y: 0, opacity: 1, scale: 1, ease: 'bounce.out', duration: 1 });
      }

      /* Phase 5: Double-click summon handled via onSummon + flash animation */
      const summonBtn = document.querySelector('.btn-summon');
      if (summonBtn && summonFlash && walletCard && Flip) {
        summonBtn.addEventListener('dblclick', () => {
          refs.onSummon();
          const state = Flip.getState(walletCard);
          gsap.to(summonFlash, { opacity: 1, duration: 0.15, yoyo: true, repeat: 1 });
          gsap.fromTo(walletCard, { scale: 0.5, rotation: -8 }, {
            scale: 1,
            rotation: 0,
            duration: 0.8,
            ease: 'elastic.out(1, 0.5)',
            onComplete: () => Flip.from(state, { duration: 0.6, ease: 'power2.inOut' }),
          });
        });
      }

      /* Phase 6: NFC phones slide in */
      if (nfcStage && phoneLeft && phoneRight && nfcPulse) {
        gsap.set([phoneLeft, phoneRight], { x: 0 });
        gsap.set(nfcPulse, { scale: 0.5, opacity: 0 });

        gsap.timeline({
          scrollTrigger: {
            trigger: nfcStage,
            start: 'top 70%',
            end: 'center center',
            scrub: 1,
          },
        })
          .to(phoneLeft, { x: 140, ease: 'power2.out' })
          .to(phoneRight, { x: -140, ease: 'power2.out' }, '<')
          .to(nfcPulse, { scale: 1.8, opacity: 0.6, duration: 0.5 }, '-=0.3')
          .to(nfcPulse, { scale: 2.4, opacity: 0, duration: 0.5 });
      }

      /* Phase 7: 3D scroll flip rotateY 180deg */
      if (flipStage && card3d) {
        gsap.to(card3d, {
          rotateY: 180,
          ease: 'none',
          scrollTrigger: {
            trigger: flipStage,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1,
          },
        });
      }
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((st: { kill: () => void }) => st.kill());
    };
  }, [refs.onSummon]);
}
