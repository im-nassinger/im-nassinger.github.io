import{d as e,l as t,p as n,r,s as i}from"./index-BBsJRVP7.js";import{a,c as o,i as s,l as c,n as l,r as u,t as d,u as f}from"./useMount-DRJBwMwD.js";var p=n(e(),1),m=r();function h({art:e,title:t,text:n,isDimmed:r,isActive:i}){let a=[`process-step`,r&&`dimmed`,i&&`active`].filter(Boolean).join(` `);return m.jsxs(`div`,{className:a,children:[m.jsx(`div`,{className:`art`,children:e}),m.jsx(`h3`,{children:t}),m.jsx(`p`,{children:n})]})}function g(e,t,n,r,i){let[a,o]=p.useState(-1),s=p.useRef(i);return s.current=i,p.useEffect(()=>{if(!n||r)return;if(a===-1)return o(0);let t=a===e.length-1,i=setTimeout(()=>t?s.current():o(a+1),e[a].holdMs);return()=>clearTimeout(i)},[n,r,a,e]),r?e[e.length-1].state:a===-1?t:e[a].state}function _({text:e,isMine:t,isShown:n,isTyping:r}){let i=t?`chat-message mine`:`chat-message`;return n&&(i+=` shown`),r&&(i+=` typing`),m.jsxs(`div`,{className:i,children:[m.jsx(`div`,{className:`bubble`,children:e}),m.jsxs(`div`,{className:`dots`,"aria-hidden":`true`,children:[m.jsx(`i`,{}),m.jsx(`i`,{}),m.jsx(`i`,{})]})]})}var v=400,y=350,b=1e3,ee=1500,x={shownCount:0,typingIndex:-1};function te(e){let t=[{state:x,holdMs:v}];for(let n=0;n<e;n++){let r=n===e-1;t.push({state:{shownCount:n,typingIndex:n},holdMs:b}),t.push({state:{shownCount:n+1,typingIndex:-1},holdMs:r?ee:y})}return t}function S({messages:e,isPlaying:t,isStill:n,isLeaving:r,onFinish:a}){let o=i(),{shownCount:s,typingIndex:c}=g(p.useMemo(()=>te(e.length),[e.length]),x,t,n,a);return m.jsx(`div`,{className:r?`process-chat leaving`:`process-chat`,children:e.map((e,t)=>m.jsx(_,{text:o(e),isMine:t%2==1,isShown:t<s,isTyping:t===c},t))})}function C({line:e,litCount:t,isGlowing:n}){let r={paddingLeft:`${e.indent*1.4}rem`},i=e=>n?`${e} glow`:e;return m.jsx(`div`,{className:`version-line`,style:r,children:e.tokens.map(([e,n],r)=>m.jsx(`i`,{className:r<t?i(e):`unlit`,style:{width:`${n}%`}},r))})}function ne({label:e,lines:t,position:n,litCount:r,isGlowing:i}){let a=t.map((e,n)=>t.slice(0,n).reduce((e,t)=>e+t.tokens.length,0));return m.jsxs(`div`,{className:`version-sheet ${n}`,children:[m.jsx(`b`,{children:e}),t.map((e,t)=>m.jsx(C,{line:e,litCount:r-a[t],isGlowing:i},t))]})}var w=[{indent:0,tokens:[[`keyword`,16],[`function`,24],[`plain`,14]]},{indent:1,tokens:[[`keyword`,12],[`plain`,16],[`string`,34]]},{indent:1,tokens:[[`function`,22],[`plain`,18],[`number`,8]]},{indent:2,tokens:[[`function`,20],[`string`,30]]},{indent:1,tokens:[[`plain`,6]]},{indent:0,tokens:[[`plain`,5]]}],T=[{label:`v1`,lines:w.slice(0,3)},{label:`v2`,lines:w.slice(0,5)},{label:`v3`,lines:w}],re=e=>e.reduce((e,t)=>e+t.tokens.length,0),E=750,ie=700,ae=300,oe=800,se=75,ce=500,D=1400,O=[`front`,`middle`,`back`];function k(e,t){return Array.from({length:e},(e,n)=>O[t-n]??`hidden`)}function A(e,t,n){return Array.from({length:e},(e,r)=>r===t?n:0)}var j=function(e){let t=e.length,n=t-1,r=A(t,n,1/0),i=[{state:{positions:(t=>e.map((e,r)=>r===n?`front`:t))(`gathered`),litCounts:r,isGlowing:!1},holdMs:E},{state:{positions:e.map((e,t)=>t===0?`gathered`:t===n?`faded`:`gone`),litCounts:r,isGlowing:!1},holdMs:ie}];return e.forEach((e,n)=>{let r=k(t,n),a=n===0?ae:oe;i.push({state:{positions:r,litCounts:A(t,n,0),isGlowing:!0},holdMs:a});for(let a=1;a<=e;a++){let o=a===e;i.push({state:{positions:r,litCounts:A(t,n,a),isGlowing:!0},holdMs:o?ce:se})}}),i[i.length-1].holdMs=D,i}(T.map(e=>re(e.lines)));function M({isPlaying:e,isStill:t,onFinish:n}){let{positions:r,litCounts:i,isGlowing:a}=g(j,p.useMemo(()=>{var e=T.length,t=e-1;return{positions:k(e,t),litCounts:A(e,t,1/0),isGlowing:!1}},[]),e,t,n);return m.jsx(`div`,{className:`process-versions`,"aria-hidden":`true`,children:T.map((e,t)=>m.jsx(ne,{label:e.label,lines:e.lines,position:r[t],litCount:i[t],isGlowing:a},e.label))})}var le={globe:`M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18`,code:`M8 7l-5 5 5 5M16 7l5 5-5 5`,key:`M8 11a4 4 0 1 0 0 8a4 4 0 1 0 0-8M11 12l9-9M17 6l3 3`,guide:`M5 4h10l4 4v12H5zM9 12h6M9 16h6`};function ue({icon:e,name:t,isHidden:n}){return m.jsxs(`div`,{className:n?`handoff-tile hidden`:`handoff-tile`,children:[m.jsx(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:m.jsx(`path`,{d:le[e]})}),t]})}function de({name:e,liveAt:t,domain:n,isBig:r}){return m.jsxs(`div`,{className:r?`handoff-live big`:`handoff-live`,children:[m.jsx(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:m.jsx(`path`,{d:le.globe})}),m.jsx(`span`,{className:`name`,children:e}),m.jsxs(`span`,{className:`address`,children:[m.jsx(`small`,{children:t}),m.jsx(`span`,{className:`domain`,children:n})]})]})}var et=900,N=90,tt=1800,nt=500,P=220,F=1800,I=3,L={isBig:!1,typedCount:1/0,shownCount:I};function rt(e){let t=[{state:{isBig:!0,typedCount:0,shownCount:0},holdMs:et}];for(let n=1;n<=e.length;n++){let r=n===e.length;t.push({state:{isBig:!0,typedCount:n,shownCount:0},holdMs:r?tt:N})}for(let n=0;n<=I;n++){let r=n===0?nt:P;t.push({state:{isBig:!1,typedCount:e.length,shownCount:n},holdMs:n===I?F:r})}return t}var R={liveApp:{en:`Live app`,pt:`App no ar`},liveAt:{en:`Live at`,pt:`No ar em`}},it=[{icon:`code`,name:{en:`The code`,pt:`O código`}},{icon:`key`,name:{en:`Access`,pt:`Acessos`}},{icon:`guide`,name:{en:`Guide`,pt:`Guia`}}];function at({domain:e,isPlaying:t,isStill:n,onFinish:r}){let a=i(),{isBig:o,typedCount:s,shownCount:c}=g(p.useMemo(()=>rt(e),[e]),L,t,n,r);return m.jsxs(`div`,{className:`process-handoff`,children:[m.jsx(de,{name:a(R.liveApp),liveAt:a(R.liveAt),domain:e.slice(0,s),isBig:o}),m.jsx(`span`,{}),it.map((e,t)=>m.jsx(ue,{icon:e.icon,name:a(e.name),isHidden:t>=c},e.icon))]})}var z=[{domain:`fitclub.app`,messages:[{en:`I want an app for my gym.`,pt:`Quero um app de treino.`},{en:`What would members do?`,pt:`O que os alunos fariam?`},{en:`Book classes and pay.`,pt:`Reservar aulas e pagar.`},{en:`Great. Let's plan it.`,pt:`Ótimo. Vamos planejar.`}]},{domain:`lunaburger.com`,messages:[{en:`We need online orders.`,pt:`Quero pedidos online.`},{en:`Pickup, delivery, or both?`,pt:`Retirada ou entrega?`},{en:`Just pickup for now.`,pt:`Só retirada, por agora.`},{en:`Great. Let's start there.`,pt:`Ótimo. Vamos começar aí.`}]},{domain:`fastfix.auto`,messages:[{en:`Car owners keep calling.`,pt:`Clientes da oficina ligam.`},{en:`Would text updates help?`,pt:`Avisos por SMS ajudam?`},{en:`Yes, it'd save hours.`,pt:`Sim, pouparia horas.`},{en:`Easy. Let's set it up.`,pt:`Fácil. Vamos configurar.`}]},{domain:`stockly.app`,messages:[{en:`Our stock is always off.`,pt:`Nosso estoque nunca bate.`},{en:`How do you count now?`,pt:`Como vocês contam hoje?`},{en:`On paper, once a month.`,pt:`No papel, uma vez por mês.`},{en:`A scanner app fixes that.`,pt:`Um app com leitor resolve.`}]}],B=600,V=7e3;function H(e,t){let n=matchMedia(`(prefers-reduced-motion: reduce)`).matches,[r,i]=p.useState({conversationIndex:0,activeStep:0}),[a,o]=p.useState(!1);p.useEffect(()=>{let t=e.current;if(!t)return;let n=new IntersectionObserver(e=>o(e[0].isIntersecting));return n.observe(t),()=>n.disconnect()},[]),p.useEffect(()=>{let e=n||r.activeStep===3;if(!a||!e)return;let o=(r.conversationIndex+1)%t,s=setTimeout(()=>i({conversationIndex:o,activeStep:0}),n?V:B);return()=>clearTimeout(s)},[a,r]);let s=p.useCallback(e=>{i(t=>t.activeStep===e?{...t,activeStep:e+1}:t)},[]);return{...r,isVisible:a,isStill:n,finishStep:s}}var U={label:{en:`How I work`,pt:`Como eu trabalho`},title:{en:`How a project goes.`,pt:`Como um projeto acontece.`},understand:{en:`Understand`,pt:`Entender`},understandText:{en:`We talk through what you need and agree on a plan.`,pt:`Conversamos sobre o que você precisa e combinamos um plano.`},build:{en:`Build in steps`,pt:`Construir em etapas`},buildText:{en:`You see progress early, and we fine-tune details as we go.`,pt:`Você vê o progresso cedo, e ajustamos os detalhes no caminho.`},deliver:{en:`Deliver`,pt:`Entregar`},deliverText:{en:`It goes live, with everything you need to keep it running.`,pt:`Vai para o ar, com tudo o que você precisa para mantê-lo funcionando.`}};function W(){let e=i(),t=p.useRef(null),{conversationIndex:n,activeStep:r,isVisible:a,isStill:o,finishStep:s}=H(t,z.length),c=z[n],l=e=>a&&r===e,u=e=>!o&&(r===3?e>0:e>r),d=e=>!o&&r===e,f=m.jsx(S,{messages:c.messages,isPlaying:l(0),isStill:o,isLeaving:r===3,onFinish:()=>s(0)},n),g=m.jsx(M,{isPlaying:l(1),isStill:o,onFinish:()=>s(1)},n),_=m.jsx(at,{domain:c.domain,isPlaying:l(2),isStill:o,onFinish:()=>s(2)},n);return m.jsxs(`section`,{className:`process-section wrap sec`,id:`process`,ref:t,children:[m.jsx(`p`,{className:`label`,children:e(U.label)}),m.jsx(`h2`,{className:`h2`,children:e(U.title)}),m.jsxs(`div`,{className:`steps`,children:[m.jsx(h,{art:f,title:e(U.understand),text:e(U.understandText),isDimmed:u(0),isActive:d(0)}),m.jsx(h,{art:g,title:e(U.build),text:e(U.buildText),isDimmed:u(1),isActive:d(1)}),m.jsx(h,{art:_,title:e(U.deliver),text:e(U.deliverText),isDimmed:u(2),isActive:d(2)})]})]})}var G=255,ot=254,st=250,ct=4;function K(e){let t=e[0]|e[1]<<8,n=e[2]|e[3]<<8,r=[],i=ct,a=(t,n,o)=>{let s=e[i];if(i++,s===ot)return;if(s===G){let e=o/2;a(t,n,e),a(t+e,n,e),a(t,n+e,e),a(t+e,n+e,e);return}let c=t+o/2,l=n+o/2,u=s/st;r.push({x:c,y:l,span:o,size:u})};for(let e=0;e<n;e++)for(let n=0;n<t;n++)a(n*8,e*8,8);return{cols:t*8,rows:n*8,circles:r}}var q=.2,lt=2.2;function ut(e,t,n,r,i){for(let a=0;a<t.count;a++){let o=t.diameter[a]/2,s=t.x[a],c=t.y[a];if(!n.isEmpty){let e=n.effectAt(i,t.homeX[a],t.homeY[a]),r=Math.min(Math.max(1+e.swell,q),lt);o*=r,s+=e.shiftX,c+=e.shiftY}let l=o*2*r;l<1?dt(e,s,c,l,r):(e.beginPath(),e.arc(s,c,o,0,Math.PI*2),e.fill())}}function dt(e,t,n,r,i){let a=1/i,o=Math.PI/4*r*r,s=Math.floor(t*i)*a,c=Math.floor(n*i)*a;e.globalAlpha=o,e.fillRect(s,c,a,a),e.globalAlpha=1}var en=class{element;context;size={width:0,height:0};pixelRatio=1;devicePixels=null;pixelBoxObserver=null;constructor(e){let t=document.createElement(`canvas`);t.setAttribute(`aria-label`,`Portrait of Nassinger made of white circles that ripple under the pointer`),t.style.cssText=`position:absolute;inset:0;z-index:1;display:block;width:100%;height:100%;touch-action:pan-y`,e.prepend(t),this.element=t,this.context=t.getContext(`2d`)}resize(e){let t=this.element,n=t.getBoundingClientRect();this.size={width:n.width,height:n.height},t.width=this.devicePixels?.width??Math.round(this.size.width*e),t.height=this.devicePixels?.height??Math.round(this.size.height*e),this.pixelRatio=t.width/this.size.width;let r=t.height/this.size.height;this.context.setTransform(this.pixelRatio,0,0,r,0,0)}watchDevicePixels(e){let t=this.element;this.pixelBoxObserver=new ResizeObserver(([n])=>{let r=n.devicePixelContentBoxSize?.[0];r&&(this.devicePixels={width:r.inlineSize,height:r.blockSize},this.devicePixels.width!==t.width||this.devicePixels.height!==t.height)&&e()});try{this.pixelBoxObserver.observe(t,{box:`device-pixel-content-box`})}catch{this.devicePixels=null}}toLocal(e,t){let n=this.element.getBoundingClientRect();return{x:e-n.left,y:t-n.top}}contains(e){let t=e.x>=0&&e.x<=this.size.width,n=e.y>=0&&e.y<=this.size.height;return t&&n}clear(){this.context.clearRect(0,0,this.size.width,this.size.height)}remove(){this.pixelBoxObserver?.disconnect(),this.element.remove()}},J=820,tn=.75,nn=.06;function Y(e){let{canvasWidth:t,canvasHeight:n,ink:r}=e,i=n*e.zoomSinceLoad*tn,a=Math.min(e.stageHeight,J,i)/e.gridRows,o=t/e.gridCols,s=Math.min(a,o),c=s*e.gridCols,l=e.stageRight-r.right*s+nn*c,u=(e.stageLeft+e.stageRight)/2-(r.left+r.right)/2*s,d=e.centerOnStage?u:l,f=t-c,p=e.centerOnStage?d:Math.min(Math.max(d,0),f),m=r.top*s,h=(n-(r.bottom-r.top)*s)/2-m,g=e.stageTop-m,_=e.stageTop+e.stageHeight-r.bottom*s;return{left:p,top:Math.min(Math.max(h,g),_),cellSize:s}}var rn=120,an=0,on=.05,X=.64,sn=1,cn=.9,ln=1.6,un=.5,dn=80,er=240,tr=class{count;homeX;homeY;x;y;diameter;velocityX;velocityY;circles;edgeScale;cellSize=0;constructor(e){this.circles=e.circles,this.count=e.circles.length,this.homeX=new Float32Array(this.count),this.homeY=new Float32Array(this.count),this.x=new Float32Array(this.count),this.y=new Float32Array(this.count),this.velocityX=new Float32Array(this.count),this.velocityY=new Float32Array(this.count),this.diameter=new Float32Array(this.count),this.edgeScale=Z(e)}inkBounds(){let e=1/0,t=-1/0,n=1/0,r=-1/0;return this.circles.forEach((i,a)=>{if(i.size*i.span*this.edgeScale[a]<un)return;let o=i.span/2;e=Math.min(e,i.y-o),t=Math.max(t,i.y+o),n=Math.min(n,i.x-o),r=Math.max(r,i.x+o)}),{top:e,bottom:t,left:n,right:r}}place(e,t){let n=1;this.cellSize>0&&(n=e.cellSize/this.cellSize),this.cellSize=e.cellSize,this.circles.forEach((r,i)=>{let a=this.homeX[i],o=this.homeY[i];this.homeX[i]=e.left+r.x*e.cellSize,this.homeY[i]=e.top+r.y*e.cellSize,this.diameter[i]=r.size*sn*r.span*e.cellSize*this.edgeScale[i],t?this.startAwayFromHome(i):(this.x[i]=this.homeX[i]+(this.x[i]-a)*n,this.y[i]=this.homeY[i]+(this.y[i]-o)*n)})}step(e,t){let n=X**e;for(let r=0;r<this.count;r++){let i=(this.homeX[r]-this.x[r])*on,a=(this.homeY[r]-this.y[r])*on,o=this.x[r]-t.x,s=this.y[r]-t.y,c=o*o+s*s;if(c<14400&&!(c<=.01)){let e=Math.sqrt(c),t=(1-e/rn)**2*an;i+=o/e*t,a+=s/e*t}this.velocityX[r]=(this.velocityX[r]+i*e)*n,this.velocityY[r]=(this.velocityY[r]+a*e)*n,this.x[r]+=this.velocityX[r]*e,this.y[r]+=this.velocityY[r]*e}}isNearDots(e,t,n){for(let r=0;r<this.count;r++){if(this.diameter[r]<n)continue;let i=t+this.diameter[r]/2,a=this.homeX[r]-e.x,o=this.homeY[r]-e.y;if(a*a+o*o<=i*i)return!0}return!1}startAwayFromHome(e){let t=Math.random()*Math.PI*2,n=dn+Math.random()*er;this.x[e]=this.homeX[e]+Math.cos(t)*n,this.y[e]=this.homeY[e]+Math.sin(t)*n}};function Z(e){let t=e.cols/2,n=e.rows/2,r=e=>Math.hypot(e.x-t,e.y-n),i=1e-6;for(let t of e.circles)i=Math.max(i,r(t));return Float32Array.from(e.circles,e=>1-cn*(r(e)/i)**ln)}var nr=45,rr=.3,ir=1700,ar=24,or=1,sr=1.3,cr=0,lr=12,ur=3,dr=-1e4,ei=class{ripples=[];lastDropPoint={x:dr,y:dr};get isEmpty(){return this.ripples.length===0}dropTap(e){this.drop(e,sr)}dropMove(e){Math.hypot(e.x-this.lastDropPoint.x,e.y-this.lastDropPoint.y)<nr||this.drop(e,or)}removeFaded(e){for(;this.ripples.length>0;){if(e-this.ripples[0].bornMs<=ir)return;this.ripples.shift()}}effectAt(e,t,n){let r=0,i=0,a=0;for(let o of this.ripples){let s=e-o.bornMs,c=t-o.x,l=n-o.y,u=Math.sqrt(c*c+l*l)||1,d=(u-s*rr)/ar;if(Math.abs(d)>ur)continue;let f=(1-s/ir)**2*o.strength,p=Math.cos(d*Math.PI/2)*Math.exp(-d*d)*f,m=Math.max(p,0);r+=p,i+=c/u*m,a+=l/u*m}return{swell:r,shiftX:i*cr,shiftY:a*cr}}drop(e,t){let n=performance.now();this.ripples.push({x:e.x,y:e.y,bornMs:n,strength:t}),this.ripples.length>lr&&this.ripples.shift(),this.lastDropPoint={x:e.x,y:e.y}}},ti=1e3/60,ni=3,ri=-1e4;async function ii(e){let t=await(await fetch(e)).arrayBuffer();return K(new Uint8Array(t))}function ai(){return window.devicePixelRatio||1}async function oi({stage:e,frame:t,src:n,color:r=`#f1ecf6`,signal:i}){let a=await ii(n);if(i.aborted)return null;let o=new en(t),s=new tr(a),c=s.inkBounds(),l=new ei,u={x:ri,y:ri},d=ai(),f={width:0,height:0,ratio:0},p=n=>{let r=ai();f={width:t.clientWidth,height:t.clientHeight,ratio:r},o.resize(r);let i=t.getBoundingClientRect(),l=e.getBoundingClientRect(),u=Y({canvasWidth:o.size.width,canvasHeight:o.size.height,stageTop:l.top-i.top,stageLeft:l.left-i.left,stageRight:l.right-i.left,stageHeight:l.height,centerOnStage:matchMedia(`(max-width: 899px)`).matches,zoomSinceLoad:r/d,gridCols:a.cols,gridRows:a.rows,ink:c});s.place(u,n)},m=()=>{let e=t.clientWidth!==f.width,n=t.clientHeight!==f.height,r=ai()!==f.ratio;return e||n||r},h=e=>{l.removeFaded(e),o.clear(),o.context.fillStyle=r,ut(o.context,s,l,o.pixelRatio,e)},g=e=>{let t=o.toLocal(e.clientX,e.clientY);u.x=t.x,u.y=t.y,o.contains(u)&&(e.type===`pointerdown`?l.dropTap(u):l.dropMove(u))},_=()=>{u.x=ri,u.y=ri};window.addEventListener(`pointermove`,g,{passive:!0,signal:i}),window.addEventListener(`pointerdown`,g,{passive:!0,signal:i}),window.addEventListener(`pointerup`,e=>{e.pointerType!==`mouse`&&_()},{signal:i}),document.documentElement.addEventListener(`pointerleave`,_,{signal:i});let v=!0,y=0,b=performance.now(),ee=e=>{if(y=0,!v)return;let t=(e-b)/ti,n=Math.min(t,ni);b=e,m()&&p(!1);let r=Math.ceil(n);for(let e=0;e<r;e++)s.step(n/r,u);h(e),y=requestAnimationFrame(ee)},x=()=>{y||=(b=performance.now(),requestAnimationFrame(ee))},te=new IntersectionObserver(([e])=>{(v=e.isIntersecting)&&x()}),S=new ResizeObserver(()=>p(!1));return te.observe(e),window.addEventListener(`resize`,()=>p(!1),{signal:i}),function(e,t){e.aborted?t():e.addEventListener(`abort`,t,{once:!0})}(i,()=>{cancelAnimationFrame(y),v=!1,te.disconnect(),S.disconnect(),o.remove()}),S.observe(e),S.observe(t),o.watchDevicePixels(()=>p(!1)),p(!0),x(),{isNearDots:(e,t,n,r=1)=>{let i=o.toLocal(e,t);return s.isNearDots(i,n,r)}}}var si=new WeakMap;function ci(e,t){let n=window.visualViewport?.scale||1,r=Math.min(window.devicePixelRatio||1,2)*n,i=Math.max(e.clientWidth,1),a=Math.max(e.clientHeight,1),o=8192;if(t){let e=si.get(t);e===void 0&&(e=Math.min(o,t.getParameter(t.MAX_TEXTURE_SIZE),t.getParameter(t.MAX_RENDERBUFFER_SIZE)),si.set(t,e)),o=e}return Math.min(r,o/Math.max(i,a),Math.sqrt(16777216/(i*a)))}function li(e){let t=window.visualViewport,n=0,r=!1,i=()=>{n||r||(n=requestAnimationFrame(()=>{n=0,e()}))},a=new ResizeObserver(i);return window.addEventListener(`resize`,i,{passive:!0}),t?.addEventListener(`resize`,i,{passive:!0}),{observe(e,t){a.observe(e,t)},unobserve(e){a.unobserve(e)},disconnect(){r=!0,a.disconnect(),cancelAnimationFrame(n),window.removeEventListener(`resize`,i),t?.removeEventListener(`resize`,i)}}}var ui=new WeakMap;function di(e){let t=performance.now(),n=ui.get(e);if(n&&t-n.at<500)return n.layers;let r=[];for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t).backgroundColor,n=1;if(!e||e===`transparent`)n=0;else{let t=/\/\s*([\d.]+)(%?)\s*\)$/.exec(e),r=/^rgba\(([^)]+)\)$/.exec(e);t?n=Number(t[1])/(t[2]?100:1):r&&(n=Number(r[1].split(`,`)[3]??1))}if(n>0&&(r.unshift(e),n>=1))break}return ui.set(e,{at:t,layers:r}),r}function ea(e,t,n,r=!1){if(r)for(let n of di(e))t.fillStyle=n,t.fillRect(0,0,e.width,e.height);let i=t.drawElementImage(n,0,0),a=e;i&&typeof a.updateElementGeometry==`function`&&a.updateElementGeometry(n,{canvasTransform:i})}function ta(e,t){let n={};for(let r of Object.keys(t)){let i=t[r];n[r]=i===void 0?e[r]:i}return n}var na={source:`gradient`,colors:[],characters:` .-=+xX0S8#@`,fontFamily:`"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,cellSize:12,radius:140,trail:.9,flow:.5,density:.75,opacity:1,contrast:1,glow:.6,depth:.3,flicker:.5,grain:.15,veil:.35,background:`auto`,click:`wave`,ambient:0,keepText:!0},ra=[`#1e3fd8`,`#38bdf8`,`#a5d8ff`,`#f6f8ff`],ia=[`#a5d8ff`,`#38bdf8`,`#1e3fd8`,`#0b1d6e`],aa=48,oa=4,sa=4,ca=1.6,la=1.1,ua=`#version 300 es
layout(location = 0) in vec2 aPos;
void main () {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,da=`
float hash12 (vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float luma (vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}
`,eo=`#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uGrid;
uniform vec2 uCell;
uniform vec4 uTrail[${aa}];
uniform int uTrailCount;
uniform vec4 uClicks[${oa}];
uniform int uClickMode;
uniform float uRadius;
uniform float uAmbient;
uniform float uFlow;
uniform float uTime;
uniform float uSeed;
${da}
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
  for (int i = 0; i < ${aa}; i++) {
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
  for (int i = 0; i < ${oa}; i++) {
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
}`,to=`#version 300 es
precision highp float;
out vec4 outColor;
uniform sampler2D uContent;
uniform vec2 uGrid;
uniform vec2 uCell;
uniform vec2 uResolution;
uniform vec3 uBg;
${da}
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
}`,no=`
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
${da}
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
`,ro=`#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uHaloResolution;
uniform float uDownscale;
${no}
void main () {
  vec2 px = vec2(gl_FragCoord.x, uHaloResolution.y - gl_FragCoord.y) * uDownscale;
  outColor = glyphAt(px, true) * (1.0 - textAt(px));
}`,io=`#version 300 es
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
}`,ao=`#version 300 es
precision highp float;
out vec4 outColor;
uniform sampler2D uHalo;
uniform vec2 uHaloResolution;
uniform float uGlow;
uniform float uGrain;
uniform float uVeil;
uniform float uFrame;
${no}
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
  vec2 huv = px / (uHaloResolution * ${sa.toFixed(1)});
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
}`,oo={ctx:null};function so(e){if(typeof document>`u`)return null;if(!oo.ctx){let e=document.createElement(`canvas`);e.width=e.height=1,oo.ctx=e.getContext(`2d`,{willReadFrequently:!0})}let t=oo.ctx;if(!t)return null;t.clearRect(0,0,1,1),t.fillStyle=`#000`,t.fillStyle=e,t.fillRect(0,0,1,1);let[n,r,i,a]=t.getImageData(0,0,1,1).data;return[n/255,r/255,i/255,a/255]}function co(e,t){let n=so(e);return!n||n[3]===0?t:[n[0],n[1],n[2]]}function lo(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}function uo(e){let t=Math.min(Math.max(e,0),1);return t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055}function es([e,t,n]){let r=lo(e),i=lo(t),a=lo(n),o=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*a),s=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*a),c=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*c,1.9779984951*o-2.428592205*s+.4505937099*c,.0259040371*o+.7827717662*s-.808675766*c]}function ts([e,t,n]){let r=(e+.3963377774*t+.2158037573*n)**3,i=(e-.1055613458*t-.0638541728*n)**3,a=(e-.0894841775*t-1.291485548*n)**3;return[uo(4.0767416621*r-3.3077115913*i+.2309699292*a),uo(-1.2684380046*r+2.6097574011*i-.3413193965*a),uo(-.0041960863*r-.7034186147*i+1.707614701*a)]}function ns(e,t=256){let n=(e.length?e:ra).map(e=>es(co(e,[1,1,1])));n.length===1&&n.push(n[0]);let r=new Uint8Array(t*4);for(let e=0;e<t;e++){let i=e/(t-1)*(n.length-1),a=Math.min(Math.floor(i),n.length-2),o=i-a,s=n[a],c=n[a+1],l=ts([s[0]+(c[0]-s[0])*o,s[1]+(c[1]-s[1])*o,s[2]+(c[2]-s[2])*o]);r[e*4]=Math.round(l[0]*255),r[e*4+1]=Math.round(l[1]*255),r[e*4+2]=Math.round(l[2]*255),r[e*4+3]=255}return r}function rs(e,t,n){let r=Array.from(e.length?e:na.characters),i=Math.max(4,Math.round(n)),a=Math.max(3,Math.round(i*.62)),o=document.createElement(`canvas`);o.width=a*r.length,o.height=i*2;let s=o.getContext(`2d`);if(!s)return{canvas:o,count:r.length,cellWidth:a,cellHeight:i};s.font=`500 ${i*.8}px ${t}`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=`#fff`;let c=Math.max(1,i*.14),l=o.width+i*4;return r.forEach((e,t)=>{let n=t*a+a/2,r=i/2+i*.04;s.save(),s.beginPath(),s.rect(t*a,0,a,i),s.clip(),s.fillText(e,n,r),s.restore(),s.save(),s.beginPath(),s.rect(t*a,i,a,i),s.clip(),s.shadowColor=`#fff`,s.shadowBlur=c,s.shadowOffsetX=l,s.fillText(e,n-l,r+i),s.restore()}),{canvas:o,count:r.length,cellWidth:a,cellHeight:i}}function is(e,t={}){try{return as(e,t)}catch(e){return console.error(`Asciify initialization failed:`,e),null}}function as(e,t){let n={...na,...ta(na,t)},{output:r}=e,i=e.source??null,a=e.content??null,o=r.getContext(`webgl2`,{alpha:!0,depth:!1,stencil:!1,antialias:!1,premultipliedAlpha:!0});if(!o||o.isContextLost())return null;let s=i?i.getContext(`2d`):null,c=i,l=!!((typeof navigator>`u`||navigator.userAgentData?.platform!==`Android`&&!/Android/i.test(navigator.userAgent))&&i&&a&&i.contains(a)&&s&&typeof s.drawElementImage==`function`&&typeof c?.requestPaint==`function`);l&&function(e,t){`content`in e?(e.setAttribute(`content`,`drawable`),t.setAttribute(`drawable`,``)):e.setAttribute(`layoutsubtree`,``)}(i,a);let u=()=>l&&n.source===`page`,d=!1,f=!1,p=!1,m=()=>{};l&&(c.onpaint=()=>{try{s.reset(),ea(i,s,a,!0),f=!0,z(),m()}catch{}});function h(e,t){let n=o.createShader(e);if(o.shaderSource(n,t),o.compileShader(n),!o.getShaderParameter(n,o.COMPILE_STATUS)){let e=o.getShaderInfoLog(n)||`Unknown shader error`;throw o.deleteShader(n),Error(e)}return n}let g=h(o.VERTEX_SHADER,ua),_=[];function v(e){let t=h(o.FRAGMENT_SHADER,e),n=o.createProgram();if(o.attachShader(n,g),o.attachShader(n,t),o.linkProgram(n),o.deleteShader(t),!o.getProgramParameter(n,o.LINK_STATUS)){let e=o.getProgramInfoLog(n)||`Unknown program link error`;throw o.deleteProgram(n),Error(e)}let r={},i=o.getProgramParameter(n,o.ACTIVE_UNIFORMS);for(let e=0;e<i;e++){let t=o.getActiveUniform(n,e);r[t.name]=o.getUniformLocation(n,t.name)}let a={program:n,uniforms:r};return _.push(a),a}let y=v(eo),b=v(to),ee=v(ro),x=v(io),te=v(ao),S=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,S),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);function C(e){let t=o.createTexture();return o.bindTexture(o.TEXTURE_2D,t),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,e),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,e),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),t}function ne(){let e=C(o.LINEAR),t=o.createFramebuffer();return o.bindFramebuffer(o.FRAMEBUFFER,t),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0),o.bindFramebuffer(o.FRAMEBUFFER,null),{texture:e,framebuffer:t,width:1,height:1}}function w(e,t,n){(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,o.bindTexture(o.TEXTURE_2D,e.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null))}let T=ne(),re=ne(),E=ne(),ie=ne(),ae=C(o.LINEAR),oe=C(o.LINEAR),se=C(o.LINEAR),ce=C(o.LINEAR),D=1,O=7,k=12,A=1,j=1,M=1,le=``,ue=``,de=Math.random();function et(){let e=Math.max(4,Math.round(Math.max(n.cellSize,4)*D)),t=`${n.characters}|${n.fontFamily}|${e}`;if(t===le)return;le=t;let r=rs(n.characters,n.fontFamily,e);O=r.cellWidth,k=r.cellHeight,A=r.count,o.bindTexture(o.TEXTURE_2D,oe),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r.canvas)}let N=[1,1,1],tt=!0;function nt(){let e=[1,1,1],t=a??r.parentElement??r;for(;t;){let n=so(getComputedStyle(t).backgroundColor);if(n&&n[3]>.5){e=[n[0],n[1],n[2]];break}t=t.parentElement}N=n.background===`auto`?e:co(n.background,e),tt=.2126*N[0]+.7152*N[1]+.0722*N[2]>.5}function P(){let e=n.colors.length?n.colors:tt?ia:ra,t=e.join(`,`);t!==ue&&(ue=t,o.bindTexture(o.TEXTURE_2D,se),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,256,1,0,o.RGBA,o.UNSIGNED_BYTE,ns(e)))}let F=.25,I=document.createElement(`canvas`),L=I.getContext(`2d`),rt=!1,R=0,it=0;function at(){if(!L||!a)return;let e=r.getBoundingClientRect(),t=Math.max(1,Math.round(e.width*F)),n=Math.max(1,Math.round(e.height*F));(I.width!==t||I.height!==n)&&(I.width=t,I.height=n),L.clearRect(0,0,t,n),L.fillStyle=`#fff`;let o=document.createTreeWalker(a,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(t){if(t.nodeType===Node.TEXT_NODE)return NodeFilter.FILTER_ACCEPT;if(t===r||t===i)return NodeFilter.FILTER_REJECT;let n=t.getBoundingClientRect();return n.width===0&&n.height===0?NodeFilter.FILTER_SKIP:n.bottom<e.top-400||n.top>e.bottom+400||n.right<e.left-400||n.left>e.right+400?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_SKIP}}),s=document.createRange(),c;for(;c=o.nextNode();){if(!c.textContent?.trim())continue;let t=c.parentElement;if(!t||t.checkVisibility&&!t.checkVisibility())continue;s.selectNodeContents(c);let n=s.getClientRects();for(let t=0;t<n.length;t++){let r=n[t];r.width<1||r.height<1||r.bottom<e.top||r.top>e.bottom||r.right<e.left||r.left>e.right||L.fillRect((r.left-e.left-2)*F,(r.top-e.top-2)*F,(r.width+4)*F,(r.height+4)*F)}}let l=a.querySelectorAll(`input, textarea, select`);for(let t=0;t<l.length;t++){let n=l[t].getBoundingClientRect();n.width<1||n.height<1||n.bottom<e.top||n.top>e.bottom||L.fillRect((n.left-e.left)*F,(n.top-e.top)*F,n.width*F,n.height*F)}rt=!0}function z(){if(!u()||!n.keepText||R||d)return;let e=Math.max(0,120-(performance.now()-it));R=window.setTimeout(()=>{R=0,it=performance.now(),at(),X()},e)}function B(){let e=!1;D=ci(r,o);let t=Math.max(1,Math.round(r.clientWidth*D)),n=Math.max(1,Math.round(r.clientHeight*D));if((r.width!==t||r.height!==n)&&(r.width=t,r.height=n,e=!0),l){let t=Math.max(1,Math.round(i.clientWidth*D)),n=Math.max(1,Math.round(i.clientHeight*D));(i.width!==t||i.height!==n)&&(i.width=t,i.height=n,e=!0),c.requestPaint()}et(),j=Math.max(1,Math.ceil(r.width/O)),M=Math.max(1,Math.ceil(r.height/k)),w(T,j,M),w(re,j,M);let a=Math.max(1,Math.ceil(r.width/sa)),s=Math.max(1,Math.ceil(r.height/sa));return w(E,a,s),w(ie,a,s),e}nt(),P(),B();let V=[],H=[],U=new Float32Array(192),W=new Float32Array(16),G={x:0,y:0,tx:0,ty:0,sx:0,sy:0,has:!1,fresh:!0};function ot(){if(l&&f){f=!1;try{o.bindTexture(o.TEXTURE_2D,ae),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,i),p=!1}catch(e){p||(p=!0,console.warn(`Asciify could not upload its content texture:`,e))}}}let st=0,ct=0;function K(e,t,n){o.activeTexture(o.TEXTURE0+e),o.bindTexture(o.TEXTURE_2D,t),n&&o.uniform1i(n,e)}function q(e){o.bindFramebuffer(o.FRAMEBUFFER,e?e.framebuffer:null),o.viewport(0,0,e?e.width:r.width,e?e.height:r.height),o.drawArrays(o.TRIANGLE_STRIP,0,4)}function lt(e){K(0,T.texture,e.uField),K(1,re.texture,e.uCells),K(2,oe,e.uAtlas),K(3,se,e.uRamp),K(4,ce,e.uTextMask),o.uniform2f(e.uGrid,j,M),o.uniform2f(e.uCell,O,k),o.uniform2f(e.uResolution,r.width,r.height),o.uniform1f(e.uCount,A),o.uniform1f(e.uDensity,Q(n.density)),o.uniform1f(e.uOpacity,Q(n.opacity)),o.uniform1f(e.uContrast,Math.max(n.contrast,0)),o.uniform1f(e.uFlicker,Y?0:Q(n.flicker)),o.uniform1f(e.uDepth,Q(n.depth)),o.uniform1f(e.uTime,st),o.uniform1f(e.uSeed,de),o.uniform1f(e.uPage,+!!u()),o.uniform1f(e.uLight,+!!tt),o.uniform1f(e.uKeepText,+!!n.keepText),o.uniform3f(e.uBg,N[0],N[1],N[2])}function ut(){ot(),rt&&(rt=!1,o.bindTexture(o.TEXTURE_2D,ce),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,I)),o.disable(o.BLEND);let e=Math.max(n.radius,4)*D,t=Math.max(n.trail,.05),r=performance.now()/1e3;U.fill(0);for(let i=0;i<V.length;i++){let a=V[i],o=Math.min((r-a.born)/t,1),s=1-o,c=.7+.75*o*Q(n.flow)+.3*o;U[i*4]=a.x*D,U[i*4+1]=a.y*D,U[i*4+2]=s*s,U[i*4+3]=e*a.scale*c*(a.linked?1:-1)}W.fill(0);let a=n.click===`burst`?la:ca;for(let e=0;e<H.length;e++){let t=H[e],n=r-t.born,i=Math.max(0,1-n/a);W[e*4]=t.x*D,W[e*4+1]=t.y*D,W[e*4+2]=n,W[e*4+3]=i*i*(3-2*i)}let s=y.uniforms;o.useProgram(y.program),o.uniform2f(s.uGrid,j,M),o.uniform2f(s.uCell,O,k),o.uniform4fv(s[`uTrail[0]`],U),o.uniform1i(s.uTrailCount,V.length),o.uniform4fv(s[`uClicks[0]`],W),o.uniform1i(s.uClickMode,n.click===`wave`?1:n.click===`burst`?2:0),o.uniform1f(s.uRadius,e),o.uniform1f(s.uAmbient,Q(n.ambient)),o.uniform1f(s.uFlow,Q(n.flow)),o.uniform1f(s.uTime,st),o.uniform1f(s.uSeed,de),q(T),u()&&(s=b.uniforms,o.useProgram(b.program),K(0,ae,s.uContent),o.uniform2f(s.uGrid,j,M),o.uniform2f(s.uCell,O,k),o.uniform2f(s.uResolution,i.width,i.height),o.uniform3f(s.uBg,N[0],N[1],N[2]),q(re));let c=Q(n.glow);if(c>0){s=ee.uniforms,o.useProgram(ee.program),lt(s),o.uniform2f(s.uHaloResolution,E.width,E.height),o.uniform1f(s.uDownscale,sa),q(E),s=x.uniforms,o.useProgram(x.program),o.uniform2f(s.uSize,E.width,E.height);for(let e of[1.25,2.75])K(0,E.texture,s.uSource),o.uniform2f(s.uStep,e/E.width,0),q(ie),K(0,ie.texture,s.uSource),o.uniform2f(s.uStep,0,e/E.height),q(E)}s=te.uniforms,o.useProgram(te.program),lt(s),K(5,E.texture,s.uHalo),o.uniform2f(s.uHaloResolution,E.width,E.height),o.uniform1f(s.uGlow,c),o.uniform1f(s.uGrain,Q(n.grain)*.35),o.uniform1f(s.uVeil,Q(n.veil)),o.uniform1f(s.uFrame,Y?0:ct%1024),q(null)}let dt=0,en=performance.now(),J=!1,tn=!0,nn=window.matchMedia(`(prefers-reduced-motion: reduce)`),Y=nn.matches;function rn(e){let t=Math.max(n.trail,.05);for(;V.length&&e-V[0].born>t;)V.shift();let r=n.click===`burst`?la:ca;for(;H.length&&e-H[0].born>r;)H.shift()}function an(e){if(d)return;if(!tn){J=!1;return}let t=Math.min((e-en)/1e3,.05);en=e,Y||(st+=t,ct+=1),rn(e/1e3);let r=on(t,e/1e3),i=Q(n.ambient)>0&&!Y,a=V.length>0||H.length>0||i||r;ut(),!a&&!f&&!rt?J=!1:dt=requestAnimationFrame(an)}function on(e,t){let r=Y?0:Q(n.flow),i=Math.exp(-e*2.6);for(let t of V)t.x+=t.vx*e,t.y+=t.vy*e,t.vx*=i,t.vy*=i;if(!G.has)return!1;let a=Y?1:1-Math.exp(-e*16),o=G.x,s=G.y;G.x+=(G.tx-G.x)*a,G.y+=(G.ty-G.y)*a;let c=Math.max(n.cellSize*.6,4),l=Math.hypot(G.x-G.sx,G.y-G.sy),u=Math.hypot(G.tx-G.x,G.ty-G.y)>.5;if(!G.fresh&&l<c)return u;let d=Math.max(e,1/240),f=(G.x-o)/d,p=(G.y-s)/d,m=Math.hypot(f,p),h=Math.random()*Math.PI*2,g=45*r;return V.push({x:G.x,y:G.y,vx:f*.12*r+Math.cos(h)*g,vy:p*.12*r+Math.sin(h)*g,born:t,scale:.75+.45*Math.min(m/2e3,1),linked:!G.fresh&&V.length>0}),V.length>aa&&V.shift(),G.sx=G.x,G.sy=G.y,G.fresh=!1,u}function X(){d||J||!tn||(J=!0,en=performance.now(),dt=requestAnimationFrame(an))}m=X,X();function sn(){Y=nn.matches,X()}nn.addEventListener(`change`,sn);let cn=0;function ln(){nt(),P(),X(),window.clearTimeout(cn),cn=window.setTimeout(()=>{nt(),P(),X()},300)}let un=new MutationObserver(ln);un.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]});let dn=window.matchMedia(`(prefers-color-scheme: dark)`);dn.addEventListener(`change`,ln);function er(){le=``,B(),z(),X()}document.fonts?.addEventListener(`loadingdone`,er);let tr=r.getBoundingClientRect(),Z=()=>{tr=r.getBoundingClientRect()},nr=li(()=>{Z(),B(),z(),X()});nr.observe(r),a&&nr.observe(a),window.addEventListener(`resize`,Z,{passive:!0}),window.addEventListener(`scroll`,Z,{capture:!0,passive:!0});let rr=!0;function ir(){(tn=rr&&document.visibilityState!==`hidden`)?X():J&&=(cancelAnimationFrame(dt),!1)}let ar=new IntersectionObserver(e=>{rr=e[e.length-1]?.isIntersecting??!0,ir()});document.addEventListener(`visibilitychange`,ir),ar.observe(r);function or(e){let t=e.clientX-tr.left,r=e.clientY-tr.top,i=Math.max(n.radius,4);return{x:t,y:r,inside:t>-i&&r>-i&&t<tr.width+i&&r<tr.height+i}}function sr(e){let{x:t,y:n,inside:r}=or(e);r?(G.has||(G.x=G.sx=t,G.y=G.sy=n,G.fresh=!0),G.tx=t,G.ty=n,G.has=!0,X()):G.has=!1}function cr(e){if(n.click===`none`||Y)return;let{x:t,y:r,inside:i}=or(e);i&&(H.push({x:t,y:r,born:performance.now()/1e3}),H.length>oa&&H.shift(),X())}function lr(){G.has=!1}window.addEventListener(`pointermove`,sr,{passive:!0}),window.addEventListener(`pointerdown`,cr,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,lr,{passive:!0}),window.addEventListener(`scroll`,z,{capture:!0,passive:!0});let ur=new MutationObserver(z);return a&&ur.observe(a,{childList:!0,characterData:!0,subtree:!0}),z(),{setOptions(e){e=ta(na,e);let t=!1;for(let[r,i]of Object.entries(e)){let e=n[r];if(Array.isArray(i)&&Array.isArray(e)){if(i.length!==e.length||i.some((t,n)=>t!==e[n])){t=!0;break}}else if(e!==i){t=!0;break}}Object.assign(n,e),t&&(nt(),P(),B(),z(),X())},resize(){Z(),B(),nt(),P(),z(),X()},destroy(){d=!0,cancelAnimationFrame(dt),window.clearTimeout(cn),window.clearTimeout(R),nr.disconnect(),window.removeEventListener(`resize`,Z),window.removeEventListener(`scroll`,Z,!0),ar.disconnect(),document.removeEventListener(`visibilitychange`,ir),un.disconnect(),dn.removeEventListener(`change`,ln),nn.removeEventListener(`change`,sn),document.fonts?.removeEventListener(`loadingdone`,er),window.removeEventListener(`pointermove`,sr),window.removeEventListener(`pointerdown`,cr),document.documentElement.removeEventListener(`pointerleave`,lr),window.removeEventListener(`scroll`,z,{capture:!0}),ur.disconnect();for(let e of[T,re,E,ie])o.deleteTexture(e.texture),o.deleteFramebuffer(e.framebuffer);o.deleteTexture(ae),o.deleteTexture(oe),o.deleteTexture(se),o.deleteTexture(ce);for(let e of _)o.deleteProgram(e.program);o.deleteShader(g),o.deleteBuffer(S),l&&(c.onpaint=null)}}}function Q(e){return Math.min(Math.max(e,0),1)}function os(){let e=getComputedStyle(document.documentElement).getPropertyValue(`--accent`).trim();return/^#[0-9a-f]{6}$/i.test(e)?e:`#c8ff4d`}function ss(e,t){let n=t<0?0:255;return`#`+[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)).map(e=>Math.round(e+(n-e)*Math.abs(t))).map(e=>e.toString(16).padStart(2,`0`)).join(``)}function cs(){let e=os();return[ss(e,-.6),ss(e,-.15),e,ss(e,.75)]}function ls(e){let{isOver:t,frame:n}=e,r=new AbortController,i=AbortSignal.any([e.signal,r.signal]),a=document.createElement(`canvas`);a.setAttribute(`aria-hidden`,`true`),a.style.cssText=`position:absolute;inset:0;z-index:3;display:block;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .35s`,n.append(a),i.addEventListener(`abort`,()=>a.remove(),{once:!0});let o={colors:cs(),background:`#131118`,fontFamily:`"JetBrains Mono", ui-monospace, monospace`,cellSize:14,depth:0,glow:.12,grain:0,veil:0,flicker:.3,contrast:1.3,radius:120},s=is({output:a},o);if(!s)return;i.addEventListener(`abort`,()=>s.destroy(),{once:!0});let c=os(),l=new MutationObserver(()=>{let e=os();e!==c&&(c=e,s.setOptions({...o,colors:cs()}))});l.observe(document.documentElement,{attributes:!0,attributeFilter:[`style`]}),i.addEventListener(`abort`,()=>l.disconnect(),{once:!0}),a.addEventListener(`webglcontextlost`,e=>e.preventDefault(),{signal:i}),a.addEventListener(`webglcontextrestored`,()=>{r.abort(),ls(e)},{signal:i});let u=e=>{a.style.opacity=e?`1`:`0`};n.addEventListener(`pointermove`,e=>u(t(e)),{passive:!0,signal:i}),n.addEventListener(`pointerdown`,e=>u(t(e)),{passive:!0,signal:i}),n.addEventListener(`pointerleave`,()=>u(!1),{passive:!0,signal:i})}async function us(e,t){let n=e.querySelector(`.art`);n&&(await oi({stage:n,frame:e,src:`pro/portrait-circles.bin`,signal:t}),t.aborted||matchMedia(`(pointer: coarse), (max-width: 899px)`).matches||ls({frame:e,isOver:()=>!0,signal:t}))}var ds={kicker:{en:`Full stack developer`,pt:`Desenvolvedor full stack`},title:{en:`Custom software, built to last.`,pt:`Software pensado para o seu negócio.`},subtitle:{en:`I develop the apps your customers use, the tools your team relies on, and the systems that connect them.`,pt:`Desenvolvo os apps que seus clientes usam, as ferramentas em que sua equipe confia e os sistemas que conectam tudo isso.`},contact:{en:`Contact me`,pt:`Fale comigo`}};function ec(){let e=d(us),t=i();return m.jsxs(`header`,{className:`pro-hero`,ref:e,children:[m.jsxs(`div`,{className:`text`,children:[m.jsx(`p`,{className:`kick`,children:t(ds.kicker)}),m.jsx(`h1`,{children:t(ds.title)}),m.jsx(`p`,{className:`sub`,children:t(ds.subtitle)}),m.jsx(`div`,{className:`ctas`,children:m.jsx(`a`,{className:`btn main`,href:`#contact`,children:t(ds.contact)})})]}),m.jsx(`div`,{className:`art`})]})}function tc({service:e}){let t=i();return m.jsxs(`div`,{className:`service-card`,children:[m.jsxs(`div`,{className:`top`,children:[m.jsx(`div`,{className:`icon`,children:m.jsx(`svg`,{viewBox:`0 0 24 24`,children:e.icon})}),m.jsx(`h3`,{children:t(e.title)})]}),m.jsx(`p`,{children:t(e.text)})]})}var nc=[{title:{en:`Apps and websites`,pt:`Apps e sites`},text:{en:`Phone apps and web systems: the app your customers see, and the tools your team uses every day.`,pt:`Apps de celular e sistemas web: o app em que seus clientes fazem pedidos ou agendam, e as ferramentas internas que sua equipe usa todo dia.`},icon:m.jsxs(m.Fragment,{children:[m.jsx(`rect`,{x:`2`,y:`4`,width:`14`,height:`11`,rx:`2`}),m.jsx(`path`,{d:`M6 19h6M9 15v4`}),m.jsx(`rect`,{x:`17`,y:`8`,width:`5`,height:`11`,rx:`1.5`})]})},{title:{en:`Back end and APIs`,pt:`Back end e APIs`},text:{en:`The servers and databases behind your apps, so every screen shows the same data at the same time.`,pt:`Os servidores e bancos de dados que sustentam seus apps, para que toda tela mostre os mesmos dados ao mesmo tempo, sem erro e sem atraso.`},icon:m.jsxs(m.Fragment,{children:[m.jsx(`ellipse`,{cx:`12`,cy:`5`,rx:`8`,ry:`3`}),m.jsx(`path`,{d:`M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5`}),m.jsx(`path`,{d:`M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3`})]})},{title:{en:`Devices and firmware`,pt:`Dispositivos e firmware`},text:{en:`Software that talks to machines, sensors and firmware, and connects them to the systems you already use.`,pt:`Software que conversa com máquinas, sensores e firmware, para que seus equipamentos troquem dados com os outros sistemas que você já usa.`},icon:m.jsxs(m.Fragment,{children:[m.jsx(`rect`,{x:`6`,y:`6`,width:`12`,height:`12`,rx:`2`}),m.jsx(`rect`,{x:`9.5`,y:`9.5`,width:`5`,height:`5`,rx:`1`}),m.jsx(`path`,{d:`M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4`})]})}],rc={label:{en:`Services`,pt:`Serviços`},title:{en:`What I build`,pt:`O que eu faço`},lede:{en:`Phone apps, web systems, and the servers and devices they talk to.`,pt:`Apps de celular, sistemas web, e os servidores e dispositivos com que eles conversam.`}};function ic(){let e=i();return m.jsxs(`section`,{className:`services-section wrap sec`,id:`services`,children:[m.jsx(`p`,{className:`label`,children:e(rc.label)}),m.jsx(`h2`,{className:`h2`,children:e(rc.title)}),m.jsx(`p`,{className:`lede`,children:e(rc.lede)}),m.jsx(`div`,{className:`offer`,children:nc.map(e=>m.jsx(tc,{service:e},e.title.en))})]})}var ac=[{id:`about`,label:{en:`About me`,pt:`Sobre mim`}},{id:`services`,label:{en:`Services`,pt:`Serviços`}},{id:`work`,label:{en:`Work`,pt:`Trabalhos`}},{id:`process`,label:{en:`Process`,pt:`Processo`}},{id:`courses`,label:{en:`Courses`,pt:`Cursos`}},{id:`contact`,label:{en:`Say hi`,pt:`Diga oi`}}],$={aboutTitle:{en:`About me`,pt:`Sobre mim`},workLabel:{en:`Client work`,pt:`Para clientes`},workTitle:{en:`Built for real companies.`,pt:`Feito para empresas reais.`},workLede:{en:`Real products, used by real people, every day.`,pt:`Produtos reais, usados por pessoas reais, todos os dias.`},coursesLabel:{en:`Courses`,pt:`Cursos`},coursesTitle:{en:`Where I learned`,pt:`Onde aprendi`},coursesLede:{en:`My degree and the courses I took, newest first.`,pt:`Minha graduação e os cursos que fiz, dos mais recentes aos mais antigos.`}};function oc({onSwitchMode:e}){let n=i();return p.useEffect(()=>{let e=new AbortController,{signal:n}=e;return f({color:t,hideOver:`.pro-hero`,signal:n}),()=>e.abort()},[]),m.jsxs(`div`,{className:`pro-page`,children:[m.jsx(u,{sections:ac,current:`pro`,onSwitchMode:e,heroSelector:`.pro-hero`}),m.jsx(ec,{}),m.jsxs(`main`,{children:[m.jsx(c,{children:m.jsx(`h2`,{className:`h2`,children:n($.aboutTitle)})}),m.jsx(ic,{}),m.jsxs(o,{id:`work`,children:[m.jsx(`p`,{className:`label`,children:n($.workLabel)}),m.jsx(`h2`,{className:`h2`,children:n($.workTitle)}),m.jsx(`p`,{className:`lede`,children:n($.workLede)})]}),m.jsx(W,{}),m.jsxs(s,{children:[m.jsx(`p`,{className:`label`,children:n($.coursesLabel)}),m.jsx(`h2`,{className:`h2`,children:n($.coursesTitle)}),m.jsx(`p`,{className:`lede`,children:n($.coursesLede)})]}),m.jsx(a,{})]}),m.jsx(l,{})]})}export{oc as ProPage};