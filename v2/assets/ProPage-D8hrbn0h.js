import{i as e,n as t,o as n}from"./preload-helper-Bgrf9lsE.js";import{a as r,c as i,i as a,l as o,n as s,o as c,r as l,s as u,t as d,u as f}from"./onAbort-Dc4Zn5Ed.js";import{a as p,n as m,t as h}from"./site-BekPJzxl.js";var g=n(e(),1),_=t();function v({title:e,text:t}){return _.jsxs(`div`,{className:`process-step`,children:[_.jsx(`h3`,{children:e}),_.jsx(`p`,{children:t})]})}var y=[{title:`Understand`,text:`We talk through what you need and agree on a plan.`},{title:`Build in steps`,text:`You see progress early, and we fine-tune details as we go.`},{title:`Deliver`,text:`It goes live, with everything you need to keep it running.`}];function ee(){return _.jsxs(`section`,{className:`process-section wrap sec`,id:`process`,children:[_.jsx(`p`,{className:`label`,children:`How I work`}),_.jsx(`h2`,{className:`h2`,children:`How a project goes.`}),_.jsx(`div`,{className:`steps`,children:y.map(e=>_.jsx(v,{title:e.title,text:e.text},e.title))})]})}var te=120,ne=0,re=.05,ie=.64,b=1,ae=820,oe=.75,se=45,ce=.3,x=1700,le=24,ue=1,de=1.3,et=0,tt=12;async function S(e){let t=new Uint8Array(await(await fetch(e)).arrayBuffer()),n=t[0]|t[1]<<8,r=t[2]|t[3]<<8,i=[],a=4,o=(e,n,r)=>{let s=t[a++];if(s===255){let t=r/2;o(e,n,t),o(e+t,n,t),o(e,n+t,t),o(e+t,n+t,t)}else s!==254&&i.push({x:e+r/2,y:n+r/2,span:r,size:s/250})};for(let e=0;e<r;e++)for(let t=0;t<n;t++)o(t*8,e*8,8);return{cols:n*8,rows:r*8,circles:i}}var nt=.9,C=1.6,rt=.06;async function w({stage:e,frame:t,src:n,color:r=`#f1ecf6`,signal:i}){let a=await S(n);if(i.aborted)return null;let o=document.createElement(`canvas`),s=o.getContext(`2d`);o.setAttribute(`aria-label`,`Portrait of Nassinger made of white circles that ripple under the pointer`),o.style.cssText=`position:absolute;inset:0;z-index:1;display:block;width:100%;height:100%;touch-action:pan-y`,t.prepend(o);let c=a.circles,l=c.length,u=new Float32Array(l),f=new Float32Array(l),p=new Float32Array(l),m=new Float32Array(l),h=new Float32Array(l),g=new Float32Array(l),_=new Float32Array(l),v=a.cols/2,y=a.rows/2,ee=Math.max(...c.map(e=>Math.hypot(e.x-v,e.y-y)),1e-6),w=Float32Array.from(c,e=>1-nt*(Math.hypot(e.x-v,e.y-y)/ee)**C),T=0,E=0,D=0,O=1,it=window.devicePixelRatio||1,at={width:0,height:0,ratio:0},k=null,A={x:-1e4,y:-1e4},ot=c.filter((e,t)=>e.size*e.span*w[t]>=.5),st=Math.min(...ot.map(e=>e.y-e.span/2)),ct=Math.max(...ot.map(e=>e.y+e.span/2)),lt=Math.max(...ot.map(e=>e.x+e.span/2)),j=n=>{let r=window.devicePixelRatio||1,i=o.getBoundingClientRect();at={width:t.clientWidth,height:t.clientHeight,ratio:r},E=i.width,D=i.height,o.width=k?.width??Math.round(E*r),o.height=k?.height??Math.round(D*r),O=o.width/E,s.setTransform(O,0,0,o.height/D,0,0);let l=t.getBoundingClientRect(),d=e.getBoundingClientRect(),h=r/it*D*oe,g=Math.min(Math.min(d.height,ae,h)/a.rows,E/a.cols),v=g*a.cols,y=d.right-l.left,ee=Math.min(Math.max(y-lt*g+rt*v,0),E-v),te=d.top-l.top,ne=(D-(ct-st)*g)/2-st*g,re=Math.min(Math.max(ne,te-st*g),te+d.height-ct*g),ie=T;T=g,c.forEach((e,t)=>{let r=u[t],i=f[t];if(u[t]=ee+e.x*g,f[t]=re+e.y*g,_[t]=e.size*b*e.span*g*w[t],n){let e=Math.random()*Math.PI*2,n=80+Math.random()*240;p[t]=u[t]+Math.cos(e)*n,m[t]=f[t]+Math.sin(e)*n}else{let e=ie>0?g/ie:1;p[t]=u[t]+(p[t]-r)*e,m[t]=f[t]+(m[t]-i)*e}})},ut=e=>{let t=ie**e;for(let n=0;n<l;n++){let r=(u[n]-p[n])*re,i=(f[n]-m[n])*re,a=p[n]-A.x,o=m[n]-A.y,s=a*a+o*o;if(s<14400&&s>.01){let e=Math.sqrt(s),t=(1-e/te)**2*ne;r+=a/e*t,i+=o/e*t}h[n]=(h[n]+r*e)*t,g[n]=(g[n]+i*e)*t,p[n]+=h[n]*e,m[n]+=g[n]*e}},M=[],dt={x:-1e4,y:-1e4},N=e=>{M.push({x:A.x,y:A.y,born:performance.now(),strength:e}),M.length>tt&&M.shift(),dt={x:A.x,y:A.y}},en=(e,t,n)=>{let r=0,i=0,a=0;for(let o of M){let s=e-o.born,c=t-o.x,l=n-o.y,u=Math.sqrt(c*c+l*l)||1,d=(u-s*ce)/le;if(d<-3||d>3)continue;let f=(1-s/x)**2*o.strength,p=Math.cos(d*Math.PI/2)*Math.exp(-d*d)*f;r+=p,i+=c/u*Math.max(p,0),a+=l/u*Math.max(p,0)}return{swell:r,shiftX:i*et,shiftY:a*et}},tn=e=>{for(;M.length&&e-M[0].born>x;)M.shift();s.clearRect(0,0,E,D),s.fillStyle=r;for(let t=0;t<l;t++){let n=_[t]/2,r=p[t],i=m[t];if(M.length){let{swell:a,shiftX:o,shiftY:s}=en(e,u[t],f[t]);n*=Math.min(Math.max(1+a,.2),2.2),r+=o,i+=s}let a=n*2*O;if(a<1){let e=1/O;s.globalAlpha=Math.PI/4*a*a,s.fillRect(Math.floor(r*O)*e,Math.floor(i*O)*e,e,e),s.globalAlpha=1}else s.beginPath(),s.arc(r,i,n,0,Math.PI*2),s.fill()}},nn=e=>{let t=o.getBoundingClientRect();A.x=e.clientX-t.left,A.y=e.clientY-t.top,A.x<0||A.y<0||A.x>E||A.y>D||(e.type===`pointerdown`?N(de):Math.hypot(A.x-dt.x,A.y-dt.y)>=se&&N(ue))},rn=()=>{A.x=-1e4,A.y=-1e4};window.addEventListener(`pointermove`,nn,{passive:!0,signal:i}),window.addEventListener(`pointerdown`,nn,{passive:!0,signal:i}),window.addEventListener(`pointerup`,e=>e.pointerType!==`mouse`&&rn(),{signal:i}),document.documentElement.addEventListener(`pointerleave`,rn,{signal:i});let an=!0,on=0,P=performance.now(),sn=e=>{if(on=0,!an)return;let n=Math.min((e-P)/(1e3/60),3);P=e,(t.clientWidth!==at.width||t.clientHeight!==at.height||(window.devicePixelRatio||1)!==at.ratio)&&j(!1);let r=Math.ceil(n);for(let e=0;e<r;e++)ut(n/r);tn(e),on=requestAnimationFrame(sn)},cn=()=>{on||=(P=performance.now(),requestAnimationFrame(sn))},F=new IntersectionObserver(([e])=>{(an=e.isIntersecting)&&cn()}),I=new ResizeObserver(()=>j(!1)),L=new ResizeObserver(([e])=>{let t=e.devicePixelContentBoxSize?.[0];t&&(k={width:t.inlineSize,height:t.blockSize},k.width!==o.width||k.height!==o.height)&&j(!1)});F.observe(e),window.addEventListener(`resize`,()=>j(!1),{signal:i}),d(i,()=>{cancelAnimationFrame(on),an=!1,F.disconnect(),I.disconnect(),L.disconnect(),o.remove()}),I.observe(e),I.observe(t);try{L.observe(o,{box:`device-pixel-content-box`})}catch{k=null}return j(!0),cn(),{isNearDots:(e,t,n,r=1)=>{let i=o.getBoundingClientRect(),a=e-i.left,s=t-i.top;for(let e=0;e<l;e++){if(_[e]<r)continue;let t=n+_[e]/2,i=u[e]-a,o=f[e]-s;if(i*i+o*o<=t*t)return!0}return!1}}}var T=new WeakMap;function E(e,t){let n=window.visualViewport?.scale||1,r=Math.min(window.devicePixelRatio||1,2)*n,i=Math.max(e.clientWidth,1),a=Math.max(e.clientHeight,1),o=8192;if(t){let e=T.get(t);e===void 0&&(e=Math.min(o,t.getParameter(t.MAX_TEXTURE_SIZE),t.getParameter(t.MAX_RENDERBUFFER_SIZE)),T.set(t,e)),o=e}return Math.min(r,o/Math.max(i,a),Math.sqrt(16777216/(i*a)))}function D(e){let t=window.visualViewport,n=0,r=!1,i=()=>{n||r||(n=requestAnimationFrame(()=>{n=0,e()}))},a=new ResizeObserver(i);return window.addEventListener(`resize`,i,{passive:!0}),t?.addEventListener(`resize`,i,{passive:!0}),{observe(e,t){a.observe(e,t)},unobserve(e){a.unobserve(e)},disconnect(){r=!0,a.disconnect(),cancelAnimationFrame(n),window.removeEventListener(`resize`,i),t?.removeEventListener(`resize`,i)}}}var O=new WeakMap;function it(e){let t=performance.now(),n=O.get(e);if(n&&t-n.at<500)return n.layers;let r=[];for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t).backgroundColor,n=1;if(!e||e===`transparent`)n=0;else{let t=/\/\s*([\d.]+)(%?)\s*\)$/.exec(e),r=/^rgba\(([^)]+)\)$/.exec(e);t?n=Number(t[1])/(t[2]?100:1):r&&(n=Number(r[1].split(`,`)[3]??1))}if(n>0&&(r.unshift(e),n>=1))break}return O.set(e,{at:t,layers:r}),r}function at(e,t,n,r=!1){if(r)for(let n of it(e))t.fillStyle=n,t.fillRect(0,0,e.width,e.height);let i=t.drawElementImage(n,0,0),a=e;i&&typeof a.updateElementGeometry==`function`&&a.updateElementGeometry(n,{canvasTransform:i})}function k(e,t){let n={};for(let r of Object.keys(t)){let i=t[r];n[r]=i===void 0?e[r]:i}return n}var A={source:`gradient`,colors:[],characters:` .-=+xX0S8#@`,fontFamily:`"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,cellSize:12,radius:140,trail:.9,flow:.5,density:.75,opacity:1,contrast:1,glow:.6,depth:.3,flicker:.5,grain:.15,veil:.35,background:`auto`,click:`wave`,ambient:0,keepText:!0},ot=[`#1e3fd8`,`#38bdf8`,`#a5d8ff`,`#f6f8ff`],st=[`#a5d8ff`,`#38bdf8`,`#1e3fd8`,`#0b1d6e`],ct=48,lt=4,j=4,ut=1.6,M=1.1,dt=`#version 300 es
layout(location = 0) in vec2 aPos;
void main () {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,N=`
float hash12 (vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float luma (vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}
`,en=`#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uGrid;
uniform vec2 uCell;
uniform vec4 uTrail[${ct}];
uniform int uTrailCount;
uniform vec4 uClicks[${lt}];
uniform int uClickMode;
uniform float uRadius;
uniform float uAmbient;
uniform float uFlow;
uniform float uTime;
uniform float uSeed;
${N}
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
  for (int i = 0; i < ${ct}; i++) {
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
  for (int i = 0; i < ${lt}; i++) {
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
}`,tn=`#version 300 es
precision highp float;
out vec4 outColor;
uniform sampler2D uContent;
uniform vec2 uGrid;
uniform vec2 uCell;
uniform vec2 uResolution;
uniform vec3 uBg;
${N}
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
}`,nn=`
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
${N}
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
`,rn=`#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uHaloResolution;
uniform float uDownscale;
${nn}
void main () {
  vec2 px = vec2(gl_FragCoord.x, uHaloResolution.y - gl_FragCoord.y) * uDownscale;
  outColor = glyphAt(px, true) * (1.0 - textAt(px));
}`,an=`#version 300 es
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
}`,on=`#version 300 es
precision highp float;
out vec4 outColor;
uniform sampler2D uHalo;
uniform vec2 uHaloResolution;
uniform float uGlow;
uniform float uGrain;
uniform float uVeil;
uniform float uFrame;
${nn}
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
  vec2 huv = px / (uHaloResolution * ${j.toFixed(1)});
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
}`,P={ctx:null};function sn(e){if(typeof document>`u`)return null;if(!P.ctx){let e=document.createElement(`canvas`);e.width=e.height=1,P.ctx=e.getContext(`2d`,{willReadFrequently:!0})}let t=P.ctx;if(!t)return null;t.clearRect(0,0,1,1),t.fillStyle=`#000`,t.fillStyle=e,t.fillRect(0,0,1,1);let[n,r,i,a]=t.getImageData(0,0,1,1).data;return[n/255,r/255,i/255,a/255]}function cn(e,t){let n=sn(e);return!n||n[3]===0?t:[n[0],n[1],n[2]]}function F(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}function I(e){let t=Math.min(Math.max(e,0),1);return t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055}function L([e,t,n]){let r=F(e),i=F(t),a=F(n),o=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*a),s=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*a),c=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*c,1.9779984951*o-2.428592205*s+.4505937099*c,.0259040371*o+.7827717662*s-.808675766*c]}function R([e,t,n]){let r=(e+.3963377774*t+.2158037573*n)**3,i=(e-.1055613458*t-.0638541728*n)**3,a=(e-.0894841775*t-1.291485548*n)**3;return[I(4.0767416621*r-3.3077115913*i+.2309699292*a),I(-1.2684380046*r+2.6097574011*i-.3413193965*a),I(-.0041960863*r-.7034186147*i+1.707614701*a)]}function ln(e,t=256){let n=(e.length?e:ot).map(e=>L(cn(e,[1,1,1])));n.length===1&&n.push(n[0]);let r=new Uint8Array(t*4);for(let e=0;e<t;e++){let i=e/(t-1)*(n.length-1),a=Math.min(Math.floor(i),n.length-2),o=i-a,s=n[a],c=n[a+1],l=R([s[0]+(c[0]-s[0])*o,s[1]+(c[1]-s[1])*o,s[2]+(c[2]-s[2])*o]);r[e*4]=Math.round(l[0]*255),r[e*4+1]=Math.round(l[1]*255),r[e*4+2]=Math.round(l[2]*255),r[e*4+3]=255}return r}function un(e,t,n){let r=Array.from(e.length?e:A.characters),i=Math.max(4,Math.round(n)),a=Math.max(3,Math.round(i*.62)),o=document.createElement(`canvas`);o.width=a*r.length,o.height=i*2;let s=o.getContext(`2d`);if(!s)return{canvas:o,count:r.length,cellWidth:a,cellHeight:i};s.font=`500 ${i*.8}px ${t}`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=`#fff`;let c=Math.max(1,i*.14),l=o.width+i*4;return r.forEach((e,t)=>{let n=t*a+a/2,r=i/2+i*.04;s.save(),s.beginPath(),s.rect(t*a,0,a,i),s.clip(),s.fillText(e,n,r),s.restore(),s.save(),s.beginPath(),s.rect(t*a,i,a,i),s.clip(),s.shadowColor=`#fff`,s.shadowBlur=c,s.shadowOffsetX=l,s.fillText(e,n-l,r+i),s.restore()}),{canvas:o,count:r.length,cellWidth:a,cellHeight:i}}function z(e,t={}){try{return B(e,t)}catch(e){return console.error(`Asciify initialization failed:`,e),null}}function B(e,t){let n={...A,...k(A,t)},{output:r}=e,i=e.source??null,a=e.content??null,o=r.getContext(`webgl2`,{alpha:!0,depth:!1,stencil:!1,antialias:!1,premultipliedAlpha:!0});if(!o||o.isContextLost())return null;let s=i?i.getContext(`2d`):null,c=i,l=!!((typeof navigator>`u`||navigator.userAgentData?.platform!==`Android`&&!/Android/i.test(navigator.userAgent))&&i&&a&&i.contains(a)&&s&&typeof s.drawElementImage==`function`&&typeof c?.requestPaint==`function`);l&&function(e,t){`content`in e?(e.setAttribute(`content`,`drawable`),t.setAttribute(`drawable`,``)):e.setAttribute(`layoutsubtree`,``)}(i,a);let u=()=>l&&n.source===`page`,d=!1,f=!1,p=!1,m=()=>{};l&&(c.onpaint=()=>{try{s.reset(),at(i,s,a,!0),f=!0,U(),m()}catch{}});function h(e,t){let n=o.createShader(e);if(o.shaderSource(n,t),o.compileShader(n),!o.getShaderParameter(n,o.COMPILE_STATUS)){let e=o.getShaderInfoLog(n)||`Unknown shader error`;throw o.deleteShader(n),Error(e)}return n}let g=h(o.VERTEX_SHADER,dt),_=[];function v(e){let t=h(o.FRAGMENT_SHADER,e),n=o.createProgram();if(o.attachShader(n,g),o.attachShader(n,t),o.linkProgram(n),o.deleteShader(t),!o.getProgramParameter(n,o.LINK_STATUS)){let e=o.getProgramInfoLog(n)||`Unknown program link error`;throw o.deleteProgram(n),Error(e)}let r={},i=o.getProgramParameter(n,o.ACTIVE_UNIFORMS);for(let e=0;e<i;e++){let t=o.getActiveUniform(n,e);r[t.name]=o.getUniformLocation(n,t.name)}let a={program:n,uniforms:r};return _.push(a),a}let y=v(en),ee=v(tn),te=v(rn),ne=v(an),re=v(on),ie=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,ie),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);function b(e){let t=o.createTexture();return o.bindTexture(o.TEXTURE_2D,t),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,e),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,e),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),t}function ae(){let e=b(o.LINEAR),t=o.createFramebuffer();return o.bindFramebuffer(o.FRAMEBUFFER,t),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0),o.bindFramebuffer(o.FRAMEBUFFER,null),{texture:e,framebuffer:t,width:1,height:1}}function oe(e,t,n){(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,o.bindTexture(o.TEXTURE_2D,e.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null))}let se=ae(),ce=ae(),x=ae(),le=ae(),ue=b(o.LINEAR),de=b(o.LINEAR),et=b(o.LINEAR),tt=b(o.LINEAR),S=1,nt=7,C=12,rt=1,w=1,T=1,O=``,it=``,N=Math.random();function nn(){let e=Math.max(4,Math.round(Math.max(n.cellSize,4)*S)),t=`${n.characters}|${n.fontFamily}|${e}`;if(t===O)return;O=t;let r=un(n.characters,n.fontFamily,e);nt=r.cellWidth,C=r.cellHeight,rt=r.count,o.bindTexture(o.TEXTURE_2D,de),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r.canvas)}let P=[1,1,1],F=!0;function I(){let e=[1,1,1],t=a??r.parentElement??r;for(;t;){let n=sn(getComputedStyle(t).backgroundColor);if(n&&n[3]>.5){e=[n[0],n[1],n[2]];break}t=t.parentElement}P=n.background===`auto`?e:cn(n.background,e),F=.2126*P[0]+.7152*P[1]+.0722*P[2]>.5}function L(){let e=n.colors.length?n.colors:F?st:ot,t=e.join(`,`);t!==it&&(it=t,o.bindTexture(o.TEXTURE_2D,et),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,256,1,0,o.RGBA,o.UNSIGNED_BYTE,ln(e)))}let R=.25,z=document.createElement(`canvas`),B=z.getContext(`2d`),H=!1,dn=0,er=0;function tr(){if(!B||!a)return;let e=r.getBoundingClientRect(),t=Math.max(1,Math.round(e.width*R)),n=Math.max(1,Math.round(e.height*R));(z.width!==t||z.height!==n)&&(z.width=t,z.height=n),B.clearRect(0,0,t,n),B.fillStyle=`#fff`;let o=document.createTreeWalker(a,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(t){if(t.nodeType===Node.TEXT_NODE)return NodeFilter.FILTER_ACCEPT;if(t===r||t===i)return NodeFilter.FILTER_REJECT;let n=t.getBoundingClientRect();return n.width===0&&n.height===0?NodeFilter.FILTER_SKIP:n.bottom<e.top-400||n.top>e.bottom+400||n.right<e.left-400||n.left>e.right+400?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_SKIP}}),s=document.createRange(),c;for(;c=o.nextNode();){if(!c.textContent?.trim())continue;let t=c.parentElement;if(!t||t.checkVisibility&&!t.checkVisibility())continue;s.selectNodeContents(c);let n=s.getClientRects();for(let t=0;t<n.length;t++){let r=n[t];r.width<1||r.height<1||r.bottom<e.top||r.top>e.bottom||r.right<e.left||r.left>e.right||B.fillRect((r.left-e.left-2)*R,(r.top-e.top-2)*R,(r.width+4)*R,(r.height+4)*R)}}let l=a.querySelectorAll(`input, textarea, select`);for(let t=0;t<l.length;t++){let n=l[t].getBoundingClientRect();n.width<1||n.height<1||n.bottom<e.top||n.top>e.bottom||B.fillRect((n.left-e.left)*R,(n.top-e.top)*R,n.width*R,n.height*R)}H=!0}function U(){if(!u()||!n.keepText||dn||d)return;let e=Math.max(0,120-(performance.now()-er));dn=window.setTimeout(()=>{dn=0,er=performance.now(),tr(),Q()},e)}function W(){let e=!1;S=E(r,o);let t=Math.max(1,Math.round(r.clientWidth*S)),n=Math.max(1,Math.round(r.clientHeight*S));if((r.width!==t||r.height!==n)&&(r.width=t,r.height=n,e=!0),l){let t=Math.max(1,Math.round(i.clientWidth*S)),n=Math.max(1,Math.round(i.clientHeight*S));(i.width!==t||i.height!==n)&&(i.width=t,i.height=n,e=!0),c.requestPaint()}nn(),w=Math.max(1,Math.ceil(r.width/nt)),T=Math.max(1,Math.ceil(r.height/C)),oe(se,w,T),oe(ce,w,T);let a=Math.max(1,Math.ceil(r.width/j)),s=Math.max(1,Math.ceil(r.height/j));return oe(x,a,s),oe(le,a,s),e}I(),L(),W();let G=[],K=[],q=new Float32Array(192),J=new Float32Array(16),Y={x:0,y:0,tx:0,ty:0,sx:0,sy:0,has:!1,fresh:!0};function nr(){if(l&&f){f=!1;try{o.bindTexture(o.TEXTURE_2D,ue),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,i),p=!1}catch(e){p||(p=!0,console.warn(`Asciify could not upload its content texture:`,e))}}}let rr=0,ir=0;function X(e,t,n){o.activeTexture(o.TEXTURE0+e),o.bindTexture(o.TEXTURE_2D,t),n&&o.uniform1i(n,e)}function ar(e){o.bindFramebuffer(o.FRAMEBUFFER,e?e.framebuffer:null),o.viewport(0,0,e?e.width:r.width,e?e.height:r.height),o.drawArrays(o.TRIANGLE_STRIP,0,4)}function or(e){X(0,se.texture,e.uField),X(1,ce.texture,e.uCells),X(2,de,e.uAtlas),X(3,et,e.uRamp),X(4,tt,e.uTextMask),o.uniform2f(e.uGrid,w,T),o.uniform2f(e.uCell,nt,C),o.uniform2f(e.uResolution,r.width,r.height),o.uniform1f(e.uCount,rt),o.uniform1f(e.uDensity,V(n.density)),o.uniform1f(e.uOpacity,V(n.opacity)),o.uniform1f(e.uContrast,Math.max(n.contrast,0)),o.uniform1f(e.uFlicker,Z?0:V(n.flicker)),o.uniform1f(e.uDepth,V(n.depth)),o.uniform1f(e.uTime,rr),o.uniform1f(e.uSeed,N),o.uniform1f(e.uPage,+!!u()),o.uniform1f(e.uLight,+!!F),o.uniform1f(e.uKeepText,+!!n.keepText),o.uniform3f(e.uBg,P[0],P[1],P[2])}function sr(){nr(),H&&(H=!1,o.bindTexture(o.TEXTURE_2D,tt),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,z)),o.disable(o.BLEND);let e=Math.max(n.radius,4)*S,t=Math.max(n.trail,.05),r=performance.now()/1e3;q.fill(0);for(let i=0;i<G.length;i++){let a=G[i],o=Math.min((r-a.born)/t,1),s=1-o,c=.7+.75*o*V(n.flow)+.3*o;q[i*4]=a.x*S,q[i*4+1]=a.y*S,q[i*4+2]=s*s,q[i*4+3]=e*a.scale*c*(a.linked?1:-1)}J.fill(0);let a=n.click===`burst`?M:ut;for(let e=0;e<K.length;e++){let t=K[e],n=r-t.born,i=Math.max(0,1-n/a);J[e*4]=t.x*S,J[e*4+1]=t.y*S,J[e*4+2]=n,J[e*4+3]=i*i*(3-2*i)}let s=y.uniforms;o.useProgram(y.program),o.uniform2f(s.uGrid,w,T),o.uniform2f(s.uCell,nt,C),o.uniform4fv(s[`uTrail[0]`],q),o.uniform1i(s.uTrailCount,G.length),o.uniform4fv(s[`uClicks[0]`],J),o.uniform1i(s.uClickMode,n.click===`wave`?1:n.click===`burst`?2:0),o.uniform1f(s.uRadius,e),o.uniform1f(s.uAmbient,V(n.ambient)),o.uniform1f(s.uFlow,V(n.flow)),o.uniform1f(s.uTime,rr),o.uniform1f(s.uSeed,N),ar(se),u()&&(s=ee.uniforms,o.useProgram(ee.program),X(0,ue,s.uContent),o.uniform2f(s.uGrid,w,T),o.uniform2f(s.uCell,nt,C),o.uniform2f(s.uResolution,i.width,i.height),o.uniform3f(s.uBg,P[0],P[1],P[2]),ar(ce));let c=V(n.glow);if(c>0){s=te.uniforms,o.useProgram(te.program),or(s),o.uniform2f(s.uHaloResolution,x.width,x.height),o.uniform1f(s.uDownscale,j),ar(x),s=ne.uniforms,o.useProgram(ne.program),o.uniform2f(s.uSize,x.width,x.height);for(let e of[1.25,2.75])X(0,x.texture,s.uSource),o.uniform2f(s.uStep,e/x.width,0),ar(le),X(0,le.texture,s.uSource),o.uniform2f(s.uStep,0,e/x.height),ar(x)}s=re.uniforms,o.useProgram(re.program),or(s),X(5,x.texture,s.uHalo),o.uniform2f(s.uHaloResolution,x.width,x.height),o.uniform1f(s.uGlow,c),o.uniform1f(s.uGrain,V(n.grain)*.35),o.uniform1f(s.uVeil,V(n.veil)),o.uniform1f(s.uFrame,Z?0:ir%1024),ar(null)}let cr=0,lr=performance.now(),ur=!1,dr=!0,ei=window.matchMedia(`(prefers-reduced-motion: reduce)`),Z=ei.matches;function ti(e){let t=Math.max(n.trail,.05);for(;G.length&&e-G[0].born>t;)G.shift();let r=n.click===`burst`?M:ut;for(;K.length&&e-K[0].born>r;)K.shift()}function ni(e){if(d)return;if(!dr){ur=!1;return}let t=Math.min((e-lr)/1e3,.05);lr=e,Z||(rr+=t,ir+=1),ti(e/1e3);let r=ri(t,e/1e3),i=V(n.ambient)>0&&!Z,a=G.length>0||K.length>0||i||r;sr(),!a&&!f&&!H?ur=!1:cr=requestAnimationFrame(ni)}function ri(e,t){let r=Z?0:V(n.flow),i=Math.exp(-e*2.6);for(let t of G)t.x+=t.vx*e,t.y+=t.vy*e,t.vx*=i,t.vy*=i;if(!Y.has)return!1;let a=Z?1:1-Math.exp(-e*16),o=Y.x,s=Y.y;Y.x+=(Y.tx-Y.x)*a,Y.y+=(Y.ty-Y.y)*a;let c=Math.max(n.cellSize*.6,4),l=Math.hypot(Y.x-Y.sx,Y.y-Y.sy),u=Math.hypot(Y.tx-Y.x,Y.ty-Y.y)>.5;if(!Y.fresh&&l<c)return u;let d=Math.max(e,1/240),f=(Y.x-o)/d,p=(Y.y-s)/d,m=Math.hypot(f,p),h=Math.random()*Math.PI*2,g=45*r;return G.push({x:Y.x,y:Y.y,vx:f*.12*r+Math.cos(h)*g,vy:p*.12*r+Math.sin(h)*g,born:t,scale:.75+.45*Math.min(m/2e3,1),linked:!Y.fresh&&G.length>0}),G.length>ct&&G.shift(),Y.sx=Y.x,Y.sy=Y.y,Y.fresh=!1,u}function Q(){d||ur||!dr||(ur=!0,lr=performance.now(),cr=requestAnimationFrame(ni))}m=Q,Q();function ii(){Z=ei.matches,Q()}ei.addEventListener(`change`,ii);let ai=0;function oi(){I(),L(),Q(),window.clearTimeout(ai),ai=window.setTimeout(()=>{I(),L(),Q()},300)}let si=new MutationObserver(oi);si.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]});let ci=window.matchMedia(`(prefers-color-scheme: dark)`);ci.addEventListener(`change`,oi);function li(){O=``,W(),U(),Q()}document.fonts?.addEventListener(`loadingdone`,li);let ui=r.getBoundingClientRect(),$=()=>{ui=r.getBoundingClientRect()},di=D(()=>{$(),W(),U(),Q()});di.observe(r),a&&di.observe(a),window.addEventListener(`resize`,$,{passive:!0}),window.addEventListener(`scroll`,$,{capture:!0,passive:!0});let ea=!0;function ta(){(dr=ea&&document.visibilityState!==`hidden`)?Q():ur&&=(cancelAnimationFrame(cr),!1)}let na=new IntersectionObserver(e=>{ea=e[e.length-1]?.isIntersecting??!0,ta()});document.addEventListener(`visibilitychange`,ta),na.observe(r);function ra(e){let t=e.clientX-ui.left,r=e.clientY-ui.top,i=Math.max(n.radius,4);return{x:t,y:r,inside:t>-i&&r>-i&&t<ui.width+i&&r<ui.height+i}}function ia(e){let{x:t,y:n,inside:r}=ra(e);r?(Y.has||(Y.x=Y.sx=t,Y.y=Y.sy=n,Y.fresh=!0),Y.tx=t,Y.ty=n,Y.has=!0,Q()):Y.has=!1}function aa(e){if(n.click===`none`||Z)return;let{x:t,y:r,inside:i}=ra(e);i&&(K.push({x:t,y:r,born:performance.now()/1e3}),K.length>lt&&K.shift(),Q())}function oa(){Y.has=!1}window.addEventListener(`pointermove`,ia,{passive:!0}),window.addEventListener(`pointerdown`,aa,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,oa,{passive:!0}),window.addEventListener(`scroll`,U,{capture:!0,passive:!0});let sa=new MutationObserver(U);return a&&sa.observe(a,{childList:!0,characterData:!0,subtree:!0}),U(),{setOptions(e){e=k(A,e);let t=!1;for(let[r,i]of Object.entries(e)){let e=n[r];if(Array.isArray(i)&&Array.isArray(e)){if(i.length!==e.length||i.some((t,n)=>t!==e[n])){t=!0;break}}else if(e!==i){t=!0;break}}Object.assign(n,e),t&&(I(),L(),W(),U(),Q())},resize(){$(),W(),I(),L(),U(),Q()},destroy(){d=!0,cancelAnimationFrame(cr),window.clearTimeout(ai),window.clearTimeout(dn),di.disconnect(),window.removeEventListener(`resize`,$),window.removeEventListener(`scroll`,$,!0),na.disconnect(),document.removeEventListener(`visibilitychange`,ta),si.disconnect(),ci.removeEventListener(`change`,oi),ei.removeEventListener(`change`,ii),document.fonts?.removeEventListener(`loadingdone`,li),window.removeEventListener(`pointermove`,ia),window.removeEventListener(`pointerdown`,aa),document.documentElement.removeEventListener(`pointerleave`,oa),window.removeEventListener(`scroll`,U,{capture:!0}),sa.disconnect();for(let e of[se,ce,x,le])o.deleteTexture(e.texture),o.deleteFramebuffer(e.framebuffer);o.deleteTexture(ue),o.deleteTexture(de),o.deleteTexture(et),o.deleteTexture(tt);for(let e of _)o.deleteProgram(e.program);o.deleteShader(g),o.deleteBuffer(ie),l&&(c.onpaint=null)}}}function V(e){return Math.min(Math.max(e,0),1)}function H(e,t){let n=t<0?0:255;return`#`+[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)).map(e=>Math.round(e+(n-e)*Math.abs(t))).map(e=>e.toString(16).padStart(2,`0`)).join(``)}function dn(){let e=function(){let e=getComputedStyle(document.documentElement).getPropertyValue(`--accent`).trim();return/^#[0-9a-f]{6}$/i.test(e)?e:`#c8ff4d`}();return[H(e,-.6),H(e,-.15),e,H(e,.75)]}function er({isOver:e,frame:t,signal:n}){let r=document.createElement(`canvas`);r.setAttribute(`aria-hidden`,`true`),r.style.cssText=`position:absolute;inset:0;z-index:3;display:block;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .35s`,t.append(r),n.addEventListener(`abort`,()=>r.remove(),{once:!0});let i=z({output:r},{colors:dn(),background:`#131118`,fontFamily:`"JetBrains Mono", ui-monospace, monospace`,cellSize:14,depth:0,glow:.12,grain:0,veil:0,flicker:.3,contrast:1.3,radius:120});if(!i)return;n.addEventListener(`abort`,()=>i.destroy(),{once:!0});let a=e=>{r.style.opacity=e?`1`:`0`};t.addEventListener(`pointermove`,t=>a(e(t)),{passive:!0,signal:n}),t.addEventListener(`pointerdown`,t=>a(e(t)),{passive:!0,signal:n}),t.addEventListener(`pointerleave`,()=>a(!1),{passive:!0,signal:n})}async function tr(e,t){let n=e.querySelector(`.art`);n&&(await w({stage:n,frame:e,src:`pro/portrait-circles.bin`,signal:t}),t.aborted||er({frame:e,isOver:()=>!0,signal:t}))}function U(){let e=u(tr);return _.jsxs(`header`,{className:`pro-hero`,ref:e,children:[_.jsxs(`div`,{className:`text`,children:[_.jsx(`p`,{className:`kick`,children:`Full stack developer`}),_.jsx(`h1`,{children:`Custom software, built to last.`}),_.jsx(`p`,{className:`sub`,children:`I develop the apps your customers use, the tools your team relies on, and the systems that connect them.`}),_.jsxs(`div`,{className:`ctas`,children:[_.jsx(`a`,{className:`btn main`,href:`#contact`,children:`Contact me`}),_.jsx(`a`,{className:`btn alt`,href:`#`,children:`Download CV`})]})]}),_.jsx(`div`,{className:`art`})]})}function W({service:e}){return _.jsxs(`div`,{className:`service-card`,children:[_.jsxs(`div`,{className:`top`,children:[_.jsx(`div`,{className:`icon`,children:_.jsx(`svg`,{viewBox:`0 0 24 24`,children:e.icon})}),_.jsx(`h3`,{children:e.title})]}),_.jsx(`p`,{children:e.text})]})}var G=[{title:`Apps and websites`,text:`Phone apps and web systems: the app your customers order or book through, and the tools your team uses every day.`,icon:_.jsxs(_.Fragment,{children:[_.jsx(`rect`,{x:`2`,y:`4`,width:`14`,height:`11`,rx:`2`}),_.jsx(`path`,{d:`M6 19h6M9 15v4`}),_.jsx(`rect`,{x:`17`,y:`8`,width:`5`,height:`11`,rx:`1.5`})]})},{title:`Back end and APIs`,text:`The servers and databases behind your apps, so every screen shows the same data at the same time.`,icon:_.jsxs(_.Fragment,{children:[_.jsx(`ellipse`,{cx:`12`,cy:`5`,rx:`8`,ry:`3`}),_.jsx(`path`,{d:`M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5`}),_.jsx(`path`,{d:`M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3`})]})},{title:`Devices and firmware`,text:`Software that talks to machines, firmware and the other systems you already use.`,icon:_.jsxs(_.Fragment,{children:[_.jsx(`rect`,{x:`6`,y:`6`,width:`12`,height:`12`,rx:`2`}),_.jsx(`rect`,{x:`9.5`,y:`9.5`,width:`5`,height:`5`,rx:`1`}),_.jsx(`path`,{d:`M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4`})]})}];function K(){return _.jsxs(`section`,{className:`services-section wrap sec`,id:`services`,children:[_.jsx(`p`,{className:`label`,children:`Services`}),_.jsx(`h2`,{className:`h2`,children:`What I build`}),_.jsx(`p`,{className:`lede`,children:`Phone apps, web systems, and the servers and devices they talk to.`}),_.jsx(`div`,{className:`offer`,children:G.map(e=>_.jsx(W,{service:e},e.title))})]})}var q=[{id:`about`,label:`About me`},{id:`services`,label:`Services`},{id:`work`,label:`Work`},{id:`process`,label:`Process`},{id:`courses`,label:`Courses`},{id:`contact`,label:`Say hi`}];function J({onSwitchMode:e}){return g.useEffect(()=>{let t=new AbortController,{signal:n}=t,r={label:h.fun,href:m(`fun`),onPick:()=>e(`fun`)};return f({color:p(),hideOver:`.pro-hero`,signal:n}),o({name:`Nassinger`,sections:q,mode:r,hero:`.pro-hero`,signal:n}),()=>t.abort()},[]),_.jsxs(`div`,{className:`pro-page`,children:[_.jsx(l,{current:`pro`,onSwitchMode:e}),_.jsx(U,{}),_.jsxs(`main`,{children:[_.jsx(i,{children:_.jsx(`h2`,{className:`h2`,children:`About me`})}),_.jsx(K,{}),_.jsxs(c,{id:`work`,children:[_.jsx(`p`,{className:`label`,children:`Client work`}),_.jsx(`h2`,{className:`h2`,children:`Built for real companies.`}),_.jsx(`p`,{className:`lede`,children:`Real products, used by real people, every day.`})]}),_.jsx(ee,{}),_.jsxs(a,{children:[_.jsx(`p`,{className:`label`,children:`Courses`}),_.jsx(`h2`,{className:`h2`,children:`Where I learned`}),_.jsx(`p`,{className:`lede`,children:`My degree and the courses I took, newest first.`})]}),_.jsx(r,{})]}),_.jsx(s,{})]})}export{J as ProPage};