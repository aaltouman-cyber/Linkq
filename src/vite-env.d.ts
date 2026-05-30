/// <reference types="vite/client" />

declare global {
  interface Window {
    gsap: typeof import('gsap').gsap;
    ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
    Flip: typeof import('gsap/Flip').Flip;
  }
}

export {};
