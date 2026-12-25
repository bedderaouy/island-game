// Puts a picture on a canvas in ink, with a hand that is never perfectly still.
const INK='#1b1a17',PAPER='#fbf8f0',RED='#c4321f';const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nz=(i,s)=>{const v=sin(i*12.9898+s*78.233)*43758.5453;return(v-Math.floor(v))*2-1};
const wob=(p,sd)=>{const a=(x,s)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return nz(i,s)*(1-u)+nz(i+1,s)*u};let d=0;return p.map((q,i)=>{if(i)d+=Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]);return[q[0]+a(d/22,sd)*.75,q[1]+a(d/22,sd+9)*.75,.86+.2*(a(d/60,sd%2+4)+.6)]})};
const LW=3.1;
function strokeLine(c,p,k=1,to=1,col=INK,from=0){const n=p.length,e=Math.max(1,Math.floor((n-1)*to)),b=Math.floor((n-1)*from);c.strokeStyle=col;c.lineCap=c.lineJoin='round';let i=b;while(i<e){c.beginPath();c.moveTo(p[i][0],p[i][1]);const j=Math.min(e,i+5);let w=0;for(let q=i+1;q<=j;q++){c.lineTo(p[q][0],p[q][1]);w+=p[q][2]||1}c.lineWidth=LW*k*w/(j-i);c.stroke();i=j}}
const MAIN=(pic,n=900)=>resample(smooth(pic.m),n);
// v: view {x, s}; ex 0..1 how much of the extra strokes; main may be replaced (transitions)
function paint(c,pic,t,o={}){const sd=calm?1:Math.floor(t*6.5)%7,ex=o.ex??1;const seg=(list)=>{const n=list.length;list.forEach((e,i)=>{if(!e.p||e.p.length<2)return;const v=cl01(ex*(1.6)-(i/n)*.6);if(v<=0||e.w<.05)return;const s=wob(smooth(e.p),sd+i%5);if(e.f){c.globalAlpha=v;c.fillStyle=PAPER;c.beginPath();s.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.fill();c.globalAlpha=1}if(e.dash)c.setLineDash([7,7]);strokeLine(c,s,(e.w||1)*.92,v,e.red?RED:INK);c.setLineDash([])})};
 seg(pic.b||[]);if(ex>.4)for(const f of pic.f||[]){const s=smooth(f);c.fillStyle=PAPER;c.beginPath();s.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.fill()}
 const m=o.main||MAIN(pic);if(!o.nomain)strokeLine(c,wob(m,sd),1.08,o.to??1);seg(pic.x||[]);
 if(ex>.55)for(const a of pic.tx||[]){c.globalAlpha=cl01((ex-.55)*3);c.fillStyle=INK;c.font=a.h?`italic ${a.z}px Baskervville,Baskerville,serif`:`${a.z}px "Courier Prime",Courier,monospace`;c.fillText(a.s,a.x,a.y);c.globalAlpha=1}}
