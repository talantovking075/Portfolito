/**
 * Runs in <head> before first paint: applies the saved theme, enables
 * JS-dependent reveal styles and decides whether the intro should play.
 */
export const bootScript = `(function(){var d=document.documentElement;d.classList.add("js");try{var t=localStorage.getItem("t1_theme");if(t==="light"||t==="dark")d.dataset.theme=t}catch(e){}try{if(!sessionStorage.getItem("t1_intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.loading="active"}catch(e){}})()`;
