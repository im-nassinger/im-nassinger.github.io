import{c as e,f as t,n,o as r,u as i}from"./index-DhltIdad.js";import{a,c as o,i as s,l as c,n as l,r as u,t as d,u as f}from"./useMount-D1NiUJCG.js";var p=t(i(),1),m=n();function h({title:e,text:t}){return m.jsxs(`div`,{className:`process-step`,children:[m.jsx(`h3`,{children:e}),m.jsx(`p`,{children:t})]})}var g=[{title:{en:`Understand`,pt:`Entender`},text:{en:`We talk through what you need and agree on a plan.`,pt:`Conversamos sobre o que você precisa e combinamos um plano.`}},{title:{en:`Build in steps`,pt:`Construir em etapas`},text:{en:`You see progress early, and we fine-tune details as we go.`,pt:`Você vê o progresso cedo, e ajustamos os detalhes no caminho.`}},{title:{en:`Deliver`,pt:`Entregar`},text:{en:`It goes live, with everything you need to keep it running.`,pt:`Vai para o ar, com tudo o que você precisa para mantê-lo funcionando.`}}],_={label:{en:`How I work`,pt:`Como eu trabalho`},title:{en:`How a project goes.`,pt:`Como um projeto acontece.`}};function v(){let e=r();return m.jsxs(`section`,{className:`process-section wrap sec`,id:`process`,children:[m.jsx(`p`,{className:`label`,children:e(_.label)}),m.jsx(`h2`,{className:`h2`,children:e(_.title)}),m.jsx(`div`,{className:`steps`,children:g.map(t=>m.jsx(h,{title:e(t.title),text:e(t.text)},t.title.en))})]})}var y=255,b=254,ee=250,te=4;function ne(e){let t=e[0]|e[1]<<8,n=e[2]|e[3]<<8,r=[],i=te,a=(t,n,o)=>{let s=e[i];if(i++,s===b)return;if(s===y){let e=o/2;a(t,n,e),a(t+e,n,e),a(t,n+e,e),a(t+e,n+e,e);return}let c=t+o/2,l=n+o/2,u=s/ee;r.push({x:c,y:l,span:o,size:u})};for(let e=0;e<n;e++)for(let n=0;n<t;n++)a(n*8,e*8,8);return{cols:t*8,rows:n*8,circles:r}}var x=.2,S=2.2;function re(e,t,n,r,i){for(let a=0;a<t.count;a++){let o=t.diameter[a]/2,s=t.x[a],c=t.y[a];if(!n.isEmpty){let e=n.effectAt(i,t.homeX[a],t.homeY[a]),r=Math.min(Math.max(1+e.swell,x),S);o*=r,s+=e.shiftX,c+=e.shiftY}let l=o*2*r;l<1?ie(e,s,c,l,r):(e.beginPath(),e.arc(s,c,o,0,Math.PI*2),e.fill())}}function ie(e,t,n,r,i){let a=1/i,o=Math.PI/4*r*r,s=Math.floor(t*i)*a,c=Math.floor(n*i)*a;e.globalAlpha=o,e.fillRect(s,c,a,a),e.globalAlpha=1}var ae=class{element;context;size={width:0,height:0};pixelRatio=1;devicePixels=null;pixelBoxObserver=null;constructor(e){let t=document.createElement(`canvas`);t.setAttribute(`aria-label`,`Portrait of Nassinger made of white circles that ripple under the pointer`),t.style.cssText=`position:absolute;inset:0;z-index:1;display:block;width:100%;height:100%;touch-action:pan-y`,e.prepend(t),this.element=t,this.context=t.getContext(`2d`)}resize(e){let t=this.element,n=t.getBoundingClientRect();this.size={width:n.width,height:n.height},t.width=this.devicePixels?.width??Math.round(this.size.width*e),t.height=this.devicePixels?.height??Math.round(this.size.height*e),this.pixelRatio=t.width/this.size.width;let r=t.height/this.size.height;this.context.setTransform(this.pixelRatio,0,0,r,0,0)}watchDevicePixels(e){let t=this.element;this.pixelBoxObserver=new ResizeObserver(([n])=>{let r=n.devicePixelContentBoxSize?.[0];r&&(this.devicePixels={width:r.inlineSize,height:r.blockSize},this.devicePixels.width!==t.width||this.devicePixels.height!==t.height)&&e()});try{this.pixelBoxObserver.observe(t,{box:`device-pixel-content-box`})}catch{this.devicePixels=null}}toLocal(e,t){let n=this.element.getBoundingClientRect();return{x:e-n.left,y:t-n.top}}contains(e){let t=e.x>=0&&e.x<=this.size.width,n=e.y>=0&&e.y<=this.size.height;return t&&n}clear(){this.context.clearRect(0,0,this.size.width,this.size.height)}remove(){this.pixelBoxObserver?.disconnect(),this.element.remove()}},oe=820,C=.75,se=.06;function ce(e){let{canvasWidth:t,canvasHeight:n,ink:r}=e,i=n*e.zoomSinceLoad*C,a=Math.min(e.stageHeight,oe,i)/e.gridRows,o=t/e.gridCols,s=Math.min(a,o),c=s*e.gridCols,l=e.stageRight-r.right*s+se*c,u=t-c,d=Math.min(Math.max(l,0),u),f=r.top*s,p=(n-(r.bottom-r.top)*s)/2-f,m=e.stageTop-f,h=e.stageTop+e.stageHeight-r.bottom*s;return{left:d,top:Math.min(Math.max(p,m),h),cellSize:s}}var le=120,ue=0,de=.05,w=.64,et=1,T=.9,tt=1.6,E=.5,D=80,nt=240,rt=class{count;homeX;homeY;x;y;diameter;velocityX;velocityY;circles;edgeScale;cellSize=0;constructor(e){this.circles=e.circles,this.count=e.circles.length,this.homeX=new Float32Array(this.count),this.homeY=new Float32Array(this.count),this.x=new Float32Array(this.count),this.y=new Float32Array(this.count),this.velocityX=new Float32Array(this.count),this.velocityY=new Float32Array(this.count),this.diameter=new Float32Array(this.count),this.edgeScale=it(e)}inkBounds(){let e=1/0,t=-1/0,n=-1/0;return this.circles.forEach((r,i)=>{if(r.size*r.span*this.edgeScale[i]<E)return;let a=r.span/2;e=Math.min(e,r.y-a),t=Math.max(t,r.y+a),n=Math.max(n,r.x+a)}),{top:e,bottom:t,right:n}}place(e,t){let n=1;this.cellSize>0&&(n=e.cellSize/this.cellSize),this.cellSize=e.cellSize,this.circles.forEach((r,i)=>{let a=this.homeX[i],o=this.homeY[i];this.homeX[i]=e.left+r.x*e.cellSize,this.homeY[i]=e.top+r.y*e.cellSize,this.diameter[i]=r.size*et*r.span*e.cellSize*this.edgeScale[i],t?this.startAwayFromHome(i):(this.x[i]=this.homeX[i]+(this.x[i]-a)*n,this.y[i]=this.homeY[i]+(this.y[i]-o)*n)})}step(e,t){let n=w**e;for(let r=0;r<this.count;r++){let i=(this.homeX[r]-this.x[r])*de,a=(this.homeY[r]-this.y[r])*de,o=this.x[r]-t.x,s=this.y[r]-t.y,c=o*o+s*s;if(c<14400&&!(c<=.01)){let e=Math.sqrt(c),t=(1-e/le)**2*ue;i+=o/e*t,a+=s/e*t}this.velocityX[r]=(this.velocityX[r]+i*e)*n,this.velocityY[r]=(this.velocityY[r]+a*e)*n,this.x[r]+=this.velocityX[r]*e,this.y[r]+=this.velocityY[r]*e}}isNearDots(e,t,n){for(let r=0;r<this.count;r++){if(this.diameter[r]<n)continue;let i=t+this.diameter[r]/2,a=this.homeX[r]-e.x,o=this.homeY[r]-e.y;if(a*a+o*o<=i*i)return!0}return!1}startAwayFromHome(e){let t=Math.random()*Math.PI*2,n=D+Math.random()*nt;this.x[e]=this.homeX[e]+Math.cos(t)*n,this.y[e]=this.homeY[e]+Math.sin(t)*n}};function it(e){let t=e.cols/2,n=e.rows/2,r=e=>Math.hypot(e.x-t,e.y-n),i=1e-6;for(let t of e.circles)i=Math.max(i,r(t));return Float32Array.from(e.circles,e=>1-T*(r(e)/i)**tt)}var at=45,O=.3,ot=1700,k=24,A=1,j=1.3,M=0,N=12,st=3,P=-1e4,ct=class{ripples=[];lastDropPoint={x:P,y:P};get isEmpty(){return this.ripples.length===0}dropTap(e){this.drop(e,j)}dropMove(e){Math.hypot(e.x-this.lastDropPoint.x,e.y-this.lastDropPoint.y)<at||this.drop(e,A)}removeFaded(e){for(;this.ripples.length>0;){if(e-this.ripples[0].bornMs<=ot)return;this.ripples.shift()}}effectAt(e,t,n){let r=0,i=0,a=0;for(let o of this.ripples){let s=e-o.bornMs,c=t-o.x,l=n-o.y,u=Math.sqrt(c*c+l*l)||1,d=(u-s*O)/k;if(Math.abs(d)>st)continue;let f=(1-s/ot)**2*o.strength,p=Math.cos(d*Math.PI/2)*Math.exp(-d*d)*f,m=Math.max(p,0);r+=p,i+=c/u*m,a+=l/u*m}return{swell:r,shiftX:i*M,shiftY:a*M}}drop(e,t){let n=performance.now();this.ripples.push({x:e.x,y:e.y,bornMs:n,strength:t}),this.ripples.length>N&&this.ripples.shift(),this.lastDropPoint={x:e.x,y:e.y}}},lt=1e3/60,F=3,I=-1e4;async function L(e){let t=await(await fetch(e)).arrayBuffer();return ne(new Uint8Array(t))}function R(){return window.devicePixelRatio||1}async function z({stage:e,frame:t,src:n,color:r=`#f1ecf6`,signal:i}){let a=await L(n);if(i.aborted)return null;let o=new ae(t),s=new rt(a),c=s.inkBounds(),l=new ct,u={x:I,y:I},d=R(),f={width:0,height:0,ratio:0},p=n=>{let r=R();f={width:t.clientWidth,height:t.clientHeight,ratio:r},o.resize(r);let i=t.getBoundingClientRect(),l=e.getBoundingClientRect(),u=ce({canvasWidth:o.size.width,canvasHeight:o.size.height,stageTop:l.top-i.top,stageRight:l.right-i.left,stageHeight:l.height,zoomSinceLoad:r/d,gridCols:a.cols,gridRows:a.rows,ink:c});s.place(u,n)},m=()=>{let e=t.clientWidth!==f.width,n=t.clientHeight!==f.height,r=R()!==f.ratio;return e||n||r},h=e=>{l.removeFaded(e),o.clear(),o.context.fillStyle=r,re(o.context,s,l,o.pixelRatio,e)},g=e=>{let t=o.toLocal(e.clientX,e.clientY);u.x=t.x,u.y=t.y,o.contains(u)&&(e.type===`pointerdown`?l.dropTap(u):l.dropMove(u))},_=()=>{u.x=I,u.y=I};window.addEventListener(`pointermove`,g,{passive:!0,signal:i}),window.addEventListener(`pointerdown`,g,{passive:!0,signal:i}),window.addEventListener(`pointerup`,e=>{e.pointerType!==`mouse`&&_()},{signal:i}),document.documentElement.addEventListener(`pointerleave`,_,{signal:i});let v=!0,y=0,b=performance.now(),ee=e=>{if(y=0,!v)return;let t=(e-b)/lt,n=Math.min(t,F);b=e,m()&&p(!1);let r=Math.ceil(n);for(let e=0;e<r;e++)s.step(n/r,u);h(e),y=requestAnimationFrame(ee)},te=()=>{y||=(b=performance.now(),requestAnimationFrame(ee))},ne=new IntersectionObserver(([e])=>{(v=e.isIntersecting)&&te()}),x=new ResizeObserver(()=>p(!1));return ne.observe(e),window.addEventListener(`resize`,()=>p(!1),{signal:i}),function(e,t){e.aborted?t():e.addEventListener(`abort`,t,{once:!0})}(i,()=>{cancelAnimationFrame(y),v=!1,ne.disconnect(),x.disconnect(),o.remove()}),x.observe(e),x.observe(t),o.watchDevicePixels(()=>p(!1)),p(!0),te(),{isNearDots:(e,t,n,r=1)=>{let i=o.toLocal(e,t);return s.isNearDots(i,n,r)}}}var B=new WeakMap;function ut(e,t){let n=window.visualViewport?.scale||1,r=Math.min(window.devicePixelRatio||1,2)*n,i=Math.max(e.clientWidth,1),a=Math.max(e.clientHeight,1),o=8192;if(t){let e=B.get(t);e===void 0&&(e=Math.min(o,t.getParameter(t.MAX_TEXTURE_SIZE),t.getParameter(t.MAX_RENDERBUFFER_SIZE)),B.set(t,e)),o=e}return Math.min(r,o/Math.max(i,a),Math.sqrt(16777216/(i*a)))}function dt(e){let t=window.visualViewport,n=0,r=!1,i=()=>{n||r||(n=requestAnimationFrame(()=>{n=0,e()}))},a=new ResizeObserver(i);return window.addEventListener(`resize`,i,{passive:!0}),t?.addEventListener(`resize`,i,{passive:!0}),{observe(e,t){a.observe(e,t)},unobserve(e){a.unobserve(e)},disconnect(){r=!0,a.disconnect(),cancelAnimationFrame(n),window.removeEventListener(`resize`,i),t?.removeEventListener(`resize`,i)}}}var V=new WeakMap;function en(e){let t=performance.now(),n=V.get(e);if(n&&t-n.at<500)return n.layers;let r=[];for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t).backgroundColor,n=1;if(!e||e===`transparent`)n=0;else{let t=/\/\s*([\d.]+)(%?)\s*\)$/.exec(e),r=/^rgba\(([^)]+)\)$/.exec(e);t?n=Number(t[1])/(t[2]?100:1):r&&(n=Number(r[1].split(`,`)[3]??1))}if(n>0&&(r.unshift(e),n>=1))break}return V.set(e,{at:t,layers:r}),r}function tn(e,t,n,r=!1){if(r)for(let n of en(e))t.fillStyle=n,t.fillRect(0,0,e.width,e.height);let i=t.drawElementImage(n,0,0),a=e;i&&typeof a.updateElementGeometry==`function`&&a.updateElementGeometry(n,{canvasTransform:i})}function nn(e,t){let n={};for(let r of Object.keys(t)){let i=t[r];n[r]=i===void 0?e[r]:i}return n}var rn={source:`gradient`,colors:[],characters:` .-=+xX0S8#@`,fontFamily:`"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,cellSize:12,radius:140,trail:.9,flow:.5,density:.75,opacity:1,contrast:1,glow:.6,depth:.3,flicker:.5,grain:.15,veil:.35,background:`auto`,click:`wave`,ambient:0,keepText:!0},an=[`#1e3fd8`,`#38bdf8`,`#a5d8ff`,`#f6f8ff`],on=[`#a5d8ff`,`#38bdf8`,`#1e3fd8`,`#0b1d6e`],sn=48,cn=4,ln=4,un=1.6,dn=1.1,er=`#version 300 es
layout(location = 0) in vec2 aPos;
void main () {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,H=`
float hash12 (vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float luma (vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}
`,tr=`#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uGrid;
uniform vec2 uCell;
uniform vec4 uTrail[${sn}];
uniform int uTrailCount;
uniform vec4 uClicks[${cn}];
uniform int uClickMode;
uniform float uRadius;
uniform float uAmbient;
uniform float uFlow;
uniform float uTime;
uniform float uSeed;
${H}
float noise (vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float segment (vec2 p, vec2 a, vec2 b, out float h) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
  return length(pa - ba * h);
}

void main () {
  vec2 cell = vec2(floor(gl_FragCoord.x), uGrid.y - 1.0 - floor(gl_FragCoord.y));
  vec2 p = (cell + 0.5) * uCell;
  vec2 q = p / uRadius;
  vec2 warp = vec2(
    noise(q * 1.3 + vec2(uTime * 0.4, 0.0) + uSeed * 5.0),
    noise(q * 1.3 + vec2(7.1, -uTime * 0.35) + uSeed * 9.0)
  ) - 0.5;
  warp += (vec2(
    noise(q * 3.1 - vec2(0.0, uTime * 0.7) + 3.7),
    noise(q * 3.1 + vec2(uTime * 0.6, 11.3))
  ) - 0.5) * 0.45;
  vec2 pw = p + warp * uRadius * 0.9 * uFlow;
  float t = 0.0;
  for (int i = 0; i < ${sn}; i++) {
    if (i >= uTrailCount) break;
    vec4 a = uTrail[i];
    vec4 b = i + 1 < uTrailCount ? uTrail[i + 1] : a;
    if (b.w < 0.0) b = a;
    float h;
    float d = segment(pw, a.xy, b.xy, h);
    float r = max(mix(abs(a.w), abs(b.w), h), 1.0);
    float k = d / r;
    t = max(t, mix(a.z, b.z, h) * exp(-k * k * 2.2));
  }
  float scramble = t * (1.0 - t) * 2.4;
  for (int i = 0; i < ${cn}; i++) {
    vec4 c = uClicks[i];
    if (c.w <= 0.0) continue;
    float d = length(p - c.xy);
    float grow = 1.0 - exp(-c.z * 2.2);
    float wobble = 0.7 + 0.3 * noise((p - c.xy) / uRadius * 1.6 + c.z * 0.8 + uSeed * 7.0);
    float v = 0.0;
    if (uClickMode == 1) {
      float ring = uRadius * (0.15 + 3.4 * grow);
      float width = uRadius * (0.4 + 0.5 * grow);
      float x = (d - ring) / width;
      float profile = x > 0.0 ? exp(-x * x * 1.8) : exp(-x * x * 0.8);
      v = profile * wobble * 0.6 * c.w * smoothstep(0.0, 0.12, c.z);
    } else if (uClickMode == 2) {
      float size = uRadius * (0.4 + 1.0 * (1.0 - exp(-c.z * 5.0)));
      float x = d / size;
      v = exp(-x * x * 2.2) * wobble * 0.75 * c.w * smoothstep(0.0, 0.08, c.z);
    }
    t = max(t, v);
    scramble = max(scramble, v * 0.5);
  }
  if (uAmbient > 0.0) {
    vec2 q = cell * 0.06 + uSeed * 13.0;
    float n = noise(q + vec2(uTime * 0.05, -uTime * 0.03));
    n = 0.65 * n + 0.35 * noise(q * 2.1 - vec2(uTime * 0.04, uTime * 0.06));
    t = max(t, smoothstep(0.42, 0.85, n) * uAmbient * 0.75);
  }
  outColor = vec4(clamp(t, 0.0, 1.0), clamp(scramble, 0.0, 1.0), 0.0, 1.0);
}`,nr=`#version 300 es
precision highp float;
out vec4 outColor;
uniform sampler2D uContent;
uniform vec2 uGrid;
uniform vec2 uCell;
uniform vec2 uResolution;
uniform vec3 uBg;
${H}
void main () {
  vec2 cell = vec2(floor(gl_FragCoord.x), uGrid.y - 1.0 - floor(gl_FragCoord.y));
  vec2 origin = cell * uCell;
  vec3 sum = vec3(0.0);
  for (int y = 0; y < 4; y++) {
    for (int x = 0; x < 4; x++) {
      vec2 p = origin + (vec2(float(x), float(y)) + 0.5) * 0.25 * uCell;
      vec4 c = texture(uContent, min(p, uResolution - 0.5) / uResolution);
      sum += mix(uBg, c.rgb, c.a);
    }
  }
  vec3 average = sum / 16.0;
  float contrast = abs(luma(average) - luma(uBg)) * 1.6;
  float chroma = length(average - uBg) * 0.7;
  outColor = vec4(average, clamp(max(contrast, chroma), 0.0, 1.0));
}`,rr=`
uniform sampler2D uField;
uniform sampler2D uCells;
uniform sampler2D uAtlas;
uniform sampler2D uRamp;
uniform sampler2D uTextMask;
uniform vec2 uGrid;
uniform vec2 uCell;
uniform vec2 uResolution;
uniform float uCount;
uniform float uDensity;
uniform float uOpacity;
uniform float uContrast;
uniform float uFlicker;
uniform float uDepth;
uniform float uTime;
uniform float uSeed;
uniform float uPage;
uniform float uLight;
uniform float uKeepText;
uniform vec3 uBg;
${H}
vec4 fieldAt (vec2 cell) {
  return texelFetch(uField, ivec2(int(cell.x), int(uGrid.y - 1.0 - cell.y)), 0);
}

vec4 cellsAt (vec2 cell) {
  return texelFetch(uCells, ivec2(int(cell.x), int(uGrid.y - 1.0 - cell.y)), 0);
}

vec2 fieldUv (vec2 px) {
  return vec2(px.x / (uGrid.x * uCell.x), 1.0 - px.y / (uGrid.y * uCell.y));
}

float textAt (vec2 px) {
  if (uPage < 0.5 || uKeepText < 0.5) return 0.0;
  return smoothstep(0.25, 0.75, texture(uTextMask, px / uResolution).r);
}

float atlasAt (float index, vec2 local, float soft) {
  vec2 inset = clamp(local, vec2(0.02), vec2(0.98));
  vec2 uv = vec2((index + inset.x) / uCount, (soft + inset.y) * 0.5);
  return textureLod(uAtlas, uv, 0.0).a;
}

vec4 glyphAt (vec2 px, bool halo) {
  vec2 coord = px / uCell;
  vec2 cell = floor(coord);
  if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= uGrid.x || cell.y >= uGrid.y) return vec4(0.0);
  vec4 field = fieldAt(cell);
  float t = field.r;
  if (t < 0.003) return vec4(0.0);
  vec2 local = coord - cell;
  float pick = hash12(cell + uSeed * 7.31);
  float level = hash12(cell * 1.73 + 4.1 + uSeed);
  vec4 page = uPage > 0.5 ? cellsAt(cell) : vec4(0.0);
  float tone = uPage > 0.5 ? page.a : t;
  tone = clamp((tone - 0.5) * uContrast + 0.5, 0.0, 1.0);
  float tick = floor(uTime * 9.0 + level * 9.0);
  float wobble = (hash12(cell * 2.31 + tick * 17.7) - 0.5) * uFlicker * 0.4 + (level - 0.5) * 0.12;
  float shade = clamp(pow(tone, 0.8) + wobble, 0.0, 1.0);
  float index = floor(shade * (uCount - 1.0) + 0.5);
  float scramble = field.g * max(uFlicker, 0.35);
  if (scramble > 0.02) {
    float frame = floor(uTime * 20.0);
    if (hash12(cell * 3.7 + frame * 5.3) < scramble) {
      index = 1.0 + floor(hash12(cell + frame * 1.37) * (uCount - 1.0));
    }
  }
  float present = step(pick, uDensity * mix(1.0, 0.3 + t * 1.1, 0.55));
  if (uPage > 0.5) present *= smoothstep(0.02, 0.08, page.a);
  float focus = step(hash12(cell * 0.71 + 9.2 + uSeed), uDepth);
  float coverage = halo ? 0.35 * step(0.5, index) : atlasAt(index, local, focus);
  float alpha = uOpacity * present * coverage * smoothstep(0.0, 0.55, t)
    * mix(1.0, 0.35 + 0.65 * level, 0.55) * (1.0 - focus * 0.45);
  vec3 color;
  if (uPage > 0.5) {
    color = clamp(uBg + (page.rgb - uBg) / max(abs(luma(page.rgb) - luma(uBg)), 0.2), 0.0, 1.0);
  } else {
    color = texture(uRamp, vec2(clamp(t * 0.85 + level * 0.15, 0.0, 1.0), 0.5)).rgb;
  }
  return uLight > 0.5 ? vec4(color * alpha, alpha) : vec4(color * alpha, alpha * 0.75);
}
`,ir=`#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uHaloResolution;
uniform float uDownscale;
${rr}
void main () {
  vec2 px = vec2(gl_FragCoord.x, uHaloResolution.y - gl_FragCoord.y) * uDownscale;
  outColor = glyphAt(px, true) * (1.0 - textAt(px));
}`,ar=`#version 300 es
precision highp float;
out vec4 outColor;
uniform sampler2D uSource;
uniform vec2 uStep;
uniform vec2 uSize;
void main () {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec4 sum = texture(uSource, uv) * 0.2270270270;
  sum += texture(uSource, uv + uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, uv - uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, uv + uStep * 3.2307692308) * 0.0702702703;
  sum += texture(uSource, uv - uStep * 3.2307692308) * 0.0702702703;
  outColor = sum;
}`,or=`#version 300 es
precision highp float;
out vec4 outColor;
uniform sampler2D uHalo;
uniform vec2 uHaloResolution;
uniform float uGlow;
uniform float uGrain;
uniform float uVeil;
uniform float uFrame;
${rr}
void main () {
  vec2 px = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y);
  vec2 fuv = fieldUv(px);
  float mask = smoothstep(0.0, 0.5, texture(uField, fuv).r);
  float text = textAt(px);
  vec4 back;
  if (uPage > 0.5) {
    vec3 soft = texture(uCells, fuv).rgb;
    back = vec4(mix(soft, uBg, uVeil), 1.0) * mask * (1.0 - text);
  } else {
    back = vec4(uBg, 1.0) * mask * uVeil;
  }
  vec4 glyph = glyphAt(px, false) * (1.0 - text);
  vec2 huv = px / (uHaloResolution * ${ln.toFixed(1)});
  vec4 halo = texture(uHalo, vec2(huv.x, 1.0 - huv.y)) * uGlow;
  vec4 color = back * (1.0 - glyph.a) + glyph;
  if (uLight > 0.5) {
    color += halo * 0.6 * (1.0 - color.a);
  } else {
    color += halo;
  }
  float body = clamp(color.a, 0.0, 1.0);
  float grain = (hash12(gl_FragCoord.xy + uFrame * vec2(17.0, 59.0))
    + hash12(gl_FragCoord.xy * 1.31 + uFrame * 7.0) - 1.0) * uGrain;
  vec3 rgb = clamp(color.rgb + grain * body * 0.5, 0.0, 1.0);
  outColor = vec4(rgb, max(body, max(rgb.r, max(rgb.g, rgb.b))));
}`,U={ctx:null};function sr(e){if(typeof document>`u`)return null;if(!U.ctx){let e=document.createElement(`canvas`);e.width=e.height=1,U.ctx=e.getContext(`2d`,{willReadFrequently:!0})}let t=U.ctx;if(!t)return null;t.clearRect(0,0,1,1),t.fillStyle=`#000`,t.fillStyle=e,t.fillRect(0,0,1,1);let[n,r,i,a]=t.getImageData(0,0,1,1).data;return[n/255,r/255,i/255,a/255]}function cr(e,t){let n=sr(e);return!n||n[3]===0?t:[n[0],n[1],n[2]]}function W(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}function lr(e){let t=Math.min(Math.max(e,0),1);return t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055}function ur([e,t,n]){let r=W(e),i=W(t),a=W(n),o=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*a),s=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*a),c=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*c,1.9779984951*o-2.428592205*s+.4505937099*c,.0259040371*o+.7827717662*s-.808675766*c]}function dr([e,t,n]){let r=(e+.3963377774*t+.2158037573*n)**3,i=(e-.1055613458*t-.0638541728*n)**3,a=(e-.0894841775*t-1.291485548*n)**3;return[lr(4.0767416621*r-3.3077115913*i+.2309699292*a),lr(-1.2684380046*r+2.6097574011*i-.3413193965*a),lr(-.0041960863*r-.7034186147*i+1.707614701*a)]}function ei(e,t=256){let n=(e.length?e:an).map(e=>ur(cr(e,[1,1,1])));n.length===1&&n.push(n[0]);let r=new Uint8Array(t*4);for(let e=0;e<t;e++){let i=e/(t-1)*(n.length-1),a=Math.min(Math.floor(i),n.length-2),o=i-a,s=n[a],c=n[a+1],l=dr([s[0]+(c[0]-s[0])*o,s[1]+(c[1]-s[1])*o,s[2]+(c[2]-s[2])*o]);r[e*4]=Math.round(l[0]*255),r[e*4+1]=Math.round(l[1]*255),r[e*4+2]=Math.round(l[2]*255),r[e*4+3]=255}return r}function ti(e,t,n){let r=Array.from(e.length?e:rn.characters),i=Math.max(4,Math.round(n)),a=Math.max(3,Math.round(i*.62)),o=document.createElement(`canvas`);o.width=a*r.length,o.height=i*2;let s=o.getContext(`2d`);if(!s)return{canvas:o,count:r.length,cellWidth:a,cellHeight:i};s.font=`500 ${i*.8}px ${t}`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=`#fff`;let c=Math.max(1,i*.14),l=o.width+i*4;return r.forEach((e,t)=>{let n=t*a+a/2,r=i/2+i*.04;s.save(),s.beginPath(),s.rect(t*a,0,a,i),s.clip(),s.fillText(e,n,r),s.restore(),s.save(),s.beginPath(),s.rect(t*a,i,a,i),s.clip(),s.shadowColor=`#fff`,s.shadowBlur=c,s.shadowOffsetX=l,s.fillText(e,n-l,r+i),s.restore()}),{canvas:o,count:r.length,cellWidth:a,cellHeight:i}}function ni(e,t={}){try{return G(e,t)}catch(e){return console.error(`Asciify initialization failed:`,e),null}}function G(e,t){let n={...rn,...nn(rn,t)},{output:r}=e,i=e.source??null,a=e.content??null,o=r.getContext(`webgl2`,{alpha:!0,depth:!1,stencil:!1,antialias:!1,premultipliedAlpha:!0});if(!o||o.isContextLost())return null;let s=i?i.getContext(`2d`):null,c=i,l=!!((typeof navigator>`u`||navigator.userAgentData?.platform!==`Android`&&!/Android/i.test(navigator.userAgent))&&i&&a&&i.contains(a)&&s&&typeof s.drawElementImage==`function`&&typeof c?.requestPaint==`function`);l&&function(e,t){`content`in e?(e.setAttribute(`content`,`drawable`),t.setAttribute(`drawable`,``)):e.setAttribute(`layoutsubtree`,``)}(i,a);let u=()=>l&&n.source===`page`,d=!1,f=!1,p=!1,m=()=>{};l&&(c.onpaint=()=>{try{s.reset(),tn(i,s,a,!0),f=!0,F(),m()}catch{}});function h(e,t){let n=o.createShader(e);if(o.shaderSource(n,t),o.compileShader(n),!o.getShaderParameter(n,o.COMPILE_STATUS)){let e=o.getShaderInfoLog(n)||`Unknown shader error`;throw o.deleteShader(n),Error(e)}return n}let g=h(o.VERTEX_SHADER,er),_=[];function v(e){let t=h(o.FRAGMENT_SHADER,e),n=o.createProgram();if(o.attachShader(n,g),o.attachShader(n,t),o.linkProgram(n),o.deleteShader(t),!o.getProgramParameter(n,o.LINK_STATUS)){let e=o.getProgramInfoLog(n)||`Unknown program link error`;throw o.deleteProgram(n),Error(e)}let r={},i=o.getProgramParameter(n,o.ACTIVE_UNIFORMS);for(let e=0;e<i;e++){let t=o.getActiveUniform(n,e);r[t.name]=o.getUniformLocation(n,t.name)}let a={program:n,uniforms:r};return _.push(a),a}let y=v(tr),b=v(nr),ee=v(ir),te=v(ar),ne=v(or),x=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,x),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);function S(e){let t=o.createTexture();return o.bindTexture(o.TEXTURE_2D,t),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,e),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,e),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),t}function re(){let e=S(o.LINEAR),t=o.createFramebuffer();return o.bindFramebuffer(o.FRAMEBUFFER,t),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0),o.bindFramebuffer(o.FRAMEBUFFER,null),{texture:e,framebuffer:t,width:1,height:1}}function ie(e,t,n){(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,o.bindTexture(o.TEXTURE_2D,e.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null))}let ae=re(),oe=re(),C=re(),se=re(),ce=S(o.LINEAR),le=S(o.LINEAR),ue=S(o.LINEAR),de=S(o.LINEAR),w=1,et=7,T=12,tt=1,E=1,D=1,nt=``,rt=``,it=Math.random();function at(){let e=Math.max(4,Math.round(Math.max(n.cellSize,4)*w)),t=`${n.characters}|${n.fontFamily}|${e}`;if(t===nt)return;nt=t;let r=ti(n.characters,n.fontFamily,e);et=r.cellWidth,T=r.cellHeight,tt=r.count,o.bindTexture(o.TEXTURE_2D,le),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r.canvas)}let O=[1,1,1],ot=!0;function k(){let e=[1,1,1],t=a??r.parentElement??r;for(;t;){let n=sr(getComputedStyle(t).backgroundColor);if(n&&n[3]>.5){e=[n[0],n[1],n[2]];break}t=t.parentElement}O=n.background===`auto`?e:cr(n.background,e),ot=.2126*O[0]+.7152*O[1]+.0722*O[2]>.5}function A(){let e=n.colors.length?n.colors:ot?on:an,t=e.join(`,`);t!==rt&&(rt=t,o.bindTexture(o.TEXTURE_2D,ue),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,256,1,0,o.RGBA,o.UNSIGNED_BYTE,ei(e)))}let j=.25,M=document.createElement(`canvas`),N=M.getContext(`2d`),st=!1,P=0,ct=0;function lt(){if(!N||!a)return;let e=r.getBoundingClientRect(),t=Math.max(1,Math.round(e.width*j)),n=Math.max(1,Math.round(e.height*j));(M.width!==t||M.height!==n)&&(M.width=t,M.height=n),N.clearRect(0,0,t,n),N.fillStyle=`#fff`;let o=document.createTreeWalker(a,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(t){if(t.nodeType===Node.TEXT_NODE)return NodeFilter.FILTER_ACCEPT;if(t===r||t===i)return NodeFilter.FILTER_REJECT;let n=t.getBoundingClientRect();return n.width===0&&n.height===0?NodeFilter.FILTER_SKIP:n.bottom<e.top-400||n.top>e.bottom+400||n.right<e.left-400||n.left>e.right+400?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_SKIP}}),s=document.createRange(),c;for(;c=o.nextNode();){if(!c.textContent?.trim())continue;let t=c.parentElement;if(!t||t.checkVisibility&&!t.checkVisibility())continue;s.selectNodeContents(c);let n=s.getClientRects();for(let t=0;t<n.length;t++){let r=n[t];r.width<1||r.height<1||r.bottom<e.top||r.top>e.bottom||r.right<e.left||r.left>e.right||N.fillRect((r.left-e.left-2)*j,(r.top-e.top-2)*j,(r.width+4)*j,(r.height+4)*j)}}let l=a.querySelectorAll(`input, textarea, select`);for(let t=0;t<l.length;t++){let n=l[t].getBoundingClientRect();n.width<1||n.height<1||n.bottom<e.top||n.top>e.bottom||N.fillRect((n.left-e.left)*j,(n.top-e.top)*j,n.width*j,n.height*j)}st=!0}function F(){if(!u()||!n.keepText||P||d)return;let e=Math.max(0,120-(performance.now()-ct));P=window.setTimeout(()=>{P=0,ct=performance.now(),lt(),Z()},e)}function I(){let e=!1;w=ut(r,o);let t=Math.max(1,Math.round(r.clientWidth*w)),n=Math.max(1,Math.round(r.clientHeight*w));if((r.width!==t||r.height!==n)&&(r.width=t,r.height=n,e=!0),l){let t=Math.max(1,Math.round(i.clientWidth*w)),n=Math.max(1,Math.round(i.clientHeight*w));(i.width!==t||i.height!==n)&&(i.width=t,i.height=n,e=!0),c.requestPaint()}at(),E=Math.max(1,Math.ceil(r.width/et)),D=Math.max(1,Math.ceil(r.height/T)),ie(ae,E,D),ie(oe,E,D);let a=Math.max(1,Math.ceil(r.width/ln)),s=Math.max(1,Math.ceil(r.height/ln));return ie(C,a,s),ie(se,a,s),e}k(),A(),I();let L=[],R=[],z=new Float32Array(192),B=new Float32Array(16),V={x:0,y:0,tx:0,ty:0,sx:0,sy:0,has:!1,fresh:!0};function en(){if(l&&f){f=!1;try{o.bindTexture(o.TEXTURE_2D,ce),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,i),p=!1}catch(e){p||(p=!0,console.warn(`Asciify could not upload its content texture:`,e))}}}let H=0,rr=0;function U(e,t,n){o.activeTexture(o.TEXTURE0+e),o.bindTexture(o.TEXTURE_2D,t),n&&o.uniform1i(n,e)}function W(e){o.bindFramebuffer(o.FRAMEBUFFER,e?e.framebuffer:null),o.viewport(0,0,e?e.width:r.width,e?e.height:r.height),o.drawArrays(o.TRIANGLE_STRIP,0,4)}function lr(e){U(0,ae.texture,e.uField),U(1,oe.texture,e.uCells),U(2,le,e.uAtlas),U(3,ue,e.uRamp),U(4,de,e.uTextMask),o.uniform2f(e.uGrid,E,D),o.uniform2f(e.uCell,et,T),o.uniform2f(e.uResolution,r.width,r.height),o.uniform1f(e.uCount,tt),o.uniform1f(e.uDensity,K(n.density)),o.uniform1f(e.uOpacity,K(n.opacity)),o.uniform1f(e.uContrast,Math.max(n.contrast,0)),o.uniform1f(e.uFlicker,Y?0:K(n.flicker)),o.uniform1f(e.uDepth,K(n.depth)),o.uniform1f(e.uTime,H),o.uniform1f(e.uSeed,it),o.uniform1f(e.uPage,+!!u()),o.uniform1f(e.uLight,+!!ot),o.uniform1f(e.uKeepText,+!!n.keepText),o.uniform3f(e.uBg,O[0],O[1],O[2])}function ur(){en(),st&&(st=!1,o.bindTexture(o.TEXTURE_2D,de),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,M)),o.disable(o.BLEND);let e=Math.max(n.radius,4)*w,t=Math.max(n.trail,.05),r=performance.now()/1e3;z.fill(0);for(let i=0;i<L.length;i++){let a=L[i],o=Math.min((r-a.born)/t,1),s=1-o,c=.7+.75*o*K(n.flow)+.3*o;z[i*4]=a.x*w,z[i*4+1]=a.y*w,z[i*4+2]=s*s,z[i*4+3]=e*a.scale*c*(a.linked?1:-1)}B.fill(0);let a=n.click===`burst`?dn:un;for(let e=0;e<R.length;e++){let t=R[e],n=r-t.born,i=Math.max(0,1-n/a);B[e*4]=t.x*w,B[e*4+1]=t.y*w,B[e*4+2]=n,B[e*4+3]=i*i*(3-2*i)}let s=y.uniforms;o.useProgram(y.program),o.uniform2f(s.uGrid,E,D),o.uniform2f(s.uCell,et,T),o.uniform4fv(s[`uTrail[0]`],z),o.uniform1i(s.uTrailCount,L.length),o.uniform4fv(s[`uClicks[0]`],B),o.uniform1i(s.uClickMode,n.click===`wave`?1:n.click===`burst`?2:0),o.uniform1f(s.uRadius,e),o.uniform1f(s.uAmbient,K(n.ambient)),o.uniform1f(s.uFlow,K(n.flow)),o.uniform1f(s.uTime,H),o.uniform1f(s.uSeed,it),W(ae),u()&&(s=b.uniforms,o.useProgram(b.program),U(0,ce,s.uContent),o.uniform2f(s.uGrid,E,D),o.uniform2f(s.uCell,et,T),o.uniform2f(s.uResolution,i.width,i.height),o.uniform3f(s.uBg,O[0],O[1],O[2]),W(oe));let c=K(n.glow);if(c>0){s=ee.uniforms,o.useProgram(ee.program),lr(s),o.uniform2f(s.uHaloResolution,C.width,C.height),o.uniform1f(s.uDownscale,ln),W(C),s=te.uniforms,o.useProgram(te.program),o.uniform2f(s.uSize,C.width,C.height);for(let e of[1.25,2.75])U(0,C.texture,s.uSource),o.uniform2f(s.uStep,e/C.width,0),W(se),U(0,se.texture,s.uSource),o.uniform2f(s.uStep,0,e/C.height),W(C)}s=ne.uniforms,o.useProgram(ne.program),lr(s),U(5,C.texture,s.uHalo),o.uniform2f(s.uHaloResolution,C.width,C.height),o.uniform1f(s.uGlow,c),o.uniform1f(s.uGrain,K(n.grain)*.35),o.uniform1f(s.uVeil,K(n.veil)),o.uniform1f(s.uFrame,Y?0:rr%1024),W(null)}let dr=0,ni=performance.now(),G=!1,q=!0,J=window.matchMedia(`(prefers-reduced-motion: reduce)`),Y=J.matches;function ri(e){let t=Math.max(n.trail,.05);for(;L.length&&e-L[0].born>t;)L.shift();let r=n.click===`burst`?dn:un;for(;R.length&&e-R[0].born>r;)R.shift()}function ii(e){if(d)return;if(!q){G=!1;return}let t=Math.min((e-ni)/1e3,.05);ni=e,Y||(H+=t,rr+=1),ri(e/1e3);let r=X(t,e/1e3),i=K(n.ambient)>0&&!Y,a=L.length>0||R.length>0||i||r;ur(),!a&&!f&&!st?G=!1:dr=requestAnimationFrame(ii)}function X(e,t){let r=Y?0:K(n.flow),i=Math.exp(-e*2.6);for(let t of L)t.x+=t.vx*e,t.y+=t.vy*e,t.vx*=i,t.vy*=i;if(!V.has)return!1;let a=Y?1:1-Math.exp(-e*16),o=V.x,s=V.y;V.x+=(V.tx-V.x)*a,V.y+=(V.ty-V.y)*a;let c=Math.max(n.cellSize*.6,4),l=Math.hypot(V.x-V.sx,V.y-V.sy),u=Math.hypot(V.tx-V.x,V.ty-V.y)>.5;if(!V.fresh&&l<c)return u;let d=Math.max(e,1/240),f=(V.x-o)/d,p=(V.y-s)/d,m=Math.hypot(f,p),h=Math.random()*Math.PI*2,g=45*r;return L.push({x:V.x,y:V.y,vx:f*.12*r+Math.cos(h)*g,vy:p*.12*r+Math.sin(h)*g,born:t,scale:.75+.45*Math.min(m/2e3,1),linked:!V.fresh&&L.length>0}),L.length>sn&&L.shift(),V.sx=V.x,V.sy=V.y,V.fresh=!1,u}function Z(){d||G||!q||(G=!0,ni=performance.now(),dr=requestAnimationFrame(ii))}m=Z,Z();function ai(){Y=J.matches,Z()}J.addEventListener(`change`,ai);let oi=0;function Q(){k(),A(),Z(),window.clearTimeout(oi),oi=window.setTimeout(()=>{k(),A(),Z()},300)}let si=new MutationObserver(Q);si.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]});let ci=window.matchMedia(`(prefers-color-scheme: dark)`);ci.addEventListener(`change`,Q);function $(){nt=``,I(),F(),Z()}document.fonts?.addEventListener(`loadingdone`,$);let li=r.getBoundingClientRect(),ui=()=>{li=r.getBoundingClientRect()},di=dt(()=>{ui(),I(),F(),Z()});di.observe(r),a&&di.observe(a),window.addEventListener(`resize`,ui,{passive:!0}),window.addEventListener(`scroll`,ui,{capture:!0,passive:!0});let ea=!0;function ta(){(q=ea&&document.visibilityState!==`hidden`)?Z():G&&=(cancelAnimationFrame(dr),!1)}let na=new IntersectionObserver(e=>{ea=e[e.length-1]?.isIntersecting??!0,ta()});document.addEventListener(`visibilitychange`,ta),na.observe(r);function ra(e){let t=e.clientX-li.left,r=e.clientY-li.top,i=Math.max(n.radius,4);return{x:t,y:r,inside:t>-i&&r>-i&&t<li.width+i&&r<li.height+i}}function ia(e){let{x:t,y:n,inside:r}=ra(e);r?(V.has||(V.x=V.sx=t,V.y=V.sy=n,V.fresh=!0),V.tx=t,V.ty=n,V.has=!0,Z()):V.has=!1}function aa(e){if(n.click===`none`||Y)return;let{x:t,y:r,inside:i}=ra(e);i&&(R.push({x:t,y:r,born:performance.now()/1e3}),R.length>cn&&R.shift(),Z())}function oa(){V.has=!1}window.addEventListener(`pointermove`,ia,{passive:!0}),window.addEventListener(`pointerdown`,aa,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,oa,{passive:!0}),window.addEventListener(`scroll`,F,{capture:!0,passive:!0});let sa=new MutationObserver(F);return a&&sa.observe(a,{childList:!0,characterData:!0,subtree:!0}),F(),{setOptions(e){e=nn(rn,e);let t=!1;for(let[r,i]of Object.entries(e)){let e=n[r];if(Array.isArray(i)&&Array.isArray(e)){if(i.length!==e.length||i.some((t,n)=>t!==e[n])){t=!0;break}}else if(e!==i){t=!0;break}}Object.assign(n,e),t&&(k(),A(),I(),F(),Z())},resize(){ui(),I(),k(),A(),F(),Z()},destroy(){d=!0,cancelAnimationFrame(dr),window.clearTimeout(oi),window.clearTimeout(P),di.disconnect(),window.removeEventListener(`resize`,ui),window.removeEventListener(`scroll`,ui,!0),na.disconnect(),document.removeEventListener(`visibilitychange`,ta),si.disconnect(),ci.removeEventListener(`change`,Q),J.removeEventListener(`change`,ai),document.fonts?.removeEventListener(`loadingdone`,$),window.removeEventListener(`pointermove`,ia),window.removeEventListener(`pointerdown`,aa),document.documentElement.removeEventListener(`pointerleave`,oa),window.removeEventListener(`scroll`,F,{capture:!0}),sa.disconnect();for(let e of[ae,oe,C,se])o.deleteTexture(e.texture),o.deleteFramebuffer(e.framebuffer);o.deleteTexture(ce),o.deleteTexture(le),o.deleteTexture(ue),o.deleteTexture(de);for(let e of _)o.deleteProgram(e.program);o.deleteShader(g),o.deleteBuffer(x),l&&(c.onpaint=null)}}}function K(e){return Math.min(Math.max(e,0),1)}function q(){let e=getComputedStyle(document.documentElement).getPropertyValue(`--accent`).trim();return/^#[0-9a-f]{6}$/i.test(e)?e:`#c8ff4d`}function J(e,t){let n=t<0?0:255;return`#`+[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)).map(e=>Math.round(e+(n-e)*Math.abs(t))).map(e=>e.toString(16).padStart(2,`0`)).join(``)}function Y(){let e=q();return[J(e,-.6),J(e,-.15),e,J(e,.75)]}function ri(e){let{isOver:t,frame:n}=e,r=new AbortController,i=AbortSignal.any([e.signal,r.signal]),a=document.createElement(`canvas`);a.setAttribute(`aria-hidden`,`true`),a.style.cssText=`position:absolute;inset:0;z-index:3;display:block;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .35s`,n.append(a),i.addEventListener(`abort`,()=>a.remove(),{once:!0});let o={colors:Y(),background:`#131118`,fontFamily:`"JetBrains Mono", ui-monospace, monospace`,cellSize:14,depth:0,glow:.12,grain:0,veil:0,flicker:.3,contrast:1.3,radius:120},s=ni({output:a},o);if(!s)return;i.addEventListener(`abort`,()=>s.destroy(),{once:!0});let c=q(),l=new MutationObserver(()=>{let e=q();e!==c&&(c=e,s.setOptions({...o,colors:Y()}))});l.observe(document.documentElement,{attributes:!0,attributeFilter:[`style`]}),i.addEventListener(`abort`,()=>l.disconnect(),{once:!0}),a.addEventListener(`webglcontextlost`,e=>e.preventDefault(),{signal:i}),a.addEventListener(`webglcontextrestored`,()=>{r.abort(),ri(e)},{signal:i});let u=e=>{a.style.opacity=e?`1`:`0`};n.addEventListener(`pointermove`,e=>u(t(e)),{passive:!0,signal:i}),n.addEventListener(`pointerdown`,e=>u(t(e)),{passive:!0,signal:i}),n.addEventListener(`pointerleave`,()=>u(!1),{passive:!0,signal:i})}async function ii(e,t){let n=e.querySelector(`.art`);n&&(await z({stage:n,frame:e,src:`pro/portrait-circles.bin`,signal:t}),t.aborted||ri({frame:e,isOver:()=>!0,signal:t}))}var X={kicker:{en:`Full stack developer`,pt:`Desenvolvedor full stack`},title:{en:`Custom software, built to last.`,pt:`Software pensado para o seu negócio.`},subtitle:{en:`I develop the apps your customers use, the tools your team relies on, and the systems that connect them.`,pt:`Desenvolvo os apps que seus clientes usam, as ferramentas em que sua equipe confia e os sistemas que conectam tudo isso.`},contact:{en:`Contact me`,pt:`Fale comigo`},downloadCv:{en:`Download CV`,pt:`Baixar CV`}};function Z(){let e=d(ii),t=r();return m.jsxs(`header`,{className:`pro-hero`,ref:e,children:[m.jsxs(`div`,{className:`text`,children:[m.jsx(`p`,{className:`kick`,children:t(X.kicker)}),m.jsx(`h1`,{children:t(X.title)}),m.jsx(`p`,{className:`sub`,children:t(X.subtitle)}),m.jsxs(`div`,{className:`ctas`,children:[m.jsx(`a`,{className:`btn main`,href:`#contact`,children:t(X.contact)}),m.jsx(`a`,{className:`btn alt`,href:`#`,children:t(X.downloadCv)})]})]}),m.jsx(`div`,{className:`art`})]})}function ai({service:e}){let t=r();return m.jsxs(`div`,{className:`service-card`,children:[m.jsxs(`div`,{className:`top`,children:[m.jsx(`div`,{className:`icon`,children:m.jsx(`svg`,{viewBox:`0 0 24 24`,children:e.icon})}),m.jsx(`h3`,{children:t(e.title)})]}),m.jsx(`p`,{children:t(e.text)})]})}var oi=[{title:{en:`Apps and websites`,pt:`Apps e sites`},text:{en:`Phone apps and web systems: the app your customers order or book through, and the tools your team uses every day.`,pt:`Apps de celular e sistemas web: o app em que seus clientes fazem pedidos ou agendam, e as ferramentas que sua equipe usa todo dia.`},icon:m.jsxs(m.Fragment,{children:[m.jsx(`rect`,{x:`2`,y:`4`,width:`14`,height:`11`,rx:`2`}),m.jsx(`path`,{d:`M6 19h6M9 15v4`}),m.jsx(`rect`,{x:`17`,y:`8`,width:`5`,height:`11`,rx:`1.5`})]})},{title:{en:`Back end and APIs`,pt:`Back end e APIs`},text:{en:`The servers and databases behind your apps, so every screen shows the same data at the same time.`,pt:`Os servidores e bancos de dados por trás dos seus apps, para que toda tela mostre os mesmos dados ao mesmo tempo.`},icon:m.jsxs(m.Fragment,{children:[m.jsx(`ellipse`,{cx:`12`,cy:`5`,rx:`8`,ry:`3`}),m.jsx(`path`,{d:`M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5`}),m.jsx(`path`,{d:`M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3`})]})},{title:{en:`Devices and firmware`,pt:`Dispositivos e firmware`},text:{en:`Software that talks to machines, firmware and the other systems you already use.`,pt:`Software que conversa com máquinas, firmware e os outros sistemas que você já usa.`},icon:m.jsxs(m.Fragment,{children:[m.jsx(`rect`,{x:`6`,y:`6`,width:`12`,height:`12`,rx:`2`}),m.jsx(`rect`,{x:`9.5`,y:`9.5`,width:`5`,height:`5`,rx:`1`}),m.jsx(`path`,{d:`M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4`})]})}],Q={label:{en:`Services`,pt:`Serviços`},title:{en:`What I build`,pt:`O que eu faço`},lede:{en:`Phone apps, web systems, and the servers and devices they talk to.`,pt:`Apps de celular, sistemas web, e os servidores e dispositivos com que eles conversam.`}};function si(){let e=r();return m.jsxs(`section`,{className:`services-section wrap sec`,id:`services`,children:[m.jsx(`p`,{className:`label`,children:e(Q.label)}),m.jsx(`h2`,{className:`h2`,children:e(Q.title)}),m.jsx(`p`,{className:`lede`,children:e(Q.lede)}),m.jsx(`div`,{className:`offer`,children:oi.map(e=>m.jsx(ai,{service:e},e.title.en))})]})}var ci=[{id:`about`,label:{en:`About me`,pt:`Sobre mim`}},{id:`services`,label:{en:`Services`,pt:`Serviços`}},{id:`work`,label:{en:`Work`,pt:`Trabalhos`}},{id:`process`,label:{en:`Process`,pt:`Processo`}},{id:`courses`,label:{en:`Courses`,pt:`Cursos`}},{id:`contact`,label:{en:`Say hi`,pt:`Diga oi`}}],$={aboutTitle:{en:`About me`,pt:`Sobre mim`},workLabel:{en:`Client work`,pt:`Projetos para clientes`},workTitle:{en:`Built for real companies.`,pt:`Feito para empresas reais.`},workLede:{en:`Real products, used by real people, every day.`,pt:`Produtos reais, usados por pessoas reais, todos os dias.`},coursesLabel:{en:`Courses`,pt:`Cursos`},coursesTitle:{en:`Where I learned`,pt:`Onde aprendi`},coursesLede:{en:`My degree and the courses I took, newest first.`,pt:`Minha graduação e os cursos que fiz, dos mais recentes aos mais antigos.`}};function li({onSwitchMode:t}){let n=r();return p.useEffect(()=>{let t=new AbortController,{signal:n}=t;return f({color:e,hideOver:`.pro-hero`,signal:n}),()=>t.abort()},[]),m.jsxs(`div`,{className:`pro-page`,children:[m.jsx(u,{sections:ci,current:`pro`,onSwitchMode:t,heroSelector:`.pro-hero`}),m.jsx(Z,{}),m.jsxs(`main`,{children:[m.jsx(c,{children:m.jsx(`h2`,{className:`h2`,children:n($.aboutTitle)})}),m.jsx(si,{}),m.jsxs(o,{id:`work`,children:[m.jsx(`p`,{className:`label`,children:n($.workLabel)}),m.jsx(`h2`,{className:`h2`,children:n($.workTitle)}),m.jsx(`p`,{className:`lede`,children:n($.workLede)})]}),m.jsx(v,{}),m.jsxs(s,{children:[m.jsx(`p`,{className:`label`,children:n($.coursesLabel)}),m.jsx(`h2`,{className:`h2`,children:n($.coursesTitle)}),m.jsx(`p`,{className:`lede`,children:n($.coursesLede)})]}),m.jsx(a,{})]}),m.jsx(l,{})]})}export{li as ProPage};