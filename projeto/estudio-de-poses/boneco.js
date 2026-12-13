(()=>{var Gt="#241726";var Wn=n=>n*Math.PI/180;var Z=(n,e)=>{let t=parseInt(n.slice(1),16),i=(r,s)=>Math.min(255,Math.round(r*s)).toString(16).padStart(2,"0");return`#${i(t>>16&255,e[0])}${i(t>>8&255,e[1])}${i(t&255,e[2])}`};var Fe=(n,e,t)=>{let i=parseInt(n.slice(1),16),r=parseInt(e.slice(1),16),s=o=>Math.round((i>>o&255)*(1-t)+(r>>o&255)*t).toString(16).padStart(2,"0");return`#${s(16)}${s(8)}${s(0)}`};var Ya={jacket:"#357650",pants:"#3d4440",boots:Gt,hat:"shako",belt:"#f1efe6",buttons:"#d9dde0",rifle:!0},zd={...Ya,hat:"shako_tall",buttons:"#e8c45a",sash:"#c0353a",sword:!0,moustache:"#4a3020",rifle:!1,belt:null,build:"stout"};var En=class{g;ol=12;rot=null;constructor(e){this.g=e}P(e,t){if(!this.rot)return[e,t];let i=this.rot,r=i[0],s=i[1],o=i[2],c=i.length>3?i[3]:0,a=i.length>4?i[4]:0,l=Math.cos(r),h=Math.sin(r);return[s+(e-s)*l-(t-o)*h+c,o+(e-s)*h+(t-o)*l+a]}path(e,t){let i=this.g;i.beginPath(),e.forEach((r,s)=>{let[o,c]=this.P(r[0],r[1]);s?i.lineTo(o,c):i.moveTo(o,c)}),t&&i.closePath()}poly(e,t,i){let r=this.g,s=i??this.ol;this.path(e,!0),t&&(r.fillStyle=t,r.fill()),s&&(r.lineWidth=s,r.strokeStyle=Gt,r.lineJoin="round",r.stroke())}ell(e,t,i,r,s,o,c=0,a=360,l=0){this.poly(Za(e,t,i,r,c,a,l),s,o)}line(e,t,i,r=!0){let s=this.g;s.lineCap="round",s.lineJoin="round",r&&(this.path(e,!1),s.strokeStyle=Gt,s.lineWidth=i+2*this.ol*.9,s.stroke()),this.path(e,!1),s.strokeStyle=t,s.lineWidth=i,s.stroke()}stroke(e,t,i=Gt){let r=this.g;r.lineCap="round",r.lineJoin="round",this.path(e,!1),r.strokeStyle=i,r.lineWidth=t,r.stroke()}arc(e,t,i,r,s,o,c,a=Gt){let l=[];for(let h=0;h<=24;h++)l.push([e+i*Math.cos(Wn(s+(o-s)*h/24)),t+r*Math.sin(Wn(s+(o-s)*h/24))]);this.stroke(l,c,a)}dot(e,t,i,r=Gt){let[s,o]=this.P(e,t);this.g.beginPath(),this.g.arc(s,o,i,0,Math.PI*2),this.g.fillStyle=r,this.g.fill()}clip(e,t){let i=this.g;i.save(),this.path(e,!0),i.clip(),t(),i.restore()}shadedFill(e,t,i,r,s,o=.45,c=1.05,a=1.25){let l=this.g,h=e.length,m=0,d=0;for(let[b,g]of e)m+=b/h,d+=g/h;let[u,p]=this.P(m+Math.cos(r)*o*s,d+Math.sin(r)*o*s),f=l.createRadialGradient(u,p,0,u,p,a*s);f.addColorStop(0,t),f.addColorStop(c/a,t),f.addColorStop(1,i),this.path(e,!0),l.fillStyle=f,l.fill()}gradFill(e,t,i,r,s=.22){let o=this.g,c=Math.cos(r),a=Math.sin(r),l=e.length,h=0,m=0,d=1/0,u=-1/0;for(let[B,P]of e){h+=B/l,m+=P/l;let N=B*c+P*a;d=Math.min(d,N),u=Math.max(u,N)}let p=h*c+m*a,[f,b]=this.P(h+c*(u-p),m+a*(u-p)),[g,x]=this.P(h+c*(d-p),m+a*(d-p)),y=o.createLinearGradient(f,b,g,x);y.addColorStop(0,t),y.addColorStop(s,t),y.addColorStop(1,i),this.path(e,!0),o.fillStyle=y,o.fill()}inkRing(e,t,i,r=.45,s=Gt){let o=e.length,c=0,a=0;for(let[u,p]of e)c+=u/o,a+=p/o;let l=[],h=[];e.forEach((u,p)=>{let f=e[(p+o-1)%o],b=e[(p+1)%o],g=b[1]-f[1],x=f[0]-b[0],y=Math.hypot(g,x)||1;g/=y,x/=y;let B=.5*t*(1+r*Math.cos(Math.atan2(u[1]-a,u[0]-c)-i));l.push([u[0]+g*B,u[1]+x*B]),h.push([u[0]-g*B,u[1]-x*B])});let m=this.g,d=u=>{u.forEach(([p,f],b)=>{let[g,x]=this.P(p,f);b?m.lineTo(g,x):m.moveTo(g,x)}),m.closePath()};m.beginPath(),d(l),d(h.reverse()),m.fillStyle=s,m.fill("evenodd")}band(e,t,i,r,s="butt"){let o=this.g;o.lineCap=s,o.lineJoin="round",this.path(e,!1),o.strokeStyle=Gt,o.lineWidth=i+2*r,o.stroke(),this.path(e,!1),o.strokeStyle=t,o.lineWidth=i,o.stroke(),o.lineCap="round"}},Za=(n,e,t,i,r=0,s=360,o=0,c=48)=>{let a=Wn(o),l=[];for(let h=0;h<=c;h++){let m=Wn(r+(s-r)*h/c),d=t*Math.cos(m),u=i*Math.sin(m);l.push([n+d*Math.cos(a)-u*Math.sin(a),e+d*Math.sin(a)+u*Math.cos(a)])}return l};var Vd=Wn(-120);var Ja=n=>n*Math.PI/180;var Je=(n,e)=>{let t=n.length,i=[],r=[],s=l=>{let h=n[Math.max(0,l-1)],m=n[Math.min(t-1,l+1)],d=m[0]-h[0],u=m[1]-h[1],p=Math.hypot(d,u)||1;return[-u/p,d/p]};for(let l=0;l<t;l++){let[h,m]=s(l),d=e[l]/2;i.push([n[l][0]+h*d,n[l][1]+m*d]),r.push([n[l][0]-h*d,n[l][1]-m*d])}let o=(l,h,m,d)=>{let u=[],p=Math.atan2(h[1]-l[1],h[0]-l[0]);for(let f=1;f<8;f++){let b=p+d*(Math.PI*f)/8;u.push([l[0]+Math.cos(b)*m,l[1]+Math.sin(b)*m])}return u},c=o(n[t-1],i[t-1],e[t-1]/2,-1),a=o(n[0],r[0],e[0]/2,-1);return[...i,...c,...r.reverse(),...a]},C=(n,e,t,i=8)=>{let r=[2*e[0]-(n[0]+t[0])/2,2*e[1]-(n[1]+t[1])/2],s=[];for(let o=0;o<=i;o++){let c=o/i,a=1-c;s.push([a*a*n[0]+2*a*c*r[0]+c*c*t[0],a*a*n[1]+2*a*c*r[1]+c*c*t[1]])}return s},V=(n,e,t,i,r=0,s=40,o=0,c=360)=>{let a=[],l=Math.cos(r),h=Math.sin(r);for(let m=0;m<=s;m++){let d=Ja(o+(c-o)*m/s),u=Math.cos(d)*t,p=Math.sin(d)*i;a.push([n+u*l-p*h,e+u*h+p*l])}return a};var ne=n=>n*Math.PI/180,J=(n,e,t)=>Math.max(e,Math.min(t,n)),L=(n,e,t)=>n+(e-n)*t,te=(n,e,t)=>[n[0]+Math.sin(t)*e,n[1]+Math.cos(t)*e],rr="papel",fn=n=>{let e=rr;return rr=n??"papel",e};var Gs=new WeakMap,Xn=(n,e,t,i)=>{let r=Gs.get(n);if(r||(r={},Gs.set(n,r)),!r[e]){let s=document.createElement("canvas");s.width=s.height=i,t(s.getContext("2d"),s),r[e]=n.createPattern(s,"repeat")}return r[e]},Rt=n=>()=>(n=(n*16807+11)%2147483647,n%1e5/1e5),Qt=n=>Xn(n,"trama",e=>{for(let t=0;t<6;t++)for(let i=0;i<6;i++){let r=t%3===0||i%3===0,s=t%3===0&&i%3===0,o=s?0:r?255:0,c=s?.08:r?.06:.03;e.fillStyle=`rgba(${o},${o},${o},${c})`,e.fillRect(t,i,1,1)}},6),Ka=n=>Xn(n,"feltro",e=>{let t=Rt(7);for(let i=0;i<260;i++){let r=t()>.5?255:0;e.fillStyle=`rgba(${r},${r},${r},${.05+t()*.07})`,e.fillRect(t()*24,t()*24,1+t()*2,1)}},24),ja=n=>Xn(n,"papelao",e=>{for(let t=0;t<12;t++)e.fillStyle=`rgba(60,35,10,${.05+.05*Math.sin(t/12*Math.PI*2)})`,e.fillRect(t,0,1,12)},12),$a=n=>Xn(n,"colagem",e=>{for(let t=0;t<4;t++)for(let i=0;i<4;i++)e.fillStyle="rgba(20,20,40,0.12)",e.beginPath(),e.arc(t*5+2.5+i%2*2.5,i*5+2.5,1.1,0,7),e.fill()},20),Qa=n=>Xn(n,"giz",e=>{let t=Rt(3);for(let i=-16;i<32;i+=3)e.strokeStyle=`rgba(255,255,255,${.16+t()*.12})`,e.lineWidth=1+t(),e.beginPath(),e.moveTo(i,16),e.lineTo(i+16,0),e.stroke()},16),ec=n=>{let e=0,t=0;for(let[r,s]of n)e+=r/n.length,t+=s/n.length;let i=1;for(let[r,s]of n)i=Math.max(i,Math.hypot(r-e,s-t));return{cx:e,cy:t,R:i}},qn=(n,e,t,i,r)=>{let s=n.g,{cx:o,cy:c,R:a}=ec(e),l=Math.cos(i),h=Math.sin(i),[m,d]=n.P(o+l*a,c+h*a),[u,p]=n.P(o-l*a,c-h*a),f=s.createLinearGradient(m,d,u,p);f.addColorStop(0,Fe(t,"#fff4dc",.72)),f.addColorStop(.45,Fe(t,"#ffffff",.28)),f.addColorStop(1,Z(t,[.62,.62,.74])),s.save(),n.path(e,!0),s.strokeStyle=f,s.lineWidth=r,s.lineJoin="round",s.stroke(),s.restore()},sr=n=>{let e=parseInt(n.slice(1,3),16),t=parseInt(n.slice(3,5),16),i=parseInt(n.slice(5,7),16);return(e+t+i)/765>.84&&e-i>15},Ws=new Set,or=n=>{let e=Z(n,[.86,.8,.79]);return Ws.add(e),e},tc=(n,e=!1)=>Ws.has(n)||sr(n)?Z(n,e?[.86,.8,.8]:[.8,.68,.66]):Z(n,e?[.8,.8,.9]:[.66,.68,.84]),Hs=n=>[1,3,5].reduce((e,t)=>e+parseInt(n.slice(t,t+2),16),0),ct=n=>Z(n,Hs(n)>500&&parseInt(n.slice(1,3),16)-parseInt(n.slice(5,7),16)>40&&parseInt(n.slice(5,7),16)>100?[.83,.66,.63]:Hs(n)>600?[.73,.74,.86]:[.66,.57,.64]),Ye=n=>Z(Fe(n,"#2a1424",.45),[.52,.46,.52]),nc=n=>{let e=0,t=0;return n.forEach((i,r)=>{let s=n[(r+1)%n.length];e+=i[0]*s[1]-s[0]*i[1],t+=Math.hypot(s[0]-i[0],s[1]-i[1])}),Math.abs(e)/(t||1)},ic=(n,e,t,i,r)=>{let s=n.g,o=r.rim??4.5,c=Math.min(20,nc(e)*.34),a=Math.cos(i)*c,l=Math.sin(i)*c;s.save(),s.lineJoin="round",n.path(e,!0),r.shadow!==!1&&(s.save(),s.shadowColor="rgba(14,10,30,0.34)",s.shadowBlur=10,s.shadowOffsetX=2,s.shadowOffsetY=6,s.fillStyle=t,s.fill(),s.restore()),o>0&&(s.strokeStyle=Ye(t),s.lineWidth=Math.min(5.2,1.8+o*.75),s.stroke()),s.fillStyle=ct(t),s.fill(),s.clip(),n.path(e.map(([h,m])=>[h+a,m+l]),!0),s.fillStyle=t,s.fill(),r.tex!==!1&&(n.path(e,!0),s.fillStyle=Qt(s),s.fill()),s.restore()},I=(n,e,t,i,r={})=>{let s=n.g,o=rr;if(o==="anime")return ic(n,e,t,i,r);let c=o==="papelao"?Fe(t,"#b98e5a",.3):t;if(r.shadow!==!1&&(s.save(),s.shadowColor=o==="feltro"?"rgba(14,10,30,0.25)":"rgba(14,10,30,0.34)",s.shadowBlur=o==="feltro"?14:10,s.shadowOffsetX=2,s.shadowOffsetY=6,n.path(e,!0),s.fillStyle=c,s.fill(),s.restore()),o==="giz"?(n.path(e,!0),s.fillStyle=c,s.fill()):n.gradFill(e,c,tc(c,o==="cartolina"),i,o==="cartolina"?.6:r.flat??.35),r.tex!==!1){let l=o==="feltro"?Ka(s):o==="papelao"?ja(s):o==="colagem"?$a(s):o==="giz"?Qa(s):o==="cartolina"?null:Qt(s);l&&n.clip(e,()=>{s.fillStyle=l,s.fillRect(-1e3,-1e3,3e3,3e3)})}let a=r.rim??4.5;a<=0||(o==="feltro"?(s.save(),s.setLineDash([5,5]),n.path(e,!0),s.strokeStyle=Z(c,[.6,.6,.7]),s.lineWidth=Math.max(1.5,a*.45),s.stroke(),s.restore()):o==="cartolina"?(s.save(),n.path(e,!0),s.strokeStyle=Fe(c,"#ffffff",.55),s.lineWidth=a*.7,s.lineJoin="round",s.stroke(),s.restore()):o==="giz"?(s.save(),n.path(e,!0),s.strokeStyle=Z(c,[.55,.55,.62]),s.lineWidth=a*.8,s.setLineDash([9,3,2,3]),s.stroke(),s.restore()):qn(n,e,c,i,a))},v=(n,e,t,i)=>n.stroke(e,t,i),bi=(n,e,t,i,r=.45)=>{let s=e.length;if(!(s<2))for(let o=0;o<s-1;o++){let c=(o+.5)/(s-1),a=r+(1-r)*Math.sin(c*Math.PI);n.stroke([e[o],e[o+1]],t*a,i)}};var _t={browIn:[0,0],browOut:[0,0],browCurve:.2,browX:0,lidUp:[1,1],lidLow:[0,0],lidTilt:0,pupil:1,look:[0,0],eye:["normal","normal"],mouthW:1,mouthOpen:0,mouthCorner:[0,0],mouthShape:"line",mouthX:0,teeth:0,tongue:0,upperLip:0,cheek:0,blush:0,noseWrinkle:0,headTilt:0,headPitch:0,fx:{},shake:0},Yn=(n,e)=>n===void 0?e:typeof n=="number"?[n,n]:n,ge=n=>({..._t,...n,browIn:Yn(n.browIn,_t.browIn),browOut:Yn(n.browOut,_t.browOut),lidUp:Yn(n.lidUp,_t.lidUp),lidLow:Yn(n.lidLow,_t.lidLow),mouthCorner:Yn(n.mouthCorner,_t.mouthCorner),eye:n.eye===void 0?_t.eye:typeof n.eye=="string"?[n.eye,n.eye]:n.eye,look:n.look??_t.look,fx:n.fx??{}}),lr={neutro:ge({}),alegria:ge({browIn:.2,browOut:.2,browCurve:.5,lidUp:.8,lidLow:.6,pupil:1.1,mouthW:1.3,mouthOpen:.3,mouthCorner:.9,mouthShape:"D",teeth:1,cheek:.7,blush:.3}),tristeza:ge({browIn:.7,browOut:-.3,lidUp:.7,lidLow:.1,lidTilt:.6,pupil:1.1,look:[0,.4],mouthW:.8,mouthCorner:-.7,mouthShape:"frown",headPitch:-8}),surpresa:ge({browIn:.9,browOut:.9,browCurve:.8,lidUp:1.3,pupil:.8,mouthW:.6,mouthOpen:.9,mouthShape:"O",headPitch:5}),medo:ge({browIn:.8,browOut:.3,browX:-.3,lidUp:1.35,lidLow:.2,lidTilt:.3,pupil:.5,mouthW:1.4,mouthOpen:.6,mouthCorner:-.4,mouthShape:"rect",teeth:1,fx:{sweat:1}}),raiva:ge({browIn:-1,browOut:.3,browCurve:-.4,browX:-.4,lidUp:.75,lidLow:.4,lidTilt:-.8,pupil:.8,mouthW:.9,mouthCorner:-.4,mouthShape:"rect",teeth:1,mouthOpen:.1,headPitch:-6,fx:{vein:1}}),nojo:ge({browIn:-.5,browOut:-.2,lidUp:.6,lidLow:.6,mouthW:.8,mouthOpen:.1,mouthCorner:[.2,-.5],mouthShape:"wavy",upperLip:.7,noseWrinkle:1,headPitch:-4,fx:{pale:.4}}),desprezo:ge({browIn:[0,-.2],browOut:[0,-.2],lidUp:.7,look:[.6,-.2],mouthCorner:[-.1,.5],mouthShape:"smirk",mouthX:.2,headPitch:8}),feliz:ge({browIn:.2,browOut:.2,browCurve:.5,lidUp:.8,lidLow:.6,mouthShape:"smile",mouthCorner:.9,mouthOpen:.2,teeth:1,cheek:.7,blush:.3}),rindo:ge({browIn:.5,browOut:.3,browCurve:.6,eye:"feliz",lidUp:0,lidLow:1,mouthShape:"D",mouthOpen:1.2,mouthW:1.4,mouthCorner:1,teeth:1,tongue:.5,cheek:1,blush:.4,headPitch:12,fx:{tears:.6}}),timido:ge({browIn:.4,browOut:0,lidUp:.7,look:[.6,.6],mouthShape:"smile",mouthCorner:.5,mouthW:.8,blush:.7,headTilt:8,fx:{blushLines:1}}),sorrisoTriste:ge({browIn:.7,browOut:-.2,lidUp:.7,lidTilt:.4,mouthShape:"smile",mouthCorner:[.4,.2],mouthW:.85,headTilt:6}),sorrisoForcado:ge({lidUp:1,lidLow:0,mouthShape:"rect",mouthW:1.4,mouthCorner:.6,mouthOpen:.25,teeth:1,shake:1,fx:{sweat:1}}),sorrisoNervoso:ge({browIn:.6,browOut:-.1,lidUp:1.1,pupil:.8,look:[.5,0],mouthShape:"wavy",mouthW:1.3,mouthCorner:.4,fx:{sweat:2}}),convencido:ge({browIn:[-.1,.1],browOut:[.2,.4],lidUp:.55,lidLow:.3,look:[.5,0],mouthShape:"smirk",mouthCorner:[.1,.7],headPitch:8}),sarcastico:ge({browIn:[.7,-.2],browOut:[.7,-.2],lidUp:.6,look:[.4,-.8],mouthShape:"smirk",mouthCorner:[.4,-.1],headTilt:-5}),desconfiado:ge({browIn:[-.5,-.3],browOut:[-.1,.1],lidUp:.5,lidLow:.4,look:[.8,0],mouthShape:"line",mouthW:.7,mouthCorner:-.2,mouthX:-.3}),cetico:ge({browIn:[0,.9],browOut:[0,.9],lidUp:[.7,1],mouthShape:"line",mouthX:.4,mouthCorner:[-.2,.1],headTilt:5}),culpado:ge({browIn:.6,browOut:-.3,lidUp:.7,look:[-.7,.6],mouthShape:"wavy",mouthW:.6,mouthCorner:-.2,headPitch:-10,fx:{sweat:1}}),envergonhado:ge({browIn:.6,lidUp:.6,look:[.3,.8],mouthShape:"wavy",mouthW:.6,blush:1,fx:{blushLines:1,sweat:1}}),vergonhaProfunda:ge({browIn:.8,browOut:-.4,eye:"aperto",mouthShape:"frown",mouthCorner:-.6,headPitch:-15,blush:.6,fx:{gloom:1}}),determinado:ge({browIn:-.6,browOut:.2,browX:-.2,lidUp:.85,lidLow:.3,lidTilt:-.4,mouthShape:"line",mouthW:.9,mouthCorner:-.1,fx:{sparkle:1}}),orgulhoso:ge({browIn:.1,browOut:.3,lidUp:.7,mouthShape:"smile",mouthCorner:.6,headPitch:12}),entediado:ge({browIn:0,browOut:-.2,browCurve:0,lidUp:.45,look:[.3,.2],mouthShape:"line",mouthW:.8,mouthX:.3}),sono:ge({browIn:.3,browOut:-.3,lidUp:.3,lidTilt:.5,mouthShape:"line",mouthW:.7,mouthOpen:.05,headTilt:10,fx:{zzz:1}}),confuso:ge({browIn:[.8,-.4],browOut:[.8,-.4],look:[.6,-.7],mouthShape:"wavy",mouthW:.7,mouthX:.3,headTilt:15,fx:{question:1}}),pensando:ge({browIn:[.3,.6],browOut:[.1,.5],look:[.6,-.7],mouthShape:"line",mouthW:.6,mouthX:.4,mouthCorner:[0,.2],fx:{dots:1}}),ideia:ge({browIn:.9,browOut:.9,browCurve:.8,lidUp:1.3,pupil:1.2,mouthShape:"D",mouthOpen:.6,mouthCorner:.6,teeth:1,fx:{bulb:1,sparkle:1}}),planoMaligno:ge({browIn:-1,browOut:.5,browCurve:-.5,lidUp:.55,lidLow:.4,lidTilt:-.6,mouthShape:"D",mouthW:1.6,mouthCorner:1,mouthOpen:.4,teeth:1,headPitch:-8,fx:{shadow:1}}),paquerador:ge({browIn:[0,.5],browOut:[0,.5],eye:["normal","feliz"],lidUp:[.6,0],lidLow:[.2,.6],mouthShape:"smirk",mouthCorner:[.3,.6],blush:.4,headTilt:10,fx:{sparkle:1}}),alivio:ge({browIn:.5,browOut:-.1,lidUp:.3,mouthShape:"smile",mouthCorner:.4,mouthW:.8,headPitch:4}),admiracao:ge({browIn:.7,browOut:.7,browCurve:.8,eye:"estrela",lidUp:1.2,pupil:1.4,look:[0,-.5],mouthShape:"O",mouthOpen:.6,mouthW:.6,headPitch:8,fx:{sparkle:1,stars:.6}}),panico:ge({browIn:1,browOut:.2,browX:-.3,lidUp:1.4,pupil:.35,mouthShape:"triangle",mouthOpen:1.2,mouthW:1.5,mouthCorner:-.3,tongue:.5,shake:2,fx:{sweat:3,gloom:.6,pale:.5}}),chorando:ge({browIn:1,browOut:-.5,eye:"aperto",lidUp:.3,mouthShape:"wavy",mouthOpen:.8,mouthW:1.3,mouthCorner:-.8,tongue:.4,shake:.6,fx:{stream:1}}),quaseChorando:ge({browIn:.8,browOut:-.3,lidUp:.9,lidTilt:.5,pupil:1.3,mouthShape:"wavy",mouthW:.8,mouthCorner:-.5,shake:.4,fx:{tears:.5,sparkle:.5}}),paisagem:ge({browCurve:0,lidUp:.8,mouthShape:"line",mouthW:.7}),deadpan:ge({browCurve:-.1,eye:"linha",lidUp:.6,mouthShape:"line",mouthW:.6}),irritado:ge({browIn:-.6,browOut:.1,browX:-.2,lidUp:.7,lidTilt:-.4,mouthShape:"line",mouthW:.8,mouthCorner:-.3,fx:{vein:.7}}),furioso:ge({browIn:-1,browOut:.4,browCurve:-.5,browX:-.5,lidUp:.7,lidLow:.5,lidTilt:-.9,pupil:.5,mouthShape:"rect",mouthW:1.4,mouthOpen:.3,mouthCorner:-.5,teeth:1,shake:1,fx:{vein:1,steam:1,red:.5}}),preocupado:ge({browIn:.7,browOut:-.1,browX:-.2,lidUp:1,look:[-.3,.2],mouthShape:"wavy",mouthW:.7,mouthCorner:-.3,fx:{sweat:1}}),esperancoso:ge({browIn:.6,browOut:.3,lidUp:1.1,pupil:1.3,look:[0,-.4],mouthShape:"smile",mouthCorner:.3,mouthW:.8,headPitch:5,fx:{sparkle:1}}),surpresaFeliz:ge({browIn:.9,browOut:.9,browCurve:.8,lidUp:1.3,pupil:1.2,mouthShape:"D",mouthOpen:1,mouthCorner:.8,teeth:1,tongue:.4,fx:{stars:.6}}),surpresaAssustada:ge({browIn:.9,browOut:.4,lidUp:1.4,pupil:.4,mouthShape:"O",mouthOpen:.8,mouthCorner:-.4,headPitch:-4,fx:{sweat:1,exclaim:1}}),empolgado:ge({browIn:.6,browOut:.6,browCurve:.7,lidUp:1.2,pupil:1.3,mouthShape:"D",mouthOpen:1,mouthW:1.4,mouthCorner:1,teeth:1,tongue:.5,cheek:.6,fx:{sparkle:1}}),sorrateiro:ge({browIn:-.4,browOut:.3,lidUp:.5,look:[.8,0],mouthShape:"smirk",mouthCorner:[.1,.5]}),tonto:ge({browIn:[.5,-.3],browOut:[.5,-.3],eye:"espiral",mouthShape:"lingua",mouthOpen:.3,mouthX:.2,tongue:1,headTilt:-12,fx:{stars:1}}),apaixonado:ge({browIn:.5,browOut:.2,eye:"coracao",mouthShape:"cat",mouthCorner:.6,blush:1,headTilt:8,fx:{hearts:1}}),menteExplodida:ge({browIn:1,browOut:1,browCurve:1,lidUp:1.4,pupil:.3,mouthShape:"O",mouthOpen:1.4,mouthW:.9,fx:{impact:1,stars:.5}}),choque:ge({browIn:1,browOut:1,browCurve:.9,eye:"branco",lidUp:1.35,mouthShape:"O",mouthOpen:1.3,mouthW:.8,fx:{gloom:1,pale:.6}}),bocejo:ge({browIn:.3,browOut:-.2,eye:"aperto",lidUp:0,mouthShape:"O",mouthOpen:1.5,mouthW:.9,tongue:.6,headPitch:10,fx:{tears:.5}}),piscadela:ge({browIn:[.3,-.3],browOut:[.3,-.3],eye:["normal","feliz"],lidLow:[0,.6],mouthShape:"smile",mouthCorner:[.4,.8],teeth:0,fx:{sparkle:1}}),emburrado:ge({browIn:-.6,browOut:0,lidUp:.8,look:[.8,.2],mouthShape:"bico",mouthW:.7,cheek:.8,headTilt:-6}),esforco:ge({browIn:-.8,browOut:.3,eye:"aperto",mouthShape:"rect",mouthW:1.2,mouthOpen:.25,mouthCorner:-.2,teeth:1,shake:1,fx:{sweat:2,red:.3}}),sorrisao:ge({browIn:.3,browOut:.3,browCurve:.5,lidUp:.9,lidLow:.4,mouthShape:"D",mouthOpen:.6,mouthW:1.3,mouthCorner:.9,teeth:1,tongue:.4,cheek:.6}),assobiando:ge({browIn:.4,browOut:.4,lidUp:.8,look:[.6,-.6],mouthShape:"bico",mouthW:.5,mouthX:.3,fx:{music:1}}),falando:ge({browIn:.15,browOut:.1,mouthShape:"D",mouthOpen:.45,mouthCorner:.2,teeth:1,tongue:.3}),gritando:ge({browIn:-.7,browOut:.4,lidUp:1.1,lidTilt:-.4,mouthShape:"D",mouthOpen:1.4,mouthW:1.4,mouthCorner:-.2,teeth:1,tongue:.6,headPitch:6,shake:1,fx:{exclaim:1}}),curioso:ge({browIn:[.2,.6],browOut:[.1,.5],lidUp:1.1,pupil:1.2,look:[.5,0],mouthShape:"O",mouthOpen:.25,mouthW:.5,headTilt:10}),serio:ge({browIn:-.25,browOut:0,browCurve:0,lidUp:.9,mouthShape:"line",mouthW:.85,mouthCorner:-.15}),melancia:ge({browIn:.4,browOut:.3,eye:"feliz",lidUp:0,mouthShape:"D",mouthOpen:.8,mouthW:1.6,mouthCorner:1,teeth:1,cheek:.9,blush:.5})},ef=Object.keys(lr),ur={neutral:"neutro",smile:"feliz",grin:"sorrisao",laugh:"rindo",surprise:"surpresa",shock:"choque",angry:"raiva",sad:"tristeza",worried:"preocupado",nervous:"sorrisoNervoso",smug:"convencido",effort:"esforco"},Pn=(n,e,t)=>[L(n[0],e[0],t),L(n[1],e[1],t)],Zn=(n,e,t)=>{t=J(t,0,1.6);let i={};for(let o of new Set([...Object.keys(n.fx),...Object.keys(e.fx)])){let c=L(n.fx[o]??0,e.fx[o]??0,J(t,0,1));c>.01&&(i[o]=c)}let r=t>=.5,s=n.mouthShape===e.mouthShape?L(n.mouthOpen,e.mouthOpen,t):t<.5?L(n.mouthOpen,0,t*2):L(0,e.mouthOpen,(t-.5)*2);return{browIn:Pn(n.browIn,e.browIn,t),browOut:Pn(n.browOut,e.browOut,t),browCurve:L(n.browCurve,e.browCurve,t),browX:L(n.browX,e.browX,t),lidUp:Pn(n.lidUp,e.lidUp,t),lidLow:Pn(n.lidLow,e.lidLow,t),lidTilt:L(n.lidTilt,e.lidTilt,t),pupil:L(n.pupil,e.pupil,t),look:Pn(n.look,e.look,t),eye:[t>=.5?e.eye[0]:n.eye[0],t>=.5?e.eye[1]:n.eye[1]],mouthW:L(n.mouthW,e.mouthW,t),mouthOpen:Math.max(0,s),mouthCorner:Pn(n.mouthCorner,e.mouthCorner,t),mouthShape:r?e.mouthShape:n.mouthShape,mouthX:L(n.mouthX,e.mouthX,t),teeth:L(n.teeth,e.teeth,t),tongue:L(n.tongue,e.tongue,t),upperLip:L(n.upperLip,e.upperLip,t),cheek:L(n.cheek,e.cheek,t),blush:L(n.blush,e.blush,t),noseWrinkle:L(n.noseWrinkle,e.noseWrinkle,t),headTilt:L(n.headTilt,e.headTilt,t),headPitch:L(n.headPitch,e.headPitch,t),fx:i,shake:L(n.shake,e.shake,t)}},rc=(n,e=1,t=0,i=.07)=>{let r=typeof n=="string"?lr[n]??_t:n,s=Zn(_t,r,e);s.eye=r.eye,s.mouthShape=e>.25?r.mouthShape:"line";let o=t*.5+i,c=(a,l)=>[l[0]+(a[0]-l[0])*(1-o),l[1]+(a[1]-l[1])*(1+o)];return s.browIn=c(s.browIn,_t.browIn),s.browOut=c(s.browOut,_t.browOut),s.mouthCorner=c(s.mouthCorner,_t.mouthCorner),s},Ht=(n,e=1)=>{if(typeof n=="string"){let t=n in lr?n:ur[n]??"neutro";return rc(t,e)}return{..._t,...n}};var Ge="#1b1420",xi="#3a1620",_i="#e9808a",Xs=(n,e,t)=>{let i=[];for(let r=0;r<=40;r++){let s=r/40*Math.PI*2;i.push([n+t*.95*Math.pow(Math.sin(s),3),e-t*(.8*Math.cos(s)-.3*Math.cos(2*s)-.12*Math.cos(3*s)-.05*Math.cos(4*s))-t*.1])}return i},cr=(n,e,t,i=5,r=.45,s=-90)=>{let o=[];for(let c=0;c<i*2;c++){let a=ne(s+c*180/i),l=c%2?t*r:t;o.push([n+Math.cos(a)*l,e+Math.sin(a)*l])}return o},ar=(n,e,t)=>[[n,e-16*t],...C([n+9*t,e+2*t],[n,e+12*t],[n-9*t,e+2*t],8)],Be=(n,e,t)=>{e<=.01||(n.g.save(),n.g.globalAlpha*=J(e,0,1),t(),n.g.restore())},vi=(n,e,t,i,r,s,o=0)=>{let c=n.g,[a,l]=n.P(t,i);c.save(),c.translate(a,l),c.rotate(o),c.font=`900 ${r}px Arial`,c.textAlign="center",c.textBaseline="middle",c.lineWidth=r*.18,c.strokeStyle="#fdf8ee",c.strokeText(e,0,0),c.fillStyle=s,c.fillText(e,0,0),c.restore()},qs=(n,e,t,i,r,s,o,c,a,l=0,h=0)=>{let m=Math.abs(c),d=t.shake?t.shake*1.6*Math.sin(l*71):0,u=t.shake?t.shake*1.2*Math.cos(l*53):0,p=J(t.headPitch,-20,20),f=r+u-p*.55,b=o+d,g=t.look,x=V(i,r,s,s,0,48);t.fx.red&&Be(n,t.fx.red*.4,()=>n.clip(x,()=>n.poly(V(i,r+20,s*1.1,s*.9),"#ff3b3b",0))),t.fx.pale&&Be(n,t.fx.pale*.35,()=>n.clip(x,()=>n.poly(V(i,r-s*.7,s*1.2,s*.8),"#7fb8c9",0))),t.fx.shadow&&Be(n,t.fx.shadow*.55,()=>n.clip(x,()=>{let R=n.g,[,z]=n.P(i,r-s),[,q]=n.P(i,r-6),ce=R.createLinearGradient(0,z,0,q);ce.addColorStop(0,"#1a0f2e"),ce.addColorStop(1,"rgba(26,15,46,0)"),n.path(x,!0),R.fillStyle=ce,R.fill()})),t.fx.gloom&&Be(n,t.fx.gloom,()=>n.clip(x,()=>{for(let R=0;R<7;R++){let z=i-s*.6+R*s*.2;v(n,[[z,r-s],[z,r-s*.35-R%2*10]],4,"rgba(60,50,120,0.55)")}}));let y=e.blushCol??"#ff6f7d";for(let R of[-1,1]){if(c*R<-.6)continue;let z=b+R*36*(1-.4*m);t.blush>.01&&Be(n,t.blush*.5,()=>n.poly(V(z,f+22,14,8.5),y,0)),t.fx.blushLines&&Be(n,t.fx.blushLines,()=>{for(let q=-1;q<=1;q++)v(n,[[z+q*8-4,f+27],[z+q*8+3,f+17]],2.6,Z(y,[.75,.5,.5]))}),t.cheek>.05&&Be(n,t.cheek*.8,()=>v(n,C([z-12,f+20],[z-R*2,f+14-t.cheek*3],[z+10,f+19],6),2.6,Z(e.skin,[.72,.6,.58])))}t.noseWrinkle>.05&&Be(n,t.noseWrinkle,()=>{for(let R of[-1,1])v(n,C([b+R*4,f-2],[b+R*9,f+2],[b+R*6,f+7],4),2.4,Z(e.skin,[.62,.48,.44]))});for(let R of[-1,1]){let z=R<0?0:1,q=c*R<-.3;if(q&&m>.7)continue;let ce=q?1-.45*m:1,K=b+R*27*(1-.35*m),G=f-4,H=e.cilios?15.5:14,le=e.cilios?h:0,U=le>.75?0:J(t.lidUp[z]*(1-(e.cilios?0:h)),0,1.5),w=J(t.lidLow[z],0,1),A=Math.max(1,U),S=H*ce*(1+(A-1)*.4),M=H*A*(1-.85*le),k=t.eye[z];k==="normal"&&U<.12&&(k=w>.4?"feliz":"fechado");let Q=4.5,se=()=>{if(e.cilios)for(let[he,$]of[[-30,8],[-56,7]]){let de=Math.cos(ne(he)),we=Math.sin(ne(he));v(n,[[K+R*(S-1)*de,G+(H-1)*we],[K+R*(S+$*ce)*de,G+(H+$)*we-2]],3.4,Ge)}};if((k==="feliz"||k==="fechado"||k==="linha")&&e.cilios&&v(n,[[K+R*S*.9,G+1],[K+R*(S+6),G-4]],3.4,Ge),k==="feliz"){v(n,C([K-S,G+4],[K,G-9],[K+S,G+4],6),Q,Ge);continue}if(k==="fechado"){v(n,C([K-S,G-1],[K,G+6],[K+S,G-1],6),Q,Ge);continue}if(k==="linha"){v(n,[[K-S,G],[K+S,G]],Q,Ge);continue}if(k==="aperto"){v(n,[[K-R*S,G-8],[K+R*S*.6,G],[K-R*S,G+8]],Q,Ge);continue}if(k==="xis"){v(n,[[K-10*ce,G-10],[K+10*ce,G+10]],Q,Ge),v(n,[[K+10*ce,G-10],[K-10*ce,G+10]],Q,Ge);continue}if(k==="espiral"){let he=[];for(let $=0;$<=40;$++){let de=$*.45+l*8*R,we=1.5+$*.33;he.push([K+Math.cos(de)*we*ce,G+Math.sin(de)*we])}n.poly(V(K,G,S,H),"#ffffff",0),v(n,he,2.8,Ge),v(n,V(K,G,S,H,0,28),3.2,Ge);continue}if(k==="coracao"){let he=1+.1*Math.sin(l*12);I(n,Xs(K,G,15*he*ce),"#e63950",a,{shadow:!1,rim:2.5});continue}if(k==="estrela"){n.poly(V(K,G,S,M),"#ffffff",0),n.poly(cr(K,G,11*ce,5,.45),"#ffcf3a",0),v(n,V(K,G,S,M,0,28),3.2,Ge);continue}let Me=V(K,G,S,M);n.poly(Me,"#ffffff",0);let ie=5.5*J(t.pupil,.3,1.6),_e=K+J(g[0]*6+c*5,-S+ie+2,S-ie-2),Ee=G+J(g[1]*6,-M+ie+1,M-ie-1);n.clip(Me,()=>{k!=="branco"&&(e.iris&&(e.irisGlow?(n.g.save(),n.g.shadowColor=e.iris,n.g.shadowBlur=14,n.dot(_e,Ee,ie*2,e.iris),n.g.restore()):n.dot(_e,Ee,ie*2,e.iris)),n.dot(_e,Ee,ie,Ge),(t.pupil>1.15||t.fx.sparkle)&&(n.dot(_e-ie*.35,Ee-ie*.4,Math.max(1.6,ie*.38),"#ffffff"),n.dot(_e+ie*.4,Ee+ie*.35,Math.max(1,ie*.18),"#ffffff")));let he=U>=1?0:1-U,$=G-M+2*M*he,de=-R,we=t.lidTilt*7;if(he>.01||Math.abs(we)>.5){let be=$-we,Te=$+we,et=K+de*(S+2),Oe=K-de*(S+2);n.poly([[et,G-M-3],[Oe,G-M-3],[Oe,Te],[et,be]],e.skin,0),v(n,[[et,be],[Oe,Te]],3.5,Ge)}if(w>.02){let be=G+M-2*M*w*.55,Te=C([K-S-3,be+5],[K,be-3-3*w],[K+S+3,be+5],8);n.poly([...Te,[K+S+3,G+M+3],[K-S-3,G+M+3]],e.skin,0),v(n,Te,2.8,Ge)}}),n.g.save(),n.path(Me,!0),n.g.strokeStyle=Ge,n.g.lineWidth=3.2,n.g.stroke(),n.g.restore(),e.cilios&&(v(n,V(K,G,S,M,0,16,195,345),5,Ge),se())}let B=e.sobrancelha??"grossa",P=e.browCol??(B==="grisalha"?"#c9cfd6":Z(e.hair,[.8,.8,.8])),N=B==="fina"?5:B==="grisalha"?10:9,O=[];for(let R of[-1,1]){let z=R<0?0:1;if(c*R<-.3&&m>.7)continue;let q=c*R<-.3?1-.45*m:1,ce=b+R*27*(1-.35*m),K=f-(e.cilios?29:30)-Math.max(0,Math.max(t.lidUp[z],1)-1)*8,G=[ce-R*(4+t.browX*9)*q,K-t.browIn[z]*10],H=[ce+R*16*q,K-t.browOut[z]*8],le=[(G[0]+H[0])/2,(G[1]+H[1])/2-t.browCurve*5-(e.cilios?4:0)];bi(n,C(G,le,H,6),N,P,.7),O.push(G)}B==="unida"&&O.length===2&&v(n,C(O[0],[(O[0][0]+O[1][0])/2,(O[0][1]+O[1][1])/2+3],O[1],4),N*.6,P),sc(n,e,t,b+c*6+t.mouthX*10,f+40+p*.15,22*(1-.35*m)),oc(n,t,i+d,r+u,s,b,f,c,a,l)},sc=(n,e,t,i,r,s)=>{let o=s*J(t.mouthW,.3,1.8),c=J(t.mouthOpen,0,1.6),a=t.mouthCorner[0]+t.upperLip*.4,l=t.mouthCorner[1],h=[i-o,r-a*8],m=[i+o,r-l*8],d=(a+l)/2,u=f=>v(n,f,4.5,Ge),p=(f,b)=>{let g=[...f,...b];n.poly(g,xi,0),n.clip(g,()=>{t.teeth>.3&&n.poly([[i-o*1.3,r-30],[i+o*1.3,r-30],[i+o*1.3,Math.min(...f.map(y=>y[1]))+7],[i-o*1.3,Math.min(...f.map(y=>y[1]))+7]],"#ffffff",0);let x=Math.max(...b.map(y=>y[1]));t.tongue>.05&&n.poly(V(i+2,x-2,o*.55,6+8*t.tongue),_i,0)}),n.g.save(),n.path(g,!0),n.g.strokeStyle=Ge,n.g.lineWidth=3.2,n.g.lineJoin="round",n.g.stroke(),n.g.restore()};if(e.cilios&&e.lip&&c<=.15&&(t.mouthShape==="line"||t.mouthShape==="smile")){let f=o*.62,b=t.mouthShape==="smile"?5:1,g=r+d*1.5;n.poly([...C([i-f,g-1],[i-f*.35,g-5+b*.3],[i,g-2+b*.4],5),...C([i,g-2+b*.4],[i+f*.35,g-5+b*.3],[i+f,g-1],5),...C([i+f,g-1],[i,g+10+b],[i-f,g-1],8)],e.lip,0)}switch(t.mouthShape){case"line":c>.12?p(C(h,[i,r-1-d*3],m,8),C(m,[i,r+6+16*c],h,8)):u(C(h,[i,r+d*2],m,6));break;case"smile":c>.15?p(C(h,[i,r+1],m,8),C(m,[i,r+8+6*Math.max(0,d)+18*c],h,10)):u(C(h,[i,r+5+5*Math.max(0,d)],m,8));break;case"D":p(C(h,[i,r-2],m,8),C(m,[i,r+8+20*c+4*Math.max(0,d)],h,10));break;case"frown":c>.15?p(C(h,[i,r-6-4*c],m,8),C(m,[i,r+4+8*c],h,8)):u(C([h[0]*.95+i*.05,h[1]+4],[i,r-4-3*Math.abs(d)],[m[0]*.95+i*.05,m[1]+4],8));break;case"O":{let f=V(i,r+3+4*c,Math.max(5,o*.42),5+13*c,0,36);n.poly(f,xi,0),t.tongue>.05&&n.clip(f,()=>n.poly(V(i+1,r+3+17*c,o*.4,4+6*t.tongue),_i,0)),v(n,f,3,Ge);break}case"rect":{let f=6+18*c,b=r-f/2-d*3,g=[[h[0],b-(a-d)*4],[m[0],b-(l-d)*4],[m[0]-3,b+f],[h[0]+3,b+f]];if(c>.45)n.poly(g,xi,0),n.clip(g,()=>{n.poly([[i-o*1.2,b-20],[i+o*1.2,b-20],[i+o*1.2,b+7],[i-o*1.2,b+7]],"#ffffff",0),n.poly([[i-o*1.2,b+f-6],[i+o*1.2,b+f-6],[i+o*1.2,b+f+9],[i-o*1.2,b+f+9]],"#ffffff",0)});else{n.poly(g,"#ffffff",0),v(n,[[h[0]+2,b+f/2],[m[0]-2,b+f/2]],2.2,"#8a8a96");for(let x=1;x<4;x++){let y=L(h[0],m[0],x/4);v(n,[[y,b+1],[y,b+f-1]],1.6,"#a9a9b4")}}n.g.save(),n.path(g,!0),n.g.strokeStyle=Ge,n.g.lineWidth=3.4,n.g.lineJoin="round",n.g.stroke(),n.g.restore();break}case"wavy":{if(c>.25){let b=[],g=[];for(let x=0;x<=8;x++)b.push([L(h[0],m[0],x/8),L(h[1],m[1],x/8)-4+(x%2?-3:3)]);for(let x=8;x>=0;x--)g.push([L(h[0],m[0],x/8)*.92+i*.08,r+6+18*c+(x%2?-3:3)-Math.sin(x/8*Math.PI)*3]);p(b,g)}else{let f=[];for(let b=0;b<=8;b++)f.push([L(h[0],m[0],b/8),L(h[1],m[1],b/8)+(b%2?-3:3)]);v(n,f,4,Ge)}t.upperLip>.2&&v(n,[[i-o*.5,r-4],[i-o*.3,r-4-8*t.upperLip]],3,Ge);break}case"smirk":{let f=l>=a?1:-1,b=f>0?m:h;u(C(h,[i+f*o*.25,r+3],m,8)),v(n,[b,[b[0]+f*5,b[1]-5]],3.4,Ge);break}case"triangle":{let f=14+14*c;p([[i,r-8],[i+o*.9,r+f]],[[i-o*.9,r+f]]);break}case"cat":{let f=o*.5;u([...C([i-o,r-4-d*2],[i-f,r+6],[i,r-1],6),...C([i,r-1],[i+f,r+6],[i+o,r-4-d*2],6).slice(1)]);break}case"bico":{let f=e.lip??Z(e.skin,[.82,.62,.6]);n.poly(V(i,r+2,9*J(t.mouthW,.5,1.5),8,0,24),f,0),v(n,V(i,r+2,9*J(t.mouthW,.5,1.5),8,0,24),3,Ge),n.dot(i,r+2,2.6,xi);break}case"lingua":{u(C(h,[i,r+3],m,6));let f=i+o*.45;I(n,[[f-9,r+1],[f+9,r+1],...C([f+9,r+10],[f+2,r+22+6*t.tongue],[f-9,r+10],6)],_i,-2.2,{shadow:!1,rim:2.2}),v(n,[[f,r+4],[f,r+13]],1.8,Z(_i,[.7,.55,.6]));break}case"dentes":{let f=[[i-o*.75,r-5],[i+o*.75,r-5],[i+o*.7,r+4],[i-o*.7,r+4]];n.poly(f,"#ffffff",0),v(n,f.concat([f[0]]),3,Ge),v(n,C([i-o*.85,r+6],[i,r+10],[i+o*.85,r+6],6),3.6,Ge);break}}},oc=(n,e,t,i,r,s,o,c,a,l)=>{let h=e.fx,m=c>0?-1:1;if(h.sweat){let d=Math.round(J(h.sweat,1,3)),u=[[t+m*(r-8),i-28],[t-m*(r-6),i-18],[t+m*(r-2),i+6]];for(let p=0;p<d;p++)Be(n,Math.min(1,h.sweat),()=>I(n,ar(u[p][0],u[p][1]+(l*30+p*13)%20*.3*(d>1?1:0),1-p*.12),"#bfe6ff",a,{shadow:!1,rim:2.5}))}h.gota&&Be(n,h.gota,()=>I(n,ar(t+m*(r+4),i-r*.55,1.9),"#bfe6ff",a,{shadow:!1,rim:3})),h.tears&&Be(n,h.tears,()=>{for(let d of[-1,1])c*d<-.5||I(n,ar(s+d*40,o+16,.55),"#bfe6ff",a,{shadow:!1,rim:2})}),h.stream&&Be(n,h.stream*.85,()=>{for(let d of[-1,1]){if(c*d<-.5)continue;let u=s+d*27,p=7+2*Math.sin(l*20+d);n.poly([[u-p,o+6],[u+p,o+6],[u+p+4*d,i+r+30],[u-p+4*d,i+r+30]],"#8fd3ff",0),v(n,[[u-p*.3,o+10],[u-p*.3+2*d,i+r+26]],2.5,"#e6f7ff")}}),h.vein&&Be(n,h.vein,()=>{let d=t-m*r*.5,u=i-r*.62,p=1+.15*Math.sin(l*14);for(let f=0;f<4;f++){let b=ne(45+f*90),g=d+Math.cos(b)*15*p,x=u+Math.sin(b)*15*p,y=10*p,B=[];for(let P=0;P<=10;P++){let N=b+Math.PI+ne(-48+P*9.6);B.push([g+Math.cos(N)*y,x+Math.sin(N)*y])}v(n,B,4.5,"#d62839")}}),h.stars&&Be(n,h.stars,()=>{for(let d=0;d<4;d++){let u=l*3+d*Math.PI/2;I(n,cr(t+Math.cos(u)*r*.95,i-r*1.08+Math.sin(u)*16,11,5),"#ffd23f",a,{shadow:!1,rim:2})}}),h.hearts&&Be(n,h.hearts,()=>{for(let d=0;d<3;d++){let u=(l*.6+d/3)%1;Be(n,1-u,()=>I(n,Xs(t+(d-1)*40+Math.sin(u*9)*8,i-r-10-u*60,12+4*d%8),"#ef476f",a,{shadow:!1,rim:2}))}}),h.zzz&&Be(n,h.zzz,()=>{for(let d=0;d<3;d++){let u=(l*.5+d/3)%1;Be(n,Math.sin(u*Math.PI),()=>vi(n,"Z",t-m*(r*.7+u*50),i-r-u*70,22+d*6,"#3a6ea5",-.2))}}),h.bulb&&Be(n,h.bulb,()=>{let d=t,u=i-r-62,p=n.g;p.save(),p.shadowColor="#fff27a",p.shadowBlur=30,I(n,V(d,u,24,26),"#ffe55c",a,{shadow:!1,rim:3}),p.restore(),I(n,[[d-11,u+20],[d+11,u+20],[d+9,u+36],[d-9,u+36]],"#9aa3b2",a,{shadow:!1,rim:2});for(let f=0;f<7;f++){let b=ne(-180+f*30);v(n,[[d+Math.cos(b)*34,u+Math.sin(b)*34],[d+Math.cos(b)*48,u+Math.sin(b)*48]],4,"#ffd23f")}}),h.question&&Be(n,h.question,()=>vi(n,"?",t-m*(r+22),i-r*.9+Math.sin(l*4)*4,64,"#3a6ea5",-m*.25)),h.exclaim&&Be(n,h.exclaim,()=>vi(n,"!",t-m*(r+18),i-r*.95,70,"#e9724c",-m*.15)),h.dots&&Be(n,h.dots,()=>{for(let d=0;d<3;d++)n.dot(t-m*(r+14+d*20),i-r*.7-d*10,5+(Math.floor(l*3)%3===d?2:0),"#3b3f52")}),h.sparkle&&Be(n,h.sparkle,()=>{for(let d=0;d<3;d++){let u=(l*.8+d*.37)%1,p=Math.sin(u*Math.PI);p>.05&&n.poly(cr(t+(d-1)*r*.9,i-r*(.95+.2*(d%2)),10*p,4,.3,0),"#fff6b8",0)}}),h.steam&&Be(n,h.steam,()=>{for(let d of[-1,1])for(let u=0;u<3;u++){let p=(l*.9+u/3)%1;Be(n,1-p,()=>n.poly(V(t+d*(r*.75+p*30),i-r*.85-p*60,12+p*14,10+p*10),"#f4f1ea",0))}}),h.music&&Be(n,h.music,()=>{for(let d=0;d<2;d++){let u=(l*.7+d/2)%1;Be(n,Math.sin(u*Math.PI),()=>vi(n,"\u266A",s+30+u*40,o+20-u*60-d*10,34,"#3a6ea5",.2))}}),h.impact&&Be(n,h.impact,()=>{for(let d=0;d<16;d++){let u=d/16*Math.PI*2+.2,p=r*1.25+d%3*8;v(n,[[t+Math.cos(u)*p,i+Math.sin(u)*p],[t+Math.cos(u)*(p+26+d%2*14),i+Math.sin(u)*(p+26+d%2*14)]],4,"#2a2a2a")}})};var Kn="#d4a62a",ac=["blackPower","crespoCurto","afroPuff","cacheado","boxBraids","nago","dreads","rabo","coqueAlto","lisoLongo","chanel","franja","degrade","moicano","raspado","calvicie","animeEspetado","animeChama","animeFranja","animeGoku"],cc=n=>ac.includes(n),yi=n=>parseInt(n.slice(1,3),16)+parseInt(n.slice(3,5),16)+parseInt(n.slice(5,7),16)<150?Fe(n,"#8a7a70",.35):Z(n,[.8,.8,.82]),Jn=(n,e,t,i,r,s,o=0,c=360,a=0)=>{let l=[],h=r*8;for(let m=0;m<=h;m++){let d=ne(o+(c-o)*m/h),u=Math.abs(Math.sin(m/8*Math.PI+a));l.push([n+Math.cos(d)*(t+s*u),e+Math.sin(d)*(i+s*u)])}return l},Ys=(n,e,t,i,r,s=2.6)=>{let o=[];for(let c=0;c<=14;c++){let a=c*.55,l=i*(.25+c/18);o.push([e+Math.cos(a)*l,t+Math.sin(a)*l])}v(n,o,s,r)},en=(n,e,t,i,r,s,o)=>{let c=[];for(let a=0;a<=40;a++){let l=ne(160+220*a/40);c.push([n+s+Math.cos(l)*(t+i),e+Math.sin(l)*(t+i)])}return c.push([n+t*.82+s*.5+o*8,e-r+6],[n+o*14,e-r-4],[n-t*.82+s*.5+o*8,e-r+6]),c},Si=(n,e,t,i,r,s,o,c=0)=>{let a=e.hairStyle,l=-s*8,h=e.hair,m=Z(h,[.82,.82,.9]);if(a==="lisoLongo"||a==="franja"){let d=a==="franja"?i+r*1.5:i+r*2.35,u=r*1.08,p=[...V(t+l,i-6,u,r+8,0,30,180,360),[t+l+u+4+c*10,d-20],...C([t+l+u-6+c*14,d],[t+l+c*14,d+10],[t+l-u+6+c*14,d],8),[t+l-u-4+c*10,d-20]];I(n,p,m,o,{flat:.5});for(let f=-2;f<=2;f++)v(n,[[t+l+f*u*.32,i+r*.6],[t+l+f*u*.36+c*12,d-6]],2.4,Z(m,[.82,.82,.88]))}else if(a==="boxBraids"||a==="dreads"){let d=a==="dreads"?12:11,u=i+r*(a==="dreads"?1.9:2.4),p=Rt(a.length*31);for(let f=0;f<d;f++){let b=f/(d-1),g=ne(180-b*180),x=t+l+Math.cos(g)*r*.92,y=i+Math.sin(g)*r*.3+10,B=x*1.04-t*.04+(b-.5)*30+c*16,P=u-Math.abs(b-.5)*40+p()*20,N=a==="dreads"?13+p()*5:11;I(n,[[x-N,y],[x+N,y],[B+N*.8,P],...C([B+N*.8,P],[B,P+N],[B-N*.8,P],5),[B-N*.8,P]],m,o,{rim:2.5});let O=yi(m);for(let R=1;R<8;R++){let z=y+(P-y)*R/8,q=x+(B-x)*R/8;v(n,a==="dreads"?[[q-N*.7,z],[q+N*.7,z+3]]:[[q-N*.7,z-4],[q,z+3],[q+N*.7,z-4]],2,O)}a==="boxBraids"&&e.hair2&&f%2===0&&n.poly(V(B,P+N*.2,7,6),e.hair2,0)}}else if(a==="rabo"){let d=s>=0?-1:1,u=t+d*r*.55*(.4+Math.abs(s))+l,p=i-r*.55,f=ne(28+c*22)*d,b=[u+Math.sin(f)*r*1.9+d*20,p+Math.cos(f)*r*1.9];I(n,[[u-18,p],[u+18,p],...C([u+26,p+r*.7],[b[0]+10,b[1]-30],b,8),...C(b,[b[0]-16,b[1]-40],[u-22,p+r*.6],8)],m,o),I(n,V(u,p+6,15,9),e.hair2??"#e9724c",o,{shadow:!1,rim:2})}else if(a==="nago")for(let d of[-1,1]){let u=t+l+d*22,p=i+r*.6;I(n,[[u-9,p],[u+9,p],[u+d*8+6,i+r*1.9],[u+d*8-6,i+r*1.9]],m,o,{rim:2});for(let f=1;f<7;f++){let b=p+(i+r*1.9-p)*f/7,g=u+d*8*f/7;v(n,[[g-6,b-3],[g,b+2],[g+6,b-3]],2,yi(m))}}else if(a==="animeEspetado"||a==="animeChama"||a==="animeGoku"){let d=s>=0?1:-1,u=-d,p=a==="animeGoku"?[[t+l-r*.72,i+12],[t+l+u*r*1.38+c*8,i+r*.42],[t+l+u*r*.78+c*6,i+r*.62],[t+l+c*8,i+r*.84],[t+l+d*r*.72,i+r*.52],[t+l+r*.72,i+12]]:[[t+l-r*.72,i+20],[t+l-r*.88+c*6,i+r*.82],[t+l-r*.42+c*8,i+r*.62],[t+l+c*10,i+r*.92],[t+l+r*.42+c*8,i+r*.62],[t+l+r*.88+c*6,i+r*.82],[t+l+r*.72,i+20]];I(n,p,m,o,{rim:2.5})}else if(a==="animeFranja"){let d=i+r*1.15;I(n,[...V(t+l,i-8,r+8,r+8,0,24,175,365),[t+l+r+6+c*6,d],[t+l+r*.38+c*8,d-14],[t+l+c*8,d+8],[t+l-r*.38+c*8,d-14],[t+l-r-6+c*6,d]],m,o,{rim:3})}},Zs=(n,e,t,i,r,s,o)=>{let c=e.hairStyle,a=-s*10,l=e.hair,h=yi(l);if(c==="blackPower"){let m=t+a,d=i-r*.32,u=r*1.5;I(n,Jn(m,d,u,u*.92,18,9),l,o,{flat:.55,rim:4});let p=Rt(11);for(let f=0;f<16;f++){let b=p()*Math.PI*2,g=u*(.35+p()*.55),x=m+Math.cos(b)*g,y=d+Math.sin(b)*g*.9;y>i+r*.2&&Math.abs(x-t)<r*.9||Ys(n,x,y,8+p()*5,h)}}else if(c==="afroPuff")for(let m of[-1,1]){let d=t+a+m*r*.78,u=i-r*.72;I(n,Jn(d,u,r*.52,r*.5,10,6,0,360,m),l,o,{flat:.55,rim:3.5});for(let p=0;p<4;p++)Ys(n,d+Math.cos(p*1.7+m)*r*.25,u+Math.sin(p*1.7+m)*r*.25,7,h)}else if(c==="cacheado"){let m=t+a,d=i+r*.05;I(n,Jn(m,d,r*1.32,r*1.18,12,10),l,o,{flat:.55,rim:4});for(let u=0;u<10;u++){let p=ne(30+u*13),f=u%2?-1:1,b=m+f*Math.cos(p)*r*1.1,g=d+Math.sin(p)*r*.95-10;v(n,C([b,g-10],[b+7*f,g],[b,g+10],6),2.6,h)}}else if(c==="coqueAlto"){let m=t+a*.5,d=i-r-22;I(n,V(m,d,36,30),l,o,{rim:3.5}),v(n,C([m-24,d-6],[m,d-18],[m+24,d-6],6),2.6,h),I(n,[[m-22,d+22],[m+22,d+22],[m+20,d+30],[m-20,d+30]],e.hair2??"#e9724c",o,{shadow:!1,rim:2})}else if(c==="dreads"||c==="boxBraids")I(n,V(t+a,i-8,r*1.08,r*1.02),Z(l,[.9,.9,.95]),o,{flat:.5});else if(c==="chanel"||c==="lisoLongo"||c==="franja"){let m=c==="chanel"?i+r*.85:i+r*.95,d=[...V(t+a,i-4,r*1.12,r+10,0,32,180,360),[t+a+r*1.12,m],[t+a-r*1.12,m]];I(n,d,Z(l,[.88,.88,.94]),o,{flat:.5})}},Js=(n,e,t,i,r,s,o)=>{let c=e.hairStyle;if(!cc(c))return!1;let a=-s*8,l=e.hair,h=yi(l),m=(d,u=l)=>I(n,d,u,o,{flat:.5,rim:4});switch(c){case"blackPower":case"afroPuff":case"coqueAlto":case"rabo":{let d=en(t,i,r,c==="blackPower"?6:3,c==="blackPower"?26:30,a,s);if(m(d),c==="blackPower")for(let u=0;u<9;u++)n.poly(V(t+a*.5+s*8-r*.8+u*r*.2,i-22-u%2*5,11,9),l,0);if(c==="rabo"||c==="coqueAlto")for(let u of[-.4,0,.4])v(n,C([t+a+u*r*1.5,i-26],[t+a+u*r*.9,i-r*.85],[t+a+u*r*.2-s*20,i-r-4],6),2.2,h);c==="afroPuff"&&v(n,[[t+a,i-r-6],[t+a+s*14,i-34]],2.4,h);break}case"crespoCurto":{m(Jn(t+a,i-8,r+10,r+6,16,4,175,365).concat([[t+r*.86+a*.5+s*8,i-24],[t-r*.86+a*.5+s*8,i-24]]));let d=Rt(5);for(let u=0;u<26;u++){let p=ne(195+d()*150),f=r*(.5+d()*.45);n.dot(t+a+Math.cos(p)*f,i-8+Math.sin(p)*f,2.2,h)}break}case"cacheado":{let d=Jn(t+a,i-6,r+12,r+8,12,6,170,370);for(let u=0;u<=8;u++)d.push([t+r*.95-r*1.9*u/8+s*10,i-26-(u%2?14:0)]);m(d);for(let u=0;u<6;u++){let p=ne(200+u*28);v(n,C([t+a+Math.cos(p)*r*.75-6,i-6+Math.sin(p)*r*.75],[t+a+Math.cos(p)*r*.75+4,i+Math.sin(p)*r*.75],[t+a+Math.cos(p)*r*.75-4,i+8+Math.sin(p)*r*.75],5),2.6,h)}break}case"boxBraids":case"dreads":{m(en(t,i,r,4,30,a,s));for(let d=0;d<7;d++){let u=d/6-.5;v(n,C([t+a+u*r*1.6,i-28],[t+a+u*r*1.1,i-r*.8],[t+a+u*r*.3,i-r-2],6),2.2,h)}if(c==="dreads")for(let d of[-1,1]){let u=t+a+d*r*.7;I(n,[[u-10,i-40],[u+10,i-40],[u+8+d*6,i+18],[u-8+d*6,i+18]],l,o,{rim:2.5})}break}case"nago":{m(en(t,i,r,2,32,a,s),Z(l,[.95,.95,1]));let d=6;for(let u=0;u<=d;u++){let p=u/d-.5,f=t+a*.5+s*8+p*r*1.5,b=C([f,i-30],[t+a+p*r*1.25,i-r*.75],[t+a+p*r*.9-s*26,i-r-2],8);if(u<d){let g=(u+.5)/d-.5;v(n,C([t+a*.5+s*8+g*r*1.5,i-30],[t+a+g*r*1.25,i-r*.75],[t+a+g*r*.9-s*26,i-r-2],8),2.4,Fe(e.skin,l,.45))}for(let g=0;g<b.length-1;g+=2){let[x,y]=b[g];v(n,[[x-4,y-3],[x,y+2],[x+4,y-3]],1.8,h)}}break}case"lisoLongo":case"franja":case"chanel":{let d=en(t,i,r,8,c==="lisoLongo"?34:18,a,s);if(m(d),c==="lisoLongo")v(n,[[t+a+s*14,i-r-6],[t+a*.5+s*18,i-30]],2.6,h);else{let u=i-18;m([[t-r*.92+a*.5,i-r*.6],[t+r*.92+a*.5,i-r*.6],[t+r*.9+a*.5,u],[t-r*.9+a*.5,u]]);for(let p=1;p<6;p++)v(n,[[t-r*.9+a*.5+p*r*1.8/6,u-30],[t-r*.9+a*.5+p*r*1.8/6,u-2]],2,h)}for(let u of[-1,1]){if(s*u<-.55)continue;let p=t+a+u*r*.98,f=c==="chanel"?i+r*.82:i+r*1.05;I(n,[[p-u*30,i-r*.55],[p+u*10,i-r*.3],[p+u*6,f],[p-u*16,f-6],[p-u*24,i+6]],l,o,{rim:3})}break}case"degrade":{for(let[p,f]of[[1,.25],[.97,.6]])n.g.save(),n.g.globalAlpha=f,I(n,en(t,i,r*p,2,6-(1-p)*200,a,s),l,o,{shadow:!1,rim:0}),n.g.restore();let d=[];for(let p=0;p<=30;p++){let f=ne(195+150*p/30);d.push([t+a+Math.cos(f)*(r+12),i-10+Math.sin(f)*(r+10)])}d.push([t+r*.78+a*.5+s*8,i-30],[t-r*.78+a*.5+s*8,i-30]),m(d);let u=Rt(9);for(let p=0;p<16;p++)n.dot(t+a+(u()-.5)*r*1.5,i-r*.55-u()*r*.4,2,h);v(n,[[t+a-r*.45,i-r*.62],[t+a-r*.2,i-r*.84]],2.4,Fe(e.skin,l,.3));break}case"moicano":{n.g.save(),n.g.globalAlpha=.3,I(n,en(t,i,r,2,22,a,s),l,o,{shadow:!1,rim:0}),n.g.restore();let d=[[t+a-20,i-r*.6]];for(let u=0;u<=6;u++){let p=ne(200+u*23),f=u%2===0?34:8;d.push([t+a+Math.cos(p)*(r+f)*.5,i-10+Math.sin(p)*(r+f)])}d.push([t+a+20,i-r*.6]),m(d);break}case"raspado":{n.g.save(),n.g.globalAlpha=.55,I(n,en(t,i,r,2,24,a,s),l,o,{shadow:!1,rim:0}),n.g.restore();let d=Rt(13);for(let u=0;u<30;u++){let p=ne(190+d()*160),f=r*(.3+d()*.62);n.dot(t+a+Math.cos(p)*f,i-6+Math.sin(p)*f,1.5,h)}break}case"calvicie":{for(let d of[-1,1]){let u=[];for(let p=0;p<=14;p++){let f=ne(d<0?140+p*5:40-p*5);u.push([t+a+Math.cos(f)*(r+8),i+Math.sin(f)*(r+8)])}u.push([t+a+d*r*.8,i-24],[t+a+d*r*.72,i+10]),I(n,u,l,o,{rim:3})}break}case"animeEspetado":case"animeChama":{let d=c==="animeChama"?1.24:1,u=s>=0?1:-1,p=[[t+a-r*.96,i+18],...C([t+a-r*1.05,i-6],[t+a-r*1.28,i-r*.38*d],[t+a-r*1.22,i-r*.52*d],6),...C([t+a-r*1.05,i-r*.52*d],[t+a-r*.88,i-r*.62],[t+a-r*.78,i-r*.68],5),...C([t+a-r*.84,i-r*.92*d],[t+a-r*.82,i-r*1.18*d],[t+a-r*.74,i-r*1.28*d],6),...C([t+a-r*.52,i-r*1.06*d],[t+a-r*.38,i-r*.96],[t+a-r*.28,i-r*.96],5),...C([t+a-r*.22,i-r*1.22*d],[t+a-r*.06,i-r*1.44*d],[t+a+u*10,i-r*1.5*d],6),...C([t+a+r*.2,i-r*1.2*d],[t+a+r*.28,i-r*1.02],[t+a+r*.34,i-r*.94],5),...C([t+a+r*.54,i-r*1.12*d],[t+a+r*.72,i-r*1.24*d],[t+a+r*.82,i-r*1.22*d],6),...C([t+a+r*.82,i-r*.88*d],[t+a+r*.8,i-r*.68],[t+a+r*.82,i-r*.62],5),...C([t+a+r*1.04,i-r*.52*d],[t+a+r*1.24,i-r*.44*d],[t+a+r*1.2,i-r*.32*d],6),...C([t+a+r*1.06,i-4],[t+a+r*1.02,i+10],[t+a+r*.96,i+18],5),[t+a+r*.78+s*8,i-22],...C([t+a+r*.64+s*10,i-14],[t+a+r*.5+s*12,i-2],[t+a+r*.42+s*12,i-28],5),...C([t+a+r*.26+s*14,i-12],[t+a+r*.14+s*16,i+4],[t+a+r*.04+s*14,i-30],5),...C([t+a-r*.18+s*12,i-14],[t+a-r*.34+s*10,i-2],[t+a-r*.48+s*8,i-28],5),[t+a-r*.76+s*6,i-20]];m(p);for(let f of[-.52,-.06,.42])v(n,C([t+a+f*r*1.05,i-r*1.05*d],[t+a+f*r*.72,i-r*.55],[t+a+f*r*.52+s*10,i-14],6),2.4,h);break}case"animeGoku":{let d=s>=0?1:-1,u=-d,p=x=>t+a+x*r,f=x=>i+x*r,b=[[p(u*.92),f(.24)],...C([p(u*1.18),f(.1)],[p(u*1.62),f(-.04)],[p(u*1.76),f(-.18)],6),...C([p(u*1.48),f(-.26)],[p(u*1.24),f(-.32)],[p(u*1.06),f(-.36)],5),...C([p(u*1.46),f(-.46)],[p(u*1.88),f(-.62)],[p(u*2.12),f(-.78)],7),...C([p(u*1.68),f(-.84)],[p(u*1.32),f(-.82)],[p(u*1.02),f(-.78)],6),...C([p(u*1.32),f(-1.08)],[p(u*1.56),f(-1.38)],[p(u*1.68),f(-1.58)],7),...C([p(u*1.18),f(-1.4)],[p(u*.84),f(-1.22)],[p(u*.56),f(-1.08)],6),...C([p(u*.44),f(-1.42)],[p(u*.28),f(-1.74)],[p(u*.14),f(-1.92)],7),...C([p(d*.08),f(-1.58)],[p(d*.2),f(-1.32)],[p(d*.28),f(-1.12)],6),...C([p(d*.54),f(-1.38)],[p(d*.78),f(-1.58)],[p(d*.94),f(-1.66)],6),...C([p(d*.96),f(-1.28)],[p(d*.9),f(-1.02)],[p(d*.86),f(-.84)],5),...C([p(d*1.2),f(-.96)],[p(d*1.48),f(-.94)],[p(d*1.62),f(-.88)],6),...C([p(d*1.3),f(-.66)],[p(d*1.08),f(-.52)],[p(d*.96),f(-.42)],5),...C([p(d*1.22),f(-.4)],[p(d*1.36),f(-.3)],[p(d*1.38),f(-.18)],5),...C([p(d*1.12),f(-.08)],[p(d*1),f(.08)],[p(d*.9),f(.24)],5),[p(d*.78)+s*6,f(-.24)],...C([p(d*.62)+s*8,f(-.16)],[p(d*.54)+s*10,f(.02)],[p(d*.44)+s*10,f(-.38)],5),...C([p(d*.22)+s*12,f(-.32)],[p(d*.14)+s*14,f(-.06)],[p(d*.04)+s*12,f(-.46)],5),...C([p(u*.28)+s*8,f(-.42)],[p(u*.46)+s*6,f(-.1)],[p(u*.64)+s*4,f(-.38)],5),[p(u*.78)+s*4,f(-.22)]];m(b);let g=Z(l,[.76,.8,.92]);v(n,C([p(u*1.92),f(-.74)],[p(u*1.25),f(-.56)],[p(u*.62),f(-.42)],6),2.8,g),v(n,C([p(u*1.5),f(-1.42)],[p(u*.92),f(-.98)],[p(u*.4),f(-.56)],6),2.8,g),v(n,C([p(u*.14),f(-1.74)],[p(u*.04),f(-1.12)],[p(d*.06),f(-.52)],6),2.8,g),v(n,C([p(d*.84),f(-1.48)],[p(d*.62),f(-.98)],[p(d*.44),f(-.5)],6),2.6,g),v(n,C([p(d*1.44),f(-.84)],[p(d*1.05),f(-.62)],[p(d*.68),f(-.4)],6),2.6,g);break}case"animeFranja":{let d=s>=0?1:-1,u=en(t,i,r,8,22,a,s);m(u);for(let f of[-1,1]){if(s*f<-.55)continue;let b=t+a+f*r*.96;I(n,[[b-f*24,i-r*.52],[b+f*8,i-r*.25],[b+f*4,i+r*.85],[b-f*14,i+r*.62]],l,o,{rim:3})}let p=[[t+a-r*.88,i-r*.58],[t+a+r*.88,i-r*.58],...C([t+a+d*r*.74,i-10],[t+a+d*r*.64,i+18],[t+a+d*r*.46,i-14],5),...C([t+a+d*r*.28,i+2],[t+a+d*r*.16,i+28],[t+a-d*r*.08,i-18],5),...C([t+a-d*r*.34,i-4],[t+a-d*r*.52,i+16],[t+a-d*r*.74,i-20],5)];m(p),v(n,C([t+a,i-r*.82],[t+a+d*r*.16,i-16],[t+a+d*r*.16,i+20],6),2.2,h);break}}if(e.mechas&&c!=="raspado"&&c!=="calvicie"){n.g.save(),n.g.globalAlpha=.85;for(let d of[-.45,.1,.5])v(n,C([t+a+d*r*1.4,i-30],[t+a+d*r,i-r*.75],[t+a+d*r*.4,i-r-2],6),6,e.mechas);n.g.restore()}return!0},Ks=(n,e,t,i)=>{n.g.save(),n.g.globalAlpha=.45,v(n,C([e-i*.45,t-i*.7],[e-i*.1,t-i*.9],[e+i*.25,t-i*.86],6),7,"#ffffff"),n.g.restore()},js=(n,e,t,i,r,s,o,c,a)=>{if(!e||e==="bigode"||e==="bigodao")return;let l=V(i,r,s,s,0,48),h=Math.abs(c),m=()=>{let d=[];for(let u=0;u<=30;u++){let p=ne(8+164*u/30);d.push([i+Math.cos(p)*(s+4)+c*10*Math.sin(p),r+Math.sin(p)*(s+4)+(e==="cheia"?10*Math.sin(p):0)])}return d.push([o-50*(1-.4*h),r+8],...C([o-30,r+30],[o,r+26],[o+30,r+30],6),[o+50*(1-.4*h),r+8]),d};if(e==="porFazer"){n.g.save(),n.g.globalAlpha=.28,n.clip(l,()=>n.poly(m(),t,0)),n.g.restore();return}if(e==="rala"){let d=Rt(21);n.clip(l,()=>{for(let u=0;u<90;u++){let p=ne(15+d()*150),f=s*(.55+d()*.42),b=i+Math.cos(p)*f,g=r+Math.sin(p)*f;g<r+12||Math.abs(b-o)<26&&g<r+52||n.dot(b,g,1.8,t)}});return}if(e==="cheia"){I(n,m(),t,a,{flat:.5,rim:3.5});return}e==="cavanhaque"&&I(n,[[o-18,r+50],[o+18,r+50],...C([o+20,r+62],[o,r+s+8],[o-20,r+62],8)],t,a,{rim:2.5})},$s=(n,e,t,i,r,s,o)=>{if(!e||e==="rala"||e==="porFazer")return;let c=1-.35*Math.abs(s),a=i+s*6;if(e==="bigodao")for(let l of[-1,1])I(n,[[a,r+26],...C([a+l*14*c,r+22],[a+l*30*c,r+28],[a+l*36*c,r+46],6),[a+l*22*c,r+38],[a,r+36]],t,o,{rim:2.5});else bi(n,C([a-22*c,r+33],[a,r+27],[a+22*c,r+33],8),e==="cheia"||e==="cavanhaque"?9:6,t,.5)},Qs=(n,e,t,i,r,s,o,c,a)=>{let l=Z(t,[.72,.58,.55]);if(e.vitiligo){let h=Fe(t,"#fbeee6",.75);n.clip(V(i,r,s,s,0,48),()=>{n.poly(Mi(i-s*.55,r-s*.35,26,20,1),h,0),n.poly(Mi(o+30,r+30,18,14,2),h,0),n.poly(Mi(i+s*.2,r-s*.75,20,13,3),h,0)})}if(e.sardas){let h=Rt(4);for(let m of[-1,1])for(let d=0;d<7;d++)n.dot(o+m*(22+h()*22),r+10+h()*16,1.8,Z(t,[.68,.5,.42]))}if(e.rugas){for(let h=0;h<2;h++)v(n,C([o-24,r-46-h*9],[o,r-50-h*9],[o+24,r-46-h*9],6),2.2,l);for(let h of[-1,1]){let m=o+h*46;v(n,[[m,r-10],[m+h*8,r-13]],2,l),v(n,[[m,r-3],[m+h*9,r-2]],2,l),v(n,C([o+h*16,r+22],[o+h*24,r+34],[o+h*26,r+46],5),2.2,l)}}if(e.pinta&&n.dot(o+30,r+30,3,Z(t,[.45,.35,.3])),e.curativo){let h=o-38,m=r+22;I(n,[[h-16,m-10],[h+16,m-2],[h+12,m+10],[h-20,m+2]],"#f2c9a0",a,{shadow:!1,rim:2}),v(n,[[h-4,m-4],[h+2,m+4]],1.5,"#d9a57a")}if(e.cicatriz){let h=c>=0?1:-1,m=o+h*24,d=r-26,u=Z(t,[.58,.34,.32]);v(n,C([m-h*4,d],[m+h*3,d+24],[m+h*8,d+50],6),4,u);for(let p of[12,26,40])v(n,[[m+h*(p*.14)-6,d+p-2],[m+h*(p*.14)+6,d+p+2]],2,u)}},Mi=(n,e,t,i,r)=>{let s=Rt(r*17),o=[];for(let c=0;c<18;c++){let a=c/18*Math.PI*2,l=.75+s()*.4;o.push([n+Math.cos(a)*t*l,e+Math.sin(a)*i*l])}return o},hr=(n,e,t,i,r,s,o,c,a)=>{if(!e)return;let l=-c*6,h=c>=0?1:-1,m=(d,u)=>{let p=[];for(let f=0;f<=36;f++){let b=ne(180+180*f/36);p.push([r+l+Math.cos(b)*(o+d),s-u+Math.sin(b)*(o+d)*.95])}return p};switch(e){case"bone":case"boneTras":{let d=e==="bone"?1:-1;I(n,[...m(6,22)],t,a),v(n,[[r+l,s-o-18],[r+l+c*30,s-30]],2.5,Z(t,[.75,.75,.82])),n.dot(r+l+c*10,s-o-20,5,Z(t,[.8,.8,.86]));let u=Math.abs(c)>.3?h*d:0,p=u===0&&d>0?V(r+l,s-24,o*1,14,0,30,0,180):u===0?[]:[[r+l+u*o*.5,s-30],[r+l+u*(o+60),s-22],[r+l+u*(o+56),s-12],[r+l+u*o*.5,s-16]];p.length&&I(n,p,Z(t,[.88,.88,.94]),a,{rim:3});break}case"touca":{I(n,m(10,14),t,a),I(n,[[r+l-o-10,s-38],[r+l+o+10,s-38],[r+l+o+8,s-12],[r+l-o-8,s-12]],Z(t,[.85,.85,.92]),a,{rim:3});for(let d=-4;d<=4;d++)v(n,[[r+l+d*o*.22,s-36],[r+l+d*o*.22,s-14]],2,Z(t,[.7,.7,.8]));I(n,V(r+l,s-o*1.95+22,18,16),i,a,{rim:3});break}case"turbante":{let d=m(16,20);I(n,d,t,a);for(let u=0;u<4;u++)v(n,C([r+l-o*.95,s-30-u*22],[r+l-o*.1,s-o*.9-u*6+30],[r+l+o*.95,s-44-u*26],8),4,Z(t,[.72,.72,.8]));I(n,Mi(r+l+o*.35,s-o-34,32,22,5),i,a,{rim:3});break}case"lenco":{I(n,m(8,16),t,a);for(let u of[-1,1])n.dot(r+l+u*o*.5,s-o*.7,6,i);n.dot(r+l,s-o*.95,6,i);let d=r+l-h*o*.9;I(n,[[d,s-10],[d-h*30,s+18],[d-h*6,s+30]],t,a,{rim:2.5});break}case"rolos":{I(n,m(4,18),Fe(i,"#ffffff",.2),a,{rim:2.5});for(let d=0;d<5;d++){let u=ne(205+d*32),p=r+l+Math.cos(u)*(o+4),f=s-14+Math.sin(u)*(o+4);I(n,V(p,f,20,14,u*180/Math.PI+90),t,a,{rim:2.5});for(let b of[-6,0,6])n.dot(p+Math.cos(u)*b*.2+Math.sin(u)*b,f-Math.cos(u)*b,2,Z(t,[.7,.7,.78]))}break}case"chapeuPalha":case"chapeuCouro":{let d=V(r+l,s-34,o*1.75,22,0,40);I(n,d,t,a,{rim:3.5});let u=[[r+l-o*.72,s-36],...C([r+l-o*.8,s-o-30],[r+l,s-o-50],[r+l+o*.8,s-o-30],10),[r+l+o*.72,s-36]];if(I(n,u,t,a),e==="chapeuPalha"){for(let p=-3;p<=3;p++)v(n,[[r+l+p*o*.22,s-40],[r+l+p*o*.18,s-o-34]],2,Z(t,[.78,.74,.62]));I(n,[[r+l-o*.74,s-58],[r+l+o*.74,s-58],[r+l+o*.73,s-44],[r+l-o*.73,s-44]],i,a,{shadow:!1,rim:2})}else n.poly(lc(r+l,s-o-8,14,5,.42),i,0),v(n,C([r+l-o*1.5,s-34],[r+l,s-16],[r+l+o*1.5,s-34],10),3,i);break}case"capacete":{I(n,m(16,6),t,a),I(n,[[r+l-o-14,s-4],[r+l+o+14,s-4],[r+l+o+10,s+10],[r+l-o-10,s+10]],Z(t,[.8,.8,.88]),a,{rim:2.5}),v(n,[[r+l-o*.5,s-o-8],[r+l+o*.6,s-o*.6-10]],8,i);break}case"bandana":{let d=s-44,u=s-23,p=V(r,s,o+3.5,o+3.5,0,56),f=[...C([r-o-10,d+2],[r+c*14,d-8],[r+o+10,d+2],12),...C([r+o+10,u+2],[r+c*14,u-8],[r-o-10,u+2],12)];n.clip(p,()=>{I(n,f,t,a,{rim:2.5,shadow:!1}),v(n,C([r-o-6,u-1],[r+c*14,u-10],[r+o+6,u-1],10),2.2,Z(t,[.68,.68,.74]));let b=r+c*o*.5,g=32*(1-.35*Math.abs(c)),x=d-2-4*(1-Math.abs(c)),y=u-4-4*(1-Math.abs(c));I(n,[[b-g,x],[b+g,x],[b+g-2,y],[b-g+2,y]],i,a,{rim:1.8,shadow:!1}),n.dot(b-g+6,(x+y)/2,2.2,Z(i,[.55,.55,.6])),n.dot(b+g-6,(x+y)/2,2.2,Z(i,[.55,.55,.6]))});break}}},lc=(n,e,t,i=5,r=.45)=>{let s=[];for(let o=0;o<i*2;o++){let c=ne(-90+o*180/i),a=o%2?t*r:t;s.push([n+Math.cos(c)*a,e+Math.sin(c)*a])}return s},dr=(n,e,t,i,r,s)=>{if(!e)return;let o=Math.abs(s);if(e==="scouter"){let a=s>=0?-1:1,l=i-s*74*.5,h=74,m=l+a*h*.94*(1-.5*Math.max(0,s*a))-s*h*.4*(a*s<0?1:.2),d=r+6,u=i+a*26*(1-.35*o),p=r-4;I(n,V(m,d,15,20,0,18),"#e2e8f0",ne(-125),{rim:2.5}),n.dot(m,d,6,"#64748b"),v(n,C([m,d-8],[(m+u)/2,p-6],[u+a*20,p-4],6),5,"#cbd5e1");let f=[[u-20,p-14],[u+22,p-14],[u+18,p+13],[u-18,p+13]];n.g.save(),n.g.globalAlpha=.36,n.poly(f,t,0),n.g.globalAlpha=.9,v(n,[...f,f[0]],2.6,t),v(n,[[u-7,p],[u+7,p]],1.5,"#ffffff"),v(n,[[u,p-6],[u,p+6]],1.5,"#ffffff"),n.g.restore();return}let c=[];for(let a of[-1,1]){if(s*a<-.3&&o>.7)continue;let l=i+a*27*(1-.35*o),h=s*a<-.3?1-.45*o:1,m=r-4,d=e==="redondo"?V(l,m,20*h,19,0,28):e==="gatinho"?[[l-a*20*h,m-8],[l+a*26*h,m-20],[l+a*20*h,m+8],...C([l+a*14*h,m+16],[l,m+18],[l-a*18*h,m+10],5)]:[[l-22*h,m-16],[l+22*h,m-16],[l+20*h,m+15],[l-20*h,m+15]];c.push(d)}for(let a of c)e==="escuro"?(n.poly(a,"#1d2230",0),n.g.save(),n.g.globalAlpha=.5,v(n,[a[2],a[Math.floor(a.length/2)]],3,"#8fa3c8"),n.g.restore()):(n.g.save(),n.g.globalAlpha=.18,n.poly(a,"#dff3ff",0),n.g.restore()),v(n,[...a,a[0]],e==="gatinho"?5:4,t);c.length===2&&v(n,[[i-27*(1-.35*o)+20,r-6],[i+27*(1-.35*o)-20,r-6]],4,t)},wi=(n,e,t,i,r)=>{e&&(e==="argola"?v(n,V(t,i+30,11,13,0,24),3.5,Kn):I(n,V(t,i+22,5,5),"#f4f1ea",r,{shadow:!1,rim:1.5}))},fr=(n,e,t,i,r,s,o)=>{v(n,V(t-s*6,i-4,r+12,r+10,0,30,185,355),10,e);for(let c of[-1,1]){if(s*c>.55)continue;let a=t+c*r*.96*(1-.5*Math.max(0,s*c))-s*r*.4*(c*s<0?1:.2);I(n,V(a,i+8,20,26),e,o,{rim:3})}};var pr=["xicara","copo","garrafa","sacola","chaves","guardaChuva","vassoura"],jn=(n,e,t,i,r,s,o,c=0,a,l=1.45)=>{let h=n.g,m=te(t,22,i),[d,u]=n.P(m[0],m[1]);h.save(),h.translate(d,u),pr.includes(e)||h.rotate(-i),h.scale(l,l);let p=n.rot;n.rot=null;let f=(g,x,y=2.5)=>I(n,g,x,s-(pr.includes(e)?0:-i),{rim:y,shadow:!0}),b=(g,x,y,B,P)=>[...V(y-P,x+P,P,P,0,6,270,360),...V(y-P,B-P,P,P,0,6,0,90),...V(g+P,B-P,P,P,0,6,90,180),...V(g+P,x+P,P,P,0,6,180,270)];switch(e){case"celular":{let g=o??"#22252e";f(b(-19,-36,19,36,7),g,2),h.save(),h.shadowColor="#9fd8ff",h.shadowBlur=10,n.poly(b(-15,-30,15,28,4),"#bfe7ff",0),h.restore();for(let x=0;x<3;x++)n.poly(b(-11,-24+x*14,11,-16+x*14,2),x===1?"#ffffff":"#8fc4ea",0);break}case"xicara":{let g=o??"#f4f1ea";v(n,V(r*22,-6,10,11,0,20),5,Z(g,[.85,.85,.9])),f([[-20,-26],[20,-26],[16,8],...C([12,14],[0,16],[-12,14],4),[-16,8]],g),n.poly(V(0,-26,20,5),"#5a3420",0);for(let x=0;x<2;x++){let y=(c*.7+x/2)%1;h.save(),h.globalAlpha=.5*(1-y),v(n,C([-4+x*8,-32-y*30],[2+x*8,-42-y*30],[-4+x*8,-52-y*30],5),3,"#ffffff"),h.restore()}break}case"copo":{let g=o??"#f2c14e";h.save(),h.globalAlpha=.85,f([[-17,-34],[17,-34],[13,20],[-13,20]],"#e6f2f7",2),h.restore(),n.poly([[-15,-18],[15,-18],[13,18],[-13,18]],g,0);break}case"garrafa":{f([[-6,-64],[6,-64],[6,-46],[15,-30],[15,30],[-15,30],[-15,-30],[-6,-46]],o??"#2e8b57"),n.poly([[-15,-12],[15,-12],[15,10],[-15,10]],"#f8f4ea",0),n.poly([[-7,-70],[7,-70],[7,-62],[-7,-62]],"#c5283d",0);break}case"livro":{let g=o??"#c5283d";f([[-30,-40],[30,-40],[30,40],[-30,40]],g),n.poly([[-26,-36],[-22,-36],[-22,36],[-26,36]],Z(g,[.7,.7,.75]),0),v(n,[[-10,-20],[20,-20]],3,"#f8f4ea");break}case"sacola":{let g=o??"#f8f4ea";v(n,C([-16,6],[0,-16],[16,6],6),4,Z(g,[.7,.7,.75])),f([[-30,6],[30,6],[34,84],[-34,84]],g);for(let x=0;x<4;x++)n.poly([[-31+x*0,18+x*18],[31,18+x*18],[32,26+x*18],[-32,26+x*18]],"#3a6ea5",0);n.poly(V(-10,4,12,10),"#2e8b57",0),n.poly(V(12,2,10,12),"#e9724c",0);break}case"chaves":{v(n,V(0,8,10,10,0,18),3,"#9aa3b2");for(let[g,x]of[[-6,-.3],[4,.1],[10,.4]]){let y=[g,16],B=[g+Math.sin(x+Math.sin(c*6)*.15)*30,16+Math.cos(x)*30];v(n,[y,B],6,"#d4a62a"),n.dot(y[0],y[1]+2,6,"#d4a62a")}break}case"caneta":{f([[-4,-46],[4,-46],[4,30],[0,42],[-4,30]],o??"#3a6ea5",1.5),n.poly([[-4,-46],[4,-46],[4,-36],[-4,-36]],"#f8f4ea",0);break}case"microfone":{f([[-7,-10],[7,-10],[5,50],[-5,50]],o??"#2a2a2a",2),f(V(0,-24,16,18),"#9aa3b2",2);for(let x=-1;x<=1;x++)v(n,[[-12,-24+x*8],[12,-24+x*8]],1.5,"#5a6170");break}case"folha":{f([[-34,-10],[34,-16],[38,70],[-30,76]],o??"#fbf8f0",2);for(let g=0;g<4;g++)v(n,[[-22,6+g*14],[26,2+g*14]],2,"#9aa3b2");break}case"pao":{f(V(0,0,34,18,0,24),o??"#d9a05b");for(let g=-1;g<=1;g++)v(n,[[g*14-5,-10],[g*14+5,10]],3,"#a8703a");break}case"moeda":{f(V(0,0,14,14),o??"#f2c14e",2),n.poly(V(0,0,8,8),"#e0a92a",0);break}case"controle":{f(b(-34,-14,34,14,12),o??"#22252e",2),n.dot(-18,0,5,"#e9724c"),n.dot(18,-4,4,"#3a6ea5"),n.dot(24,4,4,"#2e8b57");break}case"lupa":{v(n,[[0,0],[0,-40]],9,"#5c4033"),v(n,V(0,-66,26,26,0,30),7,"#9aa3b2"),h.save(),h.globalAlpha=.25,n.poly(V(0,-66,23,23),"#dff3ff",0),h.restore();break}case"guardaChuva":{let g=o??"#c5283d";v(n,[[0,10],[0,-220]],5,"#3b3f52"),h.translate(0,-70),f([[-92,-140],...C([-60,-196],[0,-214],[60,-196],10),[92,-140],...C([62,-150],[46,-136],[31,-150],3),...C([16,-140],[0,-152],[-16,-140],3),...C([-31,-150],[-46,-136],[-62,-150],3)],g),h.translate(0,70),v(n,C([0,10],[6,22],[14,16],4),5,"#3b3f52");break}case"vassoura":{v(n,[[0,-130],[0,120]],8,"#a8703a"),f([[-14,110],[14,110],[32,170],[-32,170]],o??"#e9c46a");for(let g=-2;g<=2;g++)v(n,[[g*6,120],[g*12,166]],2,"#b8933a");break}case"katana":{let g=o??"#38bdf8";h.save(),h.rotate(r*.68),f([[-6,-38],[6,-38],[6,22],[-6,22]],"#1e293b",2);for(let x=-30;x<=14;x+=11)v(n,[[-5,x],[5,x+4]],2.2,"#facc15");if(h.save(),h.shadowColor=g,h.shadowBlur=16,f([[-5,24],[5,24],[4,225],[0,252],[-4,222]],"#e2e8f0",2.4),v(n,[[-1,28],[0,246]],2.6,g),h.restore(),f([[-18,18],[18,18],[18,26],[-18,26]],"#d4a62a",2),a)for(let x of[-18,-6,6])I(n,V(r*4,x,9,5.5,0,10),a,s,{rim:1.4,shadow:!1});h.restore();break}case"laminaPlasma":{let g=o??"#22d3ee";if(h.save(),h.rotate(r*.68),f(b(-7,-40,7,24,4),"#1e293b",2),v(n,[[r*11,-24],[r*14,18]],3.5,g),f([[-16,18],[16,18],[12,30],[-12,30]],"#334155",2),n.dot(0,24,4.5,g),h.save(),h.shadowColor=g,h.shadowBlur=22,n.poly([[-7,30],[7,30],[5,232],[0,264],[-5,232]],g,0),n.poly([[-3.5,32],[3.5,32],[2.2,230],[0,256],[-2.2,230]],"#ffffff",0),h.restore(),a)for(let x of[-18,-6,6])I(n,V(r*4,x,9,5.5,0,10),a,s,{rim:1.4,shadow:!1});h.restore();break}case"pistolaPlasma":{let g=o??"#38bdf8",x=-r;if(f([[x*6,-12],[-x*26,-2],[-x*24,14],[x*4,8]],"#1e293b",2),f(b(Math.min(x*2,x*24),-18,Math.max(x*2,x*24),78,5),"#334155",2.4),h.save(),h.shadowColor=g,h.shadowBlur=14,v(n,[[x*15,-4],[x*15,72]],4,g),n.dot(x*15,78,4.5,"#ffffff"),h.restore(),a){I(n,V(x*2,16,6,8,0,10),a,s,{rim:1.3,shadow:!1});for(let y of[8,17])I(n,V(-x*y,4,5.5,8,0,10),a,s,{rim:1.3,shadow:!1})}break}case"railgun":{let g=o??"#38bdf8",x=-r;f([[x*4,-58],[x*24,-52],[x*24,18],[x*4,18]],"#1e293b",2.2),f([[x*4,-10],[-x*26,0],[-x*22,16],[x*4,10]],"#0f172a",2),f(b(Math.min(x*2,x*28),-14,Math.max(x*2,x*28),54,5),"#334155",2.5),f([[x*20,50],[x*28,50],[x*27,152],[x*20,152]],"#475569",2),f([[x*5,50],[x*12,50],[x*12,152],[x*6,152]],"#475569",2),h.save(),h.shadowColor=g,h.shadowBlur=18,v(n,[[x*16,12],[x*16,150]],4.5,g),v(n,[[x*16,54],[x*16,148]],2,"#ffffff");for(let y=0;y<3;y++)n.dot(x*16,4+y*16,3.8,(Math.floor(c*8)+y)%3===0?"#ffffff":g);if(h.restore(),a){I(n,V(x*2,18,6,8,0,10),a,s,{rim:1.3,shadow:!1});for(let y of[8,17])I(n,V(-x*y,5,5.5,8,0,10),a,s,{rim:1.3,shadow:!1})}break}case"escudoEnergia":{let g=o??"#38bdf8",x=-r;f(b(-14,-30,14,6,4),"#1e293b",2.2),n.dot(x*10,-12,5,g);let y=[[x*18,-96],...C([x*34,-52],[x*38,0],[x*34,56],8),[x*18,98],...C([x*24,52],[x*26,0],[x*24,-52],8)];h.save(),h.shadowColor=g,h.shadowBlur=20,h.globalAlpha=.34+.08*Math.sin(c*6),n.poly(y,g,0),h.globalAlpha=.92,v(n,[...y,y[0]],3.6,"#e0f2fe");for(let B of[-58,-28,0,28,58])v(n,V(x*30,B,5,11,0,6),1.8,"#ffffff");h.restore();break}case"manoplaGravidade":{let g=o??"#a855f7";f(b(-17,-38,17,22,6),"#1e293b",2.5),f(b(-14,-14,14,24,5),"#334155",2.2),v(n,[[-12,-26],[12,-26]],3,g),h.save(),h.shadowColor=g,h.shadowBlur=18,n.dot(0,10,6,g),v(n,V(0,42,24,9,Math.sin(c*5)*22,24),3,g),v(n,V(0,42,16,16,-c*90,20),2.2,"#f3e8ff"),n.dot(0,42,5.5,"#ffffff"),h.restore();break}case"orbeQuantico":{let g=o??"#5ef6ff",x=34+Math.sin(c*5)*4;h.save(),h.shadowColor=g,h.shadowBlur=22,v(n,V(0,x,24,9,c*85,24),2.6,g),v(n,V(0,x,24,9,-c*65+60,24),2.6,"#bae6fd"),n.poly(V(0,x,12,12,0,20),"#0f172a",0),v(n,V(0,x,12,12,0,20),2.5,g),n.dot(0,x,5.5,"#ffffff"),h.restore();break}}a&&!["guardaChuva","vassoura","sacola","chaves","manoplaGravidade","escudoEnergia","orbeQuantico"].includes(e)&&(h.save(),pr.includes(e)&&h.rotate(-i),I(n,V(-r*13,4,7,11,r*20,12),a,s,{rim:1.5}),h.restore()),n.rot=p,h.restore()},eo=(n,e,t,i,r,s="#9fd8ff")=>{if(r<=.01)return;let o=n.g,[c,a]=n.P(e,t+i*1.1),[l,h]=n.P(e,t-i*.4);o.save(),n.path(V(e,t,i,i,0,48),!0),o.clip();let m=o.createLinearGradient(c,a,l,h);m.addColorStop(0,`rgba(159,216,255,${.26*r})`),m.addColorStop(1,"rgba(159,216,255,0)"),o.globalCompositeOperation="screen",o.fillStyle=m,o.fillRect(-3e3,-3e3,9e3,9e3),o.restore()};var yo=1;var So=3;var Sr=0,wr=1,Ar=2,Tr=3,Er=4,Pr=5,Cr=6,Rr=7,wo=0,Ao=1,To=2;var jr=1,$r=2,Qr=3,es=4,ts=5,ns=6,is=7;var Eo=300;var Po=302;var Ir=1e3,Qn=1001,Lr=1002;var Co=1006;var Ro=1008;var Io=1009;var Lo=1023;var Ii=2300,Dr=2301,mr=2302,to=2303,no=2400,io=2401,ro=2402;var rs="",wt="srgb",Nr="srgb-linear",Or="linear",Ci="srgb";var ei=2e3,so=2001;function uc(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}var oo={},Li=null;function Do(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ft(...n){n=Do(n);let e="THREE."+n.shift();if(Li)Li("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=Do(n);let e="THREE."+n.shift();if(Li)Li("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ri(...n){let e=n.join(" ");e in oo||(oo[e]=!0,ft(...n))}var hc={[Sr]:Sr,[Ar]:Cr,[Er]:Er,[Tr]:Pr,[wr]:wr,[Cr]:Ar,[Rr]:Rr,[Pr]:Tr},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mf=Math.PI/180,dc=180/Math.PI;function ss(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ht[n&255]+ht[n>>8&255]+ht[n>>16&255]+ht[n>>24&255]+"-"+ht[e&255]+ht[e>>8&255]+"-"+ht[e>>16&15|64]+ht[e>>24&255]+"-"+ht[t&63|128]+ht[t>>8&255]+"-"+ht[t>>16&255]+ht[t>>24&255]+ht[i&255]+ht[i>>8&255]+ht[i>>16&255]+ht[i>>24&255]).toLowerCase()}function Ie(n,e,t){return Math.max(e,Math.min(t,n))}function fc(n,e){return(n%e+e)%e}function gr(n,e,t){return(1-t)*n+t*e}var Lt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ie(this.x,e.x,t.x),this.y=Ie(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ie(this.x,e,t),this.y=Ie(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ie(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,c){let a=i[r+0],l=i[r+1],h=i[r+2],m=i[r+3],d=s[o+0],u=s[o+1],p=s[o+2],f=s[o+3];if(m!==f||a!==d||l!==u||h!==p){let b=a*d+l*u+h*p+m*f;b<0&&(d=-d,u=-u,p=-p,f=-f,b=-b);let g=1-c;if(b<.9995){let x=Math.acos(b),y=Math.sin(x);g=Math.sin(g*x)/y,c=Math.sin(c*x)/y,a=a*g+d*c,l=l*g+u*c,h=h*g+p*c,m=m*g+f*c}else{a=a*g+d*c,l=l*g+u*c,h=h*g+p*c,m=m*g+f*c;let x=1/Math.sqrt(a*a+l*l+h*h+m*m);a*=x,l*=x,h*=x,m*=x}}e[t]=a,e[t+1]=l,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,r,s,o){let c=i[r],a=i[r+1],l=i[r+2],h=i[r+3],m=s[o],d=s[o+1],u=s[o+2],p=s[o+3];return e[t]=c*p+h*m+a*u-l*d,e[t+1]=a*p+h*d+l*m-c*u,e[t+2]=l*p+h*u+c*d-a*m,e[t+3]=h*p-c*m-a*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(i/2),h=c(r/2),m=c(s/2),d=a(i/2),u=a(r/2),p=a(s/2);switch(o){case"XYZ":this._x=d*h*m+l*u*p,this._y=l*u*m-d*h*p,this._z=l*h*p+d*u*m,this._w=l*h*m-d*u*p;break;case"YXZ":this._x=d*h*m+l*u*p,this._y=l*u*m-d*h*p,this._z=l*h*p-d*u*m,this._w=l*h*m+d*u*p;break;case"ZXY":this._x=d*h*m-l*u*p,this._y=l*u*m+d*h*p,this._z=l*h*p+d*u*m,this._w=l*h*m-d*u*p;break;case"ZYX":this._x=d*h*m-l*u*p,this._y=l*u*m+d*h*p,this._z=l*h*p-d*u*m,this._w=l*h*m+d*u*p;break;case"YZX":this._x=d*h*m+l*u*p,this._y=l*u*m+d*h*p,this._z=l*h*p-d*u*m,this._w=l*h*m-d*u*p;break;case"XZY":this._x=d*h*m-l*u*p,this._y=l*u*m-d*h*p,this._z=l*h*p+d*u*m,this._w=l*h*m+d*u*p;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],c=t[5],a=t[9],l=t[2],h=t[6],m=t[10],d=i+c+m;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-a)*u,this._y=(s-l)*u,this._z=(o-r)*u}else if(i>c&&i>m){let u=2*Math.sqrt(1+i-c-m);this._w=(h-a)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+l)/u}else if(c>m){let u=2*Math.sqrt(1+c-i-m);this._w=(s-l)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(a+h)/u}else{let u=2*Math.sqrt(1+m-i-c);this._w=(o-r)/u,this._x=(s+l)/u,this._y=(a+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ie(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,c=t._x,a=t._y,l=t._z,h=t._w;return this._x=i*h+o*c+r*l-s*a,this._y=r*h+o*a+s*c-i*l,this._z=s*h+o*l+i*a-r*c,this._w=o*h-i*c-r*a-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(i=-i,r=-r,s=-s,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),h=Math.sin(l);a=Math.sin(a*l)/h,t=Math.sin(t*l)/h,this._x=this._x*a+i*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},He=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ao.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ao.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*r-c*i),h=2*(c*t-s*r),m=2*(s*i-o*t);return this.x=t+a*l+o*m-c*h,this.y=i+a*h+c*l-s*m,this.z=r+a*m+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ie(this.x,e.x,t.x),this.y=Ie(this.y,e.y,t.y),this.z=Ie(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ie(this.x,e,t),this.y=Ie(this.y,e,t),this.z=Ie(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,c=t.y,a=t.z;return this.x=r*a-s*c,this.y=s*o-i*a,this.z=i*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return br.copy(this).projectOnVector(e),this.sub(br)}reflect(e){return this.sub(br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ie(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},br=new He,ao=new rn,Ae=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,c,a,l)}set(e,t,i,r,s,o,c,a,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=c,h[3]=t,h[4]=s,h[5]=a,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],c=i[3],a=i[6],l=i[1],h=i[4],m=i[7],d=i[2],u=i[5],p=i[8],f=r[0],b=r[3],g=r[6],x=r[1],y=r[4],B=r[7],P=r[2],N=r[5],O=r[8];return s[0]=o*f+c*x+a*P,s[3]=o*b+c*y+a*N,s[6]=o*g+c*B+a*O,s[1]=l*f+h*x+m*P,s[4]=l*b+h*y+m*N,s[7]=l*g+h*B+m*O,s[2]=d*f+u*x+p*P,s[5]=d*b+u*y+p*N,s[8]=d*g+u*B+p*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],h=e[8];return t*o*h-t*c*l-i*s*h+i*c*a+r*s*l-r*o*a}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],h=e[8],m=h*o-c*l,d=c*a-h*s,u=l*s-o*a,p=t*m+i*d+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/p;return e[0]=m*f,e[1]=(r*l-h*i)*f,e[2]=(c*i-r*o)*f,e[3]=d*f,e[4]=(h*t-r*a)*f,e[5]=(r*s-c*t)*f,e[6]=u*f,e[7]=(i*a-l*t)*f,e[8]=(o*t-i*s)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(i*a,i*l,-i*(a*o+l*c)+o+e,-r*l,r*a,-r*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xr.makeScale(e,t)),this}rotate(e){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xr.makeRotation(-e)),this}translate(e,t){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xr=new Ae,co=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lo=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pc(){let n={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ci&&(r.r=Xt(r.r),r.g=Xt(r.g),r.b=Xt(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ci&&(r.r=Nn(r.r),r.g=Nn(r.g),r.b=Nn(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===rs?Or:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nr]:{primaries:e,whitePoint:i,transfer:Or,toXYZ:co,fromXYZ:lo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:i,transfer:Ci,toXYZ:co,fromXYZ:lo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),n}var St=pc();function Xt(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cn,kr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cn===void 0&&(Cn=Ur("canvas")),Cn.width=e.width,Cn.height=e.height;let r=Cn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Cn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Xt(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xt(t[i]/255)*255):t[i]=Xt(t[i]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mc=0,Fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mc++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(_r(r[o].image)):s.push(_r(r[o]))}else s=_r(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function _r(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var gc=0,vr=new He,On=class n extends ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qn,r=Qn,s=Co,o=Ro,c=Lo,a=Io,l=n.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gc++}),this.uuid=ss(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vr).x}get height(){return this.source.getSize(vr).y}get depth(){return this.source.getSize(vr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ir:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ir:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Eo;On.DEFAULT_ANISOTROPY=1;var Br=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,a=e.elements,l=a[0],h=a[4],m=a[8],d=a[1],u=a[5],p=a[9],f=a[2],b=a[6],g=a[10];if(Math.abs(h-d)<.01&&Math.abs(m-f)<.01&&Math.abs(p-b)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+f)<.1&&Math.abs(p+b)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,B=(u+1)/2,P=(g+1)/2,N=(h+d)/4,O=(m+f)/4,R=(p+b)/4;return y>B&&y>P?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=N/i,s=O/i):B>P?B<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(B),i=N/r,s=R/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=O/s,r=R/s),this.set(i,r,s,t),this}let x=Math.sqrt((b-p)*(b-p)+(m-f)*(m-f)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(b-p)/x,this.y=(m-f)/x,this.z=(d-h)/x,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ie(this.x,e.x,t.x),this.y=Ie(this.y,e.y,t.y),this.z=Ie(this.z,e.z,t.z),this.w=Ie(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ie(this.x,e,t),this.y=Ie(this.y,e,t),this.z=Ie(this.z,e,t),this.w=Ie(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var qt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,c,a,l,h,m,d,u,p,f,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,c,a,l,h,m,d,u,p,f,b)}set(e,t,i,r,s,o,c,a,l,h,m,d,u,p,f,b){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=c,g[13]=a,g[2]=l,g[6]=h,g[10]=m,g[14]=d,g[3]=u,g[7]=p,g[11]=f,g[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Rn.setFromMatrixColumn(e,0).length(),s=1/Rn.setFromMatrixColumn(e,1).length(),o=1/Rn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),c=Math.sin(i),a=Math.cos(r),l=Math.sin(r),h=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){let d=o*h,u=o*m,p=c*h,f=c*m;t[0]=a*h,t[4]=-a*m,t[8]=l,t[1]=u+p*l,t[5]=d-f*l,t[9]=-c*a,t[2]=f-d*l,t[6]=p+u*l,t[10]=o*a}else if(e.order==="YXZ"){let d=a*h,u=a*m,p=l*h,f=l*m;t[0]=d+f*c,t[4]=p*c-u,t[8]=o*l,t[1]=o*m,t[5]=o*h,t[9]=-c,t[2]=u*c-p,t[6]=f+d*c,t[10]=o*a}else if(e.order==="ZXY"){let d=a*h,u=a*m,p=l*h,f=l*m;t[0]=d-f*c,t[4]=-o*m,t[8]=p+u*c,t[1]=u+p*c,t[5]=o*h,t[9]=f-d*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let d=o*h,u=o*m,p=c*h,f=c*m;t[0]=a*h,t[4]=p*l-u,t[8]=d*l+f,t[1]=a*m,t[5]=f*l+d,t[9]=u*l-p,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,u=o*l,p=c*a,f=c*l;t[0]=a*h,t[4]=f-d*m,t[8]=p*m+u,t[1]=m,t[5]=o*h,t[9]=-c*h,t[2]=-l*h,t[6]=u*m+p,t[10]=d-f*m}else if(e.order==="XZY"){let d=o*a,u=o*l,p=c*a,f=c*l;t[0]=a*h,t[4]=-m,t[8]=l*h,t[1]=d*m+f,t[5]=o*h,t[9]=u*m-p,t[2]=p*m-u,t[6]=c*h,t[10]=f*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bc,e,xc)}lookAt(e,t,i){let r=this.elements;return vt.subVectors(e,t),vt.lengthSq()===0&&(vt.z=1),vt.normalize(),tn.crossVectors(i,vt),tn.lengthSq()===0&&(Math.abs(i.z)===1?vt.x+=1e-4:vt.z+=1e-4,vt.normalize(),tn.crossVectors(i,vt)),tn.normalize(),Ai.crossVectors(vt,tn),r[0]=tn.x,r[4]=Ai.x,r[8]=vt.x,r[1]=tn.y,r[5]=Ai.y,r[9]=vt.y,r[2]=tn.z,r[6]=Ai.z,r[10]=vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],c=i[4],a=i[8],l=i[12],h=i[1],m=i[5],d=i[9],u=i[13],p=i[2],f=i[6],b=i[10],g=i[14],x=i[3],y=i[7],B=i[11],P=i[15],N=r[0],O=r[4],R=r[8],z=r[12],q=r[1],ce=r[5],K=r[9],G=r[13],H=r[2],le=r[6],U=r[10],w=r[14],A=r[3],S=r[7],M=r[11],k=r[15];return s[0]=o*N+c*q+a*H+l*A,s[4]=o*O+c*ce+a*le+l*S,s[8]=o*R+c*K+a*U+l*M,s[12]=o*z+c*G+a*w+l*k,s[1]=h*N+m*q+d*H+u*A,s[5]=h*O+m*ce+d*le+u*S,s[9]=h*R+m*K+d*U+u*M,s[13]=h*z+m*G+d*w+u*k,s[2]=p*N+f*q+b*H+g*A,s[6]=p*O+f*ce+b*le+g*S,s[10]=p*R+f*K+b*U+g*M,s[14]=p*z+f*G+b*w+g*k,s[3]=x*N+y*q+B*H+P*A,s[7]=x*O+y*ce+B*le+P*S,s[11]=x*R+y*K+B*U+P*M,s[15]=x*z+y*G+B*w+P*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],h=e[2],m=e[6],d=e[10],u=e[14],p=e[3],f=e[7],b=e[11],g=e[15],x=a*u-l*d,y=c*u-l*m,B=c*d-a*m,P=o*u-l*h,N=o*d-a*h,O=o*m-c*h;return t*(f*x-b*y+g*B)-i*(p*x-b*P+g*N)+r*(p*y-f*P+g*O)-s*(p*B-f*N+b*O)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],c=e[9],a=e[2],l=e[6],h=e[10];return t*(o*h-c*l)-i*(s*h-c*a)+r*(s*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],h=e[8],m=e[9],d=e[10],u=e[11],p=e[12],f=e[13],b=e[14],g=e[15],x=t*c-i*o,y=t*a-r*o,B=t*l-s*o,P=i*a-r*c,N=i*l-s*c,O=r*l-s*a,R=h*f-m*p,z=h*b-d*p,q=h*g-u*p,ce=m*b-d*f,K=m*g-u*f,G=d*g-u*b,H=x*G-y*K+B*ce+P*q-N*z+O*R;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let le=1/H;return e[0]=(c*G-a*K+l*ce)*le,e[1]=(r*K-i*G-s*ce)*le,e[2]=(f*O-b*N+g*P)*le,e[3]=(d*N-m*O-u*P)*le,e[4]=(a*q-o*G-l*z)*le,e[5]=(t*G-r*q+s*z)*le,e[6]=(b*B-p*O-g*y)*le,e[7]=(h*O-d*B+u*y)*le,e[8]=(o*K-c*q+l*R)*le,e[9]=(i*q-t*K-s*R)*le,e[10]=(p*N-f*B+g*x)*le,e[11]=(m*B-h*N-u*x)*le,e[12]=(c*z-o*ce-a*R)*le,e[13]=(t*ce-i*z+r*R)*le,e[14]=(f*y-p*P-b*x)*le,e[15]=(h*P-m*y+d*x)*le,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,c=e.y,a=e.z,l=s*o,h=s*c;return this.set(l*o+i,l*c-r*a,l*a+r*c,0,l*c+r*a,h*c+i,h*a-r*o,0,l*a-r*c,h*a+r*o,s*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,c=t._z,a=t._w,l=s+s,h=o+o,m=c+c,d=s*l,u=s*h,p=s*m,f=o*h,b=o*m,g=c*m,x=a*l,y=a*h,B=a*m,P=i.x,N=i.y,O=i.z;return r[0]=(1-(f+g))*P,r[1]=(u+B)*P,r[2]=(p-y)*P,r[3]=0,r[4]=(u-B)*N,r[5]=(1-(d+g))*N,r[6]=(b+x)*N,r[7]=0,r[8]=(p+y)*O,r[9]=(b-x)*O,r[10]=(1-(d+f))*O,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Rn.set(r[0],r[1],r[2]).length(),c=Rn.set(r[4],r[5],r[6]).length(),a=Rn.set(r[8],r[9],r[10]).length();s<0&&(o=-o),It.copy(this);let l=1/o,h=1/c,m=1/a;return It.elements[0]*=l,It.elements[1]*=l,It.elements[2]*=l,It.elements[4]*=h,It.elements[5]*=h,It.elements[6]*=h,It.elements[8]*=m,It.elements[9]*=m,It.elements[10]*=m,t.setFromRotationMatrix(It),i.x=o,i.y=c,i.z=a,this}makePerspective(e,t,i,r,s,o,c=ei,a=!1){let l=this.elements,h=2*s/(t-e),m=2*s/(i-r),d=(t+e)/(t-e),u=(i+r)/(i-r),p,f;if(a)p=s/(o-s),f=o*s/(o-s);else if(c===ei)p=-(o+s)/(o-s),f=-2*o*s/(o-s);else if(c===so)p=-o/(o-s),f=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=m,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,c=ei,a=!1){let l=this.elements,h=2/(t-e),m=2/(i-r),d=-(t+e)/(t-e),u=-(i+r)/(i-r),p,f;if(a)p=1/(o-s),f=o/(o-s);else if(c===ei)p=-2/(o-s),f=-(o+s)/(o-s);else if(c===so)p=-1/(o-s),f=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=m,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rn=new He,It=new qt,bc=new He(0,0,0),xc=new He(1,1,1),tn=new He,Ai=new He,vt=new He,uo=new qt,ho=new rn,Di=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],c=r[8],a=r[1],l=r[5],h=r[9],m=r[2],d=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,u),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-Ie(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(c,u));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ho.setFromEuler(this),this.setFromQuaternion(ho,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Ni=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_c=0,fo=new He,In=new rn,Wt=new qt,Ti=new He,$n=new He,vc=new He,Mc=new rn,po=new He(1,0,0),mo=new He(0,1,0),go=new He(0,0,1),bo={type:"added"},yc={type:"removed"},Ln={type:"childadded",child:null},Mr={type:"childremoved",child:null},ni=class n extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_c++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new He,t=new Di,i=new rn,r=new He(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qt},normalMatrix:{value:new Ae}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ni,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return In.setFromAxisAngle(e,t),this.quaternion.multiply(In),this}rotateOnWorldAxis(e,t){return In.setFromAxisAngle(e,t),this.quaternion.premultiply(In),this}rotateX(e){return this.rotateOnAxis(po,e)}rotateY(e){return this.rotateOnAxis(mo,e)}rotateZ(e){return this.rotateOnAxis(go,e)}translateOnAxis(e,t){return fo.copy(e).applyQuaternion(this.quaternion),this.position.add(fo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(po,e)}translateY(e){return this.translateOnAxis(mo,e)}translateZ(e){return this.translateOnAxis(go,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wt.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ti.copy(e):Ti.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),$n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wt.lookAt($n,Ti,this.up):Wt.lookAt(Ti,$n,this.up),this.quaternion.setFromRotationMatrix(Wt),r&&(Wt.extractRotation(r.matrixWorld),In.setFromRotationMatrix(Wt),this.quaternion.premultiply(In.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bo),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yc),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bo),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,e,vc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,Mc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,h=a.length;l<h;l++){let m=a[l];s(e.shapes,m)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];r.animations.push(s(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),h=o(e.images),m=o(e.shapes),d=o(e.skeletons),u=o(e.animations),p=o(e.nodes);c.length>0&&(i.geometries=c),a.length>0&&(i.materials=a),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(c){let a=[];for(let l in c){let h=c[l];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ni.DEFAULT_UP=new He(0,1,0);ni.DEFAULT_MATRIX_AUTO_UPDATE=!0;ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var No={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nn={h:0,s:0,l:0},Ei={h:0,s:0,l:0};function yr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=St.workingColorSpace){if(e=fc(e,1),t=Ie(t,0,1),i=Ie(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=yr(o,s,e+1/3),this.g=yr(o,s,e),this.b=yr(o,s,e-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(e,t=wt){function i(s){s!==void 0&&parseFloat(s)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let i=No[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xt(e.r),this.g=Xt(e.g),this.b=Xt(e.b),this}copyLinearToSRGB(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return St.workingToColorSpace(dt.copy(this),e),Math.round(Ie(dt.r*255,0,255))*65536+Math.round(Ie(dt.g*255,0,255))*256+Math.round(Ie(dt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(dt.copy(this),t);let i=dt.r,r=dt.g,s=dt.b,o=Math.max(i,r,s),c=Math.min(i,r,s),a,l,h=(c+o)/2;if(c===o)a=0,l=0;else{let m=o-c;switch(l=h<=.5?m/(o+c):m/(2-o-c),o){case i:a=(r-s)/m+(r<s?6:0);break;case r:a=(s-i)/m+2;break;case s:a=(i-r)/m+4;break}a/=6}return e.h=a,e.s=l,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(dt.copy(this),t),e.r=dt.r,e.g=dt.g,e.b=dt.b,e}getStyle(e=wt){St.workingToColorSpace(dt.copy(this),e);let t=dt.r,i=dt.g,r=dt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(nn),this.setHSL(nn.h+e,nn.s+t,nn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(nn),e.getHSL(Ei);let i=gr(nn.h,Ei.h,t),r=gr(nn.s,Ei.s,t),s=gr(nn.l,Ei.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dt=new rt;rt.NAMES=No;function Oo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(xo(r))r.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(xo(r[0])){let s=[];for(let o=0,c=r.length;o<c;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function gt(n){let e={};for(let t=0;t<n.length;t++){let i=Oo(n[t]);for(let r in i)e[r]=i[r]}return e}function xo(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Dn(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Pi(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var pn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let c=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(i=2,s=c);for(let a=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let c=i+o>>>1;e<t[c]?o=c:i=c+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zr=class extends pn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:no,endingEnd:no}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,c=r[s],a=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case io:s=e,c=2*t-i;break;case ro:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=i}if(a===void 0)switch(this.getSettings_().endingEnd){case io:o=e,a=2*i-t;break;case ro:o=1,a=i+r[1]-r[0];break;default:o=e-1,a=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-t)/(r-t),f=p*p,b=f*p,g=-d*b+2*d*f-d*p,x=(1+d)*b+(-1.5-2*d)*f+(-.5+d)*p+1,y=(-1-u)*b+(1.5+u)*f+.5*p,B=u*b-u*f;for(let P=0;P!==c;++P)s[P]=g*o[h+P]+x*o[l+P]+y*o[a+P]+B*o[m+P];return s}},Vr=class extends pn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,h=(i-t)/(r-t),m=1-h;for(let d=0;d!==c;++d)s[d]=o[l+d]*m+o[a+d]*h;return s}},Gr=class extends pn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Hr=class extends pn{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,h=this.inTangents,m=this.outTangents;if(!h||!m){let p=(i-t)/(r-t),f=1-p;for(let b=0;b!==c;++b)s[b]=o[l+b]*f+o[a+b]*p;return s}let d=c*2,u=e-1;for(let p=0;p!==c;++p){let f=o[l+p],b=o[a+p],g=u*d+p*2,x=m[g],y=m[g+1],B=e*d+p*2,P=h[B],N=h[B+1],O=wc(i,t,x,P,r);s[p]=Uo(O,f,y,N,b)}return s}};function Uo(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function Sc(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function wc(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let c=Uo(s,e,t,i,r)-n;if(Math.abs(c)<1e-10)break;let a=Sc(s,e,t,i,r);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-c/a))}return s}var At=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dn(t,this.TimeBufferType),this.values=Dn(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Dn(e.times,Array),values:Dn(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Pi(e.settings)&&(i.settings={inTangents:Dn(e.settings.inTangents,Array),outTangents:Dn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ii:t=this.InterpolantFactoryMethodDiscrete;break;case Dr:t=this.InterpolantFactoryMethodLinear;break;case mr:t=this.InterpolantFactoryMethodSmooth;break;case to:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ft("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ii;case this.InterpolantFactoryMethodLinear:return Dr;case this.InterpolantFactoryMethodSmooth:return mr;case this.InterpolantFactoryMethodBezier:return to}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Pi(this.settings)&&(_o(this.settings.inTangents,e),_o(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Pi(this.settings)&&(vo(this.settings.inTangents,e),vo(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=i[c];if(typeof a=="number"&&isNaN(a)){it("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){it("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(r!==void 0&&uc(r))for(let c=0,a=r.length;c!==a;++c){let l=r[c];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===mr,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],h=e[c+1];if(l!==h&&(c!==1||l!==e[0]))if(r)a=!0;else{let m=c*i,d=m-i,u=m+i;for(let p=0;p!==i;++p){let f=t[m+p];if(f!==t[d+p]||f!==t[u+p]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let m=c*i,d=o*i;for(let u=0;u!==i;++u)t[d+u]=t[m+u]}++o}}if(s>0){e[o]=e[s];for(let c=s*i,a=o*i,l=0;l!==i;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Pi(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function _o(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function vo(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}At.prototype.ValueTypeName="";At.prototype.TimeBufferType=Float32Array;At.prototype.ValueBufferType=Float32Array;At.prototype.DefaultInterpolation=Dr;var mn=class extends At{constructor(e,t,i){super(e,t,i)}};mn.prototype.ValueTypeName="bool";mn.prototype.ValueBufferType=Array;mn.prototype.DefaultInterpolation=Ii;mn.prototype.InterpolantFactoryMethodLinear=void 0;mn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends At{constructor(e,t,i,r){super(e,t,i,r)}};Wr.prototype.ValueTypeName="color";var Xr=class extends At{constructor(e,t,i,r){super(e,t,i,r)}};Xr.prototype.ValueTypeName="number";var qr=class extends pn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(i-t)/(r-t),l=e*c;for(let h=l+c;l!==h;l+=4)rn.slerpFlat(s,0,o,l-c,o,l,a);return s}},Oi=class extends At{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new qr(this.times,this.values,this.getValueSize(),e)}};Oi.prototype.ValueTypeName="quaternion";Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var gn=class extends At{constructor(e,t,i){super(e,t,i)}};gn.prototype.ValueTypeName="string";gn.prototype.ValueBufferType=Array;gn.prototype.DefaultInterpolation=Ii;gn.prototype.InterpolantFactoryMethodLinear=void 0;gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends At{constructor(e,t,i,r){super(e,t,i,r)}};Yr.prototype.ValueTypeName="vector";var Zr=class{constructor(e,t,i){let r=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){c++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,m){return l.push(h,m),this},this.removeHandler=function(h){let m=l.indexOf(h);return m!==-1&&l.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=l.length;m<d;m+=2){let u=l[m],p=l[m+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ac=new Zr,Jr=class{constructor(e){this.manager=e!==void 0?e:Ac,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var os="\\[\\]\\.:\\/",Tc=new RegExp("["+os+"]","g"),as="[^"+os+"]",Ec="[^"+os.replace("\\.","")+"]",Pc=/((?:WC+[\/:])*)/.source.replace("WC",as),Cc=/(WCOD+)?/.source.replace("WCOD",Ec),Rc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",as),Ic=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",as),Lc=new RegExp("^"+Pc+Cc+Rc+Ic+"$"),Dc=["material","materials","bones","map"],Kr=class{constructor(e,t,i){let r=i||Ze.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ze=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tc,"")}static parseTrackName(e){let t=Lc.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Dc.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let a=i(c.children);if(a)return a}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Kr;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gf=new Float32Array(1);var Mo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Nc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Oc=`#ifdef USE_ALPHAHASH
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
#endif`,Uc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zc=`#ifdef USE_AOMAP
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
#endif`,Vc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gc=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Hc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yc=`#ifdef USE_IRIDESCENCE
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
#endif`,Zc=`#ifdef USE_BUMPMAP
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
#endif`,Jc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$c=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,el=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,il=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,rl=`vec3 transformedNormal = objectNormal;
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
#endif`,sl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ol=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,al=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ll="gl_FragColor = linearToOutputTexel( gl_FragColor );",ul=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,dl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fl=`#ifdef USE_ENVMAP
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
#endif`,pl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ml=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_l=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vl=`#ifdef USE_GRADIENTMAP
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
}`,Ml=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wl=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Al=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,El=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rl=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Il=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ll=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dl=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ol=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ul=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hl=`#if defined( USE_POINTS_UV )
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
#endif`,Wl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ql=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yl=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jl=`#ifdef USE_MORPHTARGETS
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
#endif`,Kl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$l=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ql=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nu=`#ifdef USE_NORMALMAP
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
#endif`,iu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ru=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,su=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ou=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,au=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,lu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,du=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,bu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,xu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,_u=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vu=`#ifdef USE_SKINNING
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
#endif`,Mu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yu=`#ifdef USE_SKINNING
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
#endif`,Su=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Au=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eu=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pu=`#ifdef USE_TRANSMISSION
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
#endif`,Cu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Ru=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Iu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Lu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Du=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nu=`uniform sampler2D t2D;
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
}`,Ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uu=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ku=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bu=`#include <common>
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
}`,zu=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vu=`#define DISTANCE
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
}`,Gu=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Hu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xu=`uniform float scale;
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
}`,qu=`uniform vec3 diffuse;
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
}`,Yu=`#include <common>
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
}`,Zu=`uniform vec3 diffuse;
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
}`,Ju=`#define LAMBERT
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
}`,Ku=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ju=`#define MATCAP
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
}`,$u=`#define MATCAP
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
}`,Qu=`#define NORMAL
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
}`,eh=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,th=`#define PHONG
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
}`,nh=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ih=`#define STANDARD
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
}`,rh=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,sh=`#define TOON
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
}`,oh=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ah=`uniform float size;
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
}`,ch=`uniform vec3 diffuse;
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
}`,lh=`#include <common>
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
}`,uh=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,hh=`uniform float rotation;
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
}`,dh=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:Nc,alphahash_pars_fragment:Oc,alphamap_fragment:Uc,alphamap_pars_fragment:kc,alphatest_fragment:Fc,alphatest_pars_fragment:Bc,aomap_fragment:zc,aomap_pars_fragment:Vc,batching_pars_vertex:Gc,batching_vertex:Hc,begin_vertex:Wc,beginnormal_vertex:Xc,bsdfs:qc,iridescence_fragment:Yc,bumpmap_pars_fragment:Zc,clipping_planes_fragment:Jc,clipping_planes_pars_fragment:Kc,clipping_planes_pars_vertex:jc,clipping_planes_vertex:$c,color_fragment:Qc,color_pars_fragment:el,color_pars_vertex:tl,color_vertex:nl,common:il,defaultnormal_vertex:rl,displacementmap_pars_vertex:sl,displacementmap_vertex:ol,emissivemap_fragment:al,emissivemap_pars_fragment:cl,colorspace_fragment:ll,colorspace_pars_fragment:ul,envmap_fragment:hl,envmap_common_pars_fragment:dl,envmap_pars_fragment:fl,envmap_pars_vertex:pl,envmap_physical_pars_fragment:Al,envmap_vertex:ml,fog_vertex:gl,fog_pars_vertex:bl,fog_fragment:xl,fog_pars_fragment:_l,gradientmap_pars_fragment:vl,lightmap_pars_fragment:Ml,lights_lambert_fragment:yl,lights_lambert_pars_fragment:Sl,lights_pars_begin:wl,lights_toon_fragment:Tl,lights_toon_pars_fragment:El,lights_phong_fragment:Pl,lights_phong_pars_fragment:Cl,lights_physical_fragment:Rl,lights_physical_pars_fragment:Il,lights_fragment_begin:Ll,lights_fragment_maps:Dl,lights_fragment_end:Nl,lightprobes_pars_fragment:Ol,logdepthbuf_fragment:Ul,logdepthbuf_pars_fragment:kl,logdepthbuf_pars_vertex:Fl,logdepthbuf_vertex:Bl,map_fragment:zl,map_pars_fragment:Vl,map_particle_fragment:Gl,map_particle_pars_fragment:Hl,metalnessmap_fragment:Wl,metalnessmap_pars_fragment:Xl,morphinstance_vertex:ql,morphcolor_vertex:Yl,morphnormal_vertex:Zl,morphtarget_pars_vertex:Jl,morphtarget_vertex:Kl,normal_fragment_begin:jl,normal_fragment_maps:$l,normal_pars_fragment:Ql,normal_pars_vertex:eu,normal_vertex:tu,normalmap_pars_fragment:nu,clearcoat_normal_fragment_begin:iu,clearcoat_normal_fragment_maps:ru,clearcoat_pars_fragment:su,iridescence_pars_fragment:ou,opaque_fragment:au,packing:cu,premultiplied_alpha_fragment:lu,project_vertex:uu,dithering_fragment:hu,dithering_pars_fragment:du,roughnessmap_fragment:fu,roughnessmap_pars_fragment:pu,shadowmap_pars_fragment:mu,shadowmap_pars_vertex:gu,shadowmap_vertex:bu,shadowmask_pars_fragment:xu,skinbase_vertex:_u,skinning_pars_vertex:vu,skinning_vertex:Mu,skinnormal_vertex:yu,specularmap_fragment:Su,specularmap_pars_fragment:wu,tonemapping_fragment:Au,tonemapping_pars_fragment:Tu,transmission_fragment:Eu,transmission_pars_fragment:Pu,uv_pars_fragment:Cu,uv_pars_vertex:Ru,uv_vertex:Iu,worldpos_vertex:Lu,background_vert:Du,background_frag:Nu,backgroundCube_vert:Ou,backgroundCube_frag:Uu,cube_vert:ku,cube_frag:Fu,depth_vert:Bu,depth_frag:zu,distance_vert:Vu,distance_frag:Gu,equirect_vert:Hu,equirect_frag:Wu,linedashed_vert:Xu,linedashed_frag:qu,meshbasic_vert:Yu,meshbasic_frag:Zu,meshlambert_vert:Ju,meshlambert_frag:Ku,meshmatcap_vert:ju,meshmatcap_frag:$u,meshnormal_vert:Qu,meshnormal_frag:eh,meshphong_vert:th,meshphong_frag:nh,meshphysical_vert:ih,meshphysical_frag:rh,meshtoon_vert:sh,meshtoon_frag:oh,points_vert:ah,points_frag:ch,shadow_vert:lh,shadow_frag:uh,sprite_vert:hh,sprite_frag:dh},ue={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},ko={basic:{uniforms:gt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:gt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:gt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:gt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:gt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new rt(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:gt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:gt([ue.points,ue.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:gt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:gt([ue.common,ue.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:gt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:gt([ue.sprite,ue.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:gt([ue.common,ue.displacementmap,{referencePosition:{value:new He},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:gt([ue.lights,ue.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};ko.physical={uniforms:gt([ko.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var fh=new Ae;fh.set(-1,0,0,0,1,0,0,0,1);var nm={[jr]:"LINEAR_TONE_MAPPING",[$r]:"REINHARD_TONE_MAPPING",[Qr]:"CINEON_TONE_MAPPING",[es]:"ACES_FILMIC_TONE_MAPPING",[ns]:"AGX_TONE_MAPPING",[is]:"NEUTRAL_TONE_MAPPING",[ts]:"CUSTOM_TONE_MAPPING"};var im=new Float32Array(16),rm=new Float32Array(9),sm=new Float32Array(4);var om={[jr]:"Linear",[$r]:"Reinhard",[Qr]:"Cineon",[es]:"ACESFilmic",[ns]:"AgX",[is]:"Neutral",[ts]:"Custom"};var am={[yo]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};var cm={[Po]:"ENVMAP_MODE_REFRACTION"};var lm={[wo]:"ENVMAP_BLENDING_MULTIPLY",[Ao]:"ENVMAP_BLENDING_MIX",[To]:"ENVMAP_BLENDING_ADD"};var ph=new Ae;ph.set(-1,0,0,0,1,0,0,0,1);var um=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var bn=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],ii=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Tt=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],zo=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],ls=n=>Math.sqrt(zo(n,n)),Vo=n=>{let e=ls(n)||1;return Tt(n,1/e)},Bo=(n,e,t)=>[L(n[0],e[0],t),L(n[1],e[1],t),L(n[2],e[2],t)];var mh=(n,e,t)=>{let i=t.R,r=t.hy;switch(n){case"rosto":return[e*.62*i,r+.3*i,.55*i];case"olhos":return[e*.3*i,r+.22*i,.95*i];case"boca":return[e*.16*i,r+.56*i,.98*i];case"queixo":return[e*.05*i,r+1.08*i,.6*i];case"testa":return[e*.2*i,r-.5*i,.85*i];case"cabeca":return[e*.72*i,r-.72*i,-.05*i];case"nuca":return[e*.35*i,r-.05*i,-.98*i];case"orelha":return[e*1.02*i,r+.05*i,0];case"peito":return[e*10,t.shY+64,70];case"coracao":return[-e*34,t.shY+70,72];case"barriga":return[e*36,t.waistY-6,70];case"quadril":return[e*(t.HW+4),t.hipY-22,6];case"bolso":return[e*(t.HW-6),t.hipY+30,34];case"frente":return[e*26,t.shY+104,120];case"costas":return[e*20,t.waistY+16,-74];case"ombroOposto":return[-e*t.ombroX*.9,t.shY+26,52];case"nariz":return[e*.04*i,r+.3*i,1.02*i];case"bochecha":return[e*.6*i,r+.5*i,.8*i];case"pescoco":return[e*.5*i,r+1.16*i,.2*i];case"bracoOposto":return[-e*(t.ombroX+12),t.ombroY+t.braco*.86,40];case"pulsoOposto":return[-e*34,t.shY+150,92]}},gh={nariz:[.05,.12,.95],boca:[.14,.5,.95],olhos:[.36,.06,.95],testa:[.25,-.45,.9],queixo:[.06,.96,.9],bochecha:[.62,.42,.85],rosto:[.7,.2,.8],cabeca:[.66,-.78,.4],orelha:[.98,.12,.4],nuca:[.95,.72,.3],pescoco:[.66,1.1,.5]},bh=(n,e,t)=>{let i=gh[n];if(!i||t.cabT===void 0)return null;let r=t.cabRot??0,s=e*i[0]*t.R+t.cabT*t.R*.37,o=(i[1]-1)*t.R,c=s*Math.cos(r)-o*Math.sin(r),a=t.hy+t.R+s*Math.sin(r)+o*Math.cos(r),l=i[2]*t.R,h=Math.cos(t.psi),m=Math.sin(t.psi);return[c*h-l*m,a,c*m+l*h]},xh=(n,e)=>{switch(n){case"cabeca":case"nuca":case"orelha":return[e,.15,-.35];case"testa":case"olhos":case"rosto":case"boca":case"queixo":case"nariz":case"bochecha":return[e*.3,1,.55];case"quadril":case"costas":return[e,.35,-.6];case"coracao":case"ombroOposto":return[e*.5,1,.2];default:return[e*.65,1,-.45]}},ri=(n,e,t,i,r)=>{let s=ii(e,n),o=ls(s),c=J(o,Math.abs(t-i)+1,(t+i)*.995),a=o>1e-6?Tt(s,1/o):[0,1,0],l=(t*t-i*i+c*c)/(2*c),h=Math.sqrt(Math.max(0,t*t-l*l)),m=ii(r,Tt(a,zo(r,a)));ls(m)<1e-6&&(m=[0,0,1]),m=Vo(m);let d=bn(bn(n,Tt(a,l)),Tt(m,h)),u=bn(n,Tt(a,c));return{E:d,W:u}},Ui=(n,e,t)=>[n*Math.sin(ne(e))*Math.cos(ne(t)),Math.cos(ne(e))*Math.cos(ne(t)),Math.sin(ne(t))],cs=(n,e)=>{let t=Math.cos(e.psi),i=Math.sin(e.psi);return{p:[e.eixo(n[1])+n[0]*t+n[2]*i,n[1]],d:-n[0]*i+n[2]*t}},Go=(n,e,t,i,r,s)=>{let o=[n*s.ombroX,s.ombroY,s.ombroZ],c=t??[0,0];if(!t){let f=Ui(n,e[0],0),b=Ui(n,e[0]+e[1],0),g=bn(bn(o,Tt(f,s.braco)),Tt(b,s.antebraco));g[1]>s.shY-20&&g[1]<s.hipY+40&&Math.abs(g[0])<s.ombroX+4&&e[1]<-30&&(c=[26,6])}let a=Ui(n,e[0],c[0]),l=Ui(n,e[0]+e[1],c[1]),h=bn(o,Tt(a,s.braco)),m=bn(h,Tt(l,s.antebraco));if(i&&r>.001){let f=mh(i.em,n,s),b=[f[0]+n*(i.dx??0),f[1]+(i.dy??0),f[2]+(i.dz??0)],g=Bo(ii(h,o),Tt(i.ponta&&i.em==="testa"?[n,.25,.15]:i.ponta&&i.em==="pescoco"?[n,.7,.2]:xh(i.em,n),60),J(r,0,1));if(i.ponta){let y=bh(i.em,n,s),B=y?[y[0]+n*(i.dx??0),y[1]+(i.dy??0),y[2]]:[...b],P=ri(o,B,s.braco,s.antebraco,g);for(let N=0;N<6;N++){let O=Vo(ii(P.W,P.E)),R=ii(B,Tt(O,i.ponta));P=ri(o,R,s.braco,s.antebraco,g)}b[0]=P.W[0],b[1]=P.W[1],b[2]=P.W[2]}let x=ri(o,Bo(m,b,J(r,0,1)),s.braco,s.antebraco,g);h=x.E,m=x.W}let d=cs(o,s),u=cs(h,s),p=cs(m,s);return{S:d.p,E:u.p,W:p.p,dS:d.d,dE:u.d,dW:p.d,S3:o,E3:h,W3:m}},Ho=(n,e,t,i,r)=>{let c=Math.hypot(n.W[0]-r[0],n.W[1]-r[1])<i.R*1.4&&(n.dW>.18*i.R||n.W[1]<i.hy-.78*i.R),a=e!==t?n.dE<-60?0:1:Math.max(n.dE,n.dS)>-26?1:0,l=c?2:e!==t?n.dW<-40?0:1:n.dW>-26||n.dE>-6?1:0;return{cima:a,baixo:l}};var us=1.45,si=(n,e,t)=>[L(n.cx+n.s*e,n.cx+n.h*(n.meia+62),n.at),t],Un=(n,e=0)=>[L(n.S[0]-n.s*34,n.cx+n.h*(n.meia+74),n.at),n.S[1]+n.braco*.8+e],_h=(n,e)=>J((Math.abs(n)-Math.PI/2)*-e,-.5,.5)*.5,Dt={xicara:{nome:"gancho na al\xE7a: dois dedos na al\xE7a, polegar em cima",dedos:[.95,.95,1,1],polegar:.8,frente:26,dx:33,dy:4,postura:n=>Un(n)},copo:{nome:"cilindro: quatro dedos de um lado, polegar do outro",dedos:[.72,.76,.8,.84],polegar:.75,frente:32,dy:-6,postura:n=>Un(n)},garrafa:{nome:"cilindro, perto do ombro da garrafa",dedos:[.76,.8,.84,.88],polegar:.8,frente:32,dy:18,ang:(n,e)=>_h(n,e),postura:n=>Un(n,8)},celular:{nome:"base do aparelho na palma, dedos na borda, polegar livre na tela",dedos:[.5,.56,.62,.7],polegar:.25,frente:34,dy:-24,ang:(n,e,t,i)=>-e*.1*(1-i.at)+i.h*.3*i.at,postura:n=>si(n,34,n.shY+100)},livro:{nome:"aberto: a m\xE3o apoia a lombada por baixo, polegar na dobra",dedos:[.12,.1,.14,.3],polegar:.6,frente:30,dy:-40,ang:(n,e,t,i)=>i.h*.22*i.at,postura:n=>si(n,44,n.shY+138),outra:n=>[-n.s*24*(1-n.at),26]},sacola:{nome:"gancho: dedos dobrados na al\xE7a, bra\xE7o reto, peso para baixo",dedos:[.96,.96,.96,.96],polegar:.7,palma:"corpo",frente:42,dy:10},chaves:{nome:"pin\xE7a lateral: a chave entre o polegar e o lado do indicador",dedos:[.82,.95,1,1],polegar:.75,frente:44,dy:-8,postura:n=>Un(n)},caneta:{nome:"trip\xE9: polegar, indicador e m\xE9dio; anelar e mindinho recolhidos",dedos:[.5,.62,.9,.95],polegar:.75,frente:46,dy:-18,ang:(n,e)=>e*.62,postura:n=>Un(n,10)},microfone:{nome:"no meio do cabo, longe da tela, inclinado para a boca",dedos:[.86,.9,.94,.96],polegar:.85,frente:32,ang:(n,e,t,i)=>{let r=[i.cab[0]+i.h*i.R*.5*i.at,i.cab[1]+i.R*.56];return J(Math.atan2(t[0]-r[0],t[1]-r[1]),-.75,.75)},postura:n=>[L(n.cab[0]+n.s*74,n.cab[0]+n.h*(n.R+62),n.at),n.cab[1]+n.R*L(2.3,1.95,n.at)]},folha:{nome:"pin\xE7a na borda: polegar na frente, dedos esticados atr\xE1s",dedos:[.22,.26,.34,.45],polegar:.55,frente:40,dx:-8,dy:-48,ang:(n,e,t,i)=>i.h*.22*i.at,postura:n=>si(n,50,n.shY+152),outra:n=>[-n.s*24*(1-n.at),62]},pao:{nome:"embaixo e em volta, perto da boca",dedos:[.55,.6,.64,.7],polegar:.5,frente:46,dy:-8,postura:n=>si(n,46,n.shY+64)},moeda:{nome:"pin\xE7a de ponta: s\xF3 polegar e indicador",dedos:[.5,.34,.3,.34],polegar:.8,frente:56,dy:-14,postura:n=>Un(n,-20)},guardaChuva:{nome:"cilindro na altura do peito, cabo de p\xE9 ao lado da cabe\xE7a, pano por cima dela",dedos:[.92,.95,.97,1],polegar:.9,frente:30,ang:(n,e,t,i)=>J((t[0]-i.cab[0])/560,-.2,.2),postura:n=>[L(n.S[0]+n.s*14,n.cab[0]+n.h*(n.R+34),n.at),n.shY+84]},controle:{nome:"duas m\xE3os nas pontas, polegares em cima",dedos:[.72,.8,.86,.9],polegar:.35,frente:34,dx:40,dy:0,postura:n=>si(n,62,n.shY+150),outra:n=>[-n.s*34*(1-n.at),2]},lupa:{nome:"cabo na m\xE3o e indicador esticado, lente na altura do olho",dedos:[.45,.88,.94,.97],polegar:.75,frente:32,dy:12,ang:(n,e)=>-e*.28,postura:n=>[L(n.cx+n.s*64,n.cx+n.h*(n.meia+96),n.at),n.shY+L(138,96,n.at)]},vassoura:{nome:"duas m\xE3os no cabo: uma perto da ponta, a outra uns 40 cm abaixo",dedos:[.93,.95,.97,1],polegar:.9,frente:30,ang:(n,e,t,i)=>{let r=L(i.cx+i.s*168,i.cx+i.h*215,i.at);return Math.atan2(r-t[0],i.chao-t[1])},postura:n=>[L(n.cx+n.s*52,n.cx+n.h*(n.meia+36),n.at),n.shY+82],outra:()=>[0,92]}},Wo=n=>!!n&&!!Dt[n]?.postura,ki=(n,e)=>e.at>.3?n*e.h<-.6?-e.h:e.h:Math.abs(n)>.12?Math.sign(n):-e.s,oi=(n,e,t,i)=>{let r=Dt[n],s=te(e,r.frente,t),o=Math.sin(t),c=ki(o,i),a=[s[0]+(r.dx??0)*c,s[1]+(r.dy??0)];return{C:a,ang:r.ang?r.ang(t,c,a,i):0}},hs=(n,e,t)=>{let i=Math.cos(e),r=Math.sin(e),s=t[0]*us,o=t[1]*us;return[n[0]+s*i+o*r,n[1]+o*i-s*r]},ds=(n,e,t,i,r,s,o={})=>{let c=o.at??0,a=(f,b)=>hs(t,i,[f,b]),l=f=>f.map(([b,g])=>a(b,g)),h=L(1,.3,c);if(e==="celular"){let f=13*h+2,b=(x,y,B)=>V(x,y,Math.min(6,f*.6),6,0,5,B,B+90),g=f-Math.min(6,f*.6);if(I(n,l([...b(g,-24,270),...b(g,24,0),...b(-g,24,90),...b(-g,-24,180)]),o.cor??"#2b2f3a",s,{rim:3}),c<.6){let x=a(-r*(g-3),-22);n.poly(V(x[0],x[1],7*h,7),"#0d1017",0),n.poly(V(x[0],x[1],3*h,3),"#7fb6e6",0)}return}if(e==="livro"){let f=o.cor??"#c5283d",b=40*L(1,.42,c),g=5*(1-c)+3;for(let x of[-1,1])I(n,l([[0,-30],[x*b,-30-g],[x*b,28-g],[0,30]]),x>0?f:Z(f,[.9,.88,.92]),s,{rim:2.5});for(let x of[-1,1])v(n,l([[x*3,-31],[x*(b-1),-32-g]]),4,"#f8f4ea");v(n,l([[0,-30],[0,30]]),5,Z(f,[.66,.6,.68])),c<.5&&v(n,l([[r*12,-14],[r*30,-15]]),3.5,"#f8e2b0");return}if(e==="folha"){let f=32*L(1,.4,c);I(n,l([[-f,-42],[f,-42],[f,42],[-f,42]]),o.cor??"#fbf8f0",s,{rim:2});for(let b=0;b<4;b++)v(n,l([[-f*.7,-26+b*13],[f*(b===3?.1:.7),-26+b*13]]),2,"#b9c0cc");return}if(e==="xicara"){let f=o.cor??"#f4f1ea";v(n,l(V(-r*21,-8,11,12,0,24)),7,Z(f,[.78,.78,.86])),v(n,l(V(-r*21,-8,11,12,0,24)),4,Z(f,[.93,.93,.96])),I(n,l([[-19,-26],[19,-26],[17,10],...C([14,15],[0,18],[-14,15],4),[-17,10]]),f,s,{rim:2.5}),n.poly(l(V(0,-26,19,4.5)),"#5a3420",0);for(let b=0;b<2;b++){let g=((o.fase??0)*.7+b/2)%1;n.g.save(),n.g.globalAlpha=.5*(1-g),v(n,l(C([-4+b*8,-32-g*30],[2+b*8,-42-g*30],[-4+b*8,-52-g*30],5)),4,"#ffffff"),n.g.restore()}return}if(e==="chaves"){let f=(g,x)=>{let y=a(...g),B=a(...x);v(n,[y,B],6,"#b98a1e"),v(n,[y,B],3.4,"#e6bd4a")},b=Math.sin((o.fase??0)*6)*3;f([-r*6,0],[r*22,0]),f([r*14,1],[r*14,6]),f([r*20,1],[r*20,6]),v(n,l(V(-r*8,9,8,8,0,18)),3.4,"#8a93a3"),f([-r*11,16],[-r*14+b,38]),f([-r*6,16],[-r*2+b,36]);return}if(e==="vassoura"){let f=o.chao?(o.chao-t[1])/(us*Math.max(.4,Math.cos(i))):170,b=f-44;v(n,l([[0,-34],[0,b+6]]),11,"#8a5a2e"),v(n,l([[-1,-34],[-1,b+6]]),5,"#b98350"),I(n,l([[-12,b],[12,b],[26,f],[-26,f]]),o.cor??"#e9c46a",s,{rim:2.5}),v(n,l([[-14,b+7],[14,b+7]]),4,"#c5283d");for(let g=-2;g<=2;g++)v(n,l([[g*5,b+12],[g*10,f-3]]),2,"#b8933a");return}if(e==="guardaChuva"){let f=o.cor??"#c5283d";v(n,l([[0,14],[0,-250]]),8,"#3b3f52"),v(n,l(C([0,14],[0,30],[-r*12,28],6)),9,"#8a5a2e"),I(n,l([[-96,-220],...C([-64,-276],[0,-294],[64,-276],12),[96,-220],...C([64,-230],[48,-216],[32,-230],3),...C([16,-220],[0,-232],[-16,-220],3),...C([-32,-230],[-48,-216],[-64,-230],3)]),f,s,{rim:4});for(let b of[-32,0,32])v(n,l(C([b,-227],[b*.8,-262],[0,-286],6)),2.5,Z(f,[.72,.68,.76]));return}let m=n,[d,u]=n.P(t[0],t[1]),p=m.rot;m.rot=null,n.g.save(),n.g.translate(d,u),n.g.rotate(-i),n.g.translate(-d,-u),jn(n,e,[d,u-22],0,-r,s,o.cor,o.fase??0),n.g.restore(),m.rot=p};var We=.00205;var Fi={x:0,y:0,z:0,giro:0,torcao:0,frente:0,lado:0,cabGiro:0,cabFrente:0,cabLado:0,lx:24,ly:-274,lz:18,rx:24,ry:-274,rz:18,lPunho:.3,rPunho:.3,lPalma:0,rPalma:0,lAponta:0,rAponta:0,lTam:1,rTam:1,lQuebra:0,rQuebra:0,peL:0,peR:0,lAbre:46,rAbre:46,lFrente:0,rFrente:0,lSobe:0,rSobe:0,pisca:0,olho:1,olhaX:0,olhaY:0,sobrDentro:0,sobrFora:0,sobrSobe:-3,sorriso:.6,boca:0,dentes:0},xn=n=>n*n*(3-2*n);var _n=n=>{let e=[...n].sort((r,s)=>r[0]-s[0]||r[1]-s[1]),t=(r,s,o)=>(s[0]-r[0])*(o[1]-r[1])-(s[1]-r[1])*(o[0]-r[0]),i=r=>{let s=[];for(let o of r){for(;s.length>1&&t(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return s.pop(),s};return[...i(e),...i(e.reverse())]},vn=(n,e,t,i,r=28)=>Array.from({length:r},(s,o)=>[n+Math.cos(o/r*2*Math.PI)*t,e+Math.sin(o/r*2*Math.PI)*i]);var vh=(n,e)=>{let t=Math.abs(n),i=(r,s)=>s*(1-Math.abs((n/r%2+2)%2-1));return e==="cachos"?t<52?30:t<78?L(30,-6,xn((t-52)/26)):t<112?L(-6,-36,xn((t-92)/20<0?0:(t-92)/20)):-40:e==="coque"?t<60?L(40,26,(t/60)**2):t<84?L(26,-6,xn((t-60)/24)):t<104?-4:t<124?L(-4,-34,xn((t-104)/20)):-36:t<58?27+i(17,11):t<70?L(27,-4,xn((t-58)/12)):t<84?L(-4,-22,(t-70)/14):t<100?L(-22,-6,xn((t-84)/16)):t<116?L(-6,-44,xn((t-100)/16)):-46-i(13,8)},Tm=(()=>{let e=[];for(let t=0;t<135;t++){let i=1-(t+.5)/135*2,r=t*137.508%360-180,s=Math.asin(i)*180/Math.PI,o=Math.abs(Math.sin(t*12.9898)*43758.5453)%1;s>=vh(r,"cachos")+(Math.abs(r)<60?13:5)&&e.push({la:s,lo:r,r:15.5+4.5*o,v:o*360})}return e})();var Mn=(n=0,e=0,t=0)=>new He(n,e,t);var Mt=(n,e)=>{let t=Math.cos(n.luz),i=Math.sin(n.luz),r=[],s=[],o=[];for(let c of e){let a=c.map(([l,h])=>[n.pj(l),h]);for(let l=0;l<a.length-1;l++){let h=(m,d)=>_n([a[l],a[l+1]].flatMap(([u,p])=>vn(u.x+t*d*p*u.k,u.y+i*d*p*u.k,p*m*u.k,p*m*u.k,18)));r.push(h(1,0)),s.push(h(.9,.34)),o.push(h(.34,.52))}}return{pol:r,claro:s,brilho:o}},Nt=n=>{let e=new Path2D;for(let t of n)t.forEach(([i,r],s)=>s?e.lineTo(i,r):e.moveTo(i,r)),e.closePath();return e},Zt=(n,e,t,i,r)=>{let s=n.g.createRadialGradient(e.x,e.y,t*e.k,e.x,e.y,i*e.k);return s.addColorStop(0,r+"00"),s.addColorStop(1,r+"ff"),s},Yt=(n,e,t={})=>{let{g:i,K:r}=n,s=(t.fio??2.6)*r,o=Nt(e.flatMap(c=>c.pol));i.save(),i.lineJoin="round",i.lineCap="round",t.sombra!==!1&&(i.save(),i.shadowColor="rgba(14,10,30,0.34)",i.shadowBlur=11,i.shadowOffsetY=6,i.fillStyle=Ye(e[0].cor),i.fill(o),i.restore());for(let c of e)i.strokeStyle=c.fio0??(t.parte?c.some:void 0)??Ye(c.cor),i.lineWidth=s*2,i.stroke(Nt(c.pol));e.sort((c,a)=>a.d-c.d).forEach((c,a)=>{let l=Nt(c.pol);a&&(i.strokeStyle=c.some??Ye(c.cor),i.lineWidth=s*1.7*(c.fio??1),i.stroke(l)),i.fillStyle=ct(c.cor),i.fill(l),i.save(),i.clip(l),i.fillStyle=c.cor,i.fill(Nt(c.claro)),i.globalAlpha=.2,i.fillStyle=Fe(c.cor,"#fff3df",.75),i.fill(Nt(c.brilho)),i.globalAlpha=1,i.fillStyle=Qt(i),i.fill(l),c.enfeite?.(),i.restore(),c.depois?.()}),i.restore()},kn=(n,e,t)=>{let i=Mt(n,[e]),r=Mt(n,[t]);return{pol:i.pol,claro:[...i.claro,...r.claro],brilho:[...i.brilho,...r.brilho]}},fe=(n,e,t,i,r=0)=>{let s=n.clone().lerp(e,t);return i?s.addScaledVector(i,r*We):s},Xe=(n,e)=>{let t=n.pj(e);return[t.x,t.y]},Mh=[39,43,40,32],fs=(n,e,t,i,r,s,o,c,a={})=>{let l=e.anat.musculo??.4,h=r?1:-1,m=e.anat.fem?.88:1,d=i.ombro[r],u=i.cotovelo[r],p=i.punho[r],f=(r?t.rTam:t.lTam)*(e.anat.fem?1:1.06),b=u.clone().sub(d.clone().lerp(p,.5));b.lengthSq()<1e-7&&b.copy(i.peito.Z).negate(),b.normalize();let g=(f-1)*.5+1,x=n.pj(d).d,y=n.pj(u).d,B=n.pj(p).d,P=n.cor(s,(x+y)/2,!o),N=n.cor(s,(y+B)/2,!o),O=Ye(N),R=(ve,Ue)=>(ve+Ue*l)*m,z=[o?[fe(d,u,0),R(22,8)]:[fe(d,u,.1),R(18,6)],[fe(d,u,.2,b,1),R(23,8)],[fe(d,u,.48,b,-3*l),R(20,8)],[fe(d,u,.78),R(16.5,4)],[u.clone(),R(16,2.5)]],q=[[u.clone(),R(16,2.5)],[fe(u,p,.16,b,2.5),R(18.5,5)],[fe(u,p,.34,b,2),R(18.5,5.5)],[fe(u,p,.6),R(15.5,3)*L(1,g,.5)],[fe(u,p,.86),R(12.2,1.4)*g],[p.clone(),R(11.8,1)*g]],ce=r?t.rPalma:t.lPalma,K=J(r?t.rPunho:t.lPunho,0,1.1)**1.4,G=r?t.rAponta:t.lAponta,H=ne(r?t.rQuebra:t.lQuebra),le=p.clone().sub(u).normalize(),U=a.n?a.n.clone():Mn().addScaledVector(i.peito.X,-h*(1-ce)).addScaledVector(i.peito.Y,-ce).addScaledVector(i.peito.Z,-.12*(1-ce));U.addScaledVector(le,-U.dot(le)).normalize();let w=le.clone().multiplyScalar(Math.cos(H)).addScaledVector(U,Math.sin(H)),A=U.clone().multiplyScalar(Math.cos(H)).addScaledVector(le,-Math.sin(H)),S=w.clone().cross(A).multiplyScalar(-h),M=(ve,Ue,ke)=>p.clone().addScaledVector(w,ve*f*We).addScaledVector(S,Ue*f*We).addScaledVector(A,ke*f*We),k=ve=>ve*f,Q=[p.clone(),R(11.8,1)*g],se=[[Q,[M(13,7,0),k(10.5)],[M(38,13.5,0),k(8.4)]],[Q,[M(13,-7,0),k(10.5)],[M(36,-13.5,0),k(8)]],[[M(13,7,0),k(10.5)],[M(13,-7,0),k(10.5)]],[[M(24,8,0),k(9.5)],[M(24,-8,0),k(9.5)]],[[M(38,13.5,0),k(8.4)],[M(39,4,-1),k(8.6)],[M(36,-13.5,0),k(8)]],[[M(8,8,3),k(9)],[M(22,14,5),k(9.5)]]],Me=n.pj(M(38,0,0)),ie=n.pj(u),_e=Math.hypot(Me.x-ie.x,Me.y-ie.y)/n.K,Ee=n.g.createLinearGradient(ie.x,ie.y,Me.x+.01,Me.y+.01);Ee.addColorStop(0,O+"00"),Ee.addColorStop(.24,O+"ff"),Ee.addColorStop(.86,O+"ff"),Ee.addColorStop(1,O+Math.round(255*J(1.5-_e/70,0,1)).toString(16).padStart(2,"0"));let he=A.dot(n.olho.clone().sub(p).normalize())<0,$=(ve,Ue)=>{n.g.save(),n.g.globalAlpha=ve,Ue(),n.g.restore()},de=J((d.distanceTo(p)/(d.distanceTo(u)+u.distanceTo(p)||1)-.88)*9,0,1),we=ve=>{n.g.save(),n.g.shadowColor="#ffcf4a",n.g.shadowBlur=12*n.K,v(n.p,ve.map(Ue=>Xe(n,Ue)),3.5*n.K,"#ffcf4a"),n.g.restore()},be=[{d:(x+y)/2,cor:P,...kn(n,z,[q[0],q[1]]),depois:c,fio0:a.solto?(()=>{let ve=n.pj(d),Ue=n.pj(fe(d,u,.5)),ke=n.g.createLinearGradient(ve.x,ve.y,Ue.x+.01,Ue.y);return ke.addColorStop(0,Ye(P)+"00"),ke.addColorStop(.45,Ye(P)+"00"),ke.addColorStop(.9,Ye(P)+"ff"),ke})():void 0,some:Zt(n,n.pj(u),14+12*de,30+26*de,Ye(P)),enfeite:()=>{o&&we([fe(d,u,.16),fe(d,u,.86)]),l>.3&&!o&&$(.5*l,()=>v(n.p,[Xe(n,fe(d,u,.3,b,8)),Xe(n,fe(d,u,.62,b,13))],2.6*n.K,Ye(P)))}},{d:(y+Math.min(B,Me.d))/2,cor:N,...(()=>{let ve=Mt(n,[q,...se]),Ue=Mt(n,[[z[3],z[4]]]);return{pol:ve.pol,claro:[...ve.claro,...Ue.claro],brilho:[...ve.brilho,...Ue.brilho]}})(),some:Ee,enfeite:()=>{if(o&&we([fe(u,p,.14),fe(u,p,.84)]),l>.3&&!o&&$(.45*l,()=>v(n.p,[Xe(n,fe(u,p,.14,b,-5)),Xe(n,fe(u,p,.32,b,-2)),Xe(n,fe(u,p,.5,b,1))],2.4*n.K,O)),he)for(let ve of[9.2,0,-9])v(n.p,[Xe(n,M(40,ve,-6)),Xe(n,M(33,ve*.96,-7))],2*n.K*f,ct(N));else v(n.p,[Xe(n,M(34,6,8)),Xe(n,M(22,1,9)),Xe(n,M(10,3,9))],2*n.K*f,ct(N))}}];for(let ve=0;ve<4;ve++){let Ue=a.dedos?a.dedos[ve]:ve?K:K*(1-G),ke=13.8-ve*9.2,tt=ne(ke/13.8*11*(1-Ue)),Ot=Mh[ve],Kt=w.clone().multiplyScalar(Math.cos(tt)).addScaledVector(S,Math.sin(tt)),Ut=ne(L(7+ve*3,80,Ue)),jt=Ut+ne(L(12+ve*3,106,Ue)),ir=jt+ne(L(8,62,Ue)),dn=(Vt,gi,An)=>Vt.clone().addScaledVector(Kt,Math.cos(gi)*An*f*We).addScaledVector(A,Math.sin(gi)*An*f*We),Qe=M(ve===3?35:38.5,ke,0),qe=dn(Qe,Ut,Ot*.45),ye=dn(qe,jt,Ot*.31),yt=dn(ye,ir,Ot*.2),$t=ve===3?.88:1;be.push({d:(n.pj(qe).d+n.pj(ye).d)/2-.003,cor:N,fio:.62,...Mt(n,[[[Qe,k(7.4*$t)],[qe,k(6.9*$t)],[ye,k(6.1*$t)],[yt,k(5*$t)]]]),some:Ue>.6?void 0:Zt(n,n.pj(Qe),5*f,15*f,O)})}let Te=(ve,Ue)=>{let ke=a.polegar??K;return M(L(ve[0],Ue[0],ke),L(ve[1],Ue[1],ke),L(ve[2],Ue[2],ke))},et=Te([23,22,8],[21,21,14]),Oe=Te([37,29,10],[33,11,24]),$e=Te([48,31,10],[35,-3,25]);return be.push({d:n.pj(Oe).d-.006,cor:N,fio:.75,...Mt(n,[[[M(11,11,5),k(9.2)],[et,k(8.2)],[Oe,k(7.2)],[$e,k(5.8)]]]),some:Zt(n,n.pj(M(12,11,5)),9*f,19*f,O)}),{d:Math.min((x+y)/2,(y+B)/2,Me.d+.02),dBraco:(x+y)/2,pinta:(ve=0)=>Yt(n,ve===1?be.slice(0,1):ve===2?be.slice(1):be,{parte:ve>0})}},Xo=(n,e,t)=>{let i=n.anat.musculo??.4,r=n.anat.fem?.86:1,s=e.ombro[t],o=e.cotovelo[t],c=t?1:-1;return[[s.clone().addScaledVector(e.peito.X,-c*12*We).addScaledVector(e.peito.Y,-4*We),(27+6*i)*r],[fe(s,o,.12),(27+8*i)*r],[fe(s,o,.3),(26.5+8*i)*r],[fe(s,o,.5),(26+7*i)*r]]},ps=(n,e,t,i)=>{let r=e.anat.musculo??.4,s=e.anat.fem?.88:1,o=t.ombro[i],c=t.cotovelo[i],a=Xo(e,t,i),l=n.pj(o),h=n.cor(e.shirt,(l.d+n.pj(c).d)/2),m=c.clone().sub(o).normalize(),{g:d,K:u}=n,p=o.clone().addScaledVector(t.peito.X,(i?-1:1)*34*We),f=n.pj(o.clone().addScaledVector(t.peito.X,(i?-1:1)*26*We).addScaledVector(t.peito.Y,10*We)),b=fe(o,c,.54),g=m.clone().cross(Math.abs(m.y)<.9?Mn(0,1):Mn(1)).normalize(),x=m.clone().cross(g),y=a[3][1]+1,B=n.olho.clone().sub(b).normalize(),P=Math.atan2(B.dot(x),B.dot(g)),N=G=>Xe(n,b.clone().addScaledVector(g,Math.cos(G)*y*We).addScaledVector(x,Math.sin(G)*y*We)),O=Array.from({length:26},(G,H)=>N(H/26*Math.PI*2)),R=B.dot(m)>.02,z=Mt(n,[a.slice(0,3)]),q=Mt(n,[[[p,a[0][1]],a[0]],a.slice(2)]),ce=n.pj(a[2][0]),K=Nt([...z.pol,_n([...vn(ce.x,ce.y,a[2][1]*ce.k,a[2][1]*ce.k,18),...O])]);if(d.save(),d.lineJoin="round",d.strokeStyle=Zt(n,f,40,68,Ye(h)),d.lineWidth=4.6*u,d.stroke(K),d.fillStyle=ct(h),d.fill(K),d.clip(K),d.fillStyle=h,d.fill(Nt([...z.claro,...q.claro])),d.fillStyle=Qt(d),d.fill(K),R||v(n.p,Array.from({length:19},(G,H)=>N(P+(H/9-1)*1.5)),2.2*u,Ye(h)),d.restore(),R){let G=Nt([O]);d.save(),d.strokeStyle=Ye(h),d.lineWidth=2.2*u,d.fillStyle=Z(ct(h),[.7,.7,.76]),d.fill(G),d.stroke(G),d.restore();let H=n.cor(e.skin,(l.d+n.pj(c).d)/2,!0);Yt(n,[{d:0,cor:H,...Mt(n,[[[fe(o,c,.52),(19.5+7*r)*s],[fe(o,c,.78),(16.5+4*r)*s],[c.clone(),(16+2.5*r)*s]]])}],{sombra:!1})}},ms=(n,e,t,i,r)=>{let s=e.anat.musculo??.4,o=i.quadril[r],c=i.joelho[r],a=i.torn[r],l=!!(e.shorts||e.skirt),h=n.pj(o).d,m=n.pj(c).d,d=n.pj(a).d,u=o.clone().lerp(a,.5).sub(c);u.length()<.02&&u.copy(i.bacia.Z).negate(),u.normalize();let p=l?n.cor(e.skin,(h+m)/2,!0):n.cor(e.pants,(h+m)/2),f=l?n.cor(e.skin,(m+d)/2,!0):n.cor(e.pants,(m+d)/2),b=l?[[o.clone(),33+5*s],[fe(o,c,.3),32+6*s],[fe(o,c,.72),24+4*s],[c.clone(),20+2*s]]:[[o.clone(),38+4*s],[fe(o,c,.28),38+6*s],[fe(o,c,.7),31+4*s],[c.clone(),27+2*s]],g=l?[[c.clone(),20+2*s],[fe(c,a,.26,u,5),20+5*s],[fe(c,a,.45,u,4),18+4*s],[fe(c,a,.78),12.5+s],[a.clone(),12]]:[[c.clone(),27+2*s],[fe(c,a,.28,u,5),27+5*s],[fe(c,a,.6,u,2),24+2*s],[fe(c,a,.9),21+s]],x=($,de,we,be)=>{n.g.fillStyle=be,n.g.beginPath(),[$,de,we].forEach((Te,et)=>{let Oe=Xe(n,Te);et?n.g.lineTo(...Oe):n.g.moveTo(...Oe)}),n.g.fill()},y=J((1-o.distanceTo(a)/Math.max(1e-6,o.distanceTo(c)+c.distanceTo(a)))*5,0,1),B=1-y,P=i.bacia.X,N=ct(p),O=ct(f),R=r?-1:1,z=[{d:(h+m)/2,cor:p,...kn(n,b,[g[0],g[1]]),some:Zt(n,n.pj(c),24+14*B,40+34*B,Ye(p)),enfeite:()=>{l||(y>.1&&(x(fe(o,c,1,u,30),fe(o,c,.7+.12*B,u,34),fe(o,c,.9,u,18-26*y),N),x(fe(o,c,.8,u,34),fe(o,c,.6,u,38),fe(o,c,.74,u,24-18*y),N)),x(fe(o,c,.02,P,R*36),fe(o,c,.17,P,R*38),fe(o,c,.05,P,R*14),N))}},{d:(m+d)/2,cor:f,...kn(n,g,[b[2],b[3]]),some:Zt(n,n.pj(c),24+14*B,40+34*B,Ye(f)),enfeite:()=>{if(l){s>.3&&(n.g.save(),n.g.globalAlpha=.4*s,v(n.p,[Xe(n,fe(c,a,.2,u,-4)),Xe(n,fe(c,a,.5,u,2))],2.4*n.K,Ye(f)),n.g.restore());return}y>.1&&x(fe(c,a,.02,u,30),fe(c,a,.2,u,32),fe(c,a,.08,u,16-22*y),O),x(fe(c,a,.92,P,R*26),fe(c,a,.78,P,R*26),fe(c,a,.87,P,R*4),O),x(fe(c,a,.82,P,-R*26),fe(c,a,.7,P,-R*26),fe(c,a,.77,P,-R*8),O)}}],q=ne(r?t.peR:t.peL),ce=J(Math.max(r?t.rSobe:t.lSobe,t.y-10)/90,0,1),K=Mn(Math.sin(q),0,Math.cos(q)),G=a.clone().sub(c).normalize();K.lerp(G.addScaledVector(K,.75).normalize(),ce*.85).normalize();let H=Mn(Math.cos(q),0,-Math.sin(q)),le=K.clone().cross(H).normalize(),U=n.olho.clone().sub(a).normalize(),w=($,de,we)=>a.clone().addScaledVector(H,$*We).addScaledVector(le,de*We).addScaledVector(K,we*We),A=$=>Array.from({length:24},(de,we)=>{let be=we/24*Math.PI*2,Te=Math.cos(be);return Xe(n,w(Math.sin(be)*(Te>0?29:23),$-30,22+Te*51))}),S=n.cor(e.chinelo?e.shoes:e.sole,d),M=n.cor(e.shoes,d),k=n.cor(e.skin,d,!0),Q=le.dot(U)<-.1,se=($,de,we)=>{let be=Nt([_n([...A($),...A(de)])]),Te=n.g;Te.save(),Te.lineJoin="round",Te.strokeStyle=Ye(we),Te.lineWidth=5*n.K,Te.stroke(be),Te.fillStyle=Q?we:ct(we),Te.fill(be),Q||(Te.fillStyle=we,Te.fill(Nt([A(de)]))),Te.restore()},Me=r?-1:1,ie=($,de,we,be)=>[w($*Me,de,we),be],_e=()=>({d:0,cor:k,...Mt(n,[[ie(0,4,0,13),ie(0,-13,-12,15)],[ie(0,4,0,13),ie(0,-7,20,13.5),ie(7,-15,46,10),ie(9,-20,66,7.5)],[ie(0,-13,-12,15),ie(-8,-19,42,9.5),ie(-11,-22,56,6)],[ie(7,-15,46,10),ie(-8,-19,42,9.5)],[ie(9,-20,66,7.5),ie(-11,-22,56,6)]]),enfeite:()=>{for(let[$,de]of[[3,62],[-3,60],[-8,57]])v(n.p,[Xe(n,w($*Me,-12,de-6)),Xe(n,w($*Me*1.1,-20,de+8))],2*n.K,ct(k))}}),Ee=()=>{if(e.chinelo){let $=e.descalco===r;if($||se(0,9,S),Q&&!$||(Yt(n,[_e()],{sombra:!1}),$||K.clone().addScaledVector(le,.5).dot(U)<-.2))return;for(let de of[-25,25])v(n.p,[Xe(n,w(de,-18,16)),Xe(n,w(de*.5,2,34)),Xe(n,w(4*Me,-8,55))],6.5*n.K,M);return}se(0,9,S),!Q&&Yt(n,[{d:0,cor:M,...Mt(n,[[ie(0,5,-2,19),ie(0,-9,-10,20)],[ie(0,5,-2,19),ie(0,-7,26,17),ie(0,-13,48,16),ie(0,-16,59,13)],[ie(0,-9,-10,20),ie(0,-13,48,16)]]),enfeite:()=>{for(let $ of[14,25,36])v(n.p,[Xe(n,w(-9,15-$*.42,$)),Xe(n,w(9,15-$*.42,$))],3*n.K,"#f4f1ea")}}],{sombra:!1})},he=n.pj(w(0,0,30)).d<d-.07&&d<m-.1;return{d:Math.min((h+m)/2,(m+d)/2),frente:J((h-Math.min(m,d))/.3,0,1)*J((c.y-o.y+.24)/.2,0,1),pinta:()=>{if(he||Ee(),Yt(n,z),he&&Ee(),e.shorts&&!e.skirt){let $=Mt(n,[[[o.clone(),38+4*s],[fe(o,c,.3),38+6*s]]]),de=c.clone().sub(o).normalize(),we=de.clone().cross(Math.abs(de.y)<.9?Mn(0,1):Mn(1)).normalize(),be=de.clone().cross(we),Te=fe(o,c,.72),et=n.pj(fe(o,c,.3)),Oe=39+4*s,$e=Array.from({length:26},(tt,Ot)=>Xe(n,Te.clone().addScaledVector(we,Math.cos(Ot/26*Math.PI*2)*Oe*We).addScaledVector(be,Math.sin(Ot/26*Math.PI*2)*Oe*We))),ve=_n([...vn(et.x,et.y,(38+6*s)*et.k,(38+6*s)*et.k,18),...$e]),Ue=Math.cos(n.luz)*11*n.K,ke=Math.sin(n.luz)*5*n.K;Yt(n,[{d:0,cor:n.cor(e.pants,(h+m)/2),pol:[...$.pol,ve],claro:[...$.claro,ve.map(([tt,Ot])=>[tt+Ue,Ot+ke])],brilho:[]}],{sombra:!1})}}}},Bi=n=>{let e=n.musculo??.4,t=[[14,74,50,0],[40,68+2*e,49,0],[68,65+3*e,47,1],[96,71+7*e,49,3],[126,82+11*e,52,5],[158,92+14*e,55+3*e,6],[190,97+14*e,54+3*e,4],[212,93+11*e,48,0],[230,74+8*e,42,-3],[242,52+8*e,37,-4],[249,38+4*e,31,-4]];return n.fem?t.map(([i,r,s,o])=>[i,r*(i<30?1.06:i<110?.9:.87),s*(i>140&&i<195?1.12:.95),o+(i>140&&i<195?5:0)]):t},gs=(n,e,t,i,r,s,o,c=!1)=>{let{g:a,K:l}=n,h=e.shirt,m=ct(h),d=(c?[]:[0,1]).map(O=>Mt(n,[Xo(e,i,O)])),u=e.anat.musculo??.4,p=O=>{let R=0;return O.forEach((z,q)=>{let ce=O[(q+1)%O.length];R+=z[0]*ce[1]-ce[0]*z[1]}),R<0?[...O].reverse():O},f=Nt([p(r),...d.flatMap(O=>O.pol.slice(0,1).map(p))]);a.save(),a.lineJoin="round",a.save(),a.shadowColor="rgba(14,10,30,0.34)",a.shadowBlur=12,a.shadowOffsetY=6,a.strokeStyle=Ye(h),a.lineWidth=5.2*l,a.stroke(f),a.restore(),a.fillStyle=m,a.fill(f),a.clip(f),a.save(),a.translate(Math.cos(n.luz)*22*l,Math.sin(n.luz)*13*l),a.fillStyle=h,a.fill(f),a.restore();let b=(O,R)=>{a.save(),a.globalAlpha=R,a.fillStyle=m,a.beginPath(),O.forEach((z,q)=>{let ce=Xe(n,s(...z));q?a.lineTo(...ce):a.moveTo(...ce)}),a.closePath(),a.fill(),a.restore()},g=(O,R,z,q)=>{a.save(),a.globalAlpha=q,v(n.p,O.map(ce=>Xe(n,s(...ce))),R*l,z),a.restore()},x=J(o*1.6,0,1),y=J(-o*1.6,0,1);if(x>.05){for(let z of[-1,1])e.anat.busto===void 0&&b([[176,z*10,56],[168,z*44,50],[178,z*84,24],[160,z*76,30],[154,z*46,48],[162,z*18,54]],x*(.12+.6*u*u)),b([[78,z*70,14],[62,z*24,48],[54,z*70,14]],x*.5),b([[46,z*72,14],[36,z*36,46],[26,z*76,12]],x*.45);let R=e.anat.busto??0;if(R>0)for(let z of[-1,1])b([[158,z*12,60],[146,z*24,58],[142,z*42,54],[147,z*60,44],[160,z*70,30],[152,z*56,48],[149,z*40,56],[152,z*24,60]],x*(.35+.4*R)),b([[144,z*46,52],[112,z*44,48],[144,z*38,52]],x*.4*R),b([[186,z*78,20],[174,z*56,46],[180,z*78,20]],x*.5*R);R||g([[206,0,46],[170,0,56]],2.6,Ye(h),x*.5*u)}if(y>.05){for(let R of[-1,1])b([[204,R*30,-50],[172,R*26,-52],[148,R*56,-42],[166,R*48,-48]],y*.75),b([[78,R*70,-14],[64,R*18,-50],[50,R*70,-14]],y*.7);g([[190,0,-50],[120,0,-50],[50,0,-50]],3,m,y*.7)}let B=J(Math.abs(t.torcao)/45,0,1),P=Math.sign(t.torcao),N=o>0?1:-1;if(B>.1)for(let O of[0,1,2])b([[64+O*24,-P*N*66,24*N],[92+O*28,P*N*10,52*N],[72+O*25,-P*N*60,28*N]],B*.9);a.fillStyle=Qt(a),a.fill(f),a.restore()};var kt=(n=0,e=0,t=0)=>new He(n,e,t),yn=n=>n*n*(3-2*n),on=(n,e={})=>{let t={magro:.15,robusto:.45,musculoso:1,gordo:.2},i={crianca:.05,pre:.15,idoso:.2},r=!!n.mulher||!!n.vestido||n.corpo==="gestante",s=n.mulher==="jovem"||n.idade==="crianca"||n.idade==="pre";return{...n,anat:{musculo:Math.min(t[n.corpo??""]??.4,i[n.idade??""]??1),fem:r,...r?{busto:s?0:n.idade==="idoso"?.5:.62}:{},...e}}},sn=(n,e,t)=>kt(n[0]/t*We,-n[1]/t*We,e/t*We),Vi=(n,e=0,t=0)=>({g:n.p.g,p:n.p,K:1,luz:n.light,olho:kt(0,0,1e4),cor:i=>n.cor(i),pj:i=>({x:i.x/We*n.lw,y:-i.y/We*n.lw+(i.z/We*n.lw-t)*e,k:n.lw,d:-i.z})}),bs=n=>{let e=Math.cos(n.psi),t=Math.sin(n.psi),i=n.lean;return{o:kt(),X:kt(e*Math.cos(i),-e*Math.sin(i),-t),Y:kt(Math.sin(i),Math.cos(i),0),Z:kt(t,0,e)}},zi=(n,e={})=>({...n,...e}),yh={relaxed:{lPunho:.34},open:{lPunho:0},fist:{lPunho:1},hold:{lPunho:.92},point:{lPunho:1,lAponta:1}},qo=(n,e,t,i)=>{let r=e.clone().sub(n).normalize(),s=J(-t*r.dot(i.X)*1.6,0,1),o=yn(J((r.y+.35)/.8,0,1)),c=ne(L(-52,78,o)-110*s);return kt().addScaledVector(i.X,-t*Math.cos(c)).addScaledVector(i.Y,-.45*(1-Math.abs(r.y))).addScaledVector(i.Z,Math.sin(c))},Sh=(n,e,t,i,r,s,o)=>{let c=[[e.clone(),28+7*s],[fe(e,t,.25),28+7*s],[fe(e,t,.6),25+5*s],[t.clone(),22+3*s]],a=[[t.clone(),22+3*s],[fe(t,i,.25),23.5+5*s],[fe(t,i,.6),21+3*s],[fe(t,i,.86),18.5+s],[fe(t,i,.94),16+s]],l=Ye(r),h=n.pj(e),m=n.pj(t),d=n.g.createLinearGradient(h.x,h.y,m.x+.01,m.y),u=n.pj(t);d.addColorStop(0,l+"00"),d.addColorStop(.16,l+"00"),d.addColorStop(.4,l+"ff");let p=[{d:n.pj(t).d/2+h.d/2,cor:r,...kn(n,c,[a[0],a[1]]),fio0:d,some:Zt(n,u,24,50,l)},{d:(m.d+n.pj(i).d)/2-.001,cor:r,...kn(n,a,[c[2],c[3]]),some:Zt(n,u,24,50,l)}];Yt(n,o===1?p.slice(0,1):o===2?p.slice(1):p,{sombra:!1,parte:o===2})},Yo=(n,e)=>{let t=e.s>0?1:0,i=Vi(n),r=bs(n),s=e.z??[0,0,16],o=n.L.anat,c=sn(e.S,s[0],n.lw),a=sn(e.E,s[1],n.lw),l=sn(e.W,s[2],n.lw),h=B=>[B,B],m={peito:r,ombro:h(c),cotovelo:h(a),punho:h(l)},d=yh[e.mao],u={...Fi,lPunho:d.lPunho,rPunho:d.lPunho,lAponta:d.lAponta??0,rAponta:d.lAponta??0,lQuebra:e.quebra??0,rQuebra:e.quebra??0},p=e.pega,f=J(e.abre??0,0,1),b=J(e.forca??1,0,1),g=p?p.palma==="corpo"?kt().addScaledVector(r.X,-e.s).addScaledVector(r.Z,-.35):kt(0,-.12,-1):qo(a,l,e.s,r);p&&b<1&&g.normalize().lerp(qo(a,l,e.s,r).normalize(),1-b),e.quebra&&g.lerp(kt(0,-1,0),Math.min(1,Math.abs(e.quebra)/45));let x=!!(n.L.tank||n.L.semCamisa),y=x||e.jaqueta||e.metal?void 0:()=>ps(i,zi(n.L),m,t);fs(i,zi(n.L),u,m,t,e.metal?"#8e98a8":n.L.skin,!!e.metal,y,{n:g,solto:!!n.L.semCamisa,...p?{dedos:p.dedos.map((B,P)=>L(d.lPunho,L(B,.08+.05*P,f),b)),polegar:L(d.lPunho,L(p.polegar,0,f),b)}:{}}).pinta(e.parte),e.jaqueta&&Sh(i,c,a,l,e.jaqueta,o.musculo??.4,e.parte)},Zo=(n,e="relaxed",t=0,i=1)=>{let r={relaxed:70,open:83,fist:50,hold:52,point:83}[e],s=Math.abs(ne(t)),o=Math.hypot(n.W[0]-n.E[0],n.W[1]-n.E[1]),c=n.b3?n.b3.dW-n.b3.dE:0,a=L(r,14,Math.sin(Math.min(s,Math.PI/2)))*i*(o/(Math.hypot(o,c)||1));return[n.W[0]+(n.W[0]-n.E[0])/(o||1)*a,n.W[1]+(n.W[1]-n.E[1])/(o||1)*a]},Fn=n=>({s:n.s,h:n.t>=0?1:-1,at:n.longe===n.s?1-(1-Math.min(1,Math.abs(n.t)))**2.6:Math.min(1,Math.abs(n.t)),S:n.S,cab:n.cab,R:n.R,cx:n.cx,meia:n.meia,shY:n.shY,hipY:n.hipY,chao:n.chao,braco:n.a}),Jo=n=>{let e=n.solto,t=Math.min(1,Math.abs(n.t)),i=n.t>=0?1:-1;if(n.prop&&Wo(n.prop)){let s=Dt[n.prop].postura(Fn(n));return[L(n.W[0],s[0],e),L(Math.min(n.W[1],n.S[1]+n.a*.95),s[1],e)]}if(n.prop==="sacola")return[n.S[0]+L(n.s*26,(n.W[0]-n.S[0])*.5+(n.longe===n.s?i*34:0),t),L(n.W[1],n.S[1]+(n.a+n.b)*.97,e)];if(!n.longe)return n.W;let r=e*yn(J((t-.3)/.6,0,1));return n.longe===n.s?[n.W[0]+i*42*r,n.W[1]-12*r]:[n.W[0]-i*10*r,n.W[1]]},Sn=n=>{let e=Math.min(1,Math.abs(n.t)),t=n.t>=0?1:-1,i=n.costas?-1:1,r=n.longe?n.longe===n.s?-1:1:0,s=(n.a+n.b)*.985,o=yn(J((n.meia+24-Math.abs(n.W[0]-n.cx))/48,0,1))*(n.W[1]>n.shY-30&&n.W[1]<n.hipY+70?1:0),c=yn(J((n.R*1.5-Math.hypot(n.W[0]-n.cab[0],n.W[1]-n.cab[1]))/(n.R*.5),0,1)),a=r*34*e,l=Math.hypot(n.W[0]-n.S[0],n.W[1]-n.S[1]),h=l>s?s/l:1,m=[n.S[0]+(n.W[0]-n.S[0])*h,n.S[1]+(n.W[1]-n.S[1])*h],d=L(i*Math.max(14+80*o,80*c),a+r*12+i*30*c,e),u=Math.sqrt(Math.max(0,s*s-(l*h)**2)),p=a+J(d-a,-u,u),f=yn(J((n.shY+30-m[1])/150,0,1)),b=L(.6,1,f),g=L(1,.3,f),x=L(-.5,.25,f),y=[n.s*b*(1-e)+t*x*e,g,i*x*(1-e)+r*b*.6*e],B=ri([n.S[0],n.S[1],a],[m[0],m[1],p],n.a,n.b,y),P=[B.E[0],B.E[1]],N=(R,z,q)=>Math.hypot(z[0]-R[0],z[1]-R[1])<5?q:Math.atan2(z[0]-R[0],z[1]-R[1]),O=N(n.S,P,0);return{S0:n.S,E:P,W:m,ua:O,fa:N(P,m,O),b3:{S:n.S,E:P,W:m,dS:a,dE:B.E[2],dW:p,S3:[n.S[0],n.S[1],a],E3:B.E,W3:[m[0],m[1],p]}}},Ko=(n,e,t,i,r,s)=>{let o=n.b3.dW,c=Math.hypot(n.W[0]-r[0],n.W[1]-r[1])<s*1.45;return i?e===t?{cima:0,baixo:0}:{cima:1,baixo:o<-30?0:1}:e===t?o>8?{cima:0,baixo:c?2:1}:{cima:0,baixo:0}:{cima:1,baixo:c?2:1}},jo=Object.keys(Dt),xs=(n,e,t)=>{let i=[e[0]-(t.t>=0?1:-1)*30,e[1]],r=Fn(t);for(let s=0;s<12;s++){let o=Sn({...t,W:i}),c=oi(n,i,o.fa,r).C;i=[i[0]+(e[0]-c[0])*.7,i[1]+(e[1]-c[1])*.7]}return i},$o=(n,e)=>{let t=e.s>0?1:0,i=e.z??[0,0,0],r=n.L.calcado??(n.L.chinelo?"chinelo":"tenis"),s=Vi(n,.1,i[2]),o=n.lw,c=[e.A[0],e.chao-34*o],a=m=>[m,m],l={bacia:bs(n),quadril:a(sn(e.H,i[0],o)),joelho:a(sn(e.K,i[1],o)),torn:a(sn(c,i[2],o))},h=zi(n.L,{skirt:n.L.skirt||n.L.vestido,chinelo:r==="chinelo"||r==="sandalia"||r==="descalco",descalco:r==="descalco"?t:void 0});ms(s,h,{...Fi,peL:e.pe,peR:e.pe,lSobe:e.ar,rSobe:e.ar},l,t).pinta()},Qo=(n,e)=>n<68?L(e.hw,e.ww,yn(J((n-14)/54,0,1))):L(e.ww,e.sw,yn(J((n-68)/80,0,1))),ea=(n,e)=>(t,i,r)=>{let s=e.hipY-t*e.kT,o=Qo(t,e),c=Math.cos(n.psi),a=Math.sin(n.psi);return sn([e.eixo(s)+i*o*c+r*a,s],-i*o*a+r*c,n.lw)},Gi=n=>!n.anat?.fem||n.mulher==="jovem"||n.idade==="crianca"||n.idade==="pre"?0:n.anat.busto??.6,ta=(n,e)=>{let t=Math.cos(n.psi),i=Math.sin(n.psi),r=Bi(n.L.anat).map(([c,a,l,h])=>{let m=e.hipY-c*e.kT,d=e.eixo(m)+h*i,u=Math.hypot(a*Qo(c,e)*t,l*(n.L.anat.fem&&c>120?.88:1)*L(1,e.ww,.6)*i);return[m,d-u,d+u]}),s=Gi(n.L);s>0&&r.forEach((c,a)=>{let l=Bi(n.L.anat)[a][0],h=s*19*n.lw*Math.exp(-(((l-160)/(l>160?34:46))**2));i>0?c[2]+=h*i:c[1]+=h*i});let o=c=>{let a=[];for(let h=0;h<r.length-1;h++){let m=[r[Math.max(0,h-1)],r[h],r[h+1],r[Math.min(r.length-1,h+2)]];for(let d=0;d<5;d++){let u=d/5,p=(f,b,g,x)=>.5*(2*b+(g-f)*u+(2*f-5*b+4*g-x)*u*u+(3*b-f-3*g+x)*u**3);a.push([p(m[0][c],m[1][c],m[2][c],m[3][c]),p(m[0][0],m[1][0],m[2][0],m[3][0])])}}let l=r[r.length-1];return a.push([l[c],l[0]]),a};return[...o(1),...o(2).reverse()]},Hi=(n,e,t,i,r,s)=>{let o=a=>sn(a,0,n.lw),c={peito:bs(n),ombro:i.map(o),cotovelo:r.map(o)};gs(Vi(n),zi(n.L,{shirt:s,anat:n.L.anat.fem?{...n.L.anat,busto:Gi(n.L)}:n.L.anat}),Fi,c,t,ea(n,e),Math.cos(n.psi),!0)},na=(n,e,t,i)=>{let r=Vi(n),s=r.pj(ea(n,e)(243,0,6)),o=n.L.anat,c=o.musculo??.4,a=o.fem?.82:1,l=Math.sin(n.psi),h=Math.abs(l),m=n.lw,d=n.L.skin,u=L(s.x,t[0]-l*3,.75),p=37*(o.fem?.9:1)*L(1,e.sw,.6)*(1-.24*h),f=vn(u,s.y,p,16,30),b=[t[0]-l*5,t[1]+i*.62],g=(25+4*c)*a*m*(1-.04*h),x=(26.5+6*c)*a*m*(1-.04*h),y=s.y-4,B=ce=>[[b[0]+ce*g,b[1]],[L(b[0],u,.5)+ce*L(g,x,.35),L(b[1],y,.55)],[u+ce*x,y-5],[u+ce*Math.min(p,x+5),y+3]],P=B(1),N=B(-1).reverse(),O=vn(u,s.y,p,16,30).filter(ce=>ce[1]>=s.y).sort((ce,K)=>K[0]-ce[0]),R=[...P,...O,...N],z=Math.cos(n.light)*9,q=Math.sin(n.light)*5;return Yt(r,[{d:0,cor:d,pol:[R],claro:[R.map(([ce,K])=>[ce+z,K+q])],brilho:[],enfeite:()=>{r.g.fillStyle=ct(d),r.g.beginPath(),r.g.ellipse(t[0]+l*6,t[1]+i*.78,i*.66,i*.5,0,0,7),r.g.fill()}}],{sombra:!1}),f};var _s=(n,e)=>e?180-62*n:62*n,vs=["animeEspetado","animeChama","animeFranja","animeGoku"],Ms=(n,e)=>!vs.includes(n)||!!e,an=(n,e)=>1-Math.abs((n/e%2+2)%2-1),Bn=n=>{let e=J(n,0,1);return e*e*(3-2*e)},ia=(n,e)=>{let t=Math.abs((n+540)%360-180),i=t<104?-8:L(-8,-42-5*an(t,11),Bn((t-100)/26)),r=e==="coque"?L(52,12,(t/74)**1.6):e==="espetado"||vs.includes(e)?24+18*an(n+4,15):e==="curto"?27+11*an(n,13):e==="franja"||e==="chanel"?15+2.5*an(n,12):e==="lisoLongo"?L(46,20,Bn(t/60)):e==="degrade"?30:e==="cachos"||e==="cacheado"||e==="blackPower"?23+9*an(n,16):27;return t<62?r:t<80?L(r,-12,Bn((t-62)/18)):t<92?e==="coque"||e==="rabo"||e==="coqueAlto"?-8:-15:i},Wi=(()=>{let e=[];for(let t=0;t<135;t++)e.push({la:Math.asin(1-(t+.5)/135*2)*180/Math.PI,lo:t*137.508%360-180,h:Math.abs(Math.sin(t*12.9898)*43758.5453)%1});return e})(),ys=(n,e,t,i,r,s,o,c,a,l)=>{let h=_s(s,o),m=e.hairStyle,d=e.hair,u=n.g,p=l==="frente",f=parseInt(d.slice(1,3),16)+parseInt(d.slice(3,5),16)+parseInt(d.slice(5,7),16)<170,b=f?Fe(d,"#ffffff",.17):Z(d,[.8,.79,.84]),g=Z(d,[.82,.82,.9]),x=(U,w,A=1)=>{let S=ne(U),M=ne(w+h);return{x:t+Math.cos(S)*Math.sin(M)*r*A,y:i-Math.sin(S)*r*A,z:Math.cos(S)*Math.cos(M)}},y=U=>[U.x,U.y],B=U=>U>0?p:!p,P=(U,w={})=>{let A=w.linha??($=>ia($,m)),S=1+U/r,M=w.larga??S,k=[],Q=$=>w.fim?.(($+540)%360-180)??null;for(let $=-90;$<=90;$+=3){let de=$-h,we=Q(de);k.push(we!==null?[t+Math.sin(ne($))*r*M+a*14*we*.5,i+we*r+5*an(de,9)]:y(x(A(de),de)))}let se=A(90-h),Me=A(-90-h),ie=Q(90-h)!==null,_e=Q(-90-h)!==null,Ee=ie?-12:se,he=180-(_e?-12:Me);for(let $=0;$<=60;$++){let de=L(Ee,he,$/60),we=(ie&&de<50?L(M,S,Bn((de+12)/62)):_e&&de>130?L(M,S,Bn((192-de)/62)):S)+(w.rugas?w.rugas*Math.abs(Math.sin(ne(de*8+h*4))):0);k.push([t+Math.cos(ne(de))*r*we,i-Math.sin(ne(de))*r*we])}return k},N=(U,w,A,S=U/2)=>{for(let M=-180+S;M<180;M+=U){let k=x(30,M).z;if(k<.22)continue;let Q=A(M);Q>w-14||(u.save(),u.globalAlpha=J((k-.22)*4,0,1),v(n,Array.from({length:7},(se,Me)=>y(x(L(w,Q,Me/6),M,1.03))),2.3,b),u.restore())}},O=(U,w,A=!0)=>{if(!U.length)return;let S=(M,k=0,Q=0)=>{u.beginPath();for(let se of U){let[Me,ie]=n.P(se.x,se.y);u.moveTo(Me+k+se.q+M,ie+Q),u.arc(Me+k,ie+Q,se.q+M,0,7)}};u.save(),A&&(u.shadowColor="rgba(14,10,30,0.34)",u.shadowBlur=10,u.shadowOffsetX=2,u.shadowOffsetY=6),u.fillStyle=Ye(w),S(2.4),u.fill(),u.restore(),u.save(),S(0),u.fillStyle=ct(w),u.fill(),u.clip(),S(0,Math.cos(c)*9,Math.sin(c)*9),u.fillStyle=w,u.fill(),u.fillStyle=Qt(u),S(0),u.fill(),u.restore();for(let M of U)M.z<.12&&p||M.v%10<3.6||(u.save(),u.globalAlpha=p?J((M.z-.12)*3,0,.8):.5,v(n,Array.from({length:9},(k,Q)=>{let se=ne(M.v+Q*27),Me=M.q*.55;return[M.x+Math.cos(se)*Me,M.y+Math.sin(se)*Me]}),2.7,e.hairShine&&M.y<i-r*.45&&M.x<t+r*.1?"#ffffff":f?Fe(d,"#ffffff",.24):b),u.restore())},R=(U,w,A,S,M)=>({...x(U,w,A),q:S,v:M*360}),z=(U,w,A,S,M=0)=>{let k=[],Q=[];U.forEach((_e,Ee)=>{let he=U[Math.max(0,Ee-1)],$=U[Math.min(U.length-1,Ee+1)],de=Math.hypot($[0]-he[0],$[1]-he[1])||1,we=L(w,A,Ee/(U.length-1)),be=-($[1]-he[1])/de*we,Te=($[0]-he[0])/de*we;k.push([_e[0]+be,_e[1]+Te]),Q.push([_e[0]-be,_e[1]-Te])});let se=U[U.length-1],Me=U[U.length-2],ie=Math.hypot(se[0]-Me[0],se[1]-Me[1])||1;if(k.push([se[0]+(se[0]-Me[0])/ie*A*1.2,se[1]+(se[1]-Me[1])/ie*A*1.2]),I(n,[...k,...Q.reverse()],S,c,{rim:2.5}),M)for(let _e=1;_e<U.length-1;_e++){let Ee=L(w,A,_e/(U.length-1))*.7,[he,$]=U[_e];v(n,M===1?[[he-Ee,$-4],[he,$+3],[he+Ee,$-4]]:[[he-Ee,$],[he+Ee,$+3]],1.9,b)}},q=(U,w,A,S,M=1.05,k=.02)=>U.map((Q,se)=>({lo:Q,i:se,z:x(0,Q).z})).filter(Q=>Q.z>0?p:l==="corpo").sort((Q,se)=>Q.z-se.z).forEach(({lo:Q,i:se,z:Me})=>{let ie=x(0,Q,M).x,_e=.12*Math.abs(Math.sin(se*2.7));z(Array.from({length:9},(Ee,he)=>{let $=he/8;return[ie+(ie-t)*.08*$+a*16*$*$,L(i+r*k,i+r*(w-_e),$)]}),A,A*.85,Me>0?d:g,S),e.hair2&&S===1&&se%2===0&&n.poly(Array.from({length:12},(Ee,he)=>[ie*1.08-t*.08+a*16+Math.cos(he/1.91)*7,i+r*(w-_e)+Math.sin(he/1.91)*6]),e.hair2,0)}),ce=(U,w=d)=>U.map(([A,S,M,k])=>({a:x(A,S,.9),b:x(A+(90-A)*.12,S,1+M),w:k})).filter(A=>B(A.a.z)).sort((A,S)=>A.a.z-S.a.z).forEach(({a:A,b:S,w:M})=>{let k=S.x-A.x,Q=S.y-A.y,se=Math.hypot(k,Q);if(se<r*.16)return;let Me=-Q/se*M,ie=k/se*M,_e=[L(A.x,S.x,.55),L(A.y,S.y,.55)];I(n,[[A.x+Me,A.y+ie],[_e[0]+Me*.62,_e[1]+ie*.62],[S.x,S.y],[_e[0]-Me*.42,_e[1]-ie*.42],[A.x-Me,A.y-ie]],w,c,{rim:3,shadow:!1})}),K=(U,w,A,S,M)=>{let k=x(U,w,A);if(l==="corpo"||!B(k.z))return;let Q=x(U,w,1.04);M&&I(n,Array.from({length:20},(Me,ie)=>[Q.x+Math.cos(ie*.314)*S*.66,Q.y+Math.sin(ie*.314)*S*.4]),M,c,{rim:2,shadow:!1}),I(n,Array.from({length:36},(Me,ie)=>[k.x+Math.cos(ie*.1745)*S*1.08,k.y+Math.sin(ie*.1745)*S*.95]),d,c,{rim:4});let se=ne(h);v(n,Array.from({length:8},(Me,ie)=>{let _e=ie/7-.5;return[k.x+Math.sin(_e*2.2+se*.6)*S*.62,k.y-S*.25+Math.cos(_e*3)*-S*.2]}),2.4,b)},G=(U,w,A=1.5)=>{u.save(),u.globalAlpha=U,n.poly(P(A,{linha:w}),d,0),u.restore()},H=()=>{e.hairShine&&(u.save(),u.globalAlpha=.5,v(n,Array.from({length:9},(U,w)=>{let A=ne(-58+w*6.5);return[t+Math.sin(A)*r*.84,i-Math.cos(A)*r*.84]}),6,"#ffffff"),u.restore())},le=U=>ia(U,m);switch(m){case"cachos":case"cacheado":case"blackPower":{let U=m==="blackPower",w=m==="cacheado"||!!e.cabeloCheio,A=U?1.32:1.05,S=Wi.filter(M=>M.la>=(Math.abs(M.lo)<60?le(M.lo)+(U?9:12):le(M.lo)+5)&&(M.la>24||Math.abs(M.lo)>=97)).map(M=>R(M.la,M.lo,A,(U?24:16)+4.5*M.h,M.h));if(w)for(let M=0;M<4;M++)for(let k=0;k<11;k++){let Q=99+(k+M%2*.5)*15.6,se=Math.abs(Math.sin(k*7.3+M*3.1)),Me=Math.sin(k*4.1+M*5.7);if(Q>261)continue;let ie=x(0,Q+Me*4,[1.1,1.16,1.13,.98][M]),_e=Math.abs(Math.sin(ne(Q+h)));S.push({x:ie.x+a*4*M,y:i+r*(.1+M*.25-(M>1?.1*_e*(M-1):0)+.05*Me),z:ie.z,q:17+6*se,v:se*360})}p?(I(n,P(U?10:8),d,c,{flat:.5,rim:3}),O(S.filter(M=>M.z>0),d)):O(S.filter(M=>M.z<=.04&&(l==="corpo"||M.y<i+r*.4)),d,l==="corpo");break}case"afroPuff":{p&&(I(n,P(5),d,c,{rim:4}),N(24,78,le),v(n,[10,30,50,70,88].map(U=>y(x(Math.max(U,30),0,1.04))),2.4,Fe(e.skin,d,.35)));for(let U of[-1,1]){let w=x(44,U*96,1.34);l!=="corpo"&&B(w.z+.12)&&O(Wi.filter((A,S)=>S%5===0).map(A=>{let S=ne(A.la),M=ne(A.lo+h);return{x:w.x+Math.cos(S)*Math.sin(M)*r*.36,y:w.y-Math.sin(S)*r*.34,z:.2+.6*Math.cos(S)*Math.cos(M),q:12+3*A.h,v:A.h*360}}),d)}break}case"lisoLongo":case"franja":case"chanel":{let U=m==="lisoLongo"?2.3:m==="franja"?1.5:.86,w=A=>Math.abs(A)>=80?U:null;if(l==="corpo"){let A=[];for(let M=90;M<=270;M+=4){let k=(M-h+540)%360-180,Q=Math.abs(k)>=80;A.push([t+Math.sin(ne(M))*r*1.13+(Q?a*7*U:0),i+(Q?U*r+5*an(k,9):-r*.1)])}for(let M=180;M<=360;M+=6)A.push([t+Math.cos(ne(M))*r*1.13,i+Math.sin(ne(M))*r*1.08]);I(n,A,g,c,{flat:.5})}else if(p){I(n,P(8,{fim:w,larga:1.13}),d,c,{flat:.5,rim:4}),N(20,80,A=>w(A)?-8:le(A)+4);for(let A=90;A<272;A+=20){let S=x(0,A,1.1);S.z>.2&&v(n,[[S.x,i+r*.14],[S.x+a*7*U,i+r*U-10]],2.3,b)}m==="lisoLongo"&&v(n,[50,64,78,90].map(A=>y(x(A,0,1.06))),2.8,Fe(e.skin,d,.45)),H()}break}case"boxBraids":case"dreads":{q(Array.from({length:14},(U,w)=>86+w*14.5),m==="dreads"?1.9:2.4,m==="dreads"?12:9.5,m==="dreads"?2:1),p&&(I(n,P(9),d,c,{flat:.5,rim:4}),N(18,80,U=>le(U)+2));break}case"nago":{if(p){I(n,P(3),d,c,{rim:4});for(let U=-4;U<=4;U++){let w=U*.2,A=Math.sqrt(1-w*w),S=ne(h),M=[];for(let k=34;k<=212;k+=7){let Q=A*Math.sin(ne(k)),se=A*Math.cos(ne(k)),Me=w*Math.cos(S)+se*Math.sin(S);if(se*Math.cos(S)-w*Math.sin(S)>.05)M.push([t+Me*r*1.02,i-Q*r*1.02]);else{if(M.length>1)break;M.length=0}}M.length>1&&v(n,M,2.6,Fe(e.skin,d,.4))}}q([150,210],1.9,9,1,.84,.5);break}case"rabo":case"coque":case"coqueAlto":{if(m==="rabo"&&l!=="tras"){let w=x(26,180,1.06);if(w.z>0?p:l==="corpo"){let A=()=>{let S=Math.sin(ne(180+h)),M=Array.from({length:12},(k,Q)=>{let se=Q/11;return[w.x+S*r*.62*Math.sin(Math.min(1,se*1.5)*1.57)*(1-.25*se)+a*26*se*se,w.y-r*.12*Math.sin(se*3.1)+r*1.75*se**1.4]});z(M,r*.3,r*.09,w.z>0?d:g);for(let k of[-.4,.3])v(n,M.slice(1,9).map(([Q,se])=>[Q+k*12,se]),2.1,b);I(n,Array.from({length:18},(k,Q)=>[w.x+Math.cos(Q*.349)*15,w.y+Math.sin(Q*.349)*10]),e.hair2??"#e9724c",c,{shadow:!1,rim:2})};if(p&&(I(n,P(5),d,c,{flat:.5,rim:4}),N(24,82,S=>le(S)+3)),A(),p)break}}let U=()=>m==="coque"?K(66,180,1.26,32):m==="coqueAlto"?K(84,180,1.36,33,e.hair2??"#e9724c"):void 0;p&&(I(n,P(5),d,c,{flat:.5,rim:4}),N(24,82,w=>le(w)+3),H()),U();break}case"careca":case"calvicie":{if(!p)break;let U=[],w=()=>{if(U.length>2){let S=U.map(k=>y(x(le(k-h),k-h,Math.abs(k)>88?1.1:1))),M=U.map(k=>{let Q=Math.abs((k-h+540)%360-180);return y(x(L(0,22,Bn((Q-78)/26)),k-h,Math.abs(k)>88?1.1:1.02))}).reverse();I(n,[...S,...M],d,c,{rim:3})}U=[]};for(let A=-90;A<=90;A+=3)Math.abs((A-h+540)%360-180)>=77?U.push(A):w();w();break}case"raspado":case"moicano":case"degrade":{if(p){G(m==="raspado"?.55:.32),m==="degrade"&&G(.4,U=>Math.max(le(U),6));for(let U of Wi)if(U.la>le(U.lo)+4){let w=x(U.la,U.lo);w.z>.15&&n.dot(w.x,w.y,1.5,b)}}if(m==="degrade"&&p){let U=w=>34+4*an(w,14);I(n,P(11,{linha:U}),d,c,{flat:.5,rim:4}),N(24,80,w=>U(w)+3),v(n,[y(x(26,-62,1.02)),y(x(26,-84,1.02))],2.6,Fe(e.skin,d,.25))}if(m==="moicano"){let U=[];for(let w=44;w<=196;w+=15)U.push(w<=90?[w,0,.42,15]:[180-w,180,.42-(w-90)*.0016,15]);ce(U)}break}default:{let U=m==="animeGoku",w=m==="espetado"||vs.includes(m),A=[];if(w&&m!=="animeFranja")for(let S=0;S<4;S++){let M=[80,54,28,2][S],k=[3,7,9,7][S];for(let Q=0;Q<k;Q++){let se=(Q+S%2*.5)/k*360-180,Me=Math.abs((se+540)%360-180);S>1&&Me<88||S===1&&Me<34||A.push([M,se,(U?.72:m==="espetado"?.34:.5)*(.8+.35*Math.abs(Math.sin(Q*5.1+S))),U?24:19])}}if(ce(A),p){if(I(n,P(m==="crespoCurto"?9:7,{rugas:m==="crespoCurto"?.05:0}),d,c,{flat:.5,rim:4}),m==="crespoCurto"){for(let M of Wi)if(M.la>le(M.lo)+7){let k=x(M.la,M.lo,1.04);k.z>.12&&v(n,[[k.x-4,k.y],[k.x,k.y-4],[k.x+4,k.y]],2,b)}}else N(26,78,M=>le(M)+5);H()}}}};var Et="#1b1420",ra="#e9808a",aa=(n,e,t,i,r,s,o)=>{let c=-r,a=t+Math.PI/2*c,l=Z(s,[.72,.62,.6]);if(i==="fist"||i==="hold"){let y=Je([te(e,8,t),te(e,40,t)],[44,48]);I(n,y,s,o,{rim:3.5});for(let P=1;P<4;P++){let N=te(te(e,30,t),(-19+P*10)*c,a);v(n,[N,te(N,12,t)],2.6,l)}let B=te(te(e,14,t),18,a);I(n,Je([B,te(B,18,t+.9*c)],[15,13]),s,o,{shadow:!1,rim:3});return}let h=i==="open"?.17:.06,m=i==="relaxed"?.3*c:0,d=te(e,42,t),u=[32,36,33,26],p=[Je([te(e,6,t),d],[38,42])];for(let y=0;y<4;y++){let B=(-13+y*9)*-c,P=te(d,B,a-Math.PI),N=t+(y-1.5)*h*-c,O=i==="point"&&y>0?.42:1,R=te(P,u[y]*.55*O,N),z=te(R,u[y]*.45*O,N+m*(i==="point"&&y===0?0:1));p.push(Je([P,R,z],[12,11,10]))}let f=n.g;f.save(),f.shadowColor="rgba(14,10,30,0.3)",f.shadowBlur=8,f.shadowOffsetY=4;for(let y of p)n.path(y,!0),f.fillStyle=s,f.fill();f.restore();for(let y of p)n.gradFill(y,s,Z(s,[.7,.68,.8]),o,.4);for(let y of p.slice(1))qn(n,y,s,o,2.6);qn(n,p[0],s,o,3);let b=te(te(e,14,t),16,a),g=te(b,20,t+.7*c),x=te(g,15,t+.25*c);I(n,Je([b,g,x],[16,13,11]),s,o,{shadow:!1,rim:2.8})},wh=!1;var As=(n,e,t={})=>{let i=wh&&!e.anat?on(e):e;n.g.save(),n.g.translate(300,975),n.g.scale(qi,qi),n.g.translate(-300,-975);let r=fn(i.material);try{i.anat&&!i.material?sa(n,...Ah(i,t)):sa(n,i,t)}finally{n.g.restore(),fn(r)}},cn=n=>[n[1],n[0]],Ah=(n,e)=>{let t=J(e.turn??0,-2,2),i=Math.abs(t)>1,r=!e.perfil&&!e.anat&&!e.sentado,s=(i?Math.sign(t)*(2-Math.abs(t)):t)*(r?.62:1);if(!i)return[n,{...e,turn:s,costas:!1}];let o=e.juntas;return[{...n,shirt:n.jacket??n.shirt,print:void 0,tie:void 0,core:void 0,cracha:void 0,corrente:void 0,time:void 0,moletom:void 0,avental:void 0,pochete:void 0,bionic:n.bionic?-n.bionic:void 0},{...e,turn:s,costas:!0,armL:e.armR,armR:e.armL,handL:e.handR,handR:e.handL,legL:e.legR,legR:e.legL,fwdL:e.fwdR,fwdR:e.fwdL,maoL:e.maoR,maoR:e.maoL,maoLk:e.maoRk,maoRk:e.maoLk,pulsoL:e.pulsoR,pulsoR:e.pulsoL,alvoL:e.alvoR,alvoR:e.alvoL,alvoLk:e.alvoRk,alvoRk:e.alvoLk,pegaL:e.pegaR,pegaR:e.pegaL,pegaLk:e.pegaRk,pegaRk:e.pegaLk,abreL:e.abreR,abreR:e.abreL,propL:e.propR,propR:e.propL,propCorL:e.propCorR,propCorR:e.propCorL,juntas:o&&(c=>o({...c,ombro:cn(c.ombro),cotovelo:cn(c.cotovelo),punho:cn(c.punho),quadril:cn(c.quadril),joelho:cn(c.joelho),tornozelo:cn(c.tornozelo),ponta:c.ponta&&cn(c.ponta),braco3:c.braco3&&cn(c.braco3)}))}]},Th=n=>{let e={leg:1,torso:1,arm:1,sw:1,ww:1,hw:1,head:1,lw:1,belly:0,preg:!1,lean:0,knee:0},t=i=>{for(let r of Object.keys(i)){let s=i[r];typeof s=="number"?e[r]=r==="belly"||r==="lean"||r==="knee"?e[r]+s:e[r]*s:typeof s=="boolean"&&(e[r]=s)}};switch(n.corpo){case"magro":t({sw:.82,ww:.8,hw:.85,lw:.84});break;case"robusto":t({sw:1.2,ww:1.25,hw:1.15,torso:.93,lw:1.18});break;case"alto":t({leg:1.2,torso:1.06,arm:1.1});break;case"baixo":t({leg:.8,torso:.95,arm:.92});break;case"gordo":t({sw:1.12,ww:1.45,hw:1.3,lw:1.25,belly:1});break;case"musculoso":t({sw:1.35,ww:.95,lw:1.3});break;case"gestante":t({belly:1,preg:!0,lean:-3});break}switch(n.idade){case"crianca":t({leg:.52,torso:.62,arm:.62,sw:.72,ww:.82,hw:.8,head:1.12,lw:.78});break;case"pre":t({leg:.68,torso:.74,arm:.74,sw:.8,ww:.86,hw:.86,head:1.05,lw:.85});break;case"adolescente":t({leg:.92,torso:.9,arm:.93,sw:.86,ww:.9,lw:.86});break;case"idoso":t({leg:.96,torso:.96,lean:9,knee:.12});break}return e},qi=.86,ln=74,sa=(n,e,t)=>{let i=J(t.turn??0,-1,1),r=Math.abs(i),s=t.light??ne(-125),o=Th(e),c=o.lw,a=e.anat&&!e.material?e.anat:null;a&&(fn("anime"),o.head*=a.cabeca??.94,a.fem&&(o.sw*=.9));let l=Math.cos(Math.min(r,.84)*Math.PI/2),h=t.costas?Math.sign(i||1)*(2-r):i,m=J(h+J(t.giroCab??0,-.8,.8),-2,2),d=a&&t.giroCab?Math.abs(m)>1:!!t.costas,u=a&&t.giroCab?d?Math.sign(m)*(2-Math.abs(m)):m:i,p=t.armL??[8,-6],f=t.armR??[8,-6],b=_=>o.knee?[_[0],J(_[1]+o.knee,0,1)]:_,g=b(t.legL??[3,0]),x=b(t.legR??[3,0]),y=Math.sin((t.breathe??0)*Math.PI*2),B=300,P=975+(t.lift??0),N=190*o.leg,O=185*o.leg,R=30,z=_=>(N+O)*(1-.22*_[1])*Math.cos(ne(_[0]))+R,q=J(t.sentado??0,0,1),ce=i>=0?1:-1,K=N*(1-r)*.25+4,G=P-R-O*.96,H=L(P-Math.max(z(g),z(x))-12,G-K-12,q),le=1-.5*r,U=ne((t.lean??0)+o.lean),w=H-66*o.torso,A=H-240*o.torso+y*2,S=A-34,M=_=>B+Math.sin(U)*(H-_)+i*10,k=108*o.sw*(1-.42*r),Q=64*o.ww*(1-.25*r),se=80*o.hw*(1-.3*r),Me=_=>a?[M(A)+_*(108*o.sw-22)*l+i*8,A+16]:[M(A)+_*(k-22)*(1-.75*r)+i*8,A+16],ie=_=>[M(H)+_*44*o.hw*le,H+12],_e=!!t.anat,Ee=i>=0?1:-1,he=!!(a&&t.costas),$=he?-1:1,de=(he?i>=0?2-i:-2-i:i)*Math.PI/2,we=a&&_e?he?Math.sign(de)*Math.max(Math.abs(de),1.16*Math.PI/2):J(de,-.84*Math.PI/2,.84*Math.PI/2):de,be=$*(_e||a?i>.15?1:i<-.15?-1:0:i>.15?-1:i<-.15?1:0),Te=null,et=(_,T,D)=>Math.hypot(T[0]-_[0],T[1]-_[1])<5?D:Math.atan2(T[0]-_[0],T[1]-_[1]),Oe=(_,T,D,Y)=>({S:T,W:D,s:_,prop:_<0?t.propL:t.propR,t:i,costas:he,longe:be,a:150*o.arm,b:136*o.arm,cx:M(D[1])+i*8,meia:L(Q,k,J((w-D[1])/(w-A),0,1)),shY:A,hipY:H,cab:[M(S)+i*8,S-6-ln*o.head],R:ln*o.head,chao:P,solto:J((46-Math.abs(Y[0]))/24,0,1)*J((72-Math.abs(Y[1]))/34,0,1)}),$e=(_,T)=>{let D=T<0?t.alvoL:t.alvoR,Y=_.prop??(T<0?t.pegaL:t.pegaR),ee=J((T<0?t.alvoLk:t.alvoRk)??(D?1:0),0,1),oe=Jo(_);if(D&&Y&&ee>0){let xe=xs(Y,D,_);return Sn({..._,W:[L(oe[0],xe[0],ee),L(oe[1],xe[1],ee)]})}return Sn({..._,W:oe})},ve=[!1,!1],Ue=(_,T)=>{if(!_e||!Te){let pe=Me(_),ze=_*ne(T[0])*(1-.25*r),nt=te(pe,150*o.arm,ze),Ce=ze+_*ne(T[1]),bt=te(nt,136*o.arm,Ce);return a?$e(Oe(_,pe,bt,T),_):{S0:pe,E:nt,W:bt,ua:ze,fa:Ce,b3:null}}let D=_<0?t.maoL:t.maoR,Y=(_<0?t.maoLk:t.maoRk)??(D?1:0),ee=_<0?t.fwdL:t.fwdR;if(a&&!he&&be&&T[1]>-30){let pe=Oe(_,[0,0],[0,0],T).solto*J((r-.3)/.6,0,1)*J(1-Math.abs(ee?.[0]??0)/14,0,1);pe>0&&(ee=[(ee?.[0]??0)+(_===be?7:-6)*pe,(ee?.[1]??0)+(_===be?20:0)*pe])}let oe=Go(_*$,T,ee,D,Y,Te),xe=_<0?t.propL:t.propR,Le=_<0?t.alvoL:t.alvoR;if(a&&!D&&(Le||xe&&Dt[xe]?.postura)){let pe=Oe(_,oe.S,oe.W,T);if(Le||pe.solto>.5)return ve[_<0?0:1]=!0,$e(Le?pe:{...pe,solto:1},_)}let ae=et(oe.S,oe.E,_*ne(T[0])),me=et(oe.E,oe.W,ae+_*ne(T[1]));return{S0:oe.S,E:oe.E,W:oe.W,ua:ae,fa:me,b3:oe}},ke=[],tt=(_,T)=>T?a&&_===e.skin?Z(_,[.91,.85,.83]):sr(_)?or(_):Z(_,[.8,.82,.9]):_,Ot=e.jacket??e.shirt,Kt=(_,T,D,Y,ee=0)=>{let oe=Y??Ue(_,T),{S0:xe,E:Le,W:ae,ua:me,fa:pe}=oe,ze=_===be,nt=tt(e.skin,ze),Ce=tt(Ot,ze);if(a)return ir(_,D,oe,ze,ee);if(e.bionic===_){ee!==1&&Eh(n,xe,Le,ae,me,pe,D,_,ze,s,t.blades??0);return}let bt=Ve=>oe.b3?[xe[0]+(Le[0]-xe[0])*Ve/(150*o.arm),xe[1]+(Le[1]-xe[1])*Ve/(150*o.arm)]:te(xe,Ve,me);if(ee!==1){e.bengala&&_===1&&(v(n,[te(ae,20,pe),[ae[0]+14,P-4]],11,"#6b4a2e"),v(n,[te(ae,20,pe),[ae[0]+14,P-4]],3,"#8a6442"));let Ve=_<0?t.propL:t.propR;if(aa(n,ae,pe,D,_,nt,s),Ve&&jn(n,Ve,ae,pe,_,s,_<0?t.propCorL:t.propCorR,t.fase??0,nt),e.relogio&&_===1&&v(n,[te(te(ae,-14,pe),19*c,pe+Math.PI/2),te(te(ae,-14,pe),19*c,pe-Math.PI/2)],11,e.relogio),e.jacket)I(n,Je([Le,te(ae,-8,pe)],[46*c,40*c]),Ce,s),v(n,[te(te(ae,-10,pe),20,pe+Math.PI/2),te(te(ae,-10,pe),20,pe-Math.PI/2)],5,Z(Ce,[.72,.72,.82]));else{let xt=Je([Le,te(ae,-4,pe)],[40*c,34*c]);if(I(n,xt,nt,s),e.faixasPunho){let Pe=tt(e.faixasPunho,ze);n.clip(xt,()=>{I(n,Je([te(ae,-44,pe),te(ae,-2,pe)],[42*c,38*c]),Pe,s,{shadow:!1,rim:2});for(let De of[-14,-26,-38])v(n,[te(te(ae,De,pe),22*c,pe+Math.PI/2),te(te(ae,De+5,pe),22*c,pe-Math.PI/2)],2.4,Z(Pe,[.72,.72,.78]))})}if(e.tatuagem&&_===-1){let Pe=te(Le,60*o.arm,pe);v(n,V(Pe[0],Pe[1],9,9,0,5),2.2,"#2b3a5e"),v(n,[te(Pe,-16,pe),te(Pe,16,pe)],1.6,"#2b3a5e")}}}if(ee!==2){if(e.jacket)I(n,Je([xe,Le],[54*c,48*c]),Ce,s);else if(I(n,Je([xe,Le],[46*c,42*c]),nt,s),!e.tank&&!e.semCamisa){let Ve=Je([bt(-6),bt(70*o.arm)],[60*c,56*c]);if(I(n,Ve,Ce,s),e.estampa&&n.clip(Ve,()=>zn(n,e.estampa,e.shirt,e.shirt2??"#f8f4ea",xe[1]-60,xe[1]+110)),e.time){let xt=bt(62*o.arm);v(n,[te(xt,28*c,me+Math.PI/2),te(xt,28*c,me-Math.PI/2)],6,e.shirt2??"#ffd400")}}}},Ut=(_=!1)=>({p:n,L:e,light:s,lw:c,psi:we,lean:U,cor:T=>tt(T,_)}),jt={hipY:H,kT:o.torso*1.037,eixo:_=>M(_)+i*8,sw:o.sw,ww:o.ww,hw:o.hw},ir=(_,T,D,Y,ee)=>{let{E:oe,W:xe,ua:Le,fa:ae}=D,me=J((Math.abs(_<0?p[0]:f[0])-40)/110,0,1),pe=[D.S0[0]-_*8*me*(1-r),D.S0[1]-14*me],ze=e.bionic===_,nt=ze?ws:tt(e.skin,Y);ee!==1&&e.bengala&&_===1&&(v(n,[te(xe,20,ae),[xe[0]+14,P-4]],11,"#6b4a2e"),v(n,[te(xe,20,ae),[xe[0]+14,P-4]],3,"#8a6442"));let Ce=_<0?t.propL:t.propR,bt=_<0?t.propCorL:t.propCorR,Ve=Ce&&jo.includes(Ce),xt=_*$,Pe=(Ve?Ce:void 0)??(_<0?t.pegaL:t.pegaR)??(yt&&yt.s===_?yt.prop:void 0);if(Ce&&Ve&&ee!==1){let De=Fn(Oe(_,D.S0,xe,_<0?p:f)),at=oi(Ce,xe,ae,De),mt=Math.sin(ae);ds(n,Ce,at.C,at.ang*(1-J((_<0?t.alvoLk:t.alvoRk)??0,0,1)),ki(mt,De),s,{cor:bt,fase:t.fase,at:r,chao:P})}if(Yo(Ut(Y),{s:xt,S:pe,E:oe,W:xe,z:D.b3?[D.b3.dS,D.b3.dE,D.b3.dW]:void 0,mao:T,pega:Pe?Dt[Pe]:void 0,abre:_<0?t.abreL:t.abreR,forca:Ce?1:_<0?t.pegaLk:t.pegaRk,metal:ze,parte:ee,quebra:_<0?t.pulsoL:t.pulsoR,jaqueta:ze?void 0:e.jacket}),ee!==2&&!e.tank&&!e.jacket&&!ze&&!e.semCamisa){let De=at=>[L(pe[0],oe[0],at/(150*o.arm)),L(pe[1],oe[1],at/(150*o.arm))];if(e.estampa&&n.clip(Je([De(2),De(70*o.arm)],[50*c,50*c]),()=>zn(n,e.estampa,e.shirt,e.shirt2??"#f8f4ea",pe[1]-60,pe[1]+110)),e.time){let at=De(70*o.arm);v(n,[te(at,25*c,Le+Math.PI/2),te(at,25*c,Le-Math.PI/2)],6,e.shirt2??"#ffd400")}}if(ee!==1){if(Ce&&!Ve&&jn(n,Ce,xe,ae,_,s,bt,t.fase??0,nt),e.relogio&&_===1&&v(n,[te(te(xe,-10,ae),13*c,ae+Math.PI/2),te(te(xe,-10,ae),13*c,ae-Math.PI/2)],10,e.relogio),e.tatuagem&&_===-1&&!e.jacket){let De=te(oe,60*o.arm,ae);v(n,V(De[0],De[1],9,9,0,5),2.2,"#2b3a5e"),v(n,[te(De,-16,ae),te(De,16,ae)],1.6,"#2b3a5e")}if(ze&&(t.blades??0)>.02)for(let De of[-1,0,1]){let at=te(te(xe,-46,ae),De*10,ae+Math.PI/2),mt=te(at,50+150*t.blades-Math.abs(De)*24,ae);I(n,[te(at,5,ae+Math.PI/2),mt,te(at,5,ae-Math.PI/2)],"#e8eef6",s,{rim:2.5})}}},dn=(_,T)=>{let D=ie(_),Y=_*ne(T[0]),ee=T[1],oe=q===0&&Math.abs(T[0])>44,xe=oe?[D[0]+Math.sin(Y)*N,D[1]+Math.cos(Y)*N]:[D[0]+Math.sin(Y)*N*(1-.22*ee)+_*10*ee,D[1]+Math.cos(Y)*N*(1-.22*ee)],Le=Y-Math.sign(Y||1)*ee*1.85,ae=oe?[xe[0]+Math.sin(Le)*O,Math.min(P-R,xe[1]+Math.cos(Le)*O)]:[xe[0]+Math.sin(Y*.4)*O*(1-.22*ee)-_*6*ee,P-R];if(q>0){let Pe=[D[0]+ce*N*.95*r+_*16*(1-r),D[1]+K],De=[Pe[0]+ce*8*r+_*4*(1-r),P-R];xe[0]=L(xe[0],Pe[0],q),xe[1]=L(xe[1],Pe[1],q),ae[0]=L(ae[0],De[0],q)}if(!oe&&_e&&ee>0&&q<1){let Pe=(1-q)*r*ee;xe[0]+=Ee*N*.42*Pe-_*10*ee*r,ae[0]-=Ee*O*.1*Pe}ke[_<0?0:1]={H:D,K:[xe[0],xe[1]],A:[ae[0],ae[1]]};let me=ae[1]+R,pe=_===be,ze=tt(e.pants,pe),nt=tt(e.skin,pe);if(a){let Pe=(1-r)*(60*ee*(1-q)+150*q),De=J(r/.6,0,1),at=De*De*(3-2*De);$o(Ut(pe),{s:_*$,H:D,K:[xe[0],xe[1]],A:[ae[0],ae[1]],chao:me,z:[0,Pe*$,q*150*(1-r)*$],pe:L(he?180-_*22:oe?_*70:_*22,Ee*90,at),ar:Math.max(0,975-me)});return}let Ce=r>.2?Math.sign(i):_*.35,bt=50+30*r,Ve=e.calcado??(e.chinelo?"chinelo":"tenis");if(Ve==="chinelo"||Ve==="sandalia"){let Pe=ae[0]+(r<.3?_*8:Ce*14),De=r<.3?30:46;I(n,Je([[Pe-De,me-5],[Pe+De,me-5]],[10,10]),tt(e.shoes,pe),s,{rim:2.5}),I(n,r<.3?V(Pe,me-20,24,16):Je([[ae[0]-Ce*8,me-22],[ae[0]+Ce*34,me-16]],[28,22]),nt,s,{rim:3}),v(n,r<.3?C([Pe-22,me-12],[Pe,me-30],[Pe+22,me-12],6):[[ae[0]+Ce*12,me-30],[ae[0]+Ce*22,me-10]],7,tt(e.shoes,pe)),Ve==="sandalia"&&v(n,r<.3?[[Pe-20,me-34],[Pe+20,me-34]]:[[ae[0]-Ce*8,me-34],[ae[0]-Ce*4,me-12]],6,tt(e.shoes,pe))}else if(Ve==="descalco"){if(I(n,r<.3?V(ae[0]+_*8,me-14,30,15):Je([[ae[0]-Ce*12,me-18],[ae[0]+Ce*40,me-10]],[30,18]),nt,s,{rim:3}),r<.3)for(let Pe=0;Pe<4;Pe++)v(n,[[ae[0]+_*8-16+Pe*10,me-6],[ae[0]+_*8-16+Pe*10,me-13]],2,Z(nt,[.72,.6,.58]))}else{let Pe=Ve==="botina"?1.5:1,De=Ve==="sapato"?4:Ve==="tenisMola"?14:8,at=Ve==="sapato"?Z(e.shoes,[.55,.55,.6]):e.sole;if(r<.3){let mt=ae[0]+_*8,Hn=[...V(mt,me-14*Pe,34,26*Pe,0,24,180,360),[mt+34,me-2],[mt-34,me-2]];if(I(n,Hn,tt(e.shoes,pe),s,{rim:3.5}),Ve==="botina")for(let Tn=0;Tn<3;Tn++)v(n,[[mt-8,me-46+Tn*10],[mt+8,me-46+Tn*10]],2.5,Z(e.shoes,[.6,.6,.6]));v(n,[[mt-32,me-2-De*.5],[mt+32,me-2-De*.5]],De,at)}else{let mt=[ae[0]+Ce*bt,me-8],Hn=[ae[0]-Ce*(14+10*r),me-6],Tn=[[Hn[0],me-34*Pe],...C([ae[0]+Ce*10,me-40*Pe],[ae[0]+Ce*bt*.7,me-30],[mt[0],me-14],6),[mt[0]+Ce*4,me-2],[Hn[0],me-2]];I(n,Tn,tt(e.shoes,pe),s,{rim:3.5}),v(n,[[Hn[0]+Ce*2,me-3-De*.5],[mt[0]+Ce*2,me-3-De*.5]],De,at)}}let xt=e.shorts||e.skirt||e.vestido;I(n,Je([xe,[ae[0],ae[1]-2]],[(xt?42:54)*c,(xt?34:46)*c]),xt?nt:ze,s),I(n,Je([D,xe],[(xt?54:68)*c,(xt?44:58)*c]),xt?nt:ze,s),e.shorts&&I(n,Je([te(D,-10,Y),te(D,N*.5,Y)],[74*c,66*c]),ze,s)},Qe=ln*o.head,qe=[M(S)+(a?i*10:i*6+(_e?Ee*r*8:0)),S-6+(a?3:0)];_e&&(Te={ombroX:108*o.sw-22,ombroY:A+16,ombroZ:-6,braco:150*o.arm,antebraco:136*o.arm,shY:A,waistY:w,hipY:H,HW:80*o.hw,hy:qe[1]-Qe,R:Qe,eixo:_=>M(_)+i*8,psi:we,cabT:a&&!he&&!d?u:void 0,cabRot:ne(t.headTilt??0)});let ye=[Ue(-1,p),Ue(1,f)],yt=null;if(a)for(let _ of[1,-1]){let T=_<0?t.propL:t.propR,D=T?Dt[T]?.outra:void 0,Y=_<0?f:p;if(!T||!D||(_<0?t.propR??t.maoR??t.alvoR:t.propL??t.maoL??t.alvoL))continue;let ee=_<0?0:1,oe=ye[ee],xe=Fn(Oe(_,oe.S0,oe.W,_<0?p:f)),Le=oi(T,oe.W,oe.fa,xe),ae=ye[1-ee].S0,me=Oe(-_,ae,ye[1-ee].W,Y);if(me.solto*=1-J((_<0?t.alvoLk:t.alvoRk)??((_<0?t.alvoL:t.alvoR)?1:0),0,1),me.solto<.02||_e&&Math.abs(Y[1])>50)continue;let pe=hs(Le.C,Le.ang,D(xe)),ze=pe;for(let Ce=0;Ce<8;Ce++){let bt=Sn({...me,prop:void 0,W:ze}),Ve=te(ze,32,bt.fa);ze=[ze[0]+(pe[0]-Ve[0])*.7,ze[1]+(pe[1]-Ve[1])*.7]}let nt=ye[1-ee].W;ye[1-ee]=Sn({...me,prop:void 0,W:[L(nt[0],ze[0],me.solto),L(nt[1],ze[1],me.solto)]}),me.solto>.5&&(yt={s:-_,prop:T});break}let $t=_=>(_<0?t.handL:t.handR)??"relaxed",Vt=ye.map((_,T)=>_e&&_.b3&&Te&&!ve[T]?Ho(_.b3,T?1:-1,be,Te,[qe[0],qe[1]-Qe]):a?Ko(_,T?1:-1,be,he,[qe[0],qe[1]-Qe],Qe):null),gi=()=>{let _=t.pegaL?-1:1,T=_<0?0:1,D=Oe(_,ye[T].S0,ye[T].W,_<0?p:f),Y=Math.sin(Sn({...D,W:xs(t.solto.tipo,t.solto.C,D)}).fa);return ki(Y,Fn(D))};if(a&&!he&&Vt.forEach((_,T)=>{let D=T?t.propR:t.propL;_&&D&&(T?1:-1)===be&&r<.37&&Dt[D]?.postura&&(!_e||ve[T])&&(_.cima=1,_.baixo=Math.max(1,_.baixo)),_&&(D==="microfone"||D==="pao")&&ye[T].W[1]<A+120&&(_.baixo=2)}),a&&he&&Vt.forEach((_,T)=>{let D=ye[T],Y=T?1:-1,ee=T?t.propR:t.propL,oe=ee&&Dt[ee]?.postura||yt?.s===Y||(T?t.alvoR??t.pegaR:t.alvoL??t.pegaL);if(!_||!oe||_e&&!ve[T]&&yt?.s!==Y&&!(T?t.alvoR:t.alvoL))return;let xe=L(Q,k,J((w-D.W[1])/(w-A),0,1));D.W[1]>A-20&&Math.abs(D.W[0]-M(D.W[1]))<xe+34&&Math.abs(D.E[0]-M(D.E[1]))>xe-6&&(_.baixo=0)}),a&&_e&&!he&&Vt.forEach((_,T)=>{let D=T?t.maoR:t.maoL,Y=(T?t.maoRk:t.maoLk)??(D?1:0);!_||!D?.ponta||Y<.45||(["nariz","boca","olhos","testa","queixo","bochecha","rosto","cabeca","orelha","pescoco"].includes(D.em)?_.baixo=2:(D.em==="bracoOposto"||D.em==="pulsoOposto")&&(_.baixo=1))}),a&&_e&&!he&&be&&r>.7){let _=be<0?0:1,T=Vt[_];if(T&&T.cima===0&&T.baixo===1&&!ve[_]&&yt?.s!==be&&!(_?t.maoR??t.alvoR:t.maoL??t.alvoL)){let D=ye[_];(D.W[0]-D.S0[0])*i<40&&(T.baixo=0)}}let An=_=>{a&&t.solto&&_===(t.pegaL?Vt[0].baixo:t.pegaR?Vt[1].baixo:1)&&ds(n,t.solto.tipo,t.solto.C,t.solto.ang??0,t.solto.l??gi(),s,{cor:t.solto.cor,fase:t.fase,at:r,chao:P});for(let T of yt?[-yt.s,yt.s]:be?[be,-be]:[-1,1]){let D=T<0?0:1,Y=Vt[D],ee=T<0?p:f;a&&_e&&!he&&T!==be&&Y.cima===1&&Y.baixo===0&&(T<0?t.maoL:t.maoR)?.em!=="costas"&&(Y.baixo=1),Y.baixo===_&&Y.cima===_?Kt(T,ee,$t(T),ye[D],0):(Y.baixo===_&&Kt(T,ee,$t(T),ye[D],2),Y.cima===_&&Kt(T,ee,$t(T),ye[D],1))}},zs=()=>{for(let[_,T]of[[e.mochila,0],[e.mochilaTermica,34]]){if(!_)continue;let D=M(A+90)-i*(60+T),Y=(k+16+T)*(1-.45*r)+T*r,ee=A-6-T*1.4,oe=w+16;I(n,[[D-Y,ee+14],[D-Y+14,ee],[D+Y-14,ee],[D+Y,ee+14],[D+Y,oe],[D-Y,oe]],_,s),v(n,[[D-Y+8,ee+40],[D+Y-8,ee+40]],3,Z(_,[.7,.7,.78]))}};if(he||zs(),e.esferasCostas){let _=n.g;for(let T=0;T<5;T++){let D=Math.PI*.92+T/4*Math.PI*1.16+Math.sin((t.fase??0)*3+T)*.06,Y=M(A)+Math.cos(D)*168,ee=A+35+Math.sin(D)*168;_.save(),_.shadowColor=e.esferasCostas,_.shadowBlur=22,I(n,V(Y,ee,16,16,0,20),"#1e293b",s,{rim:3}),n.poly(V(Y,ee,9,9,0,16),e.esferasCostas,0),_.restore()}}if(e.capa){let _=i>=0?-1:1,T=(t.hairSwing??0)*24+Math.sin((t.fase??0)*4.8)*18,D=M(A)-k-8,Y=M(A)+k+8,ee=P-52,oe=e.capaForro??Z(e.capa,[.78,.78,.88]),xe=[[D,A+6],[Y,A+6],...C([Y+_*24,w],[Y+_*68+T*.8,H+90],[Y+_*92+T*1.2,ee-8],8),...C([M(ee)+_*65+T,ee+14],[M(ee)+_*10+T*.5,ee-6],[D+_*45+T*.6,ee+10],8),...C([D+_*32+T*.4,H+90],[D+_*12,w],[D,A+6],8)];I(n,xe,oe,s,{rim:3.5});for(let Le of[-.35,.05,.42])v(n,C([M(A)+Le*k,A+24],[M(H)+Le*k*1.3+_*38+T*.5,H+60],[M(ee)+Le*k*1.6+_*64+T,ee-12],8),3,Z(oe,[.72,.72,.8]))}if(e.cachecol){let _=i>=0?-1:1,T=(t.hairSwing??0)*24+Math.sin((t.fase??0)*5.2)*16,D=M(S)+i*8,Y=[[D+_*14,S+10],...C([D+_*72,S+12+T*.4],[D+_*128,S+46+T*.8],[D+_*158,S+96+T],8),[D+_*134,S+124+T],...C([D+_*104,S+80+T*.8],[D+_*56,S+46+T*.4],[D+_*8,S+38],8)];I(n,Y,Z(e.cachecol,[.85,.85,.92]),s,{rim:3})}if(e.chapeu==="bandana"){let _=i>=0?1:-1,T=Math.sin((t.fase??0)*6)*10,D=e.chapeuCor??"#dc2626",Y=qe[0]-_*Qe*.88,ee=qe[1]-Qe-34;for(let oe of[0,16])I(n,[[Y,ee+oe*.4],...C([Y-_*32,ee+oe-6+T*.4],[Y-_*68,ee+oe+8+T],[Y-_*96,ee+oe+24+T],6),[Y-_*88,ee+oe+36+T],...C([Y-_*60,ee+oe+18+T],[Y-_*28,ee+oe+8+T*.4],[Y,ee+oe*.4+10],6)],Z(D,[.86,.86,.92]),s,{rim:2})}a&&Ms(e.hairStyle,d)?e.capuz||ys(n,e,qe[0],qe[1]-Qe,Qe,u,d,s,t.hairSwing??0,"corpo"):he||Si(n,e,qe[0],qe[1]-Qe,Qe,i,s,t.hairSwing??0),_e||a?(be&&dn(be,be<0?g:x),An(0)):be&&(dn(be,be<0?g:x),Kt(be,be<0?p:f,(be<0?t.handL:t.handR)??"relaxed"));for(let _ of[-1,1])_!==be&&dn(_,_<0?g:x);let qa=[[M(w+26)-se*.96,w+26],[M(w+26)+se*.96,w+26],[ie(1)[0]+34*le,H+26],[M(H),H+34],[ie(-1)[0]-34*le,H+26]];if(e.skirt||e.vestido){let _=H+N*(e.vestido?.85:.62),T=(se+(e.vestido?44:34))*(1-.2*r),D=e.vestido?e.shirt:e.pants,Y=[[M(w+26)-se*.92,w+24],[M(w+26)+se*.92,w+24],[M(_)+T+10,_],...C([M(_)+T,_+4],[M(_),_+16],[M(_)-T,_+4],8),[M(_)-T-10,_]];if(a&&e.skirt&&!e.vestido){let oe=H-26,xe=se*.84;Y[0]=[M(oe)+i*6-xe,oe],Y[1]=[M(oe)+i*6+xe,oe]}let ee=a&&q>.02?_n([...Y.slice(0,2),...ke.flatMap(oe=>[...V(oe.H[0],oe.H[1],40*c,40*c,0,16),...V(L(oe.H[0],oe.K[0],.86*q),L(oe.H[1]+70*(1-q),oe.K[1]+6,q),37*c,37*c,0,16)])]):null;if(I(n,ee??Y,D,s),e.vestido&&e.estampa&&n.clip(Y,()=>zn(n,e.estampa,D,e.shirt2??"#f8f4ea",w,_+30)),!ee)for(let oe of[-.5,0,.5])v(n,[[M(w)+oe*se*.8,w+40],[M(_)+oe*T*1.1,_+8]],3,Z(D,[.7,.7,.78]))}else if(a){let _=o.hw*le,T=D=>M(D)+i*4;n.poly([[T(H-26)-66*_,H-30],[T(H-26)+66*_,H-30],[T(H)+58*_,H+16],[T(H)+12*_,H+40],[T(H)-12*_,H+40],[T(H)-58*_,H+16]],e.pants,0),r<.7&&v(n,C([T(H)+3,H-10],[T(H)+4,H+14],[T(H),H+40],6),2.6,Z(e.pants,[.62,.54,.6]))}else I(n,qa,e.pants,s);let je=M(S)+i*8;e.moletom&&!e.capuz&&I(n,V(je-i*20,S+6,74*(1-.3*r),34),Z(e.jacket??e.shirt,[.82,.82,.9]),s),a||I(n,Je([[je,S-34],[je,S+26]],[50*c,54*c]),Z(e.skin,[.9,.86,.88]),s,{shadow:!1,rim:0});let Ct=a?ta(Ut(),jt):[[M(S+28)-34*le,S+26],...C([M(A)-k+20,A+2],[M(A)-k-6,A+40],[M(A+110)-k+18,A+150],6),[M(w)-Q-6,w],[M(w+40)-se,w+40],[M(w+40)+se,w+40],[M(w)+Q+6,w],...C([M(A+110)+k-18,A+150],[M(A)+k+6,A+40],[M(A)+k-20,A+2],6),[M(S+28)+34*le,S+26]],Vs=()=>{if(!(o.belly>0))return null;let _=i>=0?1:-1,T=M(w-20)+_*r*(o.preg?110:40),D=o.preg?w-16:w-12;return V(T,D,(o.preg?se*.9:se*1.02+10)*(1-.3*r)+r*(o.preg?70:40),o.preg?88:74,0,40)};a&&o.belly>0&&I(n,Vs(),e.shirt,s);let j=M(A)+i*26;if(e.jacket&&!he){a?Hi(Ut(),jt,Ct,he?[ye[1].S0,ye[0].S0]:[ye[0].S0,ye[1].S0],he?[ye[1].E,ye[0].E]:[ye[0].E,ye[1].E],e.jacket):I(n,Ct,e.jacket,s,{flat:.45});let _=44*(1-.3*r),T=[[j-_,S+22],...C([j-22,S+24],[j,S+40],[j+22,S+24],5),[j+_,S+22],[j+_*.82,w+40],[j-_*.82,w+40]];n.clip(Ct,()=>{I(n,T,e.shirt,s,{rim:3}),e.estampa&&n.clip(T,()=>zn(n,e.estampa,e.shirt,e.shirt2??"#f8f4ea",S,w+50))});for(let D of[-1,1]){if(D*i>.6)continue;let Y=1-.45*r;I(n,[[j+D*36*Y,S+14],[j+D*70*Y,S+24],[j+D*50*Y,S+76]],Z(e.jacket,[.86,.88,.96]),s,{rim:3})}e.print&&r<.6&&Ss(n,e.print,j,S+92,_*1.6,e.shirt)}else if(e.semCamisa){a?Hi(Ut(),jt,Ct,he?[ye[1].S0,ye[0].S0]:[ye[0].S0,ye[1].S0],he?[ye[1].E,ye[0].E]:[ye[0].E,ye[1].E],e.skin):I(n,Ct,e.skin,s,{flat:.45});let _=Z(e.skin,[.78,.64,.62]),T=Z(e.skin,[.62,.44,.44]),D=1-.42*r;n.clip(Ct,()=>{for(let Y of[-1,1])v(n,C([j+Y*6*D,A+62],[j+Y*34*D,A+74],[j+Y*60*D,A+56],6),3.6,_);v(n,[[j,A+74],[j,w+6]],2.8,_);for(let Y of[104,134])v(n,[[j-26*D,A+Y],[j-6*D,A+Y+4]],2.6,_),v(n,[[j+6*D,A+Y+4],[j+26*D,A+Y]],2.6,_);v(n,[[j+22*D,A+34],[j+48*D,A+52]],3.2,T),v(n,[[j+28*D,A+46],[j+44*D,A+58]],2.4,T),v(n,[[j-44*D,A+92],[j-24*D,A+104]],2.8,T)})}else a?Hi(Ut(),jt,Ct,he?[ye[1].S0,ye[0].S0]:[ye[0].S0,ye[1].S0],he?[ye[1].E,ye[0].E]:[ye[0].E,ye[1].E],e.shirt):I(n,Ct,e.shirt,s,{flat:.45}),e.estampa&&n.clip(Ct,()=>zn(n,e.estampa,e.shirt,e.shirt2??"#f8f4ea",S,w+50)),e.tank&&n.clip(Ct,()=>{for(let _ of[-1,1]){let T=M(A)+_*(k+10),D=j+_*30;I(n,[[D+_*8,S+10],[T,A-10],[T,A+110],...C([M(A)+_*(k-6),A+100],[M(A)+_*(k-34),A+50],[D+_*18,S+40],6)],e.skin,s,{rim:0,shadow:!1})}I(n,C([j-34,S+20],[j,S+80],[j+34,S+20],10),e.skin,s,{rim:0,shadow:!1})}),e.time?v(n,[[j-30,S+24],[j,S+62],[j+30,S+24]],8,e.shirt2??"#ffd400"):a||v(n,C([j-30,S+26],[j,S+48],[j+30,S+26],6),5,Z(e.shirt,[.7,.7,.8])),e.print&&r<.6&&!o.belly&&Ss(n,e.print,j,S+110,118*(1-.4*r),e.shirt);if(a){let _=na(Ut(),jt,[qe[0],qe[1]-Qe],Qe);if(he&&!e.semCamisa){let T=Math.floor(_.length/2),D=_[0][1],Y=[..._.slice(T),_[0]].map(([ee,oe])=>[ee,D+(oe-D)*.5]);n.poly([...Y,..._.slice(0,T+1).map(([ee,oe])=>[ee,oe+5])],e.shirt,0),v(n,Y,5,Z(e.shirt,[.7,.7,.8]))}else!e.semCamisa&&!e.time&&v(n,_.slice(0,Math.floor(_.length/2)+1),5,Z(e.shirt,[.7,.7,.8]))}if(o.belly>0){let _=Vs(),T=(e.vestido||!e.jacket,e.shirt);I(n,_,T,s,a?{rim:0,shadow:!1}:{flat:.4}),e.estampa&&n.clip(_,()=>zn(n,e.estampa,T,e.shirt2??"#f8f4ea",w-96,w+70)),e.print&&r<.6&&Ss(n,e.print,j,(o.preg?w-16:w-12)-10,110,e.shirt)}if(e.time&&r<.75){let _=j-34*(1-r),T=A+62;I(n,V(_,T,17,17),e.shirt2??"#ffd400",s,{shadow:!1,rim:2.5}),n.poly(V(_,T,10,10),e.shirt,0),n.dot(_,T,4,e.shirt2??"#ffd400")}if(e.moletom&&r<.8){let _=e.jacket??e.shirt,T=1-.4*r;I(n,[[j-50*T,w-30],[j+50*T,w-30],[j+64*T,w+30],[j-64*T,w+30]],Z(_,[.92,.92,.97]),s,{rim:2.5});for(let D of[-1,1])v(n,[[j+D*14*T,S+32],[j+D*16*T,S+96]],4,"#f4f1ea")}if(e.colete){let _=1-.4*r;n.clip(Ct,()=>{for(let T of[-1,1]){if(T*i>.6)continue;let D=[[j+T*26*_,S+26],[M(A)+T*(k+20),A+10],[M(A)+T*(k+20),w+44],[j+T*22*_,w+44]];I(n,D,e.colete,s,{rim:3});for(let Y of[A+70,w-6])v(n,[[j+T*26*_,Y],[M(Y)+T*(k+12),Y]],10,"#e9edf2")}})}if(e.avental&&r<.85){let _=1-.35*r,T=S+64,D=H+N*.55;I(n,[[j-40*_,T],[j+40*_,T],[j+(Q+4)*_,w],[j+(se+6)*_,D],[j-(se+6)*_,D],[j-(Q+4)*_,w]],e.avental,s),v(n,[[j-36*_,T],[j-22*_,S+18]],5,e.avental),v(n,[[j+36*_,T],[j+22*_,S+18]],5,e.avental),v(n,[[M(w)-Q-8,w+4],[M(w)+Q+8,w+4]],5,Z(e.avental,[.75,.75,.82])),I(n,[[j-26*_,w+30],[j+26*_,w+30],[j+26*_,w+64],[j-26*_,w+64]],Z(e.avental,[.9,.9,.96]),s,{shadow:!1,rim:2})}if(e.jaleco&&r<.9){let _=e.jacket??"#f4f4f0",T=H+N*.6,D=1-.4*r;for(let Y of[-1,1])I(n,[[j+Y*8*D,w+30],[M(w)+Y*(se+10),w+30],[M(T)+Y*(se+22),T],[j+Y*14*D,T]],_,s,{rim:3})}if(he)zs();else if((e.mochila||e.mochilaTermica)&&r<.6)for(let _ of[-1,1])v(n,C([M(A)+_*(k-34),A-2],[M(A+60)+_*(k-24),A+70],[M(w)+_*(Q-6),w+6],6),12,Z(e.mochila??e.mochilaTermica,[.78,.78,.86]));if(e.pochete&&r<.8&&(v(n,[[M(A)+k-30,A+8],[M(w)-Q+10,w+10]],9,Z(e.pochete,[.6,.6,.66])),I(n,Je([[j-34,A+110],[j+20,A+96]],[44,40]),e.pochete,s,{rim:3})),e.corrente&&r<.8&&(v(n,C([j-26,S+26],[j,S+74],[j+26,S+26],10),4,Kn),n.dot(j,S+76,6,Kn)),e.cracha&&r<.8&&(v(n,[[j-22,S+26],[j-4,S+112],[j+22,S+26]],3.5,e.cracha),I(n,[[j-20,S+108],[j+14,S+108],[j+14,S+150],[j-20,S+150]],"#f8f4ea",s,{shadow:!1,rim:2}),n.poly([[j-16,S+114],[j+10,S+114],[j+10,S+122],[j-16,S+122]],e.cracha,0)),e.tie&&r<.75){let _=[[j-9,S+30],[j+9,S+30],[j+6,S+46],[j+15,w+10],[j,w+26],[j-15,w+10],[j-6,S+46]];I(n,_,e.tie,s,{rim:2.5})}if(e.capa){let _=M(A)-k+6,T=M(A)+k-6,D=[[_,A+6],...C([je-34,S+22],[je,S+34],[je+34,S+22],8),[T,A+6],[T-10,A+32],...C([je+28,S+56],[je,S+64],[je-28,S+56],8),[_+10,A+32]];I(n,D,e.capa,s,{rim:3}),I(n,V(j,S+48,12,12,0,16),Kn,s,{shadow:!1,rim:2})}if(e.cachecol){let _=46*(1-.28*r),T=[...C([je-_,S-2],[je,S+6],[je+_,S-2],8),...C([je+_+5,S+26],[je,S+38],[je-_-5,S+26],8)];I(n,T,e.cachecol,s,{rim:3}),v(n,C([je-_+4,S+12],[je,S+22],[je+_-4,S+12],8),3.2,Z(e.cachecol,[.74,.74,.82])),e.cachecol2&&v(n,C([je-_+8,S+22],[je,S+31],[je+_-8,S+22],8),6,e.cachecol2)}if(e.faixaCintura){let _=e.faixaCintura,T=Z(_,[.76,.76,.86]),D=M(w+26)-(se+6),Y=M(w+26)+(se+6),ee=[...C([D,w+12],[M(w+14),w+22],[Y,w+12],6),...C([Y+3,w+44],[M(w+44),w+52],[D-3,w+44],6)];I(n,ee,_,s,{rim:2.5}),v(n,C([D+4,w+28],[M(w+28),w+37],[Y-4,w+28],6),3,T);let oe=i>=0?-1:1,xe=(t.hairSwing??0)*18+Math.sin((t.fase??0)*5.8)*14,Le=M(w+30)+oe*(se*.42),ae=w+38;for(let[me,pe]of[[112,0],[88,oe*18]])I(n,[[Le+pe-10,ae],[Le+pe+10,ae],...C([Le+pe+oe*18+xe*.4,ae+me*.55],[Le+pe+oe*28+xe,ae+me],[Le+pe+oe*10+xe,ae+me+6],6),[Le+pe-10+oe*12+xe*.7,ae+me*.55]],_,s,{rim:2});I(n,V(Le,ae,15,13,0,14),_,s,{shadow:!1,rim:2})}if(e.core&&r<.7){let[_,T]=[j-26*(1-r),A+70],D=n.g;D.save(),D.shadowColor="#ffd35a",D.shadowBlur=26,n.poly(V(_,T,20,20),"#3a3f4a",0),D.restore(),n.poly(V(_,T,12,12),"#ffe28a",0),n.poly(V(_,T,6,6),"#fffbe8",0),v(n,V(_,T,20,20),3,"#9aa3b2")}if(_e||a)An(1);else if(be){let _=-be;Kt(_,_<0?p:f,(_<0?t.handL:t.handR)??"relaxed")}else for(let _ of[-1,1])Kt(_,_<0?p:f,(_<0?t.handL:t.handR)??"relaxed");o.head!==1&&(n.g.save(),n.g.translate(qe[0],qe[1]),n.g.scale(o.head,o.head),n.g.translate(-qe[0],-qe[1]));try{Rh(n,e,a?{...t,costas:d}:t,[qe[0],qe[1]-ln],u,s,!0)}finally{o.head!==1&&n.g.restore()}(_e||a)&&An(2),t.juntas&&ke[0]&&ke[1]&&t.juntas({ombro:[ye[0].S0,ye[1].S0],cotovelo:[ye[0].E,ye[1].E],punho:[ye[0].W,ye[1].W],quadril:[ke[0].H,ke[1].H],joelho:[ke[0].K,ke[1].K],tornozelo:[ke[0].A,ke[1].A],pescoco:[M(S),S],cabeca:[qe[0],qe[1]-Qe],R:Qe,chao:P,braco3:[ye[0].b3,ye[1].b3],...a?{ponta:[-1,1].map((_,T)=>Zo(ye[T],_<0?t.handL:t.handR,_<0?t.pulsoL:t.pulsoR,c))}:{}}),t.field&&Ph(n,B,(P+S-ln*2)/2,t.field,t.fieldHit??0)},ws="#8e98a8",Xi="#ffcf4a",Eh=(n,e,t,i,r,s,o,c,a,l,h)=>{let m=a?Z(ws,[.8,.8,.86]):ws;aa(n,i,s,o,c,m,l),I(n,Je([t,te(i,-6,s)],[44,40]),m,l),I(n,Je([e,t],[52,46]),Z(m,[.92,.94,1]),l);let d=n.g;if(d.save(),d.shadowColor=Xi,d.shadowBlur=12,v(n,[te(t,14,s),te(i,-24,s)],3.5,Xi),v(n,[te(e,26,r),te(t,-16,r)],3.5,Xi),n.poly(V(t[0],t[1],9,9),Xi,0),d.restore(),v(n,[te(te(t,34,s),18,s+Math.PI/2),te(te(t,34,s),18,s-Math.PI/2)],3,Z(m,[.6,.6,.66])),h>.02)for(let u of[-1,0,1]){let p=te(te(i,-46,s),u*10,s+Math.PI/2),f=te(p,50+150*h-Math.abs(u)*24,s);I(n,[te(p,5,s+Math.PI/2),f,te(p,5,s-Math.PI/2)],"#e8eef6",l,{rim:2.5})}},Ph=(n,e,t,i,r)=>{let s=n.g,o=290,c=470,a=V(e,t,o,c,0,72);if(s.save(),s.globalAlpha=.18*i,n.poly(a,"#9fe8ff",0),s.globalAlpha=(.55+.45*r)*i,s.shadowColor="#7fe0ff",s.shadowBlur=24,s.beginPath(),n.path(a,!0),s.strokeStyle="#c8f6ff",s.lineWidth=6,s.stroke(),r>0){s.globalAlpha=r*i;for(let l=-3;l<=3;l++)for(let h=-5;h<=5;h++){let m=e+l*70+h%2*35,d=t+h*60;((m-e)/o)**2+((d-t)/c)**2>.95||v(n,V(m,d,32,32,0,6),2.5,"#d8fbff")}}s.restore()},Ss=(n,e,t,i,r,s)=>{let o=n.g,[c,a]=n.P(t,i);o.save(),o.font="bold 22px Arial",o.textAlign="center",o.textBaseline="middle";let l=o.measureText(e).width,h=Math.min(1,r/l);o.translate(c,a),o.scale(h,h),o.globalAlpha=.55;let m=parseInt(s.slice(1,3),16)+parseInt(s.slice(3,5),16)+parseInt(s.slice(5,7),16);o.fillStyle=m>450?"#2b2f45":"#fdf8ee",o.fillText(e,0,0),o.restore()},oa=(n,e,t)=>{let i=o=>[1,3,5].map(c=>parseInt(o.slice(c,c+2),16)),r=i(n),s=i(e);return"#"+r.map((o,c)=>Math.round(L(o,s[c],t)).toString(16).padStart(2,"0")).join("")},Ch=(n,e)=>{let t=e.fase??(e.breathe??0)*3,i=Math.sin(t*1.3),r=Math.sin(t*.83+1.7);return e.expr==="smile"&&(n={...n,lidUp:[.95,.95],lidLow:[.2,.2],mouthOpen:0,mouthCorner:[.75,.75],mouthW:1,cheek:.35}),{...n,look:e.look??n.look,mouthCorner:[n.mouthCorner[0]+.1+.1*i,n.mouthCorner[1]+.1+.14*r],browOut:[n.browOut[0]+.12*r,n.browOut[1]+.12*i],browIn:[n.browIn[0]+.08*i,n.browIn[1]+.08*i]}},Rh=(n,e,t,i,r,s=ne(-125),o=!1)=>{let c=!!e.anat?.fem&&!e.material,a=c&&Gi(e)>0,l=c?{...e,cilios:!0,sobrancelha:"fina",blush:!0,lip:e.labio??(a?oa(e.skin,"#c2455a",.5):oa(e.skin,"#d9707c",.28))}:e,h=o?null:fn(l.material),m=c&&t.face===void 0?Ch(Ht(t.expr??"neutral"),t):t.face!==void 0?Ht(t.face,t.faceAmt??1):t.headPitch?Ht(t.expr??"neutral"):null,d=m&&t.headPitch?{...m,headPitch:m.headPitch+t.headPitch}:m,u=d&&e.anat&&!e.material&&t.look?{...d,look:t.look}:d,p=Math.abs(r),f=ln,[b,g]=i,x=ne((t.headTilt??0)+(u?u.headTilt:0)),y=n.rot;n.rot=x?[x,b,g+f]:null;let B=t.expr??"neutral",P=!!l.anat&&!l.material,N=b+r*f*(P?.37:.5),O=P?r*.29:r,R=l.jacket??l.shirt,z=P&&Ms(l.hairStyle,t.costas),q=G=>ys(n,l,b,g,f,r,!!t.costas,s,t.hairSwing??0,G);z&&!l.capuz&&(o||q("corpo"),q("tras")),!z&&!o&&!l.capuz&&Si(n,l,b,g,f,r,s,t.hairSwing??0),l.capuz?I(n,V(b-r*10,g-12,f+24,f+8,0,48),Z(R,[.82,.82,.9]),s):z||Zs(n,l,b,g,f,r,s),l.hairStyle==="coque"&&!t.costas&&!z&&I(n,V(b-r*30,g-f-8,34,30),l.hair,s);let ce=()=>{let G=r>0?-1:1,H=b+G*f*.94*Math.cos(ne(_s(p)));Lh.includes(l.hairStyle)&&(I(n,V(H,g+10,17,22),l.skin,s,{rim:3,shadow:!1}),v(n,C([H+G*3,g-1],[H+G*-8,g+8],[H+G*2,g+20],5),3,Z(l.skin,[.72,.6,.58])),wi(n,l.brinco,H,g+10,s))};if(P)for(let G of[-1,1]){if(p>.12&&!t.costas&&G*r<0)continue;let H=b+G*f*(.94-(G*r>0?.5*p:.3*p));I(n,V(H,g+10,18,22),l.skin,s,{rim:3}),t.costas||v(n,C([H+G*4,g+2],[H+G*9,g+10],[H+G*4,g+19],4),3,Z(l.skin,[.72,.6,.58])),wi(n,l.brinco,H,g+10,s)}else for(let G of[-1,1]){if(r*G>.55)continue;let H=b+G*f*.94*(1-.5*Math.max(0,r*G))-r*f*.4*(G*r<0?1:.2);I(n,V(H,g+10,18,22),l.skin,s,{rim:3}),v(n,C([H+G*4,g+2],[H+G*9,g+10],[H+G*4,g+19],4),3,Z(l.skin,[.72,.6,.58])),wi(n,l.brinco,H,g+10,s)}if(I(n,l.anat&&!l.material?V(b,g,f,f,0,56).map(([G,H])=>{let le=J((H-g)/f,0,1);return[b+r*5*le+(G-b)*(1-(c?.2:.13)*le*le),H+(c?3:5)*le*le]}):V(b,g,f,f,0,56),l.skin,s,{flat:.5,rim:5}),t.costas){z?q("frente"):Nh(n,l,b,g,f,r,s),!z&&Dh(l.hairStyle)&&Si(n,l,b,g,f,r,s,t.hairSwing??0),l.capuz||hr(n,l.chapeu,l.chapeuCor??"#3a6ea5",l.chapeuCor2??"#f2c14e",b,g,f,r,s),l.fone&&fr(n,l.fone,b,g,f,r,s),n.rot=y,h!==null&&fn(h);return}if(l.pele&&Qs(n,l.pele,l.skin,b,g,f,N,O,s),js(n,l.barba,l.barbaCor??l.hair,b,g,f,N,O,s),l.blush&&!u)for(let G of[-1,1])O*G<-.6||(n.g.save(),n.g.globalAlpha=.32,n.poly(V(N+G*36*(1-.4*p),g+22,13,8),"#ff6f7d",0),n.g.restore());let K=r>=0?1:-1;if(c?v(n,C([N+2*K+r*5,g+10],[N+7*K+r*8,g+15],[N+1*K+r*4,g+19],6),3.8,Z(l.skin,[.62,.48,.44])):P?v(n,C([N+2*K+r*5,g+1],[N+9*K+r*9,g+14],[N+1*K+r*4,g+20],6),4.5,Z(l.skin,[.62,.48,.44])):p>.6?I(n,V(b+K*(f-3),g+12,13,11),l.skin,s,{shadow:!1,rim:3}):v(n,C([N+2*K,g+2],[N+8*K+r*6,g+14],[N+1*K,g+20],5),4.5,Z(l.skin,[.62,.48,.44])),z?q("frente"):Js(n,l,b,g,f,r,s)||Ih(n,l,b,g,f,r,s),P&&p>.12&&!l.capuz&&ce(),l.capuz){let G=n.g,H=V(b-r*8,g-6,f+24,f+22,0,48),le=V(N+r*6,g+24,f*.82*(1-.25*p),f*.98,0,48);G.save(),n.path(H,!0),G.clip(),G.shadowColor="rgba(14,10,30,0.3)",G.shadowBlur=8,G.shadowOffsetY=4,G.beginPath(),G.rect(-5e3,-5e3,1e4,1e4),le.forEach(([U,w],A)=>{let[S,M]=n.P(U,w);A?G.lineTo(S,M):G.moveTo(S,M)}),G.closePath(),G.fillStyle=R,G.fill("evenodd"),G.shadowColor="transparent",qn(n,le,R,s,4),v(n,le,2,Z(R,[.6,.6,.7])),G.restore();for(let U of[-1,1])r*U>-.5&&v(n,[[N+r*6+U*f*.5,g+f*.78],[N+r*6+U*f*.46,g+f*1.25]],4,"#f4f1ea")}if(l.hairStyle==="calvicie"&&Ks(n,b,g,f),u){let G={...u,blush:l.blush?Math.max(u.blush,.65):u.blush,fx:t.sweat?{...u.fx,sweat:Math.max(u.fx.sweat??0,1)}:u.fx};if(qs(n,l,G,b,g,f,N,O,s,t.fase??0,t.blink??0),l.olhosGlow){let H=n.g;for(let le of[-1,1]){if(O*le<-.35&&p>.65)continue;let U=N+le*26*(1-.35*Math.abs(O)),w=g-4,[A,S]=n.P(U,w);H.save(),H.globalCompositeOperation="lighter";let M=H.createRadialGradient(A,S,2,A,S,28);M.addColorStop(0,"#ffffff"),M.addColorStop(.35,l.olhosGlow),M.addColorStop(1,"rgba(0,0,0,0)"),H.fillStyle=M,H.beginPath(),H.arc(A,S,28,0,Math.PI*2),H.fill(),H.restore()}}l.glasses&&!l.oculos&&dr(n,"redondo","#2b2733",N,g,O),l.patch&&ca(n,l.patch,t.patchGlow??0,N,g,O,b)}else if(Oh(n,l,t,B,N,g,O,b),Uh(n,B,N+r*6,g+40,22*(1-.35*Math.abs(O))),t.sweat||B==="nervous"){let G=b+(r>0?-1:1)*(f-8),H=g-28;I(n,[[G,H-16],...C([G+9,H+2],[G,H+12],[G-9,H+2],6)],"#bfe6ff",s,{shadow:!1,rim:2.5})}$s(n,l.barba,l.barbaCor??l.hair,N,g,O,s),dr(n,l.oculos,l.oculosCor??"#2b2733",N,g,O),l.capuz||hr(n,l.chapeu,l.chapeuCor??"#3a6ea5",l.chapeuCor2??"#f2c14e",b,g,f,r,s),t.luzTela&&eo(n,b,g,f,t.luzTela),l.fone&&fr(n,l.fone,b,g,f,r,s),n.rot=y,h!==null&&fn(h)},zn=(n,e,t,i,r,s)=>{let o=n.g,c=-200,a=800;switch(e){case"listras":for(let l=r;l<s;l+=28)n.poly([[c,l],[a,l],[a,l+12],[c,l+12]],i,0);break;case"xadrez":o.save(),o.globalAlpha=.5;for(let l=r;l<s;l+=40)n.poly([[c,l],[a,l],[a,l+16],[c,l+16]],i,0);for(let l=c;l<a;l+=40)n.poly([[l,r],[l+16,r],[l+16,s],[l,s]],i,0);o.restore();break;case"poa":for(let l=r,h=0;l<s;l+=30,h++)for(let m=c+h%2*15;m<a;m+=30)n.dot(m,l,5,i);break;case"floral":case"chita":{let l=e==="chita",h=l?74:50,m=l?13:6,d=l?["#c5283d","#f2c14e","#3a6ea5"]:[i];for(let u=r,p=0;u<s+h;u+=h,p++)for(let f=c+p%2*h*.5,b=0;f<a;f+=h,b++){let g=d[(b+p)%d.length];l&&n.poly(V(f+18,u+14,14,7,30),"#2e8b57",0);for(let x=0;x<5;x++){let y=x/5*Math.PI*2;n.dot(f+Math.cos(y)*m,u+Math.sin(y)*m,m*.75,g)}n.dot(f,u,m*.55,l?"#fff3c4":"#f2c14e")}break}case"camuflado":{let l=m=>{let d=Math.sin(m*12.9898)*43758.5453;return d-Math.floor(d)},h=[i,Z(t,[.7,.72,.68]),Fe(t,i,.5)];for(let m=0;m<70;m++){let d=c+l(m)*(a-c),u=r+l(m+99)*(s-r);n.poly(V(d,u,18+l(m+7)*22,10+l(m+3)*14,l(m+5)*180,14),h[m%3],0)}break}case"degrade":{let[,l]=n.P(0,r),[,h]=n.P(0,s),m=o.createLinearGradient(0,l,0,h);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(1,i),o.save(),o.fillStyle=m,o.fillRect(-2e3,Math.min(l,h)-10,5e3,Math.abs(h-l)+20),o.restore();break}}},Ih=(n,e,t,i,r,s,o)=>{let c=-s*8,a=[],l=(m,d,u,p=t+c,f=i,b=40)=>{for(let g=0;g<=b;g++){let x=ne(m+(d-m)*g/b);a.push([p+Math.cos(x)*u(x),f+Math.sin(x)*u(x)])}},h=(m,d,u,p)=>{let f=t+r*.86+c*.5,b=t-r*.86+c*.5;for(let g=0;g<=u;g++){let x=f+(b-f)*g/u,y=g%2===0;a.push([x+s*10,(y?m:d)+0])}};if(e.hairStyle==="cachos"){l(150,390,m=>r+14+8*Math.abs(Math.sin(m*7)),t+c,i-6,84);for(let m=0;m<=8;m++){let d=t+r*.95-r*1.9*m/8+s*10,u=i-30-(m%2?12:0);a.push([d,u])}}else if(e.hairStyle==="espetado")l(160,380,m=>r+8+(Math.sin(m)<-.2?22*Math.max(0,Math.sin(m*9)):0),t+c,i,90),h(i-30,i-46,7,!0);else if(e.hairStyle==="coque")l(165,375,()=>r+5),a.push([t+r*.7+c,i-22],[t+r*.1+c+s*20,i-58],[t-r*.75+c,i-20]);else if(e.hairStyle==="careca"){for(let m of[-1,1]){let d=[];for(let u=0;u<=12;u++){let p=ne(m<0?150+u*4:30-u*4);d.push([t+c+Math.cos(p)*(r+6),i+Math.sin(p)*(r+6)])}d.push([t+c+m*r*.82,i-30],[t+c+m*r*.7,i-8]),I(n,d,e.hair,o,{rim:3})}return}else l(162,378,()=>r+8),h(i-34,i-46,6,!1);if(I(n,a,e.hair,o,{flat:.5,rim:4}),e.hairShine){let m=n.g;m.save(),m.globalAlpha=.55,v(n,C([t-r*.5+c,i-r*.72],[t+c,i-r-4],[t+r*.45+c,i-r*.78],8),7,"#ffffff"),m.restore()}if(e.hairStyle==="cachos")for(let m=0;m<6;m++){let d=ne(200+m*28),u=r*.7;v(n,V(t+c+Math.cos(d)*u,i-6+Math.sin(d)*u,9,8,0,10,20,250),3,Fe(e.hair,"#ffffff",.22))}},Lh=["curto","espetado","coque","careca","calvicie","degrade","raspado","moicano","rabo","coqueAlto","nago","crespoCurto","animeEspetado","animeGoku"],Dh=n=>["lisoLongo","franja","boxBraids","dreads","chanel","cacheado"].includes(n),Nh=(n,e,t,i,r,s,o)=>{let c=e.hairStyle,a=Math.abs(s),l=s>=0?1:-1,h=[],m=["cachos","blackPower","afroPuff","crespoCurto","cacheado"].includes(c)?8:0;if(c==="raspado")return;let d=c==="careca"||c==="calvicie"?-8:0,u=140,p=360+L(40,-38,a);for(let f=0;f<=80;f++){let b=ne(u+(p-u)*f/80),g=r+7+m*Math.abs(Math.sin(b*7))+(c.includes("spetado")&&Math.sin(b)<-.2?20*Math.max(0,Math.sin(b*9)):0);h.push([Math.cos(b)*g,d?Math.max(d-6,Math.sin(b)*g):Math.sin(b)*g])}h.push(...C([r*L(.78,.5,a),L(50,4,a)],[r*.1,r*L(.86,.7,a)],[-r*.78,50],8)),I(n,h.map(([f,b])=>[t+l*f,i+b]),e.hair,o,{flat:.5,rim:4});for(let f of[-.4,0,.4])v(n,C([t+f*r*.7,i-r*.5],[t+f*r*1.1,i],[t+f*r,i+r*.4],6),2.4,Fe(e.hair,"#ffffff",.16));c==="coque"&&I(n,V(t-s*30,i-r*.75,34,30),e.hair,o,{rim:4})},Oh=(n,e,t,i,r,s,o,c)=>{let a=Math.abs(o),l=J(t.blink??0,0,1),[h,m]=t.look??[0,0],d=i==="shock"?1.3:i==="surprise"?1.15:1;for(let u of[-1,1]){let p=o*u<-.3;if(p&&a>.7)continue;let f=p?1-.45*a:1,b=r+u*27*(1-.35*a),g=s-4,x=14*d,y=x*f;if(l>.6||i==="laugh"){v(n,C([b-y,g+2],[b,g-10],[b+y,g+2],6),4.5,Et);continue}if(i==="effort"){v(n,[[b-u*y,g-8],[b+u*y*.6,g],[b-u*y,g+8]],4.5,Et);continue}let B=V(b,g,y,x*(1-l*.8));n.poly(B,"#ffffff",0);let P=i==="shock"?4:5.5,N=b+J(h*6+o*5,-y+P+2,y-P-2),O=g+m*5;n.clip(B,()=>{e.iris&&(e.irisGlow?(n.g.save(),n.g.shadowColor=e.iris,n.g.shadowBlur=14,n.dot(N,O,P*2,e.iris),n.g.restore()):n.dot(N,O,P*2,e.iris)),n.dot(N,O,P,Et);let R=i==="sad"||i==="smug"?.45:i==="angry"?.3:0;if(R){let z=g-x+2*x*R,q=i==="angry"?u*-6:i==="sad"?u*5:0;n.poly([[b-y-2,g-x-2],[b+y+2,g-x-2],[b+y+2,z-q],[b-y-2,z+q]],e.skin,0),v(n,[[b-y-2,z+q],[b+y+2,z-q]],3.5,Et)}}),n.g.save(),n.path(B,!0),n.g.strokeStyle=Et,n.g.lineWidth=3.2,n.g.stroke(),n.g.restore()}if(e.glasses)for(let u of[-1,1]){if(o*u<-.3&&a>.7)continue;let p=r+u*27*(1-.35*a),f=o*u<-.3?1-.45*a:1;v(n,V(p,s-4,21*f,19,0,28),4,"#2b2733"),u<0&&a<.7&&v(n,[[p+21*f,s-6],[r+27*(1-.35*a)-21,s-6]],4,"#2b2733")}for(let u of[-1,1]){if(o*u<-.3&&a>.7)continue;let p=o*u<-.3?1-.45*a:1,f=r+u*27*(1-.35*a),b=0,g=0,x=0;i==="shock"?x=-12:i==="surprise"?x=-8:i==="angry"||i==="effort"?(b=9,g=-5):i==="sad"||i==="worried"||i==="nervous"?(b=-9,g=4):i==="smug"?(b=u>0?-6:3,g=u>0?-2:3):(i==="grin"||i==="smile"||i==="laugh")&&(x=-4);let y=s-30+x;v(n,[[f-u*4*p,y+b],[f+u*16*p,y+g]],9,Z(e.hair,[.8,.8,.8]))}e.patch&&ca(n,e.patch,t.patchGlow??0,r,s,o,c)},ca=(n,e,t,i,r,s,o)=>{let c=Math.abs(s),a=s*e<-.3;if(a&&c>.7)return;let l=a?1-.45*c:1,h=i+e*27*(1-.35*c),m=r-3,d=n.g,u=o??i-s*ln*.5,p=ln,f="#151b2c";v(n,C([h-e*12*l,m-15],[u-e*p*.2,r-p*.5],[u-e*p*.78,r-p*.62],8),6,f),v(n,C([h+e*17*l,m-8],[h+e*30*l,m-13],[u+e*p*.88,r-p*.3],8),6,f),t>.01&&(d.save(),d.globalAlpha=.5*t,d.shadowColor="#5ff0e0",d.shadowBlur=24*t,n.poly(V(h,m,24*l,22),"#5ff0e0",0),d.restore()),n.poly(V(h,m,22*l,20),"#1a2238",0),v(n,V(h,m,22*l,20,0,32),3.4,"#0b101c"),t>.01?(d.save(),d.shadowColor="#5ff0e0",d.shadowBlur=14*t,v(n,V(h,m,16*l,14.5,0,32),2,Fe("#2b3a5e","#7ffcef",t)),d.restore()):v(n,V(h,m,16*l,14.5,0,32),1.8,"#2b3a5e"),v(n,C([h-8*l,m+5],[h-1*l,m-4],[h+7*l,m+5],6),2.6,"#ffd400")},Uh=(n,e,t,i,r)=>{let s="#3a1620";switch(e){case"neutral":v(n,[[t-r*.55,i],[t+r*.55,i]],4.5,Et);break;case"smile":v(n,C([t-r,i-4],[t,i+8],[t+r,i-4],6),4.5,Et);break;case"smug":v(n,C([t-r*.7,i+2],[t+r*.2,i+4],[t+r,i-7],6),4.5,Et);break;case"sad":case"worried":v(n,C([t-r*.8,i+6],[t,i-4],[t+r*.8,i+6],6),4.5,Et);break;case"angry":v(n,[[t-r*.75,i+3],[t+r*.75,i-1]],5,Et);break;case"surprise":n.poly(V(t,i+3,7,9),s,0);break;case"nervous":{let o=[];for(let c=0;c<=8;c++)o.push([t-r+2*r*c/8,i+(c%2?-3:3)]);v(n,o,4,Et);break}case"effort":{let o=[[t-r,i-6],[t+r,i-6],[t+r*.85,i+8],[t-r*.85,i+8]];n.poly(o,"#ffffff",0),v(n,[[t-r,i+1],[t+r,i+1]],2.5,"#8a8a96"),n.g.save(),n.path(o,!0),n.g.strokeStyle=Et,n.g.lineWidth=3.5,n.g.lineJoin="round",n.g.stroke(),n.g.restore();break}case"grin":case"laugh":{let o=e==="laugh"?30:18,c=[[t-r-2,i-6],...C([t-r,i-4],[t,i+o],[t+r,i-4],10),[t+r+2,i-6]];n.poly(c,s,0),n.clip(c,()=>{n.poly([[t-r-4,i-9],[t+r+4,i-9],[t+r+4,i],[t-r-4,i]],"#ffffff",0),n.poly(V(t+2,i+o*.85,r*.55,o*.42),ra,0)});break}case"shock":{let o=V(t,i+6,13,20);n.poly(o,s,0),n.clip(o,()=>n.poly(V(t+2,i+22,10,9),ra,0));break}}};var Ts={skin:"#f1c7a3",hair:"#6b4226",hairStyle:"curto",iris:"#5a3a22",shirt:"#2f6fd1",pants:"#e8c33a",shoes:"#2a4fa8",sole:"#f4f1ea"},la={...Ts,patch:1};var ua={mulher:"adulta",cabeloCheio:!0,skin:"#b07045",hair:"#2b1a12",hairStyle:"cachos",iris:"#3a2214",shirt:"#2a9d8f",pants:"#2f3542",shoes:"#f4f1ea",sole:"#c9c3b8",blush:!0},ha={skin:"#efc19a",hair:"#b9bcc4",hairStyle:"curto",shirt:"#f4f1ea",jacket:"#2b2f3a",tie:"#b3262e",pants:"#2b2f3a",shoes:"#1b1b1f",sole:"#0f0f12"};var Yi={skin:"#c98a5c",hair:"#3a2418",hairStyle:"cachos",iris:"#6b3f22",shirt:"#3d5a80",pants:"#2f3542",shorts:!0,shoes:"#3fa34d",sole:"#2f7a3a",chinelo:!0,print:"@Rickidiculo"},Fh={...Yi,hair:"#d9dde4",hairShine:!0,iris:"#ffc62e",irisGlow:!0},da={...Fh,bionic:1,core:!0},k1={...Yi},fa={skin:"#e9b48c",hair:"#f2f2f0",hairStyle:"curto",glasses:!0,shirt:"#f7f6f2",tank:!0,pants:"#1c1c22",shoes:"#2a2622",sole:"#141210"},pa={skin:"#f0c49a",hair:"#e3c46a",hairStyle:"espetado",shirt:"#1f3566",pants:"#18181d",shoes:"#f4f1ea",sole:"#c9c3b8"},ma={mulher:"jovem",skin:"#f3d2b6",hair:"#6b4226",hairStyle:"coque",shirt:"#7a1f35",pants:"#1f2a4a",skirt:!0,shoes:"#f4f1ea",sole:"#c9c3b8",blush:!0};var Es={skin:"#8f5635",hair:"#231815",hairStyle:"cachos",shirt:"#14907f",pants:"#f1ece0",shoes:"#e2453c",sole:"#f4f1ea",chinelo:!0,faixa:"#ffc933",iris:"#4a2c1c",print:"@Rickidiculo",anat:{musculo:.5}},Bh={...Es,corda:"#ffc933"},B1={...Bh,hair:"#dfe6f2",iris:"#8fe8ff",irisGlow:!0},Ps={mulher:"adulta",skin:"#9a5f3c",hair:"#3a2018",hairStyle:"coque",shirt:"#c2417a",pants:"#c2417a",skirt:!0,shoes:"#2f7fd6",sole:"#f4f1ea",chinelo:!0,argola:"#ffcf4a",iris:"#3a2116",anat:{musculo:.35,fem:!0}},z1={...Ps,descalco:1},ga={mulher:"adulta",skin:"#7f4b30",hair:"#d9d6d2",hairStyle:"coque",shirt:"#fbf8f0",pants:"#f4efe2",skirt:!0,shoes:"#b98a4a",sole:"#f4f1ea",chinelo:!0,argola:"#e8dcc0",rugas:!0,corda:"#e8dcc0",iris:"#3a2116",anat:{musculo:.2,fem:!0}};var xa=30,F={linear:n=>n,smooth:n=>n*n*(3-2*n),smoother:n=>n*n*n*(n*(6*n-15)+10),inQuad:n=>n*n,outQuad:n=>1-(1-n)*(1-n),inCubic:n=>n*n*n,outCubic:n=>1-Math.pow(1-n,3),inOut:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,outQuart:n=>1-Math.pow(1-n,4),outBack:n=>1+2.70158*Math.pow(n-1,3)+1.70158*Math.pow(n-1,2),inBack:n=>2.70158*n*n*n-1.70158*n*n,outElastic:n=>n===0||n===1?n:Math.pow(2,-10*n)*Math.sin((n*10-.75)*(2*Math.PI/3))+1,outBounce:n=>n<1/2.75?7.5625*n*n:n<2/2.75?7.5625*(n-=1.5/2.75)*n+.75:n<2.5/2.75?7.5625*(n-=2.25/2.75)*n+.9375:7.5625*(n-=2.625/2.75)*n+.984375},zh=(n,e,t,i=F.smooth)=>i(J((n-e)/Math.max(1e-6,t-e),0,1));var wn=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},ba={parado:{armL:[8,-6],armR:[8,-6],handL:"relaxed",handR:"relaxed",legL:[3,0],legR:[3,0],lean:0,headTilt:0,lift:0,anat:!0,maoLk:0,maoRk:0},firme:{armL:[6,-4],armR:[6,-4],legL:[7,0],legR:[7,0]},maosNaCintura:{armL:[34,-92],armR:[34,-92],maoL:{em:"quadril"},maoR:{em:"quadril"},maoLk:1,maoRk:1,handL:"fist",handR:"fist",legL:[6,0],legR:[6,0]},bracosCruzados:{armL:[12,-104],armR:[14,-108],handL:"fist",handR:"fist",headTilt:-3},apontando:{armR:[86,6],handR:"point",lean:2},apontandoCima:{armR:[150,4],handR:"point"},acenando:{armR:[148,22],handR:"open"},pensando:{armR:[18,-152],maoR:{em:"queixo"},maoRk:1,handR:"fist",armL:[14,-96],handL:"fist",headTilt:6},cocandoCabeca:{armR:[142,96],maoR:{em:"cabeca"},maoRk:1,handR:"relaxed",headTilt:9},deOmbros:{armL:[30,78],armR:[30,78],handL:"open",handR:"open",headTilt:6},comemorando:{armL:[165,12],armR:[165,12],handL:"fist",handR:"fist",lift:-8},maosNaCabeca:{armL:[150,102],armR:[150,102],maoL:{em:"cabeca"},maoR:{em:"cabeca"},maoLk:1,maoRk:1,handL:"open",handR:"open"},maoNoPeito:{armR:[14,-138],maoR:{em:"coracao"},maoRk:1,handR:"open"},suplicando:{armL:[40,-60],armR:[40,-60],handL:"open",handR:"open",headTilt:8},celular:{armR:[14,-118],maoR:{em:"frente",dy:-10},maoRk:1,handR:"hold",armL:[12,-96],handL:"relaxed",headTilt:4},digitando:{armL:[22,-82],armR:[22,-82],handL:"relaxed",handR:"relaxed"},contandoDedos:{armL:[26,-112],armR:[30,-96],handL:"open",handR:"point"},explicando:{armL:[24,-58],armR:[36,-42],handL:"open",handR:"open"},segurando:{armL:[20,-70],armR:[20,-70],handL:"hold",handR:"hold"},agachado:{legL:[18,.8],legR:[18,.8],armL:[30,-40],armR:[30,-40],lean:6},sentado:{sentado:1,legL:[4,0],legR:[4,0],armL:[12,-40],armR:[12,-40],handL:"relaxed",handR:"relaxed"},pulando:{legL:[8,.35],legR:[8,.35],armL:[150,20],armR:[150,20],lift:-70,handL:"open",handR:"open"},susto:{armL:[62,62],armR:[62,62],handL:"open",handR:"open",lift:-36,lean:-6,legL:[10,.15],legR:[10,.15]},rindoBarriga:{armL:[16,-118],armR:[18,-112],maoL:{em:"barriga"},maoR:{em:"barriga"},maoLk:1,maoRk:1,handL:"open",handR:"open",lean:5},chorandoRosto:{armL:[30,-150],armR:[30,-150],maoL:{em:"olhos"},maoR:{em:"olhos"},maoLk:1,maoRk:1,handL:"open",handR:"open",headTilt:-4,lean:6},esforco:{armL:[70,-70],armR:[70,-70],handL:"fist",handR:"fist",legL:[12,.3],legR:[12,.3],lean:4},cansado:{armL:[4,-4],armR:[4,-4],lean:7,headTilt:-6,legL:[5,.1],legR:[5,.1]},orgulhoso:{armL:[34,-92],armR:[34,-92],maoL:{em:"quadril"},maoR:{em:"quadril"},maoLk:1,maoRk:1,handL:"fist",handR:"fist",lean:-4,headTilt:-4},sorrateiro:{armL:[40,-86],armR:[44,-80],handL:"relaxed",handR:"relaxed",legL:[10,.45],legR:[10,.45],lean:8},medo:{armL:[26,-126],armR:[28,-122],maoL:{em:"boca",dz:30},maoR:{em:"boca",dz:30},maoLk:1,maoRk:1,handL:"fist",handR:"fist",legL:[4,.2],legR:[4,.2],lean:-4}},Zi=n=>Array.isArray(n)&&n.length===2&&typeof n[0]=="number",_a=(n,e,t)=>{let i={...n};for(let r of Object.keys(e)){let s=n[r],o=e[r];if(s===void 0){i[r]=t>=.5||typeof o!="number"?o:o*t;continue}typeof s=="number"&&typeof o=="number"?i[r]=L(s,o,t):Zi(s)&&Zi(o)?i[r]=[L(s[0],o[0],t),L(s[1],o[1],t)]:r==="face"&&s&&o?i[r]=Zn(Ht(s),Ht(o),t):i[r]=t>=.5?o:s}return i},Ji=(n,e)=>{let t={...n};for(let i of Object.keys(e)){let r=n[i],s=e[i];typeof s=="number"?t[i]=(typeof r=="number"?r:0)+s:Zi(s)&&(t[i]=Zi(r)?[r[0]+s[0],r[1]+s[1]]:s)}return t},lt=(n,e={})=>({...ba.parado,...ba[n],...e}),W=(n,e,t)=>({f:n,pose:e,e:t}),X=(n,e={})=>lt(n,e),X1={acenar:{nome:"acenar",dur:44,chaves:[W(0,X("parado")),W(3,X("parado",{armR:[4,-14]}),F.outQuad),W(10,X("acenando"),F.outBack),W(17,X("acenando",{armR:[148,52]})),W(24,X("acenando",{armR:[148,4]})),W(31,X("acenando",{armR:[148,44]})),W(36,X("acenando")),W(44,X("parado"),F.inOut)]},apontar:{nome:"apontar",dur:30,chaves:[W(0,X("parado")),W(4,X("parado",{armR:[20,-60],handR:"fist"}),F.outQuad),W(8,X("apontando",{armR:[94,6]}),F.outBack),W(12,X("apontando")),W(30,X("apontando"))]},cruzarBracos:{nome:"cruzarBracos",dur:22,chaves:[W(0,X("parado")),W(3,X("parado",{armL:[14,-10],armR:[14,-10],lift:-3})),W(14,X("bracosCruzados"),F.outCubic),W(22,X("bracosCruzados",{headTilt:-2}))]},cocarCabeca:{nome:"cocarCabeca",dur:46,chaves:[W(0,X("parado")),W(2,X("parado",{armR:[4,-6]})),W(11,X("cocandoCabeca"),F.outCubic),W(15,X("cocandoCabeca",{armR:[138,104]})),W(19,X("cocandoCabeca")),W(23,X("cocandoCabeca",{armR:[138,104]})),W(27,X("cocandoCabeca")),W(31,X("cocandoCabeca",{armR:[138,104]})),W(38,X("cocandoCabeca")),W(46,X("parado"),F.inOut)]},darDeOmbros:{nome:"darDeOmbros",dur:40,chaves:[W(0,X("parado")),W(3,X("parado",{lift:2})),W(9,X("deOmbros",{lift:-6}),F.outBack),W(21,X("deOmbros")),W(31,X("parado"),F.inOut),W(40,X("parado"))]},susto:{nome:"susto",dur:40,chaves:[W(0,X("parado")),W(1,X("parado",{lift:4,legL:[3,.1],legR:[3,.1]})),W(4,X("susto",{lift:-48}),F.outCubic),W(8,X("susto"),F.outQuad),W(30,X("susto",{lift:0,legL:[10,0],legR:[10,0]}),F.outBounce),W(40,X("medo"),F.inOut)]},risada:{nome:"risada",dur:60,loop:!1,chaves:Array.from({length:9},(n,e)=>W(e*6+3,X("rindoBarriga",{lean:5+(e%2?4:-1)*(1-e/10),headTilt:(e%2?5:-2)*(1-e/10),lift:e%2?0:-4*(1-e/10)}))).concat([W(0,X("parado")),W(60,X("parado"),F.inOut)]).sort((n,e)=>n.f-e.f)},suspiro:{nome:"suspiro",dur:52,chaves:[W(0,X("parado")),W(13,X("parado",{lift:-4,headTilt:3,lean:-2,armL:[12,-6],armR:[12,-6]}),F.inOut),W(18,X("parado",{lift:-4,headTilt:3,lean:-2,armL:[12,-6],armR:[12,-6]})),W(40,X("cansado",{armL:[2,-2],armR:[2,-2]}),F.outQuad),W(52,X("parado"),F.inOut)]},sim:{nome:"sim",dur:34,chaves:[W(0,X("parado",{headPitch:0})),W(4,X("parado",{headPitch:-12}),F.outQuad),W(12,X("parado",{headPitch:1}),F.inOut),W(16,X("parado",{headPitch:-9}),F.outQuad),W(24,X("parado",{headPitch:0}),F.inOut),W(34,X("parado",{headPitch:0}))]},nao:{nome:"nao",dur:40,chaves:[W(0,X("parado",{turn:0})),W(5,X("parado",{turn:.22}),F.outQuad),W(14,X("parado",{turn:-.2}),F.inOut),W(22,X("parado",{turn:.14}),F.inOut),W(30,X("parado",{turn:-.06}),F.inOut),W(40,X("parado",{turn:0}),F.inOut)]},sentar:{nome:"sentar",dur:34,chaves:[W(0,X("parado",{sentado:0})),W(5,X("parado",{headTilt:-4,lift:-2,sentado:0})),W(12,X("parado",{lean:20,sentado:.3,legL:[6,.2],legR:[6,.2]}),F.inOut),W(26,X("sentado",{lean:6,sentado:1}),F.outCubic),W(28,X("sentado",{lean:4,lift:4})),W(34,X("sentado"),F.outQuad)]},levantar:{nome:"levantar",dur:34,chaves:[W(0,X("sentado")),W(8,X("sentado",{lean:26,armL:[30,-20],armR:[30,-20]}),F.outQuad),W(24,X("parado",{lean:6,sentado:0}),F.inOut),W(34,X("parado",{sentado:0}),F.outQuad)]},pegarDoChao:{nome:"pegarDoChao",dur:50,chaves:[W(0,X("parado")),W(5,X("parado",{headTilt:-6,lean:4})),W(17,X("agachado",{armR:[22,8],handR:"open",lean:22}),F.inOut),W(21,X("agachado",{armR:[22,8],handR:"hold",lean:22})),W(36,X("segurando",{armL:[8,-6],handL:"relaxed",armR:[24,-78]}),F.inOut),W(50,X("segurando",{armL:[8,-6],handL:"relaxed",armR:[24,-78]}),F.outQuad)]},abrirPorta:{nome:"abrirPorta",dur:44,chaves:[W(0,X("parado")),W(4,X("parado",{armR:[10,-20]})),W(12,X("parado",{armR:[60,-36],handR:"hold"}),F.outCubic),W(17,X("parado",{armR:[60,-36],handR:"hold",headTilt:3})),W(36,X("parado",{armR:[34,-12],handR:"hold",lean:-5}),F.outQuart),W(44,X("parado"),F.inOut)]},digitar:{nome:"digitar",dur:24,loop:!0,chaves:[W(0,X("digitando")),W(4,X("digitando",{armL:[24,-88]})),W(8,X("digitando")),W(12,X("digitando",{armR:[24,-88]})),W(16,X("digitando")),W(20,X("digitando",{armL:[24,-86],armR:[23,-86]})),W(24,X("digitando"))]},usarCelular:{nome:"usarCelular",dur:30,loop:!0,chaves:[W(0,X("celular")),W(5,X("celular",{armL:[12,-104]})),W(10,X("celular")),W(20,X("celular",{armL:[12,-102]})),W(30,X("celular"))]},comemorar:{nome:"comemorar",dur:40,chaves:[W(0,X("parado")),W(4,X("parado",{lift:6,legL:[4,.3],legR:[4,.3],armL:[14,-40],armR:[14,-40],handL:"fist",handR:"fist"})),W(10,X("comemorando",{lift:-60}),F.outCubic),W(18,X("comemorando",{lift:-40}),F.inQuad),W(24,X("comemorando",{lift:4,legL:[6,.3],legR:[6,.3]}),F.inQuad),W(32,X("comemorando",{lift:0}),F.outQuad),W(40,X("comemorando"))]},pular:{nome:"pular",dur:36,chaves:[W(0,X("parado")),W(6,X("agachado",{armL:[40,10],armR:[40,10]}),F.inOut),W(12,X("pulando"),F.outCubic),W(20,X("pulando",{lift:-54}),F.inQuad),W(26,X("agachado",{lift:0,armL:[30,-20],armR:[30,-20]}),F.inQuad),W(36,X("parado"),F.outQuad)]}};var Vh=(n,e=1,t=18)=>{let i=60*xa/t,r=Math.floor(n/i);for(let s of[r-1,r]){let o=s*i+wn(s*13.7+e)*i*.8,c=n-o;if(c>=0&&c<6)return c<1?.5:c<3?1:c<4?.6:c<5?.3:.1}return 0},Gh=(n,e=1,t=.35)=>{let r=Math.floor(n/38),s=h=>[(wn(h*3.1+e)-.5)*2*t,(wn(h*7.7+e)-.5)*t],o=r*38+wn(r*5.3+e)*20,c=s(r-1),a=s(r),l=zh(n,o,o+2,F.linear);return n<o?c:[L(c[0],a[0],l),L(c[1],a[1],l)]},Ki=(n,e={})=>{let t=e.seed??1,i=e.calma??1,r=n/xa,s=Math.sin(r/5.3*Math.PI*2+t)*.6+Math.sin(r/7.9*Math.PI*2+t*2)*.4,o={breathe:(n/105+wn(t))%1,lean:s*1.4*i,headTilt:Math.sin(r/6.7*Math.PI*2+t*3)*1.6*i,blink:Vh(n,t,e.pisca??18)};return e.olhos!==!1&&(o.look=Gh(n,t,.3*i)),o},va={passeio:{passoM:.55,perna:13,braco:12,joelho:.22,bob:8,lean:3,cot:-10},normal:{passoM:.7,perna:22,braco:24,joelho:.3,bob:14,lean:3,cot:-16},apressado:{passoM:.75,perna:30,braco:38,joelho:.38,bob:24,lean:7,cot:-30},trote:{passoM:.85,perna:34,braco:46,joelho:.55,bob:30,lean:8,cot:-80},correr:{passoM:1,perna:42,braco:58,joelho:.65,bob:38,lean:12,cot:-90},pontaPes:{passoM:.4,perna:14,braco:6,joelho:.45,bob:4,lean:9,cot:-84}},ai=(n,e="normal",t=1)=>{let i=va[e],r=n/i.passoM*Math.PI,s=Math.sin(r),o=Math.cos(r),c=Math.max(0,o)*i.joelho+.04,a=Math.max(0,-o)*i.joelho+.04,l=-Math.abs(Math.sin(r))*i.bob*.5+i.bob*.25;if(t===0)return{turn:0,legL:[4+4*Math.max(0,o),c],legR:[4+4*Math.max(0,-o),a],armL:[6+i.braco*.15*Math.max(0,-s),-8-i.braco*.2*Math.max(0,-s)],armR:[6+i.braco*.15*Math.max(0,s),-8-i.braco*.2*Math.max(0,s)],lift:l,lean:i.lean*.3};let h=t;return{turn:h*.92,legL:[h*i.perna*s,c],legR:[h*i.perna*s,a],armL:[-h*i.braco*s,h*i.cot*.3+(e==="correr"||e==="trote"?-h*70:0)],armR:[-h*i.braco*s,-h*i.cot*.3+(e==="correr"||e==="trote"?h*70:0)],fwdL:[i.braco*s,i.braco*s+i.cot*.3+8],fwdR:[-i.braco*s,-i.braco*s+i.cot*.3+8],lift:l,lean:h*i.lean,headTilt:h*1.5*Math.sin(r*2)}};var un=(n,e=0)=>{let t=(Math.imul(n|0,2654435761)^Math.imul(e|0,2246822507))>>>0;return t=t+1831565813>>>0,t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296};var Ma=(n,e)=>{let t=n;for(let i of e)n>i.f&&(t-=Math.min(n-i.f,i.dur));return t};var Ca=30,Ke=975/1.7,Ra=9.81,Hh=n=>Math.max(6,Math.round(2*Math.sqrt(2*n/Ra)*Ca)),Wh=n=>Math.max(3,Math.round(Math.sqrt(2*n/Ra)*Ca)),Xh=415,Ia=["x","y","rot","sx","sy","alpha","chao"],qh={x:0,y:0,rot:0,sx:1,sy:1,alpha:1,chao:0},La=["rastro","linhas","linhasAng","aura","brilhoMao","raio","invis","branco","esticar","zzz","nuvem","cinza","punho"],ya=new WeakMap,Yh=n=>{let e=ya.get(n);if(e)return e;let t=[...n.chaves].sort((c,a)=>c.f-a.f),i=t[0].pose??lt("parado"),r={...qh},s={},o=t.map(c=>(i=c.pose??i,r={...r,...c.corpo??{}},s={...s,...c.fx??{}},{f:c.f,pose:i,corpo:r,fx:s,e:c.e}));return ya.set(n,o),o},Sa=(n,e,t,i)=>{let r={...n};for(let s of i){let o=n[s]??0,c=e[s]??0;r[s]=L(o,c,t)}return r},wa=(n,e)=>{let t=Yh(n);if(e<=t[0].f)return t[0];for(let i=1;i<t.length;i++)if(e<=t[i].f){let r=t[i-1],s=t[i],o=(s.e??F.smooth)(J((e-r.f)/Math.max(1,s.f-r.f),0,1));return{f:e,pose:_a(r.pose,s.pose,o),corpo:Sa(r.corpo,s.corpo,o,Ia),fx:Sa(r.fx,s.fx,o,La)}}return t[t.length-1]},Zh=[["armL",1],["armR",1],["fwdL",1],["fwdR",1],["headTilt",2],["headPitch",2],["handL",2],["handR",2]],Jh=(n,e,t)=>{if(t===1)return[n,e];let i={...n};return i.turn!==void 0&&(i.turn=-i.turn),i.lean!==void 0&&(i.lean=-i.lean),i.headTilt!==void 0&&(i.headTilt=-i.headTilt),[i,{...e,x:-e.x,rot:-e.rot}]},Da=(n,e,t=1,i=1)=>{let r=(n.eventos??[]).filter(p=>p.tipo==="hitstop").map(p=>({f:p.f,dur:p.dur??4})),s=Ma(e,r);i>1&&(s=Math.floor(s/i)*i);let o=n.loop?(s%n.dur+n.dur)%n.dur:J(s,0,n.dur),c=wa(n,o),a={...c.pose};for(let[p,f]of Zh)if(c.pose[p]!==void 0){let b=wa(n,n.loop?((o-f)%n.dur+n.dur)%n.dur:Math.max(0,o-f)).pose[p];b!==void 0&&(a[p]=b)}let l=a,h={...c.corpo},m={...c.fx};if(n.extra){let p=n.extra(o,s);if(p.pose&&(l={...Ji(l,p.pose)}),p.corpo)for(let f of Ia)p.corpo[f]!==void 0&&(h[f]=f==="sx"||f==="sy"||f==="alpha"?h[f]*p.corpo[f]:h[f]+p.corpo[f]);if(p.fx)for(let f of La)p.fx[f]!==void 0&&(m[f]=Math.max(m[f]??0,p.fx[f]))}let[d,u]=Jh(l,h,t);return{pose:d,corpo:u,fx:m,q:o}};var ji=(n="parado",e={})=>lt(n,e),re=(n={},e="parado")=>lt(e,{turn:1,fwdL:[4,4],fwdR:[4,4],...n}),Se=(n={},e="parado")=>lt(e,{turn:.35,...n}),E=(n,e,t,i,r)=>({f:n,pose:e,corpo:t,fx:i,e:r}),Kh=n=>4*n*(1-n),Cs=(n,e="correr")=>{let t=ai(n,e,1);return{legL:t.legL,legR:t.legR,fwdL:t.fwdL,fwdR:t.fwdR}},jh=()=>({nome:"abaixar",dur:18,chaves:[E(0,ji()),E(3,ji("parado",{lift:-4})),E(11,ji("agachado"),{sy:.97},void 0,F.inOut),E(15,void 0,{sy:1.01}),E(18,void 0,{sy:1})]}),Aa=(n={})=>{let e=n.h??.5,t=n.dist??0,i=Hh(e),r=Math.round(7+4*Math.min(e,1.5)),s=12,o=r+1,c=re({legL:[-10,.8],legR:[12,.8],lean:16,fwdL:[-45,-15],fwdR:[-50,-20]});return{nome:"pulo",dur:o+i+s,chaves:[E(0,re()),E(Math.round(r*.6),c,{sy:.94}),E(r,re({legL:[-10,.9],legR:[12,.9],lean:18,fwdL:[-55,-20],fwdR:[-60,-25]}),{sy:.92}),E(o+1,re({legL:[12,0],legR:[-6,0],lean:6,fwdL:[155,160],fwdR:[140,150]}),{sy:1.1,sx:.95},void 0,F.outQuad),E(o+Math.round(i/2),re({legL:[-4,.55],legR:[26,.5],lean:4,fwdL:[120,100],fwdR:[105,90]}),{sy:1,sx:1}),E(o+i-1,re({legL:[2,.1],legR:[16,.1],fwdL:[70,60],fwdR:[60,50]})),E(o+i,re({legL:[-8,.8],legR:[12,.8],lean:18,fwdL:[40,20],fwdR:[30,10]}),{sy:.9,sx:1.04},void 0,F.linear),E(o+i+3,void 0,{sy:.96,sx:1}),E(o+i+s,re(),{sy:1},void 0,F.inOut)],eventos:[{f:o,tipo:"poeira",forca:.5},{f:o+i,tipo:"poeira",forca:.4+e*.5},...e>1?[{f:o+i,tipo:"tremor",forca:.2+e*.15}]:[]],extra:a=>{let l=J((a-o)/i,0,1);return{corpo:{y:a>o&&a<o+i?-Kh(l)*e*Ke:0,x:t*Ke*F.smooth(l)}}}}},$h=(n={})=>{let e=n.h??1,t=Wh(e),i=16,r=J(.92-e*.04,.8,.92);return{nome:"queda",dur:t+i+6,chaves:[E(0,Se({legL:[8,.35],legR:[12,.25],armL:[150,40],armR:[140,30],handL:"open",handR:"open"})),E(t,Se({legL:[16,.9],legR:[16,.9],lean:10,armL:[50,-20],armR:[50,-20]},"agachado"),{sy:r,sx:1.06},void 0,F.linear),E(t+3,void 0,{sy:.97,sx:1}),E(t+i,Se(),{sy:1},void 0,F.inOut),E(t+i+6,Se())],eventos:[{f:t,tipo:"poeira",forca:.6+e*.3},{f:t,tipo:"tremor",forca:J(.2+e*.15,0,.8)},...e>=2?[{f:t,tipo:"choque",forca:.6}]:[]],extra:s=>({corpo:{y:s<t?-e*Ke*(1-(s/t)**2):0},pose:s<t?{armL:[Math.sin(s*1.3)*18,0],armR:[Math.cos(s*1.3)*18,0]}:{}})}},Qh=(n={})=>{let e=n.dist??6,t=18,i=23;return{nome:"arrancada",dur:i+10,chaves:[E(0,re()),E(5,re({lean:-10,fwdL:[-30,20],fwdR:[-30,20]}),{sx:.96}),E(9,re({lean:26,fwdL:[40,100],fwdR:[-50,40],handL:"fist",handR:"fist"}),{sx:1.04},void 0,F.outBack),E(t,void 0,{x:0},{linhas:.3,linhasAng:0}),E(t+1,void 0,{sx:1.25,sy:.92},{rastro:1,linhas:1}),E(i,void 0,{x:e*Ke,sx:1},{rastro:.6,linhas:1},F.inQuad),E(i+10,void 0,void 0,{rastro:0,linhas:0})],eventos:[{f:9,tipo:"poeira",forca:.4},{f:13,tipo:"poeira",forca:.5},{f:t,tipo:"poeira",forca:1.1,dir:-1}],extra:r=>r>=8?{pose:{...Cs(r*.42),lift:-6+Math.abs(Math.sin(r*1.5))*-8}}:{}}},ed=(n={})=>{let e=(n.de??2.5)*Ke;return{nome:"derrapar",dur:36,chaves:[E(0,re({lean:14}),{x:-e},{linhas:.8,linhasAng:0}),E(6,re({lean:14}),{x:-.7*Ke},{linhas:.6},F.linear),E(9,re({lean:-18,legR:[38,.05],legL:[28,.65],fwdL:[70,80],fwdR:[-35,-20],handL:"open",handR:"open"}),{x:-.45*Ke,sy:.95},{linhas:.2}),E(20,void 0,{x:0,sy:1},{linhas:0},F.outCubic),E(25,re({lean:9,legR:[8,.1],legL:[6,.2],fwdL:[60,70],fwdR:[30,40]}),void 0,void 0,F.outQuad),E(36,re(),void 0,void 0,F.inOut)],eventos:[6,9,12,15,18].map(t=>({f:t,tipo:"poeira",forca:.7-(t-6)*.03,dir:-1})),extra:t=>t<7?{pose:Cs(t*.5)}:{}}},td=(n={})=>{let e=(n.h??.45)*Ke,t=(n.dx??.55)*Ke;return{nome:"subir",dur:40,chaves:[E(0,re()),E(4,re({lean:4,headPitch:-6})),E(10,re({legR:[70,.95],lean:12,fwdL:[35,50],fwdR:[-25,-10]}),void 0,void 0,F.outQuad),E(14,re({legR:[62,.92],lean:22,fwdL:[45,60],fwdR:[-30,-10]})),E(26,re({legR:[0,.05],legL:[34,.7],lean:6,fwdL:[10,20],fwdR:[20,30]}),{y:-e,x:t},void 0,F.inOut),E(32,re({legL:[3,.1]}),{y:-e,x:t}),E(40,re(),{y:-e,x:t},void 0,F.outQuad)],eventos:[{f:13,tipo:"poeira",forca:.2}]}},nd=(n,e=.3,t=.1)=>{let i=Xh*.98*.67*qi,r=a=>{let l=(a%1+1)%1,h,m;if(l<.5)h=e/2-l/.5*e,m=.05;else{let d=(l-.5)/.5,u=.5-.5*Math.cos(d*Math.PI);h=-e/2+u*e,m=.05+.55*Math.sin(d*Math.PI)}return[Math.asin(J((h-t)*Ke/i,-.9,.9))*180/Math.PI,m]},s=n/(2*e),o=r(s),c=r(s+.5);return{legR:o,legL:[-c[0],c[1]]}},id=(n={})=>{let e=n.passo??.33,t=re({lean:28,fwdL:[78,84],fwdR:[74,80],handL:"open",handR:"open",pulsoL:-86,pulsoR:-86,legR:[0,0],legL:[0,0]});return{nome:"empurrar",dur:30,loop:!0,chaves:[E(0,t),E(30,t)],extra:(i,r)=>{let s=r/30*e,o=nd(s);return{corpo:{x:s*Ke},pose:{...o,lean:Math.sin(s/.3*Math.PI)*1.2}}}}},Ta=(n={})=>{let e=J(n.peso??.6,0,1),t=!!n.super,i=t?.6:1+e*.8,r=Math.round(14*i),s=Math.round(r+(t?6:28*i)),o=Se(t?{armL:[52,0],armR:[52,0],fwdL:[172,172],fwdR:[172,172],handL:"open",handR:"open",lean:-2,legL:[10,.05],legR:[10,.05]}:{armL:[39,-42],armR:[39,-42],handL:"hold",handR:"hold",lean:-4-4*e,legL:[9,.12+.1*e],legR:[9,.12+.1*e]});return{nome:t?"superForca":"carregar",dur:s+26,chaves:[E(0,Se()),E(Math.round(r*.6),Se({headPitch:-8,lean:6})),E(r,Se({legL:[16,.85],legR:[16,.85],lean:22,armL:[16,0],armR:[16,0],handL:"open",handR:"open"}),void 0,void 0,F.inOut),E(r+3,Se({legL:[16,.85],legR:[16,.85],lean:22,armL:[16,0],armR:[16,0],handL:"hold",handR:"hold"})),E(s,o,{sy:t?1.04:1},void 0,t?F.outBack:F.inOut),E(s+6,void 0,{sy:1}),E(s+26,o)],eventos:[{f:r+2,tipo:"pega"},...t?[{f:s,tipo:"poeira",forca:.8},{f:s,tipo:"tremor",forca:.35}]:[]],extra:c=>{let a=!t&&c>r+3&&c<s+4?.6+e:0;return{pose:{lean:a*(un(3,c)-.5)*3,lift:a*(un(5,c)-.5)*3}}}}},rd=()=>({nome:"arremessar",dur:40,chaves:[E(0,re({handL:"hold"})),E(10,re({lean:-12,fwdL:[-80,-10],fwdR:[70,80],handL:"hold",handR:"open",legR:[26,.2],legL:[16,.3]}),void 0,void 0,F.inOut),E(13,re({lean:-4,fwdL:[150,175],fwdR:[40,40],handL:"hold",handR:"open",legR:[24,.25],legL:[18,.1]}),{sx:1.03},{esticar:1},F.inQuad),E(15,re({lean:18,fwdL:[100,100],fwdR:[-20,-10],handL:"open",handR:"fist",legR:[22,.3],legL:[28,.05]}),{sx:1},{esticar:0},F.linear),E(22,re({lean:24,fwdL:[30,10],fwdR:[-30,-20],handL:"open",legR:[22,.35],legL:[30,.05]}),void 0,void 0,F.outQuad),E(40,re(),void 0,void 0,F.inOut)],eventos:[{f:15,tipo:"solta",onde:"mao"}]}),sd=()=>({nome:"chutar",dur:38,chaves:[E(0,re()),E(7,re({legR:[-38,.75],lean:8,fwdL:[45,60],fwdR:[-35,-20],handL:"fist",handR:"fist"}),void 0,void 0,F.inOut),E(9,re({legR:[12,.12],lean:-4,fwdL:[-20,-10],fwdR:[50,50],handL:"fist",handR:"fist"}),{sx:1.03},{esticar:1},F.inQuad),E(12,re({legR:[86,0],lean:-16,fwdL:[-45,-30],fwdR:[70,70],handL:"fist",handR:"fist"}),{sx:1},{esticar:0},F.outQuad),E(19,re({legR:[70,.15],lean:-12,fwdL:[-40,-30],fwdR:[60,60]})),E(28,re({legR:[12,.3],lean:2}),void 0,void 0,F.inOut),E(38,re(),void 0,void 0,F.outQuad)],eventos:[{f:9,tipo:"impacto",forca:.35,onde:"pe"}]}),od=()=>({nome:"tropecar",dur:44,chaves:[E(0,re({legR:[18,.1],legL:[16,.2],fwdL:[-20,-10],fwdR:[20,20]})),E(4,re({legL:[38,.25],legR:[20,.1],lean:14,fwdL:[40,40],fwdR:[40,40]}),void 0,void 0,F.linear),E(9,re({legL:[40,.1],legR:[-10,.6],lean:10,fwdL:[160,150],fwdR:[130,170],handL:"open",handR:"open"}),{rot:30},void 0,F.inQuad),E(13,re({legL:[10,.1],legR:[0,.3],fwdL:[175,175],fwdR:[165,170],handL:"open",handR:"open"}),{rot:70,chao:.6},void 0,F.inQuad),E(16,re({legL:[4,.05],legR:[2,.15],fwdL:[178,178],fwdR:[172,172],handL:"open",handR:"open",lean:0}),{rot:92,chao:1,sy:.95},void 0,F.inQuad),E(19,void 0,{rot:88,sy:1},void 0,F.outQuad),E(22,void 0,{rot:90}),E(44,void 0,{rot:90})],eventos:[{f:16,tipo:"poeira",forca:.9,onde:"corpo"},{f:16,tipo:"tremor",forca:.4}]}),ad=()=>{let n=re({legL:[4,.05],legR:[2,.15],fwdL:[178,178],fwdR:[172,172],handL:"open",handR:"open"});return{nome:"levantarDoChao",dur:48,chaves:[E(0,n,{rot:90,chao:1}),E(6,n,{rot:90,chao:1}),E(13,re({fwdL:[95,95],fwdR:[92,92],handL:"open",handR:"open",legL:[4,.1],legR:[2,.2]}),{rot:72,chao:1},void 0,F.inOut),E(22,re({fwdL:[70,70],fwdR:[68,68],handL:"open",handR:"open",legL:[-60,1],legR:[-50,1]}),{rot:40,chao:1},void 0,F.inOut),E(31,re({fwdL:[40,40],fwdR:[20,20],legR:[80,.95],legL:[-20,1]}),{rot:14,chao:1},void 0,F.inOut),E(40,re({lean:8,legR:[6,.2],legL:[4,.2]}),{rot:0,chao:1},void 0,F.inOut),E(48,re(),{chao:1},void 0,F.outQuad)]}},cd=()=>({nome:"escorregar",dur:50,chaves:[E(0,re({legR:[18,.1],legL:[16,.2]})),E(3,re({legR:[55,0],legL:[10,.2],lean:-10,fwdL:[80,120],fwdR:[60,100],handL:"open",handR:"open"}),{rot:-25},void 0,F.linear),E(7,re({legR:[40,.1],legL:[30,.3],fwdL:[170,150],fwdR:[150,170],handL:"open",handR:"open"}),{rot:-80,y:-.45*Ke},void 0,F.outQuad),E(15,void 0,{rot:-84,y:-.48*Ke}),E(19,re({legR:[20,.2],legL:[10,.3],fwdL:[120,130],fwdR:[110,120],handL:"open",handR:"open"}),{rot:-90,y:0,chao:1,sy:.92},void 0,F.inQuad),E(23,void 0,{sy:1,rot:-88},void 0,F.outQuad),E(26,re({legR:[12,.1],legL:[6,.2],fwdL:[100,100],fwdR:[95,95]}),{rot:-90}),E(50,void 0,{rot:-90})],eventos:[{f:19,tipo:"poeira",forca:.9,onde:"corpo"},{f:19,tipo:"tremor",forca:.5}],extra:n=>n>=7&&n<18?{pose:{fwdL:[Math.sin(n*1.4)*30,Math.sin(n*1.4+1)*30],fwdR:[Math.cos(n*1.4)*30,Math.cos(n*1.4+1)*30],legR:[Math.sin(n*1.1)*14,0],legL:[Math.cos(n*1.1)*14,0]}}:{}}),ld=(n={})=>{let e=1800/(n.bpm??120),t=(i,r)=>Se({lean:7*i,legL:[i<0?16:6,.25],legR:[i>0?16:6,.25],armL:r?[150,30]:[40,-70],armR:r?[40,-70]:[150,30],handL:"point",handR:"point",headTilt:-6*i});return{nome:"dancar",dur:Math.round(4*e),loop:!0,chaves:[E(0,t(1,!0)),E(e,t(-1,!1),void 0,void 0,F.outBack),E(2*e,Se({armL:[160,14],armR:[160,14],handL:"open",handR:"open",legL:[14,.35],legR:[14,.35]}),void 0,void 0,F.outBack),E(3*e,Se({armL:[30,20],armR:[30,20],handL:"point",handR:"point",legL:[8,.5],legR:[8,.5],lean:0}),void 0,void 0,F.outBack),E(4*e,t(1,!0),void 0,void 0,F.outBack)],extra:i=>({corpo:{y:-Math.abs(Math.sin(i/e*Math.PI))*18}})}},ud=()=>({nome:"nadar",dur:30,loop:!0,chaves:[E(0,re({legL:[6,.1],legR:[2,.1]}),{rot:82}),E(30,void 0,{rot:82})],extra:n=>{let e=n/30*Math.PI*2;return{pose:{fwdL:[85+95*Math.cos(e),85+95*Math.cos(e)],fwdR:[85-95*Math.cos(e),85-95*Math.cos(e)],handL:"open",handR:"open",legL:[8*Math.sin(e*3),0],legR:[-8*Math.sin(e*3),0],headTilt:4*Math.sin(e)},corpo:{y:-6*Math.sin(e*2)}}}}),hd=()=>({nome:"cochilar",dur:84,loop:!0,chaves:[E(0,Se({headPitch:0,lean:1}),void 0,{zzz:.6}),E(58,Se({headPitch:-16,headTilt:5,lean:5,armL:[4,-2],armR:[4,-2]}),void 0,{zzz:1},F.inQuad),E(61,Se({headPitch:6,lean:-3,armL:[16,-6],armR:[16,-6]}),{y:-8},{zzz:0},F.outQuad),E(70,Se({headPitch:0,lean:1}),{y:0},void 0,F.outBounce),E(84,void 0,void 0,{zzz:.6})]}),dd=()=>({nome:"dormir",dur:90,loop:!0,chaves:[E(0,re({fwdL:[20,60],fwdR:[16,50],legL:[3,.1],legR:[6,.2]}),{rot:-90,chao:1},{zzz:1}),E(90,void 0,{rot:-90})],extra:n=>({corpo:{sx:1+.02*Math.sin(n/90*Math.PI*2)}})}),fd=()=>({nome:"espreguicar",dur:64,chaves:[E(0,Se()),E(8,Se({lift:4,headPitch:-6})),E(22,Se({armL:[172,18],armR:[172,18],handL:"fist",handR:"fist",lean:-6,headPitch:10,lift:-12,legL:[4,0],legR:[4,0]}),{sy:1.04},void 0,F.inOut),E(44,Se({armL:[176,10],armR:[176,10],handL:"open",handR:"open",lean:-8,headPitch:12,lift:-14}),{sy:1.05}),E(56,Se({armL:[30,-10],armR:[30,-10]}),{sy:.98},void 0,F.inQuad),E(64,Se(),{sy:1},void 0,F.outQuad)]}),pd=()=>({nome:"comer",dur:44,loop:!0,chaves:[E(0,Se({armR:[16,-60],handR:"hold",maoR:{em:"boca",dz:30},maoRk:0})),E(10,Se({handR:"hold",maoR:{em:"boca",dz:30},maoRk:1,headPitch:3}),void 0,void 0,F.inOut),E(24,Se({handR:"hold",maoR:{em:"boca",dz:30},maoRk:1,headPitch:-2})),E(34,Se({armR:[16,-60],handR:"hold",maoR:{em:"boca",dz:30},maoRk:0}),void 0,void 0,F.inOut),E(44,void 0)],extra:n=>n>12&&n<24?{pose:{headPitch:Math.sin(n*1.6)*3}}:{}}),md=()=>({nome:"abracar",dur:50,chaves:[E(0,re()),E(8,re({fwdL:[70,40],fwdR:[70,40],armL:[40,10],armR:[40,10],handL:"open",handR:"open",lean:-4}),void 0,void 0,F.outBack),E(16,re({fwdL:[72,98],fwdR:[70,96],handL:"open",handR:"open",lean:10}),void 0,void 0,F.inOut),E(24,void 0,{y:-10,sy:1.02}),E(32,void 0,{y:0,sy:1}),E(50,void 0)],extra:n=>n>16?{pose:{lean:Math.sin(n*.25)*3}}:{}}),gd=()=>({nome:"brigaComica",dur:60,loop:!0,chaves:[E(0,ji(),{alpha:0},{nuvem:1}),E(60,void 0)],eventos:[]}),bd=()=>({nome:"decolar",dur:32,chaves:[E(0,Se()),E(8,Se({legL:[14,.8],legR:[14,.8],lean:8,armL:[30,10],armR:[30,10],handL:"fist",handR:"fist"},"agachado"),{sy:.88,sx:1.06},void 0,F.inOut),E(10,Se({legL:[2,0],legR:[2,0],armR:[176,2],armL:[14,-30],handL:"fist",handR:"fist",lean:0}),{sy:1.3,sx:.82},{rastro:.8,linhas:1,linhasAng:-Math.PI/2},F.linear),E(14,void 0,{sy:1.12,sx:.92}),E(24,void 0,{sy:1.05,sx:.96},{rastro:.5}),E(32,void 0,void 0,{rastro:0,linhas:0})],eventos:[{f:10,tipo:"poeira",forca:1.3},{f:10,tipo:"choque",forca:.7},{f:10,tipo:"tremor",forca:.4}],extra:n=>({corpo:{y:n>10?-Math.pow((n-10)/14,2)*3.5*Ke:0}})}),xd=()=>({nome:"voar",dur:48,loop:!0,chaves:[E(0,re({fwdL:[178,178],fwdR:[-4,-4],handL:"fist",handR:"fist",legL:[6,.05],legR:[-4,.2]}),{rot:78,y:-.6*Ke},{linhas:.8,linhasAng:0}),E(48,void 0)],extra:n=>({corpo:{y:Math.sin(n/48*Math.PI*2)*14,rot:Math.sin(n/48*Math.PI*2+1)*2},pose:{legR:[-4+Math.sin(n/24*Math.PI*2)*4,0]}})}),_d=(n={})=>({nome:"pairar",dur:60,loop:!0,chaves:[E(0,Se({legL:[5,.2],legR:[3,.35],armL:[26,-12],armR:[26,-12],handL:"open",handR:"open"}),{y:-(n.h??.35)*Ke},{aura:.45}),E(60,void 0)],extra:e=>{let t=e/60*Math.PI*2;return{corpo:{y:Math.sin(t)*12},pose:{legL:[5+Math.sin(t-.8)*3,0],legR:[3+Math.sin(t-1.2)*3,0],armL:[Math.sin(t-.5)*4,0],armR:[Math.sin(t-.7)*4,0]}}}}),vd=(n={})=>{let e=(n.de??3)*Ke,t=8,i=re({legR:[66,1],legL:[62,1],lean:42,fwdL:[4,-4],fwdR:[-70,-40],handL:"fist",handR:"open",headPitch:-8});return{nome:"pousoHeroi",dur:72,chaves:[E(0,re({legL:[10,.3],legR:[16,.4],fwdL:[160,160],fwdR:[150,150],handL:"fist",handR:"fist"}),{y:-e},{rastro:.8,linhas:1,linhasAng:Math.PI/2}),E(t,i,{y:0,sy:.9,sx:1.06,chao:1},{rastro:0,linhas:0},F.inQuad),E(t+3,void 0,{sy:1,sx:1},void 0,F.outQuad),E(40,i,{chao:1}),E(50,re({legR:[40,.8],legL:[20,.6],lean:12,fwdL:[20,20],fwdR:[-20,-10],headPitch:4}),{chao:1},void 0,F.inOut),E(60,re({lean:-3,headPitch:6},"orgulhoso"),{chao:1},void 0,F.inOut),E(72,re({},"orgulhoso"),{chao:1})],eventos:[{f:t,tipo:"impacto",forca:.85},{f:t,tipo:"hitstop",dur:4},{f:t,tipo:"choque",forca:1},{f:t,tipo:"rachadura"},{f:t,tipo:"poeira",forca:1.5}]}},Md=(n={})=>{let e=(n.dist??4)*Ke,t=8,i=12;return{nome:"superVelocidade",dur:40,chaves:[E(0,re()),E(6,re({lean:-6,legL:[6,.3],legR:[6,.3],fwdL:[-20,10],fwdR:[-20,10]})),E(t,re({lean:32,fwdL:[60,120],fwdR:[-50,30],handL:"fist",handR:"fist"}),{x:0,sx:1.2},{rastro:1,linhas:1,linhasAng:0},F.linear),E(i,re({lean:-16,legR:[36,.05],legL:[26,.6],fwdL:[70,70],fwdR:[-40,-20]}),{x:e,sx:1},{rastro:.6,linhas:.4},F.linear),E(17,void 0,{x:e+.22*Ke},{rastro:0,linhas:0},F.outQuad),E(26,re({lean:2}),{x:e+.18*Ke},void 0,F.inOut),E(40,re({},"orgulhoso"),void 0,void 0,F.inOut)],eventos:[{f:t,tipo:"poeira",forca:1,dir:-1},{f:i,tipo:"poeira",forca:.9,dir:-1},{f:i+3,tipo:"poeira",forca:.6,dir:-1}],extra:r=>r>=t&&r<i?{pose:Cs(r*.6)}:{}}},yd=(n={})=>{let e=n.dur??90,t=Se({maoL:{em:"testa"},maoLk:1,armL:[150,120],handL:"point",armR:[84,8],handR:"open",headTilt:-5,headPitch:-4,lean:-2,legL:[8,.1],legR:[8,.1]});return{nome:"telecinese",dur:e,chaves:[E(0,Se()),E(4,Se({headPitch:-3,lift:2})),E(12,t,void 0,{aura:0},F.outBack),E(30,t,void 0,{aura:.8,brilhoMao:.8},F.inOut),E(e-10,t,void 0,{aura:.9,brilhoMao:1}),E(e,t)],extra:i=>{let r=J((i-12)/40,0,1)*1.4;return{pose:{headTilt:(un(8,i)-.5)*r*2,armR:[(un(9,i)-.5)*r*3,(un(10,i)-.5)*r*3]}}}}};var Sd=()=>({nome:"soco",dur:38,chaves:[E(0,re({handL:"fist",handR:"fist",fwdL:[30,110],fwdR:[30,110]})),E(6,re({lean:-8,fwdL:[-40,60],fwdR:[50,120],handL:"fist",handR:"fist",legR:[22,.3],legL:[20,.15]}),void 0,void 0,F.inOut),E(8,re({lean:18,fwdL:[90,90],fwdR:[-10,70],handL:"fist",handR:"fist",legR:[24,.35],legL:[28,0]}),{sx:1.08},{esticar:1},F.inQuad),E(9,void 0,{sx:1},{esticar:0}),E(18,void 0),E(30,re({handL:"fist",handR:"fist",fwdL:[30,110],fwdR:[30,110]}),void 0,void 0,F.inOut),E(38,void 0)],eventos:[{f:8,tipo:"impacto",forca:.7,onde:"mao"},{f:8,tipo:"hitstop",dur:5},{f:8,tipo:"faiscas",onde:"mao"},{f:8,tipo:"choque",forca:.4,onde:"mao"}]}),wd=(n={})=>{let e=(n.dist??2)*Ke;return{nome:"teleporte",dur:36,chaves:[E(0,Se()),E(4,Se({lift:3}),{sy:.92,sx:1.06}),E(8,void 0,{sx:.05,sy:1.3},{branco:1},F.inCubic),E(9,void 0,{alpha:0}),E(17,void 0,{alpha:0,sx:.05,sy:1.3}),E(18,void 0,{alpha:1,sx:.05,sy:1.3},{branco:1}),E(22,void 0,{sx:1.15,sy:.92},{branco:.3},F.outCubic),E(26,void 0,{sx:1,sy:1},{branco:0},F.inOut),E(36,void 0)],eventos:[{f:9,tipo:"pop",onde:"corpo"},{f:18,tipo:"pop",onde:"corpo"}],extra:t=>({corpo:{x:t>=13?e:0}})}},Ea=(n={})=>{let[e,t]=n.volta?[1,0]:[0,1];return{nome:n.volta?"aparecer":"ficarInvisivel",dur:30,chaves:[E(0,Se(),void 0,{invis:e}),E(4,Se({headPitch:-3}),void 0,{invis:e}),E(24,Se(),void 0,{invis:t},F.inOut),E(30,void 0)]}},Ad=(n={})=>{let e=n.carga??42,t=10+e,i=n.disparo??30,r=re({legR:[30,.5],legL:[30,.4],lean:-6,fwdL:[-35,40],fwdR:[-30,45],handL:"open",handR:"open"}),s=re({legR:[32,.45],legL:[34,.15],lean:10,fwdL:[90,90],fwdR:[87,87],handL:"open",handR:"open"});return{nome:"raio",dur:t+i+16,chaves:[E(0,re()),E(10,r,void 0,{aura:0,brilhoMao:.2},F.inOut),E(t-2,r,void 0,{aura:.9,brilhoMao:1},F.inQuad),E(t,s,{x:0},{raio:1,aura:1},F.outBack),E(t+8,void 0,{x:-.15*Ke},void 0,F.outCubic),E(t+i,void 0,void 0,{raio:1,aura:.6}),E(t+i+6,void 0,void 0,{raio:0,aura:0,brilhoMao:0}),E(t+i+16,re(),{x:-.15*Ke},void 0,F.inOut)],eventos:[{f:t,tipo:"impacto",forca:.65,onde:"maos"},{f:t,tipo:"tremor",forca:.4},{f:t,tipo:"poeira",forca:.8,dir:-1}],extra:o=>{let c=o>10&&o<t?(o-10)/e*1.5:0;return{pose:{lean:(un(14,o)-.5)*c*2,lift:(un(15,o)-.5)*c*2}}}}},Pa=(n={})=>{let e=n.escala??1.8;return{nome:e>=1?"crescer":"encolher",dur:34,chaves:[E(0,Se()),E(4,Se({lift:2}),{sx:1.04,sy:.95}),E(26,Se({},e>=1?"orgulhoso":"medo"),{sx:e,sy:e},void 0,F.outElastic),E(34,void 0)],eventos:[{f:4,tipo:"faiscas",onde:"corpo"}]}},Td=()=>({nome:"congelarTempo",dur:40,chaves:[E(0,Se()),E(8,Se({armR:[120,70],handR:"fist",headPitch:-3}),void 0,{cinza:0},F.outBack),E(12,Se({armR:[124,66],handR:"point"}),void 0,{cinza:0}),E(20,void 0,void 0,{cinza:1},F.outCubic),E(40,Se({},"orgulhoso"),void 0,{cinza:1},F.inOut)],eventos:[{f:12,tipo:"estalo",onde:"mao"}]}),Rs={abaixar:jh,pulo:Aa,pulao:()=>Aa({h:1.1,dist:.6}),queda:$h,arrancada:Qh,derrapar:ed,subir:td,empurrar:id,carregar:Ta,arremessar:rd,chutar:sd,tropecar:od,levantarDoChao:ad,escorregar:cd,dancar:ld,nadar:ud,cochilar:hd,dormir:dd,espreguicar:fd,comer:pd,abracar:md,brigaComica:gd,decolar:bd,voar:xd,pairar:_d,pousoHeroi:vd,superVelocidade:Md,telecinese:yd,soco:Sd,superForca:()=>Ta({super:!0}),teleporte:wd,ficarInvisivel:()=>Ea(),aparecer:()=>Ea({volta:!0}),raio:Ad,crescer:()=>Pa({escala:1.7}),encolher:()=>Pa({escala:.45}),congelarTempo:Td};var st=(n,e,t)=>J((n-e)/Math.max(1,t-e),0,1),pt=n=>n*n*n*(n*(n*6-15)+10),Ed=n=>n<.7?pt(n/.7):L(1,.72,pt((n-.7)/.3)),Is=n=>{let e=n.peso??.3,t=n.inicio??0,i=t+6,r=i+Math.round(17+5*e),s=r+Math.round(4+3*e),o=s+Math.round(15+9*e),c=o+(n.segura??30),a=c+Math.round(18+8*e),l=a+5,h=l+17;return{olha:t,vai:i,toca:r,pega:s,em:o,leva:c,poe:a,solta:l,fim:h}},Na=(n,e)=>{let t=Is(e),i=e.peso??.3,r=e.lado??1,s=e.para,o=!s,c=pt(st(n,t.vai,t.toca)),a=pt(st(n,t.pega,t.em)),l=s?pt(st(n,t.leva,t.poe)):0,h=s?pt(st(n,t.solta,t.fim)):0,m=n>=t.pega&&(o||n<t.poe),d=n<t.em+1||o?e.de:s,u=n<=t.em?c*(1-a):l*(1-h),p=n<t.toca?Math.sin(Math.PI*c)*26:n<t.leva?0:Math.sin(Math.PI*l)*18-Math.sin(Math.PI*Math.min(1,h*1.4))*-14,f=n<t.toca?Ed(st(n,t.vai,t.toca)):n<t.pega?.72*(1-pt(st(n,t.toca,t.pega))):!o&&n>=t.poe?n<t.solta?.8*pt(st(n,t.poe,t.solta)):.8*(1-.6*h):0,b=s&&n>=t.leva-8?pt(st(n,t.leva-8,t.leva))*(1-h):pt(st(n,t.olha,t.olha+7))*(1-pt(st(n,t.pega+6,t.em+6))),g=Math.max(b,n<t.em?pt(st(n,t.olha-2,t.olha+2))*(1-pt(st(n,t.pega+6,t.em+6))):s?pt(st(n,t.leva-10,t.leva-6))*(1-h):0),x=Math.sin(Math.PI*st(n,t.olha+1,t.vai+6)),y=Math.sign(d[0]-300)||r,B=J(Math.abs(d[0]-300)/220,0,1),P=J((d[1]-590)/140,0,1),N=Math.sin(Math.PI*st(n,t.toca,t.pega+8))*i,O=r>0?"R":"L",R=n<t.pega?{C:e.de,ang:e.ang??0}:!o&&n>=t.poe?{C:s,ang:e.angPara??e.ang??0}:null,z=m||n>=t.vai&&n<t.pega||!o&&n<t.fim,q={look:[y*.9*g*(1-.4*b),(.35+.65*P)*g],giroCab:y*.3*b,headTilt:y*4*b,lean:y*u*(3+7*B+4*i)-y*N*5-y*x*(1.6+2.5*i),lift:x*(1.5+3*i)+Math.sin(Math.PI*st(n,t.pega,t.pega+12))*5*i,[`arm${r>0?"L":"R"}`]:[8+(6+9*B)*u+8*N,-6-10*u],[`prop${O}`]:m?e.prop:void 0,[`propCor${O}`]:e.cor,[`pega${O}`]:z?e.prop:void 0,[`pega${O}k`]:Math.min(pt(st(n,t.vai,t.vai+9)),o?1:1-pt(st(n,t.solta+3,t.fim))),[`hand${O}`]:m?"hold":"relaxed",[`alvo${O}`]:[d[0],d[1]-p],[`alvo${O}k`]:u,[`abre${O}`]:f,solto:R?{tipo:e.prop,cor:e.cor,...R}:void 0},ce=P*u*.95;ce>.02&&(q.legL=[6,ce],q.legR=[6,ce]);let K=n<t.olha?"antes":n<t.vai?"olha":n<t.toca?"alcanca":n<t.pega?"fecha":n<t.em?"levanta":o||n<t.leva?"segura":n<t.poe?"leva":n<t.poe+2?"encosta":n<t.solta?"solta":n<t.fim?"volta":"fim";return{pose:q,fase:K,naMao:m}};var $i=n=>(n=J(n,0,1),n*n*n*(n*(n*6-15)+10)),Ft=(n,e)=>Array.isArray(n)?n:e,ot=(n,e=0)=>typeof n=="number"?n:e,ci=[8,-6],Ls=[3,0],Ds=n=>Ht(n.face??ur[n.expr??"neutral"]??"neutro",n.faceAmt??1),li=(n,e)=>{let t=e<0?n.maoL:n.maoR;return{m:t,k:t?ot(e<0?n.maoLk:n.maoRk,1):0}},Ua=(n,e)=>!!n&&!!e&&n.em===e.em&&!!n.ponta==!!e.ponta,Oa=(n,e,t)=>{let i=Ft(t<0?n.armL:n.armR,ci),r=Ft(t<0?e.armL:e.armR,ci),s=li(n,t),o=li(e,t);return Math.abs(i[0]-r[0])+Math.abs(i[1]-r[1])*.6+(Ua(s.m,o.m)?Math.abs(s.k-o.k)*90:(s.k+o.k)*90)},ka=(n,e,t)=>{let i=e.filter(f=>f.f-10<=t).sort((f,b)=>f.f-b.f).slice(-9),r=f=>({...n,...f.pose});if(!i.length)return{...n,face:Ds(n)};let s=i.length===9,o=s?r(i[0]):n,c=s?i.slice(1):i,a={L:Ft(o.armL,ci),R:Ft(o.armR,ci),fL:o.fwdL,fR:o.fwdR,pL:ot(o.pulsoL),pR:ot(o.pulsoR),pernaL:Ft(o.legL,Ls),pernaR:Ft(o.legR,Ls),turn:ot(o.turn),cab:ot(o.giroCab),lean:ot(o.lean),lift:ot(o.lift),tilt:ot(o.headTilt),pitch:ot(o.headPitch),sent:ot(o.sentado),look:Ft(o.look,[0,0]),mL:li(o,-1),mR:li(o,1),face:Ds(o)},l={};for(let f of["handL","handR","propL","propR","propCorL","propCorR","perfil"])l[f]=o[f];let h=o,m=0,d=0;c.forEach((f,b)=>{let g=r(f),x=Oa(h,g,-1),y=Oa(h,g,1),B=Math.max(x,y),P=f.lado??(x>y?-1:1),N=f.peso??0,O=f.dur??J(7+B/11+4*N,8,22),R=(U,w)=>$i((t-f.f-U)/Math.max(2,O*w)),z=c[b+1]?.f??1/0,q=t-f.f,ce=$i((q+6)/3),K=R(-4,.7),G=f.olhar,H=G?[G[0]*L(1,.5,K),G[1]*L(1,.6,K)]:Ft(g.look,[0,0]);a.look=[L(a.look[0],H[0],ce),L(a.look[1],H[1],ce)],a.cab=L(a.cab,ot(g.giroCab)+(G?G[0]*.42:0),K),a.tilt=L(a.tilt,ot(g.headTilt)+(G?G[0]*2.5:0),K),a.pitch=L(a.pitch,ot(g.headPitch)-(G?G[1]*7:0),K),a.face=Zn(a.face,Ds(g),$i((q+4)/6));let le=J((q+4)/9,0,1);m+=-P*Math.sin(Math.PI*le)*J(B/110,0,1)*(1.5+3*N),d+=Math.sin(Math.PI*le)*J(B/130,0,1)*(1.5+5*N),a.lean=L(a.lean,ot(g.lean),R(-3,.9)),a.lift=L(a.lift,ot(g.lift),R(-2,.9)),a.turn=L(a.turn,ot(g.turn),R(-1,1)),a.sent=L(a.sent,ot(g.sentado),R(-2,1));for(let[U,w]of[["pernaL",R(-4,.85)],["pernaR",R(-2,.85)]]){let A=Ft(U==="pernaL"?g.legL:g.legR,Ls);a[U]=[L(a[U][0],A[0],w),L(a[U][1],A[1],w)]}for(let U of[-1,1]){let w=U===P?0:2.5,A=U<0?"L":"R",S=Ft(U<0?g.armL:g.armR,ci),M=R(w,.8),k=R(w+O*.12,.88),Q=a[A],se=(Oe,$e)=>{let ve=q-w-O;return Oe>=1&&ve>0&&ve<22?$e*.05*Math.exp(-ve/4.5)*Math.sin(ve*.75):0};a[A]=[L(Q[0],S[0],M)+se(M,S[0]-Q[0]),L(Q[1],S[1],k)+se(k,S[1]-Q[1])];let Me=U<0?"fL":"fR",ie=U<0?g.fwdL:g.fwdR;if(ie||a[Me]){let Oe=a[Me]??[0,0],$e=ie??[0,0];a[Me]=k>=1&&!ie?void 0:[L(Oe[0],$e[0],M),L(Oe[1],$e[1],k)]}let _e=U<0?"pL":"pR";a[_e]=L(a[_e],ot(U<0?g.pulsoL:g.pulsoR),R(w+O*.22,.85));let Ee=U<0?"mL":"mR",he=a[Ee],$=li(g,U),de=R(w+O*.1,.95),we=Oe=>{let $e=f.esfrega&&$.m&&q>O+w&&U===P?J(Math.min(q-O-w,z-t)/4,0,1):0;if(!$e||!$.m)return $.m;let ve=(q-O)/30,Ue=ve%1.5<1.15?1:.15,ke=Math.sin(ve*Math.PI*2*f.esfrega[0])*$e*Ue*Oe;return{...$.m,dx:($.m.dx??0)+f.esfrega[1]*ke,dy:($.m.dy??0)+f.esfrega[2]*ke}};if(Ua(he.m,$.m)){let Oe=he.m,$e=we(1);a[Ee]={m:{...$e,dx:L(Oe.dx??0,$e.dx??0,de),dy:L(Oe.dy??0,$e.dy??0,de),dz:L(Oe.dz??0,$e.dz??0,de)},k:L(he.k,$.k,de)}}else!he.m||he.k<.01?a[Ee]={m:we(1),k:$.k*de}:$.m?a[Ee]=de<.5?{m:he.m,k:he.k*(1-de*1.4)}:{m:{...$.m,dx:L(Pd(he.m,$.m),$.m.dx??0,$i(de*2-1))},k:L(he.k*.3,$.k,de*2-1)}:a[Ee]={m:he.m,k:he.k*(1-de)};let be=U<0?"handL":"handR",Te=U<0?"propL":"propR",et=U<0?"propCorL":"propCorR";de>.45&&(l[be]=g[be]),de>.5&&(l[Te]=g[Te],l[et]=g[et])}if(f.pe&&q>4&&t<z){let U=(q-4)/30,w=Math.max(0,Math.sin(U*Math.PI*2*f.pe[0]))*(U%2.2<1.5?1:.1)*J((z-t)/5,0,1),A=f.pe[1]<0?"pernaL":"pernaR";a[A]=[a[A][0]+1.2*w,a[A][1]+.12*w]}if(f.sacode&&q>3&&t<z){let U=(q-3)/30,w=J((q-3)/5,0,1)*J((z-t)/5,0,1)*(U%1.7<1.25?1:.3),A=Math.sin(U*Math.PI*2*f.sacode[0])*w;d+=A*f.sacode[1],m+=A*f.sacode[1]*.12,a.pitch+=A*f.sacode[1]*.5}q>-1&&(l.perfil=g.perfil),h=g});let u=a.face,p=[J(u.look[0]*.5+a.look[0],-1,1),J(u.look[1]*.5+a.look[1],-1,1)];return{...n,...h,...l,expr:void 0,face:{...u,look:p},faceAmt:1,look:p,armL:a.L,armR:a.R,fwdL:a.fL,fwdR:a.fR,pulsoL:a.pL||void 0,pulsoR:a.pR||void 0,legL:a.pernaL,legR:a.pernaR,turn:a.turn,giroCab:a.cab,lean:a.lean+m,lift:a.lift+d,headTilt:a.tilt,headPitch:a.pitch,sentado:a.sent||void 0,maoL:a.mL.m,maoR:a.mR.m,maoLk:a.mL.k,maoRk:a.mR.k}},Pd=(n,e)=>(e.dx??0)+((n.dx??0)-(e.dx??0))*.3,Fa=(n,e,t=1,i=1)=>({...Ji(n,Ki(e,{seed:t,calma:i,olhos:!1})),fase:e/30});var Ne=(n,e,t,i="relaxed",r={},s=[30,-110])=>n>0?{armR:s,maoR:{em:e,ponta:t,...r},maoRk:1,handR:i}:{armL:s,maoL:{em:e,ponta:t,...r},maoLk:1,handL:i},ut=n=>({face:n}),Qi={cocarCabeca:(n,e)=>{let t=34+e(1)*26;return{dur:t+18,marcas:[{f:0,pose:{...Ne(n,"cabeca",62,"relaxed",{},[120,90]),headTilt:-n*7,...ut("confuso"),faceAmt:.6},olhar:[n*.3,-.5],esfrega:[3.4,4,8],lado:n},{f:t,pose:{}}]}},cocarBraco:(n,e)=>{let t=36+e(1)*30;return{dur:t+16,marcas:[{f:0,pose:{...Ne(n,"bracoOposto",62),headTilt:-n*4},olhar:[-n*.6,.8],esfrega:[3.8,2,13],lado:n},{f:t,pose:{}}]}},cocarPescoco:(n,e)=>{let t=32+e(1)*22;return{dur:t+16,marcas:[{f:0,pose:{...Ne(n,"pescoco",60),headTilt:n*8},olhar:[-n*.5,-.1],esfrega:[3.2,5,6],lado:n},{f:t,pose:{}}]}},cocarBarriga:(n,e)=>{let t=34+e(1)*24;return{dur:t+16,marcas:[{f:0,pose:{...Ne(n,"barriga",58,"relaxed",{dx:-34,dy:-18}),...ut("paisagem")},esfrega:[2.6,13,4],lado:n},{f:t,pose:{}}]}},cutucarNariz:(n,e)=>{let t=66+e(1)*26;return{dur:t+78,marcas:[{f:0,pose:ut("sorrateiro"),olhar:[n*.9,0]},{f:13,pose:ut("sorrateiro"),olhar:[-n*.9,0]},{f:26,pose:{...Ne(n,"nariz",78,"point"),headTilt:n*4,headPitch:4,...ut("paisagem")},olhar:[0,-.5],esfrega:[2.1,3,4],lado:n},{f:t,pose:{...Ne(n,"frente",40,"point",{dx:34,dy:-6}),...ut("curioso")},olhar:[n*.35,.5],lado:n},{f:t+24,pose:{...Ne(n,"bolso",40,"relaxed",{dy:-4}),...ut("assobiando")},olhar:[-n*.6,-.5],esfrega:[2.2,2,12],lado:n},{f:t+56,pose:{}}]}},cocarNariz:n=>({dur:44,marcas:[{f:0,pose:{...Ne(n,"nariz",72,"point"),face:"nojo",faceAmt:.3},esfrega:[4,6,2],lado:n},{f:28,pose:{}}]}),cocarOlho:n=>({dur:52,marcas:[{f:0,pose:{...Ne(n,"olhos",48,"fist"),face:"sono",faceAmt:.7,headTilt:n*4},esfrega:[2.4,6,3],lado:n},{f:36,pose:{}}]}),bocejar:n=>({dur:84,marcas:[{f:0,pose:{headPitch:8,lift:-3,...ut("bocejo")},dur:18},{f:12,pose:{...Ne(n,"boca",52,"open"),headPitch:12,lean:-2,...ut("bocejo")},dur:16,lado:n},{f:54,pose:{face:"sono",faceAmt:.6,headPitch:-5},dur:18},{f:72,pose:{}}]}),espirrar:n=>({dur:74,marcas:[{f:0,pose:{face:"nojo",faceAmt:.5,headPitch:14,lean:-2},olhar:[0,-.7],dur:14},{f:13,pose:{...Ne(n,"boca",30,"fist"),headPitch:18,lean:-3,lift:-4,...ut("esforco")},dur:13,lado:n},{f:29,pose:{...Ne(n,"boca",30,"fist"),headPitch:-18,lean:n*4,lift:10,legL:[5,.22],legR:[5,.22],...ut("gritando")},dur:5,lado:n},{f:42,pose:{...Ne(n,"nariz",74,"point"),face:"tonto",faceAmt:.5},esfrega:[3.5,5,1],lado:n},{f:62,pose:{}}]}),olharRelogio:(n,e)=>{let t=28+e(1)*16;return{dur:t+16,marcas:[{f:0,pose:{...Ne(n,"frente",30,"fist",{dx:-14,dy:12}),...ut("irritado"),faceAmt:.6},olhar:[n*.15,.85],lado:n},{f:t,pose:{},olhar:[-n*.7,-.2]},{f:t+22,pose:{}}]}},ajeitarCabelo:n=>({dur:48,marcas:[{f:0,pose:{...Ne(n,"testa",64,"open",{dx:-10,dy:4}),headTilt:n*5},lado:n},{f:13,pose:{...Ne(n,"testa",64,"open",{dx:30,dy:-34}),headTilt:-n*5,headPitch:6},lado:n,dur:12},{f:30,pose:{}}]}),limparSuor:n=>({dur:56,marcas:[{f:0,pose:{...Ne(n,"testa",40,"relaxed",{dx:-34}),face:"alivio"},lado:n},{f:14,pose:{...Ne(n,"testa",40,"relaxed",{dx:26}),face:"alivio",headTilt:-n*4},lado:n,dur:13},{f:32,pose:{[n>0?"armR":"armL"]:[34,-10],[n>0?"handR":"handL"]:"open"},lado:n,dur:11},{f:44,pose:{}}]}),baterPe:(n,e)=>{let t=60+e(1)*50;return{dur:t+12,marcas:[{f:0,pose:{...lt("bracosCruzados"),...ut("irritado"),faceAmt:.7},pe:[3,n],lado:n},{f:t,pose:{}}]}},trocarPeso:n=>({dur:70,marcas:[{f:0,pose:{lean:n*3.5,headTilt:-n*3,legL:n>0?[7,.16]:[1,0],legR:n>0?[1,0]:[7,.16]},dur:18}]}),maoNaCintura:(n,e)=>{let t=60+e(1)*50;return{dur:t+16,marcas:[{f:0,pose:{...n>0?{armR:[34,-92],maoR:{em:"quadril"},maoRk:1,handR:"fist"}:{armL:[34,-92],maoL:{em:"quadril"},maoLk:1,handL:"fist"},lean:-n*2.5,legL:n>0?[2,0]:[8,.12],legR:n>0?[8,.12]:[2,0]},lado:n},{f:t,pose:{}}]}},esfregarMaos:(n,e)=>{let t=40+e(1)*24;return{dur:t+16,marcas:[{f:0,pose:{...Ne(1,"peito",30,"relaxed",{dx:-2,dy:62,dz:34}),...Ne(-1,"peito",30,"relaxed",{dx:-2,dy:70,dz:30}),...ut("preocupado"),faceAmt:.6},olhar:[n*.4,.7],esfrega:[2.6,4,12],lado:n},{f:t,pose:{}}]}},suspirar:n=>({dur:60,marcas:[{f:0,pose:{lift:-5,headPitch:6,armL:[13,-8],armR:[13,-8]},dur:16},{f:18,pose:{lift:6,lean:n*1.5,headPitch:-9,face:"entediado",legL:[3,.08],legR:[3,.08]},dur:20},{f:46,pose:{}}]}),olharEmVolta:(n,e)=>{let t=22+e(1)*14,i=t+24+e(2)*14;return{dur:i+16,marcas:[{f:0,pose:{turn:n*.18},olhar:[n,-.1]},{f:t,pose:{turn:-n*.2,face:"curioso"},olhar:[-n,0],dur:16},{f:i,pose:{}}]}},espreguicar:n=>({dur:92,marcas:[{f:0,pose:{armL:[158,18],armR:[164,12],handL:"fist",handR:"fist",lift:-7,lean:-n*3,headPitch:10,...ut("bocejo")},dur:27,lado:n},{f:34,pose:{armL:[150,34],armR:[168,8],handL:"fist",handR:"open",lift:-8,lean:n*4,headPitch:10,...ut("bocejo")},dur:14,lado:n},{f:54,pose:{...ut("alivio"),lift:4},dur:25},{f:82,pose:{}}]})},Ba=Object.keys(Qi),za={comum:{face:"neutro",pausa:[1.6,4],calma:1,faz:{trocarPeso:4,olharEmVolta:3,cocarNariz:1,cocarBraco:1,maoNaCintura:2,ajeitarCabelo:1,cocarCabeca:1}},nervoso:{face:"preocupado",pausa:[.5,1.6],calma:1.5,faz:{esfregarMaos:4,limparSuor:2,cocarPescoco:3,olharEmVolta:3,baterPe:1,cocarBraco:2}},entediado:{face:"entediado",pausa:[1,3],calma:.8,faz:{suspirar:4,cutucarNariz:2,bocejar:2,trocarPeso:3,maoNaCintura:2,cocarBarriga:1}},impaciente:{face:"irritado",pausa:[.6,1.8],calma:1.2,faz:{baterPe:5,olharRelogio:4,suspirar:2,maoNaCintura:2}},coceira:{face:"neutro",pausa:[.2,.9],calma:1.2,faz:{cocarBraco:4,cocarCabeca:4,cocarPescoco:3,cocarBarriga:3}},distraido:{face:"paisagem",pausa:[1,2.6],calma:.9,faz:{cutucarNariz:4,olharEmVolta:2,cocarCabeca:2,cocarBarriga:2}},sonolento:{face:"sono",pausa:[.8,2.4],calma:.7,faz:{bocejar:4,cocarOlho:3,espreguicar:2,suspirar:1}},alergico:{face:"neutro",pausa:[.8,2.2],calma:1,faz:{espirrar:4,cocarNariz:4,cocarOlho:2,cocarBraco:1}},vaidoso:{face:"convencido",pausa:[1,2.8],calma:1,faz:{ajeitarCabelo:5,maoNaCintura:3,trocarPeso:2,olharEmVolta:1}}},Ns=(n,e,t,i={})=>({...Ne(1,n,e,t,i),...Ne(-1,n,e,t,i)}),Cd={susto:[()=>({...lt("susto"),lift:-14,face:"surpresaAssustada"}),n=>({...Ne(n,"boca",50,"open"),lean:-n*4,face:"choque"}),()=>({...Ns("bochecha",60,"open"),face:"panico"}),n=>({...Ne(n,"coracao",30,"open"),lean:-n*5,face:"surpresa"})],graca:[n=>({...Ne(n,"coracao",30,"open"),face:"rindo",headPitch:12,lean:-n*4}),()=>({...lt("rindoBarriga"),face:"rindo"}),n=>({...Ne(n,"boca",50,"open"),face:"rindo",headTilt:n*6}),n=>({[n>0?"armR":"armL"]:[78,8],[n>0?"handR":"handL"]:"point",face:"rindo",lean:-n*3})],nojo:[n=>({...Ne(n,"nariz",46,"fist"),lean:-n*5,face:"nojo"}),n=>({[n>0?"armR":"armL"]:[52,70],[n>0?"handR":"handL"]:"open",lean:-n*6,face:"nojo"})],medo:[()=>({...Ns("boca",46,"fist",{dx:10}),legL:[4,.22],legR:[4,.22],face:"medo"}),()=>({...lt("maosNaCabeca"),face:"panico"}),n=>({...Ne(n,"olhos",56,"open",{dx:-10}),lean:-n*6,face:"medo"})],comemora:[()=>({...lt("comemorando"),face:"empolgado"}),n=>({[n>0?"armR":"armL"]:[160,6],[n>0?"handR":"handL"]:"fist",lift:-8,face:"sorrisao"}),()=>({...Ns("peito",34,"open",{dx:-6,dy:20,dz:40}),face:"admiracao"})],curiosidade:[n=>({lean:n*7,headTilt:n*5,face:"curioso"}),n=>({...Ne(n,"queixo",44,"fist"),lean:n*3,face:"curioso"}),n=>({...Ne(n,"testa",52,"relaxed",{dx:8,dy:-14}),lean:n*4,face:"curioso"})],pena:[n=>({...Ne(n,"coracao",30,"open"),headTilt:n*8,face:"tristeza"}),()=>({lean:2,headTilt:6,headPitch:-5,face:"preocupado"})],duvida:[()=>({...lt("deOmbros"),face:"confuso"}),n=>({...Ne(n,"cabeca",62,"relaxed",{},[120,90]),headTilt:-n*8,face:"confuso"}),n=>({...Ne(n,"queixo",44,"fist"),face:"cetico"})]},Rd=(n,e)=>{let t=za[e.jeito??"comum"],i=p=>wn(e.seed*17.3+p*3.71),r=(e.base?.propL?-1:0)+(e.base?.propR?1:0),s=["espreguicar","limparSuor"],o=Object.entries(t.faz).filter(([p])=>!e.apertado||!s.includes(p)),c=o.reduce((p,[,f])=>p+f,0),a=[],l=(p,f,b,g)=>{let x=Qi[f](b,y=>i(g*11+y));return a.push({f:p,fim:p+x.dur,nome:f,marcas:x.marcas.map(y=>({...y,f:y.f+p}))}),p+x.dur},h=(p,f)=>{let b=p.f+4+Math.round(i(900+f)*13+(1-(p.perto??.5))*8);return[b,b+9+(p.dur??46)*(.75+.6*i(920+f))]},m=(e.eventos??[]).map(h);if(e.roteiro)e.roteiro.forEach(([p,f,b],g)=>l(p,f,b??1,g));else{let p=(e.inicio??-90)+i(1)*70,f="",b=1+(1-(e.presenca??1))*1.5;for(let g=0;g<400&&p<n+12;g++){for(let[P,N]of m)p>P-14&&p<N+22&&(p=N+22+i(g+700)*22);let x=i(g*5+2)*c,y=o[0][0];for(let[P,N]of o)if(x-=N,x<=0){y=P;break}y===f&&o.length>1&&(y=o[(o.findIndex(([P])=>P===y)+1)%o.length][0]);let B=r===1?-1:r===-1||i(g*5+3)<.62?1:-1;f=y,p=l(p,y,B,g)+(t.pausa[0]+(t.pausa[1]-t.pausa[0])*i(g*5+4))*18*b}}(e.eventos??[]).forEach((p,f)=>{let[b,g]=m[f],x=p.x??0,y=r===1?-1:r===-1?1:x?x>0?1:-1:i(910+f)<.5?1:-1,B=z=>Math.max(...[z.armL,z.armR].map(q=>q&&q[0]>45&&q[0]<130?1:0))===0,P=Cd[p.tipo],N=e.apertado?P.filter(z=>B(z(1))):P,O=[x*.95,p.y??0],R=N[(Math.floor(Math.abs(e.seed))+f+p.tipo.length%3)%N.length](y);for(let z of a)z.fim>b&&z.f<g+10&&(z.marcas=z.f>=b-2?[]:z.marcas.filter(q=>q.f<b-2),z.f>=b-2?z.nome="":z.fim=b);a.push({f:b-4,fim:g+18,nome:p.tipo,marcas:[{f:b,pose:{turn:(e.base?.turn??0)*.5+x*.22,face:p.tipo==="graca"||p.tipo==="comemora"?"curioso":"surpresa",faceAmt:.7},olhar:O,dur:9},{f:b+9,pose:{turn:(e.base?.turn??0)*.6+x*.2,...R},olhar:O,lado:y,dur:p.tipo==="susto"||p.tipo==="medo"?8:12,sacode:p.tipo==="graca"?[3.6,5]:p.tipo==="medo"?[9,1.6]:p.tipo==="susto"?[8,1]:void 0},{f:g,pose:{turn:e.base?.turn??0},olhar:[x*.5,O[1]*.5],dur:16},{f:g+26,pose:{}}]})});let d=a.flatMap(p=>p.marcas),u=a.filter(p=>p.nome&&n>=p.f-2&&n<p.fim).pop();return{marcas:d,fazendo:u?.nome??"parado"}},er=(n,e)=>{let t=za[e.jeito??"comum"],i={...lt("parado"),face:t.face,...e.base};return Fa(ka(i,Rd(n,e).marcas,n),n,e.seed,t.calma*(e.presenca??1))};var Os=n=>({...n,anat:void 0}),tr={Ivou:Ts,"Ivou (tapa-olho)":la,Davi:Yi,"Davi ciborgue":da,Ca\u00EDque:Os(Es),"Dona Lu":on(Os(Ps),{fem:!0}),"V\xF3 Dita":on(Os(ga),{fem:!0}),Nara:on(ua,{fem:!0}),Vereador:ha,Professor:fa,Amigo:pa,Garota:on(ma,{fem:!0})},Id=[["Parado","parado"],["M\xE3os na cintura","maosNaCintura"],["Bra\xE7os cruzados","bracosCruzados"],["Apontando","apontando"],["Acenando","acenando"],["Pensando","pensando"],["Dando de ombros","deOmbros"],["Comemorando","comemorando"],["M\xE3os na cabe\xE7a","maosNaCabeca"],["M\xE3o no peito","maoNoPeito"],["Explicando","explicando"],["Mexendo no celular","celular"],["Agachado","agachado"],["Susto","susto"],["Medo","medo"]],Ld=[["Pulo","pulo"],["Empurrar","empurrar"],["Carregar peso","carregar"],["Arremessar","arremessar"],["Chutar","chutar"],["Dan\xE7ar","dancar"],["Comer","comer"],["Espregui\xE7ar","espreguicar"],["Soco","soco"],["Voar","voar"],["Pouso de her\xF3i","pousoHeroi"],["Telecinese","telecinese"]],Dd=[["Nada",""],["X\xEDcara","xicara"],["Copo","copo"],["Garrafa","garrafa"],["Celular","celular"],["Livro","livro"],["Sacola","sacola"],["Chaves","chaves"],["Caneta","caneta"],["Microfone","microfone"],["Folha","folha"],["P\xE3o","pao"],["Moeda","moeda"],["Guarda-chuva","guardaChuva"],["Controle","controle"],["Lupa","lupa"],["Vassoura","vassoura"]],Nd=[["Neutro","neutral"],["Sorriso","smile"],["Rindo","laugh"],["Surpreso","surprise"],["Bravo","angry"],["Triste","sad"],["Preocupado","worried"],["Convencido","smug"]],Od=[["Frente",0],["3/4",45],["De lado",90],["3/4 de costas",135],["De costas",180],["3/4 de costas",225],["De lado",270],["3/4",315]],zt=n=>document.getElementById(n),ui=zt("quem"),Jt=zt("pose"),Vn=zt("objeto"),di=zt("rosto"),Bt=zt("giro"),Ga=zt("tocar"),Ha=zt("girar"),Pt=zt("palco"),Ud=zt("vistas"),nr=(n,e)=>e.forEach(([t,i])=>{let r=document.createElement("option");r.textContent=t,r.value=i,n.append(r)}),pi=(n,e)=>{let t=document.createElement("optgroup");t.label=n,nr(t,e),Jt.append(t)};nr(ui,Object.keys(tr).map(n=>[n,n]));nr(Vn,Dd);nr(di,Nd);pi("Poses",Id.map(([n,e])=>[n,"p:"+e]));pi("Movimentos",[["Pegar e colocar","pegar:0"],["Andando","andar:normal"],["Correndo","andar:correr"],...Ld.map(([n,e])=>[n,"a:"+e])]);var kd={cocarCabeca:"Co\xE7ar a cabe\xE7a",cocarBraco:"Co\xE7ar o bra\xE7o",cocarPescoco:"Co\xE7ar o pesco\xE7o",cocarBarriga:"Co\xE7ar a barriga",cutucarNariz:"Cutucar o nariz",cocarNariz:"Co\xE7ar o nariz",cocarOlho:"Esfregar o olho",bocejar:"Bocejar",espirrar:"Espirrar",olharRelogio:"Olhar a hora",ajeitarCabelo:"Ajeitar o cabelo",limparSuor:"Limpar o suor",baterPe:"Bater o p\xE9",trocarPeso:"Trocar de perna",maoNaCintura:"M\xE3o na cintura",esfregarMaos:"Esfregar as m\xE3os",suspirar:"Suspirar",olharEmVolta:"Olhar em volta",espreguicar:"Se espregui\xE7ar"};pi("Figurante (jeito)",[["Comum","comum"],["Nervoso","nervoso"],["Entediado","entediado"],["Impaciente","impaciente"],["Com coceira","coceira"],["Distra\xEDdo","distraido"],["Sonolento","sonolento"],["Al\xE9rgico","alergico"],["Vaidoso","vaidoso"]].map(([n,e])=>[n,"j:"+e]));pi("Tiques",Ba.map(n=>[kd[n],"t:"+n]));pi("Rea\xE7\xF5es",[["Susto","susto"],["Achar gra\xE7a","graca"],["Nojo","nojo"],["Medo","medo"],["Comemorar","comemora"],["Curiosidade","curiosidade"],["Pena","pena"],["D\xFAvida","duvida"]].map(([n,e])=>[n,"r:"+e]));var ks=0,fi=!matchMedia("(prefers-reduced-motion: reduce)").matches,hn=!1,Us=new Map,Fd={xicara:26,copo:32,garrafa:54,livro:43,pao:18,controle:18},Fs=(n,e,t,i,r=!1)=>{let s=n.getContext("2d"),[o,c]=Jt.value.split(":"),a=n.width,l=n.height;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,a,l);let h,m=0,d=0,u=0,p=1,f=1;if(o==="a"){let O=Us.get(c);O||Us.set(c,O=Rs[c]());let R=Da(O,O.loop?t:t%(O.dur+20));h=R.pose,d=R.corpo.y,u=R.corpo.rot,p=R.corpo.sx,f=R.corpo.sy}else if(o==="andar")h={...lt("parado"),...ai(t/30*(c==="correr"?3:1.3),c,1)};else if(o==="j")h=er(t,{seed:5,jeito:c});else if(o==="t"){let O=Qi[c](1,()=>.4).dur+26;h=er(t%O,{seed:3,roteiro:[[10,c,1]]})}else if(o==="r"){let O=Math.floor(t/110);h=er(t%110,{seed:1+O,roteiro:[],eventos:[{f:8,tipo:c,x:O%2?-.8:.8}]})}else h=lt(c,Ki(t,{seed:3}));let b=(e>180?e-360:e)/90,g=o==="j"||o==="t"||o==="r";h={...h,turn:g?b+(h.turn??0)*(Math.abs(b)>1?0:1):b,perfil:!0,expr:di.value},(!g||di.value!=="neutral")&&delete h.face;let x=b<0?400:470,y=Vn.value||"copo",B=Fd[y],P=o==="pegar"&&B!==void 0;if(P){let O=[x,585-B],R={prop:y,de:O,para:O,segura:34},z=Is(R);h={...h,anat:void 0,...Na(t%(z.fim+24),R).pose}}else Vn.value&&(h.propR=Vn.value,h.handR="hold");let N=Math.min(l/1060,a/560)*i;if(s.setTransform(N,0,0,N,a/2-300*N+m,l-1040*N),r&&(s.fillStyle="rgba(0,40,44,.28)",s.beginPath(),s.ellipse(300,978,150*Math.max(.55,1+d/900),20,0,0,7),s.fill()),s.translate(300,975+d),s.scale(p,f),s.translate(0,-415),s.rotate(u*(e>180?-1:1)*Math.PI/180),s.translate(-300,-560),P){let O=300+(x-300)*.86,R=975-390*.86;s.fillStyle="#7a4f2c",s.fillRect(O-7,R,14,975-R),s.fillRect(O-34,965,68,10),s.fillStyle="#b57a48",s.fillRect(O-48,R,96,14)}As(new En(s),tr[ui.value].anat?tr[ui.value]:on(tr[ui.value]),h)},Wa=Od.map(([n,e])=>{let t=document.createElement("button"),i=document.createElement("canvas"),r=document.createElement("span");return i.width=200,i.height=340,r.textContent=n,t.type="button",t.append(i,r),t.onclick=()=>{Bt.value=String(e),hn=!1,Bs()},Ud.append(t),{b:t,c:i,a:e}}),Gn=()=>{Ga.textContent=fi?"Pausar":"Tocar",Ha.textContent=hn?"Parar de girar":"Girar sozinho",zt("graus").textContent=Bt.value+"\xB0";let n=+Bt.value;Wa.forEach(e=>e.b.setAttribute("aria-pressed",String(Math.abs((n-e.a+540)%360-180)<23)))},mi=()=>{let n=Pt.getBoundingClientRect(),e=Math.min(2,devicePixelRatio||1),t=Math.round(n.width*e),i=Math.round(n.height*e);(Pt.width!==t||Pt.height!==i)&&(Pt.width=t,Pt.height=i),Fs(Pt,+Bt.value,ks,1.04,!0)},Bs=()=>{Wa.forEach(n=>Fs(n.c,n.a,Jt.value[0]==="a"?Math.round((Us.get(Jt.value.slice(2))??Rs[Jt.value.slice(2)]()).dur*.45):Jt.value[0]==="p"&&Jt.value.startsWith("pegar")?27:"jtr".includes(Jt.value[0])?40:8,1)),Gn(),mi()};[ui,Jt,Vn,di].forEach(n=>n.onchange=()=>{ks=0,Bs()});Bt.oninput=()=>{hn=!1,Gn(),mi()};Ga.onclick=()=>{fi=!fi,Gn()};Ha.onclick=()=>{hn=!hn,Gn()};var hi=null;Pt.onpointerdown=n=>{hi=n.clientX,Pt.setPointerCapture(n.pointerId),hn=!1};Pt.onpointermove=n=>{hi!==null&&(Bt.value=String((Math.round(+Bt.value+(n.clientX-hi)*.7)+360)%360),hi=n.clientX,Gn(),mi())};Pt.onpointerup=Pt.onpointercancel=()=>{hi=null};window.desenhar=Fs;var Va=0,Xa=n=>{n-Va>32&&(Va=n,fi&&ks++,hn&&(Bt.value=String((+Bt.value+3)%360),Gn()),(fi||hn)&&mi()),requestAnimationFrame(Xa)};Bt.value="45";Vn.value="xicara";di.value="smile";var Bd=new ResizeObserver(mi);Bd.observe(Pt);Bs();requestAnimationFrame(Xa);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
