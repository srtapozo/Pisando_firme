// Pinta las acuarelas de la cabecera (img/*.webp). Uso: abrir en un navegador una página con este archivo y ejecutar pintarTodo().
let seed=7;const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296},rr=(a,b)=>a+R()*(b-a),pick=l=>l[Math.floor(R()*l.length)],gauss=()=>R()+R()+R()+R()-2;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>'#'+hex(a).map((v,i)=>Math.round(v+(hex(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// Lados con temblor de mano: cada tramo se parte y se desvía un poco
function mano(p,amp=1.6,paso=16){const q=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/paso)),nx=-(b[1]-a[1])/(l||1),ny=(b[0]-a[0])/(l||1),comba=gauss()*l*.018;for(let k=0;k<n;k++){const t=k/n,d=Math.sin(Math.PI*t)*comba+(k?gauss()*amp:0);q.push([a[0]+(b[0]-a[0])*t+nx*d,a[1]+(b[1]-a[1])*t+ny*d])}});return q}
const curva=(g,p)=>{g.beginPath();const n=p.length;g.moveTo((p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2);p.forEach((a,i)=>{const b=p[(i+1)%n];g.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)});g.closePath()};
const anillo=(x,y,rx,ry,n=11,v=.16)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,k=rr(1-v,1+v);return [x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k]});
const caja=p=>{const x=p.map(a=>a[0]),y=p.map(a=>a[1]);return [Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]};
// Una mancha: base clara, agua que se acumula, borde más oscuro y, si se quiere, línea de tinta
function mancha(g,p,col,{tinta=.42,agua=1,base=.9,amp=1.6,paso=16,otro=null}={}){const q=mano(p,amp,paso),[x0,y0,x1,y1]=caja(q),w=x1-x0,h=y1-y0,m=Math.max(8,Math.min(w,h));
 g.save();g.globalAlpha=base;g.fillStyle=mix(col,'#fffaf2',.22);curva(g,q);g.fill();g.clip();
 for(let i=0;i<7*agua;i++){const c=pick([mix(col,'#5b3f6b',.3),mix(col,'#ffffff',.6),otro||mix(col,'#ff9a6b',.3),col]);g.filter=`blur(${Math.max(1,m*rr(.03,.12)).toFixed(1)}px)`;g.globalAlpha=rr(.14,.36);g.fillStyle=c;curva(g,anillo(rr(x0,x1),rr(y0,y1),m*rr(.2,.6),m*rr(.15,.5)));g.fill()}
 g.filter='blur(2px)';g.globalAlpha=.55;g.lineWidth=5;g.strokeStyle=mix(col,'#4c3358',.34);curva(g,q);g.stroke();g.restore();
 if(tinta){g.save();g.strokeStyle='#5d4052';g.lineJoin='round';for(const [a,l] of [[tinta,1.5],[tinta*.45,2.6]]){g.globalAlpha=a;g.lineWidth=l;curva(g,q.map(([x,y])=>[x+gauss()*.7,y+gauss()*.7]));g.stroke()}g.restore()}}
