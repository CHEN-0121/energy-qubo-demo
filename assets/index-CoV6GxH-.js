var J_=Object.defineProperty;var j_=(i,t,e)=>t in i?J_(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Wt=(i,t,e)=>j_(i,typeof t!="symbol"?t+"":t,e);import{i as Q_}from"./site-header-B9owv2G_.js";var t0="1.3.4";function xm(i,t,e){return Math.max(i,Math.min(t,e))}function e0(i,t,e){return(1-e)*i+e*t}function n0(i,t,e,n){return e0(i,t,1-Math.exp(-e*n))}function i0(i,t){return(i%t+t)%t}var r0=class{constructor(){Wt(this,"isRunning",!1);Wt(this,"value",0);Wt(this,"from",0);Wt(this,"to",0);Wt(this,"currentTime",0);Wt(this,"lerp");Wt(this,"duration");Wt(this,"easing");Wt(this,"onUpdate")}advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;const e=xm(0,this.currentTime/this.duration,1);t=e>=1;const n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=n0(this.value,this.to,this.lerp*60,i),Math.round(this.value)===this.to&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:r,onStart:s,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=r,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function s0(i,t){let e;return function(...n){let r=this;clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(r,n)},t)}}var o0=class{constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){Wt(this,"width",0);Wt(this,"height",0);Wt(this,"scrollHeight",0);Wt(this,"scrollWidth",0);Wt(this,"debouncedResize");Wt(this,"wrapperResizeObserver");Wt(this,"contentResizeObserver");Wt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Wt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Wt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=i,this.content=t,e&&(this.debouncedResize=s0(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},ym=class{constructor(){Wt(this,"events",{})}emit(i,...t){let e=this.events[i]||[];for(let n=0,r=e.length;n<r;n++)e[n]?.(...t)}on(i,t){return this.events[i]?.push(t)||(this.events[i]=[t]),()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},cd=100/6,br={passive:!1},a0=class{constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){Wt(this,"touchStart",{x:0,y:0});Wt(this,"lastDelta",{x:0,y:0});Wt(this,"window",{width:0,height:0});Wt(this,"emitter",new ym);Wt(this,"onTouchStart",i=>{const{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})});Wt(this,"onTouchMove",i=>{const{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,r=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:r},this.emitter.emit("scroll",{deltaX:n,deltaY:r,event:i})});Wt(this,"onTouchEnd",i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})});Wt(this,"onWheel",i=>{let{deltaX:t,deltaY:e,deltaMode:n}=i;const r=n===1?cd:n===2?this.window.width:1,s=n===1?cd:n===2?this.window.height:1;t*=r,e*=s,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:i})});Wt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,br),this.element.addEventListener("touchstart",this.onTouchStart,br),this.element.addEventListener("touchmove",this.onTouchMove,br),this.element.addEventListener("touchend",this.onTouchEnd,br)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,br),this.element.removeEventListener("touchstart",this.onTouchStart,br),this.element.removeEventListener("touchmove",this.onTouchMove,br),this.element.removeEventListener("touchend",this.onTouchEnd,br)}},ud=i=>Math.min(1,1.001-Math.pow(2,-10*i)),l0=class{constructor({wrapper:i=window,content:t=document.documentElement,eventsTarget:e=i,smoothWheel:n=!0,syncTouch:r=!1,syncTouchLerp:s=.075,touchInertiaMultiplier:o=35,duration:a,easing:l,lerp:c=.1,infinite:u=!1,orientation:d="vertical",gestureOrientation:h="vertical",touchMultiplier:f=1,wheelMultiplier:g=1,autoResize:_=!0,prevent:m,virtualScroll:p,overscroll:M=!0,autoRaf:S=!1,anchors:v=!1,autoToggle:R=!1,allowNestedScroll:T=!1,__experimental__naiveDimensions:E=!1}={}){Wt(this,"_isScrolling",!1);Wt(this,"_isStopped",!1);Wt(this,"_isLocked",!1);Wt(this,"_preventNextNativeScrollEvent",!1);Wt(this,"_resetVelocityTimeout",null);Wt(this,"__rafID",null);Wt(this,"isTouching");Wt(this,"time",0);Wt(this,"userData",{});Wt(this,"lastVelocity",0);Wt(this,"velocity",0);Wt(this,"direction",0);Wt(this,"options");Wt(this,"targetScroll");Wt(this,"animatedScroll");Wt(this,"animate",new r0);Wt(this,"emitter",new ym);Wt(this,"dimensions");Wt(this,"virtualScroll");Wt(this,"onScrollEnd",i=>{i instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&i.stopPropagation()});Wt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Wt(this,"onTransitionEnd",i=>{if(i.propertyName.includes("overflow")){const t=this.isHorizontal?"overflow-x":"overflow-y",e=getComputedStyle(this.rootElement)[t];["hidden","clip"].includes(e)?this.stop():this.start()}});Wt(this,"onClick",i=>{const e=i.composedPath().find(n=>n instanceof HTMLAnchorElement&&(n.getAttribute("href")?.startsWith("#")||n.getAttribute("href")?.startsWith("/#")||n.getAttribute("href")?.startsWith("./#")));if(e){const n=e.getAttribute("href");if(n){const r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0;let s=`#${n.split("#")[1]}`;["#","/#","./#","#top","/#top","./#top"].includes(n)&&(s=0),this.scrollTo(s,r)}}});Wt(this,"onPointerDown",i=>{i.button===1&&this.reset()});Wt(this,"onVirtualScroll",i=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(i)===!1)return;const{deltaX:t,deltaY:e,event:n}=i;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:e,event:n}),n.ctrlKey||n.lenisStopPropagation)return;const r=n.type.includes("touch"),s=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";const o=t===0&&e===0;if(this.options.syncTouch&&r&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}const l=this.options.gestureOrientation==="vertical"&&e===0||this.options.gestureOrientation==="horizontal"&&t===0;if(o||l)return;let c=n.composedPath();c=c.slice(0,c.indexOf(this.rootElement));const u=this.options.prevent;if(c.find(m=>m instanceof HTMLElement&&(typeof u=="function"&&u?.(m)||m.hasAttribute?.("data-lenis-prevent")||r&&m.hasAttribute?.("data-lenis-prevent-touch")||s&&m.hasAttribute?.("data-lenis-prevent-wheel")||this.options.allowNestedScroll&&this.checkNestedScroll(m,{deltaX:t,deltaY:e}))))return;if(this.isStopped||this.isLocked){n.preventDefault();return}if(!(this.options.syncTouch&&r||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let h=e;this.options.gestureOrientation==="both"?h=Math.abs(e)>Math.abs(t)?e:t:this.options.gestureOrientation==="horizontal"&&(h=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&e>0||this.animatedScroll===this.limit&&e<0))&&(n.lenisStopPropagation=!0),n.preventDefault();const f=r&&this.options.syncTouch,_=r&&n.type==="touchend"&&Math.abs(h)>5;_&&(h=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+h,{programmatic:!1,...f?{lerp:_?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Wt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const i=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-i,this.direction=Math.sign(this.animatedScroll-i),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});Wt(this,"raf",i=>{const t=i-(this.time||i);this.time=i,this.animate.advance(t*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))});window.lenisVersion=t0,(!i||i===document.documentElement)&&(i=window),typeof a=="number"&&typeof l!="function"?l=ud:typeof l=="function"&&typeof a!="number"&&(a=1),this.options={wrapper:i,content:t,eventsTarget:e,smoothWheel:n,syncTouch:r,syncTouchLerp:s,touchInertiaMultiplier:o,duration:a,easing:l,lerp:c,infinite:u,gestureOrientation:h,orientation:d,touchMultiplier:f,wheelMultiplier:g,autoResize:_,prevent:m,virtualScroll:p,overscroll:M,autoRaf:S,anchors:v,autoToggle:R,allowNestedScroll:T,__experimental__naiveDimensions:E},this.dimensions=new o0(i,t,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.addEventListener("click",this.onClick,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new a0(e,{touchMultiplier:f,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&this.rootElement.addEventListener("transitionend",this.onTransitionEnd,{passive:!0}),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.removeEventListener("click",this.onClick,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(i,t){return this.emitter.on(i,t)}off(i,t){return this.emitter.off(i,t)}setScroll(i){this.isHorizontal?this.options.wrapper.scrollTo({left:i,behavior:"instant"}):this.options.wrapper.scrollTo({top:i,behavior:"instant"})}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}scrollTo(i,{offset:t=0,immediate:e=!1,lock:n=!1,duration:r=this.options.duration,easing:s=this.options.easing,lerp:o=this.options.lerp,onStart:a,onComplete:l,force:c=!1,programmatic:u=!0,userData:d}={}){if(!((this.isStopped||this.isLocked)&&!c)){if(typeof i=="string"&&["top","left","start"].includes(i))i=0;else if(typeof i=="string"&&["bottom","right","end"].includes(i))i=this.limit;else{let h;if(typeof i=="string"?h=document.querySelector(i):i instanceof HTMLElement&&i?.nodeType&&(h=i),h){if(this.options.wrapper!==window){const g=this.rootElement.getBoundingClientRect();t-=this.isHorizontal?g.left:g.top}const f=h.getBoundingClientRect();i=(this.isHorizontal?f.left:f.top)+this.animatedScroll}}if(typeof i=="number"){if(i+=t,i=Math.round(i),this.options.infinite){if(u){this.targetScroll=this.animatedScroll=this.scroll;const h=i-this.animatedScroll;h>this.limit/2?i=i-this.limit:h<-this.limit/2&&(i=i+this.limit)}}else i=xm(0,i,this.limit);if(i===this.targetScroll){a?.(this),l?.(this);return}if(this.userData=d??{},e){this.animatedScroll=this.targetScroll=i,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}u||(this.targetScroll=i),typeof r=="number"&&typeof s!="function"?s=ud:typeof s=="function"&&typeof r!="number"&&(r=1),this.animate.fromTo(this.animatedScroll,i,{duration:r,easing:s,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",a?.(this)},onUpdate:(h,f)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=h-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=h,this.setScroll(this.scroll),u&&(this.targetScroll=h),f||this.emit(),f&&(this.reset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}checkNestedScroll(i,{deltaX:t,deltaY:e}){const n=Date.now(),r=i._lenis??(i._lenis={});let s,o,a,l,c,u,d,h;const f=this.options.gestureOrientation;if(n-(r.time??0)>2e3){r.time=Date.now();const R=window.getComputedStyle(i);r.computedStyle=R;const T=R.overflowX,E=R.overflowY;if(s=["auto","overlay","scroll"].includes(T),o=["auto","overlay","scroll"].includes(E),r.hasOverflowX=s,r.hasOverflowY=o,!s&&!o||f==="vertical"&&!o||f==="horizontal"&&!s)return!1;c=i.scrollWidth,u=i.scrollHeight,d=i.clientWidth,h=i.clientHeight,a=c>d,l=u>h,r.isScrollableX=a,r.isScrollableY=l,r.scrollWidth=c,r.scrollHeight=u,r.clientWidth=d,r.clientHeight=h}else a=r.isScrollableX,l=r.isScrollableY,s=r.hasOverflowX,o=r.hasOverflowY,c=r.scrollWidth,u=r.scrollHeight,d=r.clientWidth,h=r.clientHeight;if(!s&&!o||!a&&!l||f==="vertical"&&(!o||!l)||f==="horizontal"&&(!s||!a))return!1;let g;if(f==="horizontal")g="x";else if(f==="vertical")g="y";else{const R=t!==0,T=e!==0;R&&s&&a&&(g="x"),T&&o&&l&&(g="y")}if(!g)return!1;let _,m,p,M,S;if(g==="x")_=i.scrollLeft,m=c-d,p=t,M=s,S=a;else if(g==="y")_=i.scrollTop,m=u-h,p=e,M=o,S=l;else return!1;return(p>0?_<m:_>0)&&M&&S}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const i=this.options.wrapper;return this.isHorizontal?i.scrollX??i.scrollLeft:i.scrollY??i.scrollTop}get scroll(){return this.options.infinite?i0(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(i){this._isScrolling!==i&&(this._isScrolling=i,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(i){this._isStopped!==i&&(this._isStopped=i,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(i){this._isLocked!==i&&(this._isLocked=i,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let i="lenis";return this.options.autoToggle&&(i+=" lenis-autoToggle"),this.isStopped&&(i+=" lenis-stopped"),this.isLocked&&(i+=" lenis-locked"),this.isScrolling&&(i+=" lenis-scrolling"),this.isScrolling==="smooth"&&(i+=" lenis-smooth"),i}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};function hr(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Sm(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var hi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},yo={duration:.5,overwrite:!1,delay:0},pf,xn,Be,Ti=1e8,Re=1/Ti,$u=Math.PI*2,c0=$u/4,u0=0,Mm=Math.sqrt,h0=Math.cos,f0=Math.sin,pn=function(t){return typeof t=="string"},Xe=function(t){return typeof t=="function"},yr=function(t){return typeof t=="number"},mf=function(t){return typeof t>"u"},ji=function(t){return typeof t=="object"},Yn=function(t){return t!==!1},gf=function(){return typeof window<"u"},el=function(t){return Xe(t)||pn(t)},Em=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Pn=Array.isArray,Yu=/(?:-?\.?\d|\.)+/gi,Tm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,so=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,qc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,bm=/[+-]=-?[.\d]+/,wm=/[^,'"\[\]\s]+/gi,d0=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ze,Gi,qu,_f,gi={},fc={},Am,Cm=function(t){return(fc=So(t,gi))&&jn},vf=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Fa=function(t,e){return!e&&console.warn(t)},Rm=function(t,e){return t&&(gi[t]=e)&&fc&&(fc[t]=e)||gi},Oa=function(){return 0},p0={suppressEvents:!0,isStart:!0,kill:!1},Yl={suppressEvents:!0,kill:!1},m0={suppressEvents:!0},xf={},kr=[],Zu={},Pm,ii={},Zc={},hd=30,ql=[],yf="",Sf=function(t){var e=t[0],n,r;if(ji(e)||Xe(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(r=ql.length;r--&&!ql[r].targetTest(e););n=ql[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new tg(t[r],n)))||t.splice(r,1);return t},gs=function(t){return t._gsap||Sf(bi(t))[0]._gsap},Lm=function(t,e,n){return(n=t[e])&&Xe(n)?t[e]():mf(n)&&t.getAttribute&&t.getAttribute(e)||n},qn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ye=function(t){return Math.round(t*1e5)/1e5||0},rn=function(t){return Math.round(t*1e7)/1e7||0},ho=function(t,e){var n=e.charAt(0),r=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+r:n==="-"?t-r:n==="*"?t*r:t/r},g0=function(t,e){for(var n=e.length,r=0;t.indexOf(e[r])<0&&++r<n;);return r<n},dc=function(){var t=kr.length,e=kr.slice(0),n,r;for(Zu={},kr.length=0,n=0;n<t;n++)r=e[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Mf=function(t){return!!(t._initted||t._startAt||t.add)},Dm=function(t,e,n,r){kr.length&&!xn&&dc(),t.render(e,n,!!(xn&&e<0&&Mf(t))),kr.length&&!xn&&dc()},Um=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(wm).length<2?e:pn(t)?t.trim():t},Im=function(t){return t},_i=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},_0=function(t){return function(e,n){for(var r in n)r in e||r==="duration"&&t||r==="ease"||(e[r]=n[r])}},So=function(t,e){for(var n in e)t[n]=e[n];return t},fd=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=ji(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},pc=function(t,e){var n={},r;for(r in t)r in e||(n[r]=t[r]);return n},_a=function(t){var e=t.parent||ze,n=t.keyframes?_0(Pn(t.keyframes)):_i;if(Yn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},v0=function(t,e){for(var n=t.length,r=n===e.length;r&&n--&&t[n]===e[n];);return n<0},Nm=function(t,e,n,r,s){var o=t[r],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[r]=e,e._prev=o,e.parent=e._dp=t,e},Uc=function(t,e,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[r]===e&&(t[r]=s),e._next=e._prev=e.parent=null},Wr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},_s=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},x0=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Ku=function(t,e,n,r){return t._startAt&&(xn?t._startAt.revert(Yl):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,r))},y0=function i(t){return!t||t._ts&&i(t.parent)},dd=function(t){return t._repeat?Mo(t._tTime,t=t.duration()+t._rDelay)*t:0},Mo=function(t,e){var n=Math.floor(t=rn(t/e));return t&&n===t?n-1:n},mc=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Ic=function(t){return t._end=rn(t._start+(t._tDur/Math.abs(t._ts||t._rts||Re)||0))},Nc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=rn(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ic(t),n._dirty||_s(n,t)),t},Fm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=mc(t.rawTime(),e),(!e._dur||Ka(0,e.totalDuration(),n)-e._tTime>Re)&&e.render(n,!0)),_s(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Re}},$i=function(t,e,n,r){return e.parent&&Wr(e),e._start=rn((yr(n)?n:n||t!==ze?xi(t,n,e):t._time)+e._delay),e._end=rn(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Nm(t,e,"_first","_last",t._sort?"_start":0),Ju(e)||(t._recent=e),r||Fm(t,e),t._ts<0&&Nc(t,t._tTime),t},Om=function(t,e){return(gi.ScrollTrigger||vf("scrollTrigger",e))&&gi.ScrollTrigger.create(e,t)},Bm=function(t,e,n,r,s){if(Tf(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!xn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Pm!==ai.frame)return kr.push(t),t._lazy=[s,r],1},S0=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},Ju=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},M0=function(t,e,n,r){var s=t.ratio,o=e<0||!e&&(!t._start&&S0(t)&&!(!t._initted&&Ju(t))||(t._ts<0||t._dp._ts<0)&&!Ju(t))?0:1,a=t._rDelay,l=0,c,u,d;if(a&&t._repeat&&(l=Ka(0,t._tDur,e),u=Mo(l,a),t._yoyo&&u&1&&(o=1-o),u!==Mo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||xn||r||t._zTime===Re||!e&&t._zTime){if(!t._initted&&Bm(t,e,r,n,l))return;for(d=t._zTime,t._zTime=e||(n?Re:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Ku(t,e,n,!0),t._onUpdate&&!n&&ui(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&ui(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Wr(t,1),!n&&!xn&&(ui(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},E0=function(t,e,n){var r;if(n>e)for(r=t._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>e)return r;r=r._next}else for(r=t._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<e)return r;r=r._prev}},Eo=function(t,e,n,r){var s=t._repeat,o=rn(e)||0,a=t._tTime/t._tDur;return a&&!r&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:rn(o*(s+1)+t._rDelay*s):o,a>0&&!r&&Nc(t,t._tTime=t._tDur*a),t.parent&&Ic(t),n||_s(t.parent,t),t},pd=function(t){return t instanceof Wn?_s(t):Eo(t,t._dur)},T0={_start:0,endTime:Oa,totalDuration:Oa},xi=function i(t,e,n){var r=t.labels,s=t._recent||T0,o=t.duration()>=Ti?s.endTime(!1):t._dur,a,l,c;return pn(e)&&(isNaN(e)||e in r)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in r||(r[e]=o),r[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Pn(n)?n[0]:n).totalDuration()),a>1?i(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},va=function(t,e,n){var r=yr(e[1]),s=(r?2:1)+(t<2?0:1),o=e[s],a,l;if(r&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Yn(l.vars.inherit)&&l.parent;o.immediateRender=Yn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new en(e[0],o,e[s+1])},qr=function(t,e){return t||t===0?e(t):e},Ka=function(t,e,n){return n<t?t:n>e?e:n},wn=function(t,e){return!pn(t)||!(e=d0.exec(t))?"":e[1]},b0=function(t,e,n){return qr(n,function(r){return Ka(t,e,r)})},ju=[].slice,km=function(t,e){return t&&ji(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&ji(t[0]))&&!t.nodeType&&t!==Gi},w0=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(r){var s;return pn(r)&&!e||km(r,1)?(s=n).push.apply(s,bi(r)):n.push(r)})||n},bi=function(t,e,n){return Be&&!e&&Be.selector?Be.selector(t):pn(t)&&!n&&(qu||!To())?ju.call((e||_f).querySelectorAll(t),0):Pn(t)?w0(t,n):km(t)?ju.call(t,0):t?[t]:[]},Qu=function(t){return t=bi(t)[0]||Fa("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return bi(e,n.querySelectorAll?n:n===t?Fa("Invalid scope")||_f.createElement("div"):t)}},zm=function(t){return t.sort(function(){return .5-Math.random()})},Hm=function(t){if(Xe(t))return t;var e=ji(t)?t:{each:t},n=vs(e.ease),r=e.from||0,s=parseFloat(e.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=e.axis,u=r,d=r;return pn(r)?u=d={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],d=r[1]),function(h,f,g){var _=(g||e).length,m=o[_],p,M,S,v,R,T,E,A,x;if(!m){if(x=e.grid==="auto"?0:(e.grid||[1,Ti])[1],!x){for(E=-Ti;E<(E=g[x++].getBoundingClientRect().left)&&x<_;);x<_&&x--}for(m=o[_]=[],p=l?Math.min(x,_)*u-.5:r%x,M=x===Ti?0:l?_*d/x-.5:r/x|0,E=0,A=Ti,T=0;T<_;T++)S=T%x-p,v=M-(T/x|0),m[T]=R=c?Math.abs(c==="y"?v:S):Mm(S*S+v*v),R>E&&(E=R),R<A&&(A=R);r==="random"&&zm(m),m.max=E-A,m.min=A,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(x>_?_-1:c?c==="y"?_/x:x:Math.max(x,_/x))||0)*(r==="edges"?-1:1),m.b=_<0?s-_:s,m.u=wn(e.amount||e.each)||0,n=n&&_<0?Jm(n):n}return _=(m[h]-m.min)/m.max||0,rn(m.b+(n?n(_):_)*m.v)+m.u}},th=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var r=rn(Math.round(parseFloat(n)/t)*t*e);return(r-r%1)/e+(yr(n)?0:wn(n))}},Vm=function(t,e){var n=Pn(t),r,s;return!n&&ji(t)&&(r=n=t.radius||Ti,t.values?(t=bi(t.values),(s=!yr(t[0]))&&(r*=r)):t=th(t.increment)),qr(e,n?Xe(t)?function(o){return s=t(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ti,u=0,d=t.length,h,f;d--;)s?(h=t[d].x-a,f=t[d].y-l,h=h*h+f*f):h=Math.abs(t[d]-a),h<c&&(c=h,u=d);return u=!r||c<=r?t[u]:o,s||u===o||yr(o)?u:u+wn(o)}:th(t))},Gm=function(t,e,n,r){return qr(Pn(t)?!e:n===!0?!!(n=0):!r,function(){return Pn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*r)/r})},A0=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(r){return e.reduce(function(s,o){return o(s)},r)}},C0=function(t,e){return function(n){return t(parseFloat(n))+(e||wn(n))}},R0=function(t,e,n){return Xm(t,e,0,1,n)},Wm=function(t,e,n){return qr(n,function(r){return t[~~e(r)]})},P0=function i(t,e,n){var r=e-t;return Pn(t)?Wm(t,i(0,t.length),e):qr(n,function(s){return(r+(s-t)%r)%r+t})},L0=function i(t,e,n){var r=e-t,s=r*2;return Pn(t)?Wm(t,i(0,t.length-1),e):qr(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>r?s-o:o)})},Ba=function(t){for(var e=0,n="",r,s,o,a;~(r=t.indexOf("random(",e));)o=t.indexOf(")",r),a=t.charAt(r+7)==="[",s=t.substr(r+7,o-r-7).match(a?wm:Yu),n+=t.substr(e,r-e)+Gm(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},Xm=function(t,e,n,r,s){var o=e-t,a=r-n;return qr(s,function(l){return n+((l-t)/o*a||0)})},D0=function i(t,e,n,r){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var o=pn(t),a={},l,c,u,d,h;if(n===!0&&(r=1)&&(n=null),o)t={p:t},e={p:e};else if(Pn(t)&&!Pn(e)){for(u=[],d=t.length,h=d-2,c=1;c<d;c++)u.push(i(t[c-1],t[c]));d--,s=function(g){g*=d;var _=Math.min(h,~~g);return u[_](g-_)},n=e}else r||(t=So(Pn(t)?[]:{},t));if(!u){for(l in e)Ef.call(a,t,l,"get",e[l]);s=function(g){return Af(g,a)||(o?t.p:t)}}}return qr(n,s)},md=function(t,e,n){var r=t.labels,s=Ti,o,a,l;for(o in r)a=r[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},ui=function(t,e,n){var r=t.vars,s=r[e],o=Be,a=t._ctx,l,c,u;if(s)return l=r[e+"Params"],c=r.callbackScope||t,n&&kr.length&&dc(),a&&(Be=a),u=l?s.apply(c,l):s.call(c),Be=o,u},ra=function(t){return Wr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!xn),t.progress()<1&&ui(t,"onInterrupt"),t},oo,$m=[],Ym=function(t){if(t)if(t=!t.name&&t.default||t,gf()||t.headless){var e=t.name,n=Xe(t),r=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Oa,render:Af,add:Ef,kill:q0,modifier:Y0,rawVars:0},o={targetTest:0,get:0,getSetter:wf,aliases:{},register:0};if(To(),t!==r){if(ii[e])return;_i(r,_i(pc(t,s),o)),So(r.prototype,So(s,pc(t,o))),ii[r.prop=e]=r,t.targetTest&&(ql.push(r),xf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Rm(e,r),t.register&&t.register(jn,r,Zn)}else $m.push(t)},Ce=255,sa={aqua:[0,Ce,Ce],lime:[0,Ce,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ce],navy:[0,0,128],white:[Ce,Ce,Ce],olive:[128,128,0],yellow:[Ce,Ce,0],orange:[Ce,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ce,0,0],pink:[Ce,192,203],cyan:[0,Ce,Ce],transparent:[Ce,Ce,Ce,0]},Kc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ce+.5|0},qm=function(t,e,n){var r=t?yr(t)?[t>>16,t>>8&Ce,t&Ce]:0:sa.black,s,o,a,l,c,u,d,h,f,g;if(!r){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),sa[t])r=sa[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return r=parseInt(t.substr(1,6),16),[r>>16,r>>8&Ce,r&Ce,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),r=[t>>16,t>>8&Ce,t&Ce]}else if(t.substr(0,3)==="hsl"){if(r=g=t.match(Yu),!e)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=Kc(l+1/3,s,o),r[1]=Kc(l,s,o),r[2]=Kc(l-1/3,s,o);else if(~t.indexOf("="))return r=t.match(Tm),n&&r.length<4&&(r[3]=1),r}else r=t.match(Yu)||sa.transparent;r=r.map(Number)}return e&&!g&&(s=r[0]/Ce,o=r[1]/Ce,a=r[2]/Ce,d=Math.max(s,o,a),h=Math.min(s,o,a),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===s?(o-a)/f+(o<a?6:0):d===o?(a-s)/f+2:(s-o)/f+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},Zm=function(t){var e=[],n=[],r=-1;return t.split(zr).forEach(function(s){var o=s.match(so)||[];e.push.apply(e,o),n.push(r+=o.length+1)}),e.c=n,e},gd=function(t,e,n){var r="",s=(t+r).match(zr),o=e?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return t;if(s=s.map(function(h){return(h=qm(h,e,1))&&o+(e?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Zm(t),l=n.c,l.join(r)!==u.c.join(r)))for(c=t.replace(zr,"1").split(so),d=c.length-1;a<d;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(zr),d=c.length-1;a<d;a++)r+=c[a]+s[a];return r+c[d]},zr=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in sa)i+="|"+t+"\\b";return new RegExp(i+")","gi")})(),U0=/hsl[a]?\(/,Km=function(t){var e=t.join(" "),n;if(zr.lastIndex=0,zr.test(e))return n=U0.test(e),t[1]=gd(t[1],n),t[0]=gd(t[0],n,Zm(t[1])),!0},ka,ai=(function(){var i=Date.now,t=500,e=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,c,u,d,h,f,g=function _(m){var p=i()-r,M=m===!0,S,v,R,T;if((p>t||p<0)&&(n+=p-e),r+=p,R=r-n,S=R-o,(S>0||M)&&(T=++d.frame,h=R-d.time*1e3,d.time=R=R/1e3,o+=S+(S>=s?4:s-S),v=1),M||(l=c(_)),v)for(f=0;f<a.length;f++)a[f](R,h,T,m)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){Am&&(!qu&&gf()&&(Gi=qu=window,_f=Gi.document||{},gi.gsap=jn,(Gi.gsapVersions||(Gi.gsapVersions=[])).push(jn.version),Cm(fc||Gi.GreenSockGlobals||!Gi.gsap&&Gi||{}),$m.forEach(Ym)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,o-d.time*1e3+1|0)},ka=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ka=0,c=Oa},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){s=1e3/(m||240),o=d.time*1e3+s},add:function(m,p,M){var S=p?function(v,R,T,E){m(v,R,T,E),d.remove(S)}:m;return d.remove(m),a[M?"unshift":"push"](S),To(),S},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},d})(),To=function(){return!ka&&ai.wake()},ve={},I0=/^[\d.\-M][\d.\-,\s]/,N0=/["']/g,F0=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[r]=isNaN(c)?c.replace(N0,"").trim():+c,r=l.substr(a+1).trim();return e},O0=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),r=t.indexOf("(",e);return t.substring(e,~r&&r<n?t.indexOf(")",n+1):n)},B0=function(t){var e=(t+"").split("("),n=ve[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[F0(e[1])]:O0(t).split(",").map(Um)):ve._CE&&I0.test(t)?ve._CE("",t):n},Jm=function(t){return function(e){return 1-t(1-e)}},jm=function i(t,e){for(var n=t._first,r;n;)n instanceof Wn?i(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?i(n.timeline,e):(r=n._ease,n._ease=n._yEase,n._yEase=r,n._yoyo=e)),n=n._next},vs=function(t,e){return t&&(Xe(t)?t:ve[t]||B0(t))||e},Ds=function(t,e,n,r){n===void 0&&(n=function(l){return 1-e(1-l)}),r===void 0&&(r=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:r},o;return qn(t,function(a){ve[a]=gi[a]=s,ve[o=a.toLowerCase()]=n;for(var l in s)ve[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ve[a+"."+l]=s[l]}),s},Qm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Jc=function i(t,e,n){var r=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/$u*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*f0((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Qm(a);return s=$u/s,l.config=function(c,u){return i(t,c,u)},l},jc=function i(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},r=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Qm(n);return r.config=function(s){return i(t,s)},r};qn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;Ds(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ve.Linear.easeNone=ve.none=ve.Linear.easeIn;Ds("Elastic",Jc("in"),Jc("out"),Jc());(function(i,t){var e=1/t,n=2*e,r=2.5*e,s=function(a){return a<e?i*a*a:a<n?i*Math.pow(a-1.5/t,2)+.75:a<r?i*(a-=2.25/t)*a+.9375:i*Math.pow(a-2.625/t,2)+.984375};Ds("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ds("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Ds("Circ",function(i){return-(Mm(1-i*i)-1)});Ds("Sine",function(i){return i===1?1:-h0(i*c0)+1});Ds("Back",jc("in"),jc("out"),jc());ve.SteppedEase=ve.steps=gi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,r=t+(e?0:1),s=e?1:0,o=1-Re;return function(a){return((r*Ka(0,o,a)|0)+s)*n}}};yo.ease=ve["quad.out"];qn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return yf+=i+","+i+"Params,"});var tg=function(t,e){this.id=u0++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Lm,this.set=e?e.getSetter:wf},za=(function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Eo(this,+e.duration,1,1),this.data=e.data,Be&&(this._ctx=Be,Be.data.push(this)),ka||ai.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Eo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,r){if(To(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Nc(this,n),!s._dp||s.parent||Fm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&$i(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Re||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Dm(this,n,r)),this},t.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+dd(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},t.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+dd(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?Mo(this._tTime,s)+1:1},t.timeScale=function(n,r){if(!arguments.length)return this._rts===-Re?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?mc(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Re?0:this._rts,this.totalTime(Ka(-Math.abs(this._delay),this.totalDuration(),s),r!==!1),Ic(this),x0(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(To(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Re&&(this._tTime-=Re)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&$i(r,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Yn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?mc(r.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=m0);var r=xn;return xn=n,Mf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),xn=r,this},t.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,pd(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,pd(this),r?this.time(r):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,r){return this.totalTime(xi(this,n),Yn(r))},t.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,Yn(r)),this._dur||(this._zTime=-Re),this},t.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},t.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},t.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Re:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Re,this},t.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-Re)},t.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},t.then=function(n){var r=this;return new Promise(function(s){var o=Xe(n)?n:Im,a=function(){var c=r.then;r.then=null,Xe(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=c),s(o),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?a():r._prom=a})},t.kill=function(){ra(this)},i})();_i(za.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Re,_prom:0,_ps:!1,_rts:1});var Wn=(function(i){Sm(t,i);function t(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Yn(n.sortChildren),ze&&$i(n.parent||ze,hr(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Om(hr(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(r,s,o){return va(0,arguments,this),this},e.from=function(r,s,o){return va(1,arguments,this),this},e.fromTo=function(r,s,o,a){return va(2,arguments,this),this},e.set=function(r,s,o){return s.duration=0,s.parent=this,_a(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new en(r,s,xi(this,o),1),this},e.call=function(r,s,o){return $i(this,en.delayedCall(0,r,s),o)},e.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new en(r,o,xi(this,l)),this},e.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,_a(o).immediateRender=Yn(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},e.staggerFromTo=function(r,s,o,a,l,c,u,d){return a.startAt=o,_a(a).immediateRender=Yn(a.immediateRender),this.staggerTo(r,s,a,l,c,u,d)},e.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:rn(r),d=this._zTime<0!=r<0&&(this._initted||!c),h,f,g,_,m,p,M,S,v,R,T,E;if(this!==ze&&u>l&&r>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),h=u,v=this._start,S=this._ts,p=!S,d&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,o);if(h=rn(u%m),u===l?(_=this._repeat,h=c):(R=rn(u/m),_=~~R,_&&_===R&&(h=c,_--),h>c&&(h=c)),R=Mo(this._tTime,m),!a&&this._tTime&&R!==_&&this._tTime-R*m-this._dur<=0&&(R=_),T&&_&1&&(h=c-h,E=1),_!==R&&!this._lock){var A=T&&R&1,x=A===(T&&_&1);if(_<R&&(A=!A),a=A?0:u%c?c:u,this._lock=1,this.render(a||(E?0:rn(_*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&ui(this,"onRepeat"),this.vars.repeatRefresh&&!E&&(this.invalidate()._lock=1),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,x&&(this._lock=2,a=A?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!E&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;jm(this,E)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=E0(this,rn(a),rn(h)),M&&(u-=h-(h=M._start))),this._tTime=u,this._time=h,this._act=!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&!s&&!R&&(ui(this,"onStart"),this._tTime!==u))return this;if(h>=a&&r>=0)for(f=this._first;f;){if(g=f._next,(f._act||h>=f._start)&&f._ts&&M!==f){if(f.parent!==this)return this.render(r,s,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,o),h!==this._time||!this._ts&&!p){M=0,g&&(u+=this._zTime=-Re);break}}f=g}else{f=this._last;for(var y=r<0?r:h;f;){if(g=f._prev,(f._act||y<=f._end)&&f._ts&&M!==f){if(f.parent!==this)return this.render(r,s,o);if(f.render(f._ts>0?(y-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(y-f._start)*f._ts,s,o||xn&&Mf(f)),h!==this._time||!this._ts&&!p){M=0,g&&(u+=this._zTime=y?-Re:Re);break}}f=g}}if(M&&!s&&(this.pause(),M.render(h>=a?0:-Re)._zTime=h>=a?1:-1,this._ts))return this._start=v,Ic(this),this.render(r,s,o);this._onUpdate&&!s&&ui(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(v===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Wr(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(ui(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(r,s){var o=this;if(yr(s)||(s=xi(this,s,r)),!(r instanceof za)){if(Pn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(pn(r))return this.addLabel(r,s);if(Xe(r))r=en.delayedCall(0,r);else return this}return this!==r?$i(this,r,s):this},e.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ti);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof en?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},e.remove=function(r){return pn(r)?this.removeLabel(r):Xe(r)?this.killTweensOf(r):(r.parent===this&&Uc(this,r),r===this._recent&&(this._recent=this._last),_s(this))},e.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=rn(ai.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},e.addLabel=function(r,s){return this.labels[r]=xi(this,s),this},e.removeLabel=function(r){return delete this.labels[r],this},e.addPause=function(r,s,o){var a=en.delayedCall(0,s||Oa,o);return a.data="isPause",this._hasPause=1,$i(this,a,xi(this,r))},e.removePause=function(r){var s=this._first;for(r=xi(this,r);s;)s._start===r&&s.data==="isPause"&&Wr(s),s=s._next},e.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)Ir!==a[l]&&a[l].kill(r,s);return this},e.getTweensOf=function(r,s){for(var o=[],a=bi(r),l=this._first,c=yr(s),u;l;)l instanceof en?g0(l._targets,a)&&(c?(!Ir||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(r,s){s=s||{};var o=this,a=xi(o,r),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,g=en.to(o,_i({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Re,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==m&&Eo(g,m,0,1).render(g._time,!0,!0),f=1}u&&u.apply(g,d||[])}},s));return h?g.render(0):g},e.tweenFromTo=function(r,s,o){return this.tweenTo(s,_i({startAt:{time:xi(this,r)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(r){return r===void 0&&(r=this._time),md(this,xi(this,r))},e.previousLabel=function(r){return r===void 0&&(r=this._time),md(this,xi(this,r),1)},e.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Re)},e.shiftChildren=function(r,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return _s(this)},e.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},e.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),_s(this)},e.totalDuration=function(r){var s=0,o=this,a=o._last,l=Ti,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,$i(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Eo(o,o===ze&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(r){if(ze._ts&&(Dm(ze,mc(r,ze)),Pm=ai.frame),ai.frame>=hd){hd+=hi.autoSleep||120;var s=ze._first;if((!s||!s._ts)&&hi.autoSleep&&ai._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ai.sleep()}}},t})(za);_i(Wn.prototype,{_lock:0,_hasPause:0,_forcing:0});var k0=function(t,e,n,r,s,o,a){var l=new Zn(this._pt,t,e,0,1,og,null,s),c=0,u=0,d,h,f,g,_,m,p,M;for(l.b=n,l.e=r,n+="",r+="",(p=~r.indexOf("random("))&&(r=Ba(r)),o&&(M=[n,r],o(M,t,e),n=M[0],r=M[1]),h=n.match(qc)||[];d=qc.exec(r);)g=d[0],_=r.substring(c,d.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),g!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:g.charAt(1)==="="?ho(m,g)-m:parseFloat(g)-m,m:f&&f<4?Math.round:0},c=qc.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(bm.test(r)||p)&&(l.e=0),this._pt=l,l},Ef=function(t,e,n,r,s,o,a,l,c,u){Xe(r)&&(r=r(s||0,t,o));var d=t[e],h=n!=="get"?n:Xe(d)?c?t[e.indexOf("set")||!Xe(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,f=Xe(d)?c?W0:rg:bf,g;if(pn(r)&&(~r.indexOf("random(")&&(r=Ba(r)),r.charAt(1)==="="&&(g=ho(h,r)+(wn(h)||0),(g||g===0)&&(r=g))),!u||h!==r||eh)return!isNaN(h*r)&&r!==""?(g=new Zn(this._pt,t,e,+h||0,r-(h||0),typeof d=="boolean"?$0:sg,0,f),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!d&&!(e in t)&&vf(e,r),k0.call(this,t,e,h,r,f,l||hi.stringFilter,c))},z0=function(t,e,n,r,s){if(Xe(t)&&(t=xa(t,s,e,n,r)),!ji(t)||t.style&&t.nodeType||Pn(t)||Em(t))return pn(t)?xa(t,s,e,n,r):t;var o={},a;for(a in t)o[a]=xa(t[a],s,e,n,r);return o},eg=function(t,e,n,r,s,o){var a,l,c,u;if(ii[t]&&(a=new ii[t]).init(s,a.rawVars?e[t]:z0(e[t],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new Zn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==oo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Ir,eh,Tf=function i(t,e,n){var r=t.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,d=r.yoyoEase,h=r.keyframes,f=r.autoRevert,g=t._dur,_=t._startAt,m=t._targets,p=t.parent,M=p&&p.data==="nested"?p.vars.targets:m,S=t._overwrite==="auto"&&!pf,v=t.timeline,R,T,E,A,x,y,L,D,F,U,N,z,X;if(v&&(!h||!s)&&(s="none"),t._ease=vs(s,yo.ease),t._yEase=d?Jm(vs(d===!0?s:d,yo.ease)):0,d&&t._yoyo&&!t._repeat&&(d=t._yEase,t._yEase=t._ease,t._ease=d),t._from=!v&&!!r.runBackwards,!v||h&&!r.stagger){if(D=m[0]?gs(m[0]).harness:0,z=D&&r[D.prop],R=pc(r,xf),_&&(_._zTime<0&&_.progress(1),e<0&&u&&a&&!f?_.render(-1,!0):_.revert(u&&g?Yl:p0),_._lazy=0),o){if(Wr(t._startAt=en.set(m,_i({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&Yn(l),startAt:null,delay:0,onUpdate:c&&function(){return ui(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(xn||!a&&!f)&&t._startAt.revert(Yl),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&g&&!_){if(e&&(a=!1),E=_i({overwrite:!1,data:"isFromStart",lazy:a&&!_&&Yn(l),immediateRender:a,stagger:0,parent:p},R),z&&(E[D.prop]=z),Wr(t._startAt=en.set(m,E)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(xn?t._startAt.revert(Yl):t._startAt.render(-1,!0)),t._zTime=e,!a)i(t._startAt,Re,Re);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&Yn(l)||l&&!g,T=0;T<m.length;T++){if(x=m[T],L=x._gsap||Sf(m)[T]._gsap,t._ptLookup[T]=U={},Zu[L.id]&&kr.length&&dc(),N=M===m?T:M.indexOf(x),D&&(F=new D).init(x,z||R,t,N,M)!==!1&&(t._pt=A=new Zn(t._pt,x,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(O){U[O]=A}),F.priority&&(y=1)),!D||z)for(E in R)ii[E]&&(F=eg(E,R,t,N,x,M))?F.priority&&(y=1):U[E]=A=Ef.call(t,x,E,"get",R[E],N,M,0,r.stringFilter);t._op&&t._op[T]&&t.kill(x,t._op[T]),S&&t._pt&&(Ir=t,ze.killTweensOf(x,U,t.globalTime(e)),X=!t.parent,Ir=0),t._pt&&l&&(Zu[L.id]=1)}y&&ag(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!X,h&&e<=0&&v.render(Ti,!0,!0)},H0=function(t,e,n,r,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,d,h,f;if(!c)for(c=t._ptCache[e]=[],h=t._ptLookup,f=t._targets.length;f--;){if(u=h[f][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return eh=1,t.vars[e]="+=0",Tf(t,a),eh=0,l?Fa(e+" not eligible for reset"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=Ye(n)+wn(d.e)),d.b&&(d.b=u.s+wn(d.b))},V0=function(t,e){var n=t[0]?gs(t[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return e;s=So({},e);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},G0=function(t,e,n,r){var s=e.ease||r||"power1.inOut",o,a;if(Pn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},xa=function(t,e,n,r,s){return Xe(t)?t.call(e,n,r,s):pn(t)&&~t.indexOf("random(")?Ba(t):t},ng=yf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",ig={};qn(ng+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return ig[i]=1});var en=(function(i){Sm(t,i);function t(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:_a(r))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=l.yoyoEase,M=r.parent||ze,S=(Pn(n)||Em(n)?yr(n[0]):"length"in r)?[n]:bi(n),v,R,T,E,A,x,y,L;if(a._targets=S.length?Sf(S):Fa("GSAP target "+n+" not found. https://gsap.com",!hi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,g||h||el(c)||el(u)){if(r=a.vars,v=a.timeline=new Wn({data:"nested",defaults:_||{},targets:M&&M.data==="nested"?M.vars.targets:S}),v.kill(),v.parent=v._dp=hr(a),v._start=0,h||el(c)||el(u)){if(E=S.length,y=h&&Hm(h),ji(h))for(A in h)~ng.indexOf(A)&&(L||(L={}),L[A]=h[A]);for(R=0;R<E;R++)T=pc(r,ig),T.stagger=0,p&&(T.yoyoEase=p),L&&So(T,L),x=S[R],T.duration=+xa(c,hr(a),R,x,S),T.delay=(+xa(u,hr(a),R,x,S)||0)-a._delay,!h&&E===1&&T.delay&&(a._delay=u=T.delay,a._start+=u,T.delay=0),v.to(x,T,y?y(R,x,S):0),v._ease=ve.none;v.duration()?c=u=0:a.timeline=0}else if(g){_a(_i(v.vars.defaults,{ease:"none"})),v._ease=vs(g.ease||r.ease||"none");var D=0,F,U,N;if(Pn(g))g.forEach(function(z){return v.to(S,z,">")}),v.duration();else{T={};for(A in g)A==="ease"||A==="easeEach"||G0(A,g[A],T,g.easeEach);for(A in T)for(F=T[A].sort(function(z,X){return z.t-X.t}),D=0,R=0;R<F.length;R++)U=F[R],N={ease:U.e,duration:(U.t-(R?F[R-1].t:0))/100*c},N[A]=U.v,v.to(S,N,D),D+=N.duration;v.duration()<c&&v.to({},{duration:c-v.duration()})}}c||a.duration(c=v.duration())}else a.timeline=0;return f===!0&&!pf&&(Ir=hr(a),ze.killTweensOf(S),Ir=0),$i(M,hr(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(d||!c&&!g&&a._start===rn(M._time)&&Yn(d)&&y0(hr(a))&&M.data!=="nested")&&(a._tTime=-Re,a.render(Math.max(0,-u)||0)),m&&Om(hr(a),m),a}var e=t.prototype;return e.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,d=r>l-Re&&!u?l:r<Re?0:r,h,f,g,_,m,p,M,S,v;if(!c)M0(this,r,s,o);else if(d!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,S=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+r,s,o);if(h=rn(d%_),d===l?(g=this._repeat,h=c):(m=rn(d/_),g=~~m,g&&g===m?(h=c,g--):h>c&&(h=c)),p=this._yoyo&&g&1,p&&(v=this._yEase,h=c-h),m=Mo(this._tTime,_),h===a&&!o&&this._initted&&g===m)return this._tTime=d,this;g!==m&&(S&&this._yEase&&jm(S,p),this.vars.repeatRefresh&&!p&&!this._lock&&h!==_&&this._initted&&(this._lock=o=1,this.render(rn(_*g),!0).invalidate()._lock=0))}if(!this._initted){if(Bm(this,u?r:h,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=M=(v||this._ease)(h/c),this._from&&(this.ratio=M=1-M),!a&&d&&!s&&!m&&(ui(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(M,f.d),f=f._next;S&&S.render(r<0?r:S._dur*S._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&Ku(this,r,s,o),ui(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!s&&this.parent&&ui(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Ku(this,r,!0,!0),(r||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Wr(this,1),!s&&!(u&&!a)&&(d||a||p)&&(ui(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},e.resetTo=function(r,s,o,a,l){ka||ai.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Tf(this,c),u=this._ease(c/this._dur),H0(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(Nc(this,0),this.parent||Nm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ra(this):this.scrollTrigger&&this.scrollTrigger.kill(!!xn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Ir&&Ir.vars.overwrite!==!0)._first||ra(this),this.parent&&o!==this.timeline.totalDuration()&&Eo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?bi(r):a,c=this._ptLookup,u=this._pt,d,h,f,g,_,m,p;if((!s||s==="all")&&v0(a,l))return s==="all"&&(this._pt=0),ra(this);for(d=this._op=this._op||[],s!=="all"&&(pn(s)&&(_={},qn(s,function(M){return _[M]=1}),s=_),s=V0(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){h=c[p],s==="all"?(d[p]=s,g=h,f={}):(f=d[p]=d[p]||{},g=s);for(_ in g)m=h&&h[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Uc(this,m,"_pt"),delete h[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&u&&ra(this),this},t.to=function(r,s){return new t(r,s,arguments[2])},t.from=function(r,s){return va(1,arguments)},t.delayedCall=function(r,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(r,s,o){return va(2,arguments)},t.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(r,s)},t.killTweensOf=function(r,s,o){return ze.killTweensOf(r,s,o)},t})(za);_i(en.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});qn("staggerTo,staggerFrom,staggerFromTo",function(i){en[i]=function(){var t=new Wn,e=ju.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var bf=function(t,e,n){return t[e]=n},rg=function(t,e,n){return t[e](n)},W0=function(t,e,n,r){return t[e](r.fp,n)},X0=function(t,e,n){return t.setAttribute(e,n)},wf=function(t,e){return Xe(t[e])?rg:mf(t[e])&&t.setAttribute?X0:bf},sg=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},$0=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},og=function(t,e){var n=e._pt,r="";if(!t&&e.b)r=e.b;else if(t===1&&e.e)r=e.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+r,n=n._next;r+=e.c}e.set(e.t,e.p,r,e)},Af=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Y0=function(t,e,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(t,e,n),s=o},q0=function(t){for(var e=this._pt,n,r;e;)r=e._next,e.p===t&&!e.op||e.op===t?Uc(this,e,"_pt"):e.dep||(n=1),e=r;return!n},Z0=function(t,e,n,r){r.mSet(t,e,r.m.call(r.tween,n,r.mt),r)},ag=function(t){for(var e=t._pt,n,r,s,o;e;){for(n=e._next,r=s;r&&r.pr>e.pr;)r=r._next;(e._prev=r?r._prev:o)?e._prev._next=e:s=e,(e._next=r)?r._prev=e:o=e,e=n}t._pt=s},Zn=(function(){function i(e,n,r,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||sg,this.d=l||this,this.set=c||bf,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=Z0,this.m=n,this.mt=s,this.tween=r},i})();qn(yf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(i){return xf[i]=1});gi.TweenMax=gi.TweenLite=en;gi.TimelineLite=gi.TimelineMax=Wn;ze=new Wn({sortChildren:!1,defaults:yo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});hi.stringFilter=Km;var xs=[],Zl={},K0=[],_d=0,J0=0,Qc=function(t){return(Zl[t]||K0).map(function(e){return e()})},nh=function(){var t=Date.now(),e=[];t-_d>2&&(Qc("matchMediaInit"),xs.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,c;for(a in r)o=Gi.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Qc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),_d=t,Qc("matchMedia"))},lg=(function(){function i(e,n){this.selector=n&&Qu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=J0++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,r,s){Xe(n)&&(s=r,r=n,n=Xe);var o=this,a=function(){var c=Be,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=Qu(s)),Be=o,d=r.apply(o,arguments),Xe(d)&&o._r.push(d),Be=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===Xe?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var r=Be;Be=null,n(this),Be=r},t.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof en&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,r){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Wn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof en)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r)for(var o=xs.length;o--;)xs[o].id===this.id&&xs.splice(o,1)},t.revert=function(n){this.kill(n||{})},i})(),j0=(function(){function i(e){this.contexts=[],this.scope=e,Be&&Be.data.push(this)}var t=i.prototype;return t.add=function(n,r,s){ji(n)||(n={matches:n});var o=new lg(0,s||this.scope),a=o.conditions={},l,c,u;Be&&!o.selector&&(o.selector=Be.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(c in n)c==="all"?u=1:(l=Gi.matchMedia(n[c]),l&&(xs.indexOf(o)<0&&xs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(nh):l.addEventListener("change",nh)));return u&&r(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i})(),gc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(r){return Ym(r)})},timeline:function(t){return new Wn(t)},getTweensOf:function(t,e){return ze.getTweensOf(t,e)},getProperty:function(t,e,n,r){pn(t)&&(t=bi(t)[0]);var s=gs(t||{}).get,o=n?Im:Um;return n==="native"&&(n=""),t&&(e?o((ii[e]&&ii[e].get||s)(t,e,n,r)):function(a,l,c){return o((ii[a]&&ii[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=bi(t),t.length>1){var r=t.map(function(u){return jn.quickSetter(u,e,n)}),s=r.length;return function(u){for(var d=s;d--;)r[d](u)}}t=t[0]||{};var o=ii[e],a=gs(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var d=new o;oo._pt=0,d.init(t,n?u+n:u,oo,0,[t]),d.render(1,d),oo._pt&&Af(1,oo)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var r,s=jn.to(t,_i((r={},r[e]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return ze.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=vs(t.ease,yo.ease)),fd(yo,t||{})},config:function(t){return fd(hi,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,r=t.plugins,s=t.defaults,o=t.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!ii[a]&&!gi[a]&&Fa(e+" effect requires "+a+" plugin.")}),Zc[e]=function(a,l,c){return n(bi(a),_i(l||{},s),c)},o&&(Wn.prototype[e]=function(a,l,c){return this.add(Zc[e](a,ji(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ve[t]=vs(e)},parseEase:function(t,e){return arguments.length?vs(t,e):ve},getById:function(t){return ze.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Wn(t),r,s;for(n.smoothChildTiming=Yn(t.smoothChildTiming),ze.remove(n),n._dp=0,n._time=n._tTime=ze._time,r=ze._first;r;)s=r._next,(e||!(!r._dur&&r instanceof en&&r.vars.onComplete===r._targets[0]))&&$i(n,r,r._start-r._delay),r=s;return $i(ze,n,0),n},context:function(t,e){return t?new lg(t,e):Be},matchMedia:function(t){return new j0(t)},matchMediaRefresh:function(){return xs.forEach(function(t){var e=t.conditions,n,r;for(r in e)e[r]&&(e[r]=!1,n=1);n&&t.revert()})||nh()},addEventListener:function(t,e){var n=Zl[t]||(Zl[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Zl[t],r=n&&n.indexOf(e);r>=0&&n.splice(r,1)},utils:{wrap:P0,wrapYoyo:L0,distribute:Hm,random:Gm,snap:Vm,normalize:R0,getUnit:wn,clamp:b0,splitColor:qm,toArray:bi,selector:Qu,mapRange:Xm,pipe:A0,unitize:C0,interpolate:D0,shuffle:zm},install:Cm,effects:Zc,ticker:ai,updateRoot:Wn.updateRoot,plugins:ii,globalTimeline:ze,core:{PropTween:Zn,globals:Rm,Tween:en,Timeline:Wn,Animation:za,getCache:gs,_removeLinkedListItem:Uc,reverting:function(){return xn},context:function(t){return t&&Be&&(Be.data.push(t),t._ctx=Be),Be},suppressOverwrites:function(t){return pf=t}}};qn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return gc[i]=en[i]});ai.add(Wn.updateRoot);oo=gc.to({},{duration:0});var Q0=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},tv=function(t,e){var n=t._targets,r,s,o;for(r in e)for(s=n.length;s--;)o=t._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=Q0(o,r)),o&&o.modifier&&o.modifier(e[r],t,n[s],r))},tu=function(t,e){return{name:t,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(pn(s)&&(l={},qn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}tv(a,s)}}}},jn=gc.registerPlugin({name:"attr",init:function(t,e,n,r,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)xn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},tu("roundProps",th),tu("modifiers"),tu("snap",Vm))||gc;en.version=Wn.version=jn.version="3.13.0";Am=1;gf()&&To();ve.Power0;ve.Power1;ve.Power2;ve.Power3;ve.Power4;ve.Linear;ve.Quad;ve.Cubic;ve.Quart;ve.Quint;ve.Strong;ve.Elastic;ve.Back;ve.SteppedEase;ve.Bounce;ve.Sine;ve.Expo;ve.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var vd,Nr,fo,Cf,hs,xd,Rf,ev=function(){return typeof window<"u"},Sr={},is=180/Math.PI,po=Math.PI/180,Fs=Math.atan2,yd=1e8,Pf=/([A-Z])/g,nv=/(left|right|width|margin|padding|x)/i,iv=/[\s,\(]\S/,qi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ih=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},rv=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},sv=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},ov=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},cg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},ug=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},av=function(t,e,n){return t.style[e]=n},lv=function(t,e,n){return t.style.setProperty(e,n)},cv=function(t,e,n){return t._gsap[e]=n},uv=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},hv=function(t,e,n,r,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},fv=function(t,e,n,r,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},He="transform",Kn=He+"Origin",dv=function i(t,e){var n=this,r=this.target,s=r.style,o=r._gsap;if(t in Sr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=qi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=fr(r,a)}):this.tfm[t]=o.x?o[t]:fr(r,t),t===Kn&&(this.tfm.zOrigin=o.zOrigin);else return qi.transform.split(",").forEach(function(a){return i.call(n,a,e)});if(this.props.indexOf(He)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Kn,e,"")),t=He}(s||e)&&this.props.push(t,e,s[t])},hg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},pv=function(){var t=this.props,e=this.target,n=e.style,r=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Pf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Rf(),(!s||!s.isStart)&&!n[He]&&(hg(n),r.zOrigin&&n[Kn]&&(n[Kn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},fg=function(t,e){var n={target:t,props:[],revert:pv,save:dv};return t._gsap||jn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(r){return n.save(r)}),n},dg,rh=function(t,e){var n=Nr.createElementNS?Nr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Nr.createElement(t);return n&&n.style?n:Nr.createElement(t)},wi=function i(t,e,n){var r=getComputedStyle(t);return r[e]||r.getPropertyValue(e.replace(Pf,"-$1").toLowerCase())||r.getPropertyValue(e)||!n&&i(t,bo(e)||e,1)||""},Sd="O,Moz,ms,Ms,Webkit".split(","),bo=function(t,e,n){var r=e||hs,s=r.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Sd[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Sd[o]:"")+t},sh=function(){ev()&&window.document&&(vd=window,Nr=vd.document,fo=Nr.documentElement,hs=rh("div")||{style:{}},rh("div"),He=bo(He),Kn=He+"Origin",hs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",dg=!!bo("perspective"),Rf=jn.core.reverting,Cf=1)},Md=function(t){var e=t.ownerSVGElement,n=rh("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=t.cloneNode(!0),s;r.style.display="block",n.appendChild(r),fo.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),fo.removeChild(n),s},Ed=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},pg=function(t){var e,n;try{e=t.getBBox()}catch{e=Md(t),n=1}return e&&(e.width||e.height)||n||(e=Md(t)),e&&!e.width&&!e.x&&!e.y?{x:+Ed(t,["x","cx","x1"])||0,y:+Ed(t,["y","cy","y1"])||0,width:0,height:0}:e},mg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&pg(t))},Ts=function(t,e){if(e){var n=t.style,r;e in Sr&&e!==Kn&&(e=He),n.removeProperty?(r=e.substr(0,2),(r==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(r==="--"?e:e.replace(Pf,"-$1").toLowerCase())):n.removeAttribute(e)}},Fr=function(t,e,n,r,s,o){var a=new Zn(t._pt,e,n,0,1,o?ug:cg);return t._pt=a,a.b=r,a.e=s,t._props.push(n),a},Td={deg:1,rad:1,turn:1},mv={grid:1,flex:1},Xr=function i(t,e,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=hs.style,l=nv.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=r==="px",f=r==="%",g,_,m,p;if(r===o||!s||Td[r]||Td[o])return s;if(o!=="px"&&!h&&(s=i(t,e,n,"px")),p=t.getCTM&&mg(t),(f||o==="%")&&(Sr[e]||~e.indexOf("adius")))return g=p?t.getBBox()[l?"width":"height"]:t[u],Ye(f?s/g*d:s/100*g);if(a[l?"width":"height"]=d+(h?o:r),_=r!=="rem"&&~e.indexOf("adius")||r==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Nr||!_.appendChild)&&(_=Nr.body),m=_._gsap,m&&f&&m.width&&l&&m.time===ai.time&&!m.uncache)return Ye(s/m.width*d);if(f&&(e==="height"||e==="width")){var M=t.style[e];t.style[e]=d+r,g=t[u],M?t.style[e]=M:Ts(t,e)}else(f||o==="%")&&!mv[wi(_,"display")]&&(a.position=wi(t,"position")),_===t&&(a.position="static"),_.appendChild(hs),g=hs[u],_.removeChild(hs),a.position="absolute";return l&&f&&(m=gs(_),m.time=ai.time,m.width=_[u]),Ye(h?g*s/d:g&&s?d/g*s:0)},fr=function(t,e,n,r){var s;return Cf||sh(),e in qi&&e!=="transform"&&(e=qi[e],~e.indexOf(",")&&(e=e.split(",")[0])),Sr[e]&&e!=="transform"?(s=Va(t,r),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:vc(wi(t,Kn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=_c[e]&&_c[e](t,e,n)||wi(t,e)||Lm(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Xr(t,e,s,n)+n:s},gv=function(t,e,n,r){if(!n||n==="none"){var s=bo(e,t,1),o=s&&wi(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=wi(t,"borderTopColor"))}var a=new Zn(this._pt,t.style,e,0,1,og),l=0,c=0,u,d,h,f,g,_,m,p,M,S,v,R;if(a.b=n,a.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=wi(t,r.substring(4,r.indexOf(")")))),r==="auto"&&(_=t.style[e],t.style[e]=r,r=wi(t,e)||r,_?t.style[e]=_:Ts(t,e)),u=[n,r],Km(u),n=u[0],r=u[1],h=n.match(so)||[],R=r.match(so)||[],R.length){for(;d=so.exec(r);)m=d[0],M=r.substring(l,d.index),g?g=(g+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(g=1),m!==(_=h[c++]||"")&&(f=parseFloat(_)||0,v=_.substr((f+"").length),m.charAt(1)==="="&&(m=ho(f,m)+v),p=parseFloat(m),S=m.substr((p+"").length),l=so.lastIndex-S.length,S||(S=S||hi.units[e]||v,l===r.length&&(r+=S,a.e+=S)),v!==S&&(f=Xr(t,e,_,S)||0),a._pt={_next:a._pt,p:M||c===1?M:",",s:f,c:p-f,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=e==="display"&&r==="none"?ug:cg;return bm.test(r)&&(a.e=0),this._pt=a,a},bd={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},_v=function(t){var e=t.split(" "),n=e[0],r=e[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(t=n,n=r,r=t),e[0]=bd[n]||n,e[1]=bd[r]||r,e.join(" ")},vv=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,r=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Sr[a]&&(l=1,a=a==="transformOrigin"?Kn:He),Ts(n,a);l&&(Ts(n,He),o&&(o.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Va(n,1),o.uncache=1,hg(r)))}},_c={clearProps:function(t,e,n,r,s){if(s.data!=="isFromStart"){var o=t._pt=new Zn(t._pt,e,n,0,0,vv);return o.u=r,o.pr=-10,o.tween=s,t._props.push(n),1}}},Ha=[1,0,0,1,0,0],gg={},_g=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},wd=function(t){var e=wi(t,He);return _g(e)?Ha:e.substr(7).match(Tm).map(Ye)},Lf=function(t,e){var n=t._gsap||gs(t),r=t.style,s=wd(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Ha:s):(s===Ha&&!t.offsetParent&&t!==fo&&!n.svg&&(l=r.display,r.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,fo.appendChild(t)),s=wd(t),l?r.display=l:Ts(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):fo.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},oh=function(t,e,n,r,s,o){var a=t._gsap,l=s||Lf(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,h=a.yOffset||0,f=l[0],g=l[1],_=l[2],m=l[3],p=l[4],M=l[5],S=e.split(" "),v=parseFloat(S[0])||0,R=parseFloat(S[1])||0,T,E,A,x;n?l!==Ha&&(E=f*m-g*_)&&(A=v*(m/E)+R*(-_/E)+(_*M-m*p)/E,x=v*(-g/E)+R*(f/E)-(f*M-g*p)/E,v=A,R=x):(T=pg(t),v=T.x+(~S[0].indexOf("%")?v/100*T.width:v),R=T.y+(~(S[1]||S[0]).indexOf("%")?R/100*T.height:R)),r||r!==!1&&a.smooth?(p=v-c,M=R-u,a.xOffset=d+(p*f+M*_)-p,a.yOffset=h+(p*g+M*m)-M):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=R,a.smooth=!!r,a.origin=e,a.originIsAbsolute=!!n,t.style[Kn]="0px 0px",o&&(Fr(o,a,"xOrigin",c,v),Fr(o,a,"yOrigin",u,R),Fr(o,a,"xOffset",d,a.xOffset),Fr(o,a,"yOffset",h,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+R)},Va=function(t,e){var n=t._gsap||new tg(t);if("x"in n&&!e&&!n.uncache)return n;var r=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=wi(t,Kn)||"0",u,d,h,f,g,_,m,p,M,S,v,R,T,E,A,x,y,L,D,F,U,N,z,X,O,et,P,$,st,Tt,k,Q;return u=d=h=_=m=p=M=S=v=0,f=g=1,n.svg=!!(t.getCTM&&mg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[He]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[He]!=="none"?l[He]:"")),r.scale=r.rotate=r.translate="none"),E=Lf(t,n.svg),n.svg&&(n.uncache?(O=t.getBBox(),c=n.xOrigin-O.x+"px "+(n.yOrigin-O.y)+"px",X=""):X=!e&&t.getAttribute("data-svg-origin"),oh(t,X||c,!!X||n.originIsAbsolute,n.smooth!==!1,E)),R=n.xOrigin||0,T=n.yOrigin||0,E!==Ha&&(L=E[0],D=E[1],F=E[2],U=E[3],u=N=E[4],d=z=E[5],E.length===6?(f=Math.sqrt(L*L+D*D),g=Math.sqrt(U*U+F*F),_=L||D?Fs(D,L)*is:0,M=F||U?Fs(F,U)*is+_:0,M&&(g*=Math.abs(Math.cos(M*po))),n.svg&&(u-=R-(R*L+T*F),d-=T-(R*D+T*U))):(Q=E[6],Tt=E[7],P=E[8],$=E[9],st=E[10],k=E[11],u=E[12],d=E[13],h=E[14],A=Fs(Q,st),m=A*is,A&&(x=Math.cos(-A),y=Math.sin(-A),X=N*x+P*y,O=z*x+$*y,et=Q*x+st*y,P=N*-y+P*x,$=z*-y+$*x,st=Q*-y+st*x,k=Tt*-y+k*x,N=X,z=O,Q=et),A=Fs(-F,st),p=A*is,A&&(x=Math.cos(-A),y=Math.sin(-A),X=L*x-P*y,O=D*x-$*y,et=F*x-st*y,k=U*y+k*x,L=X,D=O,F=et),A=Fs(D,L),_=A*is,A&&(x=Math.cos(A),y=Math.sin(A),X=L*x+D*y,O=N*x+z*y,D=D*x-L*y,z=z*x-N*y,L=X,N=O),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),f=Ye(Math.sqrt(L*L+D*D+F*F)),g=Ye(Math.sqrt(z*z+Q*Q)),A=Fs(N,z),M=Math.abs(A)>2e-4?A*is:0,v=k?1/(k<0?-k:k):0),n.svg&&(X=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!_g(wi(t,He)),X&&t.setAttribute("transform",X))),Math.abs(M)>90&&Math.abs(M)<270&&(s?(f*=-1,M+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,M+=M<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Ye(f),n.scaleY=Ye(g),n.rotation=Ye(_)+a,n.rotationX=Ye(m)+a,n.rotationY=Ye(p)+a,n.skewX=M+a,n.skewY=S+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(r[Kn]=vc(c)),n.xOffset=n.yOffset=0,n.force3D=hi.force3D,n.renderTransform=n.svg?yv:dg?vg:xv,n.uncache=0,n},vc=function(t){return(t=t.split(" "))[0]+" "+t[1]},eu=function(t,e,n){var r=wn(e);return Ye(parseFloat(e)+parseFloat(Xr(t,"x",n+"px",r)))+r},xv=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,vg(t,e)},Zr="0deg",Go="0px",Kr=") ",vg=function(t,e){var n=e||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,g=n.scaleX,_=n.scaleY,m=n.transformPerspective,p=n.force3D,M=n.target,S=n.zOrigin,v="",R=p==="auto"&&t&&t!==1||p===!0;if(S&&(d!==Zr||u!==Zr)){var T=parseFloat(u)*po,E=Math.sin(T),A=Math.cos(T),x;T=parseFloat(d)*po,x=Math.cos(T),o=eu(M,o,E*x*-S),a=eu(M,a,-Math.sin(T)*-S),l=eu(M,l,A*x*-S+S)}m!==Go&&(v+="perspective("+m+Kr),(r||s)&&(v+="translate("+r+"%, "+s+"%) "),(R||o!==Go||a!==Go||l!==Go)&&(v+=l!==Go||R?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Kr),c!==Zr&&(v+="rotate("+c+Kr),u!==Zr&&(v+="rotateY("+u+Kr),d!==Zr&&(v+="rotateX("+d+Kr),(h!==Zr||f!==Zr)&&(v+="skew("+h+", "+f+Kr),(g!==1||_!==1)&&(v+="scale("+g+", "+_+Kr),M.style[He]=v||"translate(0, 0)"},yv=function(t,e){var n=e||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,g=n.xOrigin,_=n.yOrigin,m=n.xOffset,p=n.yOffset,M=n.forceCSS,S=parseFloat(o),v=parseFloat(a),R,T,E,A,x;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=po,c*=po,R=Math.cos(l)*d,T=Math.sin(l)*d,E=Math.sin(l-c)*-h,A=Math.cos(l-c)*h,c&&(u*=po,x=Math.tan(c-u),x=Math.sqrt(1+x*x),E*=x,A*=x,u&&(x=Math.tan(u),x=Math.sqrt(1+x*x),R*=x,T*=x)),R=Ye(R),T=Ye(T),E=Ye(E),A=Ye(A)):(R=d,A=h,T=E=0),(S&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(S=Xr(f,"x",o,"px"),v=Xr(f,"y",a,"px")),(g||_||m||p)&&(S=Ye(S+g-(g*R+_*E)+m),v=Ye(v+_-(g*T+_*A)+p)),(r||s)&&(x=f.getBBox(),S=Ye(S+r/100*x.width),v=Ye(v+s/100*x.height)),x="matrix("+R+","+T+","+E+","+A+","+S+","+v+")",f.setAttribute("transform",x),M&&(f.style[He]=x)},Sv=function(t,e,n,r,s){var o=360,a=pn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?is:1),c=l-r,u=r+c+"deg",d,h;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*yd)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*yd)%o-~~(c/o)*o)),t._pt=h=new Zn(t._pt,e,n,r,c,rv),h.e=u,h.u="deg",t._props.push(n),h},Ad=function(t,e){for(var n in e)t[n]=e[n];return t},Mv=function(t,e,n){var r=Ad({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,h,f,g;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[He]=e,a=Va(n,1),Ts(n,He),n.setAttribute("transform",c)):(c=getComputedStyle(n)[He],o[He]=e,a=Va(n,1),o[He]=c);for(l in Sr)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=wn(c),g=wn(u),d=f!==g?Xr(n,l,c,g):parseFloat(c),h=parseFloat(u),t._pt=new Zn(t._pt,a,l,d,h-d,ih),t._pt.u=g||0,t._props.push(l));Ad(a,r)};qn("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",r="Bottom",s="Left",o=(t<3?[e,n,r,s]:[e+s,e+n,r+n,r+s]).map(function(a){return t<2?i+a:"border"+a+i});_c[t>1?"border"+i:i]=function(a,l,c,u,d){var h,f;if(arguments.length<4)return h=o.map(function(g){return fr(a,g,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},o.forEach(function(g,_){return f[g]=h[_]=h[_]||h[(_-1)/2|0]}),a.init(l,f,d)}});var xg={name:"css",register:sh,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,r,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,d,h,f,g,_,m,p,M,S,v,R,T,E,A;Cf||sh(),this.styles=this.styles||fg(t),A=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(u=e[_],!(ii[_]&&eg(_,e,n,r,t,s)))){if(f=typeof u,g=_c[_],f==="function"&&(u=u.call(n,r,t,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Ba(u)),g)g(this,t,_,u,n)&&(E=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),u+="",zr.lastIndex=0,zr.test(c)||(m=wn(c),p=wn(u)),p?m!==p&&(c=Xr(t,_,c,p)+p):m&&(u+=m),this.add(a,"setProperty",c,u,r,s,0,0,_),o.push(_),A.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,r,t,s):l[_],pn(c)&&~c.indexOf("random(")&&(c=Ba(c)),wn(c+"")||c==="auto"||(c+=hi.units[_]||wn(fr(t,_))||""),(c+"").charAt(1)==="="&&(c=fr(t,_))):c=fr(t,_),h=parseFloat(c),M=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),M&&(u=u.substr(2)),d=parseFloat(u),_ in qi&&(_==="autoAlpha"&&(h===1&&fr(t,"visibility")==="hidden"&&d&&(h=0),A.push("visibility",0,a.visibility),Fr(this,a,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=qi[_],~_.indexOf(",")&&(_=_.split(",")[0]))),S=_ in Sr,S){if(this.styles.save(_),f==="string"&&u.substring(0,6)==="var(--"&&(u=wi(t,u.substring(4,u.indexOf(")"))),d=parseFloat(u)),v||(R=t._gsap,R.renderTransform&&!e.parseTransform||Va(t,e.parseTransform),T=e.smoothOrigin!==!1&&R.smooth,v=this._pt=new Zn(this._pt,a,He,0,1,R.renderTransform,R,0,-1),v.dep=1),_==="scale")this._pt=new Zn(this._pt,R,"scaleY",R.scaleY,(M?ho(R.scaleY,M+d):d)-R.scaleY||0,ih),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){A.push(Kn,0,a[Kn]),u=_v(u),R.svg?oh(t,u,0,T,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==R.zOrigin&&Fr(this,R,"zOrigin",R.zOrigin,p),Fr(this,a,_,vc(c),vc(u)));continue}else if(_==="svgOrigin"){oh(t,u,1,T,0,this);continue}else if(_ in gg){Sv(this,R,_,h,M?ho(h,M+u):u);continue}else if(_==="smoothOrigin"){Fr(this,R,"smooth",R.smooth,u);continue}else if(_==="force3D"){R[_]=u;continue}else if(_==="transform"){Mv(this,u,t);continue}}else _ in a||(_=bo(_)||_);if(S||(d||d===0)&&(h||h===0)&&!iv.test(u)&&_ in a)m=(c+"").substr((h+"").length),d||(d=0),p=wn(u)||(_ in hi.units?hi.units[_]:m),m!==p&&(h=Xr(t,_,c,p)),this._pt=new Zn(this._pt,S?R:a,_,h,(M?ho(h,M+d):d)-h,!S&&(p==="px"||_==="zIndex")&&e.autoRound!==!1?ov:ih),this._pt.u=p||0,m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=sv);else if(_ in a)gv.call(this,t,_,c,M?M+u:u);else if(_ in t)this.add(t,_,c||t[_],M?M+u:u,r,s);else if(_!=="parseTransform"){vf(_,u);continue}S||(_ in a?A.push(_,0,a[_]):typeof t[_]=="function"?A.push(_,2,t[_]()):A.push(_,1,c||t[_])),o.push(_)}}E&&ag(this)},render:function(t,e){if(e.tween._time||!Rf())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:fr,aliases:qi,getSetter:function(t,e,n){var r=qi[e];return r&&r.indexOf(",")<0&&(e=r),e in Sr&&e!==Kn&&(t._gsap.x||fr(t,"x"))?n&&xd===n?e==="scale"?uv:cv:(xd=n||{})&&(e==="scale"?hv:fv):t.style&&!mf(t.style[e])?av:~e.indexOf("-")?lv:wf(t,e)},core:{_removeProperty:Ts,_getMatrix:Lf}};jn.utils.checkPrefix=bo;jn.core.getStyleSaver=fg;(function(i,t,e,n){var r=qn(i+","+t+","+e,function(s){Sr[s]=1});qn(t,function(s){hi.units[s]="deg",gg[s]=1}),qi[r[13]]=i+","+t,qn(n,function(s){var o=s.split(":");qi[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");qn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){hi.units[i]="px"});jn.registerPlugin(xg);var yn=jn.registerPlugin(xg)||jn;yn.core.Tween;function Ev(i,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function Tv(i,t,e){return t&&Ev(i.prototype,t),i}/*!
 * Observer 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var vn,Kl,li,Or,Br,mo,yg,rs,ya,Sg,pr,Fi,Mg,Eg=function(){return vn||typeof window<"u"&&(vn=window.gsap)&&vn.registerPlugin&&vn},Tg=1,ao=[],de=[],Ji=[],Sa=Date.now,ah=function(t,e){return e},bv=function(){var t=ya.core,e=t.bridge||{},n=t._scrollers,r=t._proxies;n.push.apply(n,de),r.push.apply(r,Ji),de=n,Ji=r,ah=function(o,a){return e[o](a)}},Hr=function(t,e){return~Ji.indexOf(t)&&Ji[Ji.indexOf(t)+1][e]},Ma=function(t){return!!~Sg.indexOf(t)},Fn=function(t,e,n,r,s){return t.addEventListener(e,n,{passive:r!==!1,capture:!!s})},In=function(t,e,n,r){return t.removeEventListener(e,n,!!r)},nl="scrollLeft",il="scrollTop",lh=function(){return pr&&pr.isPressed||de.cache++},xc=function(t,e){var n=function r(s){if(s||s===0){Tg&&(li.history.scrollRestoration="manual");var o=pr&&pr.isPressed;s=r.v=Math.round(s)||(pr&&pr.iOS?1:0),t(s),r.cacheID=de.cache,o&&ah("ss",s)}else(e||de.cache!==r.cacheID||ah("ref"))&&(r.cacheID=de.cache,r.v=t());return r.v+r.offset};return n.offset=0,t&&n},Xn={s:nl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:xc(function(i){return arguments.length?li.scrollTo(i,on.sc()):li.pageXOffset||Or[nl]||Br[nl]||mo[nl]||0})},on={s:il,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Xn,sc:xc(function(i){return arguments.length?li.scrollTo(Xn.sc(),i):li.pageYOffset||Or[il]||Br[il]||mo[il]||0})},$n=function(t,e){return(e&&e._ctx&&e._ctx.selector||vn.utils.toArray)(t)[0]||(typeof t=="string"&&vn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},wv=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},$r=function(t,e){var n=e.s,r=e.sc;Ma(t)&&(t=Or.scrollingElement||Br);var s=de.indexOf(t),o=r===on.sc?1:2;!~s&&(s=de.push(t)-1),de[s+o]||Fn(t,"scroll",lh);var a=de[s+o],l=a||(de[s+o]=xc(Hr(t,n),!0)||(Ma(t)?r:xc(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=vn.getProperty(t,"scrollBehavior")==="smooth"),l},ch=function(t,e,n){var r=t,s=t,o=Sa(),a=o,l=e||50,c=Math.max(500,l*3),u=function(g,_){var m=Sa();_||m-o>l?(s=r,r=g,a=o,o=m):n?r+=g:r=s+(g-s)/(m-a)*(o-a)},d=function(){s=r=n?0:r,a=o=0},h=function(g){var _=a,m=s,p=Sa();return(g||g===0)&&g!==r&&u(g),o===a||p-a>c?0:(r+(n?m:-m))/((n?p:o)-_)*1e3};return{update:u,reset:d,getVelocity:h}},Wo=function(t,e){return e&&!t._gsapAllow&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Cd=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},bg=function(){ya=vn.core.globals().ScrollTrigger,ya&&ya.core&&bv()},wg=function(t){return vn=t||Eg(),!Kl&&vn&&typeof document<"u"&&document.body&&(li=window,Or=document,Br=Or.documentElement,mo=Or.body,Sg=[li,Or,Br,mo],vn.utils.clamp,Mg=vn.core.context||function(){},rs="onpointerenter"in mo?"pointer":"mouse",yg=Ze.isTouch=li.matchMedia&&li.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in li||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Fi=Ze.eventTypes=("ontouchstart"in Br?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Br?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Tg=0},500),bg(),Kl=1),Kl};Xn.op=on;de.cache=0;var Ze=(function(){function i(e){this.init(e)}var t=i.prototype;return t.init=function(n){Kl||wg(vn)||console.warn("Please gsap.registerPlugin(Observer)"),ya||bg();var r=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,g=n.wheelSpeed,_=n.event,m=n.onDragStart,p=n.onDragEnd,M=n.onDrag,S=n.onPress,v=n.onRelease,R=n.onRight,T=n.onLeft,E=n.onUp,A=n.onDown,x=n.onChangeX,y=n.onChangeY,L=n.onChange,D=n.onToggleX,F=n.onToggleY,U=n.onHover,N=n.onHoverEnd,z=n.onMove,X=n.ignoreCheck,O=n.isNormalizer,et=n.onGestureStart,P=n.onGestureEnd,$=n.onWheel,st=n.onEnable,Tt=n.onDisable,k=n.onClick,Q=n.scrollSpeed,ht=n.capture,rt=n.allowClicks,V=n.lockAxis,nt=n.onLockAxis;this.target=a=$n(a)||Br,this.vars=n,f&&(f=vn.utils.toArray(f)),r=r||1e-9,s=s||0,g=g||1,Q=Q||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(li.getComputedStyle(mo).lineHeight)||22);var ct,ft,mt,gt,B,Zt,Bt,G=this,Ct=0,te=0,Nt=n.passive||!u&&n.passive!==!1,C=$r(a,Xn),b=$r(a,on),J=C(),lt=b(),Y=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Fi[0]==="pointerdown",ot=Ma(a),Mt=a.ownerDocument||Or,yt=[0,0,0],Et=[0,0,0],Kt=0,dt=function(){return Kt=Sa()},St=function(tt,xt){return(G.event=tt)&&f&&wv(tt.target,f)||xt&&Y&&tt.pointerType!=="touch"||X&&X(tt,xt)},Vt=function(){G._vx.reset(),G._vy.reset(),ft.pause(),d&&d(G)},Gt=function(){var tt=G.deltaX=Cd(yt),xt=G.deltaY=Cd(Et),ut=Math.abs(tt)>=r,Pt=Math.abs(xt)>=r;L&&(ut||Pt)&&L(G,tt,xt,yt,Et),ut&&(R&&G.deltaX>0&&R(G),T&&G.deltaX<0&&T(G),x&&x(G),D&&G.deltaX<0!=Ct<0&&D(G),Ct=G.deltaX,yt[0]=yt[1]=yt[2]=0),Pt&&(A&&G.deltaY>0&&A(G),E&&G.deltaY<0&&E(G),y&&y(G),F&&G.deltaY<0!=te<0&&F(G),te=G.deltaY,Et[0]=Et[1]=Et[2]=0),(gt||mt)&&(z&&z(G),mt&&(m&&mt===1&&m(G),M&&M(G),mt=0),gt=!1),Zt&&!(Zt=!1)&&nt&&nt(G),B&&($(G),B=!1),ct=0},Ut=function(tt,xt,ut){yt[ut]+=tt,Et[ut]+=xt,G._vx.update(tt),G._vy.update(xt),c?ct||(ct=requestAnimationFrame(Gt)):Gt()},ie=function(tt,xt){V&&!Bt&&(G.axis=Bt=Math.abs(tt)>Math.abs(xt)?"x":"y",Zt=!0),Bt!=="y"&&(yt[2]+=tt,G._vx.update(tt,!0)),Bt!=="x"&&(Et[2]+=xt,G._vy.update(xt,!0)),c?ct||(ct=requestAnimationFrame(Gt)):Gt()},$t=function(tt){if(!St(tt,1)){tt=Wo(tt,u);var xt=tt.clientX,ut=tt.clientY,Pt=xt-G.x,Dt=ut-G.y,Ht=G.isDragging;G.x=xt,G.y=ut,(Ht||(Pt||Dt)&&(Math.abs(G.startX-xt)>=s||Math.abs(G.startY-ut)>=s))&&(mt=Ht?2:1,Ht||(G.isDragging=!0),ie(Pt,Dt))}},me=G.onPress=function(q){St(q,1)||q&&q.button||(G.axis=Bt=null,ft.pause(),G.isPressed=!0,q=Wo(q),Ct=te=0,G.startX=G.x=q.clientX,G.startY=G.y=q.clientY,G._vx.reset(),G._vy.reset(),Fn(O?a:Mt,Fi[1],$t,Nt,!0),G.deltaX=G.deltaY=0,S&&S(G))},I=G.onRelease=function(q){if(!St(q,1)){In(O?a:Mt,Fi[1],$t,!0);var tt=!isNaN(G.y-G.startY),xt=G.isDragging,ut=xt&&(Math.abs(G.x-G.startX)>3||Math.abs(G.y-G.startY)>3),Pt=Wo(q);!ut&&tt&&(G._vx.reset(),G._vy.reset(),u&&rt&&vn.delayedCall(.08,function(){if(Sa()-Kt>300&&!q.defaultPrevented){if(q.target.click)q.target.click();else if(Mt.createEvent){var Dt=Mt.createEvent("MouseEvents");Dt.initMouseEvent("click",!0,!0,li,1,Pt.screenX,Pt.screenY,Pt.clientX,Pt.clientY,!1,!1,!1,!1,0,null),q.target.dispatchEvent(Dt)}}})),G.isDragging=G.isGesturing=G.isPressed=!1,d&&xt&&!O&&ft.restart(!0),mt&&Gt(),p&&xt&&p(G),v&&v(G,ut)}},bt=function(tt){return tt.touches&&tt.touches.length>1&&(G.isGesturing=!0)&&et(tt,G.isDragging)},it=function(){return(G.isGesturing=!1)||P(G)},at=function(tt){if(!St(tt)){var xt=C(),ut=b();Ut((xt-J)*Q,(ut-lt)*Q,1),J=xt,lt=ut,d&&ft.restart(!0)}},_t=function(tt){if(!St(tt)){tt=Wo(tt,u),$&&(B=!0);var xt=(tt.deltaMode===1?l:tt.deltaMode===2?li.innerHeight:1)*g;Ut(tt.deltaX*xt,tt.deltaY*xt,0),d&&!O&&ft.restart(!0)}},wt=function(tt){if(!St(tt)){var xt=tt.clientX,ut=tt.clientY,Pt=xt-G.x,Dt=ut-G.y;G.x=xt,G.y=ut,gt=!0,d&&ft.restart(!0),(Pt||Dt)&&ie(Pt,Dt)}},Yt=function(tt){G.event=tt,U(G)},ge=function(tt){G.event=tt,N(G)},Ne=function(tt){return St(tt)||Wo(tt,u)&&k(G)};ft=G._dc=vn.delayedCall(h||.25,Vt).pause(),G.deltaX=G.deltaY=0,G._vx=ch(0,50,!0),G._vy=ch(0,50,!0),G.scrollX=C,G.scrollY=b,G.isDragging=G.isGesturing=G.isPressed=!1,Mg(this),G.enable=function(q){return G.isEnabled||(Fn(ot?Mt:a,"scroll",lh),o.indexOf("scroll")>=0&&Fn(ot?Mt:a,"scroll",at,Nt,ht),o.indexOf("wheel")>=0&&Fn(a,"wheel",_t,Nt,ht),(o.indexOf("touch")>=0&&yg||o.indexOf("pointer")>=0)&&(Fn(a,Fi[0],me,Nt,ht),Fn(Mt,Fi[2],I),Fn(Mt,Fi[3],I),rt&&Fn(a,"click",dt,!0,!0),k&&Fn(a,"click",Ne),et&&Fn(Mt,"gesturestart",bt),P&&Fn(Mt,"gestureend",it),U&&Fn(a,rs+"enter",Yt),N&&Fn(a,rs+"leave",ge),z&&Fn(a,rs+"move",wt)),G.isEnabled=!0,G.isDragging=G.isGesturing=G.isPressed=gt=mt=!1,G._vx.reset(),G._vy.reset(),J=C(),lt=b(),q&&q.type&&me(q),st&&st(G)),G},G.disable=function(){G.isEnabled&&(ao.filter(function(q){return q!==G&&Ma(q.target)}).length||In(ot?Mt:a,"scroll",lh),G.isPressed&&(G._vx.reset(),G._vy.reset(),In(O?a:Mt,Fi[1],$t,!0)),In(ot?Mt:a,"scroll",at,ht),In(a,"wheel",_t,ht),In(a,Fi[0],me,ht),In(Mt,Fi[2],I),In(Mt,Fi[3],I),In(a,"click",dt,!0),In(a,"click",Ne),In(Mt,"gesturestart",bt),In(Mt,"gestureend",it),In(a,rs+"enter",Yt),In(a,rs+"leave",ge),In(a,rs+"move",wt),G.isEnabled=G.isPressed=G.isDragging=!1,Tt&&Tt(G))},G.kill=G.revert=function(){G.disable();var q=ao.indexOf(G);q>=0&&ao.splice(q,1),pr===G&&(pr=0)},ao.push(G),O&&Ma(a)&&(pr=G),G.enable(_)},Tv(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i})();Ze.version="3.13.0";Ze.create=function(i){return new Ze(i)};Ze.register=wg;Ze.getAll=function(){return ao.slice()};Ze.getById=function(i){return ao.filter(function(t){return t.vars.id===i})[0]};Eg()&&vn.registerPlugin(Ze);/*!
 * ScrollTrigger 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var kt,no,fe,Le,si,Te,Df,yc,Ga,Ea,oa,rl,En,Fc,uh,Hn,Rd,Pd,io,Ag,nu,Cg,zn,hh,Rg,Pg,Dr,fh,Uf,go,If,Sc,dh,iu,sl=1,Tn=Date.now,ru=Tn(),Ci=0,aa=0,Ld=function(t,e,n){var r=ni(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=r,r?t.substr(6,t.length-7):t},Dd=function(t,e){return e&&(!ni(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Av=function i(){return aa&&requestAnimationFrame(i)},Ud=function(){return Fc=1},Id=function(){return Fc=0},Wi=function(t){return t},la=function(t){return Math.round(t*1e5)/1e5||0},Lg=function(){return typeof window<"u"},Dg=function(){return kt||Lg()&&(kt=window.gsap)&&kt.registerPlugin&&kt},bs=function(t){return!!~Df.indexOf(t)},Ug=function(t){return(t==="Height"?If:fe["inner"+t])||si["client"+t]||Te["client"+t]},Ig=function(t){return Hr(t,"getBoundingClientRect")||(bs(t)?function(){return ec.width=fe.innerWidth,ec.height=If,ec}:function(){return dr(t)})},Cv=function(t,e,n){var r=n.d,s=n.d2,o=n.a;return(o=Hr(t,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(e?Ug(s):t["client"+s])||0}},Rv=function(t,e){return!e||~Ji.indexOf(t)?Ig(t):function(){return ec}},Zi=function(t,e){var n=e.s,r=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+r)&&(o=Hr(t,n))?o()-Ig(t)()[s]:bs(t)?(si[n]||Te[n])-Ug(r):t[n]-t["offset"+r])},ol=function(t,e){for(var n=0;n<io.length;n+=3)(!e||~e.indexOf(io[n+1]))&&t(io[n],io[n+1],io[n+2])},ni=function(t){return typeof t=="string"},An=function(t){return typeof t=="function"},ca=function(t){return typeof t=="number"},ss=function(t){return typeof t=="object"},Xo=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},su=function(t,e){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t)}):e(t);n&&n.totalTime&&(t.callbackAnimation=n)}},Os=Math.abs,Ng="left",Fg="top",Nf="right",Ff="bottom",ys="width",Ss="height",Ta="Right",ba="Left",wa="Top",Aa="Bottom",tn="padding",yi="margin",wo="Width",Of="Height",sn="px",Si=function(t){return fe.getComputedStyle(t)},Pv=function(t){var e=Si(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Nd=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},dr=function(t,e){var n=e&&Si(t)[uh]!=="matrix(1, 0, 0, 1, 0, 0)"&&kt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=t.getBoundingClientRect();return n&&n.progress(0).kill(),r},Mc=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},Og=function(t){var e=[],n=t.labels,r=t.duration(),s;for(s in n)e.push(n[s]/r);return e},Lv=function(t){return function(e){return kt.utils.snap(Og(t),e)}},Bf=function(t){var e=kt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(r,s){return r-s});return n?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return e(r);if(s>0){for(r-=o,a=0;a<n.length;a++)if(n[a]>=r)return n[a];return n[a-1]}else for(a=n.length,r+=o;a--;)if(n[a]<=r)return n[a];return n[0]}:function(r,s,o){o===void 0&&(o=.001);var a=e(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:e(s<0?r-t:r+t)}},Dv=function(t){return function(e,n){return Bf(Og(t))(e,n.direction)}},al=function(t,e,n,r){return n.split(",").forEach(function(s){return t(e,s,r)})},dn=function(t,e,n,r,s){return t.addEventListener(e,n,{passive:!r,capture:!!s})},fn=function(t,e,n,r){return t.removeEventListener(e,n,!!r)},ll=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Fd={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},cl={toggleActions:"play",anticipatePin:0},Ec={top:0,left:0,center:.5,bottom:1,right:1},Jl=function(t,e){if(ni(t)){var n=t.indexOf("="),r=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(r*=e/100),t=t.substr(0,n-1)),t=r+(t in Ec?Ec[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},ul=function(t,e,n,r,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,h=s.indent,f=s.fontWeight,g=Le.createElement("div"),_=bs(n)||Hr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,p=_?Te:n,M=t.indexOf("start")!==-1,S=M?c:u,v="border-color:"+S+";font-size:"+d+";color:"+S+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(v+=(r===on?Nf:Ff)+":"+(o+parseFloat(h))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=M,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=v,g.innerText=e||e===0?t+"-"+e:t,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+r.op.d2],jl(g,0,r,M),g},jl=function(t,e,n,r){var s={display:"block"},o=n[r?"os2":"p2"],a=n[r?"p2":"os2"];t._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+o+wo]=1,s["border"+a+wo]=0,s[n.p]=e+"px",kt.set(t,s)},he=[],ph={},Wa,Od=function(){return Tn()-Ci>34&&(Wa||(Wa=requestAnimationFrame(_r)))},Bs=function(){(!zn||!zn.isPressed||zn.startX>Te.clientWidth)&&(de.cache++,zn?Wa||(Wa=requestAnimationFrame(_r)):_r(),Ci||As("scrollStart"),Ci=Tn())},ou=function(){Pg=fe.innerWidth,Rg=fe.innerHeight},ua=function(t){de.cache++,(t===!0||!En&&!Cg&&!Le.fullscreenElement&&!Le.webkitFullscreenElement&&(!hh||Pg!==fe.innerWidth||Math.abs(fe.innerHeight-Rg)>fe.innerHeight*.25))&&yc.restart(!0)},ws={},Uv=[],Bg=function i(){return fn(ne,"scrollEnd",i)||fs(!0)},As=function(t){return ws[t]&&ws[t].map(function(e){return e()})||Uv},ei=[],kg=function(t){for(var e=0;e<ei.length;e+=5)(!t||ei[e+4]&&ei[e+4].query===t)&&(ei[e].style.cssText=ei[e+1],ei[e].getBBox&&ei[e].setAttribute("transform",ei[e+2]||""),ei[e+3].uncache=1)},kf=function(t,e){var n;for(Hn=0;Hn<he.length;Hn++)n=he[Hn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Sc=!0,e&&kg(e),e||As("revert")},zg=function(t,e){de.cache++,(e||!Vn)&&de.forEach(function(n){return An(n)&&n.cacheID++&&(n.rec=0)}),ni(t)&&(fe.history.scrollRestoration=Uf=t)},Vn,Ms=0,Bd,Iv=function(){if(Bd!==Ms){var t=Bd=Ms;requestAnimationFrame(function(){return t===Ms&&fs(!0)})}},Hg=function(){Te.appendChild(go),If=!zn&&go.offsetHeight||fe.innerHeight,Te.removeChild(go)},kd=function(t){return Ga(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},fs=function(t,e){if(si=Le.documentElement,Te=Le.body,Df=[fe,Le,si,Te],Ci&&!t&&!Sc){dn(ne,"scrollEnd",Bg);return}Hg(),Vn=ne.isRefreshing=!0,de.forEach(function(r){return An(r)&&++r.cacheID&&(r.rec=r())});var n=As("refreshInit");Ag&&ne.sort(),e||kf(),de.forEach(function(r){An(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),he.slice(0).forEach(function(r){return r.refresh()}),Sc=!1,he.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),dh=1,kd(!0),he.forEach(function(r){var s=Zi(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),kd(!1),dh=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),de.forEach(function(r){An(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),zg(Uf,1),yc.pause(),Ms++,Vn=2,_r(2),he.forEach(function(r){return An(r.vars.onRefresh)&&r.vars.onRefresh(r)}),Vn=ne.isRefreshing=!1,As("refresh")},mh=0,Ql=1,Ca,_r=function(t){if(t===2||!Vn&&!Sc){ne.isUpdating=!0,Ca&&Ca.update(0);var e=he.length,n=Tn(),r=n-ru>=50,s=e&&he[0].scroll();if(Ql=mh>s?-1:1,Vn||(mh=s),r&&(Ci&&!Fc&&n-Ci>200&&(Ci=0,As("scrollEnd")),oa=ru,ru=n),Ql<0){for(Hn=e;Hn-- >0;)he[Hn]&&he[Hn].update(0,r);Ql=1}else for(Hn=0;Hn<e;Hn++)he[Hn]&&he[Hn].update(0,r);ne.isUpdating=!1}Wa=0},gh=[Ng,Fg,Ff,Nf,yi+Aa,yi+Ta,yi+wa,yi+ba,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],tc=gh.concat([ys,Ss,"boxSizing","max"+wo,"max"+Of,"position",yi,tn,tn+wa,tn+Ta,tn+Aa,tn+ba]),Nv=function(t,e,n){_o(n);var r=t._gsap;if(r.spacerIsNative)_o(r.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},au=function(t,e,n,r){if(!t._gsap.swappedIn){for(var s=gh.length,o=e.style,a=t.style,l;s--;)l=gh[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Ff]=a[Nf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[ys]=Mc(t,Xn)+sn,o[Ss]=Mc(t,on)+sn,o[tn]=a[yi]=a[Fg]=a[Ng]="0",_o(r),a[ys]=a["max"+wo]=n[ys],a[Ss]=a["max"+Of]=n[Ss],a[tn]=n[tn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Fv=/([A-Z])/g,_o=function(t){if(t){var e=t.t.style,n=t.length,r=0,s,o;for((t.t._gsap||kt.core.getCache(t.t)).uncache=1;r<n;r+=2)o=t[r+1],s=t[r],o?e[s]=o:e[s]&&e.removeProperty(s.replace(Fv,"-$1").toLowerCase())}},hl=function(t){for(var e=tc.length,n=t.style,r=[],s=0;s<e;s++)r.push(tc[s],n[tc[s]]);return r.t=t,r},Ov=function(t,e,n){for(var r=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],r.push(a,a in e?e[a]:t[o+1]);return r.t=t.t,r},ec={left:0,top:0},zd=function(t,e,n,r,s,o,a,l,c,u,d,h,f,g){An(t)&&(t=t(l)),ni(t)&&t.substr(0,3)==="max"&&(t=h+(t.charAt(4)==="="?Jl("0"+t.substr(3),n):0));var _=f?f.time():0,m,p,M;if(f&&f.seek(0),isNaN(t)||(t=+t),ca(t))f&&(t=kt.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,t)),a&&jl(a,n,r,!0);else{An(e)&&(e=e(l));var S=(t||"0").split(" "),v,R,T,E;M=$n(e,l)||Te,v=dr(M)||{},(!v||!v.left&&!v.top)&&Si(M).display==="none"&&(E=M.style.display,M.style.display="block",v=dr(M),E?M.style.display=E:M.style.removeProperty("display")),R=Jl(S[0],v[r.d]),T=Jl(S[1]||"0",n),t=v[r.p]-c[r.p]-u+R+s-T,a&&jl(a,T,r,n-T<20||a._isStart&&T>20),n-=n-T}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var A=t+n,x=o._isStart;m="scroll"+r.d2,jl(o,A,r,x&&A>20||!x&&(d?Math.max(Te[m],si[m]):o.parentNode[m])<=A+1),d&&(c=dr(a),d&&(o.style[r.op.p]=c[r.op.p]-r.op.m-o._offset+sn))}return f&&M&&(m=dr(M),f.seek(h),p=dr(M),f._caScrollDist=m[r.p]-p[r.p],t=t/f._caScrollDist*h),f&&f.seek(_),f?t:Math.round(t)},Bv=/(webkit|moz|length|cssText|inset)/i,Hd=function(t,e,n,r){if(t.parentNode!==e){var s=t.style,o,a;if(e===Te){t._stOrig=s.cssText,a=Si(t);for(o in a)!+o&&!Bv.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=r}else s.cssText=t._stOrig;kt.core.getCache(t).uncache=1,e.appendChild(t)}},Vg=function(t,e,n){var r=e,s=r;return function(o){var a=Math.round(t());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=r,r=Math.round(o),r}},fl=function(t,e,n){var r={};r[e.p]="+="+n,kt.set(t,r)},Vd=function(t,e){var n=$r(t,e),r="_scroll"+e.p2,s=function o(a,l,c,u,d){var h=o.tween,f=l.onComplete,g={};c=c||n();var _=Vg(n,c,function(){h.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,h&&h.kill(),l[r]=a,l.inherit=!1,l.modifiers=g,g[r]=function(){return _(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){de.cache++,o.tween&&_r()},l.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=kt.to(t,l),h};return t[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},dn(t,"wheel",n.wheelHandler),ne.isTouch&&dn(t,"touchmove",n.wheelHandler),s},ne=(function(){function i(e,n){no||i.register(kt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),fh(this),this.init(e,n)}var t=i.prototype;return t.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!aa){this.update=this.refresh=this.kill=Wi;return}n=Nd(ni(n)||ca(n)||n.nodeType?{trigger:n}:n,cl);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,h=s.trigger,f=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,M=s.onSnapComplete,S=s.once,v=s.snap,R=s.pinReparent,T=s.pinSpacer,E=s.containerAnimation,A=s.fastScrollEnd,x=s.preventOverlaps,y=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Xn:on,L=!d&&d!==0,D=$n(n.scroller||fe),F=kt.core.getCache(D),U=bs(D),N=("pinType"in n?n.pinType:Hr(D,"pinType")||U&&"fixed")==="fixed",z=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],X=L&&n.toggleActions.split(" "),O="markers"in n?n.markers:cl.markers,et=U?0:parseFloat(Si(D)["border"+y.p2+wo])||0,P=this,$=n.onRefreshInit&&function(){return n.onRefreshInit(P)},st=Cv(D,U,y),Tt=Rv(D,U),k=0,Q=0,ht=0,rt=$r(D,y),V,nt,ct,ft,mt,gt,B,Zt,Bt,G,Ct,te,Nt,C,b,J,lt,Y,ot,Mt,yt,Et,Kt,dt,St,Vt,Gt,Ut,ie,$t,me,I,bt,it,at,_t,wt,Yt,ge;if(P._startClamp=P._endClamp=!1,P._dir=y,m*=45,P.scroller=D,P.scroll=E?E.time.bind(E):rt,ft=rt(),P.vars=n,r=r||n.animation,"refreshPriority"in n&&(Ag=1,n.refreshPriority===-9999&&(Ca=P)),F.tweenScroll=F.tweenScroll||{top:Vd(D,on),left:Vd(D,Xn)},P.tweenTo=V=F.tweenScroll[y.p],P.scrubDuration=function(ut){bt=ca(ut)&&ut,bt?I?I.duration(ut):I=kt.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:bt,paused:!0,onComplete:function(){return p&&p(P)}}):(I&&I.progress(1).kill(),I=0)},r&&(r.vars.lazy=!1,r._initted&&!P.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),P.animation=r.pause(),r.scrollTrigger=P,P.scrubDuration(d),$t=0,l||(l=r.vars.id)),v&&((!ss(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Te.style&&kt.set(U?[Te,si]:D,{scrollBehavior:"auto"}),de.forEach(function(ut){return An(ut)&&ut.target===(U?Le.scrollingElement||si:D)&&(ut.smooth=!1)}),ct=An(v.snapTo)?v.snapTo:v.snapTo==="labels"?Lv(r):v.snapTo==="labelsDirectional"?Dv(r):v.directional!==!1?function(ut,Pt){return Bf(v.snapTo)(ut,Tn()-Q<500?0:Pt.direction)}:kt.utils.snap(v.snapTo),it=v.duration||{min:.1,max:2},it=ss(it)?Ea(it.min,it.max):Ea(it,it),at=kt.delayedCall(v.delay||bt/2||.1,function(){var ut=rt(),Pt=Tn()-Q<500,Dt=V.tween;if((Pt||Math.abs(P.getVelocity())<10)&&!Dt&&!Fc&&k!==ut){var Ht=(ut-gt)/C,Ae=r&&!L?r.totalProgress():Ht,ee=Pt?0:(Ae-me)/(Tn()-oa)*1e3||0,Me=kt.utils.clamp(-Ht,1-Ht,Os(ee/2)*ee/.185),De=Ht+(v.inertia===!1?0:Me),xe,Ee,le=v,mn=le.onStart,be=le.onInterrupt,un=le.onComplete;if(xe=ct(De,P),ca(xe)||(xe=De),Ee=Math.max(0,Math.round(gt+xe*C)),ut<=B&&ut>=gt&&Ee!==ut){if(Dt&&!Dt._initted&&Dt.data<=Os(Ee-ut))return;v.inertia===!1&&(Me=xe-Ht),V(Ee,{duration:it(Os(Math.max(Os(De-Ae),Os(xe-Ae))*.185/ee/.05||0)),ease:v.ease||"power3",data:Os(Ee-ut),onInterrupt:function(){return at.restart(!0)&&be&&be(P)},onComplete:function(){P.update(),k=rt(),r&&!L&&(I?I.resetTo("totalProgress",xe,r._tTime/r._tDur):r.progress(xe)),$t=me=r&&!L?r.totalProgress():P.progress,M&&M(P),un&&un(P)}},ut,Me*C,Ee-ut-Me*C),mn&&mn(P,V.tween)}}else P.isActive&&k!==ut&&at.restart(!0)}).pause()),l&&(ph[l]=P),h=P.trigger=$n(h||f!==!0&&f),ge=h&&h._gsap&&h._gsap.stRevert,ge&&(ge=ge(P)),f=f===!0?h:$n(f),ni(a)&&(a={targets:h,className:a}),f&&(g===!1||g===yi||(g=!g&&f.parentNode&&f.parentNode.style&&Si(f.parentNode).display==="flex"?!1:tn),P.pin=f,nt=kt.core.getCache(f),nt.spacer?b=nt.pinState:(T&&(T=$n(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),nt.spacerIsNative=!!T,T&&(nt.spacerState=hl(T))),nt.spacer=Y=T||Le.createElement("div"),Y.classList.add("pin-spacer"),l&&Y.classList.add("pin-spacer-"+l),nt.pinState=b=hl(f)),n.force3D!==!1&&kt.set(f,{force3D:!0}),P.spacer=Y=nt.spacer,ie=Si(f),dt=ie[g+y.os2],Mt=kt.getProperty(f),yt=kt.quickSetter(f,y.a,sn),au(f,Y,ie),lt=hl(f)),O){te=ss(O)?Nd(O,Fd):Fd,G=ul("scroller-start",l,D,y,te,0),Ct=ul("scroller-end",l,D,y,te,0,G),ot=G["offset"+y.op.d2];var Ne=$n(Hr(D,"content")||D);Zt=this.markerStart=ul("start",l,Ne,y,te,ot,0,E),Bt=this.markerEnd=ul("end",l,Ne,y,te,ot,0,E),E&&(Yt=kt.quickSetter([Zt,Bt],y.a,sn)),!N&&!(Ji.length&&Hr(D,"fixedMarkers")===!0)&&(Pv(U?Te:D),kt.set([G,Ct],{force3D:!0}),Vt=kt.quickSetter(G,y.a,sn),Ut=kt.quickSetter(Ct,y.a,sn))}if(E){var q=E.vars.onUpdate,tt=E.vars.onUpdateParams;E.eventCallback("onUpdate",function(){P.update(0,0,1),q&&q.apply(E,tt||[])})}if(P.previous=function(){return he[he.indexOf(P)-1]},P.next=function(){return he[he.indexOf(P)+1]},P.revert=function(ut,Pt){if(!Pt)return P.kill(!0);var Dt=ut!==!1||!P.enabled,Ht=En;Dt!==P.isReverted&&(Dt&&(_t=Math.max(rt(),P.scroll.rec||0),ht=P.progress,wt=r&&r.progress()),Zt&&[Zt,Bt,G,Ct].forEach(function(Ae){return Ae.style.display=Dt?"none":"block"}),Dt&&(En=P,P.update(Dt)),f&&(!R||!P.isActive)&&(Dt?Nv(f,Y,b):au(f,Y,Si(f),St)),Dt||P.update(Dt),En=Ht,P.isReverted=Dt)},P.refresh=function(ut,Pt,Dt,Ht){if(!((En||!P.enabled)&&!Pt)){if(f&&ut&&Ci){dn(i,"scrollEnd",Bg);return}!Vn&&$&&$(P),En=P,V.tween&&!Dt&&(V.tween.kill(),V.tween=0),I&&I.pause(),_&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren&&r.getChildren(!0,!0,!1).forEach(function(ce){return ce.vars.immediateRender&&ce.render(0,!0,!0)})),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var Ae=st(),ee=Tt(),Me=E?E.duration():Zi(D,y),De=C<=.01||!C,xe=0,Ee=Ht||0,le=ss(Dt)?Dt.end:n.end,mn=n.endTrigger||h,be=ss(Dt)?Dt.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),un=P.pinnedContainer=n.pinnedContainer&&$n(n.pinnedContainer,P),w=h&&Math.max(0,he.indexOf(P))||0,H=w,K,j,W,pt,vt,At,It,qt,jt,Ot,Qt,Ft,Rt;for(O&&ss(Dt)&&(Ft=kt.getProperty(G,y.p),Rt=kt.getProperty(Ct,y.p));H-- >0;)At=he[H],At.end||At.refresh(0,1)||(En=P),It=At.pin,It&&(It===h||It===f||It===un)&&!At.isReverted&&(Ot||(Ot=[]),Ot.unshift(At),At.revert(!0,!0)),At!==he[H]&&(w--,H--);for(An(be)&&(be=be(P)),be=Ld(be,"start",P),gt=zd(be,h,Ae,y,rt(),Zt,G,P,ee,et,N,Me,E,P._startClamp&&"_startClamp")||(f?-.001:0),An(le)&&(le=le(P)),ni(le)&&!le.indexOf("+=")&&(~le.indexOf(" ")?le=(ni(be)?be.split(" ")[0]:"")+le:(xe=Jl(le.substr(2),Ae),le=ni(be)?be:(E?kt.utils.mapRange(0,E.duration(),E.scrollTrigger.start,E.scrollTrigger.end,gt):gt)+xe,mn=h)),le=Ld(le,"end",P),B=Math.max(gt,zd(le||(mn?"100% 0":Me),mn,Ae,y,rt()+xe,Bt,Ct,P,ee,et,N,Me,E,P._endClamp&&"_endClamp"))||-.001,xe=0,H=w;H--;)At=he[H],It=At.pin,It&&At.start-At._pinPush<=gt&&!E&&At.end>0&&(K=At.end-(P._startClamp?Math.max(0,At.start):At.start),(It===h&&At.start-At._pinPush<gt||It===un)&&isNaN(be)&&(xe+=K*(1-At.progress)),It===f&&(Ee+=K));if(gt+=xe,B+=xe,P._startClamp&&(P._startClamp+=xe),P._endClamp&&!Vn&&(P._endClamp=B||-.001,B=Math.min(B,Zi(D,y))),C=B-gt||(gt-=.01)&&.001,De&&(ht=kt.utils.clamp(0,1,kt.utils.normalize(gt,B,_t))),P._pinPush=Ee,Zt&&xe&&(K={},K[y.a]="+="+xe,un&&(K[y.p]="-="+rt()),kt.set([Zt,Bt],K)),f&&!(dh&&P.end>=Zi(D,y)))K=Si(f),pt=y===on,W=rt(),Et=parseFloat(Mt(y.a))+Ee,!Me&&B>1&&(Qt=(U?Le.scrollingElement||si:D).style,Qt={style:Qt,value:Qt["overflow"+y.a.toUpperCase()]},U&&Si(Te)["overflow"+y.a.toUpperCase()]!=="scroll"&&(Qt.style["overflow"+y.a.toUpperCase()]="scroll")),au(f,Y,K),lt=hl(f),j=dr(f,!0),qt=N&&$r(D,pt?Xn:on)(),g?(St=[g+y.os2,C+Ee+sn],St.t=Y,H=g===tn?Mc(f,y)+C+Ee:0,H&&(St.push(y.d,H+sn),Y.style.flexBasis!=="auto"&&(Y.style.flexBasis=H+sn)),_o(St),un&&he.forEach(function(ce){ce.pin===un&&ce.vars.pinSpacing!==!1&&(ce._subPinOffset=!0)}),N&&rt(_t)):(H=Mc(f,y),H&&Y.style.flexBasis!=="auto"&&(Y.style.flexBasis=H+sn)),N&&(vt={top:j.top+(pt?W-gt:qt)+sn,left:j.left+(pt?qt:W-gt)+sn,boxSizing:"border-box",position:"fixed"},vt[ys]=vt["max"+wo]=Math.ceil(j.width)+sn,vt[Ss]=vt["max"+Of]=Math.ceil(j.height)+sn,vt[yi]=vt[yi+wa]=vt[yi+Ta]=vt[yi+Aa]=vt[yi+ba]="0",vt[tn]=K[tn],vt[tn+wa]=K[tn+wa],vt[tn+Ta]=K[tn+Ta],vt[tn+Aa]=K[tn+Aa],vt[tn+ba]=K[tn+ba],J=Ov(b,vt,R),Vn&&rt(0)),r?(jt=r._initted,nu(1),r.render(r.duration(),!0,!0),Kt=Mt(y.a)-Et+C+Ee,Gt=Math.abs(C-Kt)>1,N&&Gt&&J.splice(J.length-2,2),r.render(0,!0,!0),jt||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),nu(0)):Kt=C,Qt&&(Qt.value?Qt.style["overflow"+y.a.toUpperCase()]=Qt.value:Qt.style.removeProperty("overflow-"+y.a));else if(h&&rt()&&!E)for(j=h.parentNode;j&&j!==Te;)j._pinOffset&&(gt-=j._pinOffset,B-=j._pinOffset),j=j.parentNode;Ot&&Ot.forEach(function(ce){return ce.revert(!1,!0)}),P.start=gt,P.end=B,ft=mt=Vn?_t:rt(),!E&&!Vn&&(ft<_t&&rt(_t),P.scroll.rec=0),P.revert(!1,!0),Q=Tn(),at&&(k=-1,at.restart(!0)),En=0,r&&L&&(r._initted||wt)&&r.progress()!==wt&&r.progress(wt||0,!0).render(r.time(),!0,!0),(De||ht!==P.progress||E||_||r&&!r._initted)&&(r&&!L&&(r._initted||ht||r.vars.immediateRender!==!1)&&r.totalProgress(E&&gt<-.001&&!ht?kt.utils.normalize(gt,B,0):ht,!0),P.progress=De||(ft-gt)/C===ht?0:ht),f&&g&&(Y._pinOffset=Math.round(P.progress*Kt)),I&&I.invalidate(),isNaN(Ft)||(Ft-=kt.getProperty(G,y.p),Rt-=kt.getProperty(Ct,y.p),fl(G,y,Ft),fl(Zt,y,Ft-(Ht||0)),fl(Ct,y,Rt),fl(Bt,y,Rt-(Ht||0))),De&&!Vn&&P.update(),u&&!Vn&&!Nt&&(Nt=!0,u(P),Nt=!1)}},P.getVelocity=function(){return(rt()-mt)/(Tn()-oa)*1e3||0},P.endAnimation=function(){Xo(P.callbackAnimation),r&&(I?I.progress(1):r.paused()?L||Xo(r,P.direction<0,1):Xo(r,r.reversed()))},P.labelToScroll=function(ut){return r&&r.labels&&(gt||P.refresh()||gt)+r.labels[ut]/r.duration()*C||0},P.getTrailing=function(ut){var Pt=he.indexOf(P),Dt=P.direction>0?he.slice(0,Pt).reverse():he.slice(Pt+1);return(ni(ut)?Dt.filter(function(Ht){return Ht.vars.preventOverlaps===ut}):Dt).filter(function(Ht){return P.direction>0?Ht.end<=gt:Ht.start>=B})},P.update=function(ut,Pt,Dt){if(!(E&&!Dt&&!ut)){var Ht=Vn===!0?_t:P.scroll(),Ae=ut?0:(Ht-gt)/C,ee=Ae<0?0:Ae>1?1:Ae||0,Me=P.progress,De,xe,Ee,le,mn,be,un,w;if(Pt&&(mt=ft,ft=E?rt():Ht,v&&(me=$t,$t=r&&!L?r.totalProgress():ee)),m&&f&&!En&&!sl&&Ci&&(!ee&&gt<Ht+(Ht-mt)/(Tn()-oa)*m?ee=1e-4:ee===1&&B>Ht+(Ht-mt)/(Tn()-oa)*m&&(ee=.9999)),ee!==Me&&P.enabled){if(De=P.isActive=!!ee&&ee<1,xe=!!Me&&Me<1,be=De!==xe,mn=be||!!ee!=!!Me,P.direction=ee>Me?1:-1,P.progress=ee,mn&&!En&&(Ee=ee&&!Me?0:ee===1?1:Me===1?2:3,L&&(le=!be&&X[Ee+1]!=="none"&&X[Ee+1]||X[Ee],w=r&&(le==="complete"||le==="reset"||le in r))),x&&(be||w)&&(w||d||!r)&&(An(x)?x(P):P.getTrailing(x).forEach(function(W){return W.endAnimation()})),L||(I&&!En&&!sl?(I._dp._time-I._start!==I._time&&I.render(I._dp._time-I._start),I.resetTo?I.resetTo("totalProgress",ee,r._tTime/r._tDur):(I.vars.totalProgress=ee,I.invalidate().restart())):r&&r.totalProgress(ee,!!(En&&(Q||ut)))),f){if(ut&&g&&(Y.style[g+y.os2]=dt),!N)yt(la(Et+Kt*ee));else if(mn){if(un=!ut&&ee>Me&&B+1>Ht&&Ht+1>=Zi(D,y),R)if(!ut&&(De||un)){var H=dr(f,!0),K=Ht-gt;Hd(f,Te,H.top+(y===on?K:0)+sn,H.left+(y===on?0:K)+sn)}else Hd(f,Y);_o(De||un?J:lt),Gt&&ee<1&&De||yt(Et+(ee===1&&!un?Kt:0))}}v&&!V.tween&&!En&&!sl&&at.restart(!0),a&&(be||S&&ee&&(ee<1||!iu))&&Ga(a.targets).forEach(function(W){return W.classList[De||S?"add":"remove"](a.className)}),o&&!L&&!ut&&o(P),mn&&!En?(L&&(w&&(le==="complete"?r.pause().totalProgress(1):le==="reset"?r.restart(!0).pause():le==="restart"?r.restart(!0):r[le]()),o&&o(P)),(be||!iu)&&(c&&be&&su(P,c),z[Ee]&&su(P,z[Ee]),S&&(ee===1?P.kill(!1,1):z[Ee]=0),be||(Ee=ee===1?1:3,z[Ee]&&su(P,z[Ee]))),A&&!De&&Math.abs(P.getVelocity())>(ca(A)?A:2500)&&(Xo(P.callbackAnimation),I?I.progress(1):Xo(r,le==="reverse"?1:!ee,1))):L&&o&&!En&&o(P)}if(Ut){var j=E?Ht/E.duration()*(E._caScrollDist||0):Ht;Vt(j+(G._isFlipped?1:0)),Ut(j)}Yt&&Yt(-Ht/E.duration()*(E._caScrollDist||0))}},P.enable=function(ut,Pt){P.enabled||(P.enabled=!0,dn(D,"resize",ua),U||dn(D,"scroll",Bs),$&&dn(i,"refreshInit",$),ut!==!1&&(P.progress=ht=0,ft=mt=k=rt()),Pt!==!1&&P.refresh())},P.getTween=function(ut){return ut&&V?V.tween:I},P.setPositions=function(ut,Pt,Dt,Ht){if(E){var Ae=E.scrollTrigger,ee=E.duration(),Me=Ae.end-Ae.start;ut=Ae.start+Me*ut/ee,Pt=Ae.start+Me*Pt/ee}P.refresh(!1,!1,{start:Dd(ut,Dt&&!!P._startClamp),end:Dd(Pt,Dt&&!!P._endClamp)},Ht),P.update()},P.adjustPinSpacing=function(ut){if(St&&ut){var Pt=St.indexOf(y.d)+1;St[Pt]=parseFloat(St[Pt])+ut+sn,St[1]=parseFloat(St[1])+ut+sn,_o(St)}},P.disable=function(ut,Pt){if(P.enabled&&(ut!==!1&&P.revert(!0,!0),P.enabled=P.isActive=!1,Pt||I&&I.pause(),_t=0,nt&&(nt.uncache=1),$&&fn(i,"refreshInit",$),at&&(at.pause(),V.tween&&V.tween.kill()&&(V.tween=0)),!U)){for(var Dt=he.length;Dt--;)if(he[Dt].scroller===D&&he[Dt]!==P)return;fn(D,"resize",ua),U||fn(D,"scroll",Bs)}},P.kill=function(ut,Pt){P.disable(ut,Pt),I&&!Pt&&I.kill(),l&&delete ph[l];var Dt=he.indexOf(P);Dt>=0&&he.splice(Dt,1),Dt===Hn&&Ql>0&&Hn--,Dt=0,he.forEach(function(Ht){return Ht.scroller===P.scroller&&(Dt=1)}),Dt||Vn||(P.scroll.rec=0),r&&(r.scrollTrigger=null,ut&&r.revert({kill:!1}),Pt||r.kill()),Zt&&[Zt,Bt,G,Ct].forEach(function(Ht){return Ht.parentNode&&Ht.parentNode.removeChild(Ht)}),Ca===P&&(Ca=0),f&&(nt&&(nt.uncache=1),Dt=0,he.forEach(function(Ht){return Ht.pin===f&&Dt++}),Dt||(nt.spacer=0)),n.onKill&&n.onKill(P)},he.push(P),P.enable(!1,!1),ge&&ge(P),r&&r.add&&!C){var xt=P.update;P.update=function(){P.update=xt,de.cache++,gt||B||P.refresh()},kt.delayedCall(.01,P.update),C=.01,gt=B=0}else P.refresh();f&&Iv()},i.register=function(n){return no||(kt=n||Dg(),Lg()&&window.document&&i.enable(),no=aa),no},i.defaults=function(n){if(n)for(var r in n)cl[r]=n[r];return cl},i.disable=function(n,r){aa=0,he.forEach(function(o){return o[r?"kill":"disable"](n)}),fn(fe,"wheel",Bs),fn(Le,"scroll",Bs),clearInterval(rl),fn(Le,"touchcancel",Wi),fn(Te,"touchstart",Wi),al(fn,Le,"pointerdown,touchstart,mousedown",Ud),al(fn,Le,"pointerup,touchend,mouseup",Id),yc.kill(),ol(fn);for(var s=0;s<de.length;s+=3)ll(fn,de[s],de[s+1]),ll(fn,de[s],de[s+2])},i.enable=function(){if(fe=window,Le=document,si=Le.documentElement,Te=Le.body,kt&&(Ga=kt.utils.toArray,Ea=kt.utils.clamp,fh=kt.core.context||Wi,nu=kt.core.suppressOverwrites||Wi,Uf=fe.history.scrollRestoration||"auto",mh=fe.pageYOffset||0,kt.core.globals("ScrollTrigger",i),Te)){aa=1,go=document.createElement("div"),go.style.height="100vh",go.style.position="absolute",Hg(),Av(),Ze.register(kt),i.isTouch=Ze.isTouch,Dr=Ze.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),hh=Ze.isTouch===1,dn(fe,"wheel",Bs),Df=[fe,Le,si,Te],kt.matchMedia?(i.matchMedia=function(c){var u=kt.matchMedia(),d;for(d in c)u.add(d,c[d]);return u},kt.addEventListener("matchMediaInit",function(){return kf()}),kt.addEventListener("matchMediaRevert",function(){return kg()}),kt.addEventListener("matchMedia",function(){fs(0,1),As("matchMedia")}),kt.matchMedia().add("(orientation: portrait)",function(){return ou(),ou})):console.warn("Requires GSAP 3.11.0 or later"),ou(),dn(Le,"scroll",Bs);var n=Te.hasAttribute("style"),r=Te.style,s=r.borderTopStyle,o=kt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=dr(Te),on.m=Math.round(a.top+on.sc())||0,Xn.m=Math.round(a.left+Xn.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(Te.setAttribute("style",""),Te.removeAttribute("style")),rl=setInterval(Od,250),kt.delayedCall(.5,function(){return sl=0}),dn(Le,"touchcancel",Wi),dn(Te,"touchstart",Wi),al(dn,Le,"pointerdown,touchstart,mousedown",Ud),al(dn,Le,"pointerup,touchend,mouseup",Id),uh=kt.utils.checkPrefix("transform"),tc.push(uh),no=Tn(),yc=kt.delayedCall(.2,fs).pause(),io=[Le,"visibilitychange",function(){var c=fe.innerWidth,u=fe.innerHeight;Le.hidden?(Rd=c,Pd=u):(Rd!==c||Pd!==u)&&ua()},Le,"DOMContentLoaded",fs,fe,"load",fs,fe,"resize",ua],ol(dn),he.forEach(function(c){return c.enable(0,1)}),l=0;l<de.length;l+=3)ll(fn,de[l],de[l+1]),ll(fn,de[l],de[l+2])}},i.config=function(n){"limitCallbacks"in n&&(iu=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(rl)||(rl=r)&&setInterval(Od,r),"ignoreMobileResize"in n&&(hh=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ol(fn)||ol(dn,n.autoRefreshEvents||"none"),Cg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=$n(n),o=de.indexOf(s),a=bs(s);~o&&de.splice(o,a?6:2),r&&(a?Ji.unshift(fe,r,Te,r,si,r):Ji.unshift(s,r))},i.clearMatchMedia=function(n){he.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var o=(ni(n)?$n(n):n).getBoundingClientRect(),a=o[s?ys:Ss]*r||0;return s?o.right-a>0&&o.left+a<fe.innerWidth:o.bottom-a>0&&o.top+a<fe.innerHeight},i.positionInViewport=function(n,r,s){ni(n)&&(n=$n(n));var o=n.getBoundingClientRect(),a=o[s?ys:Ss],l=r==null?a/2:r in Ec?Ec[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/fe.innerWidth:(o.top+l)/fe.innerHeight},i.killAll=function(n){if(he.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=ws.killAll||[];ws={},r.forEach(function(s){return s()})}},i})();ne.version="3.13.0";ne.saveStyles=function(i){return i?Ga(i).forEach(function(t){if(t&&t.style){var e=ei.indexOf(t);e>=0&&ei.splice(e,5),ei.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),kt.core.getCache(t),fh())}}):ei};ne.revert=function(i,t){return kf(!i,t)};ne.create=function(i,t){return new ne(i,t)};ne.refresh=function(i){return i?ua(!0):(no||ne.register())&&fs(!0)};ne.update=function(i){return++de.cache&&_r(i===!0?2:0)};ne.clearScrollMemory=zg;ne.maxScroll=function(i,t){return Zi(i,t?Xn:on)};ne.getScrollFunc=function(i,t){return $r($n(i),t?Xn:on)};ne.getById=function(i){return ph[i]};ne.getAll=function(){return he.filter(function(i){return i.vars.id!=="ScrollSmoother"})};ne.isScrolling=function(){return!!Ci};ne.snapDirectional=Bf;ne.addEventListener=function(i,t){var e=ws[i]||(ws[i]=[]);~e.indexOf(t)||e.push(t)};ne.removeEventListener=function(i,t){var e=ws[i],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ne.batch=function(i,t){var e=[],n={},r=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var d=[],h=[],f=kt.delayedCall(r,function(){u(d,h),d=[],h=[]}).pause();return function(g){d.length||f.restart(!0),d.push(g.trigger),h.push(g),s<=d.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&An(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return An(s)&&(s=s(),dn(ne,"refresh",function(){return s=t.batchMax()})),Ga(i).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(ne.create(c))}),e};var Gd=function(t,e,n,r){return e>r?t(r):e<0&&t(0),n>r?(r-e)/(n-e):n<0?e/(e-n):1},lu=function i(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Ze.isTouch?" pinch-zoom":""):"none",t===si&&i(Te,e)},dl={auto:1,scroll:1},kv=function(t){var e=t.event,n=t.target,r=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||kt.core.getCache(s),a=Tn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Te&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(dl[(l=Si(s)).overflowY]||dl[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!bs(s)&&(dl[(l=Si(s)).overflowY]||dl[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Gg=function(t,e,n,r){return Ze.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:r=r&&kv,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&dn(Le,Ze.eventTypes[0],Xd,!1,!0)},onDisable:function(){return fn(Le,Ze.eventTypes[0],Xd,!0)}})},zv=/(input|label|select|textarea)/i,Wd,Xd=function(t){var e=zv.test(t.target.tagName);(e||Wd)&&(t._gsapAllow=!0,Wd=e)},Hv=function(t){ss(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,r=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=$n(t.target)||si,u=kt.core.globals().ScrollSmoother,d=u&&u.get(),h=Dr&&(t.content&&$n(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),f=$r(c,on),g=$r(c,Xn),_=1,m=(Ze.isTouch&&fe.visualViewport?fe.visualViewport.scale*fe.visualViewport.width:fe.outerWidth)/fe.innerWidth,p=0,M=An(r)?function(){return r(a)}:function(){return r||2.8},S,v,R=Gg(c,t.type,!0,s),T=function(){return v=!1},E=Wi,A=Wi,x=function(){l=Zi(c,on),A=Ea(Dr?1:0,l),n&&(E=Ea(0,Zi(c,Xn))),S=Ms},y=function(){h._gsap.y=la(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},L=function(){if(v){requestAnimationFrame(T);var O=la(a.deltaY/2),et=A(f.v-O);if(h&&et!==f.v+f.offset){f.offset=et-f.v;var P=la((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",h._gsap.y=P+"px",f.cacheID=de.cache,_r()}return!0}f.offset&&y(),v=!0},D,F,U,N,z=function(){x(),D.isActive()&&D.vars.scrollY>l&&(f()>l?D.progress(1)&&f(l):D.resetTo("scrollY",l))};return h&&kt.set(h,{y:"+=0"}),t.ignoreCheck=function(X){return Dr&&X.type==="touchmove"&&L()||_>1.05&&X.type!=="touchstart"||a.isGesturing||X.touches&&X.touches.length>1},t.onPress=function(){v=!1;var X=_;_=la((fe.visualViewport&&fe.visualViewport.scale||1)/m),D.pause(),X!==_&&lu(c,_>1.01?!0:n?!1:"x"),F=g(),U=f(),x(),S=Ms},t.onRelease=t.onGestureStart=function(X,O){if(f.offset&&y(),!O)N.restart(!0);else{de.cache++;var et=M(),P,$;n&&(P=g(),$=P+et*.05*-X.velocityX/.227,et*=Gd(g,P,$,Zi(c,Xn)),D.vars.scrollX=E($)),P=f(),$=P+et*.05*-X.velocityY/.227,et*=Gd(f,P,$,Zi(c,on)),D.vars.scrollY=A($),D.invalidate().duration(et).play(.01),(Dr&&D.vars.scrollY>=l||P>=l-1)&&kt.to({},{onUpdate:z,duration:et})}o&&o(X)},t.onWheel=function(){D._ts&&D.pause(),Tn()-p>1e3&&(S=0,p=Tn())},t.onChange=function(X,O,et,P,$){if(Ms!==S&&x(),O&&n&&g(E(P[2]===O?F+(X.startX-X.x):g()+O-P[1])),et){f.offset&&y();var st=$[2]===et,Tt=st?U+X.startY-X.y:f()+et-$[1],k=A(Tt);st&&Tt!==k&&(U+=k-Tt),f(k)}(et||O)&&_r()},t.onEnable=function(){lu(c,n?!1:"x"),ne.addEventListener("refresh",z),dn(fe,"resize",z),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=g.smooth=!1),R.enable()},t.onDisable=function(){lu(c,!0),fn(fe,"resize",z),ne.removeEventListener("refresh",z),R.kill()},t.lockAxis=t.lockAxis!==!1,a=new Ze(t),a.iOS=Dr,Dr&&!f()&&f(1),Dr&&kt.ticker.add(Wi),N=a._dc,D=kt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Vg(f,f(),function(){return D.pause()})},onUpdate:_r,onComplete:N.vars.onComplete}),a};ne.sort=function(i){if(An(i))return he.sort(i);var t=fe.pageYOffset||0;return ne.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+fe.innerHeight}),he.sort(i||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ne.observe=function(i){return new Ze(i)};ne.normalizeScroll=function(i){if(typeof i>"u")return zn;if(i===!0&&zn)return zn.enable();if(i===!1){zn&&zn.kill(),zn=i;return}var t=i instanceof Ze?i:Hv(i);return zn&&zn.target===t.target&&zn.kill(),bs(t.target)&&(zn=t),t};ne.core={_getVelocityProp:ch,_inputObserver:Gg,_scrollers:de,_proxies:Ji,bridge:{ss:function(){Ci||As("scrollStart"),Ci=Tn()},ref:function(){return En}}};Dg()&&kt.registerPlugin(ne);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zf="170",Vv=0,$d=1,Gv=2,Wg=1,Wv=2,cr=3,Yr=0,Jn=1,Yi=2,Vr=0,Es=1,_h=2,Yd=3,qd=4,Xv=5,ls=100,$v=101,Yv=102,qv=103,Zv=104,Kv=200,Jv=201,jv=202,Qv=203,vh=204,xh=205,tx=206,ex=207,nx=208,ix=209,rx=210,sx=211,ox=212,ax=213,lx=214,yh=0,Sh=1,Mh=2,Ao=3,Eh=4,Th=5,bh=6,wh=7,Xg=0,cx=1,ux=2,Gr=0,hx=1,fx=2,dx=3,px=4,mx=5,gx=6,_x=7,$g=300,Co=301,Ro=302,Ah=303,Ch=304,Oc=306,Rh=1e3,ds=1001,Ph=1002,fi=1003,vx=1004,pl=1005,Bi=1006,cu=1007,ps=1008,Mr=1009,Yg=1010,qg=1011,Xa=1012,Hf=1013,Cs=1014,Ki=1015,Ja=1016,Vf=1017,Gf=1018,Po=1020,Zg=35902,Kg=1021,Jg=1022,ki=1023,jg=1024,Qg=1025,vo=1026,Lo=1027,Wf=1028,Xf=1029,t_=1030,$f=1031,Yf=1033,nc=33776,ic=33777,rc=33778,sc=33779,Lh=35840,Dh=35841,Uh=35842,Ih=35843,Nh=36196,Fh=37492,Oh=37496,Bh=37808,kh=37809,zh=37810,Hh=37811,Vh=37812,Gh=37813,Wh=37814,Xh=37815,$h=37816,Yh=37817,qh=37818,Zh=37819,Kh=37820,Jh=37821,oc=36492,jh=36494,Qh=36495,e_=36283,tf=36284,ef=36285,nf=36286,xx=3200,yx=3201,Sx=0,Mx=1,Ur="",ri="srgb",Io="srgb-linear",Bc="linear",we="srgb",ks=7680,Zd=519,Ex=512,Tx=513,bx=514,n_=515,wx=516,Ax=517,Cx=518,Rx=519,Kd=35044,ml=35048,Jd="300 es",mr=2e3,Tc=2001;class No{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jd=1234567;const Ra=Math.PI/180,$a=180/Math.PI;function Us(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function _n(i,t,e){return Math.max(t,Math.min(e,i))}function qf(i,t){return(i%t+t)%t}function Px(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Lx(i,t,e){return i!==t?(e-i)/(t-i):0}function Pa(i,t,e){return(1-e)*i+e*t}function Dx(i,t,e,n){return Pa(i,t,1-Math.exp(-e*n))}function Ux(i,t=1){return t-Math.abs(qf(i,t*2)-t)}function Ix(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Fx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ox(i,t){return i+Math.random()*(t-i)}function Bx(i){return i*(.5-Math.random())}function kx(i){i!==void 0&&(jd=i);let t=jd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zx(i){return i*Ra}function Hx(i){return i*$a}function Vx(i){return(i&i-1)===0&&i!==0}function Gx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xx(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),d=s((t-n)/2),h=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*u,l*d,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ro(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function On(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const $x={DEG2RAD:Ra,RAD2DEG:$a,generateUUID:Us,clamp:_n,euclideanModulo:qf,mapLinear:Px,inverseLerp:Lx,lerp:Pa,damp:Dx,pingpong:Ux,smoothstep:Ix,smootherstep:Nx,randInt:Fx,randFloat:Ox,randFloatSpread:Bx,seededRandom:kx,degToRad:zx,radToDeg:Hx,isPowerOfTwo:Vx,ceilPowerOfTwo:Gx,floorPowerOfTwo:Wx,setQuaternionFromProperEuler:Xx,normalize:On,denormalize:ro};class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ae{constructor(t,e,n,r,s,o,a,l,c){ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],_=r[0],m=r[3],p=r[6],M=r[1],S=r[4],v=r[7],R=r[2],T=r[5],E=r[8];return s[0]=o*_+a*M+l*R,s[3]=o*m+a*S+l*T,s[6]=o*p+a*v+l*E,s[1]=c*_+u*M+d*R,s[4]=c*m+u*S+d*T,s[7]=c*p+u*v+d*E,s[2]=h*_+f*M+g*R,s[5]=h*m+f*S+g*T,s[8]=h*p+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,g=e*d+n*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(r*c-u*n)*_,t[2]=(a*n-r*o)*_,t[3]=h*_,t[4]=(u*e-r*l)*_,t[5]=(r*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uu.makeScale(t,e)),this}rotate(t){return this.premultiply(uu.makeRotation(-t)),this}translate(t,e){return this.premultiply(uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const uu=new ae;function i_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yx(){const i=bc("canvas");return i.style.display="block",i}const Qd={};function ha(i){i in Qd||(Qd[i]=!0,console.warn(i))}function qx(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Zx(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kx(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ye={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===we&&(i.r=vr(i.r),i.g=vr(i.g),i.b=vr(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===we&&(i.r=xo(i.r),i.g=xo(i.g),i.b=xo(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ur?Bc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const tp=[.64,.33,.3,.6,.15,.06],ep=[.2126,.7152,.0722],np=[.3127,.329],ip=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rp=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye.define({[Io]:{primaries:tp,whitePoint:np,transfer:Bc,toXYZ:ip,fromXYZ:rp,luminanceCoefficients:ep,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:tp,whitePoint:np,transfer:we,toXYZ:ip,fromXYZ:rp,luminanceCoefficients:ep,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}});let zs;class Jx{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zs===void 0&&(zs=bc("canvas")),zs.width=t.width,zs.height=t.height;const n=zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bc("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vr(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vr(e[n]/255)*255):e[n]=vr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jx=0;class r_{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(hu(r[o].image)):s.push(hu(r[o]))}else s=hu(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jx.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qx=0;class Ln extends No{constructor(t=Ln.DEFAULT_IMAGE,e=Ln.DEFAULT_MAPPING,n=ds,r=ds,s=Bi,o=ps,a=ki,l=Mr,c=Ln.DEFAULT_ANISOTROPY,u=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=Us(),this.name="",this.source=new r_(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$g)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rh:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case Ph:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rh:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case Ph:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=$g;Ln.DEFAULT_ANISOTROPY=1;class qe{constructor(t=0,e=0,n=0,r=1){qe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,v=(f+1)/2,R=(p+1)/2,T=(u+h)/4,E=(d+_)/4,A=(g+m)/4;return S>v&&S>R?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=T/n,s=E/n):v>R?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=T/r,s=A/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=E/s,r=A/s),this.set(n,r,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ty extends No{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ln(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new r_(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rs extends ty{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class s_ extends Ln{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ey extends Ln{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fo{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3];const h=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==h||c!==f||u!==g){let m=1-a;const p=l*h+c*f+u*g+d*_,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const R=Math.sqrt(S),T=Math.atan2(R,p*M);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}const v=a*M;if(l=l*m+h*v,c=c*m+f*v,u=u*m+g*v,d=d*m+_*v,m===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[o],h=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+u*d+l*f-c*h,t[e+1]=l*g+u*h+c*d-a*f,t[e+2]=c*g+u*f+a*h-l*d,t[e+3]=u*g-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),d=a(s/2),h=l(n/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_n(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,n=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sp.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),u=2*(a*e-s*r),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fu.copy(this).projectOnVector(t),this.sub(fu)}reflect(t){return this.sub(fu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fu=new Z,sp=new Fo;class Is{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(s,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gl.copy(n.boundingBox)),gl.applyMatrix4(t.matrixWorld),this.union(gl)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($o),_l.subVectors(this.max,$o),Hs.subVectors(t.a,$o),Vs.subVectors(t.b,$o),Gs.subVectors(t.c,$o),wr.subVectors(Vs,Hs),Ar.subVectors(Gs,Vs),Jr.subVectors(Hs,Gs);let e=[0,-wr.z,wr.y,0,-Ar.z,Ar.y,0,-Jr.z,Jr.y,wr.z,0,-wr.x,Ar.z,0,-Ar.x,Jr.z,0,-Jr.x,-wr.y,wr.x,0,-Ar.y,Ar.x,0,-Jr.y,Jr.x,0];return!du(e,Hs,Vs,Gs,_l)||(e=[1,0,0,0,1,0,0,0,1],!du(e,Hs,Vs,Gs,_l))?!1:(vl.crossVectors(wr,Ar),e=[vl.x,vl.y,vl.z],du(e,Hs,Vs,Gs,_l))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ir),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ir=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ui=new Z,gl=new Is,Hs=new Z,Vs=new Z,Gs=new Z,wr=new Z,Ar=new Z,Jr=new Z,$o=new Z,_l=new Z,vl=new Z,jr=new Z;function du(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){jr.fromArray(i,s);const a=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),l=t.dot(jr),c=e.dot(jr),u=n.dot(jr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const ny=new Is,Yo=new Z,pu=new Z;class Ns{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ny.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yo.subVectors(t,this.center);const e=Yo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Yo,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yo.copy(t.center).add(pu)),this.expandByPoint(Yo.copy(t.center).sub(pu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const rr=new Z,mu=new Z,xl=new Z,Cr=new Z,gu=new Z,yl=new Z,_u=new Z;class Zf{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=rr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rr.copy(this.origin).addScaledVector(this.direction,e),rr.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){mu.copy(t).add(e).multiplyScalar(.5),xl.copy(e).sub(t).normalize(),Cr.copy(this.origin).sub(mu);const s=t.distanceTo(e)*.5,o=-this.direction.dot(xl),a=Cr.dot(this.direction),l=-Cr.dot(xl),c=Cr.lengthSq(),u=Math.abs(1-o*o);let d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=s*u,d>=0)if(h>=-g)if(h<=g){const _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(mu).addScaledVector(xl,h),f}intersectSphere(t,e){rr.subVectors(t.center,this.origin);const n=rr.dot(this.direction),r=rr.dot(rr)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,r=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,r=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,rr)!==null}intersectTriangle(t,e,n,r,s){gu.subVectors(e,t),yl.subVectors(n,t),_u.crossVectors(gu,yl);let o=this.direction.dot(_u),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cr.subVectors(this.origin,t);const l=a*this.direction.dot(yl.crossVectors(Cr,yl));if(l<0)return null;const c=a*this.direction.dot(gu.cross(Cr));if(c<0||l+c>o)return null;const u=-a*Cr.dot(_u);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pe{constructor(t,e,n,r,s,o,a,l,c,u,d,h,f,g,_,m){Pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,u,d,h,f,g,_,m)}set(t,e,n,r,s,o,a,l,c,u,d,h,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Ws.setFromMatrixColumn(t,0).length(),s=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const h=o*u,f=o*d,g=a*u,_=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=h-_*c,e[9]=-a*l,e[2]=_-h*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*u,f=l*d,g=c*u,_=c*d;e[0]=h+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=_+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*u,f=l*d,g=c*u,_=c*d;e[0]=h-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=_-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*u,f=o*d,g=a*u,_=a*d;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+_,e[1]=l*d,e[5]=_*c+h,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-h*d,e[8]=g*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+g,e[10]=h-_*d}else if(t.order==="XZY"){const h=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+_,e[5]=o*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iy,t,ry)}lookAt(t,e,n){const r=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Rr.crossVectors(n,Qn),Rr.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Rr.crossVectors(n,Qn)),Rr.normalize(),Sl.crossVectors(Qn,Rr),r[0]=Rr.x,r[4]=Sl.x,r[8]=Qn.x,r[1]=Rr.y,r[5]=Sl.y,r[9]=Qn.y,r[2]=Rr.z,r[6]=Sl.z,r[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],S=n[7],v=n[11],R=n[15],T=r[0],E=r[4],A=r[8],x=r[12],y=r[1],L=r[5],D=r[9],F=r[13],U=r[2],N=r[6],z=r[10],X=r[14],O=r[3],et=r[7],P=r[11],$=r[15];return s[0]=o*T+a*y+l*U+c*O,s[4]=o*E+a*L+l*N+c*et,s[8]=o*A+a*D+l*z+c*P,s[12]=o*x+a*F+l*X+c*$,s[1]=u*T+d*y+h*U+f*O,s[5]=u*E+d*L+h*N+f*et,s[9]=u*A+d*D+h*z+f*P,s[13]=u*x+d*F+h*X+f*$,s[2]=g*T+_*y+m*U+p*O,s[6]=g*E+_*L+m*N+p*et,s[10]=g*A+_*D+m*z+p*P,s[14]=g*x+_*F+m*X+p*$,s[3]=M*T+S*y+v*U+R*O,s[7]=M*E+S*L+v*N+R*et,s[11]=M*A+S*D+v*z+R*P,s[15]=M*x+S*F+v*X+R*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*d-r*c*d-s*a*h+n*c*h+r*a*f-n*l*f)+_*(+e*l*f-e*c*h+s*o*h-r*o*f+r*c*u-s*l*u)+m*(+e*c*d-e*a*f-s*o*d+n*o*f+s*a*u-n*c*u)+p*(-r*a*u-e*l*d+e*a*h+r*o*d-n*o*h+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=d*m*c-_*h*c+_*l*f-a*m*f-d*l*p+a*h*p,S=g*h*c-u*m*c-g*l*f+o*m*f+u*l*p-o*h*p,v=u*_*c-g*d*c+g*a*f-o*_*f-u*a*p+o*d*p,R=g*d*l-u*_*l-g*a*h+o*_*h+u*a*m-o*d*m,T=e*M+n*S+r*v+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=M*E,t[1]=(_*h*s-d*m*s-_*r*f+n*m*f+d*r*p-n*h*p)*E,t[2]=(a*m*s-_*l*s+_*r*c-n*m*c-a*r*p+n*l*p)*E,t[3]=(d*l*s-a*h*s-d*r*c+n*h*c+a*r*f-n*l*f)*E,t[4]=S*E,t[5]=(u*m*s-g*h*s+g*r*f-e*m*f-u*r*p+e*h*p)*E,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*p-e*l*p)*E,t[7]=(o*h*s-u*l*s+u*r*c-e*h*c-o*r*f+e*l*f)*E,t[8]=v*E,t[9]=(g*d*s-u*_*s-g*n*f+e*_*f+u*n*p-e*d*p)*E,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*p+e*a*p)*E,t[11]=(u*a*s-o*d*s-u*n*c+e*d*c+o*n*f-e*a*f)*E,t[12]=R*E,t[13]=(u*_*r-g*d*r+g*n*h-e*_*h-u*n*m+e*d*m)*E,t[14]=(g*a*r-o*_*r-g*n*l+e*_*l+o*n*m-e*a*m)*E,t[15]=(o*d*r-u*a*r+u*n*l-e*d*l-o*n*h+e*a*h)*E,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,g=s*d,_=o*u,m=o*d,p=a*d,M=l*c,S=l*u,v=l*d,R=n.x,T=n.y,E=n.z;return r[0]=(1-(_+p))*R,r[1]=(f+v)*R,r[2]=(g-S)*R,r[3]=0,r[4]=(f-v)*T,r[5]=(1-(h+p))*T,r[6]=(m+M)*T,r[7]=0,r[8]=(g+S)*E,r[9]=(m-M)*E,r[10]=(1-(h+_))*E,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Ws.set(r[0],r[1],r[2]).length();const o=Ws.set(r[4],r[5],r[6]).length(),a=Ws.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ii.copy(this);const c=1/s,u=1/o,d=1/a;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=d,Ii.elements[9]*=d,Ii.elements[10]*=d,e.setFromRotationMatrix(Ii),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=mr){const l=this.elements,c=2*s/(e-t),u=2*s/(n-r),d=(e+t)/(e-t),h=(n+r)/(n-r);let f,g;if(a===mr)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Tc)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=mr){const l=this.elements,c=1/(e-t),u=1/(n-r),d=1/(o-s),h=(e+t)*c,f=(n+r)*u;let g,_;if(a===mr)g=(o+s)*d,_=-2*d;else if(a===Tc)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ws=new Z,Ii=new Pe,iy=new Z(0,0,0),ry=new Z(1,1,1),Rr=new Z,Sl=new Z,Qn=new Z,op=new Pe,ap=new Fo;class Qi{constructor(t=0,e=0,n=0,r=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(_n(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_n(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_n(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return op.makeRotationFromQuaternion(t),this.setFromRotationMatrix(op,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ap.setFromEuler(this),this.setFromQuaternion(ap,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class o_{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let sy=0;const lp=new Z,Xs=new Fo,sr=new Pe,Ml=new Z,qo=new Z,oy=new Z,ay=new Fo,cp=new Z(1,0,0),up=new Z(0,1,0),hp=new Z(0,0,1),fp={type:"added"},ly={type:"removed"},$s={type:"childadded",child:null},vu={type:"childremoved",child:null};class Dn extends No{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dn.DEFAULT_UP.clone();const t=new Z,e=new Qi,n=new Fo,r=new Z(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new ae}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=Dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new o_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(cp,t)}rotateY(t){return this.rotateOnAxis(up,t)}rotateZ(t){return this.rotateOnAxis(hp,t)}translateOnAxis(t,e){return lp.copy(t).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cp,t)}translateY(t){return this.translateOnAxis(up,t)}translateZ(t){return this.translateOnAxis(hp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ml.copy(t):Ml.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(qo,Ml,this.up):sr.lookAt(Ml,qo,this.up),this.quaternion.setFromRotationMatrix(sr),r&&(sr.extractRotation(r.matrixWorld),Xs.setFromRotationMatrix(sr),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fp),$s.child=t,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ly),vu.child=t,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sr.multiply(t.parent.matrixWorld)),t.applyMatrix4(sr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fp),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,oy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,ay,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Dn.DEFAULT_UP=new Z(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new Z,or=new Z,xu=new Z,ar=new Z,Ys=new Z,qs=new Z,dp=new Z,yu=new Z,Su=new Z,Mu=new Z,Eu=new qe,Tu=new qe,bu=new qe;class Oi{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Ni.subVectors(t,e),r.cross(Ni);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Ni.subVectors(r,e),or.subVectors(n,e),xu.subVectors(t,e);const o=Ni.dot(Ni),a=Ni.dot(or),l=Ni.dot(xu),c=or.dot(or),u=or.dot(xu),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,ar)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ar.x),l.addScaledVector(o,ar.y),l.addScaledVector(a,ar.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return Eu.setScalar(0),Tu.setScalar(0),bu.setScalar(0),Eu.fromBufferAttribute(t,e),Tu.fromBufferAttribute(t,n),bu.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Eu,s.x),o.addScaledVector(Tu,s.y),o.addScaledVector(bu,s.z),o}static isFrontFacing(t,e,n,r){return Ni.subVectors(n,e),or.subVectors(t,e),Ni.cross(or).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),or.subVectors(this.a,this.b),Ni.cross(or).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Oi.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Ys.subVectors(r,n),qs.subVectors(s,n),yu.subVectors(t,n);const l=Ys.dot(yu),c=qs.dot(yu);if(l<=0&&c<=0)return e.copy(n);Su.subVectors(t,r);const u=Ys.dot(Su),d=qs.dot(Su);if(u>=0&&d<=u)return e.copy(r);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ys,o);Mu.subVectors(t,s);const f=Ys.dot(Mu),g=qs.dot(Mu);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(qs,a);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return dp.subVectors(s,r),a=(d-u)/(d-u+(f-g)),e.copy(r).addScaledVector(dp,a);const p=1/(m+_+h);return o=_*p,a=h*p,e.copy(n).addScaledVector(Ys,o).addScaledVector(qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const a_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},El={h:0,s:0,l:0};function wu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=ye.workingColorSpace){if(t=qf(t,1),e=_n(e,0,1),n=_n(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=wu(o,s,t+1/3),this.g=wu(o,s,t),this.b=wu(o,s,t-1/3)}return ye.toWorkingColorSpace(this,r),this}setStyle(t,e=ri){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ri){const n=a_[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}copyLinearToSRGB(t){return this.r=xo(t.r),this.g=xo(t.g),this.b=xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ri){return ye.fromWorkingColorSpace(Mn.copy(this),t),Math.round(_n(Mn.r*255,0,255))*65536+Math.round(_n(Mn.g*255,0,255))*256+Math.round(_n(Mn.b*255,0,255))}getHexString(t=ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(Mn.copy(this),e);const n=Mn.r,r=Mn.g,s=Mn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=ri){ye.fromWorkingColorSpace(Mn.copy(this),t);const e=Mn.r,n=Mn.g,r=Mn.b;return t!==ri?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Pr),this.setHSL(Pr.h+t,Pr.s+e,Pr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pr),t.getHSL(El);const n=Pa(Pr.h,El.h,e),r=Pa(Pr.s,El.s,e),s=Pa(Pr.l,El.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new Se;Se.NAMES=a_;let cy=0;class Oo extends No{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=Us(),this.name="",this.blending=Es,this.side=Yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=xh,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==Yr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vh&&(n.blendSrc=this.blendSrc),this.blendDst!==xh&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ao&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wc extends Oo{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Xg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Je=new Z,Tl=new Xt;class Cn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kd,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tl.fromBufferAttribute(this,e),Tl.applyMatrix3(t),this.setXY(e,Tl.x,Tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ro(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=On(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ro(e,this.array)),e}setX(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ro(e,this.array)),e}setY(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ro(e,this.array)),e}setZ(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ro(e,this.array)),e}setW(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=On(e,this.array),n=On(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=On(e,this.array),n=On(n,this.array),r=On(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=On(e,this.array),n=On(n,this.array),r=On(r,this.array),s=On(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kd&&(t.usage=this.usage),t}}class l_ extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class c_ extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class zi extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let uy=0;const vi=new Pe,Au=new Dn,Zs=new Z,ti=new Is,Zo=new Is,hn=new Z;class di extends No{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(i_(t)?c_:l_)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ae().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return Au.lookAt(t),Au.updateMatrix(),this.applyMatrix4(Au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zi(n,3))}else{for(let n=0,r=e.count;n<r;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];ti.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(ti.min,Zo.min),ti.expandByPoint(hn),hn.addVectors(ti.max,Zo.max),ti.expandByPoint(hn)):(ti.expandByPoint(Zo.min),ti.expandByPoint(Zo.max))}ti.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)hn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(hn));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)hn.fromBufferAttribute(a,c),l&&(Zs.fromBufferAttribute(t,c),hn.add(Zs)),r=Math.max(r,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Cn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new Z,l[A]=new Z;const c=new Z,u=new Z,d=new Z,h=new Xt,f=new Xt,g=new Xt,_=new Z,m=new Z;function p(A,x,y){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,x),d.fromBufferAttribute(n,y),h.fromBufferAttribute(s,A),f.fromBufferAttribute(s,x),g.fromBufferAttribute(s,y),u.sub(c),d.sub(c),f.sub(h),g.sub(h);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(L),a[A].add(_),a[x].add(_),a[y].add(_),l[A].add(m),l[x].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,x=M.length;A<x;++A){const y=M[A],L=y.start,D=y.count;for(let F=L,U=L+D;F<U;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const S=new Z,v=new Z,R=new Z,T=new Z;function E(A){R.fromBufferAttribute(r,A),T.copy(R);const x=a[A];S.copy(x),S.sub(R.multiplyScalar(R.dot(x))).normalize(),v.crossVectors(T,x);const L=v.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,L)}for(let A=0,x=M.length;A<x;++A){const y=M[A],L=y.start,D=y.count;for(let F=L,U=L+D;F<U;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const r=new Z,s=new Z,o=new Z,a=new Z,l=new Z,c=new Z,u=new Z,d=new Z;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Cn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new di,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pp=new Pe,Qr=new Zf,bl=new Ns,mp=new Z,wl=new Z,Al=new Z,Cl=new Z,Cu=new Z,Rl=new Z,gp=new Z,Pl=new Z;class Ai extends Dn{constructor(t=new di,e=new wc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Rl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(Cu.fromBufferAttribute(d,t),o?Rl.addScaledVector(Cu,u):Rl.addScaledVector(Cu.sub(e),u))}e.add(Rl)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(s),Qr.copy(t.ray).recast(t.near),!(bl.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(bl,mp)===null||Qr.origin.distanceToSquared(mp)>(t.far-t.near)**2))&&(pp.copy(s).invert(),Qr.copy(t.ray).applyMatrix4(pp),!(n.boundingBox!==null&&Qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qr)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,R=S;v<R;v+=3){const T=a.getX(v),E=a.getX(v+1),A=a.getX(v+2);r=Ll(this,p,t,n,c,u,d,T,E,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);r=Ll(this,o,t,n,c,u,d,M,S,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,R=S;v<R;v+=3){const T=v,E=v+1,A=v+2;r=Ll(this,p,t,n,c,u,d,T,E,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,S=m+1,v=m+2;r=Ll(this,o,t,n,c,u,d,M,S,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function hy(i,t,e,n,r,s,o,a){let l;if(t.side===Jn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===Yr,a),l===null)return null;Pl.copy(a),Pl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Pl);return c<e.near||c>e.far?null:{distance:c,point:Pl.clone(),object:i}}function Ll(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,wl),i.getVertexPosition(l,Al),i.getVertexPosition(c,Cl);const u=hy(i,t,e,n,wl,Al,Cl,gp);if(u){const d=new Z;Oi.getBarycoord(gp,wl,Al,Cl,d),r&&(u.uv=Oi.getInterpolatedAttribute(r,a,l,c,d,new Xt)),s&&(u.uv1=Oi.getInterpolatedAttribute(s,a,l,c,d,new Xt)),o&&(u.normal=Oi.getInterpolatedAttribute(o,a,l,c,d,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new Z,materialIndex:0};Oi.getNormal(wl,Al,Cl,h.normal),u.face=h,u.barycoord=d}return u}class ja extends di{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new zi(c,3)),this.setAttribute("normal",new zi(u,3)),this.setAttribute("uv",new zi(d,2));function g(_,m,p,M,S,v,R,T,E,A,x){const y=v/E,L=R/A,D=v/2,F=R/2,U=T/2,N=E+1,z=A+1;let X=0,O=0;const et=new Z;for(let P=0;P<z;P++){const $=P*L-F;for(let st=0;st<N;st++){const Tt=st*y-D;et[_]=Tt*M,et[m]=$*S,et[p]=U,c.push(et.x,et.y,et.z),et[_]=0,et[m]=0,et[p]=T>0?1:-1,u.push(et.x,et.y,et.z),d.push(st/E),d.push(1-P/A),X+=1}}for(let P=0;P<A;P++)for(let $=0;$<E;$++){const st=h+$+N*P,Tt=h+$+N*(P+1),k=h+($+1)+N*(P+1),Q=h+($+1)+N*P;l.push(st,Tt,Q),l.push(Tt,k,Q),O+=6}a.addGroup(f,O,x),f+=O,h+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ja(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Do(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function kn(i){const t={};for(let e=0;e<i.length;e++){const n=Do(i[e]);for(const r in n)t[r]=n[r]}return t}function fy(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function u_(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}const dy={clone:Do,merge:kn};var py=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,my=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Er extends Oo{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=py,this.fragmentShader=my,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Do(t.uniforms),this.uniformsGroups=fy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class h_ extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=mr}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new Z,_p=new Xt,vp=new Xt;class Mi extends h_{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Lr.x,Lr.y).multiplyScalar(-t/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Lr.x,Lr.y).multiplyScalar(-t/Lr.z)}getViewSize(t,e){return this.getViewBounds(t,_p,vp),e.subVectors(vp,_p)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ks=-90,Js=1;class gy extends Dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Mi(Ks,Js,t,e);r.layers=this.layers,this.add(r);const s=new Mi(Ks,Js,t,e);s.layers=this.layers,this.add(s);const o=new Mi(Ks,Js,t,e);o.layers=this.layers,this.add(o);const a=new Mi(Ks,Js,t,e);a.layers=this.layers,this.add(a);const l=new Mi(Ks,Js,t,e);l.layers=this.layers,this.add(l);const c=new Mi(Ks,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===mr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class f_ extends Ln{constructor(t,e,n,r,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Co,super(t,e,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _y extends Rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new f_(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ja(5,5,5),s=new Er({name:"CubemapFromEquirect",uniforms:Do(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:Vr});s.uniforms.tEquirect.value=e;const o=new Ai(r,s),a=e.minFilter;return e.minFilter===ps&&(e.minFilter=Bi),new gy(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}const Ru=new Z,vy=new Z,xy=new ae;class os{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Ru.subVectors(n,e).cross(vy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ru),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||xy.getNormalMatrix(t),r=this.coplanarPoint(Ru).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new Ns,Dl=new Z;class d_{constructor(t=new os,e=new os,n=new os,r=new os,s=new os,o=new os){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mr){const n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],d=r[6],h=r[7],f=r[8],g=r[9],_=r[10],m=r[11],p=r[12],M=r[13],S=r[14],v=r[15];if(n[0].setComponents(l-s,h-c,m-f,v-p).normalize(),n[1].setComponents(l+s,h+c,m+f,v+p).normalize(),n[2].setComponents(l+o,h+u,m+g,v+M).normalize(),n[3].setComponents(l-o,h-u,m-g,v-M).normalize(),n[4].setComponents(l-a,h-d,m-_,v-S).normalize(),e===mr)n[5].setComponents(l+a,h+d,m+_,v+S).normalize();else if(e===Tc)n[5].setComponents(a,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Dl.x=r.normal.x>0?t.max.x:t.min.x,Dl.y=r.normal.y>0?t.max.y:t.min.y,Dl.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function p_(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function yy(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class Qa extends di{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,d=t/a,h=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const M=p*h-o;for(let S=0;S<c;S++){const v=S*d-s;g.push(v,-M,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const S=M+c*p,v=M+c*(p+1),R=M+1+c*(p+1),T=M+1+c*p;f.push(S,v,T),f.push(v,R,T)}this.setIndex(f),this.setAttribute("position",new zi(g,3)),this.setAttribute("normal",new zi(_,3)),this.setAttribute("uv",new zi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qa(t.width,t.height,t.widthSegments,t.heightSegments)}}var Sy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,My=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ey=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ty=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,by=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ay=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ry=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Py=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ly=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Iy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ny=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Xy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$y=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Yy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ky=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jy="gl_FragColor = linearToOutputTexel( gl_FragColor );",jy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,nS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,dS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mS=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_S=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,SS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,MS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ES=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,CS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,RS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,PS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,DS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,US=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,NS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,OS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,GS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,WS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$S=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,KS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,JS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,oM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,uM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,xM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,AM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,CM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,RM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,UM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,IM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,NM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,OM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,HM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,VM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,XM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$M=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,YM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ZM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,KM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,QM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ue={alphahash_fragment:Sy,alphahash_pars_fragment:My,alphamap_fragment:Ey,alphamap_pars_fragment:Ty,alphatest_fragment:by,alphatest_pars_fragment:wy,aomap_fragment:Ay,aomap_pars_fragment:Cy,batching_pars_vertex:Ry,batching_vertex:Py,begin_vertex:Ly,beginnormal_vertex:Dy,bsdfs:Uy,iridescence_fragment:Iy,bumpmap_pars_fragment:Ny,clipping_planes_fragment:Fy,clipping_planes_pars_fragment:Oy,clipping_planes_pars_vertex:By,clipping_planes_vertex:ky,color_fragment:zy,color_pars_fragment:Hy,color_pars_vertex:Vy,color_vertex:Gy,common:Wy,cube_uv_reflection_fragment:Xy,defaultnormal_vertex:$y,displacementmap_pars_vertex:Yy,displacementmap_vertex:qy,emissivemap_fragment:Zy,emissivemap_pars_fragment:Ky,colorspace_fragment:Jy,colorspace_pars_fragment:jy,envmap_fragment:Qy,envmap_common_pars_fragment:tS,envmap_pars_fragment:eS,envmap_pars_vertex:nS,envmap_physical_pars_fragment:dS,envmap_vertex:iS,fog_vertex:rS,fog_pars_vertex:sS,fog_fragment:oS,fog_pars_fragment:aS,gradientmap_pars_fragment:lS,lightmap_pars_fragment:cS,lights_lambert_fragment:uS,lights_lambert_pars_fragment:hS,lights_pars_begin:fS,lights_toon_fragment:pS,lights_toon_pars_fragment:mS,lights_phong_fragment:gS,lights_phong_pars_fragment:_S,lights_physical_fragment:vS,lights_physical_pars_fragment:xS,lights_fragment_begin:yS,lights_fragment_maps:SS,lights_fragment_end:MS,logdepthbuf_fragment:ES,logdepthbuf_pars_fragment:TS,logdepthbuf_pars_vertex:bS,logdepthbuf_vertex:wS,map_fragment:AS,map_pars_fragment:CS,map_particle_fragment:RS,map_particle_pars_fragment:PS,metalnessmap_fragment:LS,metalnessmap_pars_fragment:DS,morphinstance_vertex:US,morphcolor_vertex:IS,morphnormal_vertex:NS,morphtarget_pars_vertex:FS,morphtarget_vertex:OS,normal_fragment_begin:BS,normal_fragment_maps:kS,normal_pars_fragment:zS,normal_pars_vertex:HS,normal_vertex:VS,normalmap_pars_fragment:GS,clearcoat_normal_fragment_begin:WS,clearcoat_normal_fragment_maps:XS,clearcoat_pars_fragment:$S,iridescence_pars_fragment:YS,opaque_fragment:qS,packing:ZS,premultiplied_alpha_fragment:KS,project_vertex:JS,dithering_fragment:jS,dithering_pars_fragment:QS,roughnessmap_fragment:tM,roughnessmap_pars_fragment:eM,shadowmap_pars_fragment:nM,shadowmap_pars_vertex:iM,shadowmap_vertex:rM,shadowmask_pars_fragment:sM,skinbase_vertex:oM,skinning_pars_vertex:aM,skinning_vertex:lM,skinnormal_vertex:cM,specularmap_fragment:uM,specularmap_pars_fragment:hM,tonemapping_fragment:fM,tonemapping_pars_fragment:dM,transmission_fragment:pM,transmission_pars_fragment:mM,uv_pars_fragment:gM,uv_pars_vertex:_M,uv_vertex:vM,worldpos_vertex:xM,background_vert:yM,background_frag:SM,backgroundCube_vert:MM,backgroundCube_frag:EM,cube_vert:TM,cube_frag:bM,depth_vert:wM,depth_frag:AM,distanceRGBA_vert:CM,distanceRGBA_frag:RM,equirect_vert:PM,equirect_frag:LM,linedashed_vert:DM,linedashed_frag:UM,meshbasic_vert:IM,meshbasic_frag:NM,meshlambert_vert:FM,meshlambert_frag:OM,meshmatcap_vert:BM,meshmatcap_frag:kM,meshnormal_vert:zM,meshnormal_frag:HM,meshphong_vert:VM,meshphong_frag:GM,meshphysical_vert:WM,meshphysical_frag:XM,meshtoon_vert:$M,meshtoon_frag:YM,points_vert:qM,points_frag:ZM,shadow_vert:KM,shadow_frag:JM,sprite_vert:jM,sprite_frag:QM},Lt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Xi={basic:{uniforms:kn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:kn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Se(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:kn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:kn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:kn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Se(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:kn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:kn([Lt.points,Lt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:kn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:kn([Lt.common,Lt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:kn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:kn([Lt.sprite,Lt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:kn([Lt.common,Lt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:kn([Lt.lights,Lt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Xi.physical={uniforms:kn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Ul={r:0,b:0,g:0},es=new Qi,t1=new Pe;function e1(i,t,e,n,r,s,o){const a=new Se(0);let l=s===!0?0:1,c,u,d=null,h=0,f=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function _(M){let S=!1;const v=g(M);v===null?p(a,l):v&&v.isColor&&(p(v,1),S=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,S){const v=g(S);v&&(v.isCubeTexture||v.mapping===Oc)?(u===void 0&&(u=new Ai(new ja(1,1,1),new Er({name:"BackgroundCubeMaterial",uniforms:Do(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),es.copy(S.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(t1.makeRotationFromEuler(es)),u.material.toneMapped=ye.getTransfer(v.colorSpace)!==we,(d!==v||h!==v.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=v,h=v.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ai(new Qa(2,2),new Er({name:"BackgroundMaterial",uniforms:Do(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Yr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ye.getTransfer(v.colorSpace)!==we,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,S){M.getRGB(Ul,u_(i)),n.buffers.color.setClear(Ul.r,Ul.g,Ul.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:m}}function n1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(y,L,D,F,U){let N=!1;const z=d(F,D,L);s!==z&&(s=z,c(s.object)),N=f(y,F,D,U),N&&g(y,F,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(y,L,D,F),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function d(y,L,D){const F=D.wireframe===!0;let U=n[y.id];U===void 0&&(U={},n[y.id]=U);let N=U[L.id];N===void 0&&(N={},U[L.id]=N);let z=N[F];return z===void 0&&(z=h(l()),N[F]=z),z}function h(y){const L=[],D=[],F=[];for(let U=0;U<e;U++)L[U]=0,D[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,L,D,F){const U=s.attributes,N=L.attributes;let z=0;const X=D.getAttributes();for(const O in X)if(X[O].location>=0){const P=U[O];let $=N[O];if($===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),P===void 0||P.attribute!==$||$&&P.data!==$.data)return!0;z++}return s.attributesNum!==z||s.index!==F}function g(y,L,D,F){const U={},N=L.attributes;let z=0;const X=D.getAttributes();for(const O in X)if(X[O].location>=0){let P=N[O];P===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(P=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(P=y.instanceColor));const $={};$.attribute=P,P&&P.data&&($.data=P.data),U[O]=$,z++}s.attributes=U,s.attributesNum=z,s.index=F}function _(){const y=s.newAttributes;for(let L=0,D=y.length;L<D;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){const D=s.newAttributes,F=s.enabledAttributes,U=s.attributeDivisors;D[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),U[y]!==L&&(i.vertexAttribDivisor(y,L),U[y]=L)}function M(){const y=s.newAttributes,L=s.enabledAttributes;for(let D=0,F=L.length;D<F;D++)L[D]!==y[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function S(y,L,D,F,U,N,z){z===!0?i.vertexAttribIPointer(y,L,D,U,N):i.vertexAttribPointer(y,L,D,F,U,N)}function v(y,L,D,F){_();const U=F.attributes,N=D.getAttributes(),z=L.defaultAttributeValues;for(const X in N){const O=N[X];if(O.location>=0){let et=U[X];if(et===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){const P=et.normalized,$=et.itemSize,st=t.get(et);if(st===void 0)continue;const Tt=st.buffer,k=st.type,Q=st.bytesPerElement,ht=k===i.INT||k===i.UNSIGNED_INT||et.gpuType===Hf;if(et.isInterleavedBufferAttribute){const rt=et.data,V=rt.stride,nt=et.offset;if(rt.isInstancedInterleavedBuffer){for(let ct=0;ct<O.locationSize;ct++)p(O.location+ct,rt.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ct=0;ct<O.locationSize;ct++)m(O.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let ct=0;ct<O.locationSize;ct++)S(O.location+ct,$/O.locationSize,k,P,V*Q,(nt+$/O.locationSize*ct)*Q,ht)}else{if(et.isInstancedBufferAttribute){for(let rt=0;rt<O.locationSize;rt++)p(O.location+rt,et.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let rt=0;rt<O.locationSize;rt++)m(O.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let rt=0;rt<O.locationSize;rt++)S(O.location+rt,$/O.locationSize,k,P,$*Q,$/O.locationSize*rt*Q,ht)}}else if(z!==void 0){const P=z[X];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(O.location,P);break;case 3:i.vertexAttrib3fv(O.location,P);break;case 4:i.vertexAttrib4fv(O.location,P);break;default:i.vertexAttrib1fv(O.location,P)}}}}M()}function R(){A();for(const y in n){const L=n[y];for(const D in L){const F=L[D];for(const U in F)u(F[U].object),delete F[U];delete L[D]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const D in L){const F=L[D];for(const U in F)u(F[U].object),delete F[U];delete L[D]}delete n[y.id]}function E(y){for(const L in n){const D=n[L];if(D[y.id]===void 0)continue;const F=D[y.id];for(const U in F)u(F[U].object),delete F[U];delete D[y.id]}}function A(){x(),o=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function i1(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];e.update(f,n,1)}function l(c,u,d,h){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*h[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function r1(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==ki&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const A=E===Ja&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Mr&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ki&&!A)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:R,maxSamples:T}}function s1(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new os,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||r;return r=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const M=s?0:n,S=M*4;let v=p.clippingState||null;l.value=v,v=u(g,h,S,f);for(let R=0;R!==S;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=f;S!==_;++S,v+=4)o.copy(d[S]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function o1(i){let t=new WeakMap;function e(o,a){return a===Ah?o.mapping=Co:a===Ch&&(o.mapping=Ro),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ah||a===Ch)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new _y(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class m_ extends h_{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const lo=4,xp=[.125,.215,.35,.446,.526,.582],cs=20,Pu=new m_,yp=new Se;let Lu=null,Du=0,Uu=0,Iu=!1;const as=(1+Math.sqrt(5))/2,js=1/as,Sp=[new Z(-as,js,0),new Z(as,js,0),new Z(-js,0,as),new Z(js,0,as),new Z(0,as,-js),new Z(0,as,js),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class Mp{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Lu=this._renderer.getRenderTarget(),Du=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lu,Du,Uu),this._renderer.xr.enabled=Iu,t.scissorTest=!1,Il(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Co||t.mapping===Ro?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lu=this._renderer.getRenderTarget(),Du=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:Ja,format:ki,colorSpace:Io,depthBuffer:!1},r=Ep(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ep(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a1(s)),this._blurMaterial=l1(s,t,e)}return r}_compileMaterial(t){const e=new Ai(this._lodPlanes[0],t);this._renderer.compile(e,Pu)}_sceneToCubeUV(t,e,n,r){const a=new Mi(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(yp),u.toneMapping=Gr,u.autoClear=!1;const f=new wc({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),g=new Ai(new ja,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(yp),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const S=this._cubeSize;Il(r,M*S,p>2?S:0,S,S),u.setRenderTarget(r),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Co||t.mapping===Ro;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tp());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ai(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Il(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Pu)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Sp[(r-s-1)%Sp.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ai(this._lodPlanes[r],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*cs-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):cs;m>cs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cs}`);const p=[];let M=0;for(let E=0;E<cs;++E){const A=E/_,x=Math.exp(-A*A/2);p.push(x),E===0?M+=x:E<m&&(M+=2*x)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:S}=this;h.dTheta.value=g,h.mipInt.value=S-n;const v=this._sizeLods[r],R=3*v*(r>S-lo?r-S+lo:0),T=4*(this._cubeSize-v);Il(e,R,T,3*v,2*v),l.setRenderTarget(e),l.render(d,Pu)}}function a1(i){const t=[],e=[],n=[];let r=i;const s=i-lo+1+xp.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>i-lo?l=xp[o-i+lo-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),S=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){const E=T%3*2/3-1,A=T>2?0:-1,x=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];M.set(x,_*g*T),S.set(h,m*g*T);const y=[T,T,T,T,T,T];v.set(y,p*g*T)}const R=new di;R.setAttribute("position",new Cn(M,_)),R.setAttribute("uv",new Cn(S,m)),R.setAttribute("faceIndex",new Cn(v,p)),t.push(R),r>lo&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ep(i,t,e){const n=new Rs(i,t,e);return n.texture.mapping=Oc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Il(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function l1(i,t,e){const n=new Float32Array(cs),r=new Z(0,1,0);return new Er({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Kf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vr,depthTest:!1,depthWrite:!1})}function Tp(){return new Er({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vr,depthTest:!1,depthWrite:!1})}function bp(){return new Er({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vr,depthTest:!1,depthWrite:!1})}function Kf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function c1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ah||l===Ch,u=l===Co||l===Ro;if(c||u){let d=t.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Mp(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&r(f)?(e===null&&(e=new Mp(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function u1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&ha("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function h1(i,t,e,n){const r={},s=new WeakMap;function o(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const _=h.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}h.removeEventListener("dispose",o),delete r[h.id];const f=s.get(h);f&&(t.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,e.memory.geometries++),h}function l(d){const h=d.attributes;for(const g in h)t.update(h[g],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(d){const h=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let S=0,v=M.length;S<v;S+=3){const R=M[S+0],T=M[S+1],E=M[S+2];h.push(R,T,T,E,E,R)}}else if(g!==void 0){const M=g.array;_=g.version;for(let S=0,v=M.length/3-1;S<v;S+=3){const R=S+0,T=S+1,E=S+2;h.push(R,T,T,E,E,R)}}else return;const m=new(i_(h)?c_:l_)(h,1);m.version=_;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function u(d){const h=s.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function f1(i,t,e){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,s,h*o),e.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,h*o,g),e.update(f,n,g))}function u(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(h,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function d1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function p1(i,t,e){const n=new WeakMap,r=new qe;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let x=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",x)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const T=new Float32Array(v*R*4*d),E=new s_(T,v,R,d);E.type=Ki,E.needsUpdate=!0;const A=S*4;for(let y=0;y<d;y++){const L=m[y],D=p[y],F=M[y],U=v*R*4*y;for(let N=0;N<L.count;N++){const z=N*A;f===!0&&(r.fromBufferAttribute(L,N),T[U+z+0]=r.x,T[U+z+1]=r.y,T[U+z+2]=r.z,T[U+z+3]=0),g===!0&&(r.fromBufferAttribute(D,N),T[U+z+4]=r.x,T[U+z+5]=r.y,T[U+z+6]=r.z,T[U+z+7]=0),_===!0&&(r.fromBufferAttribute(F,N),T[U+z+8]=r.x,T[U+z+9]=r.y,T[U+z+10]=r.z,T[U+z+11]=F.itemSize===4?r.w:1)}}h={count:d,texture:E,size:new Xt(v,R)},n.set(a,h),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function m1(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return d}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class g_ extends Ln{constructor(t,e,n,r,s,o,a,l,c,u=vo){if(u!==vo&&u!==Lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===vo&&(n=Cs),n===void 0&&u===Lo&&(n=Po),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fi,this.minFilter=l!==void 0?l:fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const __=new Ln,wp=new g_(1,1),v_=new s_,x_=new ey,y_=new f_,Ap=[],Cp=[],Rp=new Float32Array(16),Pp=new Float32Array(9),Lp=new Float32Array(4);function Bo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Ap[r];if(s===void 0&&(s=new Float32Array(r),Ap[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kc(i,t){let e=Cp[t];e===void 0&&(e=new Int32Array(t),Cp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function g1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function v1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function x1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function y1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;Lp.set(n),i.uniformMatrix2fv(this.addr,!1,Lp),ln(e,n)}}function S1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;Pp.set(n),i.uniformMatrix3fv(this.addr,!1,Pp),ln(e,n)}}function M1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;Rp.set(n),i.uniformMatrix4fv(this.addr,!1,Rp),ln(e,n)}}function E1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function b1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function w1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function A1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function R1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function P1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function L1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(wp.compareFunction=n_,s=wp):s=__,e.setTexture2D(t||s,r)}function D1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||x_,r)}function U1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||y_,r)}function I1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||v_,r)}function N1(i){switch(i){case 5126:return g1;case 35664:return _1;case 35665:return v1;case 35666:return x1;case 35674:return y1;case 35675:return S1;case 35676:return M1;case 5124:case 35670:return E1;case 35667:case 35671:return T1;case 35668:case 35672:return b1;case 35669:case 35673:return w1;case 5125:return A1;case 36294:return C1;case 36295:return R1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return I1}}function F1(i,t){i.uniform1fv(this.addr,t)}function O1(i,t){const e=Bo(t,this.size,2);i.uniform2fv(this.addr,e)}function B1(i,t){const e=Bo(t,this.size,3);i.uniform3fv(this.addr,e)}function k1(i,t){const e=Bo(t,this.size,4);i.uniform4fv(this.addr,e)}function z1(i,t){const e=Bo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function H1(i,t){const e=Bo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function V1(i,t){const e=Bo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function G1(i,t){i.uniform1iv(this.addr,t)}function W1(i,t){i.uniform2iv(this.addr,t)}function X1(i,t){i.uniform3iv(this.addr,t)}function $1(i,t){i.uniform4iv(this.addr,t)}function Y1(i,t){i.uniform1uiv(this.addr,t)}function q1(i,t){i.uniform2uiv(this.addr,t)}function Z1(i,t){i.uniform3uiv(this.addr,t)}function K1(i,t){i.uniform4uiv(this.addr,t)}function J1(i,t,e){const n=this.cache,r=t.length,s=kc(e,r);an(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||__,s[o])}function j1(i,t,e){const n=this.cache,r=t.length,s=kc(e,r);an(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||x_,s[o])}function Q1(i,t,e){const n=this.cache,r=t.length,s=kc(e,r);an(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||y_,s[o])}function tE(i,t,e){const n=this.cache,r=t.length,s=kc(e,r);an(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||v_,s[o])}function eE(i){switch(i){case 5126:return F1;case 35664:return O1;case 35665:return B1;case 35666:return k1;case 35674:return z1;case 35675:return H1;case 35676:return V1;case 5124:case 35670:return G1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return $1;case 5125:return Y1;case 36294:return q1;case 36295:return Z1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return tE}}class nE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=N1(e.type)}}class iE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eE(e.type)}}class rE{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Nu=/(\w+)(\])?(\[|\.)?/g;function Dp(i,t){i.seq.push(t),i.map[t.id]=t}function sE(i,t,e){const n=i.name,r=n.length;for(Nu.lastIndex=0;;){const s=Nu.exec(n),o=Nu.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Dp(e,c===void 0?new nE(a,i,t):new iE(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new rE(a),Dp(e,d)),e=d}}}class ac{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);sE(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Up(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const oE=37297;let aE=0;function lE(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ip=new ae;function cE(i){ye._getMatrix(Ip,ye.workingColorSpace,i);const t=`mat3( ${Ip.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case Bc:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Np(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+lE(i.getShaderSource(t),o)}else return r}function uE(i,t){const e=cE(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hE(i,t){let e;switch(t){case hx:e="Linear";break;case fx:e="Reinhard";break;case dx:e="Cineon";break;case px:e="ACESFilmic";break;case gx:e="AgX";break;case _x:e="Neutral";break;case mx:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nl=new Z;function fE(){ye.getLuminanceCoefficients(Nl);const i=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function pE(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mE(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fa(i){return i!==""}function Fp(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Op(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gE=/^[ \t]*#include +<([\w\d./]+)>/gm;function rf(i){return i.replace(gE,vE)}const _E=new Map;function vE(i,t){let e=ue[t];if(e===void 0){const n=_E.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rf(e)}const xE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bp(i){return i.replace(xE,yE)}function yE(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function SE(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wg?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wv?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cr&&(t="SHADOWMAP_TYPE_VSM"),t}function ME(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Co:case Ro:t="ENVMAP_TYPE_CUBE";break;case Oc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function EE(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ro:t="ENVMAP_MODE_REFRACTION";break}return t}function TE(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xg:t="ENVMAP_BLENDING_MULTIPLY";break;case cx:t="ENVMAP_BLENDING_MIX";break;case ux:t="ENVMAP_BLENDING_ADD";break}return t}function bE(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wE(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=SE(e),c=ME(e),u=EE(e),d=TE(e),h=bE(e),f=dE(e),g=pE(s),_=r.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fa).join(`
`),p.length>0&&(p+=`
`)):(m=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),p=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gr?"#define TONE_MAPPING":"",e.toneMapping!==Gr?ue.tonemapping_pars_fragment:"",e.toneMapping!==Gr?hE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,uE("linearToOutputTexel",e.outputColorSpace),fE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),o=rf(o),o=Fp(o,e),o=Op(o,e),a=rf(a),a=Fp(a,e),a=Op(a,e),o=Bp(o),a=Bp(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+m+o,v=M+p+a,R=Up(r,r.VERTEX_SHADER,S),T=Up(r,r.FRAGMENT_SHADER,v);r.attachShader(_,R),r.attachShader(_,T),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function E(L){if(i.debug.checkShaderErrors){const D=r.getProgramInfoLog(_).trim(),F=r.getShaderInfoLog(R).trim(),U=r.getShaderInfoLog(T).trim();let N=!0,z=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,R,T);else{const X=Np(r,R,"vertex"),O=Np(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+X+`
`+O)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||U==="")&&(z=!1);z&&(L.diagnostics={runnable:N,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:U,prefix:p}})}r.deleteShader(R),r.deleteShader(T),A=new ac(r,_),x=mE(r,_)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,oE)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=aE++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}let AE=0;class CE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new RE(t),e.set(t,n)),n}}class RE{constructor(t){this.id=AE++,this.code=t,this.usedTimes=0}}function PE(i,t,e,n,r,s,o){const a=new o_,l=new CE,c=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,y,L,D,F){const U=D.fog,N=F.geometry,z=x.isMeshStandardMaterial?D.environment:null,X=(x.isMeshStandardMaterial?e:t).get(x.envMap||z),O=X&&X.mapping===Oc?X.image.height:null,et=g[x.type];x.precision!==null&&(f=r.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const P=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,$=P!==void 0?P.length:0;let st=0;N.morphAttributes.position!==void 0&&(st=1),N.morphAttributes.normal!==void 0&&(st=2),N.morphAttributes.color!==void 0&&(st=3);let Tt,k,Q,ht;if(et){const q=Xi[et];Tt=q.vertexShader,k=q.fragmentShader}else Tt=x.vertexShader,k=x.fragmentShader,l.update(x),Q=l.getVertexShaderID(x),ht=l.getFragmentShaderID(x);const rt=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),nt=F.isInstancedMesh===!0,ct=F.isBatchedMesh===!0,ft=!!x.map,mt=!!x.matcap,gt=!!X,B=!!x.aoMap,Zt=!!x.lightMap,Bt=!!x.bumpMap,G=!!x.normalMap,Ct=!!x.displacementMap,te=!!x.emissiveMap,Nt=!!x.metalnessMap,C=!!x.roughnessMap,b=x.anisotropy>0,J=x.clearcoat>0,lt=x.dispersion>0,Y=x.iridescence>0,ot=x.sheen>0,Mt=x.transmission>0,yt=b&&!!x.anisotropyMap,Et=J&&!!x.clearcoatMap,Kt=J&&!!x.clearcoatNormalMap,dt=J&&!!x.clearcoatRoughnessMap,St=Y&&!!x.iridescenceMap,Vt=Y&&!!x.iridescenceThicknessMap,Gt=ot&&!!x.sheenColorMap,Ut=ot&&!!x.sheenRoughnessMap,ie=!!x.specularMap,$t=!!x.specularColorMap,me=!!x.specularIntensityMap,I=Mt&&!!x.transmissionMap,bt=Mt&&!!x.thicknessMap,it=!!x.gradientMap,at=!!x.alphaMap,_t=x.alphaTest>0,wt=!!x.alphaHash,Yt=!!x.extensions;let ge=Gr;x.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ge=i.toneMapping);const Ne={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:Tt,fragmentShader:k,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:ct,batchingColor:ct&&F._colorsTexture!==null,instancing:nt,instancingColor:nt&&F.instanceColor!==null,instancingMorph:nt&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Io,alphaToCoverage:!!x.alphaToCoverage,map:ft,matcap:mt,envMap:gt,envMapMode:gt&&X.mapping,envMapCubeUVHeight:O,aoMap:B,lightMap:Zt,bumpMap:Bt,normalMap:G,displacementMap:h&&Ct,emissiveMap:te,normalMapObjectSpace:G&&x.normalMapType===Mx,normalMapTangentSpace:G&&x.normalMapType===Sx,metalnessMap:Nt,roughnessMap:C,anisotropy:b,anisotropyMap:yt,clearcoat:J,clearcoatMap:Et,clearcoatNormalMap:Kt,clearcoatRoughnessMap:dt,dispersion:lt,iridescence:Y,iridescenceMap:St,iridescenceThicknessMap:Vt,sheen:ot,sheenColorMap:Gt,sheenRoughnessMap:Ut,specularMap:ie,specularColorMap:$t,specularIntensityMap:me,transmission:Mt,transmissionMap:I,thicknessMap:bt,gradientMap:it,opaque:x.transparent===!1&&x.blending===Es&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:_t,alphaHash:wt,combine:x.combine,mapUv:ft&&_(x.map.channel),aoMapUv:B&&_(x.aoMap.channel),lightMapUv:Zt&&_(x.lightMap.channel),bumpMapUv:Bt&&_(x.bumpMap.channel),normalMapUv:G&&_(x.normalMap.channel),displacementMapUv:Ct&&_(x.displacementMap.channel),emissiveMapUv:te&&_(x.emissiveMap.channel),metalnessMapUv:Nt&&_(x.metalnessMap.channel),roughnessMapUv:C&&_(x.roughnessMap.channel),anisotropyMapUv:yt&&_(x.anisotropyMap.channel),clearcoatMapUv:Et&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(x.sheenRoughnessMap.channel),specularMapUv:ie&&_(x.specularMap.channel),specularColorMapUv:$t&&_(x.specularColorMap.channel),specularIntensityMapUv:me&&_(x.specularIntensityMap.channel),transmissionMapUv:I&&_(x.transmissionMap.channel),thicknessMapUv:bt&&_(x.thicknessMap.channel),alphaMapUv:at&&_(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(G||b),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(ft||at),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:V,skinning:F.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:st,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:ft&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:te&&x.emissiveMap.isVideoTexture===!0&&ye.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yi,flipSided:x.side===Jn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Yt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&x.extensions.multiDraw===!0||ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function p(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)y.push(L),y.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(M(y,x),S(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function M(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function S(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){const y=g[x.type];let L;if(y){const D=Xi[y];L=dy.clone(D.uniforms)}else L=x.uniforms;return L}function R(x,y){let L;for(let D=0,F=u.length;D<F;D++){const U=u[D];if(U.cacheKey===y){L=U,++L.usedTimes;break}}return L===void 0&&(L=new wE(i,y,x,s),u.push(L)),L}function T(x){if(--x.usedTimes===0){const y=u.indexOf(x);u[y]=u[u.length-1],u.pop(),x.destroy()}}function E(x){l.remove(x)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:A}}function LE(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function DE(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hp(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(d,h,f,g,_,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,h,f,g,_,m){const p=o(d,h,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):e.push(p)}function l(d,h,f,g,_,m){const p=o(d,h,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function c(d,h){e.length>1&&e.sort(d||DE),n.length>1&&n.sort(h||zp),r.length>1&&r.sort(h||zp)}function u(){for(let d=t,h=i.length;d<h;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function UE(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Hp,i.set(n,[o])):r>=s.length?(o=new Hp,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function IE(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new Se};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function NE(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let FE=0;function OE(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function BE(i){const t=new IE,e=NE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);const r=new Z,s=new Pe,o=new Pe;function a(c){let u=0,d=0,h=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,S=0,v=0,R=0,T=0,E=0;c.sort(OE);for(let x=0,y=c.length;x<y;x++){const L=c[x],D=L.color,F=L.intensity,U=L.distance,N=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=D.r*F,d+=D.g*F,h+=D.b*F;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],F);E++}else if(L.isDirectionalLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,O=e.get(L);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=L.shadow.matrix,M++}n.directional[f]=z,f++}else if(L.isSpotLight){const z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(D).multiplyScalar(F),z.distance=U,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[_]=z;const X=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,X.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=X.matrix,L.castShadow){const O=e.get(L);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=N,v++}_++}else if(L.isRectAreaLight){const z=t.get(L);z.color.copy(D).multiplyScalar(F),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=z,m++}else if(L.isPointLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const X=L.shadow,O=e.get(L);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=z,g++}else if(L.isHemisphereLight){const z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(F),z.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==S||A.numSpotShadows!==v||A.numSpotMaps!==R||A.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,A.directionalLength=f,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=S,A.numSpotShadows=v,A.numSpotMaps=R,A.numLightProbes=E,n.version=FE++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const S=c[p];if(S.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(S.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),h++}else if(S.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Vp(i){const t=new BE(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function kE(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Vp(i),t.set(r,[a])):s>=o.length?(a=new Vp(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class zE extends Oo{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class HE extends Oo{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const VE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function WE(i,t,e){let n=new d_;const r=new Xt,s=new Xt,o=new qe,a=new zE({depthPacking:yx}),l=new HE,c={},u=e.maxTextureSize,d={[Yr]:Jn,[Jn]:Yr,[Yi]:Yi},h=new Er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:VE,fragmentShader:GE}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new di;g.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ai(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wg;let p=this.type;this.render=function(T,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const x=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Vr),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=p!==cr&&this.type===cr,U=p===cr&&this.type!==cr;for(let N=0,z=T.length;N<z;N++){const X=T[N],O=X.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const et=O.getFrameExtents();if(r.multiply(et),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/et.x),r.x=s.x*et.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/et.y),r.y=s.y*et.y,O.mapSize.y=s.y)),O.map===null||F===!0||U===!0){const $=this.type!==cr?{minFilter:fi,magFilter:fi}:{};O.map!==null&&O.map.dispose(),O.map=new Rs(r.x,r.y,$),O.map.texture.name=X.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const P=O.getViewportCount();for(let $=0;$<P;$++){const st=O.getViewport($);o.set(s.x*st.x,s.y*st.y,s.x*st.z,s.y*st.w),D.viewport(o),O.updateMatrices(X,$),n=O.getFrustum(),v(E,A,O.camera,X,this.type)}O.isPointLightShadow!==!0&&this.type===cr&&M(O,A),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,y,L)};function M(T,E){const A=t.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rs(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,A,h,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,A,f,_,null)}function S(T,E,A,x){let y=null;const L=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)y=L;else if(y=A.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=y.uuid,F=E.uuid;let U=c[D];U===void 0&&(U={},c[D]=U);let N=U[F];N===void 0&&(N=y.clone(),U[F]=N,E.addEventListener("dispose",R)),y=N}if(y.visible=E.visible,y.wireframe=E.wireframe,x===cr?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:d[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=i.properties.get(y);D.light=A}return y}function v(T,E,A,x,y){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===cr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const F=t.update(T),U=T.material;if(Array.isArray(U)){const N=F.groups;for(let z=0,X=N.length;z<X;z++){const O=N[z],et=U[O.materialIndex];if(et&&et.visible){const P=S(T,et,x,y);T.onBeforeShadow(i,T,E,A,F,P,O),i.renderBufferDirect(A,null,F,P,T,O),T.onAfterShadow(i,T,E,A,F,P,O)}}}else if(U.visible){const N=S(T,U,x,y);T.onBeforeShadow(i,T,E,A,F,N,null),i.renderBufferDirect(A,null,F,N,T,null),T.onAfterShadow(i,T,E,A,F,N,null)}}const D=T.children;for(let F=0,U=D.length;F<U;F++)v(D[F],E,A,x,y)}function R(T){T.target.removeEventListener("dispose",R);for(const A in c){const x=c[A],y=T.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}const XE={[yh]:Sh,[Mh]:bh,[Eh]:wh,[Ao]:Th,[Sh]:yh,[bh]:Mh,[wh]:Eh,[Th]:Ao};function $E(i,t){function e(){let I=!1;const bt=new qe;let it=null;const at=new qe(0,0,0,0);return{setMask:function(_t){it!==_t&&!I&&(i.colorMask(_t,_t,_t,_t),it=_t)},setLocked:function(_t){I=_t},setClear:function(_t,wt,Yt,ge,Ne){Ne===!0&&(_t*=ge,wt*=ge,Yt*=ge),bt.set(_t,wt,Yt,ge),at.equals(bt)===!1&&(i.clearColor(_t,wt,Yt,ge),at.copy(bt))},reset:function(){I=!1,it=null,at.set(-1,0,0,0)}}}function n(){let I=!1,bt=!1,it=null,at=null,_t=null;return{setReversed:function(wt){if(bt!==wt){const Yt=t.get("EXT_clip_control");bt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const ge=_t;_t=null,this.setClear(ge)}bt=wt},getReversed:function(){return bt},setTest:function(wt){wt?rt(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(wt){it!==wt&&!I&&(i.depthMask(wt),it=wt)},setFunc:function(wt){if(bt&&(wt=XE[wt]),at!==wt){switch(wt){case yh:i.depthFunc(i.NEVER);break;case Sh:i.depthFunc(i.ALWAYS);break;case Mh:i.depthFunc(i.LESS);break;case Ao:i.depthFunc(i.LEQUAL);break;case Eh:i.depthFunc(i.EQUAL);break;case Th:i.depthFunc(i.GEQUAL);break;case bh:i.depthFunc(i.GREATER);break;case wh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=wt}},setLocked:function(wt){I=wt},setClear:function(wt){_t!==wt&&(bt&&(wt=1-wt),i.clearDepth(wt),_t=wt)},reset:function(){I=!1,it=null,at=null,_t=null,bt=!1}}}function r(){let I=!1,bt=null,it=null,at=null,_t=null,wt=null,Yt=null,ge=null,Ne=null;return{setTest:function(q){I||(q?rt(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(q){bt!==q&&!I&&(i.stencilMask(q),bt=q)},setFunc:function(q,tt,xt){(it!==q||at!==tt||_t!==xt)&&(i.stencilFunc(q,tt,xt),it=q,at=tt,_t=xt)},setOp:function(q,tt,xt){(wt!==q||Yt!==tt||ge!==xt)&&(i.stencilOp(q,tt,xt),wt=q,Yt=tt,ge=xt)},setLocked:function(q){I=q},setClear:function(q){Ne!==q&&(i.clearStencil(q),Ne=q)},reset:function(){I=!1,bt=null,it=null,at=null,_t=null,wt=null,Yt=null,ge=null,Ne=null}}}const s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,S=null,v=null,R=null,T=null,E=new Se(0,0,0),A=0,x=!1,y=null,L=null,D=null,F=null,U=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,X=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=X>=2);let et=null,P={};const $=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),Tt=new qe().fromArray($),k=new qe().fromArray(st);function Q(I,bt,it,at){const _t=new Uint8Array(4),wt=i.createTexture();i.bindTexture(I,wt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<it;Yt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(bt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return wt}const ht={};ht[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Ao),Bt(!1),G($d),rt(i.CULL_FACE),B(Vr);function rt(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function V(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function nt(I,bt){return d[I]!==bt?(i.bindFramebuffer(I,bt),d[I]=bt,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=bt),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function ct(I,bt){let it=f,at=!1;if(I){it=h.get(bt),it===void 0&&(it=[],h.set(bt,it));const _t=I.textures;if(it.length!==_t.length||it[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Yt=_t.length;wt<Yt;wt++)it[wt]=i.COLOR_ATTACHMENT0+wt;it.length=_t.length,at=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,at=!0);at&&i.drawBuffers(it)}function ft(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const mt={[ls]:i.FUNC_ADD,[$v]:i.FUNC_SUBTRACT,[Yv]:i.FUNC_REVERSE_SUBTRACT};mt[qv]=i.MIN,mt[Zv]=i.MAX;const gt={[Kv]:i.ZERO,[Jv]:i.ONE,[jv]:i.SRC_COLOR,[vh]:i.SRC_ALPHA,[rx]:i.SRC_ALPHA_SATURATE,[nx]:i.DST_COLOR,[tx]:i.DST_ALPHA,[Qv]:i.ONE_MINUS_SRC_COLOR,[xh]:i.ONE_MINUS_SRC_ALPHA,[ix]:i.ONE_MINUS_DST_COLOR,[ex]:i.ONE_MINUS_DST_ALPHA,[sx]:i.CONSTANT_COLOR,[ox]:i.ONE_MINUS_CONSTANT_COLOR,[ax]:i.CONSTANT_ALPHA,[lx]:i.ONE_MINUS_CONSTANT_ALPHA};function B(I,bt,it,at,_t,wt,Yt,ge,Ne,q){if(I===Vr){_===!0&&(V(i.BLEND),_=!1);return}if(_===!1&&(rt(i.BLEND),_=!0),I!==Xv){if(I!==m||q!==x){if((p!==ls||v!==ls)&&(i.blendEquation(i.FUNC_ADD),p=ls,v=ls),q)switch(I){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _h:i.blendFunc(i.ONE,i.ONE);break;case Yd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _h:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,S=null,R=null,T=null,E.set(0,0,0),A=0,m=I,x=q}return}_t=_t||bt,wt=wt||it,Yt=Yt||at,(bt!==p||_t!==v)&&(i.blendEquationSeparate(mt[bt],mt[_t]),p=bt,v=_t),(it!==M||at!==S||wt!==R||Yt!==T)&&(i.blendFuncSeparate(gt[it],gt[at],gt[wt],gt[Yt]),M=it,S=at,R=wt,T=Yt),(ge.equals(E)===!1||Ne!==A)&&(i.blendColor(ge.r,ge.g,ge.b,Ne),E.copy(ge),A=Ne),m=I,x=!1}function Zt(I,bt){I.side===Yi?V(i.CULL_FACE):rt(i.CULL_FACE);let it=I.side===Jn;bt&&(it=!it),Bt(it),I.blending===Es&&I.transparent===!1?B(Vr):B(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);const at=I.stencilWrite;a.setTest(at),at&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),te(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(I){y!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),y=I)}function G(I){I!==Vv?(rt(i.CULL_FACE),I!==L&&(I===$d?i.cullFace(i.BACK):I===Gv?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),L=I}function Ct(I){I!==D&&(z&&i.lineWidth(I),D=I)}function te(I,bt,it){I?(rt(i.POLYGON_OFFSET_FILL),(F!==bt||U!==it)&&(i.polygonOffset(bt,it),F=bt,U=it)):V(i.POLYGON_OFFSET_FILL)}function Nt(I){I?rt(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function C(I){I===void 0&&(I=i.TEXTURE0+N-1),et!==I&&(i.activeTexture(I),et=I)}function b(I,bt,it){it===void 0&&(et===null?it=i.TEXTURE0+N-1:it=et);let at=P[it];at===void 0&&(at={type:void 0,texture:void 0},P[it]=at),(at.type!==I||at.texture!==bt)&&(et!==it&&(i.activeTexture(it),et=it),i.bindTexture(I,bt||ht[I]),at.type=I,at.texture=bt)}function J(){const I=P[et];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Gt(I){Tt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Tt.copy(I))}function Ut(I){k.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),k.copy(I))}function ie(I,bt){let it=c.get(bt);it===void 0&&(it=new WeakMap,c.set(bt,it));let at=it.get(I);at===void 0&&(at=i.getUniformBlockIndex(bt,I.name),it.set(I,at))}function $t(I,bt){const at=c.get(bt).get(I);l.get(bt)!==at&&(i.uniformBlockBinding(bt,at,I.__bindingPointIndex),l.set(bt,at))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},et=null,P={},d={},h=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,S=null,v=null,R=null,T=null,E=new Se(0,0,0),A=0,x=!1,y=null,L=null,D=null,F=null,U=null,Tt.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:rt,disable:V,bindFramebuffer:nt,drawBuffers:ct,useProgram:ft,setBlending:B,setMaterial:Zt,setFlipSided:Bt,setCullFace:G,setLineWidth:Ct,setPolygonOffset:te,setScissorTest:Nt,activeTexture:C,bindTexture:b,unbindTexture:J,compressedTexImage2D:lt,compressedTexImage3D:Y,texImage2D:St,texImage3D:Vt,updateUBOMapping:ie,uniformBlockBinding:$t,texStorage2D:Kt,texStorage3D:dt,texSubImage2D:ot,texSubImage3D:Mt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Et,scissor:Gt,viewport:Ut,reset:me}}function Gp(i,t,e,n){const r=YE(n);switch(e){case Kg:return i*t;case jg:return i*t;case Qg:return i*t*2;case Wf:return i*t/r.components*r.byteLength;case Xf:return i*t/r.components*r.byteLength;case t_:return i*t*2/r.components*r.byteLength;case $f:return i*t*2/r.components*r.byteLength;case Jg:return i*t*3/r.components*r.byteLength;case ki:return i*t*4/r.components*r.byteLength;case Yf:return i*t*4/r.components*r.byteLength;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rc:case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dh:case Ih:return Math.max(i,16)*Math.max(t,8)/4;case Lh:case Uh:return Math.max(i,8)*Math.max(t,8)/2;case Nh:case Fh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $h:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oc:case jh:case Qh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case e_:case tf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ef:case nf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function YE(i){switch(i){case Mr:case Yg:return{byteLength:1,components:1};case Xa:case qg:case Ja:return{byteLength:2,components:1};case Vf:case Gf:return{byteLength:2,components:4};case Cs:case Hf:case Ki:return{byteLength:4,components:1};case Zg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function qE(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):bc("canvas")}function _(C,b,J){let lt=1;const Y=Nt(C);if((Y.width>J||Y.height>J)&&(lt=J/Math.max(Y.width,Y.height)),lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ot=Math.floor(lt*Y.width),Mt=Math.floor(lt*Y.height);d===void 0&&(d=g(ot,Mt));const yt=b?g(ot,Mt):d;return yt.width=ot,yt.height=Mt,yt.getContext("2d").drawImage(C,0,0,ot,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ot+"x"+Mt+")."),yt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,b,J,lt,Y=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ot=b;if(b===i.RED&&(J===i.FLOAT&&(ot=i.R32F),J===i.HALF_FLOAT&&(ot=i.R16F),J===i.UNSIGNED_BYTE&&(ot=i.R8)),b===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ot=i.R8UI),J===i.UNSIGNED_SHORT&&(ot=i.R16UI),J===i.UNSIGNED_INT&&(ot=i.R32UI),J===i.BYTE&&(ot=i.R8I),J===i.SHORT&&(ot=i.R16I),J===i.INT&&(ot=i.R32I)),b===i.RG&&(J===i.FLOAT&&(ot=i.RG32F),J===i.HALF_FLOAT&&(ot=i.RG16F),J===i.UNSIGNED_BYTE&&(ot=i.RG8)),b===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ot=i.RG8UI),J===i.UNSIGNED_SHORT&&(ot=i.RG16UI),J===i.UNSIGNED_INT&&(ot=i.RG32UI),J===i.BYTE&&(ot=i.RG8I),J===i.SHORT&&(ot=i.RG16I),J===i.INT&&(ot=i.RG32I)),b===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),J===i.UNSIGNED_INT&&(ot=i.RGB32UI),J===i.BYTE&&(ot=i.RGB8I),J===i.SHORT&&(ot=i.RGB16I),J===i.INT&&(ot=i.RGB32I)),b===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),J===i.UNSIGNED_INT&&(ot=i.RGBA32UI),J===i.BYTE&&(ot=i.RGBA8I),J===i.SHORT&&(ot=i.RGBA16I),J===i.INT&&(ot=i.RGBA32I)),b===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),b===i.RGBA){const Mt=Y?Bc:ye.getTransfer(lt);J===i.FLOAT&&(ot=i.RGBA32F),J===i.HALF_FLOAT&&(ot=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ot=Mt===we?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(C,b){let J;return C?b===null||b===Cs||b===Po?J=i.DEPTH24_STENCIL8:b===Ki?J=i.DEPTH32F_STENCIL8:b===Xa&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Cs||b===Po?J=i.DEPTH_COMPONENT24:b===Ki?J=i.DEPTH_COMPONENT32F:b===Xa&&(J=i.DEPTH_COMPONENT16),J}function R(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==fi&&C.minFilter!==Bi?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){const b=C.target;b.removeEventListener("dispose",T),A(b),b.isVideoTexture&&u.delete(b)}function E(C){const b=C.target;b.removeEventListener("dispose",E),y(b)}function A(C){const b=n.get(C);if(b.__webglInit===void 0)return;const J=C.source,lt=h.get(J);if(lt){const Y=lt[b.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&x(C),Object.keys(lt).length===0&&h.delete(J)}n.remove(C)}function x(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const J=C.source,lt=h.get(J);delete lt[b.__cacheKey],o.memory.textures--}function y(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(b.__webglFramebuffer[lt]))for(let Y=0;Y<b.__webglFramebuffer[lt].length;Y++)i.deleteFramebuffer(b.__webglFramebuffer[lt][Y]);else i.deleteFramebuffer(b.__webglFramebuffer[lt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[lt])}else{if(Array.isArray(b.__webglFramebuffer))for(let lt=0;lt<b.__webglFramebuffer.length;lt++)i.deleteFramebuffer(b.__webglFramebuffer[lt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let lt=0;lt<b.__webglColorRenderbuffer.length;lt++)b.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[lt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const J=C.textures;for(let lt=0,Y=J.length;lt<Y;lt++){const ot=n.get(J[lt]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(J[lt])}n.remove(C)}let L=0;function D(){L=0}function F(){const C=L;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),L+=1,C}function U(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function N(C,b){const J=n.get(C);if(C.isVideoTexture&&Ct(C),C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){const lt=C.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(J,C,b);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+b)}function z(C,b){const J=n.get(C);if(C.version>0&&J.__version!==C.version){k(J,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+b)}function X(C,b){const J=n.get(C);if(C.version>0&&J.__version!==C.version){k(J,C,b);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+b)}function O(C,b){const J=n.get(C);if(C.version>0&&J.__version!==C.version){Q(J,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+b)}const et={[Rh]:i.REPEAT,[ds]:i.CLAMP_TO_EDGE,[Ph]:i.MIRRORED_REPEAT},P={[fi]:i.NEAREST,[vx]:i.NEAREST_MIPMAP_NEAREST,[pl]:i.NEAREST_MIPMAP_LINEAR,[Bi]:i.LINEAR,[cu]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},$={[Ex]:i.NEVER,[Rx]:i.ALWAYS,[Tx]:i.LESS,[n_]:i.LEQUAL,[bx]:i.EQUAL,[Cx]:i.GEQUAL,[wx]:i.GREATER,[Ax]:i.NOTEQUAL};function st(C,b){if(b.type===Ki&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Bi||b.magFilter===cu||b.magFilter===pl||b.magFilter===ps||b.minFilter===Bi||b.minFilter===cu||b.minFilter===pl||b.minFilter===ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,et[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,et[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,et[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,P[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,P[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,$[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===fi||b.minFilter!==pl&&b.minFilter!==ps||b.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Tt(C,b){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));const lt=b.source;let Y=h.get(lt);Y===void 0&&(Y={},h.set(lt,Y));const ot=U(b);if(ot!==C.__cacheKey){Y[ot]===void 0&&(Y[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),Y[ot].usedTimes++;const Mt=Y[C.__cacheKey];Mt!==void 0&&(Y[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&x(b)),C.__cacheKey=ot,C.__webglTexture=Y[ot].texture}return J}function k(C,b,J){let lt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(lt=i.TEXTURE_3D);const Y=Tt(C,b),ot=b.source;e.bindTexture(lt,C.__webglTexture,i.TEXTURE0+J);const Mt=n.get(ot);if(ot.version!==Mt.__version||Y===!0){e.activeTexture(i.TEXTURE0+J);const yt=ye.getPrimaries(ye.workingColorSpace),Et=b.colorSpace===Ur?null:ye.getPrimaries(b.colorSpace),Kt=b.colorSpace===Ur||yt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let dt=_(b.image,!1,r.maxTextureSize);dt=te(b,dt);const St=s.convert(b.format,b.colorSpace),Vt=s.convert(b.type);let Gt=S(b.internalFormat,St,Vt,b.colorSpace,b.isVideoTexture);st(lt,b);let Ut;const ie=b.mipmaps,$t=b.isVideoTexture!==!0,me=Mt.__version===void 0||Y===!0,I=ot.dataReady,bt=R(b,dt);if(b.isDepthTexture)Gt=v(b.format===Lo,b.type),me&&($t?e.texStorage2D(i.TEXTURE_2D,1,Gt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,dt.width,dt.height,0,St,Vt,null));else if(b.isDataTexture)if(ie.length>0){$t&&me&&e.texStorage2D(i.TEXTURE_2D,bt,Gt,ie[0].width,ie[0].height);for(let it=0,at=ie.length;it<at;it++)Ut=ie[it],$t?I&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Ut.width,Ut.height,St,Vt,Ut.data):e.texImage2D(i.TEXTURE_2D,it,Gt,Ut.width,Ut.height,0,St,Vt,Ut.data);b.generateMipmaps=!1}else $t?(me&&e.texStorage2D(i.TEXTURE_2D,bt,Gt,dt.width,dt.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,St,Vt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,dt.width,dt.height,0,St,Vt,dt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){$t&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Gt,ie[0].width,ie[0].height,dt.depth);for(let it=0,at=ie.length;it<at;it++)if(Ut=ie[it],b.format!==ki)if(St!==null)if($t){if(I)if(b.layerUpdates.size>0){const _t=Gp(Ut.width,Ut.height,b.format,b.type);for(const wt of b.layerUpdates){const Yt=Ut.data.subarray(wt*_t/Ut.data.BYTES_PER_ELEMENT,(wt+1)*_t/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,wt,Ut.width,Ut.height,1,St,Yt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Ut.width,Ut.height,dt.depth,St,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Gt,Ut.width,Ut.height,dt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Ut.width,Ut.height,dt.depth,St,Vt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Gt,Ut.width,Ut.height,dt.depth,0,St,Vt,Ut.data)}else{$t&&me&&e.texStorage2D(i.TEXTURE_2D,bt,Gt,ie[0].width,ie[0].height);for(let it=0,at=ie.length;it<at;it++)Ut=ie[it],b.format!==ki?St!==null?$t?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Ut.width,Ut.height,St,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Gt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?I&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Ut.width,Ut.height,St,Vt,Ut.data):e.texImage2D(i.TEXTURE_2D,it,Gt,Ut.width,Ut.height,0,St,Vt,Ut.data)}else if(b.isDataArrayTexture)if($t){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Gt,dt.width,dt.height,dt.depth),I)if(b.layerUpdates.size>0){const it=Gp(dt.width,dt.height,b.format,b.type);for(const at of b.layerUpdates){const _t=dt.data.subarray(at*it/dt.data.BYTES_PER_ELEMENT,(at+1)*it/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,dt.width,dt.height,1,St,Vt,_t)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,St,Vt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,dt.width,dt.height,dt.depth,0,St,Vt,dt.data);else if(b.isData3DTexture)$t?(me&&e.texStorage3D(i.TEXTURE_3D,bt,Gt,dt.width,dt.height,dt.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,St,Vt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,dt.width,dt.height,dt.depth,0,St,Vt,dt.data);else if(b.isFramebufferTexture){if(me)if($t)e.texStorage2D(i.TEXTURE_2D,bt,Gt,dt.width,dt.height);else{let it=dt.width,at=dt.height;for(let _t=0;_t<bt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Gt,it,at,0,St,Vt,null),it>>=1,at>>=1}}else if(ie.length>0){if($t&&me){const it=Nt(ie[0]);e.texStorage2D(i.TEXTURE_2D,bt,Gt,it.width,it.height)}for(let it=0,at=ie.length;it<at;it++)Ut=ie[it],$t?I&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,St,Vt,Ut):e.texImage2D(i.TEXTURE_2D,it,Gt,St,Vt,Ut);b.generateMipmaps=!1}else if($t){if(me){const it=Nt(dt);e.texStorage2D(i.TEXTURE_2D,bt,Gt,it.width,it.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Vt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Gt,St,Vt,dt);m(b)&&p(lt),Mt.__version=ot.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Q(C,b,J){if(b.image.length!==6)return;const lt=Tt(C,b),Y=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+J);const ot=n.get(Y);if(Y.version!==ot.__version||lt===!0){e.activeTexture(i.TEXTURE0+J);const Mt=ye.getPrimaries(ye.workingColorSpace),yt=b.colorSpace===Ur?null:ye.getPrimaries(b.colorSpace),Et=b.colorSpace===Ur||Mt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Kt=b.isCompressedTexture||b.image[0].isCompressedTexture,dt=b.image[0]&&b.image[0].isDataTexture,St=[];for(let at=0;at<6;at++)!Kt&&!dt?St[at]=_(b.image[at],!0,r.maxCubemapSize):St[at]=dt?b.image[at].image:b.image[at],St[at]=te(b,St[at]);const Vt=St[0],Gt=s.convert(b.format,b.colorSpace),Ut=s.convert(b.type),ie=S(b.internalFormat,Gt,Ut,b.colorSpace),$t=b.isVideoTexture!==!0,me=ot.__version===void 0||lt===!0,I=Y.dataReady;let bt=R(b,Vt);st(i.TEXTURE_CUBE_MAP,b);let it;if(Kt){$t&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ie,Vt.width,Vt.height);for(let at=0;at<6;at++){it=St[at].mipmaps;for(let _t=0;_t<it.length;_t++){const wt=it[_t];b.format!==ki?Gt!==null?$t?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t,0,0,wt.width,wt.height,Gt,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t,ie,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t,0,0,wt.width,wt.height,Gt,Ut,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t,ie,wt.width,wt.height,0,Gt,Ut,wt.data)}}}else{if(it=b.mipmaps,$t&&me){it.length>0&&bt++;const at=Nt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ie,at.width,at.height)}for(let at=0;at<6;at++)if(dt){$t?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,St[at].width,St[at].height,Gt,Ut,St[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ie,St[at].width,St[at].height,0,Gt,Ut,St[at].data);for(let _t=0;_t<it.length;_t++){const Yt=it[_t].image[at].image;$t?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t+1,0,0,Yt.width,Yt.height,Gt,Ut,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t+1,ie,Yt.width,Yt.height,0,Gt,Ut,Yt.data)}}else{$t?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Gt,Ut,St[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ie,Gt,Ut,St[at]);for(let _t=0;_t<it.length;_t++){const wt=it[_t];$t?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t+1,0,0,Gt,Ut,wt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t+1,ie,Gt,Ut,wt.image[at])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),ot.__version=Y.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ht(C,b,J,lt,Y,ot){const Mt=s.convert(J.format,J.colorSpace),yt=s.convert(J.type),Et=S(J.internalFormat,Mt,yt,J.colorSpace),Kt=n.get(b),dt=n.get(J);if(dt.__renderTarget=b,!Kt.__hasExternalTextures){const St=Math.max(1,b.width>>ot),Vt=Math.max(1,b.height>>ot);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,ot,Et,St,Vt,b.depth,0,Mt,yt,null):e.texImage2D(Y,ot,Et,St,Vt,0,Mt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),G(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Y,dt.__webglTexture,0,Bt(b)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,Y,dt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(C,b,J){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const lt=b.depthTexture,Y=lt&&lt.isDepthTexture?lt.type:null,ot=v(b.stencilBuffer,Y),Mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=Bt(b);G(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,ot,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ot,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,C)}else{const lt=b.textures;for(let Y=0;Y<lt.length;Y++){const ot=lt[Y],Mt=s.convert(ot.format,ot.colorSpace),yt=s.convert(ot.type),Et=S(ot.internalFormat,Mt,yt,ot.colorSpace),Kt=Bt(b);J&&G(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Et,b.width,b.height):G(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function V(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=n.get(b.depthTexture);lt.__renderTarget=b,(!lt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),N(b.depthTexture,0);const Y=lt.__webglTexture,ot=Bt(b);if(b.depthTexture.format===vo)G(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(b.depthTexture.format===Lo)G(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function nt(C){const b=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const lt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),lt){const Y=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,lt.removeEventListener("dispose",Y)};lt.addEventListener("dispose",Y),b.__depthDisposeCallback=Y}b.__boundDepthTexture=lt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");V(b.__webglFramebuffer,C)}else if(J){b.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[lt]),b.__webglDepthbuffer[lt]===void 0)b.__webglDepthbuffer[lt]=i.createRenderbuffer(),rt(b.__webglDepthbuffer[lt],C,!1);else{const Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),rt(b.__webglDepthbuffer,C,!1);else{const lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Y)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(C,b,J){const lt=n.get(C);b!==void 0&&ht(lt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&nt(C)}function ft(C){const b=C.texture,J=n.get(C),lt=n.get(b);C.addEventListener("dispose",E);const Y=C.textures,ot=C.isWebGLCubeRenderTarget===!0,Mt=Y.length>1;if(Mt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=b.version,o.memory.textures++),ot){J.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer[yt]=[];for(let Et=0;Et<b.mipmaps.length;Et++)J.__webglFramebuffer[yt][Et]=i.createFramebuffer()}else J.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer=[];for(let yt=0;yt<b.mipmaps.length;yt++)J.__webglFramebuffer[yt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let yt=0,Et=Y.length;yt<Et;yt++){const Kt=n.get(Y[yt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&G(C)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let yt=0;yt<Y.length;yt++){const Et=Y[yt];J.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[yt]);const Kt=s.convert(Et.format,Et.colorSpace),dt=s.convert(Et.type),St=S(Et.internalFormat,Kt,dt,Et.colorSpace,C.isXRRenderTarget===!0),Vt=Bt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,St,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,J.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(J.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),st(i.TEXTURE_CUBE_MAP,b);for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)ht(J.__webglFramebuffer[yt][Et],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Et);else ht(J.__webglFramebuffer[yt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let yt=0,Et=Y.length;yt<Et;yt++){const Kt=Y[yt],dt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),st(i.TEXTURE_2D,Kt),ht(J.__webglFramebuffer,C,Kt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(yt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,lt.__webglTexture),st(yt,b),b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)ht(J.__webglFramebuffer[Et],C,b,i.COLOR_ATTACHMENT0,yt,Et);else ht(J.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,yt,0);m(b)&&p(yt),e.unbindTexture()}C.depthBuffer&&nt(C)}function mt(C){const b=C.textures;for(let J=0,lt=b.length;J<lt;J++){const Y=b[J];if(m(Y)){const ot=M(C),Mt=n.get(Y).__webglTexture;e.bindTexture(ot,Mt),p(ot),e.unbindTexture()}}}const gt=[],B=[];function Zt(C){if(C.samples>0){if(G(C)===!1){const b=C.textures,J=C.width,lt=C.height;let Y=i.COLOR_BUFFER_BIT;const ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(C),yt=b.length>1;if(yt)for(let Et=0;Et<b.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Et=0;Et<b.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Et]);const Kt=n.get(b[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,J,lt,0,0,J,lt,Y,i.NEAREST),l===!0&&(gt.length=0,B.length=0,gt.push(i.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.resolveDepthBuffer===!1&&(gt.push(ot),B.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Et=0;Et<b.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Et]);const Kt=n.get(b[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Bt(C){return Math.min(r.maxSamples,C.samples)}function G(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(C){const b=o.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function te(C,b){const J=C.colorSpace,lt=C.format,Y=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Io&&J!==Ur&&(ye.getTransfer(J)===we?(lt!==ki||Y!==Mr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),b}function Nt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=O,this.rebindTextures=ct,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=G}function ZE(i,t){function e(n,r=Ur){let s;const o=ye.getTransfer(r);if(n===Mr)return i.UNSIGNED_BYTE;if(n===Vf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zg)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yg)return i.BYTE;if(n===qg)return i.SHORT;if(n===Xa)return i.UNSIGNED_SHORT;if(n===Hf)return i.INT;if(n===Cs)return i.UNSIGNED_INT;if(n===Ki)return i.FLOAT;if(n===Ja)return i.HALF_FLOAT;if(n===Kg)return i.ALPHA;if(n===Jg)return i.RGB;if(n===ki)return i.RGBA;if(n===jg)return i.LUMINANCE;if(n===Qg)return i.LUMINANCE_ALPHA;if(n===vo)return i.DEPTH_COMPONENT;if(n===Lo)return i.DEPTH_STENCIL;if(n===Wf)return i.RED;if(n===Xf)return i.RED_INTEGER;if(n===t_)return i.RG;if(n===$f)return i.RG_INTEGER;if(n===Yf)return i.RGBA_INTEGER;if(n===nc||n===ic||n===rc||n===sc)if(o===we)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===nc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===nc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ic)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lh||n===Dh||n===Uh||n===Ih)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Lh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ih)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nh||n===Fh||n===Oh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Nh||n===Fh)return o===we?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Oh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bh||n===kh||n===zh||n===Hh||n===Vh||n===Gh||n===Wh||n===Xh||n===$h||n===Yh||n===qh||n===Zh||n===Kh||n===Jh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Bh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$h)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jh)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===jh||n===Qh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===oc)return o===we?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===e_||n===tf||n===ef||n===nf)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===oc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===tf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ef)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Po?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class KE extends Mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class da extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const JE={type:"move"};class Fu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new da,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new da,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new da,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(JE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new da;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const jE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class tT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Ln,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Er({vertexShader:jE,fragmentShader:QE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ai(new Qa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eT extends No{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null;const _=new tT,m=e.getContextAttributes();let p=null,M=null;const S=[],v=[],R=new Xt;let T=null;const E=new Mi;E.viewport=new qe;const A=new Mi;A.viewport=new qe;const x=[E,A],y=new KE;let L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=S[k];return Q===void 0&&(Q=new Fu,S[k]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=S[k];return Q===void 0&&(Q=new Fu,S[k]=Q),Q.getGripSpace()},this.getHand=function(k){let Q=S[k];return Q===void 0&&(Q=new Fu,S[k]=Q),Q.getHandSpace()};function F(k){const Q=v.indexOf(k.inputSource);if(Q===-1)return;const ht=S[Q];ht!==void 0&&(ht.update(k.inputSource,k.frame,c||o),ht.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",N);for(let k=0;k<S.length;k++){const Q=v[k];Q!==null&&(v[k]=null,S[k].disconnect(Q))}L=null,D=null,_.reset(),t.setRenderTarget(p),f=null,h=null,d=null,r=null,M=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",U),r.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),r.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,Q),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Rs(f.framebufferWidth,f.framebufferHeight,{format:ki,type:Mr,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,ht=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?Lo:vo,ht=m.stencil?Po:Cs);const V={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:s};d=new XRWebGLBinding(r,e),h=d.createProjectionLayer(V),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Rs(h.textureWidth,h.textureHeight,{format:ki,type:Mr,depthTexture:new g_(h.textureWidth,h.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Tt.setContext(r),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(k){for(let Q=0;Q<k.removed.length;Q++){const ht=k.removed[Q],rt=v.indexOf(ht);rt>=0&&(v[rt]=null,S[rt].disconnect(ht))}for(let Q=0;Q<k.added.length;Q++){const ht=k.added[Q];let rt=v.indexOf(ht);if(rt===-1){for(let nt=0;nt<S.length;nt++)if(nt>=v.length){v.push(ht),rt=nt;break}else if(v[nt]===null){v[nt]=ht,rt=nt;break}if(rt===-1)break}const V=S[rt];V&&V.connect(ht)}}const z=new Z,X=new Z;function O(k,Q,ht){z.setFromMatrixPosition(Q.matrixWorld),X.setFromMatrixPosition(ht.matrixWorld);const rt=z.distanceTo(X),V=Q.projectionMatrix.elements,nt=ht.projectionMatrix.elements,ct=V[14]/(V[10]-1),ft=V[14]/(V[10]+1),mt=(V[9]+1)/V[5],gt=(V[9]-1)/V[5],B=(V[8]-1)/V[0],Zt=(nt[8]+1)/nt[0],Bt=ct*B,G=ct*Zt,Ct=rt/(-B+Zt),te=Ct*-B;if(Q.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(te),k.translateZ(Ct),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),V[10]===-1)k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Nt=ct+Ct,C=ft+Ct,b=Bt-te,J=G+(rt-te),lt=mt*ft/C*Nt,Y=gt*ft/C*Nt;k.projectionMatrix.makePerspective(b,J,lt,Y,Nt,C),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function et(k,Q){Q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let Q=k.near,ht=k.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(ht=_.depthFar)),y.near=A.near=E.near=Q,y.far=A.far=E.far=ht,(L!==y.near||D!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,D=y.far),E.layers.mask=k.layers.mask|2,A.layers.mask=k.layers.mask|4,y.layers.mask=E.layers.mask|A.layers.mask;const rt=k.parent,V=y.cameras;et(y,rt);for(let nt=0;nt<V.length;nt++)et(V[nt],rt);V.length===2?O(y,E,A):y.projectionMatrix.copy(E.projectionMatrix),P(k,y,rt)};function P(k,Q,ht){ht===null?k.matrix.copy(Q.matrixWorld):(k.matrix.copy(ht.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=$a*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let $=null;function st(k,Q){if(u=Q.getViewerPose(c||o),g=Q,u!==null){const ht=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let rt=!1;ht.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let nt=0;nt<ht.length;nt++){const ct=ht[nt];let ft=null;if(f!==null)ft=f.getViewport(ct);else{const gt=d.getViewSubImage(h,ct);ft=gt.viewport,nt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,h.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(M))}let mt=x[nt];mt===void 0&&(mt=new Mi,mt.layers.enable(nt),mt.viewport=new qe,x[nt]=mt),mt.matrix.fromArray(ct.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(ct.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(ft.x,ft.y,ft.width,ft.height),nt===0&&(y.matrix.copy(mt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(mt)}const V=r.enabledFeatures;if(V&&V.includes("depth-sensing")){const nt=d.getDepthInformation(ht[0]);nt&&nt.isValid&&nt.texture&&_.init(t,nt,r.renderState)}}for(let ht=0;ht<S.length;ht++){const rt=v[ht],V=S[ht];rt!==null&&V!==void 0&&V.update(rt,Q,c||o)}$&&$(k,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Tt=new p_;Tt.setAnimationLoop(st),this.setAnimationLoop=function(k){$=k},this.dispose=function(){}}}const ns=new Qi,nT=new Pe;function iT(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,u_(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),S=M.envMap,v=M.envMapRotation;S&&(m.envMap.value=S,ns.copy(v),ns.x*=-1,ns.y*=-1,ns.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.envMapRotation.value.setFromMatrix4(nT.makeRotationFromEuler(ns)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function rT(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const v=S.program;n.uniformBlockBinding(M,v)}function c(M,S){let v=r[M.id];v===void 0&&(g(M),v=u(M),r[M.id]=v,M.addEventListener("dispose",m));const R=S.program;n.updateUBOMapping(M,R);const T=t.render.frame;s[M.id]!==T&&(h(M),s[M.id]=T)}function u(M){const S=d();M.__bindingPointIndex=S;const v=i.createBuffer(),R=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const S=r[M.id],v=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,E=v.length;T<E;T++){const A=Array.isArray(v[T])?v[T]:[v[T]];for(let x=0,y=A.length;x<y;x++){const L=A[x];if(f(L,T,x,R)===!0){const D=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let U=0;for(let N=0;N<F.length;N++){const z=F[N],X=_(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+U,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,S,v,R){const T=M.value,E=S+"_"+v;if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:R[E]=T.clone(),!0;{const A=R[E];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return R[E]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(M){const S=M.uniforms;let v=0;const R=16;for(let E=0,A=S.length;E<A;E++){const x=Array.isArray(S[E])?S[E]:[S[E]];for(let y=0,L=x.length;y<L;y++){const D=x[y],F=Array.isArray(D.value)?D.value:[D.value];for(let U=0,N=F.length;U<N;U++){const z=F[U],X=_(z),O=v%R,et=O%X.boundary,P=O+et;v+=et,P!==0&&R-P<X.storage&&(v+=R-P),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=X.storage}}}const T=v%R;return T>0&&(v+=R-T),M.__size=v,M.__cache={},this}function _(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class sT{constructor(t={}){const{canvas:e=Yx(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ri,this.toneMapping=Gr,this.toneMappingExposure=1;const v=this;let R=!1,T=0,E=0,A=null,x=-1,y=null;const L=new qe,D=new qe;let F=null;const U=new Se(0);let N=0,z=e.width,X=e.height,O=1,et=null,P=null;const $=new qe(0,0,z,X),st=new qe(0,0,z,X);let Tt=!1;const k=new d_;let Q=!1,ht=!1;const rt=new Pe,V=new Pe,nt=new Z,ct=new qe,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function gt(){return A===null?O:1}let B=n;function Zt(w,H){return e.getContext(w,H)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zf}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",wt,!1),B===null){const H="webgl2";if(B=Zt(H,w),B===null)throw Zt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Bt,G,Ct,te,Nt,C,b,J,lt,Y,ot,Mt,yt,Et,Kt,dt,St,Vt,Gt,Ut,ie,$t,me,I;function bt(){Bt=new u1(B),Bt.init(),$t=new ZE(B,Bt),G=new r1(B,Bt,t,$t),Ct=new $E(B,Bt),G.reverseDepthBuffer&&h&&Ct.buffers.depth.setReversed(!0),te=new d1(B),Nt=new LE,C=new qE(B,Bt,Ct,Nt,G,$t,te),b=new o1(v),J=new c1(v),lt=new yy(B),me=new n1(B,lt),Y=new h1(B,lt,te,me),ot=new m1(B,Y,lt,te),Gt=new p1(B,G,C),dt=new s1(Nt),Mt=new PE(v,b,J,Bt,G,me,dt),yt=new iT(v,Nt),Et=new UE,Kt=new kE(Bt),Vt=new e1(v,b,J,Ct,ot,f,l),St=new WE(v,ot,G),I=new rT(B,te,G,Ct),Ut=new i1(B,Bt,te),ie=new f1(B,Bt,te),te.programs=Mt.programs,v.capabilities=G,v.extensions=Bt,v.properties=Nt,v.renderLists=Et,v.shadowMap=St,v.state=Ct,v.info=te}bt();const it=new eT(v,B);this.xr=it,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=Bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(z,X,!1))},this.getSize=function(w){return w.set(z,X)},this.setSize=function(w,H,K=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,X=H,e.width=Math.floor(w*O),e.height=Math.floor(H*O),K===!0&&(e.style.width=w+"px",e.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(z*O,X*O).floor()},this.setDrawingBufferSize=function(w,H,K){z=w,X=H,O=K,e.width=Math.floor(w*K),e.height=Math.floor(H*K),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy($)},this.setViewport=function(w,H,K,j){w.isVector4?$.set(w.x,w.y,w.z,w.w):$.set(w,H,K,j),Ct.viewport(L.copy($).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(st)},this.setScissor=function(w,H,K,j){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,H,K,j),Ct.scissor(D.copy(st).multiplyScalar(O).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(w){Ct.setScissorTest(Tt=w)},this.setOpaqueSort=function(w){et=w},this.setTransparentSort=function(w){P=w},this.getClearColor=function(w){return w.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(w=!0,H=!0,K=!0){let j=0;if(w){let W=!1;if(A!==null){const pt=A.texture.format;W=pt===Yf||pt===$f||pt===Xf}if(W){const pt=A.texture.type,vt=pt===Mr||pt===Cs||pt===Xa||pt===Po||pt===Vf||pt===Gf,At=Vt.getClearColor(),It=Vt.getClearAlpha(),qt=At.r,jt=At.g,Ot=At.b;vt?(g[0]=qt,g[1]=jt,g[2]=Ot,g[3]=It,B.clearBufferuiv(B.COLOR,0,g)):(_[0]=qt,_[1]=jt,_[2]=Ot,_[3]=It,B.clearBufferiv(B.COLOR,0,_))}else j|=B.COLOR_BUFFER_BIT}H&&(j|=B.DEPTH_BUFFER_BIT),K&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Et.dispose(),Kt.dispose(),Nt.dispose(),b.dispose(),J.dispose(),ot.dispose(),me.dispose(),I.dispose(),Mt.dispose(),it.dispose(),it.removeEventListener("sessionstart",ut),it.removeEventListener("sessionend",Pt),Dt.stop()};function at(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=te.autoReset,H=St.enabled,K=St.autoUpdate,j=St.needsUpdate,W=St.type;bt(),te.autoReset=w,St.enabled=H,St.autoUpdate=K,St.needsUpdate=j,St.type=W}function wt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){const H=w.target;H.removeEventListener("dispose",Yt),ge(H)}function ge(w){Ne(w),Nt.remove(w)}function Ne(w){const H=Nt.get(w).programs;H!==void 0&&(H.forEach(function(K){Mt.releaseProgram(K)}),w.isShaderMaterial&&Mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,K,j,W,pt){H===null&&(H=ft);const vt=W.isMesh&&W.matrixWorld.determinant()<0,At=mn(w,H,K,j,W);Ct.setMaterial(j,vt);let It=K.index,qt=1;if(j.wireframe===!0){if(It=Y.getWireframeAttribute(K),It===void 0)return;qt=2}const jt=K.drawRange,Ot=K.attributes.position;let Qt=jt.start*qt,Ft=(jt.start+jt.count)*qt;pt!==null&&(Qt=Math.max(Qt,pt.start*qt),Ft=Math.min(Ft,(pt.start+pt.count)*qt)),It!==null?(Qt=Math.max(Qt,0),Ft=Math.min(Ft,It.count)):Ot!=null&&(Qt=Math.max(Qt,0),Ft=Math.min(Ft,Ot.count));const Rt=Ft-Qt;if(Rt<0||Rt===1/0)return;me.setup(W,j,At,K,It);let ce,pe=Ut;if(It!==null&&(ce=lt.get(It),pe=ie,pe.setIndex(ce)),W.isMesh)j.wireframe===!0?(Ct.setLineWidth(j.wireframeLinewidth*gt()),pe.setMode(B.LINES)):pe.setMode(B.TRIANGLES);else if(W.isLine){let zt=j.linewidth;zt===void 0&&(zt=1),Ct.setLineWidth(zt*gt()),W.isLineSegments?pe.setMode(B.LINES):W.isLineLoop?pe.setMode(B.LINE_LOOP):pe.setMode(B.LINE_STRIP)}else W.isPoints?pe.setMode(B.POINTS):W.isSprite&&pe.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)pe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))pe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const zt=W._multiDrawStarts,Ge=W._multiDrawCounts,re=W._multiDrawCount,$e=It?lt.get(It).bytesPerElement:1,nr=Nt.get(j).currentProgram.getUniforms();for(let Ue=0;Ue<re;Ue++)nr.setValue(B,"_gl_DrawID",Ue),pe.render(zt[Ue]/$e,Ge[Ue])}else if(W.isInstancedMesh)pe.renderInstances(Qt,Rt,W.count);else if(K.isInstancedBufferGeometry){const zt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ge=Math.min(K.instanceCount,zt);pe.renderInstances(Qt,Rt,Ge)}else pe.render(Qt,Rt)};function q(w,H,K){w.transparent===!0&&w.side===Yi&&w.forceSinglePass===!1?(w.side=Jn,w.needsUpdate=!0,xe(w,H,K),w.side=Yr,w.needsUpdate=!0,xe(w,H,K),w.side=Yi):xe(w,H,K)}this.compile=function(w,H,K=null){K===null&&(K=w),p=Kt.get(K),p.init(H),S.push(p),K.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),w!==K&&w.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const j=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const pt=W.material;if(pt)if(Array.isArray(pt))for(let vt=0;vt<pt.length;vt++){const At=pt[vt];q(At,K,W),j.add(At)}else q(pt,K,W),j.add(pt)}),S.pop(),p=null,j},this.compileAsync=function(w,H,K=null){const j=this.compile(w,H,K);return new Promise(W=>{function pt(){if(j.forEach(function(vt){Nt.get(vt).currentProgram.isReady()&&j.delete(vt)}),j.size===0){W(w);return}setTimeout(pt,10)}Bt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let tt=null;function xt(w){tt&&tt(w)}function ut(){Dt.stop()}function Pt(){Dt.start()}const Dt=new p_;Dt.setAnimationLoop(xt),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(w){tt=w,it.setAnimationLoop(w),w===null?Dt.stop():Dt.start()},it.addEventListener("sessionstart",ut),it.addEventListener("sessionend",Pt),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(H),H=it.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,H,A),p=Kt.get(w,S.length),p.init(H),S.push(p),V.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),k.setFromProjectionMatrix(V),ht=this.localClippingEnabled,Q=dt.init(this.clippingPlanes,ht),m=Et.get(w,M.length),m.init(),M.push(m),it.enabled===!0&&it.isPresenting===!0){const pt=v.xr.getDepthSensingMesh();pt!==null&&Ht(pt,H,-1/0,v.sortObjects)}Ht(w,H,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(et,P),mt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,mt&&Vt.addToRenderList(m,w),this.info.render.frame++,Q===!0&&dt.beginShadows();const K=p.state.shadowsArray;St.render(K,w,H),Q===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,W=m.transmissive;if(p.setupLights(),H.isArrayCamera){const pt=H.cameras;if(W.length>0)for(let vt=0,At=pt.length;vt<At;vt++){const It=pt[vt];ee(j,W,w,It)}mt&&Vt.render(w);for(let vt=0,At=pt.length;vt<At;vt++){const It=pt[vt];Ae(m,w,It,It.viewport)}}else W.length>0&&ee(j,W,w,H),mt&&Vt.render(w),Ae(m,w,H);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(v,w,H),me.resetDefaultState(),x=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],Q===!0&&dt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ht(w,H,K,j){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||k.intersectsSprite(w)){j&&ct.setFromMatrixPosition(w.matrixWorld).applyMatrix4(V);const vt=ot.update(w),At=w.material;At.visible&&m.push(w,vt,At,K,ct.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||k.intersectsObject(w))){const vt=ot.update(w),At=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ct.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ct.copy(vt.boundingSphere.center)),ct.applyMatrix4(w.matrixWorld).applyMatrix4(V)),Array.isArray(At)){const It=vt.groups;for(let qt=0,jt=It.length;qt<jt;qt++){const Ot=It[qt],Qt=At[Ot.materialIndex];Qt&&Qt.visible&&m.push(w,vt,Qt,K,ct.z,Ot)}}else At.visible&&m.push(w,vt,At,K,ct.z,null)}}const pt=w.children;for(let vt=0,At=pt.length;vt<At;vt++)Ht(pt[vt],H,K,j)}function Ae(w,H,K,j){const W=w.opaque,pt=w.transmissive,vt=w.transparent;p.setupLightsView(K),Q===!0&&dt.setGlobalState(v.clippingPlanes,K),j&&Ct.viewport(L.copy(j)),W.length>0&&Me(W,H,K),pt.length>0&&Me(pt,H,K),vt.length>0&&Me(vt,H,K),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ee(w,H,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Rs(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Ja:Mr,minFilter:ps,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));const pt=p.state.transmissionRenderTarget[j.id],vt=j.viewport||L;pt.setSize(vt.z,vt.w);const At=v.getRenderTarget();v.setRenderTarget(pt),v.getClearColor(U),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),mt&&Vt.render(K);const It=v.toneMapping;v.toneMapping=Gr;const qt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Q===!0&&dt.setGlobalState(v.clippingPlanes,j),Me(w,K,j),C.updateMultisampleRenderTarget(pt),C.updateRenderTargetMipmap(pt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Ot=0,Qt=H.length;Ot<Qt;Ot++){const Ft=H[Ot],Rt=Ft.object,ce=Ft.geometry,pe=Ft.material,zt=Ft.group;if(pe.side===Yi&&Rt.layers.test(j.layers)){const Ge=pe.side;pe.side=Jn,pe.needsUpdate=!0,De(Rt,K,j,ce,pe,zt),pe.side=Ge,pe.needsUpdate=!0,jt=!0}}jt===!0&&(C.updateMultisampleRenderTarget(pt),C.updateRenderTargetMipmap(pt))}v.setRenderTarget(At),v.setClearColor(U,N),qt!==void 0&&(j.viewport=qt),v.toneMapping=It}function Me(w,H,K){const j=H.isScene===!0?H.overrideMaterial:null;for(let W=0,pt=w.length;W<pt;W++){const vt=w[W],At=vt.object,It=vt.geometry,qt=j===null?vt.material:j,jt=vt.group;At.layers.test(K.layers)&&De(At,H,K,It,qt,jt)}}function De(w,H,K,j,W,pt){w.onBeforeRender(v,H,K,j,W,pt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(v,H,K,j,w,pt),W.transparent===!0&&W.side===Yi&&W.forceSinglePass===!1?(W.side=Jn,W.needsUpdate=!0,v.renderBufferDirect(K,H,j,W,w,pt),W.side=Yr,W.needsUpdate=!0,v.renderBufferDirect(K,H,j,W,w,pt),W.side=Yi):v.renderBufferDirect(K,H,j,W,w,pt),w.onAfterRender(v,H,K,j,W,pt)}function xe(w,H,K){H.isScene!==!0&&(H=ft);const j=Nt.get(w),W=p.state.lights,pt=p.state.shadowsArray,vt=W.state.version,At=Mt.getParameters(w,W.state,pt,H,K),It=Mt.getProgramCacheKey(At);let qt=j.programs;j.environment=w.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(w.isMeshStandardMaterial?J:b).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",Yt),qt=new Map,j.programs=qt);let jt=qt.get(It);if(jt!==void 0){if(j.currentProgram===jt&&j.lightsStateVersion===vt)return le(w,At),jt}else At.uniforms=Mt.getUniforms(w),w.onBeforeCompile(At,v),jt=Mt.acquireProgram(At,It),qt.set(It,jt),j.uniforms=At.uniforms;const Ot=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=dt.uniform),le(w,At),j.needsLights=un(w),j.lightsStateVersion=vt,j.needsLights&&(Ot.ambientLightColor.value=W.state.ambient,Ot.lightProbe.value=W.state.probe,Ot.directionalLights.value=W.state.directional,Ot.directionalLightShadows.value=W.state.directionalShadow,Ot.spotLights.value=W.state.spot,Ot.spotLightShadows.value=W.state.spotShadow,Ot.rectAreaLights.value=W.state.rectArea,Ot.ltc_1.value=W.state.rectAreaLTC1,Ot.ltc_2.value=W.state.rectAreaLTC2,Ot.pointLights.value=W.state.point,Ot.pointLightShadows.value=W.state.pointShadow,Ot.hemisphereLights.value=W.state.hemi,Ot.directionalShadowMap.value=W.state.directionalShadowMap,Ot.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ot.spotShadowMap.value=W.state.spotShadowMap,Ot.spotLightMatrix.value=W.state.spotLightMatrix,Ot.spotLightMap.value=W.state.spotLightMap,Ot.pointShadowMap.value=W.state.pointShadowMap,Ot.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=jt,j.uniformsList=null,jt}function Ee(w){if(w.uniformsList===null){const H=w.currentProgram.getUniforms();w.uniformsList=ac.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function le(w,H){const K=Nt.get(w);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function mn(w,H,K,j,W){H.isScene!==!0&&(H=ft),C.resetTextureUnits();const pt=H.fog,vt=j.isMeshStandardMaterial?H.environment:null,At=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Io,It=(j.isMeshStandardMaterial?J:b).get(j.envMap||vt),qt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,jt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ot=!!K.morphAttributes.position,Qt=!!K.morphAttributes.normal,Ft=!!K.morphAttributes.color;let Rt=Gr;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Rt=v.toneMapping);const ce=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pe=ce!==void 0?ce.length:0,zt=Nt.get(j),Ge=p.state.lights;if(Q===!0&&(ht===!0||w!==y)){const Fe=w===y&&j.id===x;dt.setState(j,w,Fe)}let re=!1;j.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Ge.state.version||zt.outputColorSpace!==At||W.isBatchedMesh&&zt.batching===!1||!W.isBatchedMesh&&zt.batching===!0||W.isBatchedMesh&&zt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&zt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&zt.instancing===!1||!W.isInstancedMesh&&zt.instancing===!0||W.isSkinnedMesh&&zt.skinning===!1||!W.isSkinnedMesh&&zt.skinning===!0||W.isInstancedMesh&&zt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&zt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&zt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&zt.instancingMorph===!1&&W.morphTexture!==null||zt.envMap!==It||j.fog===!0&&zt.fog!==pt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==dt.numPlanes||zt.numIntersection!==dt.numIntersection)||zt.vertexAlphas!==qt||zt.vertexTangents!==jt||zt.morphTargets!==Ot||zt.morphNormals!==Qt||zt.morphColors!==Ft||zt.toneMapping!==Rt||zt.morphTargetsCount!==pe)&&(re=!0):(re=!0,zt.__version=j.version);let $e=zt.currentProgram;re===!0&&($e=xe(j,H,W));let nr=!1,Ue=!1,Un=!1;const _e=$e.getUniforms(),Ke=zt.uniforms;if(Ct.useProgram($e.program)&&(nr=!0,Ue=!0,Un=!0),j.id!==x&&(x=j.id,Ue=!0),nr||y!==w){Ct.buffers.depth.getReversed()?(rt.copy(w.projectionMatrix),Zx(rt),Kx(rt),_e.setValue(B,"projectionMatrix",rt)):_e.setValue(B,"projectionMatrix",w.projectionMatrix),_e.setValue(B,"viewMatrix",w.matrixWorldInverse);const Pi=_e.map.cameraPosition;Pi!==void 0&&Pi.setValue(B,nt.setFromMatrixPosition(w.matrixWorld)),G.logarithmicDepthBuffer&&_e.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_e.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,Ue=!0,Un=!0)}if(W.isSkinnedMesh){_e.setOptional(B,W,"bindMatrix"),_e.setOptional(B,W,"bindMatrixInverse");const Fe=W.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),_e.setValue(B,"boneTexture",Fe.boneTexture,C))}W.isBatchedMesh&&(_e.setOptional(B,W,"batchingTexture"),_e.setValue(B,"batchingTexture",W._matricesTexture,C),_e.setOptional(B,W,"batchingIdTexture"),_e.setValue(B,"batchingIdTexture",W._indirectTexture,C),_e.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&_e.setValue(B,"batchingColorTexture",W._colorsTexture,C));const Hi=K.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&Gt.update(W,K,$e),(Ue||zt.receiveShadow!==W.receiveShadow)&&(zt.receiveShadow=W.receiveShadow,_e.setValue(B,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ke.envMap.value=It,Ke.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(Ke.envMapIntensity.value=H.environmentIntensity),Ue&&(_e.setValue(B,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&be(Ke,Un),pt&&j.fog===!0&&yt.refreshFogUniforms(Ke,pt),yt.refreshMaterialUniforms(Ke,j,O,X,p.state.transmissionRenderTarget[w.id]),ac.upload(B,Ee(zt),Ke,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ac.upload(B,Ee(zt),Ke,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_e.setValue(B,"center",W.center),_e.setValue(B,"modelViewMatrix",W.modelViewMatrix),_e.setValue(B,"normalMatrix",W.normalMatrix),_e.setValue(B,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Fe=j.uniformsGroups;for(let Pi=0,Li=Fe.length;Pi<Li;Pi++){const se=Fe[Pi];I.update(se,$e),I.bind(se,$e)}}return $e}function be(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function un(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,H,K){Nt.get(w.texture).__webglTexture=H,Nt.get(w.depthTexture).__webglTexture=K;const j=Nt.get(w);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,H){const K=Nt.get(w);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,K=0){A=w,T=H,E=K;let j=!0,W=null,pt=!1,vt=!1;if(w){const It=Nt.get(w);if(It.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(B.FRAMEBUFFER,null),j=!1;else if(It.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(It.__hasExternalTextures)C.rebindTextures(w,Nt.get(w.texture).__webglTexture,Nt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ot=w.depthTexture;if(It.__boundDepthTexture!==Ot){if(Ot!==null&&Nt.has(Ot)&&(w.width!==Ot.image.width||w.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const qt=w.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(vt=!0);const jt=Nt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(jt[H])?W=jt[H][K]:W=jt[H],pt=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?W=Nt.get(w).__webglMultisampledFramebuffer:Array.isArray(jt)?W=jt[K]:W=jt,L.copy(w.viewport),D.copy(w.scissor),F=w.scissorTest}else L.copy($).multiplyScalar(O).floor(),D.copy(st).multiplyScalar(O).floor(),F=Tt;if(Ct.bindFramebuffer(B.FRAMEBUFFER,W)&&j&&Ct.drawBuffers(w,W),Ct.viewport(L),Ct.scissor(D),Ct.setScissorTest(F),pt){const It=Nt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,It.__webglTexture,K)}else if(vt){const It=Nt.get(w.texture),qt=H||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.__webglTexture,K||0,qt)}x=-1},this.readRenderTargetPixels=function(w,H,K,j,W,pt,vt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&vt!==void 0&&(At=At[vt]),At){Ct.bindFramebuffer(B.FRAMEBUFFER,At);try{const It=w.texture,qt=It.format,jt=It.type;if(!G.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-j&&K>=0&&K<=w.height-W&&B.readPixels(H,K,j,W,$t.convert(qt),$t.convert(jt),pt)}finally{const It=A!==null?Nt.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(B.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(w,H,K,j,W,pt,vt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&vt!==void 0&&(At=At[vt]),At){const It=w.texture,qt=It.format,jt=It.type;if(!G.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=w.width-j&&K>=0&&K<=w.height-W){Ct.bindFramebuffer(B.FRAMEBUFFER,At);const Ot=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ot),B.bufferData(B.PIXEL_PACK_BUFFER,pt.byteLength,B.STREAM_READ),B.readPixels(H,K,j,W,$t.convert(qt),$t.convert(jt),0);const Qt=A!==null?Nt.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(B.FRAMEBUFFER,Qt);const Ft=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await qx(B,Ft,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ot),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,pt),B.deleteBuffer(Ot),B.deleteSync(Ft),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,H=null,K=0){w.isTexture!==!0&&(ha("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1]);const j=Math.pow(2,-K),W=Math.floor(w.image.width*j),pt=Math.floor(w.image.height*j),vt=H!==null?H.x:0,At=H!==null?H.y:0;C.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,vt,At,W,pt),Ct.unbindTexture()},this.copyTextureToTexture=function(w,H,K=null,j=null,W=0){w.isTexture!==!0&&(ha("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,w=arguments[1],H=arguments[2],W=arguments[3]||0,K=null);let pt,vt,At,It,qt,jt,Ot,Qt,Ft;const Rt=w.isCompressedTexture?w.mipmaps[W]:w.image;K!==null?(pt=K.max.x-K.min.x,vt=K.max.y-K.min.y,At=K.isBox3?K.max.z-K.min.z:1,It=K.min.x,qt=K.min.y,jt=K.isBox3?K.min.z:0):(pt=Rt.width,vt=Rt.height,At=Rt.depth||1,It=0,qt=0,jt=0),j!==null?(Ot=j.x,Qt=j.y,Ft=j.z):(Ot=0,Qt=0,Ft=0);const ce=$t.convert(H.format),pe=$t.convert(H.type);let zt;H.isData3DTexture?(C.setTexture3D(H,0),zt=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(C.setTexture2DArray(H,0),zt=B.TEXTURE_2D_ARRAY):(C.setTexture2D(H,0),zt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);const Ge=B.getParameter(B.UNPACK_ROW_LENGTH),re=B.getParameter(B.UNPACK_IMAGE_HEIGHT),$e=B.getParameter(B.UNPACK_SKIP_PIXELS),nr=B.getParameter(B.UNPACK_SKIP_ROWS),Ue=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Rt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Rt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,It),B.pixelStorei(B.UNPACK_SKIP_ROWS,qt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,jt);const Un=w.isDataArrayTexture||w.isData3DTexture,_e=H.isDataArrayTexture||H.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Ke=Nt.get(w),Hi=Nt.get(H),Fe=Nt.get(Ke.__renderTarget),Pi=Nt.get(Hi.__renderTarget);Ct.bindFramebuffer(B.READ_FRAMEBUFFER,Fe.__webglFramebuffer),Ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Li=0;Li<At;Li++)Un&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(w).__webglTexture,W,jt+Li),w.isDepthTexture?(_e&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(H).__webglTexture,W,Ft+Li),B.blitFramebuffer(It,qt,pt,vt,Ot,Qt,pt,vt,B.DEPTH_BUFFER_BIT,B.NEAREST)):_e?B.copyTexSubImage3D(zt,W,Ot,Qt,Ft+Li,It,qt,pt,vt):B.copyTexSubImage2D(zt,W,Ot,Qt,Ft+Li,It,qt,pt,vt);Ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else _e?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(zt,W,Ot,Qt,Ft,pt,vt,At,ce,pe,Rt.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(zt,W,Ot,Qt,Ft,pt,vt,At,ce,Rt.data):B.texSubImage3D(zt,W,Ot,Qt,Ft,pt,vt,At,ce,pe,Rt):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,W,Ot,Qt,pt,vt,ce,pe,Rt.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,W,Ot,Qt,Rt.width,Rt.height,ce,Rt.data):B.texSubImage2D(B.TEXTURE_2D,W,Ot,Qt,pt,vt,ce,pe,Rt);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ge),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,re),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$e),B.pixelStorei(B.UNPACK_SKIP_ROWS,nr),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ue),W===0&&H.generateMipmaps&&B.generateMipmap(zt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,H,K=null,j=null,W=0){return w.isTexture!==!0&&(ha("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,w=arguments[2],H=arguments[3],W=arguments[4]||0),ha('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,H,K,j,W)},this.initRenderTarget=function(w){Nt.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){T=0,E=0,A=null,Ct.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}class Wp extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class oT extends Ln{constructor(t=null,e=1,n=1,r,s,o,a,l,c=fi,u=fi,d,h){super(null,o,a,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xp extends Cn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qs=new Pe,$p=new Pe,Fl=[],Yp=new Is,aT=new Pe,Ko=new Ai,Jo=new Ns;class lT extends Ai{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xp(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,aT)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Yp.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Yp)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Jo.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),t.ray.intersectsSphere(Jo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Qs),$p.multiplyMatrices(n,Qs),Ko.matrixWorld=$p,Ko.raycast(t,Fl);for(let o=0,a=Fl.length;o<a;o++){const l=Fl[o];l.instanceId=s,l.object=this,e.push(l)}Fl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new oT(new Float32Array(r*this.count),r,this.count,Wf,Ki));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class S_ extends Oo{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ac=new Z,Cc=new Z,qp=new Pe,jo=new Zf,Ol=new Ns,Ou=new Z,Zp=new Z;class Kp extends Dn{constructor(t=new di,e=new S_){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Ac.fromBufferAttribute(e,r-1),Cc.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Ac.distanceTo(Cc);t.setAttribute("lineDistance",new zi(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(r),Ol.radius+=s,t.ray.intersectsSphere(Ol)===!1)return;qp.copy(r).invert(),jo.copy(t.ray).applyMatrix4(qp);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=u.getX(_),M=u.getX(_+1),S=Bl(this,t,jo,l,p,M);S&&e.push(S)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(f),p=Bl(this,t,jo,l,_,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=Bl(this,t,jo,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Bl(this,t,jo,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Bl(i,t,e,n,r,s){const o=i.geometry.attributes.position;if(Ac.fromBufferAttribute(o,r),Cc.fromBufferAttribute(o,s),e.distanceSqToSegment(Ac,Cc,Ou,Zp)>n)return;Ou.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ou);if(!(l<t.near||l>t.far))return{distance:l,point:Zp.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class cT extends Oo{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Jp=new Pe,sf=new Zf,kl=new Ns,zl=new Z;class uT extends Dn{constructor(t=new di,e=new cT){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(r),kl.radius+=s,t.ray.intersectsSphere(kl)===!1)return;Jp.copy(r).invert(),sf.copy(t.ray).applyMatrix4(Jp);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,_=f;g<_;g++){const m=c.getX(g);zl.fromBufferAttribute(d,m),jp(zl,m,l,r,t,e,this)}}else{const h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,_=f;g<_;g++)zl.fromBufferAttribute(d,g),jp(zl,g,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function jp(i,t,e,n,r,s,o){const a=sf.distanceSqToPoint(i);if(a<e){const l=new Z;sf.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class hT extends Ln{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tr{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const u=n[r],h=n[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new Xt:new Z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new Z,r=[],s=[],o=[],a=new Z,l=new Pe;for(let f=0;f<=t;f++){const g=f/t;r[f]=this.getTangentAt(g,new Z)}s[0]=new Z,o[0]=new Z;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(_n(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(_n(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Jf extends tr{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Xt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class fT extends Jf{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function jf(){let i=0,t=0,e=0,n=0;function r(s,o,a,l){i=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const Hl=new Z,Bu=new jf,ku=new jf,zu=new jf;class dT extends tr{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new Z){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Hl.subVectors(r[0],r[1]).add(r[0]),c=Hl);const d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Hl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Hl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Bu.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,_,m),ku.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,_,m),zu.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Bu.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),ku.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),zu.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Bu.calc(l),ku.calc(l),zu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new Z().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Qp(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*i+e}function pT(i,t){const e=1-i;return e*e*t}function mT(i,t){return 2*(1-i)*i*t}function gT(i,t){return i*i*t}function La(i,t,e,n){return pT(i,t)+mT(i,e)+gT(i,n)}function _T(i,t){const e=1-i;return e*e*e*t}function vT(i,t){const e=1-i;return 3*e*e*i*t}function xT(i,t){return 3*(1-i)*i*i*t}function yT(i,t){return i*i*i*t}function Da(i,t,e,n,r){return _T(i,t)+vT(i,e)+xT(i,n)+yT(i,r)}class M_ extends tr{constructor(t=new Xt,e=new Xt,n=new Xt,r=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Xt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Da(t,r.x,s.x,o.x,a.x),Da(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ST extends tr{constructor(t=new Z,e=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Z){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Da(t,r.x,s.x,o.x,a.x),Da(t,r.y,s.y,o.y,a.y),Da(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class E_ extends tr{constructor(t=new Xt,e=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Xt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class MT extends tr{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class T_ extends tr{constructor(t=new Xt,e=new Xt,n=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Xt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(La(t,r.x,s.x,o.x),La(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ET extends tr{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(La(t,r.x,s.x,o.x),La(t,r.y,s.y,o.y),La(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class b_ extends tr{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Qp(a,l.x,c.x,u.x,d.x),Qp(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new Xt().fromArray(r))}return this}}var tm=Object.freeze({__proto__:null,ArcCurve:fT,CatmullRomCurve3:dT,CubicBezierCurve:M_,CubicBezierCurve3:ST,EllipseCurve:Jf,LineCurve:E_,LineCurve3:MT,QuadraticBezierCurve:T_,QuadraticBezierCurve3:ET,SplineCurve:b_});class TT extends tr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tm[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new tm[r.type]().fromJSON(r))}return this}}class em extends TT{constructor(t){super(),this.type="Path",this.currentPoint=new Xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new E_(this.currentPoint.clone(),new Xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new T_(this.currentPoint.clone(),new Xt(t,e),new Xt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new M_(this.currentPoint.clone(),new Xt(t,e),new Xt(n,r),new Xt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new b_(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,r,s,o,a,l),this}absellipse(t,e,n,r,s,o,a,l){const c=new Jf(t,e,n,r,s,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class w_ extends em{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new em().fromJSON(r))}return this}}const bT={triangulate:function(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=A_(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,d,h,f;if(n&&(s=PT(i,t,s,e)),i.length>80*e){a=c=i[0],l=u=i[1];for(let g=e;g<r;g+=e)d=i[g],h=i[g+1],d<a&&(a=d),h<l&&(l=h),d>c&&(c=d),h>u&&(u=h);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Ya(s,o,e,a,l,f,0),o}};function A_(i,t,e,n,r){let s,o;if(r===HT(i,t,e,n)>0)for(s=t;s<e;s+=n)o=nm(s,i[s],i[s+1],o);else for(s=e-n;s>=t;s-=n)o=nm(s,i[s],i[s+1],o);return o&&zc(o,o.next)&&(Za(o),o=o.next),o}function Ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zc(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ya(i,t,e,n,r,s,o){if(!i)return;!o&&s&&NT(i,n,r,s);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?AT(i,n,r,s):wT(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Za(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=CT(Ps(i),t,e),Ya(i,t,e,n,r,s,2)):o===2&&RT(i,t,e,n,r,s):Ya(Ps(i),t,e,n,r,s,1);break}}}function wT(i){const t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=r<s?r<o?r:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,h=r>s?r>o?r:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&co(r,a,s,l,o,c,g.x,g.y)&&Ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function AT(i,t,e,n){const r=i.prev,s=i,o=i.next;if(Ve(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,d=s.y,h=o.y,f=a<l?a<c?a:c:l<c?l:c,g=u<d?u<h?u:h:d<h?d:h,_=a>l?a>c?a:c:l>c?l:c,m=u>d?u>h?u:h:d>h?d:h,p=of(f,g,t,e,n),M=of(_,m,t,e,n);let S=i.prevZ,v=i.nextZ;for(;S&&S.z>=p&&v&&v.z<=M;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&co(a,u,l,d,c,h,S.x,S.y)&&Ve(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&co(a,u,l,d,c,h,v.x,v.y)&&Ve(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&co(a,u,l,d,c,h,S.x,S.y)&&Ve(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&co(a,u,l,d,c,h,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function CT(i,t,e){let n=i;do{const r=n.prev,s=n.next.next;!zc(r,s)&&C_(r,n,n.next,s)&&qa(r,s)&&qa(s,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Za(n),Za(n.next),n=i=s),n=n.next}while(n!==i);return Ps(n)}function RT(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&BT(o,a)){let l=R_(o,a);o=Ps(o,o.next),l=Ps(l,l.next),Ya(o,t,e,n,r,s,0),Ya(l,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function PT(i,t,e,n){const r=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:i.length,c=A_(i,a,l,n,!1),c===c.next&&(c.steiner=!0),r.push(OT(c));for(r.sort(LT),s=0;s<r.length;s++)e=DT(r[s],e);return e}function LT(i,t){return i.x-t.x}function DT(i,t){const e=UT(i,t);if(!e)return t;const n=R_(e,i);return Ps(n,n.next),Ps(e,e.next)}function UT(i,t){let e=t,n=-1/0,r;const s=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=s&&h>n&&(n=h,r=e.x<e.next.x?e:e.next,h===s))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let u=1/0,d;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&co(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(s-e.x),qa(e,i)&&(d<u||d===u&&(e.x>r.x||e.x===r.x&&IT(r,e)))&&(r=e,u=d)),e=e.next;while(e!==a);return r}function IT(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function NT(i,t,e,n){let r=i;do r.z===0&&(r.z=of(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,FT(r)}function FT(i){let t,e,n,r,s,o,a,l,c=1;do{for(e=i,i=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,a--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;e=n}s.nextZ=null,c*=2}while(o>1);return i}function of(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function OT(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function co(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function BT(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kT(i,t)&&(qa(i,t)&&qa(t,i)&&zT(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||zc(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zc(i,t){return i.x===t.x&&i.y===t.y}function C_(i,t,e,n){const r=Gl(Ve(i,t,e)),s=Gl(Ve(i,t,n)),o=Gl(Ve(e,n,i)),a=Gl(Ve(e,n,t));return!!(r!==s&&o!==a||r===0&&Vl(i,e,t)||s===0&&Vl(i,n,t)||o===0&&Vl(e,i,n)||a===0&&Vl(e,t,n))}function Vl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Gl(i){return i>0?1:i<0?-1:0}function kT(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&C_(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qa(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function zT(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function R_(i,t){const e=new af(i.i,i.x,i.y),n=new af(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function nm(i,t,e,n){const r=new af(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function af(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function HT(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Ua{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return Ua.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];im(t),rm(n,t);let o=t.length;e.forEach(im);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,rm(n,e[l]);const a=bT.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function im(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Qf extends di{constructor(t=new w_([new Xt(0,.5),new Xt(-.5,-.5),new Xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new zi(r,3)),this.setAttribute("normal",new zi(s,3)),this.setAttribute("uv",new zi(o,2));function c(u){const d=r.length/3,h=u.extractPoints(e);let f=h.shape;const g=h.holes;Ua.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];Ua.isClockWise(M)===!0&&(g[m]=M.reverse())}const _=Ua.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];r.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){const M=_[m],S=M[0]+d,v=M[1]+d,R=M[2]+d;n.push(S,v,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return VT(e,t)}static fromJSON(t,e){const n=[];for(let r=0,s=t.shapes.length;r<s;r++){const o=e[t.shapes[r]];n.push(o)}return new Qf(n,t.curveSegments)}}function VT(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zf);const GT={solver:"CGA",run:2,slack:40,rows:[{name:"燃煤",bits:24,pick:0,gen:400,share:16.2},{name:"燃氣",bits:24,pick:18,gen:1088.1,share:44.2},{name:"再生能源",bits:24,pick:23,gen:775,share:31.5},{name:"燃油",bits:24,pick:0,gen:30.6,share:1.2},{name:"汽電共生",bits:24,pick:21,gen:121.6,share:4.9},{name:"核能",bits:1,pick:0,gen:0,share:0},{name:"抽蓄水力",bits:8,pick:6,gen:41,share:1.7},{name:"電池儲能",bits:8,pick:7,gen:7,share:.3}]},WT=[{k:"lead",big:{num:6,den:6},bigCap:"個需求量，CGA 的綜合分數都最低",text:"177 位元、6 個需求量（2,524～3,250 億度），四個求解器各跑 50 次、取最好的一次比較：每個需求量都是 CGA 的綜合分數最低，比第二名低 2.0%～3.6%。",pending:"",chart:{kind:"line",x:[2524,2650,2800,2950,3100,3250],xLabel:"需求量（億度）",yLabel:"綜合分數（越低越好）",hi:"CGA",rows:[{id:"CGA",name:"CGA",color:"--solver-cga",y:[.6072,.6572,.7228,.7817,.8369,.8968]},{id:"Greedy",name:"Greedy",color:"--solver-greedy",y:[.6324,.6837,.7529,.8074,.8722,.9263]},{id:"SA",name:"SA",color:"--solver-sa",y:[.6225,.6817,.7412,.7994,.8703,.9283]},{id:"SQA",name:"SQA",color:"--solver-sqa",y:[.6254,.677,.743,.8012,.868,.915]}]},src:["multiD_ALL_20260419_224832.csv"]},{k:"slack",big:{num:0,den:null},bigCap:"個違規",text:"加上 bounded-slack 之後，四個求解器在 6 個需求量取最好的一次，都沒有違反任何限制，總發電量也都落在需求 ±50 億度以內。",pending:"",chart:null,src:["multiD_ALL_20260419_224832.csv"]},{k:"qaoa",big:null,bigCap:"",text:"24 位元縮小版（6 個需求量，數值縮小 100 倍）：QAOA（Qiskit Aer）在每個需求量都找到合法解，但綜合分數比該需求量最好的結果高 1.6%～5.5%。",pending:"",gapVsBest:[3.3,3.1,5.5,4.3,2.1,1.6],chart:{kind:"gap",cap:"QAOA 比最好的結果高多少（%）",rows:[{name:"2,000",v:3.3},{name:"2,200",v:3.1},{name:"2,400",v:5.5},{name:"2,600",v:4.3},{name:"2,800",v:2.1},{name:"3,000",v:1.6}]},src:["multiD_ALL_20260424_022244.csv"]}],XT="目前的量子演算法在這個規模，和古典方法還有差距。",$T={max:50,anchor:2524,strict:990,band:10113917,rows:[{id:"CGA",name:"CGA",color:"--solver-cga",dev:[-46.6,-49.9,-46.7,-43.3,-49.9,-49.8],D:[2524,2650,2800,2950,3100,3250]},{id:"Greedy",name:"Greedy",color:"--solver-greedy",dev:[.1,0,0,.1,0,0],D:[2524,2650,2800,2950,3100,3250]},{id:"SA",name:"SA",color:"--solver-sa",dev:[-.1,-.1,-.1,.1,-.1,0],D:[2524,2650,2800,2950,3100,3250]},{id:"SQA",name:"SQA",color:"--solver-sqa",dev:[.1,0,0,.1,.1,.1],D:[2524,2650,2800,2950,3100,3250]}]},ko={dispatch:GT,findings:WT,summary:XT,slack:$T},YT={燃煤:"--e-coal",燃氣:"--e-gas",再生能源:"--e-wind",燃油:"--e-oil",汽電共生:"--e-cogen",核能:"--e-nuclear",抽蓄水力:"--e-hydro",電池儲能:"--e-solar"},us=ko.dispatch.rows.map(i=>({name:i.name,share:i.share,tiles:i.bits,pick:i.pick,gen:i.gen,color:YT[i.name]||"--text-2"})),P_=ko.dispatch.slack,qT=Math.max(...us.map(i=>i.share))||1,ur=177,ZT=12,KT=ur*ZT,Oe=4e3,lf=5,sm=32,to=15,Wl=.105,Qo=.078,Hu=2.4,Vu=.175,ta=.06,JT=.085,Xl=-.95,pa=i=>i<0?0:i>1?1:i,ma=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,ea=(i,t,e)=>ma(pa((i-t)/(e-t))),oe=(i,t,e)=>i+(t-i)*e;function jT(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Vi(i){return new Se(getComputedStyle(document.documentElement).getPropertyValue(i).trim())}const QT=`
  attribute vec3 color;
  attribute float aSize;
  attribute float aAlpha;
  attribute float aRand;
  uniform float uTime, uPR, uTw, uVis;
  varying vec3 vColor;
  varying float vA;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 1.0 + uTw * 0.5 * sin(uTime * (1.3 + aRand * 2.6) + aRand * 47.0);
    // 點的範圍放大，外圈留給光暈
    gl_PointSize = aSize * 2.4 * uPR * (${lf.toFixed(1)} / -mv.z) * mix(1.0, tw, 0.6);
    vColor = color;
    vA = aAlpha * mix(1.0, tw, 0.8) * uVis;
  }`,tb=`
  uniform float uHalo;
  varying vec3 vColor;
  varying float vA;
  void main() {
    // 實心核心＋很淡的外圈光暈（只在粒子周圍，不會把背景染灰）
    float d = length(gl_PointCoord - 0.5);
    float core = smoothstep(0.22, 0.04, d);
    float halo = pow(1.0 - smoothstep(0.0, 0.5, d), 2.2) * uHalo;
    float a = (core + halo) * vA;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function eb(i,{reduced:t=!1,light:e=!1,maxParticles:n=0}={}){const r=new sT({canvas:i,antialias:!1,alpha:!0,powerPreference:"high-performance"});let s=Math.min(window.devicePixelRatio||1,1.5);r.setPixelRatio(s);const o={bg:Vi("--bg"),accent:Vi("--accent"),quantum:Vi("--quantum"),text:Vi("--text"),text2:Vi("--text-2"),sBg:Vi("--stage-bg"),sAccent:Vi("--stage-accent"),sText:Vi("--stage-text"),sText2:Vi("--stage-text-2"),sQuantum:Vi("--stage-sqa")};r.setClearColor(0,0),r.autoClear=!1;const a=e?{acc:o.sAccent,dim:o.sText2,q:o.sQuantum,bg:o.sBg,line:o.sText}:{acc:o.accent,dim:o.text2,q:o.quantum,bg:o.bg,line:o.text},l=new Wp,c=new Mi(sm,1,.1,50);c.position.set(0,0,lf);const u=jT(177),d=new Float32Array(Oe*3),h=new Float32Array(Oe),f=Math.PI*(3-Math.sqrt(5));for(let q=0;q<Oe;q++){const tt=1-q/(Oe-1)*2,xt=Math.sqrt(1-tt*tt),ut=f*q;d.set([Math.cos(ut)*xt,tt,Math.sin(ut)*xt],q*3),h[q]=u()}for(let q=Oe-1;q>0;q--){const tt=Math.floor(u()*(q+1));for(let xt=0;xt<3;xt++){const ut=d[q*3+xt];d[q*3+xt]=d[tt*3+xt],d[tt*3+xt]=ut}}const g=new Int16Array(Oe),_=new Float32Array(Oe),m=new Float32Array(Oe),p=new Float32Array(Oe*3);for(let q=0;q<Oe;q++){if(q<KT){const ut=q%ur,Pt=Math.floor(q/ur),Dt=Pt%4,Ht=Math.floor(Pt/4);g[q]=ut,_[q]=(Dt-1.5)/3+(u()-.5)*.04,m[q]=(Ht-1)/2+(u()-.5)*.04}else g[q]=-1;const tt=u()*Math.PI*2,xt=Math.sqrt(u())*.3;p.set([Math.cos(tt)*xt,(u()-.5)*.06,Math.sin(tt)*xt],q*3)}const M=[];for(let q=0;q<ur;q++){const tt=q%to,xt=Math.floor(q/to);M.push({b0:u()<.5?0:1,gx:(tt-(to-1)/2)*Wl,gy:((Math.ceil(ur/to)-1)/2-xt)*Wl,rest:.3+u()*.68,phi:0,rate:.6+u()*1.5,fin:u()<.45?1:0})}const S=M.map((q,tt)=>tt).sort((q,tt)=>M[tt].gy-M[q].gy||M[q].gx-M[tt].gx),v=us.map((q,tt)=>a.acc.clone().lerp(a.dim,tt/(us.length-1)));let R=0;us.forEach((q,tt)=>{const xt=S.slice(R,R+q.tiles).sort((Dt,Ht)=>M[Dt].gx-M[Ht].gx);R+=q.tiles;const ut=(3.5-tt)*Vu,Pt=q.share/qT*Hu;xt.forEach((Dt,Ht)=>Object.assign(M[Dt],{k:tt,d:Ht/q.tiles,bx:Xl+ta/2+Math.floor(Ht/2)*ta,by:ut+(Ht%2-.5)*ta,rx:Xl+(Ht+.5)*Pt/q.tiles,rw:Pt/q.tiles,ry:ut}))}),S.slice(R).forEach((q,tt)=>Object.assign(M[q],{k:us.length,slack:!0,d:tt/P_,bx:M[q].gx,by:M[q].gy,rx:M[q].gx,rw:0,ry:M[q].gy}));const T=new di,E=new Float32Array(Oe*3),A=new Float32Array(Oe*3),x=new Float32Array(Oe),y=new Float32Array(Oe);T.setAttribute("position",new Cn(E,3).setUsage(ml)),T.setAttribute("color",new Cn(A,3).setUsage(ml)),T.setAttribute("aSize",new Cn(x,1).setUsage(ml)),T.setAttribute("aAlpha",new Cn(y,1).setUsage(ml)),T.setAttribute("aRand",new Cn(h,1));const L=new Er({uniforms:{uTime:{value:0},uPR:{value:s},uTw:{value:t?0:1},uHalo:{value:e?0:.22},uVis:{value:1}},vertexShader:QT,fragmentShader:tb,transparent:!0,depthWrite:!1,blending:e?Es:_h}),D=new uT(T,L);D.frustumCulled=!1,l.add(D);const F=new Float32Array(Oe*3);for(let q=0;q<Oe;q++){const tt=h[q]<.2?a.q:a.acc;F.set([tt.r,tt.g,tt.b],q*3)}const U=new Float32Array(Oe*3);for(let q=0;q<Oe;q++){const tt=h[q]<.4?o.text:o.accent;U.set([tt.r,tt.g,tt.b],q*3)}const N=o.text.clone(),z=new Se,X=(()=>{const xt=new w_;return xt.moveTo(-.5+.11,-.5),xt.lineTo(.5-.11,-.5),xt.quadraticCurveTo(.5,-.5,.5,-.5+.11),xt.lineTo(.5,.5-.11),xt.quadraticCurveTo(.5,.5,.5-.11,.5),xt.lineTo(-.5+.11,.5),xt.quadraticCurveTo(-.5,.5,-.5,.5-.11),xt.lineTo(-.5,-.5+.11),xt.quadraticCurveTo(-.5,-.5,-.5+.11,-.5),new Qf(xt,3)})(),O=new wc({transparent:!0,opacity:0,side:Yi,depthWrite:!1}),et=new lT(X,O,ur);et.frustumCulled=!1,et.visible=!1;const P=a.acc.clone(),$=a.bg.clone().lerp(a.dim,.42);for(let q=0;q<ur;q++)et.setColorAt(q,$);l.add(et);const st=new Dn,Tt=new da,k=new S_({color:a.line,transparent:!0,opacity:.12,depthWrite:!1}),Q=(q,tt)=>{const xt=[];for(let Pt=0;Pt<=96;Pt++){const Dt=Pt/96*Math.PI*2;xt.push(new Z(Math.cos(Dt),0,Math.sin(Dt)))}const ut=new Kp(new di().setFromPoints(xt),k);return ut.rotation.set(q,tt,0),ut};Tt.add(Q(0,0),Q(Math.PI/2,0),Q(Math.PI/2,Math.PI/2));const ht=k.clone(),rt=new Kp(new di().setFromPoints([new Z(0,-1.18,0),new Z(0,1.18,0)]),ht);l.add(Tt,rt);const V={x:0,y:0,on:!1},nt=new Float32Array(Oe*3),ct=new Float32Array(Oe*3),ft={yaw:.4,pitch:-.25,spin:.4};let mt=1,gt=1,B=1,Zt=1,Bt=1,G=1;const Ct={hero:null,ch3:null};function te(q){const tt=Ct[q]||{x0:mt*.55,y0:80,x1:mt-40,y1:gt-40},xt=(tt.x0/mt-.5)*Bt,ut=(tt.x1/mt-.5)*Bt,Pt=(.5-tt.y1/gt)*Zt,Dt=(.5-tt.y0/gt)*Zt;return{cx:(xt+ut)/2,cy:(Pt+Dt)/2,w:Math.max(.1,ut-xt),h:Math.max(.1,Dt-Pt)}}let Nt=0;const C=new Z,b=new Fo,J=new Qi,lt=new Pe,Y={heroC:[0,0],R:1,poleC:[0,0],R2:1,gs:1,gc:[0,0],bs:1,bc:[0,0]};function ot(){const q=te("hero");Y.R=Math.min(Zt*.23,q.w*.42,q.h*.42),Y.heroC=[q.cx,q.cy];const tt=te("ch3");Y.R2=Math.min(Zt*.23,tt.h*.36,tt.w*.42),Y.poleC=[tt.cx,tt.cy],Y.gs=Math.min(tt.w*.94/(to*Wl),tt.h*.9/(Math.ceil(ur/to)*Wl)),Y.gc=[tt.cx,tt.cy];const xt=Hu+.55,ut=8*Vu;Y.bs=Math.min(tt.w*.94/xt,tt.h*.9/ut),Y.bc=[tt.cx-Y.bs*(Xl+Hu/2-.27),tt.cy]}let Mt=!1;function yt(q,tt,xt=1,ut=!1,Pt=null,Dt=1){const Ht=e?pa(Dt):1;L.uniforms.uVis.value=xt,Mt&&(tt=0),Nt+=tt;const Ae=!t;L.uniforms.uTime.value=Nt;const ee=ea(q,.12,.25),Me=ea(q,.3,.4),De=Ae?1-ea(q,.44,.58):0,xe=ea(q,.71,.79);L.uniforms.uTw.value=Ae?oe(1,0,Me):0;const Ee=pa((Me-.6)/.4);if(_t.level===0&&!e&&(L.uniforms.uHalo.value=oe(.22,.04,ee)),Ae){ft.spin+=tt*.07;const Ft=ft.spin+(V.on?V.x*.55:0),Rt=-.25+(V.on?-V.y*.35:0),ce=1-Math.pow(.04,tt);ft.yaw=oe(ft.yaw,Ft,ce),ft.pitch=oe(ft.pitch,Rt,ce)}b.setFromEuler(J.set(ft.pitch,ft.yaw,0));const le=lt.makeRotationFromQuaternion(b).elements,mn=ma(ee);let be=ut?Y.poleC:Y.heroC,un=ut?Y.R2:Y.R;Pt&&(be=[(Pt.cx/mt-.5)*Bt,(.5-Pt.cy/gt)*Zt],un=Pt.r*G);const w=Pt?Pt.a:1,H=[oe(be[0],Y.poleC[0],mn),oe(be[1],Y.poleC[1],mn)],K=oe(un,Y.R2,mn);Tt.position.set(H[0],H[1],0),Tt.scale.setScalar(K),Tt.quaternion.copy(b),e&&k.color.copy(z.copy(N).lerp(a.line,Ht)),k.opacity=(e?oe(.22,.12,Ht):.12)*(1-ee)*xt,Tt.visible=k.opacity>.003,rt.position.set(Y.poleC[0],Y.poleC[1],0),rt.scale.setScalar(Y.R2),ht.opacity=.16*ee*(1-Me)*xt,rt.visible=ht.opacity>.003;const j=V.x*(Bt/2),W=V.y*(Zt/2),pt=(1-ee)*(Pt?Pt.push?1:0:ut?0:1),vt=.5*K,At=22,It=48,qt=Math.pow(.86,tt*60),jt=q>.41&&q<.62;for(const Ft of M){if(!jt)q<=.41&&(Ft.phi=Ft.rest);else if(!Ae)Ft.phi=Ft.rest+(q>=.5?Ft.fin:0);else{const zt=Ft.phi%1<.28;(De>0||zt)&&(Ft.phi+=tt*(zt?Math.max(Ft.rate*De*2.2,2.4):Ft.rate*De*2.2),De<=0&&zt&&Ft.phi%1>=.28&&(Ft.phi=Math.floor(Ft.phi)+.28))}const Rt=Math.floor(Ft.phi),ce=Ft.phi-Rt,pe=ce<.28?ma(ce/.28):1;Ft.ang=Math.PI*(Rt-1+pe),Ft.bit=Ft.b0^Math.round(Ft.ang/Math.PI)&1,Ft.lift=ce<.28&&De>0?Math.sin(pe*Math.PI):0}const Ot=a.acc,Qt=a.dim;for(let Ft=0;Ft<Oe;Ft++){const Rt=Ft*3,ce=d[Rt],pe=d[Rt+1],zt=d[Rt+2];let Ge=(le[0]*ce+le[4]*pe+le[8]*zt)*K+H[0],re=(le[1]*ce+le[5]*pe+le[9]*zt)*K+H[1],$e=(le[2]*ce+le[6]*pe+le[10]*zt)*K;if(Ae&&pt>.01){if(V.on){const se=Ge-j,zo=re-W,tl=se*se+zo*zo;if(tl<vt*vt){const Ho=Math.sqrt(tl)+1e-4,Vo=(1-Ho/vt)**2*At;ct[Rt]+=se/Ho*Vo*tt,ct[Rt+1]+=zo/Ho*Vo*tt,ct[Rt+2]+=Vo*.4*tt}}for(let se=0;se<3;se++)ct[Rt+se]=(ct[Rt+se]-nt[Rt+se]*It*tt)*qt,nt[Rt+se]+=ct[Rt+se]*tt}else if(nt[Rt]||nt[Rt+1]||nt[Rt+2])for(let se=0;se<3;se++)nt[Rt+se]*=.9,ct[Rt+se]=0;Ge+=nt[Rt]*pt,re+=nt[Rt+1]*pt,$e+=nt[Rt+2]*pt;const nr=g[Ft],Ue=ma(pa((q-.12-h[Ft]*.04)/.13));let Un=F[Rt],_e=F[Rt+1],Ke=F[Rt+2],Hi=2.1,Fe=.9;Ht<1&&(Un=oe(U[Rt],Un,Ht),_e=oe(U[Rt+1],_e,Ht),Ke=oe(U[Rt+2],Ke,Ht));const Pi=K>0?Math.max(-1,Math.min(1,$e/K)):0,Li=1-Ue;if(Hi*=1+.42*Pi*Li,Fe*=oe(1,(.3+.7*(Pi*.5+.5))*w,Li),nr<0)Ge=oe(Ge,Ge*1.6,Ue),re=oe(re,re*1.6,Ue),Fe=.9*(1-Ue);else{const se=M[nr],zo=se.b0===0?1:-1,tl=Y.poleC[0]+p[Rt]*Y.R2,Ho=Y.poleC[1]+zo*Y.R2*(1+p[Rt+1]),Vo=p[Rt+2]*Y.R2;Ge=oe(Ge,tl,Ue),re=oe(re,Ho,Ue),$e=oe($e,Vo,Ue);const Wc=se.b0?Ot:Qt;if(Un=oe(Un,Wc.r,Ue),_e=oe(_e,Wc.g,Ue),Ke=oe(Ke,Wc.b,Ue),Fe=oe(Fe,se.b0?.6:.32,Ue),Me>0){const G_=Math.cos(se.ang),W_=Math.sin(se.ang),ld=_[Ft]*Qo,Xc=m[Ft]*Qo,X_=Y.gc[0]+Y.gs*(se.gx+ld),$_=Y.gc[1]+Y.gs*(se.gy+Xc*G_),Y_=Y.gs*(Xc*W_+se.lift*.05),Tr=ma(pa((Me-.25*(1-h[Ft]))/.75));Ge=oe(Ge,X_,Tr),re=oe(re,$_,Tr),$e=oe($e,Y_,Tr);const $c=se.bit?Ot:Qt;Un=oe(Un,$c.r,Tr),_e=oe(_e,$c.g,Tr),Ke=oe(Ke,$c.b,Tr),Hi=oe(Hi,2.4,Tr),Fe=oe(Fe,se.bit?.95:.38,Tr)*(1-Ee);const Di=ea(q,.6+se.k*.005+se.d*.03,.68+se.k*.005+se.d*.03);if(Di>0&&se.slack)Fe=oe(Fe,0,Di);else if(Di>0){const q_=Y.bc[0]+Y.bs*(oe(se.bx,se.rx,xe)+ld/Qo*oe(ta*.8,se.rw,xe)),Z_=Y.bc[1]+Y.bs*(oe(se.by,se.ry,xe)+Xc/Qo*oe(ta*.8,JT,xe)),K_=Math.sin(Di*Math.PI)*.25;Ge=oe(Ge,q_,Di),re=oe(re,Z_,Di),$e=oe($e,K_,Di);const Yc=v[se.k];Un=oe(Un,Yc.r,Di),_e=oe(_e,Yc.g,Di),Ke=oe(Ke,Yc.b,Di),Fe=oe(Fe,se.rw>5e-4?.9:.9*(1-xe),Di)}}}E[Rt]=Ge,E[Rt+1]=re,E[Rt+2]=$e,A[Rt]=Un,A[Rt+1]=_e,A[Rt+2]=Ke,x[Ft]=Hi,y[Ft]=Fe}if(et.visible=Ee>.001&&xt>.001,et.visible){O.opacity=Ee*xt;const Ft=Qo*Y.gs;for(let Rt=0;Rt<ur;Rt++){const ce=M[Rt];st.position.set(Y.gc[0]+Y.gs*ce.gx,Y.gc[1]+Y.gs*ce.gy,Y.gs*ce.lift*.05),st.rotation.set(ce.ang,0,0),st.scale.set(Ft,Ft,1),st.updateMatrix(),et.setMatrixAt(Rt,st.matrix),et.setColorAt(Rt,ce.bit?P:$)}et.instanceMatrix.needsUpdate=!0,et.instanceColor.needsUpdate=!0}T.attributes.position.needsUpdate=!0,T.attributes.color.needsUpdate=!0,T.attributes.aSize.needsUpdate=!0,T.attributes.aAlpha.needsUpdate=!0}const Et=new Wp,Kt=new m_(-.5,.5,.5,-.5,0,1);let dt=null,St=null;const Vt=new wc({toneMapped:!1,transparent:!0});Et.add(new Ai(new Qa(1,1),Vt));const Gt=new Se,Ut=q=>{const tt=Math.max(0,q.left),xt=Math.min(mt,q.right),ut=Math.max(0,q.top),Pt=Math.min(gt,q.bottom);return xt>tt&&Pt>ut?[tt,gt-Pt,xt-tt,Pt-ut]:null};function ie({panel:q=null,pv:tt=null,particles:xt=!1}={}){r.setScissorTest(!1),r.setViewport(0,0,mt,gt),r.setClearColor(0,0),r.clear();const ut=q&&Ut(q.rect);ut&&(r.setScissorTest(!0),r.setScissor(...ut),r.setClearColor(Gt.set(q.color),1),r.clear(),r.setClearColor(0,0));const Pt=tt&&Ut(tt.rect);Pt&&(St!==tt.canvas&&(dt?.dispose(),dt=new hT(tt.canvas),dt.colorSpace=ri,dt.minFilter=Bi,dt.generateMipmaps=!1,Vt.map=dt,Vt.needsUpdate=!0,St=tt.canvas),tt.dirty&&(dt.needsUpdate=!0),r.setViewport(tt.rect.left,gt-tt.rect.bottom,tt.rect.width,tt.rect.height),r.setScissorTest(!0),r.setScissor(...Pt),r.render(Et,Kt),r.setViewport(0,0,mt,gt)),r.setScissorTest(!1),xt&&r.render(l,c)}const $t=(q,tt)=>(C.set(q,tt,0).project(c),{x:(C.x*.5+.5)*mt,y:(-C.y*.5+.5)*gt});function me(){return[$t(Y.poleC[0]+Y.R2*.42,Y.poleC[1]+Y.R2*1.1),$t(Y.poleC[0]+Y.R2*.42,Y.poleC[1]-Y.R2*1.1)]}function I(){return us.map((q,tt)=>$t(Y.bc[0]+Y.bs*(Xl-.05),Y.bc[1]+Y.bs*((3.5-tt)*Vu)))}function bt(q,tt,xt){const ut=i.getBoundingClientRect();V.x=(q-ut.left)/ut.width*2-1,V.y=-((tt-ut.top)/ut.height*2-1),V.on=xt}function it(){mt=i.clientWidth||window.innerWidth,gt=i.clientHeight||window.innerHeight,B=mt/gt,c.aspect=B,c.updateProjectionMatrix(),Zt=2*lf*Math.tan($x.degToRad(sm/2)),Bt=Zt*B,G=Bt/mt,r.setSize(mt,gt,!1),L.uniforms.uPR.value=s,ot()}const at=Math.min(Oe,n||Oe),_t={level:0,count:at};at<Oe&&T.setDrawRange(0,at);function wt(){_t.level++,_t.level===1?L.uniforms.uHalo.value=0:_t.level===2?(_t.count=Math.min(at,3e3),T.setDrawRange(0,_t.count)):_t.level===3&&(_t.count=2e3,T.setDrawRange(0,2e3),s=1,r.setPixelRatio(1),it())}it();function Yt(q,tt){Ct.hero=q,Ct.ch3=tt,ot()}const ge=(q,tt)=>({cx:(q[0]/Bt+.5)*mt,cy:(.5-q[1]/Zt)*gt,r:tt/G});function Ne(){return{hero:ge(Y.heroC,Y.R),ch3:ge(Y.poleC,Y.R2)}}return{update:yt,render:ie,resize:it,setPointer:bt,setRegions:Yt,ballDefaults:Ne,polePoints:me,labelPoints:I,degrade:wt,quality:_t,setPaused:q=>Mt=q}}const nb=[{id:"CGA",name:"CGA",type:"GPU 退火（伺服器）",desc:"把完整的 177 位元 QUBO 送到 GPU 退火伺服器，大量退火後取能量最低的樣本。"},{id:"Greedy",name:"Greedy",type:"古典啟發式",desc:"每次只調整一種電源，直到任何單一調整都無法再降低能量。"},{id:"SA",name:"SA",type:"模擬退火",desc:"單一搜尋鏈；變差時依溫度以機率接受，溫度逐步下降。"},{id:"SQA",name:"SQA",type:"模擬量子退火",desc:"多個副本連成環，橫向場減弱後，副本收攏成同一個解。"}],eo=(i,t,e)=>i<t?t:i>e?e:i,om=(i,t,e)=>i+(t-i)*e,Nn=Math.random,ib=[[-.48,.34,1,.2],[.42,-.36,.78,.2],[.3,.46,.62,.16],[-.34,-.48,.58,.17],[.62,.12,.4,.13]];function lr(i,t){let e=.18*(i*i+t*t);for(const[n,r,s,o]of ib)e-=s*Math.exp(-((i-n)**2+(t-r)**2)/(2*o*o));return e}function rb(i,{reduced:t=!1}={}){const e=document.createElement("canvas"),n=e.getContext("2d"),r=getComputedStyle(document.documentElement),s=$=>r.getPropertyValue($).trim(),o={surface:s("--surface"),hair:s("--hair"),text:s("--text"),text2:s("--text-2"),accent:s("--accent"),quantum:s("--quantum")};let a=1,l=1,c=1,u=null,d="SA",h=null,f=0,g="";const _=[],m=$=>($*.5+.5)*a,p=$=>(-$*.5+.5)*l;function M(){u=document.createElement("canvas"),u.width=a*c,u.height=l*c;const $=u.getContext("2d");$.scale(c,c);const st=90,Tt=[];let k=1/0,Q=-1/0;for(let rt=0;rt<=st;rt++){Tt.push([]);for(let V=0;V<=st;V++){const nt=lr(-1+2*V/st,1-2*rt/st);Tt[rt].push(nt),k=Math.min(k,nt),Q=Math.max(Q,nt)}}const ht=14;for(let rt=1;rt<ht;rt++){const V=k+(Q-k)*rt/ht,nt=1-rt/ht;$.strokeStyle=o.text,$.globalAlpha=.05+.13*nt*nt,$.lineWidth=Math.max(1,Math.min(2,Math.min(a,l)/320)),$.beginPath();for(let ct=0;ct<st;ct++)for(let ft=0;ft<st;ft++){const mt=Tt[ct][ft],gt=Tt[ct][ft+1],B=Tt[ct+1][ft+1],Zt=Tt[ct+1][ft],Bt=(mt>V?8:0)|(gt>V?4:0)|(B>V?2:0)|(Zt>V?1:0);if(Bt===0||Bt===15)continue;const G=ft/st*a,Ct=ct/st*l,te=a/st,Nt=l/st,C={t:[G+te*((V-mt)/(gt-mt)),Ct],r:[G+te,Ct+Nt*((V-gt)/(B-gt))],b:[G+te*((V-Zt)/(B-Zt)),Ct+Nt],l:[G,Ct+Nt*((V-mt)/(Zt-mt))]},b={1:["l","b"],2:["b","r"],3:["l","r"],4:["t","r"],5:["l","t","b","r"],6:["t","b"],7:["l","t"],8:["l","t"],9:["t","b"],10:["t","r","l","b"],11:["t","r"],12:["l","r"],13:["b","r"],14:["l","b"]}[Bt];for(let J=0;J<b.length;J+=2)$.moveTo(...C[b[J]]),$.lineTo(...C[b[J+1]])}$.stroke()}$.globalAlpha=1}const S=()=>[Nn()*1.7-.85,Nn()*1.7-.85];function v(){if(f=performance.now(),d==="Greedy"){const $=S();h={cur:$,path:[$],old:[],nextAt:0,holdUntil:0}}else if(d==="SA"){const[$,st]=S();h={u:$,v:st,trail:[[$,st]],rej:[],step:0,T:1}}else d==="SQA"?h={b:Array.from({length:4},S),step:0}:h={ch:Array.from({length:24},()=>{const[$,st]=S();return{u:$,v:st}}),T:1}}const R=5600;function T($){const st=$-f,Tt=st%R/R;if(st>R&&d!=="Greedy"){v();return}if(d==="Greedy"){if($<h.holdUntil)return;if($>=h.nextAt){const[k,Q]=h.cur;let ht=[k,Q],rt=lr(k,Q);for(const V of[0,1])for(let nt=0;nt<=80;nt++){const ct=-1+nt/40,ft=V?k:ct,mt=V?ct:Q,gt=lr(ft,mt);gt<rt-1e-6&&(rt=gt,ht=[ft,mt])}if(ht[0]===k&&ht[1]===Q)h.old.push(h.path.slice()),h.old.length>4&&h.old.shift(),h.cur=S(),h.path=[h.cur],h.holdUntil=$+700;else{const V=Math.abs(ht[0]-k)>1e-9?[ht[0],Q]:ht;h.cur=V,h.path.push(V)}h.nextAt=$+420}g=`STEP ${h.path.length}  單一座標`}else if(d==="SA"){h.T=Math.pow(.01,Tt);for(let k=0;k<3;k++){const Q=Nn()<.5,ht=(Nn()<.5?-1:1)*(.02+Nn()*.08),rt=Q?eo(h.u+ht,-1,1):h.u,V=Q?h.v:eo(h.v+ht,-1,1),nt=lr(rt,V)-lr(h.u,h.v);nt<0||Nn()<Math.exp(-nt/(h.T*.3))?(h.u=rt,h.v=V,h.trail.push([rt,V]),h.trail.length>90&&h.trail.shift()):Nn()<.3&&h.rej.push({u:rt,v:V,l:1}),h.step++}g=`T ${h.T.toFixed(3)}  STEP ${h.step}`}else if(d==="SQA"){const k=Tt,Q=om(1,.02,k),ht=om(3,.01,k),rt=h.b.length,V=-.5*Q*rt*Math.log(Math.max(Math.tanh(ht/(rt*Q)),1e-12)),nt=(ct,ft)=>-Math.exp(-((ct[0]-ft[0])**2+(ct[1]-ft[1])**2)/.2);for(let ct=0;ct<2;ct++)for(let ft=0;ft<rt;ft++){const mt=h.b[ft],gt=h.b[(ft+rt-1)%rt],B=h.b[(ft+1)%rt],Zt=Nn()<.5,Bt=(Nn()<.5?-1:1)*(.02+Nn()*.08),G=Zt?[eo(mt[0]+Bt,-1,1),mt[1]]:[mt[0],eo(mt[1]+Bt,-1,1)],Ct=(lr(G[0],G[1])-lr(mt[0],mt[1]))*4/rt+V*(nt(G,gt)+nt(G,B)-nt(mt,gt)-nt(mt,B));(Ct<0||Nn()<Math.exp(-Ct/Math.max(Q,1e-9)))&&(h.b[ft]=G)}g=`Γ ${ht.toFixed(2)}  T ${Q.toFixed(2)}`}else{h.T=Math.pow(.01,Tt);for(const k of h.ch){const Q=Nn()<.5,ht=(Nn()<.5?-1:1)*(.02+Nn()*.08),rt=Q?eo(k.u+ht,-1,1):k.u,V=Q?k.v:eo(k.v+ht,-1,1),nt=lr(rt,V)-lr(k.u,k.v);(nt<0||Nn()<Math.exp(-nt/(h.T*.3)))&&(k.u=rt,k.v=V)}g=`24 CHAINS  T ${h.T.toFixed(3)}`}}const E=()=>Math.max(1,Math.min(2,Math.min(a,l)/320)),A=($,st,Tt,k,Q)=>{n.globalAlpha=Q,n.fillStyle=k,n.beginPath(),n.arc(m($),p(st),Tt*E(),0,7),n.fill()},x=($,st,Tt,k,Q)=>{n.globalAlpha=Q,n.strokeStyle=k,n.lineWidth=E(),n.beginPath(),n.arc(m($),p(st),Tt*E(),0,7),n.stroke()},y=($,st,Tt,k=1)=>{$.length<2||(n.globalAlpha=Tt,n.strokeStyle=st,n.lineWidth=k*E(),n.beginPath(),$.forEach((Q,ht)=>ht?n.lineTo(m(Q[0]),p(Q[1])):n.moveTo(m(Q[0]),p(Q[1]))),n.stroke())};function L(){n.setTransform(c,0,0,c,0,0),n.clearRect(0,0,a,l),n.save(),n.beginPath(),n.roundRect(0,0,a,l,16),n.clip(),n.globalAlpha=1,n.fillStyle=o.surface,n.fillRect(0,0,a,l),u&&n.drawImage(u,0,0,a,l);const $=o.accent;d==="Greedy"?(h.old.forEach(st=>y(st,o.text2,.35)),y(h.path,$,.9,1.5),h.path.forEach(st=>A(st[0],st[1],2,$,.7)),A(h.cur[0],h.cur[1],4.5,$,1)):d==="SA"?(y(h.trail,$,.45,1.2),h.rej.forEach(st=>{x(st.u,st.v,3,o.text2,.5*st.l),st.l-=.04}),h.rej=h.rej.filter(st=>st.l>0),A(h.u,h.v,4.5,$,1)):d==="SQA"?(y([...h.b,h.b[0]],o.quantum,.55,1.2),h.b.forEach(st=>A(st[0],st[1],4,o.quantum,.95))):h.ch.forEach(st=>A(st.u,st.v,3,$,.55+.4*(1-h.T))),n.globalAlpha=1,n.restore()}let D=!1,F=!1,U=!0,N=0;function z($){if(!D||t&&!U)return!1;if(!t&&!F)T($);else if(F&&(f+=N?$-N:0,!U))return N=$,!1;return N=$,L(),_.forEach(st=>st(g)),U=!1,!0}const X=()=>{U=!0};function O(){const $=i.getBoundingClientRect();c=Math.min(window.devicePixelRatio||1,1.5),a=Math.max(1,Math.round($.width)),l=Math.max(1,Math.round($.height)),e.width=Math.round(a*c),e.height=Math.round(l*c),M(),X()}function et(){if(t){f=performance.now();for(let $=0,st=200;$<st;$++)T(f+$/st*R*.98)}}function P($){$===d&&h||(d=$,v(),et(),X())}return new IntersectionObserver(([$])=>{D=$.isIntersecting,X()}).observe(i),new ResizeObserver(O).observe(i),v(),{canvas:e,holder:i,tick:z,setSolver:P,get visible(){return D},onInfo:$=>_.push($),setPaused:$=>{F=$,X()}}}const nn=i=>getComputedStyle(document.documentElement).getPropertyValue(i).trim();function bn(i,t){for(const e in t)t[e]!=null&&t[e]!==""&&i.style.setProperty(e,String(t[e]));return i}function L_(i,{key:t=!1}={}){const e={surface:nn("--surface"),hair:nn("--hair"),side:nn("--slab-side"),shadow:nn("--slab-shadow"),edge:nn("--slab-edge"),accent:nn("--accent"),text:nn("--text"),text2:nn("--text-2")};return i.querySelectorAll(":scope > rect.sh").forEach(n=>bn(n,{fill:e.shadow})),i.querySelectorAll(":scope > rect.side").forEach(n=>bn(n,{fill:e.side,stroke:e.hair,"stroke-width":1})),i.querySelectorAll(":scope > g").forEach(n=>{const r=n.classList.contains("lit");n.querySelectorAll("rect.face").forEach(s=>bn(s,r?t?{fill:e.accent,"fill-opacity":.12,stroke:e.accent,"stroke-opacity":1,"stroke-width":1}:{fill:e.surface,stroke:e.accent,"stroke-opacity":.7,"stroke-width":1}:{fill:e.surface,stroke:e.hair,"stroke-width":1})),n.querySelectorAll("path.edge-top").forEach(s=>bn(s,r?{fill:"none",stroke:e.accent,"stroke-opacity":.9}:{fill:"none",stroke:e.edge})),n.querySelectorAll("text").forEach(s=>bn(s,{fill:r?t&&s.classList.contains("big")?e.accent:s.classList.contains("mono")||s.classList.contains("subt")?e.text2:e.text:e.text2}))}),e}function D_(i,t,{cls:e=""}={}){const n=nn("--text"),r=nn("--accent"),s=nn("--warn");i&&bn(i,{fill:"none",stroke:n,"stroke-opacity":.14,"stroke-width":1}),t&&bn(t,e.includes("tn")?{fill:"none",stroke:s,"stroke-opacity":.8,"stroke-width":1.4}:{fill:"none",stroke:r,"stroke-opacity":e.includes("dn")?.8:.55,"stroke-width":1})}const sb="http://www.w3.org/2000/svg",gn=(i,t={},e)=>{const n=document.createElementNS(sb,i);for(const r in t)n.setAttribute(r,t[r]);return e&&e.appendChild(n),n},ob=i=>i<0?0:i>1?1:i,na=(i,t,e)=>ob((i-t)/(e-t)),lc=[["CGA","CGA"],["Greedy","Greedy"],["SA","SA"],["SQA","SQA"]],ia=lc.length;function ab(i,{sources:t,reduced:e=!1}){const n=getComputedStyle(document.documentElement);let r=1,s=1,o=[],a=[],l=0,c=1,u=!1,d=!1,h=0,f=0,g=0;function _(T,E,A,x,y,L,D={}){const F=gn("g",{class:"nd"+(D.hub?" hub":""),transform:`translate(${E-x/2},${A-y/2})`},T);D.key&&(F.dataset.k=D.key);const U=Math.min(8,y/2);gn("rect",{class:"sh",x:2,y:9,width:x-4,height:y,rx:U},F),gn("rect",{class:"side",y:4,width:x,height:y,rx:U},F);const N=X=>{const O=gn("g",X?{class:X}:{},F);gn("rect",{class:"face",width:x,height:y,rx:U},O),gn("path",{class:"edge-top",d:`M${U},0.5 H${x-U}`},O),D.color&&gn("circle",{cx:14,cy:y/2,r:3.5,fill:D.color},O);const et=gn("text",{x:D.color?26:x/2,y:D.sub?y/2-8:y/2,"text-anchor":D.color?"start":"middle",class:D.hub?"big":""},O);if(et.textContent=L,D.sub){const P=gn("text",{x:x/2,y:y/2+12,"text-anchor":"middle",class:"mono"},O);P.textContent=D.sub}return O};N("");const z=N("lit");return z.style.opacity=0,L_(F),{cx:E,cy:A,w:x,h:y,on:z}}function m(T,E,A,x,y){let L;if(y){const X=A.cx+A.w/2,O=A.cy,et=x.cx-x.w/2,P=x.cy,$=(et-X)*.5;L=`M${X},${O} C${X+$},${O} ${et-$},${P} ${et},${P}`}else{const X=A.cx,O=A.cy+A.h/2,et=x.cx,P=x.cy-x.h/2,$=(P-O)*.5;L=`M${X},${O} C${X},${O+$} ${et},${P-$} ${et},${P}`}const D=gn("path",{d:L,class:"edge"},T),F=gn("path",{d:L,class:"edge-lit"},T);D_(D,F),F.style.opacity=0;const U=F.getTotalLength(),N=[];for(let X=0;X<=64;X++){const O=F.getPointAtLength(U*X/64);N.push([O.x,O.y])}const z=[0,.5].map(X=>{const O=bn(gn("circle",{r:5,class:"dot",opacity:0},E),{fill:nn("--accent")}),et=bn(gn("circle",{r:1.8,class:"dot",opacity:0},E),{fill:nn("--accent")});return{o:X+Math.random()*.2,halo:O,core:et}});return{lit:F,pts:N,dots:z,a:0}}function p(){i.textContent="";const T=i.getBoundingClientRect();r=Math.max(200,T.width),s=Math.max(200,T.height),i.setAttribute("viewBox",`0 0 ${r} ${s}`);const E=r>s*1.05,A=gn("g",{},i),x=gn("g",{},i),y=gn("g",{},i),L=t.map(z=>n.getPropertyValue(z.color).trim());let D,F,U,N;if(E){const P=[54,r*.43,r*.7,r-62],$=(k,Q)=>{const ht=bn(gn("text",{x:k,y:10,"text-anchor":"middle",class:"colhd"},i),{fill:nn("--text-2")});ht.textContent=Q};$(P[0],"[ SOURCES ]"),$(P[1],"[ QUBO ]"),$(P[2],"[ SOLVERS ]"),$(P[3],"[ DISPATCH ]");const st=40,Tt=s-st-8;D=t.map((k,Q)=>_(x,P[0],st+Tt*(Q+.5)/8,104,30,k.name,{color:L[Q]})),F=_(x,P[1],st+Tt/2,132,70,"QUBO",{hub:!0,sub:"177 BITS",key:"qubo"}),U=lc.map(([k],Q)=>_(x,P[2],st+Tt*(.16+.68*Q/(ia-1)),126,32,k)),N=_(x,P[3],st+Tt/2,112,52,"發電配置",{hub:!0})}else if(r<480){const X=(r-16)/2-10,O=34,et=44,P=22;D=t.map((k,Q)=>_(x,8+(r-16)*(Q%2+.5)/2,P+Math.floor(Q/2)*et,X,O,k.name,{color:L[Q]}));const $=P+3*et+O/2+70;F=_(x,r/2,$,150,64,"QUBO",{hub:!0,sub:"177 BITS",key:"qubo"});const st=Math.min(86,(r-16)/ia-6),Tt=$+112;U=lc.map(([,k],Q)=>_(x,8+(r-16)*(Q+.5)/ia,Tt,st,34,k)),N=_(x,r/2,Tt+104,132,46,"發電配置",{hub:!0})}else{const z=Math.min(84,(r-24)/4),X=28,O=4;D=t.map((P,$)=>_(x,r*($%O+.5)/O,s*.05+Math.floor($/O)*38,z-6,X,P.name,{color:L[$]})),F=_(x,r/2,s*.42,132,60,"QUBO",{hub:!0,sub:"177 BITS",key:"qubo"});const et=Math.min(70,(r-16)/ia-6);U=lc.map(([,P],$)=>_(x,r*($+.5)/ia,s*.7,et,30,P)),N=_(x,r/2,s*.94,112,44,"發電配置",{hub:!0})}a=[],D.forEach(z=>a.push({...m(A,y,z,F,E),stage:0})),U.forEach(z=>a.push({...m(A,y,F,z,E),stage:1})),U.forEach(z=>a.push({...m(A,y,z,N,E),stage:2})),o={E:D,Q:F,S:U,D:N},M()}function M(){if(!o.E)return;o.E.forEach((E,A)=>E.on.style.opacity=na(l,A*.02,.12+A*.02)),o.Q.on.style.opacity=na(l,.32,.44),o.S.forEach((E,A)=>E.on.style.opacity=na(l,.56+A*.025,.66+A*.025)),o.D.on.style.opacity=na(l,.86,1);const T=[[.16,.34],[.46,.6],[.72,.86]];for(const E of a)E.a=na(l,...T[E.stage]),E.lit.style.opacity=E.a;i.style.opacity=c}function S(T){if(h=0,!d)return;const E=g?Math.min(.05,(T-g)/1e3):0;g=T,!u&&!e&&(f+=E);for(const A of a)for(const x of A.dots){const y=e?x.o:(f/2.4+x.o)%1,L=y*64,D=Math.min(63,Math.floor(L)),F=L-D,U=A.pts[D][0]+(A.pts[D+1][0]-A.pts[D][0])*F,N=A.pts[D][1]+(A.pts[D+1][1]-A.pts[D][1])*F,z=`translate(${U.toFixed(1)},${N.toFixed(1)})`;x.core.setAttribute("transform",z),x.halo.setAttribute("transform",z);const X=Math.sin(y*Math.PI);x.core.setAttribute("opacity",(A.a*X).toFixed(3)),x.halo.setAttribute("opacity",(A.a*X*.18).toFixed(3))}e||(h=requestAnimationFrame(S))}const v=()=>{!h&&d&&(g=0,h=requestAnimationFrame(S))};new IntersectionObserver(([T])=>{d=T.isIntersecting,v()}).observe(i);let R=0;return new ResizeObserver(()=>{cancelAnimationFrame(R),R=requestAnimationFrame(()=>{p(),v()})}).observe(i),{setLit(T){l=T,M(),e&&v()},setVis(T){c=T,i.style.opacity=T},setPaused(T){u=T}}}const lb="http://www.w3.org/2000/svg",We=(i,t={},e)=>{const n=document.createElementNS(lb,i);for(const[r,s]of Object.entries(t))n.setAttribute(r,s);return e&&e.appendChild(n),n};function cb(i,t){const e=()=>i.parentElement.clientWidth<560?"stack":"side";let n=e(),r=am(i,n,t),s=!1;return new ResizeObserver(()=>{const o=e();o!==n&&(n=o,r.destroy(),r=am(i,n,t),s&&r.finish())}).observe(i.parentElement),{play(){s||(s=!0,t.reduced?r.finish():r.tl.play(0))},replay(){if(s=!0,t.reduced){r.finish();return}r.tl.pause(0),r.reset(),r.tl.play(0)},get tl(){return r.tl}}}function am(i,t,{sources:e,slack:n=0,onTip:r=()=>{}}){i.textContent="";const s=new AbortController,o=t==="side",a=o?760:400,l=o?50:34,c=o?45:22,u=0,d=o?78:70,h=o?370:392,f=o?110:96,g=o?28:24,_=e.length+(n?1:0),m=o?598:a/2,p=o?c+(_-1)*l/2:c+_*l+64+f,M=o?Math.max(c+_*l,p+f+g/2+72):p+f+g/2+72;i.setAttribute("viewBox",`0 0 ${a} ${M}`),i.setAttribute("preserveAspectRatio","xMidYMid meet"),i.classList.toggle("stack",!o);const S=Math.max(...e.map(V=>V.bits)),v=(h-d)/S,R=Math.max(2,v-1.2),T=e.reduce((V,nt)=>V+(nt.share||0),0)||1,E=.014,A=We("g",{class:"d-flows"},i),x=We("g",{class:"d-rows"},i),y=We("g",{class:"d-ring"},i),L=We("g",{class:"d-labels"},i);We("circle",{cx:m,cy:p,r:f,class:"d-track",fill:"none","stroke-width":g},y);let D=-Math.PI/2;const F=e.map(V=>{const nt=D,ct=D+(V.share||0)/T*Math.PI*2;return D=ct,{a0:nt,a1:ct,mid:(nt+ct)/2}}),U=(V,nt)=>[m+nt*Math.cos(V),p+nt*Math.sin(V)],N=e.map((V,nt)=>{const ct=c+nt*l,ft=`var(${V.color})`,mt=We("g",{class:"d-row","data-i":nt},x);We("rect",{x:u-4,y:ct-l/2+4,width:h+10,height:l-8,fill:"transparent"},mt);const gt=We("text",{x:u,y:ct,class:"d-name","dominant-baseline":"central"},mt);gt.textContent=V.name;const B=V.pick==null?-1:V.pick,Zt=[];for(let C=0;C<V.bits;C++)Zt.push(We("rect",{x:d+C*v,y:ct-R*1.4,width:R,height:R*2.8,rx:1,class:"d-cell"},mt));const Bt=Zt[B]||null,G=d+Math.max(0,B)*v+R/2;let Ct=null,te=null,Nt=null;if(Bt&&V.share>0){const C=F[nt].a0+E,b=Math.max(C+.001,F[nt].a1-E),[J,lt]=U(C,f),[Y,ot]=U(b,f);Ct=We("path",{d:`M${J.toFixed(1)} ${lt.toFixed(1)}A${f} ${f} 0 ${b-C>Math.PI?1:0} 1 ${Y.toFixed(1)} ${ot.toFixed(1)}`,class:"d-arc","data-i":nt,fill:"none","stroke-width":g,pathLength:1,style:`stroke:${ft}`},y);const[Mt,yt]=U(F[nt].mid,f-g/2),Et=o?[G+150,ct]:[G,ct+90],Kt=o?[Mt-120,yt]:[Mt,yt-110];te=We("path",{d:`M${G.toFixed(1)} ${ct}C${Et[0].toFixed(1)} ${Et[1].toFixed(1)} ${Kt[0].toFixed(1)} ${Kt[1].toFixed(1)} ${Mt.toFixed(1)} ${yt.toFixed(1)}`,class:"d-flow",fill:"none",pathLength:1,style:`stroke:${ft}`},A),Nt=We("circle",{r:4,cx:G,cy:ct,class:"d-dot",style:`fill:${ft}`},A)}return{s:V,i:nt,y:ct,row:mt,cells:Zt,pick:Bt,color:ft,arc:Ct,flow:te,dot:Nt,cellX:G}});if(n){const V=c+e.length*l,nt=(h-d)/n,ct=Math.max(1.5,nt-1),ft=We("g",{class:"d-row d-slack","data-i":"s"},x);We("rect",{x:u-4,y:V-l/2+4,width:h+10,height:l-8,fill:"transparent"},ft);const mt=We("text",{x:u,y:V,class:"d-name","dominant-baseline":"central"},ft);mt.textContent="鬆弛";for(let gt=0;gt<n;gt++)We("rect",{x:d+gt*nt,y:V-R*1,width:ct,height:R*2,rx:1,class:"d-cell d-scell"},ft);N.slackRow=ft}const z=f+g/2+16,X=o?3:1/0,O=N.filter(V=>V.s.share>=X).map(V=>{const[nt,ct]=U(F[V.i].mid,z);return{it:V,x:nt,y:ct,right:nt>=m}});for(const V of[!0,!1]){const nt=O.filter(ct=>ct.right===V).sort((ct,ft)=>ct.y-ft.y);for(let ct=1;ct<nt.length;ct++)nt[ct].y-nt[ct-1].y<22&&(nt[ct].y=nt[ct-1].y+22)}for(const V of O){const nt=We("text",{x:V.x+(V.right?4:-4),y:V.y,class:"d-lab","data-i":V.it.i,"text-anchor":V.right?"start":"end","dominant-baseline":"central"},L),ct=We("tspan",{class:"d-lab-n"},nt);ct.textContent=V.it.s.name+" ";const ft=We("tspan",{class:"d-lab-v"},nt);ft.textContent=`${V.it.s.share.toFixed(1)}%`,V.it.label=nt}const et=N.filter(V=>V.s.share!=null&&V.s.share<X),P=o?1:2,$=V=>P===1?m:m+(V%2?1:-1)*92;et.forEach((V,nt)=>{const ct=V.s.share===0,ft=We("text",{x:$(nt),y:p+z+26+Math.floor(nt/P)*22,class:"d-lab"+(ct?" d-zero":""),"data-i":V.i,"text-anchor":"middle","dominant-baseline":"central"},L),mt=We("tspan",{class:"d-lab-n"},ft);mt.textContent=V.s.name+" ";const gt=We("tspan",{class:"d-lab-v"},ft);gt.textContent=ct?"0%":`${V.s.share.toFixed(1)}%`,V.label=ft});const st=p+z+26+Math.max(0,Math.ceil(et.length/P)-1)*22+16;st>M&&i.setAttribute("viewBox",`0 0 ${a} ${st}`);const Tt=V=>{i.classList.toggle("hl",V!=null),i.querySelectorAll("[data-i]").forEach(nt=>nt.classList.toggle("on",V!=null&&nt.dataset.i===String(V))),N.forEach(nt=>nt.flow&&nt.flow.classList.toggle("on",nt.i===V))};i.addEventListener("pointermove",V=>{const nt=V.target.closest&&V.target.closest("[data-i]");if(!nt){Tt(null),r(null,V);return}if(nt.dataset.i==="s"){Tt("s"),r(`鬆弛位元 ${n} 個：把限制寫進 QUBO 用的輔助位元，不對應任何電源`,V);return}const ct=N[+nt.dataset.i];Tt(ct.i);const ft=ct.s;r(ft.share==null?`${ft.name}：${ft.bits} 格`:ft.share>0?`${ft.name} ${ft.gen.toLocaleString("zh-TW")} 億度，占 ${ft.share.toFixed(1)}%（${ft.bits} 格中的第 ${ft.pick+1} 格）`:`${ft.name} 占 0%（依政策設為零）`,V)},{signal:s.signal}),i.addEventListener("pointerleave",V=>{Tt(null),r(null,V)},{signal:s.signal});const k=yn.timeline({paused:!0});k.fromTo([...N.map(V=>V.row),...N.slackRow?[N.slackRow]:[]],{opacity:0},{opacity:1,duration:.4,stagger:.05,ease:"power2.out"},0),N.forEach((V,nt)=>{V.pick&&(k.call(()=>{V.pick.classList.add("d-pick"),V.pick.style.fill=V.color},null,.5+nt*.12),k.fromTo(V.pick,{scaleY:.4,transformOrigin:"50% 50%"},{scaleY:1,duration:.35,ease:"back.out(2)"},.5+nt*.12))});const Q=.5+N.length*.12+.25;return N.forEach((V,nt)=>{if(!V.flow)return;const ct=Q+nt*.09,ft=V.flow.getTotalLength();k.fromTo(V.flow,{strokeDasharray:"1 1",strokeDashoffset:1,opacity:.55},{strokeDashoffset:0,duration:.8,ease:"power2.inOut"},ct);const mt={p:0};k.fromTo(V.dot,{opacity:0},{opacity:1,duration:.1},ct),k.to(mt,{p:1,duration:.8,ease:"power2.inOut",onUpdate:()=>{const gt=V.flow.getPointAtLength(mt.p*ft);V.dot.setAttribute("cx",gt.x),V.dot.setAttribute("cy",gt.y)}},ct),k.to(V.dot,{opacity:0,duration:.2},ct+.75),k.fromTo(V.arc,{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDashoffset:0,duration:.5,ease:"power2.out"},ct+.7),k.to(V.flow,{opacity:.18,duration:.6},ct+.9),V.label&&k.fromTo(V.label,{opacity:0},{opacity:1,duration:.4},ct+.95)}),et.forEach(V=>k.fromTo(V.label,{opacity:0},{opacity:1,duration:.4},Q+N.length*.09+1)),k.progress(0).pause(),{tl:k,finish:()=>{N.forEach(V=>{V.pick&&(V.pick.classList.add("d-pick"),V.pick.style.fill=V.color)}),k.progress(1)},reset:()=>{N.forEach(V=>{V.pick&&(V.pick.classList.remove("d-pick"),V.pick.style.fill="")})},destroy:()=>{k.kill(),s.abort()}}}const ub="http://www.w3.org/2000/svg",je=(i,t={},e)=>{const n=document.createElementNS(ub,i);for(const r in t)n.setAttribute(r,t[r]);return e&&e.appendChild(n),n};function hb(i,{objectives:t,tensions:e,steps:n,reduced:r=!1}){let s=null,o=!1,a="";const l=()=>i.parentElement.clientWidth>=560?"side":"stack",c=()=>{const d=l()+i.parentElement.clientWidth;d!==a&&(a=d,s?.tl.kill(),s=fb(i,l(),{objectives:t,tensions:e,steps:n}),o&&s.tl.progress(1))};let u=0;return new ResizeObserver(()=>{cancelAnimationFrame(u),u=requestAnimationFrame(c)}).observe(i.parentElement),c(),{play(){o||(o=!0,r?s.tl.progress(1):s.tl.play(0))},finish(){o=!0,s.tl.progress(1)},replay(){o=!0,r?s.tl.progress(1):s.tl.play(0)},get tl(){return s.tl}}}function fb(i,t,{objectives:e,tensions:n,steps:r}){i.textContent="";const s=t==="side",o=s?760:Math.max(320,Math.round(i.parentElement.clientWidth)),a=s?520:600;i.setAttribute("viewBox",`0 0 ${o} ${a}`);const l=je("g",{},i),c=je("g",{},i),u=je("g",{},i);function d(E,A,x,y,L,D={}){const F=je("g",{class:"nd"+(D.hub?" hub":"")+(D.key?" key":""),transform:`translate(${E-x/2},${A-y/2})`},c),U=Math.min(8,y/2);je("rect",{class:"sh",x:2,y:9,width:x-4,height:y,rx:U},F),je("rect",{class:"side",y:4,width:x,height:y,rx:U},F);const N=X=>{const O=je("g",X?{class:X}:{},F);je("rect",{class:"face",width:x,height:y,rx:U},O),je("path",{class:"edge-top",d:`M${U},0.5 H${x-U}`},O);const et=je("text",{x:x/2,y:D.sub?y/2-8:y/2,"text-anchor":"middle",class:D.hub||D.key?"big":""},O);if(et.textContent=L,D.sub){const P=je("text",{x:x/2,y:y/2+11,"text-anchor":"middle",class:"subt"},O);P.textContent=D.sub}return O};N("");const z=N("lit");return z.style.opacity=0,L_(F,{key:!!D.key}),{cx:E,cy:A,w:x,h:y,on:z,grp:F}}function h(E,A=""){const x=je("path",{d:E,class:"edge "+A},l),y=je("path",{d:E,class:"edge-lit "+A,pathLength:1},l);return D_(x,y,{cls:A}),y}const f=(E,A,x,y="middle")=>{const L=bn(je("text",{x:E,y:A,"text-anchor":y,class:"colhd"},i),{fill:nn("--text-2")});L.textContent=x};let g,_,m,p=[],M=[],S=[];if(s){f(196,12,"[ OBJECTIVES ]"),f(372,12,"[ DISPATCH ]"),f(630,12,"[ WHY QUBO ]");const F=[118,268,418];g=e.map((N,z)=>d(196,F[z],108,52,N.name,{sub:N.sub})),_=d(372,268,136,64,"一份配置",{hub:!0,sub:"8 種電源各發多少"});const U=[118,268,418];m=r.map((N,z)=>d(630,U[z],248,60,N.text,{sub:N.sub,key:N.key})),p=n.map(N=>{const z=g[N.a],X=g[N.b],O=z.cx-z.w/2,et=z.cy,P=X.cx-X.w/2,$=X.cy,st=Math.min(O,P)-70,Tt=`M${O},${et} C${st},${et} ${st},${$} ${P},${$}`,k=h(Tt,"tn"),Q={x:st+17,y:(et+$)/2},ht=je("text",{x:Q.x-16,y:Q.y-9,"text-anchor":"end",class:"tn-h"},u);bn(ht,{fill:nn("--text")}),ht.textContent=N.head;const rt=je("text",{x:Q.x-16,y:Q.y+11,"text-anchor":"end",class:"tn-t"},u);return bn(rt,{fill:nn("--text-2")}),rt.textContent=N.tail,{lit:k,labs:[ht,rt],...v(k)}}),M=g.map(N=>h(`M${N.cx+N.w/2},${N.cy} C${N.cx+N.w/2+40},${N.cy} ${_.cx-_.w/2-40},${_.cy} ${_.cx-_.w/2},${_.cy}`)),S=m.map((N,z)=>z===0?h(`M${_.cx+_.w/2},${_.cy} C${_.cx+_.w/2+60},${_.cy} ${N.cx-N.w/2-60},${N.cy} ${N.cx-N.w/2},${N.cy}`):h(`M${N.cx},${m[z-1].cy+m[z-1].h/2+4} V${N.cy-N.h/2}`,"dn"))}else{const E=Math.min(116,o/3-12),A=56,x=152,y=[o/6,o/2,5*o/6];f(o/2,12,"[ OBJECTIVES ]"),g=e.map((U,N)=>d(y[N],x,E,A,U.name,{sub:U.sub})),_=d(o/2,286,Math.min(210,o-40),62,"一份配置",{hub:!0,sub:"8 種電源各發多少"});const L=o-24,D=58,F=410;m=r.map((U,N)=>d(o/2,F+N*76,L,D,U.text,{sub:U.sub,key:U.key})),p=n.map(U=>{const N=g[U.a],z=g[U.b],X=N.cy-N.h/2,O=X-46,et=`M${N.cx},${X} C${N.cx},${O} ${z.cx},${O} ${z.cx},${X}`,P=h(et,"tn"),$=(N.cx+z.cx)/2,st=je("text",{x:$,y:O-30,"text-anchor":"middle",class:"tn-h"},u);bn(st,{fill:nn("--text")}),st.textContent=U.head;const Tt=je("text",{x:$,y:O-12,"text-anchor":"middle",class:"tn-t"},u);return bn(Tt,{fill:nn("--text-2")}),Tt.textContent=U.tail,{lit:P,labs:[st,Tt],...v(P)}}),M=g.map(U=>h(`M${U.cx},${U.cy+U.h/2} C${U.cx},${U.cy+U.h/2+40} ${_.cx},${_.cy-_.h/2-40} ${_.cx},${_.cy-_.h/2}`)),S=m.map((U,N)=>h(`M${U.cx},${N?m[N-1].cy+m[N-1].h/2+4:_.cy+_.h/2+4} V${U.cy-U.h/2}`,"dn"))}function v(E){const A=E.getTotalLength(),x=je("g",{class:"tn-ar",opacity:0},u),y=()=>bn(je("path",{d:"M-5,-4 L3,0 L-5,4",class:"ar"},x),{fill:"none",stroke:nn("--warn"),"stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}),L=y(),D=y(),F={k:0},U=()=>{const N=A*(.06+.1*F.k);for(const[z,X,O]of[[L,A/2+N,1],[D,A/2-N,-1]]){const et=E.getPointAtLength(X),P=E.getPointAtLength(Math.min(A,Math.max(0,X+O*2))),$=Math.atan2(P.y-et.y,P.x-et.x)*180/Math.PI;z.setAttribute("transform",`translate(${et.x.toFixed(1)},${et.y.toFixed(1)}) rotate(${$.toFixed(1)})`)}};return U(),{ar:x,st:F,place:U}}const R=yn.timeline({paused:!0}),T=(E,A,x=.6)=>R.fromTo(E,{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDashoffset:0,duration:x,ease:"power2.inOut"},A);return g.forEach((E,A)=>R.fromTo(E.on,{opacity:0},{opacity:1,duration:.4,ease:"power2.out"},A*.15)),p.forEach((E,A)=>{const x=.45+A*.2;T(E.lit,x,.6),R.fromTo(E.labs,{opacity:0},{opacity:1,duration:.4},x+.4),R.fromTo(E.ar,{opacity:0},{opacity:1,duration:.2},x+.5),R.fromTo(E.st,{k:0},{k:1,duration:.42,ease:"sine.inOut",repeat:4,yoyo:!0,onUpdate:E.place},x+.55),R.to(E.st,{k:.55,duration:.3,ease:"sine.out",onUpdate:E.place},x+.55+.42*5)}),M.forEach((E,A)=>T(E,1+A*.08,.5)),R.fromTo(_.on,{opacity:0},{opacity:1,duration:.4},1.45),m.forEach((E,A)=>{const x=1.75+A*.5;T(S[A],x,.35),R.fromTo(E.on,{opacity:0},{opacity:1,duration:.35,ease:"power2.out"},x+.3)}),R.progress(0).pause(),{tl:R}}const cc={big:{nBits:177,onehotConfigs:509607936,sources:[{i:0,name:"再生能源",levels:24,lo:27.62,max:775},{i:1,name:"燃煤",levels:24,lo:400,max:905.2},{i:2,name:"燃油",levels:24,lo:30.57,max:242.21},{i:3,name:"燃氣",levels:24,lo:164.96,max:1344.47},{i:4,name:"汽電共生",levels:24,lo:34.38,max:129.96},{i:5,name:"抽蓄水力",levels:8,lo:28.89,max:43.03},{i:6,name:"核能",levels:1,lo:0,max:0},{i:7,name:"電池儲能",levels:8,lo:0,max:7.01}]}};yn.registerPlugin(ne);const pi=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ri=window.matchMedia("(max-width: 640px)").matches,td=pi,Jt=(i,t=document)=>t.querySelector(i),cn=(i,t=document)=>[...t.querySelectorAll(i)],U_=i=>i<0?0:i>1?1:i,Gu=(i,t,e)=>{const n=U_((e-i)/(t-i));return n*n*(3-2*n)},I_=i=>1-Math.pow(1-i,3),ed=us,db={CGA:"--ps-cga",Greedy:"--ps-greedy",SA:"--ps-sa",SQA:"--ps-sqa"},pb={CGA:"CGA",Greedy:"Greedy",SA:"SA",SQA:"SQA"},uc={label:"需求量 2,524 億度，各跑 50 次取最佳",n:50,rows:[["CGA",.607249,0],["SA",.622546,0],["SQA",.625429,0],["Greedy",.632375,0]]},Rc=uc.rows.map(([i,t,e])=>({id:i,name:pb[i],color:db[i],p:{v:t,nv:e}})),lm=Jt("#hd"),mb=Q_({toTop:()=>nd(0)});let Rn=null;!pi&&!Ri&&(Rn=new l0({lerp:.1,wheelMultiplier:.9,smoothWheel:!0}),Rn.on("scroll",ne.update),yn.ticker.add(i=>Rn.raf(i*1e3)),yn.ticker.lagSmoothing(0));const gb=()=>Rn?Rn.targetScroll:window.scrollY;function nd(i,t=.9){Rn?Rn.scrollTo(i,{duration:t,easing:I_}):window.scrollTo({top:i,behavior:"auto"})}const er=cn(".ch").map((i,t)=>({sec:i,i:t,name:i.dataset.name,inner:Jt(".inner",i)})),Qe=Object.fromEntries(er.map(i=>[i.sec.id,i])),N_=()=>document.documentElement.scrollHeight-innerHeight,_b=i=>{if(i.sec.id!=="ch5"&&i.sec.id!=="ch6")return i.sec.getBoundingClientRect().top+window.scrollY;const t=i.sec.parentElement.getBoundingClientRect().top+window.scrollY;return i.sec.id==="ch5"?t:t+Qe.ch5.sec.offsetHeight},Hc=()=>er.map(i=>Math.min(N_(),Math.round(_b(i))));function id(){for(const[i,t]of[[Qe.ch5,"--st5"],[Qe.ch6,"--st6"]])i.sec.style.setProperty(t,`${Math.min(0,innerHeight-i.sec.offsetHeight)}px`)}const F_=Jt("#gl"),oi=eb(F_,{reduced:pi,maxParticles:Ri?2500:0}),O_=ab(Jt("#flow"),{sources:ed,reduced:td}),ms=rb(Jt("#pv"),{reduced:pi}),Ie={v1a:0,v3o:1,k1o:0,k23:0,p3:.1},cm={l:0};function vb(){const i=t=>{const e=t.getBoundingClientRect(),n=t.closest(".ch").getBoundingClientRect().top,r=Math.max(e.top-n,72),s=Math.min(e.bottom-n,innerHeight-24);return{x0:e.left,y0:r+n,x1:e.right,y1:s+n}};oi.setRegions(i(Jt("#pf1")),i(Jt("#pf3")))}const um=Rc.map(i=>i.p.v),xb=um.length?Math.max(...um):1;Math.max(0,...Rc.filter(i=>i.d).map(i=>i.d.n));Jt("#cmp-tag").textContent=uc.label,Jt("#cmp").innerHTML=Rc.map(i=>{const t=`${i.p.nv} 違規`;return`<div class="cbar" data-tip="${`${i.name}　需求量 2,524 億度跑 ${uc.n} 次，QUBO 能量最低的一次
綜合分數 ${i.p.v.toFixed(3)}，${t}`}"><span class="nm">${i.name}<small>${t}</small></span><span class="tr"><span class="fl" style="background:var(${i.color})" data-v="${i.p.v}"></span></span><span class="vl">${i.p.v.toFixed(3)}</span></div>`}).join(""),Jt("#cmp").setAttribute("aria-label","需求量 2,524 億度、各跑 50 次取 QUBO 能量最低的一次，綜合分數："+Rc.map(i=>`${i.name} ${i.p.v.toFixed(3)}（${i.p.nv} 違規）`).join("、")),Jt("#cmp-note").textContent=`每種求解器各跑 ${uc.n} 次，取 QUBO 能量最低的一次，畫的是那一次的綜合分數；與海報圖 1 是同一批數據。差距很小，長條從 0 畫起。模擬台在展場現場示範。`;const hm=cn("#cmp .fl"),Ia=ko.dispatch;Jt("#disp-note").textContent=`每列的格數取自主實驗檔，另有 ${Ia.slack} 個鬆弛位元。亮起的格子是基準情境裡符合規定、分數最低的一次（${Ia.solver} 第 ${Ia.run} 次）解出來的配置。`;Jt("#dispatch").setAttribute("aria-label",`發電配置（${Ia.solver} 第 ${Ia.run} 次）：`+ed.map(i=>`${i.name} ${i.share.toFixed(1)}%`).join("、"));const Gn=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Na=i=>Math.round(i).toLocaleString("en-US");function yb(i){const a=i.x,l=i.rows.flatMap(T=>T.y.filter(E=>E!=null)),c=Math.floor((Math.min(...l)-.005)*20)/20,u=Math.ceil((Math.max(...l)+.005)*20)/20,d=T=>38+(T-a[0])/(a[a.length-1]-a[0])*238,h=T=>10+(1-(T-c)/(u-c))*132,f=[];for(let T=Math.ceil(c*10-1e-9)/10;T<=u+1e-9;T+=.1)f.push(+T.toFixed(2));const g=f.map(T=>`<line class="lg-g" x1="38" x2="276" y1="${h(T).toFixed(1)}" y2="${h(T).toFixed(1)}"/><text class="lg-t" x="32" y="${(h(T)+4).toFixed(1)}" text-anchor="end">${T.toFixed(1)}</text>`).join(""),_=[a[0],a[a.length-1]].map((T,E)=>`<text class="lg-t" x="${d(T).toFixed(1)}" y="160" text-anchor="${E?"end":"start"}">${Na(T)}</text>`).join(""),p=[...i.rows].sort((T,E)=>(T.id===i.hi)-(E.id===i.hi)).map(T=>{const E=T.y.map((U,N)=>U==null?null:[d(a[N]),h(U)]).filter(Boolean),A="M"+E.map(U=>U[0].toFixed(1)+","+U[1].toFixed(1)).join(" L"),x=T.id===i.hi,y=(U,N)=>Gn(`${T.name}　需求量 ${Na(a[N])} 億度
綜合分數 ${U.toFixed(4)}`),L=x?T.y.map((U,N)=>U==null?"":`<circle class="lg-d" cx="${d(a[N]).toFixed(1)}" cy="${h(U).toFixed(1)}" r="3.2" style="fill:var(${T.color})" data-tip="${y(U,N)}"/>`).join(""):"",D=E[E.length-1],F=x?`<text class="lg-n" x="${(D[0]+7).toFixed(1)}" y="${(D[1]+4).toFixed(1)}" style="fill:var(${T.color})">${Gn(T.name)}</text>`:"";return`<g class="lg-s${x?" hi":""}"><path class="lg-l" d="${A}" pathLength="1" style="stroke:var(${T.color})"/>${L}${F}</g>`}).join(""),M=i.rows.find(T=>T.id===i.hi),S=i.rows.filter(T=>T.id!==i.hi),v=`<p class="lg-k"><span class="lg-sw hi" style="background:var(${M.color})"></span>${Gn(M.name)}<span class="lg-sw"></span>${S.map(T=>Gn(T.name)).join("、")}</p>`,R="各需求量的綜合分數："+i.rows.map(T=>`${T.name} `+T.y.map((E,A)=>`${Na(a[A])}：${E}`).join("，")).join("；");return`<div class="fd-g lg" role="img" aria-label="${Gn(R)}"><p class="gcap">${Gn(i.yLabel)}，橫軸是${Gn(i.xLabel)}</p><svg class="lg-svg" viewBox="0 0 320 168" aria-hidden="true">${g}${_}${p}</svg>${v}</div>`}function Sb(i){const t=Math.min(0,...i.rows.map(o=>o.v)),n=Math.max(0,...i.rows.map(o=>o.v))-t||1,r=-t/n*100,s=i.rows.map(o=>{const a=Math.abs(o.v)/n*100,l=o.v<0?r-a:r,c=`需求量 ${o.name} 億度：QAOA 的綜合分數比該需求量最好的結果${o.v>=0?"高":"低"} ${Math.abs(o.v).toFixed(1)}%`;return`<div class="gr" data-tip="${Gn(c)}"><span class="gn">${Gn(o.name)}</span><span class="gt gz" style="--z:${r.toFixed(1)}%"><i class="${o.v<0?"neg":""}" style="left:${l.toFixed(1)}%;width:${a.toFixed(1)}%" data-w="1"></i></span><span class="gv">${o.v>0?"+":""}${o.v.toFixed(1)}%</span></div>`}).join("");return`<div class="fd-g" role="img" aria-label="${Gn(i.cap+"："+i.rows.map(o=>`${o.name} ${o.v}%`).join("、"))}"><p class="gcap">${Gn(i.cap)}，左欄是需求量（億度）</p>${s}</div>`}const Mb=i=>i.kind==="line"?yb(i):i.kind==="gap"?Sb(i):"";Jt("#finds").innerHTML=ko.findings.map(i=>{const t=i.big?`<p class="fd-n"><span class="cnt" data-to="${i.big.num}">${i.big.num}</span>${i.big.den!=null?`<span class="den">/${i.big.den}</span>`:""}</p><p class="fd-c">${Gn(i.bigCap)}</p>`:"";return`<li class="fd${i.chart?"":" no-g"}"><div class="fd-k">${t}</div><div class="fd-b"><p class="fd-t">${Gn(i.text)}</p></div>${i.chart?Mb(i.chart):""}</li>`}).join("");Jt("#cc-sum").textContent=ko.summary;Jt("#cc-src").textContent="數字取自 poster 圖 1、圖 2 用的實驗輸出：每個需求量、每個求解器各跑多次，取最好的一次（先比違規數）。綜合分數越低越好。";const Eb=cn("#finds .cnt"),fm=cn("#finds .gt i"),dm=cn("#finds .lg-l"),pm=cn("#finds .lg-d, #finds .lg-n"),Ei=ko.slack;function Tb(){const i=Ri,t=i?Math.max(300,Math.round(Jt("#bsfig").clientWidth||340)):420,e=i?30:26,n=i?32:28,r=i?36:32,s=i?72:64,o=i?18:14,a=70,l=Ei.rows.length,c=n+l*e+r,u=p=>s+(p+a)/(2*a)*(t-s-o),d=n+l*e,h=`<rect class="bs-band" x="${u(-50).toFixed(1)}" y="${n-6}" width="${(u(Ei.max)-u(-50)).toFixed(1)}" height="${d-n+6}"/>`,f=[-50,Ei.max].map(p=>`<line class="bs-edge" x1="${u(p).toFixed(1)}" x2="${u(p).toFixed(1)}" y1="${n-6}" y2="${d}"/><text class="bs-t bs-et" x="${u(p).toFixed(1)}" y="${n-12}" text-anchor="middle">${p>0?"+":"−"}${Ei.max}</text>`).join(""),g=`<line class="bs-mid" x1="${u(0)}" x2="${u(0)}" y1="${n-6}" y2="${d}"/><text class="bs-t bs-mt" x="${u(0)}" y="${n-12}" text-anchor="middle">${i?"0":"需求"}</text>`,_=Ei.rows.map((p,M)=>{const S=n+M*e+e/2,v=p.dev.map((R,T)=>`<circle class="bs-d" cx="${u(Math.max(-a,Math.min(a,R))).toFixed(1)}" cy="${S}" r="4.2" style="fill:var(${p.color})" data-tip="${Gn(`${p.name}　需求量 ${Na(p.D[T])} 億度
總發電量和需求差 ${R>=0?"+":"−"}${Math.abs(R).toFixed(1)} 億度`)}"/>`).join("");return`<text class="bs-n" x="${s-10}" y="${S+4}" text-anchor="end">${Gn(p.name)}</text><line class="bs-r" x1="${s}" x2="${t-o}" y1="${S}" y2="${S}"/>${v}`}).join(""),m=`<text class="bs-t" x="${(s+t-o)/2}" y="${c-8}" text-anchor="middle">總發電量 − 需求（億度）</text>`;return`<svg class="bs-svg" viewBox="0 0 ${t} ${c}"${i?` width="${t}" height="${c}"`:""}>${h}${g}${f}${_}${m}</svg>`}function bb(i){!Ri||!i||i.querySelectorAll("text").forEach(t=>{t.style.fontSize="";const e=t.getScreenCTM?.();if(!e)return;const n=Math.hypot(e.a,e.b);if(!n)return;const r=t.classList.contains("colhd")?12:14;parseFloat(getComputedStyle(t).fontSize)*n<r-.05&&(t.style.fontSize=(r/n).toFixed(2)+"px")})}const cf=()=>["#mofig","#flow","#bsfig","#dispatch","#finds"].forEach(i=>bb(Jt(i))),B_=Jt("#bsfig");B_.innerHTML=Tb();B_.setAttribute("aria-label",`需求線兩側 ±${Ei.max} 億度的允許帶；四個求解器在 ${Ei.rows[0].dev.length} 個需求量最好的一次，總發電量和需求的差：`+Ei.rows.map(i=>`${i.name} ${i.dev.join("、")}`).join("；")+"，全部在允許帶內。");cn(".bs-strict").forEach(i=>i.textContent=Ei.strict.toLocaleString("en-US"));cn(".bs-band").forEach(i=>i.textContent=`約 ${Math.round(Ei.band/1e4).toLocaleString("en-US")} 萬`);cn(".bs-d").forEach(i=>i.textContent=Na(Ei.anchor));cn(".m-btn").forEach(i=>i.addEventListener("click",()=>{const t=i.closest(".mm"),e=!t.classList.contains("open");t.classList.toggle("open",e),i.setAttribute("aria-expanded",e?"true":"false"),i.textContent=e?"收起":"看更多",ne.refresh()}));cn(".bs-max").forEach(i=>i.textContent=Ei.max);const $l=Jt("#bsfig .bs-band"),wb=cn("#bsfig .bs-edge, #bsfig .bs-et"),Ab=cn("#bsfig .bs-d");Jt("#mo-oh").textContent=(cc.big.onehotConfigs/1e8).toFixed(1);const rd=hb(Jt("#mofig"),{reduced:td,objectives:[{name:"成本",sub:"權重 w₁"},{name:"碳排",sub:"權重 w₂"},{name:"穩定",sub:"權重 w₃"}],tensions:[{a:0,b:1,head:"燃煤",tail:"便宜，碳排高"},{a:1,b:2,head:"再生能源",tail:"乾淨，不穩定"}],steps:[{text:"發電量一格一格",sub:"每種電源只能選某一格"},{text:"加上很多政策限制",sub:"混合整數規劃難以擴展"},{text:"寫成 QUBO",sub:"交給不同類型的求解器",key:!0}]}),ci=document.createElement("div");ci.className="qtip";ci.setAttribute("role","tooltip");ci.hidden=!0;document.body.appendChild(ci);const Cb=(i,t)=>{if(!i){ci.hidden=!0;return}ci.textContent=i,ci.hidden=!1,ci.style.transform=`translate(${Math.round(t.clientX+14)}px,${Math.round(t.clientY-34)}px)`},Pc=cb(Jt("#dispatch"),{sources:ed.map(i=>({...i,bits:i.tiles})),slack:P_,reduced:td,onTip:Cb});for(const i of[Jt("#cmp"),Jt("#finds"),Jt("#bsfig")])i.addEventListener("pointermove",t=>{const e=t.target.closest("[data-tip]");if(!e){ci.hidden=!0;return}ci.textContent=e.dataset.tip,ci.hidden=!1,ci.style.transform=`translate(${Math.round(t.clientX+14)}px,${Math.round(t.clientY-34)}px)`}),i.addEventListener("pointerleave",()=>ci.hidden=!0);const Ls=Jt("#sv-rows");Ls.innerHTML=nb.map(i=>`<tr class="row" data-id="${i.id}"><td><button type="button" class="sv-btn sv-name" aria-pressed="false" aria-controls="pv">${i.name}</button><span class="sv-type-m">${i.type}</span></td><td class="sv-type">${i.type}</td><td class="sv-desc">${i.desc}</td></tr>`).join("")+'<tr class="row-q"><td><span class="sv-name">QAOA</span><span class="sv-type-m">量子電路（模擬）</span></td><td class="sv-type">量子電路（模擬）</td><td class="sv-desc">另做 24 位元縮小版，用量子線路模擬求解，不和 177 位元結果直接比較。</td></tr>';const Rb=Jt("#pv-name"),Pb=Jt("#pv-info");ms.onInfo(i=>Pb.textContent=i);function Vc(i){for(const t of cn("tr.row",Ls)){const e=t.dataset.id===i;t.classList.toggle("on",e),Jt(".sv-btn",t).setAttribute("aria-pressed",e?"true":"false")}Rb.textContent=`[ ${i.toUpperCase()} ]`,ms.setSolver(i)}Ls.addEventListener("pointerover",i=>{const t=i.target.closest("tr.row");t&&i.pointerType==="mouse"&&Vc(t.dataset.id)});Ls.addEventListener("click",i=>{const t=i.target.closest("tr.row");t&&Vc(t.dataset.id)});Ls.addEventListener("focusin",i=>{const t=i.target.closest("tr.row");t&&Vc(t.dataset.id)});Ls.addEventListener("keydown",i=>{if(i.key!=="ArrowDown"&&i.key!=="ArrowUp")return;const t=cn(".sv-btn",Ls),e=t.indexOf(document.activeElement);e<0||(i.preventDefault(),i.stopPropagation(),t[(e+(i.key==="ArrowDown"?1:t.length-1))%t.length].focus())});Vc("SA");const k_=Jt("#coef"),mm={v:0},xr=(()=>{const i=cc.big.nBits,t=i*Math.log10(2),e=Math.floor(t),n=+(10**(t-e)).toFixed(2),r=Object.entries(cc.big.sources.filter(s=>s.levels>1).reduce((s,o)=>(s[o.levels]=(s[o.levels]||0)+1,s),{})).sort((s,o)=>o[0]-s[0]).map(([s,o])=>`${s}<sup>${o}</sup>`).join(" × ");return{nb:i,e,coef:n,fac:r,oh:cc.big.onehotConfigs}})();Jt("#numn").textContent=xr.nb;Jt("#nume").textContent=xr.e;k_.textContent=xr.coef.toFixed(2);Jt("#numv").setAttribute("aria-label",`2 的 ${xr.nb} 次方，約等於 ${xr.coef} 乘以 10 的 ${xr.e} 次方`);Jt("#ohcap").innerHTML=`每種電源各選一格的配置只有 ${xr.fac} ≈ ${(xr.oh/1e8).toFixed(1)} 億種（不含鬆弛變數），其他組合都違反「只選一格」，所以要靠懲罰項把它們的能量推高。`;function Lb(i,t){const e=cn(".txt .ln > span",t.sec),n=cn(".txt .fx",t.sec);e.length&&(t.sec.id==="ch1"?i.fromTo(e,{yPercent:112},{yPercent:0,duration:.9,ease:"expo.out",stagger:.08},0):i.fromTo(e,{opacity:0,yPercent:30},{opacity:1,yPercent:0,duration:.8,ease:"power3.out",stagger:.08},0)),n.length&&i.fromTo(n,{opacity:0,y:14},{opacity:1,y:0,duration:.7,ease:"power3.out",stagger:.08},e.length?.3:0)}const ke=1,Db={ch1:i=>i.fromTo(Ie,{v1a:0},{v1a:1,duration:1.2,ease:"power3.out"},ke),motive:i=>i.call(()=>rd.play(),null,ke-.4),ch2:i=>{i.fromTo(cm,{l:0},{l:1,duration:2.4,ease:"none",onUpdate:()=>O_.setLit(cm.l)},ke);const t=+$l.getAttribute("x"),e=+$l.getAttribute("width"),n={k:0},r=()=>{$l.setAttribute("x",(t+e*(1-n.k)/2).toFixed(1)),$l.setAttribute("width",(e*n.k).toFixed(1))};r(),i.fromTo(n,{k:0},{k:1,duration:.9,ease:"power3.inOut",onUpdate:r,onStart:r},ke+.3),i.fromTo(wb,{opacity:0},{opacity:1,duration:.4},ke+1),i.fromTo(Ab,{opacity:0,y:-10},{opacity:1,y:0,duration:.45,ease:"power2.out",stagger:.04},ke+1.2)},ch3:i=>{i.fromTo(Ie,{p3:.1},{p3:.27,duration:1.3,ease:"power2.inOut"},ke+.4),i.to(Ie,{p3:.42,duration:1.3,ease:"power2.inOut"},ke+2),i.to(Ie,{p3:.59,duration:2.8,ease:"none"},ke+3.4),i.fromTo("#numblk",{opacity:0,y:10},{opacity:1,y:0,duration:.6,ease:"power3.out"},ke+6.5),i.fromTo(mm,{v:0},{v:xr.coef,duration:1.4,ease:"expo.out",onUpdate:()=>k_.textContent=mm.v.toFixed(2)},ke+6.5)},ch4:i=>i.call(()=>Pc.play(),null,ke-.4),ch5:i=>i.fromTo("#ch5 .sv-grid",{opacity:0,y:24},{opacity:1,y:0,duration:.8,ease:"power3.out"},ke-.1),ch6:i=>{i.fromTo(".cmp-hd, .cmp-note",{opacity:0,y:12},{opacity:1,y:0,duration:.6,stagger:.12,ease:"power3.out"},ke),i.fromTo("#cmp .cbar",{opacity:0},{opacity:1,duration:.3,stagger:.06},ke+.1),hm.length&&i.fromTo(hm,{scaleX:0},{scaleX:(t,e)=>+e.dataset.v/xb,duration:1,stagger:.08,ease:"power3.out"},ke+.2)},concl:i=>{i.fromTo("#finds .fd",{opacity:0,y:16},{opacity:1,y:0,duration:.6,stagger:.18,ease:"power3.out"},ke-.5),Eb.forEach((n,r)=>{const s={v:0},o=+n.dataset.to;o&&i.fromTo(s,{v:0},{v:o,duration:1.2,ease:"power2.out",onUpdate:()=>n.textContent=Math.round(s.v)},ke-.3+r*.18)});const t=dm.filter(n=>n.parentElement.classList.contains("hi")),e=dm.filter(n=>!n.parentElement.classList.contains("hi"));t.length&&i.fromTo(t,{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDashoffset:0,duration:1.1,ease:"power2.inOut"},ke-.6),e.length&&i.fromTo(e,{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDashoffset:0,duration:1.1,stagger:.1,ease:"power2.inOut"},ke+.2),pm.length&&i.fromTo(pm,{opacity:0},{opacity:1,duration:.3,stagger:.05},ke+.9),fm.length&&i.fromTo(fm,{scaleX:0},{scaleX:1,duration:.8,stagger:.06,ease:"power3.out"},ke+.2),i.fromTo("#concl .cc-sum, #concl .cc-foot",{opacity:0,y:10},{opacity:1,y:0,duration:.6,stagger:.15,ease:"power3.out"},ke+1)}},Uo=er.map(i=>{const t=yn.timeline({paused:!0});return Lb(t,i),Db[i.sec.id]?.(t),t.progress(0).pause(),{tl:t,count:0}});function uf(i){Uo.forEach((e,n)=>{n!==i&&e.tl.progress()<1&&e.count>0&&e.tl.progress(1)});const t=Uo[i];if(!t.inView){if(t.inView=!0,Ri&&!pi){t.inView=!1,hf(i);return}if(pi){t.tl.progress(1),t.count++,yn.fromTo(er[i].inner,{opacity:0},{opacity:1,duration:.4});return}t.count>0||(t.tl.restart(),t.count++)}}function gm(i){const t=Uo[i];t.inView=!1,t.count>0&&t.tl.progress()<1&&t.tl.progress(1)}const Ub={ch3:1.8},Ib=i=>i==="motive"?rd.tl:i==="ch4"?Pc.tl:null;function hf(i,t=!1){const e=Uo[i],n=er[i].sec.id;!t&&e.count>0||(e.count++,e.tl.timeScale(Ub[n]||1),n==="ch3"&&(Ie.k23=1,Ie.v3o=1),t&&n==="motive"&&rd.replay(),n==="ch4"&&Pc.tl?.timeScale(1.35),t&&n==="ch4"&&Pc.replay(),e.tl.restart())}function Nb(i,t){const e=Uo[i],n=er[i].sec.id,r=[e.tl,Ib(n)].filter(Boolean);e.count&&r.forEach(s=>{s.progress()>0&&s.progress()<1&&(t?s.resume():s.pause())})}const Fb=["motive","ch2","ch3","ch4","ch6","concl"];Ri&&!pi&&er.forEach((i,t)=>{if(t===0)return;let e=!1;if(new IntersectionObserver(([n])=>{n.intersectionRatio>=.3&&!e?(e=!0,hf(t)):e&&Nb(t,n.isIntersecting)},{threshold:[0,.3]}).observe(i.sec),Fb.includes(i.sec.id)){const n=document.createElement("button");n.type="button",n.className="replay",n.textContent="重播",n.setAttribute("aria-label",`重播「${i.name}」的動畫`),n.addEventListener("click",()=>hf(t,!0)),(i.sec.querySelector(".card6, .card8")||i.sec).appendChild(n)}});er.forEach((i,t)=>{if(Ri&&!pi)return;const e=i.sec.offsetHeight<innerHeight*.8;ne.create({trigger:i.sec,start:e||Ri?"top 85%":"top 60%",end:"bottom 40%",onEnter:()=>uf(t),onEnterBack:()=>uf(t),onLeave:()=>gm(t),onLeaveBack:()=>gm(t)})});const hc=new Map,_m=i=>(hc.has(i)||hc.set(i,{i:1,o:0,out:!1,el:i.inner}),hc.get(i)),Wu=i=>yn.set(i.el,i.out?{opacity:i.i*(1-i.o),y:36*(1-i.i)-36*i.o,scale:1-.03*i.o}:{opacity:i.i,y:36*(1-i.i)});if(!pi&&!Ri){const i=(e,n,{inX:r,outX:s}={})=>{const o=_m(e),a=_m(n);o.out=!0,a.i=0;const l=yn.timeline({scrollTrigger:{trigger:n.sec,start:"top 100%",end:"top 50%",scrub:.6}});l.fromTo(a,{i:0},{i:1,ease:"none",onUpdate:()=>Wu(a)},0),r?.(l);const c=yn.timeline({scrollTrigger:{trigger:n.sec,start:"top 80%",end:"top 20%",scrub:.6}});c.fromTo(o,{o:0},{o:1,ease:"none",onUpdate:()=>Wu(o)},0),s?.(c)};i(Qe.ch1,Qe.motive,{outX:e=>e.fromTo(Ie,{k1o:0},{k1o:1,ease:"none"},0)}),i(Qe.motive,Qe.ch2),i(Qe.ch2,Qe.ch3,{inX:e=>e.fromTo(Ie,{k23:0},{k23:1,ease:"none"},0)}),i(Qe.ch3,Qe.ch4,{outX:e=>e.fromTo(Ie,{v3o:1},{v3o:0,ease:"none"},0)}),i(Qe.ch4,Qe.ch5),hc.forEach(Wu);const t=(e,n,r,s)=>yn.timeline({scrollTrigger:{trigger:e.sec,start:"top bottom",end:"top top",scrub:.6}}).fromTo(n,{scale:1},{scale:.94,ease:"none"},0).fromTo(r,{opacity:0},{opacity:.6,ease:"none"},0).fromTo(s,{rotate:-3},{rotate:0,ease:"power2.out"},0);t(Qe.ch6,"#ch5-in","#ch5-dim","#card6"),t(Qe.concl,"#card6","#ch6-dim","#card8")}else{const i=(t,e,n="top 50%")=>ne.create({trigger:t,start:n,end:n.replace(/\d+%$/,r=>`${parseInt(r)-1}%`),onUpdate:r=>Ie[e]=r.progress});i(Qe.motive.sec,"k1o"),i(Qe.ch3.sec,"k23",Ri&&!pi?"top 75%":"top 50%"),ne.create({trigger:Qe.ch4.sec,start:"top 50%",onEnter:()=>Ie.v3o=0,onLeaveBack:()=>Ie.v3o=1}),pi&&(Ie.p3=.59)}let ff=0,Lc=!1;function Ob(){if(!Rn||window.__noSnap)return;const i=Rn.targetScroll,t=Rn.direction||0,e=innerHeight*.15;let n=null;for(const r of Hc()){const s=r-i;if(Math.abs(s)<=2)return;Math.abs(s)>=e||t>0&&s<0||t<0&&s>0||(n==null||Math.abs(s)<Math.abs(n-i))&&(n=r)}n!=null&&(Lc=!0,Rn.scrollTo(n,{duration:.6,easing:I_,onComplete:()=>Lc=!1}))}function Dc(){clearTimeout(ff),Lc&&Rn&&(Lc=!1,Rn.scrollTo(Rn.animatedScroll,{immediate:!0}))}const vm=()=>{clearTimeout(ff),ff=setTimeout(Ob,150)};Rn&&(window.addEventListener("wheel",()=>{Dc(),vm()},{capture:!0,passive:!0}),window.addEventListener("touchstart",Dc,{capture:!0,passive:!0}),window.addEventListener("touchend",vm,{passive:!0}));function Bb(i){Dc();const t=Hc(),e=gb();let n=i>0?t.findIndex(r=>r>e+4):t.length-1-[...t].reverse().findIndex(r=>r<e-4);(n<0||n>=t.length)&&(n=i>0?t.length-1:0),nd(t[n])}window.addEventListener("keydown",i=>{if(i.key==="Escape"){mi.classList.contains("open")&&(od(!1),sd.focus());return}if(i.defaultPrevented||i.altKey||i.ctrlKey||i.metaKey||i.target.closest?.("input, textarea, select, [contenteditable], #sv-rows"))return;const t={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[i.key];t&&(i.preventDefault(),Bb(t))});const mi=Jt("#toc"),Gc=Jt("#toc-list"),sd=Jt("#toc-toggle"),kb=Jt("#toc-cur"),z_=Jt("#card6"),zb=Jt("#card8"),uo=er.filter(i=>!i.sec.classList.contains("foot"));Jt("#toc-total").textContent=String(uo.length).padStart(2,"0");Gc.innerHTML=uo.map((i,t)=>`<li><a href="#${i.sec.id}" data-i="${i.i}"><span class="no">${String(t+1).padStart(2,"0")}</span><span class="nm">${i.name}</span><span class="pg"><i></i></span></a></li>`).join("");const Hb=cn("a",Gc),Vb=cn(".pg i",Gc);Gc.addEventListener("click",i=>{const t=i.target.closest("a");t&&(i.preventDefault(),Dc(),nd(Hc()[+t.dataset.i],1.1),od(!1))});function od(i){mi.classList.toggle("open",i),sd.setAttribute("aria-expanded",i?"true":"false")}sd.addEventListener("click",()=>od(!mi.classList.contains("open")));const gr={moved:!1,startY:window.scrollY,timer:0,pending:!1},ad=i=>{clearTimeout(gr.timer),gr.pending=!1,mi.classList.toggle("is-hidden",!i)},H_=()=>mi.matches(":hover")||mi.contains(document.activeElement)||mi.classList.contains("open");function V_(){gr.pending||(gr.pending=!0,gr.timer=setTimeout(()=>{gr.pending=!1,H_()||mi.classList.add("is-hidden")},1200))}window.addEventListener("scroll",()=>{Math.abs(window.scrollY-gr.startY)<4||(gr.moved=!0,H_()||ad(!1))},{passive:!0});window.addEventListener("pointermove",i=>{if(i.pointerType!=="mouse")return;const t=i.clientX>=innerWidth-96,e=mi.contains(i.target);t||e?ad(!0):gr.moved&&!mi.classList.contains("is-hidden")&&V_()},{passive:!0});mi.addEventListener("focusin",()=>ad(!0));mi.addEventListener("focusout",()=>V_());let df=-1;function Gb(){const i=innerHeight;let t=0;uo.forEach((r,s)=>{r.sec.getBoundingClientRect().top<=i*.5&&(t=s)}),window.scrollY>=N_()-2&&(t=uo.length-1),t!==df&&(df=t,Hb.forEach((r,s)=>s===t?r.setAttribute("aria-current","step"):r.removeAttribute("aria-current")),kb.textContent=String(t+1).padStart(2,"0"),mi.classList.toggle("on-light",uo[t].sec.classList.contains("light")));const e=uo[t].sec.getBoundingClientRect();Vb[t].style.transform=`scaleX(${U_(-e.top/Math.max(1,e.height-i*.5)).toFixed(3)})`;const n=z_.getBoundingClientRect();mb.setOverLight(n.top<lm.offsetHeight&&n.bottom>0&&zb.getBoundingClientRect().top>lm.offsetHeight)}const ga=Jt("#pause");pi&&(ga.hidden=!0);ga.addEventListener("click",()=>{const i=ga.getAttribute("aria-pressed")!=="true";ga.setAttribute("aria-pressed",i?"true":"false"),ga.textContent=i?"繼續動畫":"暫停動畫",oi.setPaused(i),ms.setPaused(i),O_.setPaused(i)});window.addEventListener("pointermove",i=>{i.pointerType!=="touch"&&oi.setPointer(i.clientX,i.clientY,!0)},{passive:!0});document.addEventListener("pointerleave",i=>oi.setPointer(i.clientX,i.clientY,!1));const Wb=()=>!pi&&innerWidth>760&&window.matchMedia("(hover: hover)").matches;function Xb(i,t,e){const n={x:0,y:0,tx:0,ty:0,follow:!1};return t.addEventListener("pointermove",r=>{if(!Wb()||r.pointerType==="touch")return;const s=i.getBoundingClientRect(),o=Math.max(-1,Math.min(1,(r.clientX-(s.left+s.width/2))/(s.width/2))),a=Math.max(-1,Math.min(1,(r.clientY-(s.top+s.height/2))/(s.height/2)));yn.killTweensOf(n),n.follow=!0,n.ty=o*e,n.tx=-a*e}),t.addEventListener("pointerleave",()=>{n.follow=!1,yn.to(n,{x:0,y:0,tx:0,ty:0,duration:.6,ease:"power2.out",overwrite:!0})}),n.step=r=>{if(n.follow){const o=1-Math.pow(.0015,r);n.x+=(n.tx-n.x)*o,n.y+=(n.ty-n.y)*o}const s=Math.abs(n.x)+Math.abs(n.y)<.005?"":`perspective(1200px) rotateX(${n.x.toFixed(2)}deg) rotateY(${n.y.toFixed(2)}deg)`;s!==n.last&&(i.style.transform=s,n.last=s)},n}const $b=[Xb(Jt("#flow"),Jt(".flow-wrap"),4)],Yb=Jt("#poles"),qb=Jt("#p0"),Zb=Jt("#p1"),Kb=getComputedStyle(document.documentElement).getPropertyValue("--bg-2").trim();document.addEventListener("visibilitychange",()=>document.hidden?yn.ticker.sleep():yn.ticker.wake());const Bn={frames:0,acc:0,warm:2.5,last:0,history:[]};window.__site={fps:Bn,quality:oi.quality,lenis:Rn,tops:Hc,chapters:er,SC:Ie,timelines:Uo,scene:oi,get cur(){return df}};yn.ticker.add((i,t)=>{Gb();const e=Math.min(.05,t/1e3),n=innerHeight;$b.forEach(f=>f.step(e));const r=Ie.v1a*Ie.v3o*(Ie.k23>.001?Ie.k23:1-Ie.k1o);let s=!1,o=0;if(r>.001&&!document.hidden){vb();const f=oi.ballDefaults(),g=Ie.k23>.001?{...f.ch3,a:1}:{...f.hero,a:1};g.push=Ie.k23<=.001&&Ie.k1o<.05,o=Ie.p3*Gu(.6,1,Ie.k23);const _=g.cy+g.r>-40&&g.cy-g.r<n+40,m=Qe.ch3.sec.getBoundingClientRect();(_||o>.15&&m.bottom>0&&m.top<n)&&(oi.update(o,e,r,Ie.k23>.5,g),s=!0)}const a=Qe.ch5.sec.getBoundingClientRect(),l=a.bottom>0&&a.top<n&&z_.getBoundingClientRect().top>0,c=l&&ms.visible&&!document.hidden,u=c?ms.tick(performance.now()):!1;(s||l)&&oi.render({panel:l?{rect:a,color:Kb}:null,pv:c?{canvas:ms.canvas,rect:ms.holder.getBoundingClientRect(),dirty:u}:null,particles:s}),F_.style.opacity=s||l?"1":"0";const d=0,h=s?r*Gu(.2,.25,o)*(1-Gu(.29,.33,o)):0;if(Yb.style.opacity=h.toFixed(3),h>.001){const[f,g]=oi.polePoints();qb.style.transform=`translate(${f.x.toFixed(1)}px,${(f.y+d).toFixed(1)}px) translate(0,-50%)`,Zb.style.transform=`translate(${g.x.toFixed(1)}px,${(g.y+d).toFixed(1)}px) translate(0,-50%)`}if(Bn.warm>0){Bn.warm-=t/1e3;return}Bn.frames++,Bn.acc+=t,Bn.acc>=1e3&&(Bn.last=Math.round(Bn.frames*1e3/Bn.acc),Bn.history.push(Bn.last),Bn.frames=0,Bn.acc=0,s&&Bn.last<50&&oi.quality.level<3&&(oi.degrade(),Bn.warm=1))});function Xu(){oi.resize(),id(),ne.refresh(),Ri&&setTimeout(cf,120)}Ri&&(requestAnimationFrame(()=>requestAnimationFrame(cf)),document.fonts?.ready.then(()=>setTimeout(cf,60)));window.addEventListener("resize",()=>{clearTimeout(Xu.t),Xu.t=setTimeout(Xu,150)});id();document.fonts?.ready.then(()=>{id(),ne.refresh()});uf(0);
