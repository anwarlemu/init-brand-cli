import{CloseOnSelect as N,DsElement as k,DsFormElement as F,HostLayoutController as S,LitElement as P,MountController as q,PREFIX as B,PopoverController as K,ThemeController as W,boxOf as j,classMap as X,createRef as Y,css as J,define as V,enter as Q,firstFocusable as ss,flagsOf as es,html as $,icon as ts,iconMarkup as as,ifDefined as rs,keyed as is,leave as os,literal as ns,live as ds,measure as cs,menuRows as us,missingMessage as ls,move as ps,noChange as fs,nothing as hs,onMenuRows as ms,popoverStyles as vs,ref as gs,render as ws,repeat as ks,runTransition as $s,styleMap as bs,svg as m,tag as ys,tagName as xs,uid as Cs,unsafeCSS as g,unsafeHTML as Hs,unsafeSVG as Ms,unsafeStatic as Ss,within as Vs}from"./shared.js";var b=s=>Math.round(s*100)/100,w=(s,a,e,t,r)=>`M${s} ${a}H${s+e-r}L${s+e} ${a+r}V${a+t}H${s}Z`,L=s=>s*17%40;function Z(){let s=[],a=[];return[3,5,6,6,6,6,5,3].forEach((t,r)=>{let d=s.length;for(let i=0;i<t;i++){let o=(r%2?38:0)+i*76,n=18+r*52,f=b(.923-.00172*o),l=b(173.2+2.4*(d+(r<4?t-1-i:i))),u=(o+640)/2;a.push({tile:w(o,n,52,40,8),at:`translate(${o+26} ${n+20})`,far:f,turn:L(d+i)}),s.push({d:`M${o+52} ${n+20}C${u} ${n+20} ${u} ${l} 588 ${l}`,far:f})}}),{view:"0 0 1200 440",threads:s,out:"M700 220L1084 220",tickets:a,mark:{x:580,y:156,size:128},cause:{tile:w(1076,172,124,96,20),at:"translate(1138 220) scale(2.4)"}}}function I(){let s=[],a=[];return[4,6,7,6,7,6,4].forEach((t,r)=>{let d=s.length;for(let i=0;i<t;i++){let o=15+r*44,n=(r%2?19:0)+i*38,f=b(.946-.00305*n),l=125+2*(d+(r<3?t-1-i:i)),u=(n+362)/2;a.push({tile:w(o,n,34,26,6),at:`translate(${o+17} ${n+13}) scale(0.7)`,far:f,turn:L(d+i)}),s.push({d:`M${o+17} ${n+26}C${o+17} ${u} ${l} ${u} ${l} 336`,far:f})}}),{view:"0 0 328 560",threads:s,out:"M164 416L164 488",tickets:a,mark:{x:116,y:328,size:96},cause:{tile:w(112,480,104,80,16),at:"translate(164 520) scale(1.68)"}}}var y={wide:Z(),narrow:I()},E="M-1.5-8.5h3v11h-3zM-1.5 5.5h3v3h-3z",A="M-6 0.5l4 4 8-9",T=[0,40,260,540,960,1220],v=T.length-1;function z(s){let a=matchMedia("(prefers-reduced-motion: reduce)"),e=0,t=0,r=0,d=v,i=!1,o=h=>{d=h,s.dataset.step=String(h)},n=h=>{r=0,e+=Math.max(0,Math.min(250,h-t)),t=h;let p=d;for(;p<v&&T[p+1]<=e;)p++;p!==d&&o(p),d!==v&&(r=requestAnimationFrame(n))},f=()=>{r||d===v||!i||document.hidden||(t=performance.now(),r=requestAnimationFrame(n))},l=()=>{cancelAnimationFrame(r),r=0},u=()=>{l(),d=v,delete s.dataset.step},H=()=>document.hidden?l():f();if(a.matches)return u;o(0);let M=new IntersectionObserver(h=>{let p=h[h.length-1];i=p.isIntersecting&&(e>0||p.intersectionRect.height>=.6*Math.min(p.boundingClientRect.height,innerHeight)),i?f():l()},{threshold:[0,.2,.3,.4,.5,.6,.7,.8]});return M.observe(s),document.addEventListener("visibilitychange",H),a.addEventListener("change",u),()=>{M.disconnect(),document.removeEventListener("visibilitychange",H),a.removeEventListener("change",u),u()}}var c=s=>`:is(${Array.from({length:s+1},(a,e)=>`[data-step="${e}"]`).join(", ")})`,D=`
.ds-cause { --drawn: 304px; --in: var(--ds-duration-glide) var(--ds-easing-out); width: 100%; container-type: inline-size; color: var(--ds-color-fg); font-family: var(--ds-font-heading); }
.ds-cause-art { position: relative; width: var(--drawn); }
.ds-cause-plot { position: relative; margin: var(--ds-space-md) 0 0 -4.792%; }
.ds-cause-plot > svg { display: block; width: 100%; height: auto; overflow: visible; }
.ds-cause-plot > .ds-cause-wide { display: none; }
.ds-cause-word { margin: 0; font-size: 24px; line-height: 24px; font-weight: var(--ds-font-weight-medium); letter-spacing: -0.02em; white-space: nowrap; }
.ds-cause-after { position: absolute; bottom: calc(var(--drawn) * 0.122 - 24px); left: calc(64.22% + var(--ds-space-md)); width: 6.5em; white-space: normal; }
.ds-cause-tile { fill: var(--ds-color-surface-subtle); }
.ds-cause-bang { fill: var(--ds-color-fg); opacity: 0; }
.ds-cause-tick { fill: none; stroke: var(--ds-color-surface-accent); stroke-width: 2; stroke-dasharray: 18 18; }
.ds-cause-pop { transform-box: fill-box; transform-origin: center; }
.ds-cause :is(.ds-cause-first, .ds-cause-found) .ds-cause-tile { fill: var(--ds-color-surface-accent); }
.ds-cause :is(.ds-cause-first, .ds-cause-found) .ds-cause-bang { fill: var(--ds-color-white); }
.ds-cause :is(.ds-cause-first, .ds-cause-found) .ds-cause-tick { stroke: var(--ds-color-white); }
.ds-cause .ds-cause-found .ds-cause-tick { stroke-width: 1.25; }
.ds-cause-threads path { fill: none; stroke-width: var(--ds-border-thread); stroke-dasharray: 1.2 2; stroke-dashoffset: 0.16; }
.ds-cause-trace path { stroke: var(--ds-color-thread); }
.ds-cause-live path { stroke: var(--ds-color-surface-accent); stroke-dasharray: 0.16 2; }
.ds-cause .ds-cause-threads :is(path:first-child, .ds-cause-out) { stroke: var(--ds-color-surface-accent); stroke-dasharray: 1 1; stroke-dashoffset: 0; }
.ds-cause :is(.ds-cause-threads path, .ds-cause-ticket) { --run: calc(240ms + 420ms * var(--far)); --there: calc(var(--run) * 0.84); }
.ds-cause[data-step] .ds-cause-ticket .ds-cause-pop { transition: opacity var(--in) calc(var(--turn) * 5ms), transform var(--in) calc(var(--turn) * 5ms); }
.ds-cause[data-step] .ds-cause-before { transition: opacity var(--in), transform var(--in); }
.ds-cause[data-step="0"] :is(.ds-cause-ticket .ds-cause-pop, .ds-cause-before), .ds-cause${c(2)} :is(.ds-cause-found .ds-cause-pop, .ds-cause-after) { opacity: 0; transform: translateY(8px); transition: none; }
.ds-cause${c(4)} .ds-cause-trace :is(path:first-child, .ds-cause-out) { stroke: var(--ds-color-fg); }
.ds-cause[data-step] .ds-cause-trace path:first-child { transition: stroke-dashoffset var(--ds-duration-slow) var(--ds-easing-in-out); }
.ds-cause${c(1)} .ds-cause-trace path:first-child, .ds-cause${c(2)} .ds-cause-trace .ds-cause-out { stroke-dashoffset: 1; transition: none; }
.ds-cause[data-step]:not(${c(2)}) .ds-cause-trace .ds-cause-out { transition: stroke-dashoffset var(--ds-duration-glide) var(--ds-easing-in-out); }
.ds-cause[data-step]:not(${c(2)}) :is(.ds-cause-found .ds-cause-pop, .ds-cause-after) { transition: opacity var(--in) 120ms, transform var(--in) 120ms; }
.ds-cause${c(3)} :is(.ds-cause-first, .ds-cause-found) .ds-cause-tile { fill: var(--ds-color-fg); }
.ds-cause${c(3)} :is(.ds-cause-first, .ds-cause-found) .ds-cause-bang { fill: var(--ds-color-surface-solid); opacity: 1; }
.ds-cause${c(4)} .ds-cause-tick { stroke-dashoffset: 18; opacity: 0; }
.ds-cause:is([data-step="4"], [data-step="5"]) :is(.ds-cause-first, .ds-cause-found) .ds-cause-tick { stroke-dashoffset: 0; opacity: 1; }
.ds-cause[data-step="4"] .ds-cause-found { --at: 0ms; }
.ds-cause[data-step="4"] .ds-cause-first { --at: 240ms; }
.ds-cause[data-step="4"] :is(.ds-cause-first, .ds-cause-found) .ds-cause-tile { transition: fill var(--ds-duration-press) var(--at); }
.ds-cause[data-step="4"] :is(.ds-cause-first, .ds-cause-found) .ds-cause-bang { transition: opacity 80ms linear var(--at); }
.ds-cause[data-step="4"] :is(.ds-cause-first, .ds-cause-found) .ds-cause-tick { transition: stroke-dashoffset var(--ds-duration-micro) var(--ds-easing-out) calc(var(--at) + 40ms), opacity 0s calc(var(--at) + 40ms); }
.ds-cause${c(3)} .ds-cause-live :is(path:first-child, .ds-cause-out) { stroke-dashoffset: -1; transition: none; }
.ds-cause:is([data-step="4"], [data-step="5"]) .ds-cause-live .ds-cause-out { transition: stroke-dashoffset 130ms linear; }
.ds-cause:is([data-step="4"], [data-step="5"]) .ds-cause-live path:first-child { transition: stroke-dashoffset var(--ds-duration-micro) linear 100ms; }
.ds-cause${c(4)} .ds-cause-threads path:not(:first-child, .ds-cause-out) { stroke-dashoffset: -1; transition: none; }
.ds-cause[data-step="5"] .ds-cause-threads path:not(:first-child, .ds-cause-out) { transition: stroke-dashoffset var(--run) linear; }
.ds-cause[data-step="5"] .ds-cause-ticket:not(.ds-cause-first) .ds-cause-tick { transition: stroke-dashoffset var(--ds-duration-micro) var(--ds-easing-out) var(--there), opacity 0s var(--there); }
.ds-cause[data-step="5"] .ds-cause-ticket:not(.ds-cause-first) .ds-cause-tile { transform-box: fill-box; transform-origin: center; animation: ds-cause-solved 220ms var(--ds-easing-out) var(--there); }
@keyframes ds-cause-solved { 30% { transform: scale(1.08); } }
@media (max-width: 359px) { .ds-cause { --drawn: 232px; } }
@media (prefers-reduced-motion: reduce) { .ds-cause * { transition: none !important; animation: none !important; } }
@media (min-width: 560px) {
  .ds-cause-art { width: auto; padding-top: calc(24px + var(--ds-space-md) - 1.5%); }
  .ds-cause-plot { margin: 0 0 -1.5%; }
  .ds-cause-plot > .ds-cause-narrow { display: none; }
  .ds-cause-plot > .ds-cause-wide { display: block; }
  .ds-cause-word { position: absolute; }
  .ds-cause-before { top: 0; left: 0; text-indent: -0.05em; }
  .ds-cause-after { right: 0; bottom: calc(22.333cqw + var(--ds-space-md)); left: auto; width: auto; white-space: nowrap; }
}
@media (min-width: 768px) {
  .ds-cause-word { line-height: 32px; }
  .ds-cause-art { padding-top: calc(32px + var(--ds-space-md) - 1.5%); }
}
`;var x={ground:"M0 0h32v32H0z",bars:["M8 7H12V25H8Z","M11 7H22V11H11Z","M21 7H22L25 10V25H21Z"],letters:"M59.341 200V46.154H175.824L195.605 65.934V200H164.835V76.923H90.11V200H59.341ZM0 46.154H30.769V200H0V46.154ZM0 0H30.769V30.769H0V0ZM224.18 46.154H254.949V200H224.18V46.154ZM224.18 0H254.949V30.769H224.18V0ZM295.6 6.593H326.37V46.154H359.341V76.923H326.37V200H295.6V76.923H273.63V46.154H295.6V6.593Z"};var O=g(`/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties;@layer theme{:root,:host{--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1)}}@layer base,components;@layer utilities{.static{position:static}.hidden{display:none}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.fill-\\(--ds-color-blue\\){fill:var(--ds-color-blue)}.fill-\\(--ds-color-white\\){fill:var(--ds-color-white)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}}`);var R=s=>m`<g transform=${s}><path class="ds-cause-bang" d=${E}></path><path class="ds-cause-tick" d=${A}></path></g>`,_=(s,a)=>$`<svg class=${a} viewBox=${s.view} aria-hidden="true">
	${["ds-cause-trace","ds-cause-live"].map(e=>m`<g class=${`ds-cause-threads ${e}`}>${s.threads.map(t=>m`<path d=${t.d} pathLength="1" style=${`--far: ${t.far}`}></path>`)}<path class="ds-cause-out" d=${s.out} pathLength="1"></path></g>`)}
	${s.tickets.map((e,t)=>m`<g class=${t?"ds-cause-ticket":"ds-cause-ticket ds-cause-first"} style=${`--turn: ${e.turn}; --far: ${e.far}`}><g class="ds-cause-pop"><path class="ds-cause-tile" d=${e.tile}></path>${R(e.at)}</g></g>`)}
	${m`<svg x=${s.mark.x} y=${s.mark.y} width=${s.mark.size} height=${s.mark.size} viewBox="0 0 32 32"><path class="fill-(--ds-color-blue)" d=${x.ground}></path>${x.bars.map(e=>m`<path class="fill-(--ds-color-white)" d=${e}></path>`)}</svg>`}
	${m`<g class="ds-cause-found"><g class="ds-cause-pop"><path class="ds-cause-tile" d=${s.cause.tile}></path>${R(s.cause.at)}</g></g>`}
</svg>`,C=class extends k{constructor(){super(...arguments);this.layout=new S(this,()=>this.renderRoot.querySelector('[data-ds="cause-figure"]'));this.start="One ticket.";this.end="One expired certificate.";this.still=!1}static{this.styles=[k.styles,O,g(D)]}static{this.properties={start:{},end:{},still:{type:Boolean}}}#s;updated(e){if(super.updated(e),!e.has("still"))return;this.#s?.();let t=this.renderRoot.querySelector(".ds-cause");this.#s=this.still||!t?void 0:z(t)}disconnectedCallback(){super.disconnectedCallback(),this.#s?.()}render(){return $`<div data-ds="cause-figure" role="img" aria-label=${`${this.start} ${this.end}`} class="ds-cause"><div class="ds-cause-art">
			<p class="ds-cause-word ds-cause-before">${this.start}</p>
			<div class="ds-cause-plot">${_(y.wide,"ds-cause-wide")}${_(y.narrow,"ds-cause-narrow")}</div>
			<p class="ds-cause-word ds-cause-after">${this.end}</p>
		</div></div>`}};V("cause-figure",C);export{C as CauseFigure};