function trazo(g,p,col,l=1.6,a=.6){g.save();g.strokeStyle=col;g.lineCap=g.lineJoin='round';g.globalAlpha=a;g.lineWidth=l;g.beginPath();p.forEach(([x,y],i)=>{x+=gauss()*.6;y+=gauss()*.6;if(!i)return g.moveTo(x,y);const o=p[i-1];g.quadraticCurveTo((o[0]+x)/2+gauss()*1.2,(o[1]+y)/2+gauss()*1.2,x,y)});g.stroke();g.restore()}
function grano(c,f=.22,al=.16){const g=c.getContext('2d'),w=c.width,h=c.height,d=g.getImageData(0,0,w,h),a=d.data,red=k=>{const nx=Math.ceil(w/k)+2,v=new Float32Array(nx*(Math.ceil(h/k)+2)).map(R);return(x,y)=>{const u=x/k,z=y/k,i=u|0,j=z|0,s=t=>t*t*(3-2*t),p=s(u-i),q=s(z-j),b=(m,n)=>v[m+n*nx];return(b(i,j)*(1-p)+b(i+1,j)*p)*(1-q)+(b(i,j+1)*(1-p)+b(i+1,j+1)*p)*q}},n1=red(46),n2=red(13),n3=red(2.4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!a[i+3])continue;const m=n1(x,y)*.55+n2(x,y)*.45-.5,t=n3(x,y)-.5,k=1+m*f*2.4+t*f;for(let j=0;j<3;j++)a[i+j]=255-(255-a[i+j])*k;a[i+3]=Math.max(0,Math.min(255,Math.round(a[i+3]*(1-Math.max(0,m)*al*2)/5)*5))}g.putImageData(d,0,0);return c}
const VER=['#7fa878','#93b67c','#6c9a78','#a9bf7c','#5f8d74'],OTO=['#e2a25e','#d98662','#ecc071','#b5b06c'];
function hojas(g,x,y,rx,ry,cols,n){for(let i=0;i<n;i++){const a=rr(0,6.28),d=Math.sqrt(R()),u=x+Math.cos(a)*rx*d,v=y+Math.sin(a)*ry*d,r=rr(2.2,6);g.save();g.translate(u,v);g.rotate(rr(0,3.1));g.globalAlpha=rr(.3,.75);g.fillStyle=mix(pick(cols),v>y?'#3f5a6b':'#fff3b8',rr(0,.35));g.beginPath();g.ellipse(0,0,r,r*rr(.45,.7),0,0,7);g.fill();g.restore()}}
function arbol(g,x,y,al,cols=VER){const r=al*.34;trazo(g,[[x-1,y],[x+rr(-4,4),y-al*.35],[x+rr(-3,3),y-al*.6]],'#7b5a4b',al*.05,.85);trazo(g,[[x,y-al*.34],[x-r*.5,y-al*.6]],'#7b5a4b',al*.025,.8);trazo(g,[[x,y-al*.38],[x+r*.55,y-al*.62]],'#7b5a4b',al*.025,.8);
 for(const [dx,dy,k] of [[-.55,.52,.68],[.55,.56,.66],[0,.72,.9]])mancha(g,anillo(x+dx*r,y-al*dy,r*k,r*k*.9,18,.06),pick(cols),{tinta:0,base:.7,paso:9,amp:2.6,otro:pick(cols)});
 hojas(g,x,y-al*.63,r*1.18,r*1.05,cols,Math.round(al*.85))}
function cipres(g,x,y,al){mancha(g,[[x,y-al],[x+al*.1,y-al*.6],[x+al*.12,y-al*.2],[x,y-2],[x-al*.12,y-al*.2],[x-al*.1,y-al*.6]],'#5f8d74',{tinta:0,base:.8,paso:10});hojas(g,x,y-al*.45,al*.1,al*.42,VER,30)}
function farola(g,x,y,al){trazo(g,[[x,y],[x+1,y-al*.5],[x,y-al*.84]],'#4f4458',2.6,.8);mancha(g,anillo(x,y-al*.92,al*.075,al*.09,8,.06),'#ffe2a0',{agua:.5,paso:5,amp:.5})}
const luz=(gl,x,y,r,a=.8)=>{const q=gl.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(255,214,130,${a})`);q.addColorStop(1,'rgba(255,190,100,0)');gl.fillStyle=q;gl.fillRect(x-r,y-r,r*2,r*2)};
const arco=(x,y,w,h)=>[[x,y+h],[x,y+h*.4],[x+w*.14,y+h*.13],[x+w*.5,y],[x+w*.86,y+h*.13],[x+w,y+h*.4],[x+w,y+h]];

// El Palacio de Cristal entre árboles, con su estanque
function retiro(){seed=33;const c=lienzo(900,480),g=c.getContext('2d'),l=lienzo(900,480),gl=l.getContext('2d'),B=440,X=450,vid='#bfe0e2',mar='#fffdf6';
 arbol(g,120,B,300);arbol(g,772,B,320,[...VER,'#a9bf7c']);cipres(g,216,B,230);cipres(g,690,B,250);
 const vidrio=(p,o)=>mancha(g,p,vid,{base:.94,tinta:.3,otro:'#f5e3c8',...o});
 for(const s of [-1,1]){const f=u=>X+s*u;vidrio([[f(66),B],[f(66),B-124],[f(206),B-112],[f(212),B]]);mancha(g,[[f(60),B-120],[f(96),B-146],[f(178),B-138],[f(216),B-108]],'#9fcfd0',{tinta:.35});
  for(let i=0;i<4;i++){const x=f(84+i*33)-12;mancha(g,arco(x,B-92+i*2,25,92),pick(['#d5eeee','#e6f1e4','#cbe5ea']),{tinta:.22,agua:.6,paso:12,amp:.8});trazo(g,[[x+12,B-88],[x+13,B-3]],mar,2.2,.85);trazo(g,[[x+1,B-50],[x+24,B-50]],mar,1.8,.8);luz(gl,x+12,B-42,46,.55)}
  trazo(g,[[f(62),B-122],[f(130),B-114],[f(212),B-108]],mar,5,.9);for(let i=0;i<5;i++)trazo(g,[[f(74+i*30),B-120],[f(84+i*26),B-140]],mar,1.8,.8)}
 vidrio([[X-72,B],[X-70,B-178],[X+70,B-180],[X+73,B]]);
 mancha(g,arco(X-46,B-150,92,150),'#d9efec',{tinta:.32,paso:14});for(const u of [-30,-15,0,15,30])trazo(g,[[X+u,B-136+Math.abs(u)*.9],[X+u,B-4]],mar,2.2,.85);for(const v of [48,92])trazo(g,[[X-44,B-v],[X+44,B-v-1]],mar,2.2,.85);
 const cup=[[X-80,B-180],[X-79,B-216],[X-60,B-258],[X-30,B-284],[X,B-292],[X+30,B-284],[X+60,B-258],[X+79,B-216],[X+80,B-180]];mancha(g,cup,'#aedbe0',{base:.95,otro:'#ffe9c4',paso:20});
 for(const u of [-1,-.62,-.3,0,.3,.62,1])trazo(g,[[X+u*76,B-184],[X+u*70,B-222],[X+u*42,B-266],[X,B-292]],mar,2.4,.85);for(const [v,w] of [[212,76],[244,64],[270,42]])trazo(g,[[X-w,B-v],[X,B-v-5],[X+w,B-v]],mar,2,.8);
 trazo(g,[[X-84,B-181],[X,B-186],[X+84,B-181]],mar,7,.95);trazo(g,[[X-84,B-177],[X,B-181],[X+84,B-177]],'#5d4052',1.3,.4);
 mancha(g,[[X-13,B-290],[X-10,B-312],[X,B-322],[X+10,B-312],[X+13,B-290]],'#c4e2e0',{paso:8,amp:.6});trazo(g,[[X,B-320],[X+1,B-344]],'#5d4052',2.4,.7);
 luz(gl,X,B-70,120,.8);luz(gl,X,B-225,100,.6);
 for(let i=0;i<9;i++)hojas(g,X-250+i*62+rr(-14,14),B-8,38,16,pick([VER,VER,['#e9a0a8','#f3c0b4','#b79ad0']]),20);
 farola(g,246,B+2,130);luz(gl,246,B-118,56,1);
 mancha(g,anillo(X+4,B+17,190,15,16,.06),'#9cc9dc',{tinta:.15,otro:'#fbe3c4',base:.85});for(let i=0;i<9;i++){const x=rr(X-140,X+130),y=B+rr(9,25);trazo(g,[[x,y],[x+rr(18,46),y]],'#ffffff',2,.7)}
 return {retiro:grano(c),'retiro-luz':l}}

// Chamberí: casas apretadas, cada una de su padre y de su madre
function casas(){seed=58;const c=lienzo(900,480),g=c.getContext('2d'),l=lienzo(900,480),gl=l.getContext('2d'),B=446;
 arbol(g,70,B,210,[...VER,'#e2a25e']);
 const D=[[120,122,232,'#eeb59a','mansarda'],[234,104,280,'#f3d49c','torre'],[330,132,216,'#dd9482','tejado'],[452,112,262,'#f4cdbb','mansarda'],[556,136,236,'#c9b3d6','tejado'],[682,110,290,'#eebf8c','cupula'],[784,92,206,'#e7a7a0','mansarda']];
 for(const [x,w,al,col,te] of D){const a=rr(-7,7),b=rr(-7,7),y=B-al,P=(u,v)=>[x+w*u+a*(v)+(b-a)*u*v,B-al*v];
  const L=P(0,1),Q=P(1,1),mx=(L[0]+Q[0])/2,pi='#8d86a8',te2='#cf7f63';
  if(te==='mansarda'){mancha(g,[[L[0]-5,L[1]+3],[L[0]+4,L[1]-26],[L[0]+18,L[1]-44],[mx,L[1]-50],[Q[0]-17,Q[1]-43],[Q[0]-4,Q[1]-24],[Q[0]+5,Q[1]+3]],pi,{otro:'#6f86a8'});for(const u of [.3,.7]){const vx=L[0]+(Q[0]-L[0])*u;mancha(g,arco(vx-8,y-34,17,26),'#fff0d2',{agua:.4,paso:7,amp:.5});luz(gl,vx,y-20,18,.9)}}
  if(te==='tejado'){mancha(g,[[L[0]-8,L[1]+4],[L[0]+14,L[1]-24],[mx-6,L[1]-36],[Q[0]-14,Q[1]-24],[Q[0]+8,Q[1]+4]],te2,{otro:'#e9a36c'});for(let i=0;i<9;i++)trazo(g,[[L[0]+8+i*w/9,L[1]-2-rr(2,18)],[L[0]+15+i*w/9,L[1]-rr(2,18)]],'#8f4a45',1.4,.4);mancha(g,[[mx+18,y-22],[mx+17,y-54],[mx+32,y-55],[mx+33,y-20]],'#d9a68f',{paso:9,amp:.8});}
  if(te==='torre'||te==='cupula'){mancha(g,[[mx-34,y+4],[mx-33,y-26],[mx+33,y-27],[mx+34,y+4]],mix(col,'#ffffff',.25));mancha(g,te==='cupula'?[[mx-38,y-24],[mx-35,y-52],[mx-18,y-76],[mx,y-84],[mx+18,y-76],[mx+35,y-52],[mx+38,y-24]]:[[mx-40,y-24],[mx-18,y-52],[mx,y-92],[mx+18,y-52],[mx+40,y-24]],te==='cupula'?'#7fa9b5':pi,{otro:'#d9b26c'});trazo(g,[[mx,y-(te==='cupula'?83:90)],[mx+1,y-(te==='cupula'?112:116)]],'#5d4052',2.4,.7);mancha(g,arco(mx-9,y-22,18,24),'#fff0d2',{agua:.4,paso:7,amp:.5});luz(gl,mx,y-10,22,.9)}
  mancha(g,[P(0,0),P(0,.5),P(0,1),P(.5,1.01),P(1,1),P(1,.5),P(1,0)],col,{agua:1.5,otro:'#fbe0bb'});trazo(g,[P(-.03,.985),P(.5,.995),P(1.03,.985)],'#fff8ea',6,.85);trazo(g,[P(-.03,.965),P(.5,.975),P(1.03,.965)],'#5d4052',1.2,.4);
  const nx=w>125?4:3,ny=Math.floor((al-52)/48);
  for(let f=0;f<ny;f++){for(let v=0;v<nx;v++){const q=P((v+.5)/nx,(al-22-f*48)/al),W=w/nx*.46,vx=q[0]-W/2+rr(-1.5,1.5),vy=q[1]+rr(-1,1),on=R()>.35;
    mancha(g,arco(vx-2.5,vy-3,W+5,33),'#fff5e2',{tinta:0,agua:.3,paso:8,amp:.6});mancha(g,arco(vx,vy,W,28),pick(['#7f9ab0','#93a9bd','#6f8aa6']),{tinta:.4,agua:.7,paso:8,amp:.7,otro:'#d6e6ec'});trazo(g,[[vx+W/2,vy+2],[vx+W/2,vy+27]],'#fffaf0',1.6,.8);if(on){gl.save();gl.globalAlpha=.95;gl.fillStyle='#ffd88c';curva(gl,mano(arco(vx,vy,W,28),.6,8));gl.fill();gl.restore();luz(gl,vx+W/2,vy+14,26,.5)}
    trazo(g,[[vx-5,vy+30],[vx+W/2,vy+32],[vx+W+5,vy+30]],'#4f4458',2.6,.7);trazo(g,[[vx-4,vy+20],[vx+W/2,vy+22],[vx+W+4,vy+20]],'#4f4458',1.4,.65);for(let k=0;k<5;k++)trazo(g,[[vx-3+k*(W+6)/4,vy+21],[vx-3+k*(W+6)/4,vy+30]],'#4f4458',1,.55);
    if(R()>.55)hojas(g,vx+W/2,vy+23,W*.6,5,pick([['#e98a94','#f3b0a4','#7fa878'],['#7fa878','#93b67c'],['#b79ad0','#7fa878']]),14)}}
  const p=P(.5,0);mancha(g,arco(p[0]-13,B-42,27,42),pick(['#6f8f7c','#a5665a','#6d7f9c']),{paso:10,amp:.7})}
 for(let i=0;i<8;i++)hojas(g,130+i*100+rr(-20,20),B-4,30,10,pick([VER,['#e9a0a8','#f3c0b4']]),12);
 farola(g,446,B+4,140);luz(gl,446,B-124,60,1);arbol(g,868,B+2,170,[...VER,'#ecc071']);
 return {casas:grano(c),'casas-luz':l}}

// Las dos clínicas, con la persiana subida o bajada
function tienda(nom,col,s){const out={};for(const ab of [0,1]){seed=s;const c=lienzo(300,290),g=c.getContext('2d'),B=272;
 mancha(g,[[30,B],[26,150],[34,78],[150,70],[266,79],[273,150],[269,B]],'#fbeeda',{agua:1.4,otro:'#f6d3b8'});
 mancha(g,[[20,82],[44,48],[150,34],[256,48],[280,82]],mix(col,'#7a5a6b',.25),{otro:mix(col,'#ffffff',.4)});
 const v=[[50,B-34],[48,150],[162,148],[164,B-34]],p=[[186,B-1],[186,166],[196,152],[216,147],[236,152],[246,166],[247,B-1]];
 mancha(g,v,ab?'#ffe6a6':'#b9afc0',{otro:ab?'#ffc98a':'#d8d0dc',agua:1.3});mancha(g,p,ab?'#f7cf94':'#a99fb2',{otro:ab?'#ffe9b8':'#c9c0d0'});
 if(ab){hojas(g,78,B-60,16,20,VER,46);mancha(g,[[66,B-34],[64,B-54],[92,B-54],[90,B-34]],'#c97a5a',{paso:8,amp:.6});mancha(g,[[112,B-34],[113,B-66],[150,B-65],[150,B-34]],'#8fb4c4',{paso:9});trazo(g,[[104,150],[106,B-36]],'#fffaf0',3,.8);trazo(g,[[236,214],[236,226]],'#6b4a44',4,.8);trazo(g,[[200,176],[216,170],[232,176]],'#fff',2,.7)}
 else{for(let y=164;y<B-38;y+=11)trazo(g,[[52,y],[106,y+1],[160,y]],'#6f647c',1.8,.5);for(let y=176;y<B-4;y+=11)trazo(g,[[189,y],[216,y+1],[244,y]],'#6f647c',1.8,.45)}
 for(let i=0;i<6;i++){const x=18+i*44.5;mancha(g,[[x+3,108],[x+44,108],[x+46,142],[x+36,156],[x+23,160],[x+9,156],[x-1,142]],i%2?'#fff6e8':col,{paso:12,amp:.9})}
 mancha(g,[[24,112],[30,72],[150,66],[270,72],[276,112]],col,{agua:1.4,tinta:.5});
 hojas(g,40,B-8,20,12,VER,22);hojas(g,262,B-8,18,12,[...VER,'#e9a0a8'],22);out[nom+(ab?'-abierta':'-cerrada')]=grano(c,.16,.1)}return out}

function fondo(){seed=91;const c=lienzo(1800,330),g=c.getContext('2d');
 const sierra=(y,am,col,b,a)=>{const p=[[-60,360]];for(let x=-60;x<=1860;x+=60)p.push([x,y-am*(Math.abs(Math.sin(x/310+b))*.7+R()*.32)]);p.push([1860,360]);g.save();g.filter='blur(1.5px)';mancha(g,p,col,{tinta:0,base:a,agua:3,paso:40,amp:3,otro:'#f3c9c4'});g.restore()};
 sierra(160,120,'#b3add2',.4,.7);sierra(222,84,'#c9b4cf',2.1,.75);
 // Ciudad lejana: torres y cúpulas a manchas
 for(const [bl,al,al0,cs] of [[7,.5,120,['#d9b3c6','#cdb3d6','#e8c3b4']],[3.5,.6,84,['#e3b0a8','#ecc6a4','#cfa7c4','#e6b7a0']]])for(let x=500;x<1330;){const w=rr(46,96),h=al0*rr(.45,1.05),u=x+w/2;g.save();g.filter=`blur(${bl}px)`;g.globalAlpha=al;g.fillStyle=pick(cs);curva(g,mano([[x-6,326],[x,322-h*.8],[u-w*.2,318-h],[u,(R()>.6?292:314)-h],[u+w*.2,318-h],[x+w,322-h*.8],[x+w+6,326]],3,18));g.fill();g.restore();x+=w*rr(.6,1)}
 for(let i=0;i<20;i++)hojas(g,480+i*46,312,38,rr(14,30),VER,18);
 return {fondo:grano(c,.18,.2)}}
function suelo(){seed=14;const c=lienzo(1800,190),g=c.getContext('2d');const lin=(y,am,f)=>{const p=[];for(let x=-40;x<=1840;x+=80)p.push([x,y+Math.sin(x/f)*am]);return [...p,[1840,260],[-40,260]]};
 mancha(g,lin(26,9,240),'#9cc08a',{tinta:0,agua:6,paso:50,amp:2.5,otro:'#d9d98c'});mancha(g,lin(56,9,250),'#f4dcb8',{tinta:.1,agua:7,paso:50,amp:3,otro:'#f3c4a2',base:1});
 for(let i=0;i<330;i++){const x=rr(0,1800),y=30+Math.sin(x/245)*9+rr(-14,24);trazo(g,[[x,y],[x+rr(-5,5),y-rr(7,18)]],pick(VER),1.8,.6)}
 for(let i=0;i<46;i++){const x=rr(0,1800);hojas(g,x,22+Math.sin(x/245)*9+rr(-2,18),7,5,[pick(['#ee93a0','#f7c35f','#a98fd6','#ffffff'])],5)}
 return {suelo:grano(c,.16,0)}}
function cielo(){const o={};seed=5;let c=lienzo(360,190),g=c.getContext('2d');
 for(let i=0;i<13;i++){const u=(i-6)/6;g.save();g.filter=`blur(${rr(4,8)}px)`;g.globalAlpha=.42;g.fillStyle='#fff';curva(g,anillo(180+u*118,104-(1-u*u)*rr(14,44),rr(34,54),rr(24,42)));g.fill();g.restore()}
 g.save();g.filter='blur(9px)';g.globalAlpha=.3;g.fillStyle='#b9b4dc';curva(g,anillo(182,134,128,13));g.fill();g.restore();o.nube=grano(c,.05,.25);
 c=lienzo(300,300);g=c.getContext('2d');luz(g,150,150,150,.75);for(let i=0;i<16;i++){g.save();g.globalAlpha=.12;g.fillStyle=pick(['#ffd45e','#ffb85a','#ffe48f']);curva(g,anillo(150,150,rr(54,70),rr(54,70),13,.09));g.fill();g.restore()}for(let i=0;i<14;i++){g.save();g.filter='blur(2px)';g.globalAlpha=.16;g.fillStyle=pick(['#ffe27a','#ffc55e','#ffd768']);curva(g,anillo(150,150,rr(42,54),rr(42,54),13,.06));g.fill();g.restore()}o.sol=c;
 c=lienzo(240,240);g=c.getContext('2d');const q=g.createRadialGradient(120,120,20,120,120,120);q.addColorStop(0,'rgba(255,244,214,.6)');q.addColorStop(1,'rgba(255,244,214,0)');g.fillStyle=q;g.fillRect(0,0,240,240);mancha(g,anillo(120,120,46,46,14,.03),'#fff1cf',{tinta:0,otro:'#e6d3b8',paso:10,base:1});for(let i=0;i<5;i++){g.save();g.globalAlpha=.3;g.fillStyle='#cdb99e';curva(g,anillo(120+rr(-26,26),120+rr(-26,26),rr(4,10),rr(4,9)));g.fill();g.restore()}o.luna=c;
 c=lienzo(900,360);g=c.getContext('2d');for(let i=0;i<46;i++){g.save();g.filter=`blur(${rr(5,26)}px)`;g.globalAlpha=rr(.08,.3);g.fillStyle=pick(['#ffffff','#ffffff','#6a5aa0','#ffd9c0']);const p=mano(anillo(rr(0,900),rr(0,360),rr(60,190),rr(24,70),14,.25),6,20);curva(g,p);g.fill();g.filter='blur(1.5px)';g.globalAlpha=.14;g.strokeStyle='#fff';g.lineWidth=2;g.stroke();g.restore()}o.agua=grano(c,.2,.7);
 return o}
function huella(){seed=3;const c=lienzo(120,84),g=c.getContext('2d'),col='#8c4a67';g.translate(52,42);g.rotate(Math.PI/2);g.scale(2.1,2.1);
 mancha(g,[[-6,-7],[-3,-11],[3,-11],[7,-6],[6,0],[4.500,5],[5.500,12],[3,18],[-2,18],[-4.500,13],[-3.500,5],[-5.500,-1]],col,{tinta:0,paso:30,amp:.2,base:1});[[-5,-16,3],[.4,-17,2.100],[4.400,-15.400,1.800],[7.400,-12.600,1.600],[9.400,-9.200,1.400]].forEach(([x,y,r])=>{g.globalAlpha=.9;g.fillStyle=col;g.beginPath();g.ellipse(x,y,r,r*1.15,0,0,7);g.fill()});return {huella:c}}
function pintarTodo(){return Object.fromEntries(Object.entries({...retiro(),...casas(),...tienda('retiro-clinica','#5f9c7c',71),...tienda('chamberi-clinica','#d07b5c',72),...fondo(),...suelo(),...cielo(),...huella()}).map(([k,c])=>[k,c.toDataURL('image/webp',.8)]))}
