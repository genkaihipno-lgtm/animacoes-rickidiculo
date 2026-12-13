(()=>{var Jt="#241726";var ti=t=>t*Math.PI/180;var X=(t,e)=>{let n=parseInt(t.slice(1),16),r=(i,s)=>Math.min(255,Math.round(i*s)).toString(16).padStart(2,"0");return`#${r(n>>16&255,e[0])}${r(n>>8&255,e[1])}${r(n&255,e[2])}`};var Pe=(t,e,n)=>{let r=parseInt(t.slice(1),16),i=parseInt(e.slice(1),16),s=o=>Math.round((r>>o&255)*(1-n)+(i>>o&255)*n).toString(16).padStart(2,"0");return`#${s(16)}${s(8)}${s(0)}`};var Mc={jacket:"#357650",pants:"#3d4440",boots:Jt,hat:"shako",belt:"#f1efe6",buttons:"#d9dde0",rifle:!0},mf={...Mc,hat:"shako_tall",buttons:"#e8c45a",sash:"#c0353a",sword:!0,moustache:"#4a3020",rifle:!1,belt:null,build:"stout"};var kn=class{g;ol=12;rot=null;constructor(e){this.g=e}P(e,n){if(!this.rot)return[e,n];let r=this.rot,i=r[0],s=r[1],o=r[2],c=r.length>3?r[3]:0,a=r.length>4?r[4]:0,l=Math.cos(i),h=Math.sin(i);return[s+(e-s)*l-(n-o)*h+c,o+(e-s)*h+(n-o)*l+a]}path(e,n){let r=this.g;r.beginPath(),e.forEach((i,s)=>{let[o,c]=this.P(i[0],i[1]);s?r.lineTo(o,c):r.moveTo(o,c)}),n&&r.closePath()}poly(e,n,r){let i=this.g,s=r??this.ol;this.path(e,!0),n&&(i.fillStyle=n,i.fill()),s&&(i.lineWidth=s,i.strokeStyle=Jt,i.lineJoin="round",i.stroke())}ell(e,n,r,i,s,o,c=0,a=360,l=0){this.poly(yc(e,n,r,i,c,a,l),s,o)}line(e,n,r,i=!0){let s=this.g;s.lineCap="round",s.lineJoin="round",i&&(this.path(e,!1),s.strokeStyle=Jt,s.lineWidth=r+2*this.ol*.9,s.stroke()),this.path(e,!1),s.strokeStyle=n,s.lineWidth=r,s.stroke()}stroke(e,n,r=Jt){let i=this.g;i.lineCap="round",i.lineJoin="round",this.path(e,!1),i.strokeStyle=r,i.lineWidth=n,i.stroke()}arc(e,n,r,i,s,o,c,a=Jt){let l=[];for(let h=0;h<=24;h++)l.push([e+r*Math.cos(ti(s+(o-s)*h/24)),n+i*Math.sin(ti(s+(o-s)*h/24))]);this.stroke(l,c,a)}dot(e,n,r,i=Jt){let[s,o]=this.P(e,n);this.g.beginPath(),this.g.arc(s,o,r,0,Math.PI*2),this.g.fillStyle=i,this.g.fill()}clip(e,n){let r=this.g;r.save(),this.path(e,!0),r.clip(),n(),r.restore()}shadedFill(e,n,r,i,s,o=.45,c=1.05,a=1.25){let l=this.g,h=e.length,f=0,u=0;for(let[x,g]of e)f+=x/h,u+=g/h;let[d,p]=this.P(f+Math.cos(i)*o*s,u+Math.sin(i)*o*s),m=l.createRadialGradient(d,p,0,d,p,a*s);m.addColorStop(0,n),m.addColorStop(c/a,n),m.addColorStop(1,r),this.path(e,!0),l.fillStyle=m,l.fill()}gradFill(e,n,r,i,s=.22){let o=this.g,c=Math.cos(i),a=Math.sin(i),l=e.length,h=0,f=0,u=1/0,d=-1/0;for(let[T,A]of e){h+=T/l,f+=A/l;let C=T*c+A*a;u=Math.min(u,C),d=Math.max(d,C)}let p=h*c+f*a,[m,x]=this.P(h+c*(d-p),f+a*(d-p)),[g,b]=this.P(h+c*(u-p),f+a*(u-p)),M=o.createLinearGradient(m,x,g,b);M.addColorStop(0,n),M.addColorStop(s,n),M.addColorStop(1,r),this.path(e,!0),o.fillStyle=M,o.fill()}inkRing(e,n,r,i=.45,s=Jt){let o=e.length,c=0,a=0;for(let[d,p]of e)c+=d/o,a+=p/o;let l=[],h=[];e.forEach((d,p)=>{let m=e[(p+o-1)%o],x=e[(p+1)%o],g=x[1]-m[1],b=m[0]-x[0],M=Math.hypot(g,b)||1;g/=M,b/=M;let T=.5*n*(1+i*Math.cos(Math.atan2(d[1]-a,d[0]-c)-r));l.push([d[0]+g*T,d[1]+b*T]),h.push([d[0]-g*T,d[1]-b*T])});let f=this.g,u=d=>{d.forEach(([p,m],x)=>{let[g,b]=this.P(p,m);x?f.lineTo(g,b):f.moveTo(g,b)}),f.closePath()};f.beginPath(),u(l),u(h.reverse()),f.fillStyle=s,f.fill("evenodd")}band(e,n,r,i,s="butt"){let o=this.g;o.lineCap=s,o.lineJoin="round",this.path(e,!1),o.strokeStyle=Jt,o.lineWidth=r+2*i,o.stroke(),this.path(e,!1),o.strokeStyle=n,o.lineWidth=r,o.stroke(),o.lineCap="round"}},yc=(t,e,n,r,i=0,s=360,o=0,c=48)=>{let a=ti(o),l=[];for(let h=0;h<=c;h++){let f=ti(i+(s-i)*h/c),u=n*Math.cos(f),d=r*Math.sin(f);l.push([t+u*Math.cos(a)-d*Math.sin(a),e+u*Math.sin(a)+d*Math.cos(a)])}return l};var gf=ti(-120);var Sc=t=>t*Math.PI/180;var Ke=(t,e)=>{let n=t.length,r=[],i=[],s=l=>{let h=t[Math.max(0,l-1)],f=t[Math.min(n-1,l+1)],u=f[0]-h[0],d=f[1]-h[1],p=Math.hypot(u,d)||1;return[-d/p,u/p]};for(let l=0;l<n;l++){let[h,f]=s(l),u=e[l]/2;r.push([t[l][0]+h*u,t[l][1]+f*u]),i.push([t[l][0]-h*u,t[l][1]-f*u])}let o=(l,h,f,u)=>{let d=[],p=Math.atan2(h[1]-l[1],h[0]-l[0]);for(let m=1;m<8;m++){let x=p+u*(Math.PI*m)/8;d.push([l[0]+Math.cos(x)*f,l[1]+Math.sin(x)*f])}return d},c=o(t[n-1],r[n-1],e[n-1]/2,-1),a=o(t[0],i[0],e[0]/2,-1);return[...r,...c,...i.reverse(),...a]},F=(t,e,n,r=8)=>{let i=[2*e[0]-(t[0]+n[0])/2,2*e[1]-(t[1]+n[1])/2],s=[];for(let o=0;o<=r;o++){let c=o/r,a=1-c;s.push([a*a*t[0]+2*a*c*i[0]+c*c*n[0],a*a*t[1]+2*a*c*i[1]+c*c*n[1]])}return s},G=(t,e,n,r,i=0,s=40,o=0,c=360)=>{let a=[],l=Math.cos(i),h=Math.sin(i);for(let f=0;f<=s;f++){let u=Sc(o+(c-o)*f/s),d=Math.cos(u)*n,p=Math.sin(u)*r;a.push([t+d*l-p*h,e+d*h+p*l])}return a};var oe=t=>t*Math.PI/180,K=(t,e,n)=>Math.max(e,Math.min(n,t)),k=(t,e,n)=>t+(e-t)*n,ce=(t,e,n)=>[t[0]+Math.sin(n)*e,t[1]+Math.cos(n)*e],_r="papel",Sn=t=>{let e=_r;return _r=t??"papel",e};var ro=new WeakMap,ni=(t,e,n,r)=>{let i=ro.get(t);if(i||(i={},ro.set(t,i)),!i[e]){let s=document.createElement("canvas");s.width=s.height=r,n(s.getContext("2d"),s),i[e]=t.createPattern(s,"repeat")}return i[e]},_t=t=>()=>(t=(t*16807+11)%2147483647,t%1e5/1e5),un=t=>ni(t,"trama",e=>{for(let n=0;n<6;n++)for(let r=0;r<6;r++){let i=n%3===0||r%3===0,s=n%3===0&&r%3===0,o=s?0:i?255:0,c=s?.08:i?.06:.03;e.fillStyle=`rgba(${o},${o},${o},${c})`,e.fillRect(n,r,1,1)}},6),wc=t=>ni(t,"feltro",e=>{let n=_t(7);for(let r=0;r<260;r++){let i=n()>.5?255:0;e.fillStyle=`rgba(${i},${i},${i},${.05+n()*.07})`,e.fillRect(n()*24,n()*24,1+n()*2,1)}},24),Ac=t=>ni(t,"papelao",e=>{for(let n=0;n<12;n++)e.fillStyle=`rgba(60,35,10,${.05+.05*Math.sin(n/12*Math.PI*2)})`,e.fillRect(n,0,1,12)},12),Tc=t=>ni(t,"colagem",e=>{for(let n=0;n<4;n++)for(let r=0;r<4;r++)e.fillStyle="rgba(20,20,40,0.12)",e.beginPath(),e.arc(n*5+2.5+r%2*2.5,r*5+2.5,1.1,0,7),e.fill()},20),Ec=t=>ni(t,"giz",e=>{let n=_t(3);for(let r=-16;r<32;r+=3)e.strokeStyle=`rgba(255,255,255,${.16+n()*.12})`,e.lineWidth=1+n(),e.beginPath(),e.moveTo(r,16),e.lineTo(r+16,0),e.stroke()},16),Pc=t=>{let e=0,n=0;for(let[i,s]of t)e+=i/t.length,n+=s/t.length;let r=1;for(let[i,s]of t)r=Math.max(r,Math.hypot(i-e,s-n));return{cx:e,cy:n,R:r}},ii=(t,e,n,r,i)=>{let s=t.g,{cx:o,cy:c,R:a}=Pc(e),l=Math.cos(r),h=Math.sin(r),[f,u]=t.P(o+l*a,c+h*a),[d,p]=t.P(o-l*a,c-h*a),m=s.createLinearGradient(f,u,d,p);m.addColorStop(0,Pe(n,"#fff4dc",.72)),m.addColorStop(.45,Pe(n,"#ffffff",.28)),m.addColorStop(1,X(n,[.62,.62,.74])),s.save(),t.path(e,!0),s.strokeStyle=m,s.lineWidth=i,s.lineJoin="round",s.stroke(),s.restore()},vr=t=>{let e=parseInt(t.slice(1,3),16),n=parseInt(t.slice(3,5),16),r=parseInt(t.slice(5,7),16);return(e+n+r)/765>.84&&e-r>15},oo=new Set,Mr=t=>{let e=X(t,[.86,.8,.79]);return oo.add(e),e},Cc=(t,e=!1)=>oo.has(t)||vr(t)?X(t,e?[.86,.8,.8]:[.8,.68,.66]):X(t,e?[.8,.8,.9]:[.66,.68,.84]),so=t=>[1,3,5].reduce((e,n)=>e+parseInt(t.slice(n,n+2),16),0),ht=t=>X(t,so(t)>500&&parseInt(t.slice(1,3),16)-parseInt(t.slice(5,7),16)>40&&parseInt(t.slice(5,7),16)>100?[.83,.66,.63]:so(t)>600?[.73,.74,.86]:[.66,.57,.64]),Ze=t=>X(Pe(t,"#2a1424",.45),[.52,.46,.52]),Rc=t=>{let e=0,n=0;return t.forEach((r,i)=>{let s=t[(i+1)%t.length];e+=r[0]*s[1]-s[0]*r[1],n+=Math.hypot(s[0]-r[0],s[1]-r[1])}),Math.abs(e)/(n||1)},Ic=(t,e,n,r,i)=>{let s=t.g,o=i.rim??4.5,c=Math.min(20,Rc(e)*.34),a=Math.cos(r)*c,l=Math.sin(r)*c;s.save(),s.lineJoin="round",t.path(e,!0),i.shadow!==!1&&(s.save(),s.shadowColor="rgba(14,10,30,0.34)",s.shadowBlur=10,s.shadowOffsetX=2,s.shadowOffsetY=6,s.fillStyle=n,s.fill(),s.restore()),o>0&&(s.strokeStyle=Ze(n),s.lineWidth=Math.min(5.2,1.8+o*.75),s.stroke()),s.fillStyle=ht(n),s.fill(),s.clip(),t.path(e.map(([h,f])=>[h+a,f+l]),!0),s.fillStyle=n,s.fill(),i.tex!==!1&&(t.path(e,!0),s.fillStyle=un(s),s.fill()),s.restore()},P=(t,e,n,r,i={})=>{let s=t.g,o=_r;if(o==="anime")return Ic(t,e,n,r,i);let c=o==="papelao"?Pe(n,"#b98e5a",.3):n;if(i.shadow!==!1&&(s.save(),s.shadowColor=o==="feltro"?"rgba(14,10,30,0.25)":"rgba(14,10,30,0.34)",s.shadowBlur=o==="feltro"?14:10,s.shadowOffsetX=2,s.shadowOffsetY=6,t.path(e,!0),s.fillStyle=c,s.fill(),s.restore()),o==="giz"?(t.path(e,!0),s.fillStyle=c,s.fill()):t.gradFill(e,c,Cc(c,o==="cartolina"),r,o==="cartolina"?.6:i.flat??.35),i.tex!==!1){let l=o==="feltro"?wc(s):o==="papelao"?Ac(s):o==="colagem"?Tc(s):o==="giz"?Ec(s):o==="cartolina"?null:un(s);l&&t.clip(e,()=>{s.fillStyle=l,s.fillRect(-1e3,-1e3,3e3,3e3)})}let a=i.rim??4.5;a<=0||(o==="feltro"?(s.save(),s.setLineDash([5,5]),t.path(e,!0),s.strokeStyle=X(c,[.6,.6,.7]),s.lineWidth=Math.max(1.5,a*.45),s.stroke(),s.restore()):o==="cartolina"?(s.save(),t.path(e,!0),s.strokeStyle=Pe(c,"#ffffff",.55),s.lineWidth=a*.7,s.lineJoin="round",s.stroke(),s.restore()):o==="giz"?(s.save(),t.path(e,!0),s.strokeStyle=X(c,[.55,.55,.62]),s.lineWidth=a*.8,s.setLineDash([9,3,2,3]),s.stroke(),s.restore()):ii(t,e,c,r,a))},v=(t,e,n,r)=>t.stroke(e,n,r),Ci=(t,e,n,r,i=.45)=>{let s=e.length;if(!(s<2))for(let o=0;o<s-1;o++){let c=(o+.5)/(s-1),a=i+(1-i)*Math.sin(c*Math.PI);t.stroke([e[o],e[o+1]],n*a,r)}};var St={browIn:[0,0],browOut:[0,0],browCurve:.2,browX:0,lidUp:[1,1],lidLow:[0,0],lidTilt:0,pupil:1,look:[0,0],eye:["normal","normal"],mouthW:1,mouthOpen:0,mouthCorner:[0,0],mouthShape:"line",mouthX:0,teeth:0,tongue:0,upperLip:0,cheek:0,blush:0,noseWrinkle:0,headTilt:0,headPitch:0,fx:{},shake:0},ri=(t,e)=>t===void 0?e:typeof t=="number"?[t,t]:t,ve=t=>({...St,...t,browIn:ri(t.browIn,St.browIn),browOut:ri(t.browOut,St.browOut),lidUp:ri(t.lidUp,St.lidUp),lidLow:ri(t.lidLow,St.lidLow),mouthCorner:ri(t.mouthCorner,St.mouthCorner),eye:t.eye===void 0?St.eye:typeof t.eye=="string"?[t.eye,t.eye]:t.eye,look:t.look??St.look,fx:t.fx??{}}),wr={neutro:ve({}),alegria:ve({browIn:.2,browOut:.2,browCurve:.5,lidUp:.8,lidLow:.6,pupil:1.1,mouthW:1.3,mouthOpen:.3,mouthCorner:.9,mouthShape:"D",teeth:1,cheek:.7,blush:.3}),tristeza:ve({browIn:.7,browOut:-.3,lidUp:.7,lidLow:.1,lidTilt:.6,pupil:1.1,look:[0,.4],mouthW:.8,mouthCorner:-.7,mouthShape:"frown",headPitch:-8}),surpresa:ve({browIn:.9,browOut:.9,browCurve:.8,lidUp:1.3,pupil:.8,mouthW:.6,mouthOpen:.9,mouthShape:"O",headPitch:5}),medo:ve({browIn:.8,browOut:.3,browX:-.3,lidUp:1.35,lidLow:.2,lidTilt:.3,pupil:.5,mouthW:1.4,mouthOpen:.6,mouthCorner:-.4,mouthShape:"rect",teeth:1,fx:{sweat:1}}),raiva:ve({browIn:-1,browOut:.3,browCurve:-.4,browX:-.4,lidUp:.75,lidLow:.4,lidTilt:-.8,pupil:.8,mouthW:.9,mouthCorner:-.4,mouthShape:"rect",teeth:1,mouthOpen:.1,headPitch:-6,fx:{vein:1}}),nojo:ve({browIn:-.5,browOut:-.2,lidUp:.6,lidLow:.6,mouthW:.8,mouthOpen:.1,mouthCorner:[.2,-.5],mouthShape:"wavy",upperLip:.7,noseWrinkle:1,headPitch:-4,fx:{pale:.4}}),desprezo:ve({browIn:[0,-.2],browOut:[0,-.2],lidUp:.7,look:[.6,-.2],mouthCorner:[-.1,.5],mouthShape:"smirk",mouthX:.2,headPitch:8}),feliz:ve({browIn:.2,browOut:.2,browCurve:.5,lidUp:.8,lidLow:.6,mouthShape:"smile",mouthCorner:.9,mouthOpen:.2,teeth:1,cheek:.7,blush:.3}),rindo:ve({browIn:.5,browOut:.3,browCurve:.6,eye:"feliz",lidUp:0,lidLow:1,mouthShape:"D",mouthOpen:1.2,mouthW:1.4,mouthCorner:1,teeth:1,tongue:.5,cheek:1,blush:.4,headPitch:12,fx:{tears:.6}}),timido:ve({browIn:.4,browOut:0,lidUp:.7,look:[.6,.6],mouthShape:"smile",mouthCorner:.5,mouthW:.8,blush:.7,headTilt:8,fx:{blushLines:1}}),sorrisoTriste:ve({browIn:.7,browOut:-.2,lidUp:.7,lidTilt:.4,mouthShape:"smile",mouthCorner:[.4,.2],mouthW:.85,headTilt:6}),sorrisoForcado:ve({lidUp:1,lidLow:0,mouthShape:"rect",mouthW:1.4,mouthCorner:.6,mouthOpen:.25,teeth:1,shake:1,fx:{sweat:1}}),sorrisoNervoso:ve({browIn:.6,browOut:-.1,lidUp:1.1,pupil:.8,look:[.5,0],mouthShape:"wavy",mouthW:1.3,mouthCorner:.4,fx:{sweat:2}}),convencido:ve({browIn:[-.1,.1],browOut:[.2,.4],lidUp:.55,lidLow:.3,look:[.5,0],mouthShape:"smirk",mouthCorner:[.1,.7],headPitch:8}),sarcastico:ve({browIn:[.7,-.2],browOut:[.7,-.2],lidUp:.6,look:[.4,-.8],mouthShape:"smirk",mouthCorner:[.4,-.1],headTilt:-5}),desconfiado:ve({browIn:[-.5,-.3],browOut:[-.1,.1],lidUp:.5,lidLow:.4,look:[.8,0],mouthShape:"line",mouthW:.7,mouthCorner:-.2,mouthX:-.3}),cetico:ve({browIn:[0,.9],browOut:[0,.9],lidUp:[.7,1],mouthShape:"line",mouthX:.4,mouthCorner:[-.2,.1],headTilt:5}),culpado:ve({browIn:.6,browOut:-.3,lidUp:.7,look:[-.7,.6],mouthShape:"wavy",mouthW:.6,mouthCorner:-.2,headPitch:-10,fx:{sweat:1}}),envergonhado:ve({browIn:.6,lidUp:.6,look:[.3,.8],mouthShape:"wavy",mouthW:.6,blush:1,fx:{blushLines:1,sweat:1}}),vergonhaProfunda:ve({browIn:.8,browOut:-.4,eye:"aperto",mouthShape:"frown",mouthCorner:-.6,headPitch:-15,blush:.6,fx:{gloom:1}}),determinado:ve({browIn:-.6,browOut:.2,browX:-.2,lidUp:.85,lidLow:.3,lidTilt:-.4,mouthShape:"line",mouthW:.9,mouthCorner:-.1,fx:{sparkle:1}}),orgulhoso:ve({browIn:.1,browOut:.3,lidUp:.7,mouthShape:"smile",mouthCorner:.6,headPitch:12}),entediado:ve({browIn:0,browOut:-.2,browCurve:0,lidUp:.45,look:[.3,.2],mouthShape:"line",mouthW:.8,mouthX:.3}),sono:ve({browIn:.3,browOut:-.3,lidUp:.3,lidTilt:.5,mouthShape:"line",mouthW:.7,mouthOpen:.05,headTilt:10,fx:{zzz:1}}),confuso:ve({browIn:[.8,-.4],browOut:[.8,-.4],look:[.6,-.7],mouthShape:"wavy",mouthW:.7,mouthX:.3,headTilt:15,fx:{question:1}}),pensando:ve({browIn:[.3,.6],browOut:[.1,.5],look:[.6,-.7],mouthShape:"line",mouthW:.6,mouthX:.4,mouthCorner:[0,.2],fx:{dots:1}}),ideia:ve({browIn:.9,browOut:.9,browCurve:.8,lidUp:1.3,pupil:1.2,mouthShape:"D",mouthOpen:.6,mouthCorner:.6,teeth:1,fx:{bulb:1,sparkle:1}}),planoMaligno:ve({browIn:-1,browOut:.5,browCurve:-.5,lidUp:.55,lidLow:.4,lidTilt:-.6,mouthShape:"D",mouthW:1.6,mouthCorner:1,mouthOpen:.4,teeth:1,headPitch:-8,fx:{shadow:1}}),paquerador:ve({browIn:[0,.5],browOut:[0,.5],eye:["normal","feliz"],lidUp:[.6,0],lidLow:[.2,.6],mouthShape:"smirk",mouthCorner:[.3,.6],blush:.4,headTilt:10,fx:{sparkle:1}}),alivio:ve({browIn:.5,browOut:-.1,lidUp:.3,mouthShape:"smile",mouthCorner:.4,mouthW:.8,headPitch:4}),admiracao:ve({browIn:.7,browOut:.7,browCurve:.8,eye:"estrela",lidUp:1.2,pupil:1.4,look:[0,-.5],mouthShape:"O",mouthOpen:.6,mouthW:.6,headPitch:8,fx:{sparkle:1,stars:.6}}),panico:ve({browIn:1,browOut:.2,browX:-.3,lidUp:1.4,pupil:.35,mouthShape:"triangle",mouthOpen:1.2,mouthW:1.5,mouthCorner:-.3,tongue:.5,shake:2,fx:{sweat:3,gloom:.6,pale:.5}}),chorando:ve({browIn:1,browOut:-.5,eye:"aperto",lidUp:.3,mouthShape:"wavy",mouthOpen:.8,mouthW:1.3,mouthCorner:-.8,tongue:.4,shake:.6,fx:{stream:1}}),quaseChorando:ve({browIn:.8,browOut:-.3,lidUp:.9,lidTilt:.5,pupil:1.3,mouthShape:"wavy",mouthW:.8,mouthCorner:-.5,shake:.4,fx:{tears:.5,sparkle:.5}}),paisagem:ve({browCurve:0,lidUp:.8,mouthShape:"line",mouthW:.7}),deadpan:ve({browCurve:-.1,eye:"linha",lidUp:.6,mouthShape:"line",mouthW:.6}),irritado:ve({browIn:-.6,browOut:.1,browX:-.2,lidUp:.7,lidTilt:-.4,mouthShape:"line",mouthW:.8,mouthCorner:-.3,fx:{vein:.7}}),furioso:ve({browIn:-1,browOut:.4,browCurve:-.5,browX:-.5,lidUp:.7,lidLow:.5,lidTilt:-.9,pupil:.5,mouthShape:"rect",mouthW:1.4,mouthOpen:.3,mouthCorner:-.5,teeth:1,shake:1,fx:{vein:1,steam:1,red:.5}}),preocupado:ve({browIn:.7,browOut:-.1,browX:-.2,lidUp:1,look:[-.3,.2],mouthShape:"wavy",mouthW:.7,mouthCorner:-.3,fx:{sweat:1}}),esperancoso:ve({browIn:.6,browOut:.3,lidUp:1.1,pupil:1.3,look:[0,-.4],mouthShape:"smile",mouthCorner:.3,mouthW:.8,headPitch:5,fx:{sparkle:1}}),surpresaFeliz:ve({browIn:.9,browOut:.9,browCurve:.8,lidUp:1.3,pupil:1.2,mouthShape:"D",mouthOpen:1,mouthCorner:.8,teeth:1,tongue:.4,fx:{stars:.6}}),surpresaAssustada:ve({browIn:.9,browOut:.4,lidUp:1.4,pupil:.4,mouthShape:"O",mouthOpen:.8,mouthCorner:-.4,headPitch:-4,fx:{sweat:1,exclaim:1}}),empolgado:ve({browIn:.6,browOut:.6,browCurve:.7,lidUp:1.2,pupil:1.3,mouthShape:"D",mouthOpen:1,mouthW:1.4,mouthCorner:1,teeth:1,tongue:.5,cheek:.6,fx:{sparkle:1}}),sorrateiro:ve({browIn:-.4,browOut:.3,lidUp:.5,look:[.8,0],mouthShape:"smirk",mouthCorner:[.1,.5]}),tonto:ve({browIn:[.5,-.3],browOut:[.5,-.3],eye:"espiral",mouthShape:"lingua",mouthOpen:.3,mouthX:.2,tongue:1,headTilt:-12,fx:{stars:1}}),apaixonado:ve({browIn:.5,browOut:.2,eye:"coracao",mouthShape:"cat",mouthCorner:.6,blush:1,headTilt:8,fx:{hearts:1}}),menteExplodida:ve({browIn:1,browOut:1,browCurve:1,lidUp:1.4,pupil:.3,mouthShape:"O",mouthOpen:1.4,mouthW:.9,fx:{impact:1,stars:.5}}),choque:ve({browIn:1,browOut:1,browCurve:.9,eye:"branco",lidUp:1.35,mouthShape:"O",mouthOpen:1.3,mouthW:.8,fx:{gloom:1,pale:.6}}),bocejo:ve({browIn:.3,browOut:-.2,eye:"aperto",lidUp:0,mouthShape:"O",mouthOpen:1.5,mouthW:.9,tongue:.6,headPitch:10,fx:{tears:.5}}),piscadela:ve({browIn:[.3,-.3],browOut:[.3,-.3],eye:["normal","feliz"],lidLow:[0,.6],mouthShape:"smile",mouthCorner:[.4,.8],teeth:0,fx:{sparkle:1}}),emburrado:ve({browIn:-.6,browOut:0,lidUp:.8,look:[.8,.2],mouthShape:"bico",mouthW:.7,cheek:.8,headTilt:-6}),esforco:ve({browIn:-.8,browOut:.3,eye:"aperto",mouthShape:"rect",mouthW:1.2,mouthOpen:.25,mouthCorner:-.2,teeth:1,shake:1,fx:{sweat:2,red:.3}}),sorrisao:ve({browIn:.3,browOut:.3,browCurve:.5,lidUp:.9,lidLow:.4,mouthShape:"D",mouthOpen:.6,mouthW:1.3,mouthCorner:.9,teeth:1,tongue:.4,cheek:.6}),assobiando:ve({browIn:.4,browOut:.4,lidUp:.8,look:[.6,-.6],mouthShape:"bico",mouthW:.5,mouthX:.3,fx:{music:1}}),falando:ve({browIn:.15,browOut:.1,mouthShape:"D",mouthOpen:.45,mouthCorner:.2,teeth:1,tongue:.3}),gritando:ve({browIn:-.7,browOut:.4,lidUp:1.1,lidTilt:-.4,mouthShape:"D",mouthOpen:1.4,mouthW:1.4,mouthCorner:-.2,teeth:1,tongue:.6,headPitch:6,shake:1,fx:{exclaim:1}}),curioso:ve({browIn:[.2,.6],browOut:[.1,.5],lidUp:1.1,pupil:1.2,look:[.5,0],mouthShape:"O",mouthOpen:.25,mouthW:.5,headTilt:10}),serio:ve({browIn:-.25,browOut:0,browCurve:0,lidUp:.9,mouthShape:"line",mouthW:.85,mouthCorner:-.15}),melancia:ve({browIn:.4,browOut:.3,eye:"feliz",lidUp:0,mouthShape:"D",mouthOpen:.8,mouthW:1.6,mouthCorner:1,teeth:1,cheek:.9,blush:.5})},Cf=Object.keys(wr),Ar={neutral:"neutro",smile:"feliz",grin:"sorrisao",laugh:"rindo",surprise:"surpresa",shock:"choque",angry:"raiva",sad:"tristeza",worried:"preocupado",nervous:"sorrisoNervoso",smug:"convencido",effort:"esforco"},Fn=(t,e,n)=>[k(t[0],e[0],n),k(t[1],e[1],n)],si=(t,e,n)=>{n=K(n,0,1.6);let r={};for(let o of new Set([...Object.keys(t.fx),...Object.keys(e.fx)])){let c=k(t.fx[o]??0,e.fx[o]??0,K(n,0,1));c>.01&&(r[o]=c)}let i=n>=.5,s=t.mouthShape===e.mouthShape?k(t.mouthOpen,e.mouthOpen,n):n<.5?k(t.mouthOpen,0,n*2):k(0,e.mouthOpen,(n-.5)*2);return{browIn:Fn(t.browIn,e.browIn,n),browOut:Fn(t.browOut,e.browOut,n),browCurve:k(t.browCurve,e.browCurve,n),browX:k(t.browX,e.browX,n),lidUp:Fn(t.lidUp,e.lidUp,n),lidLow:Fn(t.lidLow,e.lidLow,n),lidTilt:k(t.lidTilt,e.lidTilt,n),pupil:k(t.pupil,e.pupil,n),look:Fn(t.look,e.look,n),eye:[n>=.5?e.eye[0]:t.eye[0],n>=.5?e.eye[1]:t.eye[1]],mouthW:k(t.mouthW,e.mouthW,n),mouthOpen:Math.max(0,s),mouthCorner:Fn(t.mouthCorner,e.mouthCorner,n),mouthShape:i?e.mouthShape:t.mouthShape,mouthX:k(t.mouthX,e.mouthX,n),teeth:k(t.teeth,e.teeth,n),tongue:k(t.tongue,e.tongue,n),upperLip:k(t.upperLip,e.upperLip,n),cheek:k(t.cheek,e.cheek,n),blush:k(t.blush,e.blush,n),noseWrinkle:k(t.noseWrinkle,e.noseWrinkle,n),headTilt:k(t.headTilt,e.headTilt,n),headPitch:k(t.headPitch,e.headPitch,n),fx:r,shake:k(t.shake,e.shake,n)}},Lc=(t,e=1,n=0,r=.07)=>{let i=typeof t=="string"?wr[t]??St:t,s=si(St,i,e);s.eye=i.eye,s.mouthShape=e>.25?i.mouthShape:"line";let o=n*.5+r,c=(a,l)=>[l[0]+(a[0]-l[0])*(1-o),l[1]+(a[1]-l[1])*(1+o)];return s.browIn=c(s.browIn,St.browIn),s.browOut=c(s.browOut,St.browOut),s.mouthCorner=c(s.mouthCorner,St.mouthCorner),s},jt=(t,e=1)=>{if(typeof t=="string"){let n=t in wr?t:Ar[t]??"neutro";return Lc(n,e)}return{...St,...t}};var He="#1b1420",Ri="#3a1620",Ii="#e9808a",ao=(t,e,n)=>{let r=[];for(let i=0;i<=40;i++){let s=i/40*Math.PI*2;r.push([t+n*.95*Math.pow(Math.sin(s),3),e-n*(.8*Math.cos(s)-.3*Math.cos(2*s)-.12*Math.cos(3*s)-.05*Math.cos(4*s))-n*.1])}return r},Sr=(t,e,n,r=5,i=.45,s=-90)=>{let o=[];for(let c=0;c<r*2;c++){let a=oe(s+c*180/r),l=c%2?n*i:n;o.push([t+Math.cos(a)*l,e+Math.sin(a)*l])}return o},yr=(t,e,n)=>[[t,e-16*n],...F([t+9*n,e+2*n],[t,e+12*n],[t-9*n,e+2*n],8)],Ve=(t,e,n)=>{e<=.01||(t.g.save(),t.g.globalAlpha*=K(e,0,1),n(),t.g.restore())},Li=(t,e,n,r,i,s,o=0)=>{let c=t.g,[a,l]=t.P(n,r);c.save(),c.translate(a,l),c.rotate(o),c.font=`900 ${i}px Arial`,c.textAlign="center",c.textBaseline="middle",c.lineWidth=i*.18,c.strokeStyle="#fdf8ee",c.strokeText(e,0,0),c.fillStyle=s,c.fillText(e,0,0),c.restore()},co=(t,e,n,r,i,s,o,c,a,l=0,h=0)=>{let f=Math.abs(c),u=n.shake?n.shake*1.6*Math.sin(l*71):0,d=n.shake?n.shake*1.2*Math.cos(l*53):0,p=K(n.headPitch,-20,20),m=i+d-p*.55,x=o+u,g=n.look,b=G(r,i,s,s,0,48);n.fx.red&&Ve(t,n.fx.red*.4,()=>t.clip(b,()=>t.poly(G(r,i+20,s*1.1,s*.9),"#ff3b3b",0))),n.fx.pale&&Ve(t,n.fx.pale*.35,()=>t.clip(b,()=>t.poly(G(r,i-s*.7,s*1.2,s*.8),"#7fb8c9",0))),n.fx.shadow&&Ve(t,n.fx.shadow*.55,()=>t.clip(b,()=>{let y=t.g,[,U]=t.P(r,i-s),[,H]=t.P(r,i-6),q=y.createLinearGradient(0,U,0,H);q.addColorStop(0,"#1a0f2e"),q.addColorStop(1,"rgba(26,15,46,0)"),t.path(b,!0),y.fillStyle=q,y.fill()})),n.fx.gloom&&Ve(t,n.fx.gloom,()=>t.clip(b,()=>{for(let y=0;y<7;y++){let U=r-s*.6+y*s*.2;v(t,[[U,i-s],[U,i-s*.35-y%2*10]],4,"rgba(60,50,120,0.55)")}}));let M=e.blushCol??"#ff6f7d";for(let y of[-1,1]){if(c*y<-.6)continue;let U=x+y*36*(1-.4*f);n.blush>.01&&Ve(t,n.blush*.5,()=>t.poly(G(U,m+22,14,8.5),M,0)),n.fx.blushLines&&Ve(t,n.fx.blushLines,()=>{for(let H=-1;H<=1;H++)v(t,[[U+H*8-4,m+27],[U+H*8+3,m+17]],2.6,X(M,[.75,.5,.5]))}),n.cheek>.05&&Ve(t,n.cheek*.8,()=>v(t,F([U-12,m+20],[U-y*2,m+14-n.cheek*3],[U+10,m+19],6),2.6,X(e.skin,[.72,.6,.58])))}n.noseWrinkle>.05&&Ve(t,n.noseWrinkle,()=>{for(let y of[-1,1])v(t,F([x+y*4,m-2],[x+y*9,m+2],[x+y*6,m+7],4),2.4,X(e.skin,[.62,.48,.44]))});for(let y of[-1,1]){let U=y<0?0:1,H=c*y<-.3;if(H&&f>.7)continue;let q=H?1-.45*f:1,W=x+y*27*(1-.35*f),Y=m-4,ne=e.cilios?15.5:14,Z=e.cilios?h:0,O=Z>.75?0:K(n.lidUp[U]*(1-(e.cilios?0:h)),0,1.5),R=K(n.lidLow[U],0,1),L=Math.max(1,O),E=ne*q*(1+(L-1)*.4),_=ne*L*(1-.85*Z),w=n.eye[U];w==="normal"&&O<.12&&(w=R>.4?"feliz":"fechado");let z=4.5,J=()=>{if(e.cilios)for(let[de,se]of[[-30,8],[-56,7]]){let me=Math.cos(oe(de)),Te=Math.sin(oe(de));v(t,[[W+y*(E-1)*me,Y+(ne-1)*Te],[W+y*(E+se*q)*me,Y+(ne+se)*Te-2]],3.4,He)}};if((w==="feliz"||w==="fechado"||w==="linha")&&e.cilios&&v(t,[[W+y*E*.9,Y+1],[W+y*(E+6),Y-4]],3.4,He),w==="feliz"){v(t,F([W-E,Y+4],[W,Y-9],[W+E,Y+4],6),z,He);continue}if(w==="fechado"){v(t,F([W-E,Y-1],[W,Y+6],[W+E,Y-1],6),z,He);continue}if(w==="linha"){v(t,[[W-E,Y],[W+E,Y]],z,He);continue}if(w==="aperto"){v(t,[[W-y*E,Y-8],[W+y*E*.6,Y],[W-y*E,Y+8]],z,He);continue}if(w==="xis"){v(t,[[W-10*q,Y-10],[W+10*q,Y+10]],z,He),v(t,[[W+10*q,Y-10],[W-10*q,Y+10]],z,He);continue}if(w==="espiral"){let de=[];for(let se=0;se<=40;se++){let me=se*.45+l*8*y,Te=1.5+se*.33;de.push([W+Math.cos(me)*Te*q,Y+Math.sin(me)*Te])}t.poly(G(W,Y,E,ne),"#ffffff",0),v(t,de,2.8,He),v(t,G(W,Y,E,ne,0,28),3.2,He);continue}if(w==="coracao"){let de=1+.1*Math.sin(l*12);P(t,ao(W,Y,15*de*q),"#e63950",a,{shadow:!1,rim:2.5});continue}if(w==="estrela"){t.poly(G(W,Y,E,_),"#ffffff",0),t.poly(Sr(W,Y,11*q,5,.45),"#ffcf3a",0),v(t,G(W,Y,E,_,0,28),3.2,He);continue}let te=G(W,Y,E,_);t.poly(te,"#ffffff",0);let j=5.5*K(n.pupil,.3,1.6),pe=W+K(g[0]*6+c*5,-E+j+2,E-j-2),Se=Y+K(g[1]*6,-_+j+1,_-j-1);t.clip(te,()=>{w!=="branco"&&(e.iris&&(e.irisGlow?(t.g.save(),t.g.shadowColor=e.iris,t.g.shadowBlur=14,t.dot(pe,Se,j*2,e.iris),t.g.restore()):t.dot(pe,Se,j*2,e.iris)),t.dot(pe,Se,j,He),(n.pupil>1.15||n.fx.sparkle)&&(t.dot(pe-j*.35,Se-j*.4,Math.max(1.6,j*.38),"#ffffff"),t.dot(pe+j*.4,Se+j*.35,Math.max(1,j*.18),"#ffffff")));let de=O>=1?0:1-O,se=Y-_+2*_*de,me=-y,Te=n.lidTilt*7;if(de>.01||Math.abs(Te)>.5){let Me=se-Te,Ce=se+Te,rt=W+me*(E+2),ke=W-me*(E+2);t.poly([[rt,Y-_-3],[ke,Y-_-3],[ke,Ce],[rt,Me]],e.skin,0),v(t,[[rt,Me],[ke,Ce]],3.5,He)}if(R>.02){let Me=Y+_-2*_*R*.55,Ce=F([W-E-3,Me+5],[W,Me-3-3*R],[W+E+3,Me+5],8);t.poly([...Ce,[W+E+3,Y+_+3],[W-E-3,Y+_+3]],e.skin,0),v(t,Ce,2.8,He)}}),t.g.save(),t.path(te,!0),t.g.strokeStyle=He,t.g.lineWidth=3.2,t.g.stroke(),t.g.restore(),e.cilios&&(v(t,G(W,Y,E,_,0,16,195,345),5,He),J())}let T=e.sobrancelha??"grossa",A=e.browCol??(T==="grisalha"?"#c9cfd6":X(e.hair,[.8,.8,.8])),C=T==="fina"?5:T==="grisalha"?10:9,I=[];for(let y of[-1,1]){let U=y<0?0:1;if(c*y<-.3&&f>.7)continue;let H=c*y<-.3?1-.45*f:1,q=x+y*27*(1-.35*f),W=m-(e.cilios?29:30)-Math.max(0,Math.max(n.lidUp[U],1)-1)*8,Y=[q-y*(4+n.browX*9)*H,W-n.browIn[U]*10],ne=[q+y*16*H,W-n.browOut[U]*8],Z=[(Y[0]+ne[0])/2,(Y[1]+ne[1])/2-n.browCurve*5-(e.cilios?4:0)];Ci(t,F(Y,Z,ne,6),C,A,.7),I.push(Y)}T==="unida"&&I.length===2&&v(t,F(I[0],[(I[0][0]+I[1][0])/2,(I[0][1]+I[1][1])/2+3],I[1],4),C*.6,A),Nc(t,e,n,x+c*6+n.mouthX*10,m+40+p*.15,22*(1-.35*f)),Dc(t,n,r+u,i+d,s,x,m,c,a,l)},Nc=(t,e,n,r,i,s)=>{let o=s*K(n.mouthW,.3,1.8),c=K(n.mouthOpen,0,1.6),a=n.mouthCorner[0]+n.upperLip*.4,l=n.mouthCorner[1],h=[r-o,i-a*8],f=[r+o,i-l*8],u=(a+l)/2,d=m=>v(t,m,4.5,He),p=(m,x)=>{let g=[...m,...x];t.poly(g,Ri,0),t.clip(g,()=>{n.teeth>.3&&t.poly([[r-o*1.3,i-30],[r+o*1.3,i-30],[r+o*1.3,Math.min(...m.map(M=>M[1]))+7],[r-o*1.3,Math.min(...m.map(M=>M[1]))+7]],"#ffffff",0);let b=Math.max(...x.map(M=>M[1]));n.tongue>.05&&t.poly(G(r+2,b-2,o*.55,6+8*n.tongue),Ii,0)}),t.g.save(),t.path(g,!0),t.g.strokeStyle=He,t.g.lineWidth=3.2,t.g.lineJoin="round",t.g.stroke(),t.g.restore()};if(e.cilios&&e.lip&&c<=.15&&(n.mouthShape==="line"||n.mouthShape==="smile")){let m=o*.62,x=n.mouthShape==="smile"?5:1,g=i+u*1.5;t.poly([...F([r-m,g-1],[r-m*.35,g-5+x*.3],[r,g-2+x*.4],5),...F([r,g-2+x*.4],[r+m*.35,g-5+x*.3],[r+m,g-1],5),...F([r+m,g-1],[r,g+10+x],[r-m,g-1],8)],e.lip,0)}switch(n.mouthShape){case"line":c>.12?p(F(h,[r,i-1-u*3],f,8),F(f,[r,i+6+16*c],h,8)):d(F(h,[r,i+u*2],f,6));break;case"smile":c>.15?p(F(h,[r,i+1],f,8),F(f,[r,i+8+6*Math.max(0,u)+18*c],h,10)):d(F(h,[r,i+5+5*Math.max(0,u)],f,8));break;case"D":p(F(h,[r,i-2],f,8),F(f,[r,i+8+20*c+4*Math.max(0,u)],h,10));break;case"frown":c>.15?p(F(h,[r,i-6-4*c],f,8),F(f,[r,i+4+8*c],h,8)):d(F([h[0]*.95+r*.05,h[1]+4],[r,i-4-3*Math.abs(u)],[f[0]*.95+r*.05,f[1]+4],8));break;case"O":{let m=G(r,i+3+4*c,Math.max(5,o*.42),5+13*c,0,36);t.poly(m,Ri,0),n.tongue>.05&&t.clip(m,()=>t.poly(G(r+1,i+3+17*c,o*.4,4+6*n.tongue),Ii,0)),v(t,m,3,He);break}case"rect":{let m=6+18*c,x=i-m/2-u*3,g=[[h[0],x-(a-u)*4],[f[0],x-(l-u)*4],[f[0]-3,x+m],[h[0]+3,x+m]];if(c>.45)t.poly(g,Ri,0),t.clip(g,()=>{t.poly([[r-o*1.2,x-20],[r+o*1.2,x-20],[r+o*1.2,x+7],[r-o*1.2,x+7]],"#ffffff",0),t.poly([[r-o*1.2,x+m-6],[r+o*1.2,x+m-6],[r+o*1.2,x+m+9],[r-o*1.2,x+m+9]],"#ffffff",0)});else{t.poly(g,"#ffffff",0),v(t,[[h[0]+2,x+m/2],[f[0]-2,x+m/2]],2.2,"#8a8a96");for(let b=1;b<4;b++){let M=k(h[0],f[0],b/4);v(t,[[M,x+1],[M,x+m-1]],1.6,"#a9a9b4")}}t.g.save(),t.path(g,!0),t.g.strokeStyle=He,t.g.lineWidth=3.4,t.g.lineJoin="round",t.g.stroke(),t.g.restore();break}case"wavy":{if(c>.25){let x=[],g=[];for(let b=0;b<=8;b++)x.push([k(h[0],f[0],b/8),k(h[1],f[1],b/8)-4+(b%2?-3:3)]);for(let b=8;b>=0;b--)g.push([k(h[0],f[0],b/8)*.92+r*.08,i+6+18*c+(b%2?-3:3)-Math.sin(b/8*Math.PI)*3]);p(x,g)}else{let m=[];for(let x=0;x<=8;x++)m.push([k(h[0],f[0],x/8),k(h[1],f[1],x/8)+(x%2?-3:3)]);v(t,m,4,He)}n.upperLip>.2&&v(t,[[r-o*.5,i-4],[r-o*.3,i-4-8*n.upperLip]],3,He);break}case"smirk":{let m=l>=a?1:-1,x=m>0?f:h;d(F(h,[r+m*o*.25,i+3],f,8)),v(t,[x,[x[0]+m*5,x[1]-5]],3.4,He);break}case"triangle":{let m=14+14*c;p([[r,i-8],[r+o*.9,i+m]],[[r-o*.9,i+m]]);break}case"cat":{let m=o*.5;d([...F([r-o,i-4-u*2],[r-m,i+6],[r,i-1],6),...F([r,i-1],[r+m,i+6],[r+o,i-4-u*2],6).slice(1)]);break}case"bico":{let m=e.lip??X(e.skin,[.82,.62,.6]);t.poly(G(r,i+2,9*K(n.mouthW,.5,1.5),8,0,24),m,0),v(t,G(r,i+2,9*K(n.mouthW,.5,1.5),8,0,24),3,He),t.dot(r,i+2,2.6,Ri);break}case"lingua":{d(F(h,[r,i+3],f,6));let m=r+o*.45;P(t,[[m-9,i+1],[m+9,i+1],...F([m+9,i+10],[m+2,i+22+6*n.tongue],[m-9,i+10],6)],Ii,-2.2,{shadow:!1,rim:2.2}),v(t,[[m,i+4],[m,i+13]],1.8,X(Ii,[.7,.55,.6]));break}case"dentes":{let m=[[r-o*.75,i-5],[r+o*.75,i-5],[r+o*.7,i+4],[r-o*.7,i+4]];t.poly(m,"#ffffff",0),v(t,m.concat([m[0]]),3,He),v(t,F([r-o*.85,i+6],[r,i+10],[r+o*.85,i+6],6),3.6,He);break}}},Dc=(t,e,n,r,i,s,o,c,a,l)=>{let h=e.fx,f=c>0?-1:1;if(h.sweat){let u=Math.round(K(h.sweat,1,3)),d=[[n+f*(i-8),r-28],[n-f*(i-6),r-18],[n+f*(i-2),r+6]];for(let p=0;p<u;p++)Ve(t,Math.min(1,h.sweat),()=>P(t,yr(d[p][0],d[p][1]+(l*30+p*13)%20*.3*(u>1?1:0),1-p*.12),"#bfe6ff",a,{shadow:!1,rim:2.5}))}h.gota&&Ve(t,h.gota,()=>P(t,yr(n+f*(i+4),r-i*.55,1.9),"#bfe6ff",a,{shadow:!1,rim:3})),h.tears&&Ve(t,h.tears,()=>{for(let u of[-1,1])c*u<-.5||P(t,yr(s+u*40,o+16,.55),"#bfe6ff",a,{shadow:!1,rim:2})}),h.stream&&Ve(t,h.stream*.85,()=>{for(let u of[-1,1]){if(c*u<-.5)continue;let d=s+u*27,p=7+2*Math.sin(l*20+u);t.poly([[d-p,o+6],[d+p,o+6],[d+p+4*u,r+i+30],[d-p+4*u,r+i+30]],"#8fd3ff",0),v(t,[[d-p*.3,o+10],[d-p*.3+2*u,r+i+26]],2.5,"#e6f7ff")}}),h.vein&&Ve(t,h.vein,()=>{let u=n-f*i*.5,d=r-i*.62,p=1+.15*Math.sin(l*14);for(let m=0;m<4;m++){let x=oe(45+m*90),g=u+Math.cos(x)*15*p,b=d+Math.sin(x)*15*p,M=10*p,T=[];for(let A=0;A<=10;A++){let C=x+Math.PI+oe(-48+A*9.6);T.push([g+Math.cos(C)*M,b+Math.sin(C)*M])}v(t,T,4.5,"#d62839")}}),h.stars&&Ve(t,h.stars,()=>{for(let u=0;u<4;u++){let d=l*3+u*Math.PI/2;P(t,Sr(n+Math.cos(d)*i*.95,r-i*1.08+Math.sin(d)*16,11,5),"#ffd23f",a,{shadow:!1,rim:2})}}),h.hearts&&Ve(t,h.hearts,()=>{for(let u=0;u<3;u++){let d=(l*.6+u/3)%1;Ve(t,1-d,()=>P(t,ao(n+(u-1)*40+Math.sin(d*9)*8,r-i-10-d*60,12+4*u%8),"#ef476f",a,{shadow:!1,rim:2}))}}),h.zzz&&Ve(t,h.zzz,()=>{for(let u=0;u<3;u++){let d=(l*.5+u/3)%1;Ve(t,Math.sin(d*Math.PI),()=>Li(t,"Z",n-f*(i*.7+d*50),r-i-d*70,22+u*6,"#3a6ea5",-.2))}}),h.bulb&&Ve(t,h.bulb,()=>{let u=n,d=r-i-62,p=t.g;p.save(),p.shadowColor="#fff27a",p.shadowBlur=30,P(t,G(u,d,24,26),"#ffe55c",a,{shadow:!1,rim:3}),p.restore(),P(t,[[u-11,d+20],[u+11,d+20],[u+9,d+36],[u-9,d+36]],"#9aa3b2",a,{shadow:!1,rim:2});for(let m=0;m<7;m++){let x=oe(-180+m*30);v(t,[[u+Math.cos(x)*34,d+Math.sin(x)*34],[u+Math.cos(x)*48,d+Math.sin(x)*48]],4,"#ffd23f")}}),h.question&&Ve(t,h.question,()=>Li(t,"?",n-f*(i+22),r-i*.9+Math.sin(l*4)*4,64,"#3a6ea5",-f*.25)),h.exclaim&&Ve(t,h.exclaim,()=>Li(t,"!",n-f*(i+18),r-i*.95,70,"#e9724c",-f*.15)),h.dots&&Ve(t,h.dots,()=>{for(let u=0;u<3;u++)t.dot(n-f*(i+14+u*20),r-i*.7-u*10,5+(Math.floor(l*3)%3===u?2:0),"#3b3f52")}),h.sparkle&&Ve(t,h.sparkle,()=>{for(let u=0;u<3;u++){let d=(l*.8+u*.37)%1,p=Math.sin(d*Math.PI);p>.05&&t.poly(Sr(n+(u-1)*i*.9,r-i*(.95+.2*(u%2)),10*p,4,.3,0),"#fff6b8",0)}}),h.steam&&Ve(t,h.steam,()=>{for(let u of[-1,1])for(let d=0;d<3;d++){let p=(l*.9+d/3)%1;Ve(t,1-p,()=>t.poly(G(n+u*(i*.75+p*30),r-i*.85-p*60,12+p*14,10+p*10),"#f4f1ea",0))}}),h.music&&Ve(t,h.music,()=>{for(let u=0;u<2;u++){let d=(l*.7+u/2)%1;Ve(t,Math.sin(d*Math.PI),()=>Li(t,"\u266A",s+30+d*40,o+20-d*60-u*10,34,"#3a6ea5",.2))}}),h.impact&&Ve(t,h.impact,()=>{for(let u=0;u<16;u++){let d=u/16*Math.PI*2+.2,p=i*1.25+u%3*8;v(t,[[n+Math.cos(d)*p,r+Math.sin(d)*p],[n+Math.cos(d)*(p+26+u%2*14),r+Math.sin(d)*(p+26+u%2*14)]],4,"#2a2a2a")}})};var ai="#d4a62a",Oc=["blackPower","crespoCurto","afroPuff","cacheado","boxBraids","nago","dreads","rabo","coqueAlto","lisoLongo","chanel","franja","degrade","moicano","raspado","calvicie","animeEspetado","animeChama","animeFranja","animeGoku"],Uc=t=>Oc.includes(t),Di=t=>parseInt(t.slice(1,3),16)+parseInt(t.slice(3,5),16)+parseInt(t.slice(5,7),16)<150?Pe(t,"#8a7a70",.35):X(t,[.8,.8,.82]),oi=(t,e,n,r,i,s,o=0,c=360,a=0)=>{let l=[],h=i*8;for(let f=0;f<=h;f++){let u=oe(o+(c-o)*f/h),d=Math.abs(Math.sin(f/8*Math.PI+a));l.push([t+Math.cos(u)*(n+s*d),e+Math.sin(u)*(r+s*d)])}return l},lo=(t,e,n,r,i,s=2.6)=>{let o=[];for(let c=0;c<=14;c++){let a=c*.55,l=r*(.25+c/18);o.push([e+Math.cos(a)*l,n+Math.sin(a)*l])}v(t,o,s,i)},hn=(t,e,n,r,i,s,o)=>{let c=[];for(let a=0;a<=40;a++){let l=oe(160+220*a/40);c.push([t+s+Math.cos(l)*(n+r),e+Math.sin(l)*(n+r)])}return c.push([t+n*.82+s*.5+o*8,e-i+6],[t+o*14,e-i-4],[t-n*.82+s*.5+o*8,e-i+6]),c},Oi=(t,e,n,r,i,s,o,c=0)=>{let a=e.hairStyle,l=-s*8,h=e.hair,f=X(h,[.82,.82,.9]);if(a==="lisoLongo"||a==="franja"){let u=a==="franja"?r+i*1.5:r+i*2.35,d=i*1.08,p=[...G(n+l,r-6,d,i+8,0,30,180,360),[n+l+d+4+c*10,u-20],...F([n+l+d-6+c*14,u],[n+l+c*14,u+10],[n+l-d+6+c*14,u],8),[n+l-d-4+c*10,u-20]];P(t,p,f,o,{flat:.5});for(let m=-2;m<=2;m++)v(t,[[n+l+m*d*.32,r+i*.6],[n+l+m*d*.36+c*12,u-6]],2.4,X(f,[.82,.82,.88]))}else if(a==="boxBraids"||a==="dreads"){let u=a==="dreads"?12:11,d=r+i*(a==="dreads"?1.9:2.4),p=_t(a.length*31);for(let m=0;m<u;m++){let x=m/(u-1),g=oe(180-x*180),b=n+l+Math.cos(g)*i*.92,M=r+Math.sin(g)*i*.3+10,T=b*1.04-n*.04+(x-.5)*30+c*16,A=d-Math.abs(x-.5)*40+p()*20,C=a==="dreads"?13+p()*5:11;P(t,[[b-C,M],[b+C,M],[T+C*.8,A],...F([T+C*.8,A],[T,A+C],[T-C*.8,A],5),[T-C*.8,A]],f,o,{rim:2.5});let I=Di(f);for(let y=1;y<8;y++){let U=M+(A-M)*y/8,H=b+(T-b)*y/8;v(t,a==="dreads"?[[H-C*.7,U],[H+C*.7,U+3]]:[[H-C*.7,U-4],[H,U+3],[H+C*.7,U-4]],2,I)}a==="boxBraids"&&e.hair2&&m%2===0&&t.poly(G(T,A+C*.2,7,6),e.hair2,0)}}else if(a==="rabo"){let u=s>=0?-1:1,d=n+u*i*.55*(.4+Math.abs(s))+l,p=r-i*.55,m=oe(28+c*22)*u,x=[d+Math.sin(m)*i*1.9+u*20,p+Math.cos(m)*i*1.9];P(t,[[d-18,p],[d+18,p],...F([d+26,p+i*.7],[x[0]+10,x[1]-30],x,8),...F(x,[x[0]-16,x[1]-40],[d-22,p+i*.6],8)],f,o),P(t,G(d,p+6,15,9),e.hair2??"#e9724c",o,{shadow:!1,rim:2})}else if(a==="nago")for(let u of[-1,1]){let d=n+l+u*22,p=r+i*.6;P(t,[[d-9,p],[d+9,p],[d+u*8+6,r+i*1.9],[d+u*8-6,r+i*1.9]],f,o,{rim:2});for(let m=1;m<7;m++){let x=p+(r+i*1.9-p)*m/7,g=d+u*8*m/7;v(t,[[g-6,x-3],[g,x+2],[g+6,x-3]],2,Di(f))}}else if(a==="animeEspetado"||a==="animeChama"||a==="animeGoku"){let u=s>=0?1:-1,d=-u,p=a==="animeGoku"?[[n+l-i*.72,r+12],[n+l+d*i*1.38+c*8,r+i*.42],[n+l+d*i*.78+c*6,r+i*.62],[n+l+c*8,r+i*.84],[n+l+u*i*.72,r+i*.52],[n+l+i*.72,r+12]]:[[n+l-i*.72,r+20],[n+l-i*.88+c*6,r+i*.82],[n+l-i*.42+c*8,r+i*.62],[n+l+c*10,r+i*.92],[n+l+i*.42+c*8,r+i*.62],[n+l+i*.88+c*6,r+i*.82],[n+l+i*.72,r+20]];P(t,p,f,o,{rim:2.5})}else if(a==="animeFranja"){let u=r+i*1.15;P(t,[...G(n+l,r-8,i+8,i+8,0,24,175,365),[n+l+i+6+c*6,u],[n+l+i*.38+c*8,u-14],[n+l+c*8,u+8],[n+l-i*.38+c*8,u-14],[n+l-i-6+c*6,u]],f,o,{rim:3})}},uo=(t,e,n,r,i,s,o)=>{let c=e.hairStyle,a=-s*10,l=e.hair,h=Di(l);if(c==="blackPower"){let f=n+a,u=r-i*.32,d=i*1.5;P(t,oi(f,u,d,d*.92,18,9),l,o,{flat:.55,rim:4});let p=_t(11);for(let m=0;m<16;m++){let x=p()*Math.PI*2,g=d*(.35+p()*.55),b=f+Math.cos(x)*g,M=u+Math.sin(x)*g*.9;M>r+i*.2&&Math.abs(b-n)<i*.9||lo(t,b,M,8+p()*5,h)}}else if(c==="afroPuff")for(let f of[-1,1]){let u=n+a+f*i*.78,d=r-i*.72;P(t,oi(u,d,i*.52,i*.5,10,6,0,360,f),l,o,{flat:.55,rim:3.5});for(let p=0;p<4;p++)lo(t,u+Math.cos(p*1.7+f)*i*.25,d+Math.sin(p*1.7+f)*i*.25,7,h)}else if(c==="cacheado"){let f=n+a,u=r+i*.05;P(t,oi(f,u,i*1.32,i*1.18,12,10),l,o,{flat:.55,rim:4});for(let d=0;d<10;d++){let p=oe(30+d*13),m=d%2?-1:1,x=f+m*Math.cos(p)*i*1.1,g=u+Math.sin(p)*i*.95-10;v(t,F([x,g-10],[x+7*m,g],[x,g+10],6),2.6,h)}}else if(c==="coqueAlto"){let f=n+a*.5,u=r-i-22;P(t,G(f,u,36,30),l,o,{rim:3.5}),v(t,F([f-24,u-6],[f,u-18],[f+24,u-6],6),2.6,h),P(t,[[f-22,u+22],[f+22,u+22],[f+20,u+30],[f-20,u+30]],e.hair2??"#e9724c",o,{shadow:!1,rim:2})}else if(c==="dreads"||c==="boxBraids")P(t,G(n+a,r-8,i*1.08,i*1.02),X(l,[.9,.9,.95]),o,{flat:.5});else if(c==="chanel"||c==="lisoLongo"||c==="franja"){let f=c==="chanel"?r+i*.85:r+i*.95,u=[...G(n+a,r-4,i*1.12,i+10,0,32,180,360),[n+a+i*1.12,f],[n+a-i*1.12,f]];P(t,u,X(l,[.88,.88,.94]),o,{flat:.5})}},ho=(t,e,n,r,i,s,o)=>{let c=e.hairStyle;if(!Uc(c))return!1;let a=-s*8,l=e.hair,h=Di(l),f=(u,d=l)=>P(t,u,d,o,{flat:.5,rim:4});switch(c){case"blackPower":case"afroPuff":case"coqueAlto":case"rabo":{let u=hn(n,r,i,c==="blackPower"?6:3,c==="blackPower"?26:30,a,s);if(f(u),c==="blackPower")for(let d=0;d<9;d++)t.poly(G(n+a*.5+s*8-i*.8+d*i*.2,r-22-d%2*5,11,9),l,0);if(c==="rabo"||c==="coqueAlto")for(let d of[-.4,0,.4])v(t,F([n+a+d*i*1.5,r-26],[n+a+d*i*.9,r-i*.85],[n+a+d*i*.2-s*20,r-i-4],6),2.2,h);c==="afroPuff"&&v(t,[[n+a,r-i-6],[n+a+s*14,r-34]],2.4,h);break}case"crespoCurto":{f(oi(n+a,r-8,i+10,i+6,16,4,175,365).concat([[n+i*.86+a*.5+s*8,r-24],[n-i*.86+a*.5+s*8,r-24]]));let u=_t(5);for(let d=0;d<26;d++){let p=oe(195+u()*150),m=i*(.5+u()*.45);t.dot(n+a+Math.cos(p)*m,r-8+Math.sin(p)*m,2.2,h)}break}case"cacheado":{let u=oi(n+a,r-6,i+12,i+8,12,6,170,370);for(let d=0;d<=8;d++)u.push([n+i*.95-i*1.9*d/8+s*10,r-26-(d%2?14:0)]);f(u);for(let d=0;d<6;d++){let p=oe(200+d*28);v(t,F([n+a+Math.cos(p)*i*.75-6,r-6+Math.sin(p)*i*.75],[n+a+Math.cos(p)*i*.75+4,r+Math.sin(p)*i*.75],[n+a+Math.cos(p)*i*.75-4,r+8+Math.sin(p)*i*.75],5),2.6,h)}break}case"boxBraids":case"dreads":{f(hn(n,r,i,4,30,a,s));for(let u=0;u<7;u++){let d=u/6-.5;v(t,F([n+a+d*i*1.6,r-28],[n+a+d*i*1.1,r-i*.8],[n+a+d*i*.3,r-i-2],6),2.2,h)}if(c==="dreads")for(let u of[-1,1]){let d=n+a+u*i*.7;P(t,[[d-10,r-40],[d+10,r-40],[d+8+u*6,r+18],[d-8+u*6,r+18]],l,o,{rim:2.5})}break}case"nago":{f(hn(n,r,i,2,32,a,s),X(l,[.95,.95,1]));let u=6;for(let d=0;d<=u;d++){let p=d/u-.5,m=n+a*.5+s*8+p*i*1.5,x=F([m,r-30],[n+a+p*i*1.25,r-i*.75],[n+a+p*i*.9-s*26,r-i-2],8);if(d<u){let g=(d+.5)/u-.5;v(t,F([n+a*.5+s*8+g*i*1.5,r-30],[n+a+g*i*1.25,r-i*.75],[n+a+g*i*.9-s*26,r-i-2],8),2.4,Pe(e.skin,l,.45))}for(let g=0;g<x.length-1;g+=2){let[b,M]=x[g];v(t,[[b-4,M-3],[b,M+2],[b+4,M-3]],1.8,h)}}break}case"lisoLongo":case"franja":case"chanel":{let u=hn(n,r,i,8,c==="lisoLongo"?34:18,a,s);if(f(u),c==="lisoLongo")v(t,[[n+a+s*14,r-i-6],[n+a*.5+s*18,r-30]],2.6,h);else{let d=r-18;f([[n-i*.92+a*.5,r-i*.6],[n+i*.92+a*.5,r-i*.6],[n+i*.9+a*.5,d],[n-i*.9+a*.5,d]]);for(let p=1;p<6;p++)v(t,[[n-i*.9+a*.5+p*i*1.8/6,d-30],[n-i*.9+a*.5+p*i*1.8/6,d-2]],2,h)}for(let d of[-1,1]){if(s*d<-.55)continue;let p=n+a+d*i*.98,m=c==="chanel"?r+i*.82:r+i*1.05;P(t,[[p-d*30,r-i*.55],[p+d*10,r-i*.3],[p+d*6,m],[p-d*16,m-6],[p-d*24,r+6]],l,o,{rim:3})}break}case"degrade":{for(let[p,m]of[[1,.25],[.97,.6]])t.g.save(),t.g.globalAlpha=m,P(t,hn(n,r,i*p,2,6-(1-p)*200,a,s),l,o,{shadow:!1,rim:0}),t.g.restore();let u=[];for(let p=0;p<=30;p++){let m=oe(195+150*p/30);u.push([n+a+Math.cos(m)*(i+12),r-10+Math.sin(m)*(i+10)])}u.push([n+i*.78+a*.5+s*8,r-30],[n-i*.78+a*.5+s*8,r-30]),f(u);let d=_t(9);for(let p=0;p<16;p++)t.dot(n+a+(d()-.5)*i*1.5,r-i*.55-d()*i*.4,2,h);v(t,[[n+a-i*.45,r-i*.62],[n+a-i*.2,r-i*.84]],2.4,Pe(e.skin,l,.3));break}case"moicano":{t.g.save(),t.g.globalAlpha=.3,P(t,hn(n,r,i,2,22,a,s),l,o,{shadow:!1,rim:0}),t.g.restore();let u=[[n+a-20,r-i*.6]];for(let d=0;d<=6;d++){let p=oe(200+d*23),m=d%2===0?34:8;u.push([n+a+Math.cos(p)*(i+m)*.5,r-10+Math.sin(p)*(i+m)])}u.push([n+a+20,r-i*.6]),f(u);break}case"raspado":{t.g.save(),t.g.globalAlpha=.55,P(t,hn(n,r,i,2,24,a,s),l,o,{shadow:!1,rim:0}),t.g.restore();let u=_t(13);for(let d=0;d<30;d++){let p=oe(190+u()*160),m=i*(.3+u()*.62);t.dot(n+a+Math.cos(p)*m,r-6+Math.sin(p)*m,1.5,h)}break}case"calvicie":{for(let u of[-1,1]){let d=[];for(let p=0;p<=14;p++){let m=oe(u<0?140+p*5:40-p*5);d.push([n+a+Math.cos(m)*(i+8),r+Math.sin(m)*(i+8)])}d.push([n+a+u*i*.8,r-24],[n+a+u*i*.72,r+10]),P(t,d,l,o,{rim:3})}break}case"animeEspetado":case"animeChama":{let u=c==="animeChama"?1.24:1,d=s>=0?1:-1,p=[[n+a-i*.96,r+18],...F([n+a-i*1.05,r-6],[n+a-i*1.28,r-i*.38*u],[n+a-i*1.22,r-i*.52*u],6),...F([n+a-i*1.05,r-i*.52*u],[n+a-i*.88,r-i*.62],[n+a-i*.78,r-i*.68],5),...F([n+a-i*.84,r-i*.92*u],[n+a-i*.82,r-i*1.18*u],[n+a-i*.74,r-i*1.28*u],6),...F([n+a-i*.52,r-i*1.06*u],[n+a-i*.38,r-i*.96],[n+a-i*.28,r-i*.96],5),...F([n+a-i*.22,r-i*1.22*u],[n+a-i*.06,r-i*1.44*u],[n+a+d*10,r-i*1.5*u],6),...F([n+a+i*.2,r-i*1.2*u],[n+a+i*.28,r-i*1.02],[n+a+i*.34,r-i*.94],5),...F([n+a+i*.54,r-i*1.12*u],[n+a+i*.72,r-i*1.24*u],[n+a+i*.82,r-i*1.22*u],6),...F([n+a+i*.82,r-i*.88*u],[n+a+i*.8,r-i*.68],[n+a+i*.82,r-i*.62],5),...F([n+a+i*1.04,r-i*.52*u],[n+a+i*1.24,r-i*.44*u],[n+a+i*1.2,r-i*.32*u],6),...F([n+a+i*1.06,r-4],[n+a+i*1.02,r+10],[n+a+i*.96,r+18],5),[n+a+i*.78+s*8,r-22],...F([n+a+i*.64+s*10,r-14],[n+a+i*.5+s*12,r-2],[n+a+i*.42+s*12,r-28],5),...F([n+a+i*.26+s*14,r-12],[n+a+i*.14+s*16,r+4],[n+a+i*.04+s*14,r-30],5),...F([n+a-i*.18+s*12,r-14],[n+a-i*.34+s*10,r-2],[n+a-i*.48+s*8,r-28],5),[n+a-i*.76+s*6,r-20]];f(p);for(let m of[-.52,-.06,.42])v(t,F([n+a+m*i*1.05,r-i*1.05*u],[n+a+m*i*.72,r-i*.55],[n+a+m*i*.52+s*10,r-14],6),2.4,h);break}case"animeGoku":{let u=s>=0?1:-1,d=-u,p=b=>n+a+b*i,m=b=>r+b*i,x=[[p(d*.92),m(.24)],...F([p(d*1.18),m(.1)],[p(d*1.62),m(-.04)],[p(d*1.76),m(-.18)],6),...F([p(d*1.48),m(-.26)],[p(d*1.24),m(-.32)],[p(d*1.06),m(-.36)],5),...F([p(d*1.46),m(-.46)],[p(d*1.88),m(-.62)],[p(d*2.12),m(-.78)],7),...F([p(d*1.68),m(-.84)],[p(d*1.32),m(-.82)],[p(d*1.02),m(-.78)],6),...F([p(d*1.32),m(-1.08)],[p(d*1.56),m(-1.38)],[p(d*1.68),m(-1.58)],7),...F([p(d*1.18),m(-1.4)],[p(d*.84),m(-1.22)],[p(d*.56),m(-1.08)],6),...F([p(d*.44),m(-1.42)],[p(d*.28),m(-1.74)],[p(d*.14),m(-1.92)],7),...F([p(u*.08),m(-1.58)],[p(u*.2),m(-1.32)],[p(u*.28),m(-1.12)],6),...F([p(u*.54),m(-1.38)],[p(u*.78),m(-1.58)],[p(u*.94),m(-1.66)],6),...F([p(u*.96),m(-1.28)],[p(u*.9),m(-1.02)],[p(u*.86),m(-.84)],5),...F([p(u*1.2),m(-.96)],[p(u*1.48),m(-.94)],[p(u*1.62),m(-.88)],6),...F([p(u*1.3),m(-.66)],[p(u*1.08),m(-.52)],[p(u*.96),m(-.42)],5),...F([p(u*1.22),m(-.4)],[p(u*1.36),m(-.3)],[p(u*1.38),m(-.18)],5),...F([p(u*1.12),m(-.08)],[p(u*1),m(.08)],[p(u*.9),m(.24)],5),[p(u*.78)+s*6,m(-.24)],...F([p(u*.62)+s*8,m(-.16)],[p(u*.54)+s*10,m(.02)],[p(u*.44)+s*10,m(-.38)],5),...F([p(u*.22)+s*12,m(-.32)],[p(u*.14)+s*14,m(-.06)],[p(u*.04)+s*12,m(-.46)],5),...F([p(d*.28)+s*8,m(-.42)],[p(d*.46)+s*6,m(-.1)],[p(d*.64)+s*4,m(-.38)],5),[p(d*.78)+s*4,m(-.22)]];f(x);let g=X(l,[.76,.8,.92]);v(t,F([p(d*1.92),m(-.74)],[p(d*1.25),m(-.56)],[p(d*.62),m(-.42)],6),2.8,g),v(t,F([p(d*1.5),m(-1.42)],[p(d*.92),m(-.98)],[p(d*.4),m(-.56)],6),2.8,g),v(t,F([p(d*.14),m(-1.74)],[p(d*.04),m(-1.12)],[p(u*.06),m(-.52)],6),2.8,g),v(t,F([p(u*.84),m(-1.48)],[p(u*.62),m(-.98)],[p(u*.44),m(-.5)],6),2.6,g),v(t,F([p(u*1.44),m(-.84)],[p(u*1.05),m(-.62)],[p(u*.68),m(-.4)],6),2.6,g);break}case"animeFranja":{let u=s>=0?1:-1,d=hn(n,r,i,8,22,a,s);f(d);for(let m of[-1,1]){if(s*m<-.55)continue;let x=n+a+m*i*.96;P(t,[[x-m*24,r-i*.52],[x+m*8,r-i*.25],[x+m*4,r+i*.85],[x-m*14,r+i*.62]],l,o,{rim:3})}let p=[[n+a-i*.88,r-i*.58],[n+a+i*.88,r-i*.58],...F([n+a+u*i*.74,r-10],[n+a+u*i*.64,r+18],[n+a+u*i*.46,r-14],5),...F([n+a+u*i*.28,r+2],[n+a+u*i*.16,r+28],[n+a-u*i*.08,r-18],5),...F([n+a-u*i*.34,r-4],[n+a-u*i*.52,r+16],[n+a-u*i*.74,r-20],5)];f(p),v(t,F([n+a,r-i*.82],[n+a+u*i*.16,r-16],[n+a+u*i*.16,r+20],6),2.2,h);break}}if(e.mechas&&c!=="raspado"&&c!=="calvicie"){t.g.save(),t.g.globalAlpha=.85;for(let u of[-.45,.1,.5])v(t,F([n+a+u*i*1.4,r-30],[n+a+u*i,r-i*.75],[n+a+u*i*.4,r-i-2],6),6,e.mechas);t.g.restore()}return!0},fo=(t,e,n,r)=>{t.g.save(),t.g.globalAlpha=.45,v(t,F([e-r*.45,n-r*.7],[e-r*.1,n-r*.9],[e+r*.25,n-r*.86],6),7,"#ffffff"),t.g.restore()},po=(t,e,n,r,i,s,o,c,a)=>{if(!e||e==="bigode"||e==="bigodao")return;let l=G(r,i,s,s,0,48),h=Math.abs(c),f=()=>{let u=[];for(let d=0;d<=30;d++){let p=oe(8+164*d/30);u.push([r+Math.cos(p)*(s+4)+c*10*Math.sin(p),i+Math.sin(p)*(s+4)+(e==="cheia"?10*Math.sin(p):0)])}return u.push([o-50*(1-.4*h),i+8],...F([o-30,i+30],[o,i+26],[o+30,i+30],6),[o+50*(1-.4*h),i+8]),u};if(e==="porFazer"){t.g.save(),t.g.globalAlpha=.28,t.clip(l,()=>t.poly(f(),n,0)),t.g.restore();return}if(e==="rala"){let u=_t(21);t.clip(l,()=>{for(let d=0;d<90;d++){let p=oe(15+u()*150),m=s*(.55+u()*.42),x=r+Math.cos(p)*m,g=i+Math.sin(p)*m;g<i+12||Math.abs(x-o)<26&&g<i+52||t.dot(x,g,1.8,n)}});return}if(e==="cheia"){P(t,f(),n,a,{flat:.5,rim:3.5});return}e==="cavanhaque"&&P(t,[[o-18,i+50],[o+18,i+50],...F([o+20,i+62],[o,i+s+8],[o-20,i+62],8)],n,a,{rim:2.5})},mo=(t,e,n,r,i,s,o)=>{if(!e||e==="rala"||e==="porFazer")return;let c=1-.35*Math.abs(s),a=r+s*6;if(e==="bigodao")for(let l of[-1,1])P(t,[[a,i+26],...F([a+l*14*c,i+22],[a+l*30*c,i+28],[a+l*36*c,i+46],6),[a+l*22*c,i+38],[a,i+36]],n,o,{rim:2.5});else Ci(t,F([a-22*c,i+33],[a,i+27],[a+22*c,i+33],8),e==="cheia"||e==="cavanhaque"?9:6,n,.5)},go=(t,e,n,r,i,s,o,c,a)=>{let l=X(n,[.72,.58,.55]);if(e.vitiligo){let h=Pe(n,"#fbeee6",.75);t.clip(G(r,i,s,s,0,48),()=>{t.poly(Ni(r-s*.55,i-s*.35,26,20,1),h,0),t.poly(Ni(o+30,i+30,18,14,2),h,0),t.poly(Ni(r+s*.2,i-s*.75,20,13,3),h,0)})}if(e.sardas){let h=_t(4);for(let f of[-1,1])for(let u=0;u<7;u++)t.dot(o+f*(22+h()*22),i+10+h()*16,1.8,X(n,[.68,.5,.42]))}if(e.rugas){for(let h=0;h<2;h++)v(t,F([o-24,i-46-h*9],[o,i-50-h*9],[o+24,i-46-h*9],6),2.2,l);for(let h of[-1,1]){let f=o+h*46;v(t,[[f,i-10],[f+h*8,i-13]],2,l),v(t,[[f,i-3],[f+h*9,i-2]],2,l),v(t,F([o+h*16,i+22],[o+h*24,i+34],[o+h*26,i+46],5),2.2,l)}}if(e.pinta&&t.dot(o+30,i+30,3,X(n,[.45,.35,.3])),e.curativo){let h=o-38,f=i+22;P(t,[[h-16,f-10],[h+16,f-2],[h+12,f+10],[h-20,f+2]],"#f2c9a0",a,{shadow:!1,rim:2}),v(t,[[h-4,f-4],[h+2,f+4]],1.5,"#d9a57a")}if(e.cicatriz){let h=c>=0?1:-1,f=o+h*24,u=i-26,d=X(n,[.58,.34,.32]);v(t,F([f-h*4,u],[f+h*3,u+24],[f+h*8,u+50],6),4,d);for(let p of[12,26,40])v(t,[[f+h*(p*.14)-6,u+p-2],[f+h*(p*.14)+6,u+p+2]],2,d)}},Ni=(t,e,n,r,i)=>{let s=_t(i*17),o=[];for(let c=0;c<18;c++){let a=c/18*Math.PI*2,l=.75+s()*.4;o.push([t+Math.cos(a)*n*l,e+Math.sin(a)*r*l])}return o},Tr=(t,e,n,r,i,s,o,c,a)=>{if(!e)return;let l=-c*6,h=c>=0?1:-1,f=(u,d)=>{let p=[];for(let m=0;m<=36;m++){let x=oe(180+180*m/36);p.push([i+l+Math.cos(x)*(o+u),s-d+Math.sin(x)*(o+u)*.95])}return p};switch(e){case"bone":case"boneTras":{let u=e==="bone"?1:-1;P(t,[...f(6,22)],n,a),v(t,[[i+l,s-o-18],[i+l+c*30,s-30]],2.5,X(n,[.75,.75,.82])),t.dot(i+l+c*10,s-o-20,5,X(n,[.8,.8,.86]));let d=Math.abs(c)>.3?h*u:0,p=d===0&&u>0?G(i+l,s-24,o*1,14,0,30,0,180):d===0?[]:[[i+l+d*o*.5,s-30],[i+l+d*(o+60),s-22],[i+l+d*(o+56),s-12],[i+l+d*o*.5,s-16]];p.length&&P(t,p,X(n,[.88,.88,.94]),a,{rim:3});break}case"touca":{P(t,f(10,14),n,a),P(t,[[i+l-o-10,s-38],[i+l+o+10,s-38],[i+l+o+8,s-12],[i+l-o-8,s-12]],X(n,[.85,.85,.92]),a,{rim:3});for(let u=-4;u<=4;u++)v(t,[[i+l+u*o*.22,s-36],[i+l+u*o*.22,s-14]],2,X(n,[.7,.7,.8]));P(t,G(i+l,s-o*1.95+22,18,16),r,a,{rim:3});break}case"turbante":{let u=f(16,20);P(t,u,n,a);for(let d=0;d<4;d++)v(t,F([i+l-o*.95,s-30-d*22],[i+l-o*.1,s-o*.9-d*6+30],[i+l+o*.95,s-44-d*26],8),4,X(n,[.72,.72,.8]));P(t,Ni(i+l+o*.35,s-o-34,32,22,5),r,a,{rim:3});break}case"lenco":{P(t,f(8,16),n,a);for(let d of[-1,1])t.dot(i+l+d*o*.5,s-o*.7,6,r);t.dot(i+l,s-o*.95,6,r);let u=i+l-h*o*.9;P(t,[[u,s-10],[u-h*30,s+18],[u-h*6,s+30]],n,a,{rim:2.5});break}case"rolos":{P(t,f(4,18),Pe(r,"#ffffff",.2),a,{rim:2.5});for(let u=0;u<5;u++){let d=oe(205+u*32),p=i+l+Math.cos(d)*(o+4),m=s-14+Math.sin(d)*(o+4);P(t,G(p,m,20,14,d*180/Math.PI+90),n,a,{rim:2.5});for(let x of[-6,0,6])t.dot(p+Math.cos(d)*x*.2+Math.sin(d)*x,m-Math.cos(d)*x,2,X(n,[.7,.7,.78]))}break}case"chapeuPalha":case"chapeuCouro":{let u=G(i+l,s-34,o*1.75,22,0,40);P(t,u,n,a,{rim:3.5});let d=[[i+l-o*.72,s-36],...F([i+l-o*.8,s-o-30],[i+l,s-o-50],[i+l+o*.8,s-o-30],10),[i+l+o*.72,s-36]];if(P(t,d,n,a),e==="chapeuPalha"){for(let p=-3;p<=3;p++)v(t,[[i+l+p*o*.22,s-40],[i+l+p*o*.18,s-o-34]],2,X(n,[.78,.74,.62]));P(t,[[i+l-o*.74,s-58],[i+l+o*.74,s-58],[i+l+o*.73,s-44],[i+l-o*.73,s-44]],r,a,{shadow:!1,rim:2})}else t.poly(kc(i+l,s-o-8,14,5,.42),r,0),v(t,F([i+l-o*1.5,s-34],[i+l,s-16],[i+l+o*1.5,s-34],10),3,r);break}case"capacete":{P(t,f(16,6),n,a),P(t,[[i+l-o-14,s-4],[i+l+o+14,s-4],[i+l+o+10,s+10],[i+l-o-10,s+10]],X(n,[.8,.8,.88]),a,{rim:2.5}),v(t,[[i+l-o*.5,s-o-8],[i+l+o*.6,s-o*.6-10]],8,r);break}case"bandana":{let u=s-44,d=s-23,p=G(i,s,o+3.5,o+3.5,0,56),m=[...F([i-o-10,u+2],[i+c*14,u-8],[i+o+10,u+2],12),...F([i+o+10,d+2],[i+c*14,d-8],[i-o-10,d+2],12)];t.clip(p,()=>{P(t,m,n,a,{rim:2.5,shadow:!1}),v(t,F([i-o-6,d-1],[i+c*14,d-10],[i+o+6,d-1],10),2.2,X(n,[.68,.68,.74]));let x=i+c*o*.5,g=32*(1-.35*Math.abs(c)),b=u-2-4*(1-Math.abs(c)),M=d-4-4*(1-Math.abs(c));P(t,[[x-g,b],[x+g,b],[x+g-2,M],[x-g+2,M]],r,a,{rim:1.8,shadow:!1}),t.dot(x-g+6,(b+M)/2,2.2,X(r,[.55,.55,.6])),t.dot(x+g-6,(b+M)/2,2.2,X(r,[.55,.55,.6]))});break}}},kc=(t,e,n,r=5,i=.45)=>{let s=[];for(let o=0;o<r*2;o++){let c=oe(-90+o*180/r),a=o%2?n*i:n;s.push([t+Math.cos(c)*a,e+Math.sin(c)*a])}return s},Er=(t,e,n,r,i,s)=>{if(!e)return;let o=Math.abs(s);if(e==="scouter"){let a=s>=0?-1:1,l=r-s*74*.5,h=74,f=l+a*h*.94*(1-.5*Math.max(0,s*a))-s*h*.4*(a*s<0?1:.2),u=i+6,d=r+a*26*(1-.35*o),p=i-4;P(t,G(f,u,15,20,0,18),"#e2e8f0",oe(-125),{rim:2.5}),t.dot(f,u,6,"#64748b"),v(t,F([f,u-8],[(f+d)/2,p-6],[d+a*20,p-4],6),5,"#cbd5e1");let m=[[d-20,p-14],[d+22,p-14],[d+18,p+13],[d-18,p+13]];t.g.save(),t.g.globalAlpha=.36,t.poly(m,n,0),t.g.globalAlpha=.9,v(t,[...m,m[0]],2.6,n),v(t,[[d-7,p],[d+7,p]],1.5,"#ffffff"),v(t,[[d,p-6],[d,p+6]],1.5,"#ffffff"),t.g.restore();return}let c=[];for(let a of[-1,1]){if(s*a<-.3&&o>.7)continue;let l=r+a*27*(1-.35*o),h=s*a<-.3?1-.45*o:1,f=i-4,u=e==="redondo"?G(l,f,20*h,19,0,28):e==="gatinho"?[[l-a*20*h,f-8],[l+a*26*h,f-20],[l+a*20*h,f+8],...F([l+a*14*h,f+16],[l,f+18],[l-a*18*h,f+10],5)]:[[l-22*h,f-16],[l+22*h,f-16],[l+20*h,f+15],[l-20*h,f+15]];c.push(u)}for(let a of c)e==="escuro"?(t.poly(a,"#1d2230",0),t.g.save(),t.g.globalAlpha=.5,v(t,[a[2],a[Math.floor(a.length/2)]],3,"#8fa3c8"),t.g.restore()):(t.g.save(),t.g.globalAlpha=.18,t.poly(a,"#dff3ff",0),t.g.restore()),v(t,[...a,a[0]],e==="gatinho"?5:4,n);c.length===2&&v(t,[[r-27*(1-.35*o)+20,i-6],[r+27*(1-.35*o)-20,i-6]],4,n)},Ui=(t,e,n,r,i)=>{e&&(e==="argola"?v(t,G(n,r+30,11,13,0,24),3.5,ai):P(t,G(n,r+22,5,5),"#f4f1ea",i,{shadow:!1,rim:1.5}))},Pr=(t,e,n,r,i,s,o)=>{v(t,G(n-s*6,r-4,i+12,i+10,0,30,185,355),10,e);for(let c of[-1,1]){if(s*c>.55)continue;let a=n+c*i*.96*(1-.5*Math.max(0,s*c))-s*i*.4*(c*s<0?1:.2);P(t,G(a,r+8,20,26),e,o,{rim:3})}};var Cr=["xicara","copo","garrafa","sacola","chaves","guardaChuva","vassoura"],ci=(t,e,n,r,i,s,o,c=0,a,l=1.45)=>{let h=t.g,f=ce(n,22,r),[u,d]=t.P(f[0],f[1]);h.save(),h.translate(u,d),Cr.includes(e)||h.rotate(-r),h.scale(l,l);let p=t.rot;t.rot=null;let m=(g,b,M=2.5)=>P(t,g,b,s-(Cr.includes(e)?0:-r),{rim:M,shadow:!0}),x=(g,b,M,T,A)=>[...G(M-A,b+A,A,A,0,6,270,360),...G(M-A,T-A,A,A,0,6,0,90),...G(g+A,T-A,A,A,0,6,90,180),...G(g+A,b+A,A,A,0,6,180,270)];switch(e){case"celular":{let g=o??"#22252e";m(x(-19,-36,19,36,7),g,2),h.save(),h.shadowColor="#9fd8ff",h.shadowBlur=10,t.poly(x(-15,-30,15,28,4),"#bfe7ff",0),h.restore();for(let b=0;b<3;b++)t.poly(x(-11,-24+b*14,11,-16+b*14,2),b===1?"#ffffff":"#8fc4ea",0);break}case"xicara":{let g=o??"#f4f1ea";v(t,G(i*22,-6,10,11,0,20),5,X(g,[.85,.85,.9])),m([[-20,-26],[20,-26],[16,8],...F([12,14],[0,16],[-12,14],4),[-16,8]],g),t.poly(G(0,-26,20,5),"#5a3420",0);for(let b=0;b<2;b++){let M=(c*.7+b/2)%1;h.save(),h.globalAlpha=.5*(1-M),v(t,F([-4+b*8,-32-M*30],[2+b*8,-42-M*30],[-4+b*8,-52-M*30],5),3,"#ffffff"),h.restore()}break}case"copo":{let g=o??"#f2c14e";h.save(),h.globalAlpha=.85,m([[-17,-34],[17,-34],[13,20],[-13,20]],"#e6f2f7",2),h.restore(),t.poly([[-15,-18],[15,-18],[13,18],[-13,18]],g,0);break}case"garrafa":{m([[-6,-64],[6,-64],[6,-46],[15,-30],[15,30],[-15,30],[-15,-30],[-6,-46]],o??"#2e8b57"),t.poly([[-15,-12],[15,-12],[15,10],[-15,10]],"#f8f4ea",0),t.poly([[-7,-70],[7,-70],[7,-62],[-7,-62]],"#c5283d",0);break}case"livro":{let g=o??"#c5283d";m([[-30,-40],[30,-40],[30,40],[-30,40]],g),t.poly([[-26,-36],[-22,-36],[-22,36],[-26,36]],X(g,[.7,.7,.75]),0),v(t,[[-10,-20],[20,-20]],3,"#f8f4ea");break}case"sacola":{let g=o??"#f8f4ea";v(t,F([-16,6],[0,-16],[16,6],6),4,X(g,[.7,.7,.75])),m([[-30,6],[30,6],[34,84],[-34,84]],g);for(let b=0;b<4;b++)t.poly([[-31+b*0,18+b*18],[31,18+b*18],[32,26+b*18],[-32,26+b*18]],"#3a6ea5",0);t.poly(G(-10,4,12,10),"#2e8b57",0),t.poly(G(12,2,10,12),"#e9724c",0);break}case"chaves":{v(t,G(0,8,10,10,0,18),3,"#9aa3b2");for(let[g,b]of[[-6,-.3],[4,.1],[10,.4]]){let M=[g,16],T=[g+Math.sin(b+Math.sin(c*6)*.15)*30,16+Math.cos(b)*30];v(t,[M,T],6,"#d4a62a"),t.dot(M[0],M[1]+2,6,"#d4a62a")}break}case"caneta":{m([[-4,-46],[4,-46],[4,30],[0,42],[-4,30]],o??"#3a6ea5",1.5),t.poly([[-4,-46],[4,-46],[4,-36],[-4,-36]],"#f8f4ea",0);break}case"microfone":{m([[-7,-10],[7,-10],[5,50],[-5,50]],o??"#2a2a2a",2),m(G(0,-24,16,18),"#9aa3b2",2);for(let b=-1;b<=1;b++)v(t,[[-12,-24+b*8],[12,-24+b*8]],1.5,"#5a6170");break}case"folha":{m([[-34,-10],[34,-16],[38,70],[-30,76]],o??"#fbf8f0",2);for(let g=0;g<4;g++)v(t,[[-22,6+g*14],[26,2+g*14]],2,"#9aa3b2");break}case"pao":{m(G(0,0,34,18,0,24),o??"#d9a05b");for(let g=-1;g<=1;g++)v(t,[[g*14-5,-10],[g*14+5,10]],3,"#a8703a");break}case"moeda":{m(G(0,0,14,14),o??"#f2c14e",2),t.poly(G(0,0,8,8),"#e0a92a",0);break}case"controle":{m(x(-34,-14,34,14,12),o??"#22252e",2),t.dot(-18,0,5,"#e9724c"),t.dot(18,-4,4,"#3a6ea5"),t.dot(24,4,4,"#2e8b57");break}case"lupa":{v(t,[[0,0],[0,-40]],9,"#5c4033"),v(t,G(0,-66,26,26,0,30),7,"#9aa3b2"),h.save(),h.globalAlpha=.25,t.poly(G(0,-66,23,23),"#dff3ff",0),h.restore();break}case"guardaChuva":{let g=o??"#c5283d";v(t,[[0,10],[0,-220]],5,"#3b3f52"),h.translate(0,-70),m([[-92,-140],...F([-60,-196],[0,-214],[60,-196],10),[92,-140],...F([62,-150],[46,-136],[31,-150],3),...F([16,-140],[0,-152],[-16,-140],3),...F([-31,-150],[-46,-136],[-62,-150],3)],g),h.translate(0,70),v(t,F([0,10],[6,22],[14,16],4),5,"#3b3f52");break}case"vassoura":{v(t,[[0,-130],[0,120]],8,"#a8703a"),m([[-14,110],[14,110],[32,170],[-32,170]],o??"#e9c46a");for(let g=-2;g<=2;g++)v(t,[[g*6,120],[g*12,166]],2,"#b8933a");break}case"katana":{let g=o??"#38bdf8";h.save(),h.rotate(i*.68),m([[-6,-38],[6,-38],[6,22],[-6,22]],"#1e293b",2);for(let b=-30;b<=14;b+=11)v(t,[[-5,b],[5,b+4]],2.2,"#facc15");if(h.save(),h.shadowColor=g,h.shadowBlur=16,m([[-5,24],[5,24],[4,225],[0,252],[-4,222]],"#e2e8f0",2.4),v(t,[[-1,28],[0,246]],2.6,g),h.restore(),m([[-18,18],[18,18],[18,26],[-18,26]],"#d4a62a",2),a)for(let b of[-18,-6,6])P(t,G(i*4,b,9,5.5,0,10),a,s,{rim:1.4,shadow:!1});h.restore();break}case"laminaPlasma":{let g=o??"#22d3ee";if(h.save(),h.rotate(i*.68),m(x(-7,-40,7,24,4),"#1e293b",2),v(t,[[i*11,-24],[i*14,18]],3.5,g),m([[-16,18],[16,18],[12,30],[-12,30]],"#334155",2),t.dot(0,24,4.5,g),h.save(),h.shadowColor=g,h.shadowBlur=22,t.poly([[-7,30],[7,30],[5,232],[0,264],[-5,232]],g,0),t.poly([[-3.5,32],[3.5,32],[2.2,230],[0,256],[-2.2,230]],"#ffffff",0),h.restore(),a)for(let b of[-18,-6,6])P(t,G(i*4,b,9,5.5,0,10),a,s,{rim:1.4,shadow:!1});h.restore();break}case"pistolaPlasma":{let g=o??"#38bdf8",b=-i;if(m([[b*6,-12],[-b*26,-2],[-b*24,14],[b*4,8]],"#1e293b",2),m(x(Math.min(b*2,b*24),-18,Math.max(b*2,b*24),78,5),"#334155",2.4),h.save(),h.shadowColor=g,h.shadowBlur=14,v(t,[[b*15,-4],[b*15,72]],4,g),t.dot(b*15,78,4.5,"#ffffff"),h.restore(),a){P(t,G(b*2,16,6,8,0,10),a,s,{rim:1.3,shadow:!1});for(let M of[8,17])P(t,G(-b*M,4,5.5,8,0,10),a,s,{rim:1.3,shadow:!1})}break}case"railgun":{let g=o??"#38bdf8",b=-i;m([[b*4,-58],[b*24,-52],[b*24,18],[b*4,18]],"#1e293b",2.2),m([[b*4,-10],[-b*26,0],[-b*22,16],[b*4,10]],"#0f172a",2),m(x(Math.min(b*2,b*28),-14,Math.max(b*2,b*28),54,5),"#334155",2.5),m([[b*20,50],[b*28,50],[b*27,152],[b*20,152]],"#475569",2),m([[b*5,50],[b*12,50],[b*12,152],[b*6,152]],"#475569",2),h.save(),h.shadowColor=g,h.shadowBlur=18,v(t,[[b*16,12],[b*16,150]],4.5,g),v(t,[[b*16,54],[b*16,148]],2,"#ffffff");for(let M=0;M<3;M++)t.dot(b*16,4+M*16,3.8,(Math.floor(c*8)+M)%3===0?"#ffffff":g);if(h.restore(),a){P(t,G(b*2,18,6,8,0,10),a,s,{rim:1.3,shadow:!1});for(let M of[8,17])P(t,G(-b*M,5,5.5,8,0,10),a,s,{rim:1.3,shadow:!1})}break}case"escudoEnergia":{let g=o??"#38bdf8",b=-i;m(x(-14,-30,14,6,4),"#1e293b",2.2),t.dot(b*10,-12,5,g);let M=[[b*18,-96],...F([b*34,-52],[b*38,0],[b*34,56],8),[b*18,98],...F([b*24,52],[b*26,0],[b*24,-52],8)];h.save(),h.shadowColor=g,h.shadowBlur=20,h.globalAlpha=.34+.08*Math.sin(c*6),t.poly(M,g,0),h.globalAlpha=.92,v(t,[...M,M[0]],3.6,"#e0f2fe");for(let T of[-58,-28,0,28,58])v(t,G(b*30,T,5,11,0,6),1.8,"#ffffff");h.restore();break}case"manoplaGravidade":{let g=o??"#a855f7";m(x(-17,-38,17,22,6),"#1e293b",2.5),m(x(-14,-14,14,24,5),"#334155",2.2),v(t,[[-12,-26],[12,-26]],3,g),h.save(),h.shadowColor=g,h.shadowBlur=18,t.dot(0,10,6,g),v(t,G(0,42,24,9,Math.sin(c*5)*22,24),3,g),v(t,G(0,42,16,16,-c*90,20),2.2,"#f3e8ff"),t.dot(0,42,5.5,"#ffffff"),h.restore();break}case"orbeQuantico":{let g=o??"#5ef6ff",b=34+Math.sin(c*5)*4;h.save(),h.shadowColor=g,h.shadowBlur=22,v(t,G(0,b,24,9,c*85,24),2.6,g),v(t,G(0,b,24,9,-c*65+60,24),2.6,"#bae6fd"),t.poly(G(0,b,12,12,0,20),"#0f172a",0),v(t,G(0,b,12,12,0,20),2.5,g),t.dot(0,b,5.5,"#ffffff"),h.restore();break}}a&&!["guardaChuva","vassoura","sacola","chaves","manoplaGravidade","escudoEnergia","orbeQuantico"].includes(e)&&(h.save(),Cr.includes(e)&&h.rotate(-r),P(t,G(-i*13,4,7,11,i*20,12),a,s,{rim:1.5}),h.restore()),t.rot=p,h.restore()},bo=(t,e,n,r,i,s="#9fd8ff")=>{if(i<=.01)return;let o=t.g,[c,a]=t.P(e,n+r*1.1),[l,h]=t.P(e,n-r*.4);o.save(),t.path(G(e,n,r,r,0,48),!0),o.clip();let f=o.createLinearGradient(c,a,l,h);f.addColorStop(0,`rgba(159,216,255,${.26*i})`),f.addColorStop(1,"rgba(159,216,255,0)"),o.globalCompositeOperation="screen",o.fillStyle=f,o.fillRect(-3e3,-3e3,9e3,9e3),o.restore()};var Fo=1;var Bo=3;var Fr=0,Br=1,zr=2,Vr=3,Gr=4,Hr=5,Wr=6,Xr=7,zo=0,Vo=1,Go=2;var ds=1,fs=2,ps=3,ms=4,gs=5,bs=6,xs=7;var Ho=300;var Wo=302;var qr=1e3,ui=1001,Yr=1002;var Xo=1006;var qo=1008;var Yo=1009;var Zo=1023;var Hi=2300,Zr=2301,Rr=2302,xo=2303,_o=2400,vo=2401,Mo=2402;var _s="",Ct="srgb",Jr="srgb-linear",jr="linear",Vi="srgb";var hi=2e3,yo=2001;function Fc(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Kr(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}var So={},Wi=null;function Jo(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function gt(...t){t=Jo(t);let e="THREE."+t.shift();if(Wi)Wi("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ot(...t){t=Jo(t);let e="THREE."+t.shift();if(Wi)Wi("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Gi(...t){let e=t.join(" ");e in So||(So[e]=!0,gt(...t))}var Bc={[Fr]:Fr,[zr]:Wr,[Gr]:Gr,[Vr]:Hr,[Br]:Br,[Wr]:zr,[Xr]:Xr,[Hr]:Vr},di=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){let r=this._listeners;if(r===void 0)return;let i=r[e];if(i!==void 0){let s=i.indexOf(n);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let r=n[e.type];if(r!==void 0){e.target=this;let i=r.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hf=Math.PI/180,zc=180/Math.PI;function vs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(pt[t&255]+pt[t>>8&255]+pt[t>>16&255]+pt[t>>24&255]+"-"+pt[e&255]+pt[e>>8&255]+"-"+pt[e>>16&15|64]+pt[e>>24&255]+"-"+pt[n&63|128]+pt[n>>8&255]+"-"+pt[n>>16&255]+pt[n>>24&255]+pt[r&255]+pt[r>>8&255]+pt[r>>16&255]+pt[r>>24&255]).toLowerCase()}function Ne(t,e,n){return Math.max(e,Math.min(n,t))}function Vc(t,e){return(t%e+e)%e}function Ir(t,e,n){return(1-n)*t+n*e}var Ut=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,r=this.y,i=e.elements;return this.x=i[0]*n+i[3]*r+i[6],this.y=i[1]*n+i[4]*r+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ne(this.x,e.x,n.x),this.y=Ne(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ne(this.x,e,n),this.y=Ne(this.y,e,n),this}clampLength(e,n){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ne(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let r=this.dot(e)/n;return Math.acos(Ne(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let r=Math.cos(n),i=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*r-o*i+e.x,this.y=s*i+o*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,n=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=i}static slerpFlat(e,n,r,i,s,o,c){let a=r[i+0],l=r[i+1],h=r[i+2],f=r[i+3],u=s[o+0],d=s[o+1],p=s[o+2],m=s[o+3];if(f!==m||a!==u||l!==d||h!==p){let x=a*u+l*d+h*p+f*m;x<0&&(u=-u,d=-d,p=-p,m=-m,x=-x);let g=1-c;if(x<.9995){let b=Math.acos(x),M=Math.sin(b);g=Math.sin(g*b)/M,c=Math.sin(c*b)/M,a=a*g+u*c,l=l*g+d*c,h=h*g+p*c,f=f*g+m*c}else{a=a*g+u*c,l=l*g+d*c,h=h*g+p*c,f=f*g+m*c;let b=1/Math.sqrt(a*a+l*l+h*h+f*f);a*=b,l*=b,h*=b,f*=b}}e[n]=a,e[n+1]=l,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,r,i,s,o){let c=r[i],a=r[i+1],l=r[i+2],h=r[i+3],f=s[o],u=s[o+1],d=s[o+2],p=s[o+3];return e[n]=c*p+h*f+a*d-l*u,e[n+1]=a*p+h*u+l*f-c*d,e[n+2]=l*p+h*d+c*u-a*f,e[n+3]=h*p-c*f-a*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,i){return this._x=e,this._y=n,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let r=e._x,i=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(r/2),h=c(i/2),f=c(s/2),u=a(r/2),d=a(i/2),p=a(s/2);switch(o){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let r=n/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,r=n[0],i=n[4],s=n[8],o=n[1],c=n[5],a=n[9],l=n[2],h=n[6],f=n[10],u=r+c+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-a)*d,this._y=(s-l)*d,this._z=(o-i)*d}else if(r>c&&r>f){let d=2*Math.sqrt(1+r-c-f);this._w=(h-a)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+l)/d}else if(c>f){let d=2*Math.sqrt(1+c-r-f);this._w=(s-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+f-r-c);this._w=(o-i)/d,this._x=(s+l)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ne(this.dot(e),-1,1)))}rotateTowards(e,n){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,n/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let r=e._x,i=e._y,s=e._z,o=e._w,c=n._x,a=n._y,l=n._z,h=n._w;return this._x=r*h+o*c+i*l-s*a,this._y=i*h+o*a+s*c-r*l,this._z=s*h+o*l+r*a-i*c,this._w=o*h-r*c-i*a-s*l,this._onChangeCallback(),this}slerp(e,n){let r=e._x,i=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(r=-r,i=-i,s=-s,o=-o,c=-c);let a=1-n;if(c<.9995){let l=Math.acos(c),h=Math.sin(l);a=Math.sin(a*l)/h,n=Math.sin(n*l)/h,this._x=this._x*a+r*n,this._y=this._y*a+i*n,this._z=this._z*a+s*n,this._w=this._w*a+o*n,this._onChangeCallback()}else this._x=this._x*a+r*n,this._y=this._y*a+i*n,this._z=this._z*a+s*n,this._w=this._w*a+o*n,this.normalize();return this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),s=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},We=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,r=0){this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(wo.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(wo.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,r=this.y,i=this.z,s=e.elements;return this.x=s[0]*n+s[3]*r+s[6]*i,this.y=s[1]*n+s[4]*r+s[7]*i,this.z=s[2]*n+s[5]*r+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,r=this.y,i=this.z,s=e.elements,o=1/(s[3]*n+s[7]*r+s[11]*i+s[15]);return this.x=(s[0]*n+s[4]*r+s[8]*i+s[12])*o,this.y=(s[1]*n+s[5]*r+s[9]*i+s[13])*o,this.z=(s[2]*n+s[6]*r+s[10]*i+s[14])*o,this}applyQuaternion(e){let n=this.x,r=this.y,i=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*i-c*r),h=2*(c*n-s*i),f=2*(s*r-o*n);return this.x=n+a*l+o*f-c*h,this.y=r+a*h+c*l-s*f,this.z=i+a*f+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,r=this.y,i=this.z,s=e.elements;return this.x=s[0]*n+s[4]*r+s[8]*i,this.y=s[1]*n+s[5]*r+s[9]*i,this.z=s[2]*n+s[6]*r+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ne(this.x,e.x,n.x),this.y=Ne(this.y,e.y,n.y),this.z=Ne(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ne(this.x,e,n),this.y=Ne(this.y,e,n),this.z=Ne(this.z,e,n),this}clampLength(e,n){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ne(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let r=e.x,i=e.y,s=e.z,o=n.x,c=n.y,a=n.z;return this.x=i*a-s*c,this.y=s*o-r*a,this.z=r*c-i*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Lr.copy(this).projectOnVector(e),this.sub(Lr)}reflect(e){return this.sub(Lr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let r=this.dot(e)/n;return Math.acos(Ne(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,r=this.y-e.y,i=this.z-e.z;return n*n+r*r+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){let i=Math.sin(n)*e;return this.x=i*Math.sin(r),this.y=Math.cos(n)*e,this.z=i*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=i,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lr=new We,wo=new pn,Ee=class{static{this.prototype.isMatrix3=!0}constructor(e,n,r,i,s,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,i,s,o,c,a,l)}set(e,n,r,i,s,o,c,a,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=c,h[3]=n,h[4]=s,h[5]=a,h[6]=r,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let r=e.elements,i=n.elements,s=this.elements,o=r[0],c=r[3],a=r[6],l=r[1],h=r[4],f=r[7],u=r[2],d=r[5],p=r[8],m=i[0],x=i[3],g=i[6],b=i[1],M=i[4],T=i[7],A=i[2],C=i[5],I=i[8];return s[0]=o*m+c*b+a*A,s[3]=o*x+c*M+a*C,s[6]=o*g+c*T+a*I,s[1]=l*m+h*b+f*A,s[4]=l*x+h*M+f*C,s[7]=l*g+h*T+f*I,s[2]=u*m+d*b+p*A,s[5]=u*x+d*M+p*C,s[8]=u*g+d*T+p*I,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],r=e[1],i=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],h=e[8];return n*o*h-n*c*l-r*s*h+r*c*a+i*s*l-i*o*a}invert(){let e=this.elements,n=e[0],r=e[1],i=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],h=e[8],f=h*o-c*l,u=c*a-h*s,d=l*s-o*a,p=n*f+r*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=f*m,e[1]=(i*l-h*r)*m,e[2]=(c*r-i*o)*m,e[3]=u*m,e[4]=(h*n-i*a)*m,e[5]=(i*s-c*n)*m,e[6]=d*m,e[7]=(r*a-l*n)*m,e[8]=(o*n-r*s)*m,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,i,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(r*a,r*l,-r*(a*o+l*c)+o+e,-i*l,i*a,-i*(-l*o+a*c)+c+n,0,0,1),this}scale(e,n){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nr.makeScale(e,n)),this}rotate(e){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nr.makeRotation(-e)),this}translate(e,n){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nr.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,r=e.elements;for(let i=0;i<9;i++)if(n[i]!==r[i])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){let r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nr=new Ee,Ao=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),To=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gc(){let t={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Vi&&(i.r=$t(i.r),i.g=$t(i.g),i.b=$t(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vi&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_s?jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return t.define({[Jr]:{primaries:e,whitePoint:r,transfer:jr,toXYZ:Ao,fromXYZ:To,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:r,transfer:Vi,toXYZ:Ao,fromXYZ:To,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),t}var Pt=Gc();function $t(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Wn(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Bn,$r=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Bn===void 0&&(Bn=Kr("canvas")),Bn.width=e.width,Bn.height=e.height;let i=Bn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),r=Bn}return r.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Kr("canvas");n.width=e.width,n.height=e.height;let r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=$t(s[o]/255)*255;return r.putImageData(i,0,0),n}else if(e.data){let n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor($t(n[r]/255)*255):n[r]=$t(n[r]);return{data:n,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hc=0,Qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,c=i.length;o<c;o++)i[o].isDataTexture?s.push(Dr(i[o].image)):s.push(Dr(i[o]))}else s=Dr(i);r.url=s}return n||(e.images[this.uuid]=r),r}};function Dr(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?$r.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var Wc=0,Or=new We,Xn=class t extends di{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,r=ui,i=ui,s=Xo,o=qo,c=Zo,a=Yo,l=t.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=vs(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Or).x}get height(){return this.source.getSize(Or).y}get depth(){return this.source.getSize(Or).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let r=e[n];if(r===void 0){gt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let i=this[n];if(i===void 0){gt(`Texture.setValues(): property '${n}' does not exist.`);continue}i&&r&&i.isVector2&&r.isVector2||i&&r&&i.isVector3&&r.isVector3||i&&r&&i.isMatrix3&&r.isMatrix3?i.copy(r):this[n]=r}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ho)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qr:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qr:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Ho;Xn.DEFAULT_ANISOTROPY=1;var es=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,r=0,i=1){this.x=e,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,i){return this.x=e,this.y=n,this.z=r,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,r=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*r+o[8]*i+o[12]*s,this.y=o[1]*n+o[5]*r+o[9]*i+o[13]*s,this.z=o[2]*n+o[6]*r+o[10]*i+o[14]*s,this.w=o[3]*n+o[7]*r+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,i,s,a=e.elements,l=a[0],h=a[4],f=a[8],u=a[1],d=a[5],p=a[9],m=a[2],x=a[6],g=a[10];if(Math.abs(h-u)<.01&&Math.abs(f-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+m)<.1&&Math.abs(p+x)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let M=(l+1)/2,T=(d+1)/2,A=(g+1)/2,C=(h+u)/4,I=(f+m)/4,y=(p+x)/4;return M>T&&M>A?M<.01?(r=0,i=.707106781,s=.707106781):(r=Math.sqrt(M),i=C/r,s=I/r):T>A?T<.01?(r=.707106781,i=0,s=.707106781):(i=Math.sqrt(T),r=C/i,s=y/i):A<.01?(r=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),r=I/s,i=y/s),this.set(r,i,s,n),this}let b=Math.sqrt((x-p)*(x-p)+(f-m)*(f-m)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(x-p)/b,this.y=(f-m)/b,this.z=(u-h)/b,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ne(this.x,e.x,n.x),this.y=Ne(this.y,e.y,n.y),this.z=Ne(this.z,e.z,n.z),this.w=Ne(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ne(this.x,e,n),this.y=Ne(this.y,e,n),this.z=Ne(this.z,e,n),this.w=Ne(this.w,e,n),this}clampLength(e,n){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ne(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Qt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,r,i,s,o,c,a,l,h,f,u,d,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,i,s,o,c,a,l,h,f,u,d,p,m,x)}set(e,n,r,i,s,o,c,a,l,h,f,u,d,p,m,x){let g=this.elements;return g[0]=e,g[4]=n,g[8]=r,g[12]=i,g[1]=s,g[5]=o,g[9]=c,g[13]=a,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){let n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,r=e.elements,i=1/zn.setFromMatrixColumn(e,0).length(),s=1/zn.setFromMatrixColumn(e,1).length(),o=1/zn.setFromMatrixColumn(e,2).length();return n[0]=r[0]*i,n[1]=r[1]*i,n[2]=r[2]*i,n[3]=0,n[4]=r[4]*s,n[5]=r[5]*s,n[6]=r[6]*s,n[7]=0,n[8]=r[8]*o,n[9]=r[9]*o,n[10]=r[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,r=e.x,i=e.y,s=e.z,o=Math.cos(r),c=Math.sin(r),a=Math.cos(i),l=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=o*h,d=o*f,p=c*h,m=c*f;n[0]=a*h,n[4]=-a*f,n[8]=l,n[1]=d+p*l,n[5]=u-m*l,n[9]=-c*a,n[2]=m-u*l,n[6]=p+d*l,n[10]=o*a}else if(e.order==="YXZ"){let u=a*h,d=a*f,p=l*h,m=l*f;n[0]=u+m*c,n[4]=p*c-d,n[8]=o*l,n[1]=o*f,n[5]=o*h,n[9]=-c,n[2]=d*c-p,n[6]=m+u*c,n[10]=o*a}else if(e.order==="ZXY"){let u=a*h,d=a*f,p=l*h,m=l*f;n[0]=u-m*c,n[4]=-o*f,n[8]=p+d*c,n[1]=d+p*c,n[5]=o*h,n[9]=m-u*c,n[2]=-o*l,n[6]=c,n[10]=o*a}else if(e.order==="ZYX"){let u=o*h,d=o*f,p=c*h,m=c*f;n[0]=a*h,n[4]=p*l-d,n[8]=u*l+m,n[1]=a*f,n[5]=m*l+u,n[9]=d*l-p,n[2]=-l,n[6]=c*a,n[10]=o*a}else if(e.order==="YZX"){let u=o*a,d=o*l,p=c*a,m=c*l;n[0]=a*h,n[4]=m-u*f,n[8]=p*f+d,n[1]=f,n[5]=o*h,n[9]=-c*h,n[2]=-l*h,n[6]=d*f+p,n[10]=u-m*f}else if(e.order==="XZY"){let u=o*a,d=o*l,p=c*a,m=c*l;n[0]=a*h,n[4]=-f,n[8]=l*h,n[1]=u*f+m,n[5]=o*h,n[9]=d*f-p,n[2]=p*f-d,n[6]=c*h,n[10]=m*f+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xc,e,qc)}lookAt(e,n,r){let i=this.elements;return wt.subVectors(e,n),wt.lengthSq()===0&&(wt.z=1),wt.normalize(),dn.crossVectors(r,wt),dn.lengthSq()===0&&(Math.abs(r.z)===1?wt.x+=1e-4:wt.z+=1e-4,wt.normalize(),dn.crossVectors(r,wt)),dn.normalize(),ki.crossVectors(wt,dn),i[0]=dn.x,i[4]=ki.x,i[8]=wt.x,i[1]=dn.y,i[5]=ki.y,i[9]=wt.y,i[2]=dn.z,i[6]=ki.z,i[10]=wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let r=e.elements,i=n.elements,s=this.elements,o=r[0],c=r[4],a=r[8],l=r[12],h=r[1],f=r[5],u=r[9],d=r[13],p=r[2],m=r[6],x=r[10],g=r[14],b=r[3],M=r[7],T=r[11],A=r[15],C=i[0],I=i[4],y=i[8],U=i[12],H=i[1],q=i[5],W=i[9],Y=i[13],ne=i[2],Z=i[6],O=i[10],R=i[14],L=i[3],E=i[7],_=i[11],w=i[15];return s[0]=o*C+c*H+a*ne+l*L,s[4]=o*I+c*q+a*Z+l*E,s[8]=o*y+c*W+a*O+l*_,s[12]=o*U+c*Y+a*R+l*w,s[1]=h*C+f*H+u*ne+d*L,s[5]=h*I+f*q+u*Z+d*E,s[9]=h*y+f*W+u*O+d*_,s[13]=h*U+f*Y+u*R+d*w,s[2]=p*C+m*H+x*ne+g*L,s[6]=p*I+m*q+x*Z+g*E,s[10]=p*y+m*W+x*O+g*_,s[14]=p*U+m*Y+x*R+g*w,s[3]=b*C+M*H+T*ne+A*L,s[7]=b*I+M*q+T*Z+A*E,s[11]=b*y+M*W+T*O+A*_,s[15]=b*U+M*Y+T*R+A*w,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],r=e[4],i=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],m=e[7],x=e[11],g=e[15],b=a*d-l*u,M=c*d-l*f,T=c*u-a*f,A=o*d-l*h,C=o*u-a*h,I=o*f-c*h;return n*(m*b-x*M+g*T)-r*(p*b-x*A+g*C)+i*(p*M-m*A+g*I)-s*(p*T-m*C+x*I)}determinantAffine(){let e=this.elements,n=e[0],r=e[4],i=e[8],s=e[1],o=e[5],c=e[9],a=e[2],l=e[6],h=e[10];return n*(o*h-c*l)-r*(s*h-c*a)+i*(s*l-o*a)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=n,i[14]=r),this}invert(){let e=this.elements,n=e[0],r=e[1],i=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],m=e[13],x=e[14],g=e[15],b=n*c-r*o,M=n*a-i*o,T=n*l-s*o,A=r*a-i*c,C=r*l-s*c,I=i*l-s*a,y=h*m-f*p,U=h*x-u*p,H=h*g-d*p,q=f*x-u*m,W=f*g-d*m,Y=u*g-d*x,ne=b*Y-M*W+T*q+A*H-C*U+I*y;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/ne;return e[0]=(c*Y-a*W+l*q)*Z,e[1]=(i*W-r*Y-s*q)*Z,e[2]=(m*I-x*C+g*A)*Z,e[3]=(u*C-f*I-d*A)*Z,e[4]=(a*H-o*Y-l*U)*Z,e[5]=(n*Y-i*H+s*U)*Z,e[6]=(x*T-p*I-g*M)*Z,e[7]=(h*I-u*T+d*M)*Z,e[8]=(o*W-c*H+l*y)*Z,e[9]=(r*H-n*W-s*y)*Z,e[10]=(p*C-m*T+g*b)*Z,e[11]=(f*T-h*C-d*b)*Z,e[12]=(c*U-o*q-a*y)*Z,e[13]=(n*q-r*U+i*y)*Z,e[14]=(m*M-p*A-x*b)*Z,e[15]=(h*A-f*M+u*b)*Z,this}scale(e){let n=this.elements,r=e.x,i=e.y,s=e.z;return n[0]*=r,n[4]*=i,n[8]*=s,n[1]*=r,n[5]*=i,n[9]*=s,n[2]*=r,n[6]*=i,n[10]*=s,n[3]*=r,n[7]*=i,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,i))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let r=Math.cos(n),i=Math.sin(n),s=1-r,o=e.x,c=e.y,a=e.z,l=s*o,h=s*c;return this.set(l*o+r,l*c-i*a,l*a+i*c,0,l*c+i*a,h*c+r,h*a-i*o,0,l*a-i*c,h*a+i*o,s*a*a+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,i,s,o){return this.set(1,r,s,0,e,1,o,0,n,i,1,0,0,0,0,1),this}compose(e,n,r){let i=this.elements,s=n._x,o=n._y,c=n._z,a=n._w,l=s+s,h=o+o,f=c+c,u=s*l,d=s*h,p=s*f,m=o*h,x=o*f,g=c*f,b=a*l,M=a*h,T=a*f,A=r.x,C=r.y,I=r.z;return i[0]=(1-(m+g))*A,i[1]=(d+T)*A,i[2]=(p-M)*A,i[3]=0,i[4]=(d-T)*C,i[5]=(1-(u+g))*C,i[6]=(x+b)*C,i[7]=0,i[8]=(p+M)*I,i[9]=(x-b)*I,i[10]=(1-(u+m))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,n,r){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return r.set(1,1,1),n.identity(),this;let o=zn.set(i[0],i[1],i[2]).length(),c=zn.set(i[4],i[5],i[6]).length(),a=zn.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Ot.copy(this);let l=1/o,h=1/c,f=1/a;return Ot.elements[0]*=l,Ot.elements[1]*=l,Ot.elements[2]*=l,Ot.elements[4]*=h,Ot.elements[5]*=h,Ot.elements[6]*=h,Ot.elements[8]*=f,Ot.elements[9]*=f,Ot.elements[10]*=f,n.setFromRotationMatrix(Ot),r.x=o,r.y=c,r.z=a,this}makePerspective(e,n,r,i,s,o,c=hi,a=!1){let l=this.elements,h=2*s/(n-e),f=2*s/(r-i),u=(n+e)/(n-e),d=(r+i)/(r-i),p,m;if(a)p=s/(o-s),m=o*s/(o-s);else if(c===hi)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(c===yo)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,r,i,s,o,c=hi,a=!1){let l=this.elements,h=2/(n-e),f=2/(r-i),u=-(n+e)/(n-e),d=-(r+i)/(r-i),p,m;if(a)p=1/(o-s),m=o/(o-s);else if(c===hi)p=-2/(o-s),m=-(o+s)/(o-s);else if(c===yo)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,r=e.elements;for(let i=0;i<16;i++)if(n[i]!==r[i])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){let r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}},zn=new We,Ot=new Qt,Xc=new We(0,0,0),qc=new We(1,1,1),dn=new We,ki=new We,wt=new We,Eo=new Qt,Po=new pn,Xi=class t{constructor(e=0,n=0,r=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,i=this._order){return this._x=e,this._y=n,this._z=r,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){let i=e.elements,s=i[0],o=i[4],c=i[8],a=i[1],l=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(n){case"XYZ":this._y=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return Eo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eo,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Po.setFromEuler(this),this.setFromQuaternion(Po,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var qi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yc=0,Co=new We,Vn=new pn,Kt=new Qt,Fi=new We,li=new We,Zc=new We,Jc=new pn,Ro=new We(1,0,0),Io=new We(0,1,0),Lo=new We(0,0,1),No={type:"added"},jc={type:"removed"},Gn={type:"childadded",child:null},Ur={type:"childremoved",child:null},fi=class t extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yc++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new We,n=new Xi,r=new pn,i=new We(1,1,1);function s(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(s),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Ee}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Vn.setFromAxisAngle(e,n),this.quaternion.multiply(Vn),this}rotateOnWorldAxis(e,n){return Vn.setFromAxisAngle(e,n),this.quaternion.premultiply(Vn),this}rotateX(e){return this.rotateOnAxis(Ro,e)}rotateY(e){return this.rotateOnAxis(Io,e)}rotateZ(e){return this.rotateOnAxis(Lo,e)}translateOnAxis(e,n){return Co.copy(e).applyQuaternion(this.quaternion),this.position.add(Co.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ro,e)}translateY(e){return this.translateOnAxis(Io,e)}translateZ(e){return this.translateOnAxis(Lo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kt.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?Fi.copy(e):Fi.set(e,n,r);let i=this.parent;this.updateWorldMatrix(!0,!1),li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kt.lookAt(li,Fi,this.up):Kt.lookAt(Fi,li,this.up),this.quaternion.setFromRotationMatrix(Kt),i&&(Kt.extractRotation(i.matrixWorld),Vn.setFromRotationMatrix(Kt),this.quaternion.premultiply(Vn.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(No),Gn.child=e,this.dispatchEvent(Gn),Gn.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(jc),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(No),Gn.child=e,this.dispatchEvent(Gn),Gn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,i=this.children.length;r<i;r++){let o=this.children[r].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,e,Zc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,Jc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let r=0,i=n.length;r<i;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let r=0,i=n.length;r<i;r++)n[r].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,r=e.y,i=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*r-s[8]*i,s[13]+=r-s[1]*n-s[5]*r-s[9]*i,s[14]+=i-s[2]*n-s[6]*r-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let r=0,i=n.length;r<i;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n,r=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),n===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,r)}}toJSON(e){let n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,h=a.length;l<h;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));i.material=c}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];i.animations.push(s(e.animations,a))}}if(n){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),p=o(e.nodes);c.length>0&&(r.geometries=c),a.length>0&&(r.materials=a),l.length>0&&(r.textures=l),h.length>0&&(r.images=h),f.length>0&&(r.shapes=f),u.length>0&&(r.skeletons=u),d.length>0&&(r.animations=d),p.length>0&&(r.nodes=p)}return r.object=i,r;function o(c){let a=[];for(let l in c){let h=c[l];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){let i=e.children[r];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fi.DEFAULT_UP=new We(0,1,0);fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function kr(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var at=class{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,n),this}setRGB(e,n,r,i=Pt.workingColorSpace){return this.r=e,this.g=n,this.b=r,Pt.colorSpaceToWorking(this,i),this}setHSL(e,n,r,i=Pt.workingColorSpace){if(e=Vc(e,1),n=Ne(n,0,1),r=Ne(r,0,1),n===0)this.r=this.g=this.b=r;else{let s=r<=.5?r*(1+n):r+n-r*n,o=2*r-s;this.r=kr(o,s,e+1/3),this.g=kr(o,s,e),this.b=kr(o,s,e-1/3)}return Pt.colorSpaceToWorking(this,i),this}setStyle(e,n=Ct){function r(s){s!==void 0&&parseFloat(s)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],c=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return r(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return r(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return r(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:gt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Ct){let r=jo[e.toLowerCase()];return r!==void 0?this.setHex(r,n):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$t(e.r),this.g=$t(e.g),this.b=$t(e.b),this}copyLinearToSRGB(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return Pt.workingToColorSpace(mt.copy(this),e),Math.round(Ne(mt.r*255,0,255))*65536+Math.round(Ne(mt.g*255,0,255))*256+Math.round(Ne(mt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Pt.workingColorSpace){Pt.workingToColorSpace(mt.copy(this),n);let r=mt.r,i=mt.g,s=mt.b,o=Math.max(r,i,s),c=Math.min(r,i,s),a,l,h=(c+o)/2;if(c===o)a=0,l=0;else{let f=o-c;switch(l=h<=.5?f/(o+c):f/(2-o-c),o){case r:a=(i-s)/f+(i<s?6:0);break;case i:a=(s-r)/f+2;break;case s:a=(r-i)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=h,e}getRGB(e,n=Pt.workingColorSpace){return Pt.workingToColorSpace(mt.copy(this),n),e.r=mt.r,e.g=mt.g,e.b=mt.b,e}getStyle(e=Ct){Pt.workingToColorSpace(mt.copy(this),e);let n=mt.r,r=mt.g,i=mt.b;return e!==Ct?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,n,r){return this.getHSL(fn),this.setHSL(fn.h+e,fn.s+n,fn.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(fn),e.getHSL(Bi);let r=Ir(fn.h,Bi.h,n),i=Ir(fn.s,Bi.s,n),s=Ir(fn.l,Bi.l,n);return this.setHSL(r,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,r=this.g,i=this.b,s=e.elements;return this.r=s[0]*n+s[3]*r+s[6]*i,this.g=s[1]*n+s[4]*r+s[7]*i,this.b=s[2]*n+s[5]*r+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mt=new at;at.NAMES=jo;function Ko(t){let e={};for(let n in t){e[n]={};for(let r in t[n]){let i=t[n][r];if(Do(i))i.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=i.clone();else if(Array.isArray(i))if(Do(i[0])){let s=[];for(let o=0,c=i.length;o<c;o++)s[o]=i[o].clone();e[n][r]=s}else e[n][r]=i.slice();else e[n][r]=i}}return e}function vt(t){let e={};for(let n=0;n<t.length;n++){let r=Ko(t[n]);for(let i in r)e[i]=r[i]}return e}function Do(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Hn(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function zi(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var wn=class{constructor(e,n,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new n.constructor(r),this.sampleValues=n,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,r=this._cachedIndex,i=n[r],s=n[r-1];n:{e:{let o;t:{i:if(!(e<i)){for(let c=r+2;;){if(i===void 0){if(e<s)break i;return r=n.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===c)break;if(s=i,i=n[++r],e<i)break e}o=n.length;break t}if(!(e>=s)){let c=n[1];e<c&&(r=2,s=c);for(let a=r-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===a)break;if(i=s,s=n[--r-1],e>=s)break e}o=r,r=0;break t}break n}for(;r<o;){let c=r+o>>>1;e<n[c]?o=c:r=c+1}if(i=n[r],s=n[r-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=n.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,s,i)}return this.interpolate_(r,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,r=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)n[o]=r[s+o];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ts=class extends wn{constructor(e,n,r,i){super(e,n,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_o,endingEnd:_o}}intervalChanged_(e,n,r){let i=this.parameterPositions,s=e-2,o=e+1,c=i[s],a=i[o];if(c===void 0)switch(this.getSettings_().endingStart){case vo:s=e,c=2*n-r;break;case Mo:s=i.length-2,c=n+i[s]-i[s+1];break;default:s=e,c=r}if(a===void 0)switch(this.getSettings_().endingEnd){case vo:o=e,a=2*r-n;break;case Mo:o=1,a=r+i[1]-i[0];break;default:o=e-1,a=n}let l=(r-n)*.5,h=this.valueSize;this._weightPrev=l/(n-c),this._weightNext=l/(a-r),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,n,r,i){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(r-n)/(i-n),m=p*p,x=m*p,g=-u*x+2*u*m-u*p,b=(1+u)*x+(-1.5-2*u)*m+(-.5+u)*p+1,M=(-1-d)*x+(1.5+d)*m+.5*p,T=d*x-d*m;for(let A=0;A!==c;++A)s[A]=g*o[h+A]+b*o[l+A]+M*o[a+A]+T*o[f+A];return s}},ns=class extends wn{constructor(e,n,r,i){super(e,n,r,i)}interpolate_(e,n,r,i){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,h=(r-n)/(i-n),f=1-h;for(let u=0;u!==c;++u)s[u]=o[l+u]*f+o[a+u]*h;return s}},is=class extends wn{constructor(e,n,r,i){super(e,n,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rs=class extends wn{interpolate_(e,n,r,i){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(r-n)/(i-n),m=1-p;for(let x=0;x!==c;++x)s[x]=o[l+x]*m+o[a+x]*p;return s}let u=c*2,d=e-1;for(let p=0;p!==c;++p){let m=o[l+p],x=o[a+p],g=d*u+p*2,b=f[g],M=f[g+1],T=e*u+p*2,A=h[T],C=h[T+1],I=$c(r,n,b,A,i);s[p]=$o(I,m,M,C,x)}return s}};function $o(t,e,n,r,i){let s=1-t;return s*s*s*e+3*s*s*t*n+3*s*t*t*r+t*t*t*i}function Kc(t,e,n,r,i){let s=1-t;return 3*s*s*(n-e)+6*s*t*(r-n)+3*t*t*(i-r)}function $c(t,e,n,r,i){let s=(t-e)/(i-e);for(let o=0;o<8;o++){let c=$o(s,e,n,r,i)-t;if(Math.abs(c)<1e-10)break;let a=Kc(s,e,n,r,i);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-c/a))}return s}var Rt=class{constructor(e,n,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hn(n,this.TimeBufferType),this.values=Hn(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,r;if(n.toJSON!==this.toJSON)r=n.toJSON(e);else{r={name:e.name,times:Hn(e.times,Array),values:Hn(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i),zi(e.settings)&&(r.settings={inTangents:Hn(e.settings.inTangents,Array),outTangents:Hn(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new is(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new rs(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case Hi:n=this.InterpolantFactoryMethodDiscrete;break;case Zr:n=this.InterpolantFactoryMethodLinear;break;case Rr:n=this.InterpolantFactoryMethodSmooth;break;case xo:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return gt("KeyframeTrack:",r),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hi;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Rr;case this.InterpolantFactoryMethodBezier:return xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let r=0,i=n.length;r!==i;++r)n[r]+=e;zi(this.settings)&&(Oo(this.settings.inTangents,e),Oo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let r=0,i=n.length;r!==i;++r)n[r]*=e;zi(this.settings)&&(Uo(this.settings.inTangents,e),Uo(this.settings.outTangents,e))}return this}trim(e,n){let r=this.times,i=r.length,s=0,o=i-1;for(;s!==i&&r[s]<e;)++s;for(;o!==-1&&r[o]>n;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=r.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,s=r.length;s===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=r[c];if(typeof a=="number"&&isNaN(a)){ot("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){ot("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(i!==void 0&&Fc(i))for(let c=0,a=i.length;c!==a;++c){let l=i[c];if(isNaN(l)){ot("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===Rr,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],h=e[c+1];if(l!==h&&(c!==1||l!==e[0]))if(i)a=!0;else{let f=c*r,u=f-r,d=f+r;for(let p=0;p!==r;++p){let m=n[f+p];if(m!==n[u+p]||m!==n[d+p]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let f=c*r,u=o*r;for(let d=0;d!==r;++d)n[u+d]=n[f+d]}++o}}if(s>0){e[o]=e[s];for(let c=s*r,a=o*r,l=0;l!==r;++l)n[a+l]=n[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*r)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),r=this.constructor,i=new r(this.name,e,n);return i.createInterpolant=this.createInterpolant,zi(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Oo(t,e){for(let n=0,r=t.length;n!==r;n+=2)t[n]+=e}function Uo(t,e){for(let n=0,r=t.length;n!==r;n+=2)t[n]*=e}Rt.prototype.ValueTypeName="";Rt.prototype.TimeBufferType=Float32Array;Rt.prototype.ValueBufferType=Float32Array;Rt.prototype.DefaultInterpolation=Zr;var An=class extends Rt{constructor(e,n,r){super(e,n,r)}};An.prototype.ValueTypeName="bool";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=Hi;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Rt{constructor(e,n,r,i){super(e,n,r,i)}};ss.prototype.ValueTypeName="color";var os=class extends Rt{constructor(e,n,r,i){super(e,n,r,i)}};os.prototype.ValueTypeName="number";var as=class extends wn{constructor(e,n,r,i){super(e,n,r,i)}interpolate_(e,n,r,i){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(r-n)/(i-n),l=e*c;for(let h=l+c;l!==h;l+=4)pn.slerpFlat(s,0,o,l-c,o,l,a);return s}},Yi=class extends Rt{constructor(e,n,r,i){super(e,n,r,i)}InterpolantFactoryMethodLinear(e){return new as(this.times,this.values,this.getValueSize(),e)}};Yi.prototype.ValueTypeName="quaternion";Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Tn=class extends Rt{constructor(e,n,r){super(e,n,r)}};Tn.prototype.ValueTypeName="string";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=Hi;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Rt{constructor(e,n,r,i){super(e,n,r,i)}};cs.prototype.ValueTypeName="vector";var ls=class{constructor(e,n,r){let i=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=r,this._abortController=null,this.itemStart=function(h){c++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qc=new ls,us=class{constructor(e){this.manager=e!==void 0?e:Qc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let r=this;return new Promise(function(i,s){r.load(e,i,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};us.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms="\\[\\]\\.:\\/",el=new RegExp("["+Ms+"]","g"),ys="[^"+Ms+"]",tl="[^"+Ms.replace("\\.","")+"]",nl=/((?:WC+[\/:])*)/.source.replace("WC",ys),il=/(WCOD+)?/.source.replace("WCOD",tl),rl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ys),sl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ys),ol=new RegExp("^"+nl+il+rl+sl+"$"),al=["material","materials","bones","map"],hs=class{constructor(e,n,r){let i=r||je.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,i)}getValue(e,n){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,n)}setValue(e,n){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=r.length;i!==s;++i)r[i].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=e.length;n!==r;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=e.length;n!==r;++n)e[n].unbind()}},je=class t{constructor(e,n,r){this.path=n,this.parsedPath=r||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,r){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,r):new t(e,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(el,"")}static parseTrackName(e){let n=ol.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},i=r.nodeName&&r.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=r.nodeName.substring(i+1);al.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,i),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(n);if(r!==void 0)return r}if(e.children){let r=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===n||c.uuid===n)return c;let a=r(c.children);if(a)return a}return null},i=r(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let r=this.resolvedProperty;for(let i=0,s=r.length;i!==s;++i)e[n++]=r[i]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let r=this.resolvedProperty;for(let i=0,s=r.length;i!==s;++i)r[i]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let r=this.resolvedProperty;for(let i=0,s=r.length;i!==s;++i)r[i]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let r=this.resolvedProperty;for(let i=0,s=r.length;i!==s;++i)r[i]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let l=n.objectIndex;switch(r){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(l!==void 0){if(e[l]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=n.nodeName;ot("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=hs;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wf=new Float32Array(1);var ko=class{static{this.prototype.isMatrix2=!0}constructor(e,n,r,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,r,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let r=0;r<4;r++)this.elements[r]=e[r+n];return this}set(e,n,r,i){let s=this.elements;return s[0]=e,s[2]=n,s[1]=r,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var cl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ll=`#ifdef USE_ALPHAHASH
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
#endif`,ul=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pl=`#ifdef USE_AOMAP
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
#endif`,ml=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gl=`#ifdef USE_BATCHING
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
#endif`,bl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_l=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ml=`#ifdef USE_IRIDESCENCE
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
#endif`,yl=`#ifdef USE_BUMPMAP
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
#endif`,Sl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Al=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,El=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Il=`#define PI 3.141592653589793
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
} // validated`,Ll=`vec3 transformedNormal = objectNormal;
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
#endif`,Nl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ol=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ul=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bl=`#ifdef USE_ENVMAP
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
#endif`,zl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vl=`#ifdef USE_ENVMAP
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
#endif`,Gl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hl=`#ifdef USE_ENVMAP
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
#endif`,Wl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ql=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zl=`#ifdef USE_GRADIENTMAP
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
}`,Jl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$l=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ql=`#ifdef USE_ENVMAP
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
#endif`,eu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ru=`PhysicalMaterial material;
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
#endif`,su=`uniform sampler2D dfgLUT;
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
}`,ou=`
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
#endif`,au=`#if defined( RE_IndirectDiffuse )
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
#endif`,cu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,du=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bu=`#if defined( USE_POINTS_UV )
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
#endif`,xu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_u=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mu=`#if defined( USE_MORPHCOLORS )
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
#endif`,yu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Su=`#ifdef USE_MORPHTARGETS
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
#endif`,wu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Au=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ru=`#ifdef USE_NORMALMAP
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
#endif`,Iu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Du=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ou=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ku=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qu=`float getShadowMask() {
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
}`,Yu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zu=`#ifdef USE_SKINNING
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
#endif`,Ju=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ju=`#ifdef USE_SKINNING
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
#endif`,Ku=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$u=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,th=`#ifdef USE_TRANSMISSION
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
#endif`,nh=`#ifdef USE_TRANSMISSION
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
#endif`,ih=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ah=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ch=`uniform sampler2D t2D;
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
}`,lh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uh=`uniform float backgroundBlurriness;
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
}`,hh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fh=`#include <common>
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
}`,ph=`#if DEPTH_PACKING == 3200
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
}`,mh=`#define DISTANCE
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
}`,gh=`#define DISTANCE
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
}`,bh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_h=`uniform float scale;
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
}`,vh=`uniform vec3 diffuse;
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
}`,Mh=`#include <common>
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
}`,yh=`uniform vec3 diffuse;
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
}`,Sh=`#define LAMBERT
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
}`,wh=`#define LAMBERT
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
}`,Ah=`#define MATCAP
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
}`,Th=`#define MATCAP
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
}`,Eh=`#define NORMAL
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
}`,Ph=`#define NORMAL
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
}`,Ch=`#define PHONG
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
}`,Rh=`#define PHONG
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
}`,Ih=`#define STANDARD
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
}`,Lh=`#define STANDARD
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
}`,Nh=`#define TOON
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
}`,Dh=`#define TOON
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
}`,Oh=`uniform float size;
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
}`,Uh=`uniform vec3 diffuse;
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
}`,kh=`#include <common>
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
}`,Fh=`uniform vec3 color;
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
}`,Bh=`uniform float rotation;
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
}`,zh=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:cl,alphahash_pars_fragment:ll,alphamap_fragment:ul,alphamap_pars_fragment:hl,alphatest_fragment:dl,alphatest_pars_fragment:fl,aomap_fragment:pl,aomap_pars_fragment:ml,batching_pars_vertex:gl,batching_vertex:bl,begin_vertex:xl,beginnormal_vertex:_l,bsdfs:vl,iridescence_fragment:Ml,bumpmap_pars_fragment:yl,clipping_planes_fragment:Sl,clipping_planes_pars_fragment:wl,clipping_planes_pars_vertex:Al,clipping_planes_vertex:Tl,color_fragment:El,color_pars_fragment:Pl,color_pars_vertex:Cl,color_vertex:Rl,common:Il,defaultnormal_vertex:Ll,displacementmap_pars_vertex:Nl,displacementmap_vertex:Dl,emissivemap_fragment:Ol,emissivemap_pars_fragment:Ul,colorspace_fragment:kl,colorspace_pars_fragment:Fl,envmap_fragment:Bl,envmap_common_pars_fragment:zl,envmap_pars_fragment:Vl,envmap_pars_vertex:Gl,envmap_physical_pars_fragment:Ql,envmap_vertex:Hl,fog_vertex:Wl,fog_pars_vertex:Xl,fog_fragment:ql,fog_pars_fragment:Yl,gradientmap_pars_fragment:Zl,lightmap_pars_fragment:Jl,lights_lambert_fragment:jl,lights_lambert_pars_fragment:Kl,lights_pars_begin:$l,lights_toon_fragment:eu,lights_toon_pars_fragment:tu,lights_phong_fragment:nu,lights_phong_pars_fragment:iu,lights_physical_fragment:ru,lights_physical_pars_fragment:su,lights_fragment_begin:ou,lights_fragment_maps:au,lights_fragment_end:cu,lightprobes_pars_fragment:lu,logdepthbuf_fragment:uu,logdepthbuf_pars_fragment:hu,logdepthbuf_pars_vertex:du,logdepthbuf_vertex:fu,map_fragment:pu,map_pars_fragment:mu,map_particle_fragment:gu,map_particle_pars_fragment:bu,metalnessmap_fragment:xu,metalnessmap_pars_fragment:_u,morphinstance_vertex:vu,morphcolor_vertex:Mu,morphnormal_vertex:yu,morphtarget_pars_vertex:Su,morphtarget_vertex:wu,normal_fragment_begin:Au,normal_fragment_maps:Tu,normal_pars_fragment:Eu,normal_pars_vertex:Pu,normal_vertex:Cu,normalmap_pars_fragment:Ru,clearcoat_normal_fragment_begin:Iu,clearcoat_normal_fragment_maps:Lu,clearcoat_pars_fragment:Nu,iridescence_pars_fragment:Du,opaque_fragment:Ou,packing:Uu,premultiplied_alpha_fragment:ku,project_vertex:Fu,dithering_fragment:Bu,dithering_pars_fragment:zu,roughnessmap_fragment:Vu,roughnessmap_pars_fragment:Gu,shadowmap_pars_fragment:Hu,shadowmap_pars_vertex:Wu,shadowmap_vertex:Xu,shadowmask_pars_fragment:qu,skinbase_vertex:Yu,skinning_pars_vertex:Zu,skinning_vertex:Ju,skinnormal_vertex:ju,specularmap_fragment:Ku,specularmap_pars_fragment:$u,tonemapping_fragment:Qu,tonemapping_pars_fragment:eh,transmission_fragment:th,transmission_pars_fragment:nh,uv_pars_fragment:ih,uv_pars_vertex:rh,uv_vertex:sh,worldpos_vertex:oh,background_vert:ah,background_frag:ch,backgroundCube_vert:lh,backgroundCube_frag:uh,cube_vert:hh,cube_frag:dh,depth_vert:fh,depth_frag:ph,distance_vert:mh,distance_frag:gh,equirect_vert:bh,equirect_frag:xh,linedashed_vert:_h,linedashed_frag:vh,meshbasic_vert:Mh,meshbasic_frag:yh,meshlambert_vert:Sh,meshlambert_frag:wh,meshmatcap_vert:Ah,meshmatcap_frag:Th,meshnormal_vert:Eh,meshnormal_frag:Ph,meshphong_vert:Ch,meshphong_frag:Rh,meshphysical_vert:Ih,meshphysical_frag:Lh,meshtoon_vert:Nh,meshtoon_frag:Dh,points_vert:Oh,points_frag:Uh,shadow_vert:kh,shadow_frag:Fh,sprite_vert:Bh,sprite_frag:zh},fe={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},Qo={basic:{uniforms:vt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:vt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:vt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:vt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:vt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new at(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:vt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:vt([fe.points,fe.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:vt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:vt([fe.common,fe.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:vt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:vt([fe.sprite,fe.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:vt([fe.common,fe.displacementmap,{referencePosition:{value:new We},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:vt([fe.lights,fe.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Qo.physical={uniforms:vt([Qo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Vh=new Ee;Vh.set(-1,0,0,0,1,0,0,0,1);var Rm={[ds]:"LINEAR_TONE_MAPPING",[fs]:"REINHARD_TONE_MAPPING",[ps]:"CINEON_TONE_MAPPING",[ms]:"ACES_FILMIC_TONE_MAPPING",[bs]:"AGX_TONE_MAPPING",[xs]:"NEUTRAL_TONE_MAPPING",[gs]:"CUSTOM_TONE_MAPPING"};var Im=new Float32Array(16),Lm=new Float32Array(9),Nm=new Float32Array(4);var Dm={[ds]:"Linear",[fs]:"Reinhard",[ps]:"Cineon",[ms]:"ACESFilmic",[bs]:"AgX",[xs]:"Neutral",[gs]:"Custom"};var Om={[Fo]:"SHADOWMAP_TYPE_PCF",[Bo]:"SHADOWMAP_TYPE_VSM"};var Um={[Wo]:"ENVMAP_MODE_REFRACTION"};var km={[zo]:"ENVMAP_BLENDING_MULTIPLY",[Vo]:"ENVMAP_BLENDING_MIX",[Go]:"ENVMAP_BLENDING_ADD"};var Gh=new Ee;Gh.set(-1,0,0,0,1,0,0,0,1);var Fm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var En=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],pi=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],It=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],na=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],ws=t=>Math.sqrt(na(t,t)),ia=t=>{let e=ws(t)||1;return It(t,1/e)},ta=(t,e,n)=>[k(t[0],e[0],n),k(t[1],e[1],n),k(t[2],e[2],n)];var Hh=(t,e,n)=>{let r=n.R,i=n.hy;switch(t){case"rosto":return[e*.62*r,i+.3*r,.55*r];case"olhos":return[e*.3*r,i+.22*r,.95*r];case"boca":return[e*.16*r,i+.56*r,.98*r];case"queixo":return[e*.05*r,i+1.08*r,.6*r];case"testa":return[e*.2*r,i-.5*r,.85*r];case"cabeca":return[e*.72*r,i-.72*r,-.05*r];case"nuca":return[e*.35*r,i-.05*r,-.98*r];case"orelha":return[e*1.02*r,i+.05*r,0];case"peito":return[e*10,n.shY+64,70];case"coracao":return[-e*34,n.shY+70,72];case"barriga":return[e*36,n.waistY-6,70];case"quadril":return[e*(n.HW+4),n.hipY-22,6];case"bolso":return[e*(n.HW-6),n.hipY+30,34];case"frente":return[e*26,n.shY+104,120];case"costas":return[e*20,n.waistY+16,-74];case"ombroOposto":return[-e*n.ombroX*.9,n.shY+26,52];case"nariz":return[e*.04*r,i+.3*r,1.02*r];case"bochecha":return[e*.6*r,i+.5*r,.8*r];case"pescoco":return[e*.5*r,i+1.16*r,.2*r];case"bracoOposto":return[-e*(n.ombroX+12),n.ombroY+n.braco*.86,40];case"pulsoOposto":return[-e*34,n.shY+150,92]}},Wh={nariz:[.05,.12,.95],boca:[.14,.5,.95],olhos:[.36,.06,.95],testa:[.25,-.45,.9],queixo:[.06,.96,.9],bochecha:[.62,.42,.85],rosto:[.7,.2,.8],cabeca:[.66,-.78,.4],orelha:[.98,.12,.4],nuca:[.95,.72,.3],pescoco:[.66,1.1,.5]},Xh=(t,e,n)=>{let r=Wh[t];if(!r||n.cabT===void 0)return null;let i=n.cabRot??0,s=e*r[0]*n.R+n.cabT*n.R*.37,o=(r[1]-1)*n.R,c=s*Math.cos(i)-o*Math.sin(i),a=n.hy+n.R+s*Math.sin(i)+o*Math.cos(i),l=r[2]*n.R,h=Math.cos(n.psi),f=Math.sin(n.psi);return[c*h-l*f,a,c*f+l*h]},qh=(t,e)=>{switch(t){case"cabeca":case"nuca":case"orelha":return[e,.15,-.35];case"testa":case"olhos":case"rosto":case"boca":case"queixo":case"nariz":case"bochecha":return[e*.3,1,.55];case"quadril":case"costas":return[e,.35,-.6];case"coracao":case"ombroOposto":return[e*.5,1,.2];default:return[e*.65,1,-.45]}},mi=(t,e,n,r,i)=>{let s=pi(e,t),o=ws(s),c=K(o,Math.abs(n-r)+1,(n+r)*.995),a=o>1e-6?It(s,1/o):[0,1,0],l=(n*n-r*r+c*c)/(2*c),h=Math.sqrt(Math.max(0,n*n-l*l)),f=pi(i,It(a,na(i,a)));ws(f)<1e-6&&(f=[0,0,1]),f=ia(f);let u=En(En(t,It(a,l)),It(f,h)),d=En(t,It(a,c));return{E:u,W:d}},Zi=(t,e,n)=>[t*Math.sin(oe(e))*Math.cos(oe(n)),Math.cos(oe(e))*Math.cos(oe(n)),Math.sin(oe(n))],Ss=(t,e)=>{let n=Math.cos(e.psi),r=Math.sin(e.psi);return{p:[e.eixo(t[1])+t[0]*n+t[2]*r,t[1]],d:-t[0]*r+t[2]*n}},ra=(t,e,n,r,i,s)=>{let o=[t*s.ombroX,s.ombroY,s.ombroZ],c=n??[0,0];if(!n){let m=Zi(t,e[0],0),x=Zi(t,e[0]+e[1],0),g=En(En(o,It(m,s.braco)),It(x,s.antebraco));g[1]>s.shY-20&&g[1]<s.hipY+40&&Math.abs(g[0])<s.ombroX+4&&e[1]<-30&&(c=[26,6])}let a=Zi(t,e[0],c[0]),l=Zi(t,e[0]+e[1],c[1]),h=En(o,It(a,s.braco)),f=En(h,It(l,s.antebraco));if(r&&i>.001){let m=Hh(r.em,t,s),x=[m[0]+t*(r.dx??0),m[1]+(r.dy??0),m[2]+(r.dz??0)],g=ta(pi(h,o),It(r.ponta&&r.em==="testa"?[t,.25,.15]:r.ponta&&r.em==="pescoco"?[t,.7,.2]:qh(r.em,t),60),K(i,0,1));if(r.ponta){let M=Xh(r.em,t,s),T=M?[M[0]+t*(r.dx??0),M[1]+(r.dy??0),M[2]]:[...x],A=mi(o,T,s.braco,s.antebraco,g);for(let C=0;C<6;C++){let I=ia(pi(A.W,A.E)),y=pi(T,It(I,r.ponta));A=mi(o,y,s.braco,s.antebraco,g)}x[0]=A.W[0],x[1]=A.W[1],x[2]=A.W[2]}let b=mi(o,ta(f,x,K(i,0,1)),s.braco,s.antebraco,g);h=b.E,f=b.W}let u=Ss(o,s),d=Ss(h,s),p=Ss(f,s);return{S:u.p,E:d.p,W:p.p,dS:u.d,dE:d.d,dW:p.d,S3:o,E3:h,W3:f}},sa=(t,e,n,r,i)=>{let c=Math.hypot(t.W[0]-i[0],t.W[1]-i[1])<r.R*1.4&&(t.dW>.18*r.R||t.W[1]<r.hy-.78*r.R),a=e!==n?t.dE<-60?0:1:Math.max(t.dE,t.dS)>-26?1:0,l=c?2:e!==n?t.dW<-40?0:1:t.dW>-26||t.dE>-6?1:0;return{cima:a,baixo:l}};var As=1.45,gi=(t,e,n)=>[k(t.cx+t.s*e,t.cx+t.h*(t.meia+62),t.at),n],qn=(t,e=0)=>[k(t.S[0]-t.s*34,t.cx+t.h*(t.meia+74),t.at),t.S[1]+t.braco*.8+e],Yh=(t,e)=>K((Math.abs(t)-Math.PI/2)*-e,-.5,.5)*.5,kt={xicara:{nome:"gancho na al\xE7a: dois dedos na al\xE7a, polegar em cima",dedos:[.95,.95,1,1],polegar:.8,frente:26,dx:33,dy:4,postura:t=>qn(t)},copo:{nome:"cilindro: quatro dedos de um lado, polegar do outro",dedos:[.72,.76,.8,.84],polegar:.75,frente:32,dy:-6,postura:t=>qn(t)},garrafa:{nome:"cilindro, perto do ombro da garrafa",dedos:[.76,.8,.84,.88],polegar:.8,frente:32,dy:18,ang:(t,e)=>Yh(t,e),postura:t=>qn(t,8)},celular:{nome:"base do aparelho na palma, dedos na borda, polegar livre na tela",dedos:[.5,.56,.62,.7],polegar:.25,frente:34,dy:-24,ang:(t,e,n,r)=>-e*.1*(1-r.at)+r.h*.3*r.at,postura:t=>gi(t,34,t.shY+100)},livro:{nome:"aberto: a m\xE3o apoia a lombada por baixo, polegar na dobra",dedos:[.12,.1,.14,.3],polegar:.6,frente:30,dy:-40,ang:(t,e,n,r)=>r.h*.22*r.at,postura:t=>gi(t,44,t.shY+138),outra:t=>[-t.s*24*(1-t.at),26]},sacola:{nome:"gancho: dedos dobrados na al\xE7a, bra\xE7o reto, peso para baixo",dedos:[.96,.96,.96,.96],polegar:.7,palma:"corpo",frente:42,dy:10},chaves:{nome:"pin\xE7a lateral: a chave entre o polegar e o lado do indicador",dedos:[.82,.95,1,1],polegar:.75,frente:44,dy:-8,postura:t=>qn(t)},caneta:{nome:"trip\xE9: polegar, indicador e m\xE9dio; anelar e mindinho recolhidos",dedos:[.5,.62,.9,.95],polegar:.75,frente:46,dy:-18,ang:(t,e)=>e*.62,postura:t=>qn(t,10)},microfone:{nome:"no meio do cabo, longe da tela, inclinado para a boca",dedos:[.86,.9,.94,.96],polegar:.85,frente:32,ang:(t,e,n,r)=>{let i=[r.cab[0]+r.h*r.R*.5*r.at,r.cab[1]+r.R*.56];return K(Math.atan2(n[0]-i[0],n[1]-i[1]),-.75,.75)},postura:t=>[k(t.cab[0]+t.s*74,t.cab[0]+t.h*(t.R+62),t.at),t.cab[1]+t.R*k(2.3,1.95,t.at)]},folha:{nome:"pin\xE7a na borda: polegar na frente, dedos esticados atr\xE1s",dedos:[.22,.26,.34,.45],polegar:.55,frente:40,dx:-8,dy:-48,ang:(t,e,n,r)=>r.h*.22*r.at,postura:t=>gi(t,50,t.shY+152),outra:t=>[-t.s*24*(1-t.at),62]},pao:{nome:"embaixo e em volta, perto da boca",dedos:[.55,.6,.64,.7],polegar:.5,frente:46,dy:-8,postura:t=>gi(t,46,t.shY+64)},moeda:{nome:"pin\xE7a de ponta: s\xF3 polegar e indicador",dedos:[.5,.34,.3,.34],polegar:.8,frente:56,dy:-14,postura:t=>qn(t,-20)},guardaChuva:{nome:"cilindro na altura do peito, cabo de p\xE9 ao lado da cabe\xE7a, pano por cima dela",dedos:[.92,.95,.97,1],polegar:.9,frente:30,ang:(t,e,n,r)=>K((n[0]-r.cab[0])/560,-.2,.2),postura:t=>[k(t.S[0]+t.s*14,t.cab[0]+t.h*(t.R+34),t.at),t.shY+84]},controle:{nome:"duas m\xE3os nas pontas, polegares em cima",dedos:[.72,.8,.86,.9],polegar:.35,frente:34,dx:40,dy:0,postura:t=>gi(t,62,t.shY+150),outra:t=>[-t.s*34*(1-t.at),2]},lupa:{nome:"cabo na m\xE3o e indicador esticado, lente na altura do olho",dedos:[.45,.88,.94,.97],polegar:.75,frente:32,dy:12,ang:(t,e)=>-e*.28,postura:t=>[k(t.cx+t.s*64,t.cx+t.h*(t.meia+96),t.at),t.shY+k(138,96,t.at)]},vassoura:{nome:"duas m\xE3os no cabo: uma perto da ponta, a outra uns 40 cm abaixo",dedos:[.93,.95,.97,1],polegar:.9,frente:30,ang:(t,e,n,r)=>{let i=k(r.cx+r.s*168,r.cx+r.h*215,r.at);return Math.atan2(i-n[0],r.chao-n[1])},postura:t=>[k(t.cx+t.s*52,t.cx+t.h*(t.meia+36),t.at),t.shY+82],outra:()=>[0,92]}},oa=t=>!!t&&!!kt[t]?.postura,Ji=(t,e)=>e.at>.3?t*e.h<-.6?-e.h:e.h:Math.abs(t)>.12?Math.sign(t):-e.s,bi=(t,e,n,r)=>{let i=kt[t],s=ce(e,i.frente,n),o=Math.sin(n),c=Ji(o,r),a=[s[0]+(i.dx??0)*c,s[1]+(i.dy??0)];return{C:a,ang:i.ang?i.ang(n,c,a,r):0}},Ts=(t,e,n)=>{let r=Math.cos(e),i=Math.sin(e),s=n[0]*As,o=n[1]*As;return[t[0]+s*r+o*i,t[1]+o*r-s*i]},Es=(t,e,n,r,i,s,o={})=>{let c=o.at??0,a=(m,x)=>Ts(n,r,[m,x]),l=m=>m.map(([x,g])=>a(x,g)),h=k(1,.3,c);if(e==="celular"){let m=13*h+2,x=(b,M,T)=>G(b,M,Math.min(6,m*.6),6,0,5,T,T+90),g=m-Math.min(6,m*.6);if(P(t,l([...x(g,-24,270),...x(g,24,0),...x(-g,24,90),...x(-g,-24,180)]),o.cor??"#2b2f3a",s,{rim:3}),c<.6){let b=a(-i*(g-3),-22);t.poly(G(b[0],b[1],7*h,7),"#0d1017",0),t.poly(G(b[0],b[1],3*h,3),"#7fb6e6",0)}return}if(e==="livro"){let m=o.cor??"#c5283d",x=40*k(1,.42,c),g=5*(1-c)+3;for(let b of[-1,1])P(t,l([[0,-30],[b*x,-30-g],[b*x,28-g],[0,30]]),b>0?m:X(m,[.9,.88,.92]),s,{rim:2.5});for(let b of[-1,1])v(t,l([[b*3,-31],[b*(x-1),-32-g]]),4,"#f8f4ea");v(t,l([[0,-30],[0,30]]),5,X(m,[.66,.6,.68])),c<.5&&v(t,l([[i*12,-14],[i*30,-15]]),3.5,"#f8e2b0");return}if(e==="folha"){let m=32*k(1,.4,c);P(t,l([[-m,-42],[m,-42],[m,42],[-m,42]]),o.cor??"#fbf8f0",s,{rim:2});for(let x=0;x<4;x++)v(t,l([[-m*.7,-26+x*13],[m*(x===3?.1:.7),-26+x*13]]),2,"#b9c0cc");return}if(e==="xicara"){let m=o.cor??"#f4f1ea";v(t,l(G(-i*21,-8,11,12,0,24)),7,X(m,[.78,.78,.86])),v(t,l(G(-i*21,-8,11,12,0,24)),4,X(m,[.93,.93,.96])),P(t,l([[-19,-26],[19,-26],[17,10],...F([14,15],[0,18],[-14,15],4),[-17,10]]),m,s,{rim:2.5}),t.poly(l(G(0,-26,19,4.5)),"#5a3420",0);for(let x=0;x<2;x++){let g=((o.fase??0)*.7+x/2)%1;t.g.save(),t.g.globalAlpha=.5*(1-g),v(t,l(F([-4+x*8,-32-g*30],[2+x*8,-42-g*30],[-4+x*8,-52-g*30],5)),4,"#ffffff"),t.g.restore()}return}if(e==="chaves"){let m=(g,b)=>{let M=a(...g),T=a(...b);v(t,[M,T],6,"#b98a1e"),v(t,[M,T],3.4,"#e6bd4a")},x=Math.sin((o.fase??0)*6)*3;m([-i*6,0],[i*22,0]),m([i*14,1],[i*14,6]),m([i*20,1],[i*20,6]),v(t,l(G(-i*8,9,8,8,0,18)),3.4,"#8a93a3"),m([-i*11,16],[-i*14+x,38]),m([-i*6,16],[-i*2+x,36]);return}if(e==="vassoura"){let m=o.chao?(o.chao-n[1])/(As*Math.max(.4,Math.cos(r))):170,x=m-44;v(t,l([[0,-34],[0,x+6]]),11,"#8a5a2e"),v(t,l([[-1,-34],[-1,x+6]]),5,"#b98350"),P(t,l([[-12,x],[12,x],[26,m],[-26,m]]),o.cor??"#e9c46a",s,{rim:2.5}),v(t,l([[-14,x+7],[14,x+7]]),4,"#c5283d");for(let g=-2;g<=2;g++)v(t,l([[g*5,x+12],[g*10,m-3]]),2,"#b8933a");return}if(e==="guardaChuva"){let m=o.cor??"#c5283d";v(t,l([[0,14],[0,-250]]),8,"#3b3f52"),v(t,l(F([0,14],[0,30],[-i*12,28],6)),9,"#8a5a2e"),P(t,l([[-96,-220],...F([-64,-276],[0,-294],[64,-276],12),[96,-220],...F([64,-230],[48,-216],[32,-230],3),...F([16,-220],[0,-232],[-16,-220],3),...F([-32,-230],[-48,-216],[-64,-230],3)]),m,s,{rim:4});for(let x of[-32,0,32])v(t,l(F([x,-227],[x*.8,-262],[0,-286],6)),2.5,X(m,[.72,.68,.76]));return}let f=t,[u,d]=t.P(n[0],n[1]),p=f.rot;f.rot=null,t.g.save(),t.g.translate(u,d),t.g.rotate(-r),t.g.translate(-u,-d),ci(t,e,[u,d-22],0,-i,s,o.cor,o.fase??0),t.g.restore(),f.rot=p};var Xe=.00205;var ji={x:0,y:0,z:0,giro:0,torcao:0,frente:0,lado:0,cabGiro:0,cabFrente:0,cabLado:0,lx:24,ly:-274,lz:18,rx:24,ry:-274,rz:18,lPunho:.3,rPunho:.3,lPalma:0,rPalma:0,lAponta:0,rAponta:0,lTam:1,rTam:1,lQuebra:0,rQuebra:0,peL:0,peR:0,lAbre:46,rAbre:46,lFrente:0,rFrente:0,lSobe:0,rSobe:0,pisca:0,olho:1,olhaX:0,olhaY:0,sobrDentro:0,sobrFora:0,sobrSobe:-3,sorriso:.6,boca:0,dentes:0},Pn=t=>t*t*(3-2*t);var Gt=t=>{let e=[...t].sort((i,s)=>i[0]-s[0]||i[1]-s[1]),n=(i,s,o)=>(s[0]-i[0])*(o[1]-i[1])-(s[1]-i[1])*(o[0]-i[0]),r=i=>{let s=[];for(let o of i){for(;s.length>1&&n(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return s.pop(),s};return[...r(e),...r(e.reverse())]},Cn=(t,e,n,r,i=28)=>Array.from({length:i},(s,o)=>[t+Math.cos(o/i*2*Math.PI)*n,e+Math.sin(o/i*2*Math.PI)*r]);var Zh=(t,e)=>{let n=Math.abs(t),r=(i,s)=>s*(1-Math.abs((t/i%2+2)%2-1));return e==="cachos"?n<52?30:n<78?k(30,-6,Pn((n-52)/26)):n<112?k(-6,-36,Pn((n-92)/20<0?0:(n-92)/20)):-40:e==="coque"?n<60?k(40,26,(n/60)**2):n<84?k(26,-6,Pn((n-60)/24)):n<104?-4:n<124?k(-4,-34,Pn((n-104)/20)):-36:n<58?27+r(17,11):n<70?k(27,-4,Pn((n-58)/12)):n<84?k(-4,-22,(n-70)/14):n<100?k(-22,-6,Pn((n-84)/16)):n<116?k(-6,-44,Pn((n-100)/16)):-46-r(13,8)},e1=(()=>{let e=[];for(let n=0;n<135;n++){let r=1-(n+.5)/135*2,i=n*137.508%360-180,s=Math.asin(r)*180/Math.PI,o=Math.abs(Math.sin(n*12.9898)*43758.5453)%1;s>=Zh(i,"cachos")+(Math.abs(i)<60?13:5)&&e.push({la:s,lo:i,r:15.5+4.5*o,v:o*360})}return e})();var Rn=(t=0,e=0,n=0)=>new We(t,e,n);var At=(t,e)=>{let n=Math.cos(t.luz),r=Math.sin(t.luz),i=[],s=[],o=[];for(let c of e){let a=c.map(([l,h])=>[t.pj(l),h]);for(let l=0;l<a.length-1;l++){let h=(f,u)=>Gt([a[l],a[l+1]].flatMap(([d,p])=>Cn(d.x+n*u*p*d.k,d.y+r*u*p*d.k,p*f*d.k,p*f*d.k,18)));i.push(h(1,0)),s.push(h(.9,.34)),o.push(h(.34,.52))}}return{pol:i,claro:s,brilho:o}},Ft=t=>{let e=new Path2D;for(let n of t)n.forEach(([r,i],s)=>s?e.lineTo(r,i):e.moveTo(r,i)),e.closePath();return e},tn=(t,e,n,r,i)=>{let s=t.g.createRadialGradient(e.x,e.y,n*e.k,e.x,e.y,r*e.k);return s.addColorStop(0,i+"00"),s.addColorStop(1,i+"ff"),s},en=(t,e,n={})=>{let{g:r,K:i}=t,s=(n.fio??2.6)*i,o=Ft(e.flatMap(c=>c.pol));r.save(),r.lineJoin="round",r.lineCap="round",n.sombra!==!1&&(r.save(),r.shadowColor="rgba(14,10,30,0.34)",r.shadowBlur=11,r.shadowOffsetY=6,r.fillStyle=Ze(e[0].cor),r.fill(o),r.restore());for(let c of e)r.strokeStyle=c.fio0??(n.parte?c.some:void 0)??Ze(c.cor),r.lineWidth=s*2,r.stroke(Ft(c.pol));e.sort((c,a)=>a.d-c.d).forEach((c,a)=>{let l=Ft(c.pol);a&&(r.strokeStyle=c.some??Ze(c.cor),r.lineWidth=s*1.7*(c.fio??1),r.stroke(l)),r.fillStyle=ht(c.cor),r.fill(l),r.save(),r.clip(l),r.fillStyle=c.cor,r.fill(Ft(c.claro)),r.globalAlpha=.2,r.fillStyle=Pe(c.cor,"#fff3df",.75),r.fill(Ft(c.brilho)),r.globalAlpha=1,r.fillStyle=un(r),r.fill(l),c.enfeite?.(),r.restore(),c.depois?.()}),r.restore()},Yn=(t,e,n)=>{let r=At(t,[e]),i=At(t,[n]);return{pol:r.pol,claro:[...r.claro,...i.claro],brilho:[...r.brilho,...i.brilho]}},ge=(t,e,n,r,i=0)=>{let s=t.clone().lerp(e,n);return r?s.addScaledVector(r,i*Xe):s},qe=(t,e)=>{let n=t.pj(e);return[n.x,n.y]},Jh=[39,43,40,32],Ps=(t,e,n,r,i,s,o,c,a={})=>{let l=e.anat.musculo??.4,h=i?1:-1,f=e.anat.fem?.88:1,u=r.ombro[i],d=r.cotovelo[i],p=r.punho[i],m=(i?n.rTam:n.lTam)*(e.anat.fem?1:1.06),x=d.clone().sub(u.clone().lerp(p,.5));x.lengthSq()<1e-7&&x.copy(r.peito.Z).negate(),x.normalize();let g=(m-1)*.5+1,b=t.pj(u).d,M=t.pj(d).d,T=t.pj(p).d,A=t.cor(s,(b+M)/2,!o),C=t.cor(s,(M+T)/2,!o),I=Ze(C),y=(ye,Fe)=>(ye+Fe*l)*f,U=[o?[ge(u,d,0),y(22,8)]:[ge(u,d,.1),y(18,6)],[ge(u,d,.2,x,1),y(23,8)],[ge(u,d,.48,x,-3*l),y(20,8)],[ge(u,d,.78),y(16.5,4)],[d.clone(),y(16,2.5)]],H=[[d.clone(),y(16,2.5)],[ge(d,p,.16,x,2.5),y(18.5,5)],[ge(d,p,.34,x,2),y(18.5,5.5)],[ge(d,p,.6),y(15.5,3)*k(1,g,.5)],[ge(d,p,.86),y(12.2,1.4)*g],[p.clone(),y(11.8,1)*g]],q=i?n.rPalma:n.lPalma,W=K(i?n.rPunho:n.lPunho,0,1.1)**1.4,Y=i?n.rAponta:n.lAponta,ne=oe(i?n.rQuebra:n.lQuebra),Z=p.clone().sub(d).normalize(),O=a.n?a.n.clone():Rn().addScaledVector(r.peito.X,-h*(1-q)).addScaledVector(r.peito.Y,-q).addScaledVector(r.peito.Z,-.12*(1-q));O.addScaledVector(Z,-O.dot(Z)).normalize();let R=Z.clone().multiplyScalar(Math.cos(ne)).addScaledVector(O,Math.sin(ne)),L=O.clone().multiplyScalar(Math.cos(ne)).addScaledVector(Z,-Math.sin(ne)),E=R.clone().cross(L).multiplyScalar(-h),_=(ye,Fe,Be)=>p.clone().addScaledVector(R,ye*m*Xe).addScaledVector(E,Fe*m*Xe).addScaledVector(L,Be*m*Xe),w=ye=>ye*m,z=[p.clone(),y(11.8,1)*g],J=[[z,[_(13,7,0),w(10.5)],[_(38,13.5,0),w(8.4)]],[z,[_(13,-7,0),w(10.5)],[_(36,-13.5,0),w(8)]],[[_(13,7,0),w(10.5)],[_(13,-7,0),w(10.5)]],[[_(24,8,0),w(9.5)],[_(24,-8,0),w(9.5)]],[[_(38,13.5,0),w(8.4)],[_(39,4,-1),w(8.6)],[_(36,-13.5,0),w(8)]],[[_(8,8,3),w(9)],[_(22,14,5),w(9.5)]]],te=t.pj(_(38,0,0)),j=t.pj(d),pe=Math.hypot(te.x-j.x,te.y-j.y)/t.K,Se=t.g.createLinearGradient(j.x,j.y,te.x+.01,te.y+.01);Se.addColorStop(0,I+"00"),Se.addColorStop(.24,I+"ff"),Se.addColorStop(.86,I+"ff"),Se.addColorStop(1,I+Math.round(255*K(1.5-pe/70,0,1)).toString(16).padStart(2,"0"));let de=L.dot(t.olho.clone().sub(p).normalize())<0,se=(ye,Fe)=>{t.g.save(),t.g.globalAlpha=ye,Fe(),t.g.restore()},me=K((u.distanceTo(p)/(u.distanceTo(d)+d.distanceTo(p)||1)-.88)*9,0,1),Te=ye=>{t.g.save(),t.g.shadowColor="#ffcf4a",t.g.shadowBlur=12*t.K,v(t.p,ye.map(Fe=>qe(t,Fe)),3.5*t.K,"#ffcf4a"),t.g.restore()},Me=[{d:(b+M)/2,cor:A,...Yn(t,U,[H[0],H[1]]),depois:c,fio0:a.solto?(()=>{let ye=t.pj(u),Fe=t.pj(ge(u,d,.5)),Be=t.g.createLinearGradient(ye.x,ye.y,Fe.x+.01,Fe.y);return Be.addColorStop(0,Ze(A)+"00"),Be.addColorStop(.45,Ze(A)+"00"),Be.addColorStop(.9,Ze(A)+"ff"),Be})():void 0,some:tn(t,t.pj(d),14+12*me,30+26*me,Ze(A)),enfeite:()=>{o&&Te([ge(u,d,.16),ge(u,d,.86)]),l>.3&&!o&&se(.5*l,()=>v(t.p,[qe(t,ge(u,d,.3,x,8)),qe(t,ge(u,d,.62,x,13))],2.6*t.K,Ze(A)))}},{d:(M+Math.min(T,te.d))/2,cor:C,...(()=>{let ye=At(t,[H,...J]),Fe=At(t,[[U[3],U[4]]]);return{pol:ye.pol,claro:[...ye.claro,...Fe.claro],brilho:[...ye.brilho,...Fe.brilho]}})(),some:Se,enfeite:()=>{if(o&&Te([ge(d,p,.14),ge(d,p,.84)]),l>.3&&!o&&se(.45*l,()=>v(t.p,[qe(t,ge(d,p,.14,x,-5)),qe(t,ge(d,p,.32,x,-2)),qe(t,ge(d,p,.5,x,1))],2.4*t.K,I)),de)for(let ye of[9.2,0,-9])v(t.p,[qe(t,_(40,ye,-6)),qe(t,_(33,ye*.96,-7))],2*t.K*m,ht(C));else v(t.p,[qe(t,_(34,6,8)),qe(t,_(22,1,9)),qe(t,_(10,3,9))],2*t.K*m,ht(C))}}];for(let ye=0;ye<4;ye++){let Fe=a.dedos?a.dedos[ye]:ye?W:W*(1-Y),Be=13.8-ye*9.2,nt=oe(Be/13.8*11*(1-Fe)),zt=Jh[ye],on=R.clone().multiplyScalar(Math.cos(nt)).addScaledVector(E,Math.sin(nt)),Vt=oe(k(7+ye*3,80,Fe)),an=Vt+oe(k(12+ye*3,106,Fe)),br=an+oe(k(8,62,Fe)),yn=(Zt,Pi,On)=>Zt.clone().addScaledVector(on,Math.cos(Pi)*On*m*Xe).addScaledVector(L,Math.sin(Pi)*On*m*Xe),it=_(ye===3?35:38.5,Be,0),Ye=yn(it,Vt,zt*.45),we=yn(Ye,an,zt*.31),Tt=yn(we,br,zt*.2),cn=ye===3?.88:1;Me.push({d:(t.pj(Ye).d+t.pj(we).d)/2-.003,cor:C,fio:.62,...At(t,[[[it,w(7.4*cn)],[Ye,w(6.9*cn)],[we,w(6.1*cn)],[Tt,w(5*cn)]]]),some:Fe>.6?void 0:tn(t,t.pj(it),5*m,15*m,I)})}let Ce=(ye,Fe)=>{let Be=a.polegar??W;return _(k(ye[0],Fe[0],Be),k(ye[1],Fe[1],Be),k(ye[2],Fe[2],Be))},rt=Ce([23,22,8],[21,21,14]),ke=Ce([37,29,10],[33,11,24]),tt=Ce([48,31,10],[35,-3,25]);return Me.push({d:t.pj(ke).d-.006,cor:C,fio:.75,...At(t,[[[_(11,11,5),w(9.2)],[rt,w(8.2)],[ke,w(7.2)],[tt,w(5.8)]]]),some:tn(t,t.pj(_(12,11,5)),9*m,19*m,I)}),{d:Math.min((b+M)/2,(M+T)/2,te.d+.02),dBraco:(b+M)/2,pinta:(ye=0)=>en(t,ye===1?Me.slice(0,1):ye===2?Me.slice(1):Me,{parte:ye>0})}},aa=(t,e,n)=>{let r=t.anat.musculo??.4,i=t.anat.fem?.86:1,s=e.ombro[n],o=e.cotovelo[n],c=n?1:-1;return[[s.clone().addScaledVector(e.peito.X,-c*12*Xe).addScaledVector(e.peito.Y,-4*Xe),(27+6*r)*i],[ge(s,o,.12),(27+8*r)*i],[ge(s,o,.3),(26.5+8*r)*i],[ge(s,o,.5),(26+7*r)*i]]},Cs=(t,e,n,r)=>{let i=e.anat.musculo??.4,s=e.anat.fem?.88:1,o=n.ombro[r],c=n.cotovelo[r],a=aa(e,n,r),l=t.pj(o),h=t.cor(e.shirt,(l.d+t.pj(c).d)/2),f=c.clone().sub(o).normalize(),{g:u,K:d}=t,p=o.clone().addScaledVector(n.peito.X,(r?-1:1)*34*Xe),m=t.pj(o.clone().addScaledVector(n.peito.X,(r?-1:1)*26*Xe).addScaledVector(n.peito.Y,10*Xe)),x=ge(o,c,.54),g=f.clone().cross(Math.abs(f.y)<.9?Rn(0,1):Rn(1)).normalize(),b=f.clone().cross(g),M=a[3][1]+1,T=t.olho.clone().sub(x).normalize(),A=Math.atan2(T.dot(b),T.dot(g)),C=Y=>qe(t,x.clone().addScaledVector(g,Math.cos(Y)*M*Xe).addScaledVector(b,Math.sin(Y)*M*Xe)),I=Array.from({length:26},(Y,ne)=>C(ne/26*Math.PI*2)),y=T.dot(f)>.02,U=At(t,[a.slice(0,3)]),H=At(t,[[[p,a[0][1]],a[0]],a.slice(2)]),q=t.pj(a[2][0]),W=Ft([...U.pol,Gt([...Cn(q.x,q.y,a[2][1]*q.k,a[2][1]*q.k,18),...I])]);if(u.save(),u.lineJoin="round",u.strokeStyle=tn(t,m,40,68,Ze(h)),u.lineWidth=4.6*d,u.stroke(W),u.fillStyle=ht(h),u.fill(W),u.clip(W),u.fillStyle=h,u.fill(Ft([...U.claro,...H.claro])),u.fillStyle=un(u),u.fill(W),y||v(t.p,Array.from({length:19},(Y,ne)=>C(A+(ne/9-1)*1.5)),2.2*d,Ze(h)),u.restore(),y){let Y=Ft([I]);u.save(),u.strokeStyle=Ze(h),u.lineWidth=2.2*d,u.fillStyle=X(ht(h),[.7,.7,.76]),u.fill(Y),u.stroke(Y),u.restore();let ne=t.cor(e.skin,(l.d+t.pj(c).d)/2,!0);en(t,[{d:0,cor:ne,...At(t,[[[ge(o,c,.52),(19.5+7*i)*s],[ge(o,c,.78),(16.5+4*i)*s],[c.clone(),(16+2.5*i)*s]]])}],{sombra:!1})}},Rs=(t,e,n,r,i)=>{let s=e.anat.musculo??.4,o=r.quadril[i],c=r.joelho[i],a=r.torn[i],l=!!(e.shorts||e.skirt),h=t.pj(o).d,f=t.pj(c).d,u=t.pj(a).d,d=o.clone().lerp(a,.5).sub(c);d.length()<.02&&d.copy(r.bacia.Z).negate(),d.normalize();let p=l?t.cor(e.skin,(h+f)/2,!0):t.cor(e.pants,(h+f)/2),m=l?t.cor(e.skin,(f+u)/2,!0):t.cor(e.pants,(f+u)/2),x=l?[[o.clone(),33+5*s],[ge(o,c,.3),32+6*s],[ge(o,c,.72),24+4*s],[c.clone(),20+2*s]]:[[o.clone(),38+4*s],[ge(o,c,.28),38+6*s],[ge(o,c,.7),31+4*s],[c.clone(),27+2*s]],g=l?[[c.clone(),20+2*s],[ge(c,a,.26,d,5),20+5*s],[ge(c,a,.45,d,4),18+4*s],[ge(c,a,.78),12.5+s],[a.clone(),12]]:[[c.clone(),27+2*s],[ge(c,a,.28,d,5),27+5*s],[ge(c,a,.6,d,2),24+2*s],[ge(c,a,.9),21+s]],b=(se,me,Te,Me)=>{t.g.fillStyle=Me,t.g.beginPath(),[se,me,Te].forEach((Ce,rt)=>{let ke=qe(t,Ce);rt?t.g.lineTo(...ke):t.g.moveTo(...ke)}),t.g.fill()},M=K((1-o.distanceTo(a)/Math.max(1e-6,o.distanceTo(c)+c.distanceTo(a)))*5,0,1),T=1-M,A=r.bacia.X,C=ht(p),I=ht(m),y=i?-1:1,U=[{d:(h+f)/2,cor:p,...Yn(t,x,[g[0],g[1]]),some:tn(t,t.pj(c),24+14*T,40+34*T,Ze(p)),enfeite:()=>{l||(M>.1&&(b(ge(o,c,1,d,30),ge(o,c,.7+.12*T,d,34),ge(o,c,.9,d,18-26*M),C),b(ge(o,c,.8,d,34),ge(o,c,.6,d,38),ge(o,c,.74,d,24-18*M),C)),b(ge(o,c,.02,A,y*36),ge(o,c,.17,A,y*38),ge(o,c,.05,A,y*14),C))}},{d:(f+u)/2,cor:m,...Yn(t,g,[x[2],x[3]]),some:tn(t,t.pj(c),24+14*T,40+34*T,Ze(m)),enfeite:()=>{if(l){s>.3&&(t.g.save(),t.g.globalAlpha=.4*s,v(t.p,[qe(t,ge(c,a,.2,d,-4)),qe(t,ge(c,a,.5,d,2))],2.4*t.K,Ze(m)),t.g.restore());return}M>.1&&b(ge(c,a,.02,d,30),ge(c,a,.2,d,32),ge(c,a,.08,d,16-22*M),I),b(ge(c,a,.92,A,y*26),ge(c,a,.78,A,y*26),ge(c,a,.87,A,y*4),I),b(ge(c,a,.82,A,-y*26),ge(c,a,.7,A,-y*26),ge(c,a,.77,A,-y*8),I)}}],H=oe(i?n.peR:n.peL),q=K(Math.max(i?n.rSobe:n.lSobe,n.y-10)/90,0,1),W=Rn(Math.sin(H),0,Math.cos(H)),Y=a.clone().sub(c).normalize();W.lerp(Y.addScaledVector(W,.75).normalize(),q*.85).normalize();let ne=Rn(Math.cos(H),0,-Math.sin(H)),Z=W.clone().cross(ne).normalize(),O=t.olho.clone().sub(a).normalize(),R=(se,me,Te)=>a.clone().addScaledVector(ne,se*Xe).addScaledVector(Z,me*Xe).addScaledVector(W,Te*Xe),L=se=>Array.from({length:24},(me,Te)=>{let Me=Te/24*Math.PI*2,Ce=Math.cos(Me);return qe(t,R(Math.sin(Me)*(Ce>0?29:23),se-30,22+Ce*51))}),E=t.cor(e.chinelo?e.shoes:e.sole,u),_=t.cor(e.shoes,u),w=t.cor(e.skin,u,!0),z=Z.dot(O)<-.1,J=(se,me,Te)=>{let Me=Ft([Gt([...L(se),...L(me)])]),Ce=t.g;Ce.save(),Ce.lineJoin="round",Ce.strokeStyle=Ze(Te),Ce.lineWidth=5*t.K,Ce.stroke(Me),Ce.fillStyle=z?Te:ht(Te),Ce.fill(Me),z||(Ce.fillStyle=Te,Ce.fill(Ft([L(me)]))),Ce.restore()},te=i?-1:1,j=(se,me,Te,Me)=>[R(se*te,me,Te),Me],pe=()=>({d:0,cor:w,...At(t,[[j(0,4,0,13),j(0,-13,-12,15)],[j(0,4,0,13),j(0,-7,20,13.5),j(7,-15,46,10),j(9,-20,66,7.5)],[j(0,-13,-12,15),j(-8,-19,42,9.5),j(-11,-22,56,6)],[j(7,-15,46,10),j(-8,-19,42,9.5)],[j(9,-20,66,7.5),j(-11,-22,56,6)]]),enfeite:()=>{for(let[se,me]of[[3,62],[-3,60],[-8,57]])v(t.p,[qe(t,R(se*te,-12,me-6)),qe(t,R(se*te*1.1,-20,me+8))],2*t.K,ht(w))}}),Se=()=>{if(e.chinelo){let se=e.descalco===i;if(se||J(0,9,E),z&&!se||(en(t,[pe()],{sombra:!1}),se||W.clone().addScaledVector(Z,.5).dot(O)<-.2))return;for(let me of[-25,25])v(t.p,[qe(t,R(me,-18,16)),qe(t,R(me*.5,2,34)),qe(t,R(4*te,-8,55))],6.5*t.K,_);return}J(0,9,E),!z&&en(t,[{d:0,cor:_,...At(t,[[j(0,5,-2,19),j(0,-9,-10,20)],[j(0,5,-2,19),j(0,-7,26,17),j(0,-13,48,16),j(0,-16,59,13)],[j(0,-9,-10,20),j(0,-13,48,16)]]),enfeite:()=>{for(let se of[14,25,36])v(t.p,[qe(t,R(-9,15-se*.42,se)),qe(t,R(9,15-se*.42,se))],3*t.K,"#f4f1ea")}}],{sombra:!1})},de=t.pj(R(0,0,30)).d<u-.07&&u<f-.1;return{d:Math.min((h+f)/2,(f+u)/2),frente:K((h-Math.min(f,u))/.3,0,1)*K((c.y-o.y+.24)/.2,0,1),pinta:()=>{if(de||Se(),en(t,U),de&&Se(),e.shorts&&!e.skirt){let se=At(t,[[[o.clone(),38+4*s],[ge(o,c,.3),38+6*s]]]),me=c.clone().sub(o).normalize(),Te=me.clone().cross(Math.abs(me.y)<.9?Rn(0,1):Rn(1)).normalize(),Me=me.clone().cross(Te),Ce=ge(o,c,.72),rt=t.pj(ge(o,c,.3)),ke=39+4*s,tt=Array.from({length:26},(nt,zt)=>qe(t,Ce.clone().addScaledVector(Te,Math.cos(zt/26*Math.PI*2)*ke*Xe).addScaledVector(Me,Math.sin(zt/26*Math.PI*2)*ke*Xe))),ye=Gt([...Cn(rt.x,rt.y,(38+6*s)*rt.k,(38+6*s)*rt.k,18),...tt]),Fe=Math.cos(t.luz)*11*t.K,Be=Math.sin(t.luz)*5*t.K;en(t,[{d:0,cor:t.cor(e.pants,(h+f)/2),pol:[...se.pol,ye],claro:[...se.claro,ye.map(([nt,zt])=>[nt+Fe,zt+Be])],brilho:[]}],{sombra:!1})}}}},Ki=t=>{let e=t.musculo??.4,n=[[14,74,50,0],[40,68+2*e,49,0],[68,65+3*e,47,1],[96,71+7*e,49,3],[126,82+11*e,52,5],[158,92+14*e,55+3*e,6],[190,97+14*e,54+3*e,4],[212,93+11*e,48,0],[230,74+8*e,42,-3],[242,52+8*e,37,-4],[249,38+4*e,31,-4]];return t.fem?n.map(([r,i,s,o])=>[r,i*(r<30?1.06:r<110?.9:.87),s*(r>140&&r<195?1.12:.95),o+(r>140&&r<195?5:0)]):n},Is=(t,e,n,r,i,s,o,c=!1)=>{let{g:a,K:l}=t,h=e.shirt,f=ht(h),u=(c?[]:[0,1]).map(I=>At(t,[aa(e,r,I)])),d=e.anat.musculo??.4,p=I=>{let y=0;return I.forEach((U,H)=>{let q=I[(H+1)%I.length];y+=U[0]*q[1]-q[0]*U[1]}),y<0?[...I].reverse():I},m=Ft([p(i),...u.flatMap(I=>I.pol.slice(0,1).map(p))]);a.save(),a.lineJoin="round",a.save(),a.shadowColor="rgba(14,10,30,0.34)",a.shadowBlur=12,a.shadowOffsetY=6,a.strokeStyle=Ze(h),a.lineWidth=5.2*l,a.stroke(m),a.restore(),a.fillStyle=f,a.fill(m),a.clip(m),a.save(),a.translate(Math.cos(t.luz)*22*l,Math.sin(t.luz)*13*l),a.fillStyle=h,a.fill(m),a.restore();let x=(I,y)=>{a.save(),a.globalAlpha=y,a.fillStyle=f,a.beginPath(),I.forEach((U,H)=>{let q=qe(t,s(...U));H?a.lineTo(...q):a.moveTo(...q)}),a.closePath(),a.fill(),a.restore()},g=(I,y,U,H)=>{a.save(),a.globalAlpha=H,v(t.p,I.map(q=>qe(t,s(...q))),y*l,U),a.restore()},b=K(o*1.6,0,1),M=K(-o*1.6,0,1);if(b>.05){for(let U of[-1,1])e.anat.busto===void 0&&x([[176,U*10,56],[168,U*44,50],[178,U*84,24],[160,U*76,30],[154,U*46,48],[162,U*18,54]],b*(.12+.6*d*d)),x([[78,U*70,14],[62,U*24,48],[54,U*70,14]],b*.5),x([[46,U*72,14],[36,U*36,46],[26,U*76,12]],b*.45);let y=e.anat.busto??0;if(y>0)for(let U of[-1,1])x([[158,U*12,60],[146,U*24,58],[142,U*42,54],[147,U*60,44],[160,U*70,30],[152,U*56,48],[149,U*40,56],[152,U*24,60]],b*(.35+.4*y)),x([[144,U*46,52],[112,U*44,48],[144,U*38,52]],b*.4*y),x([[186,U*78,20],[174,U*56,46],[180,U*78,20]],b*.5*y);y||g([[206,0,46],[170,0,56]],2.6,Ze(h),b*.5*d)}if(M>.05){for(let y of[-1,1])x([[204,y*30,-50],[172,y*26,-52],[148,y*56,-42],[166,y*48,-48]],M*.75),x([[78,y*70,-14],[64,y*18,-50],[50,y*70,-14]],M*.7);g([[190,0,-50],[120,0,-50],[50,0,-50]],3,f,M*.7)}let T=K(Math.abs(n.torcao)/45,0,1),A=Math.sign(n.torcao),C=o>0?1:-1;if(T>.1)for(let I of[0,1,2])x([[64+I*24,-A*C*66,24*C],[92+I*28,A*C*10,52*C],[72+I*25,-A*C*60,28*C]],T*.9);a.fillStyle=un(a),a.fill(m),a.restore()};var Ht=(t=0,e=0,n=0)=>new We(t,e,n),In=t=>t*t*(3-2*t),nn=(t,e={})=>{let n={magro:.15,robusto:.45,musculoso:1,gordo:.2},r={crianca:.05,pre:.15,idoso:.2},i=!!t.mulher||!!t.vestido||t.corpo==="gestante",s=t.mulher==="jovem"||t.idade==="crianca"||t.idade==="pre";return{...t,anat:{musculo:Math.min(n[t.corpo??""]??.4,r[t.idade??""]??1),fem:i,...i?{busto:s?0:t.idade==="idoso"?.5:.62}:{},...e}}},mn=(t,e,n)=>Ht(t[0]/n*Xe,-t[1]/n*Xe,e/n*Xe),Qi=(t,e=0,n=0)=>({g:t.p.g,p:t.p,K:1,luz:t.light,olho:Ht(0,0,1e4),cor:r=>t.cor(r),pj:r=>({x:r.x/Xe*t.lw,y:-r.y/Xe*t.lw+(r.z/Xe*t.lw-n)*e,k:t.lw,d:-r.z})}),Ls=t=>{let e=Math.cos(t.psi),n=Math.sin(t.psi),r=t.lean;return{o:Ht(),X:Ht(e*Math.cos(r),-e*Math.sin(r),-n),Y:Ht(Math.sin(r),Math.cos(r),0),Z:Ht(n,0,e)}},$i=(t,e={})=>({...t,...e}),jh={relaxed:{lPunho:.34},open:{lPunho:0},fist:{lPunho:1},hold:{lPunho:.92},point:{lPunho:1,lAponta:1}},ca=(t,e,n,r)=>{let i=e.clone().sub(t).normalize(),s=K(-n*i.dot(r.X)*1.6,0,1),o=In(K((i.y+.35)/.8,0,1)),c=oe(k(-52,78,o)-110*s);return Ht().addScaledVector(r.X,-n*Math.cos(c)).addScaledVector(r.Y,-.45*(1-Math.abs(i.y))).addScaledVector(r.Z,Math.sin(c))},Kh=(t,e,n,r,i,s,o)=>{let c=[[e.clone(),28+7*s],[ge(e,n,.25),28+7*s],[ge(e,n,.6),25+5*s],[n.clone(),22+3*s]],a=[[n.clone(),22+3*s],[ge(n,r,.25),23.5+5*s],[ge(n,r,.6),21+3*s],[ge(n,r,.86),18.5+s],[ge(n,r,.94),16+s]],l=Ze(i),h=t.pj(e),f=t.pj(n),u=t.g.createLinearGradient(h.x,h.y,f.x+.01,f.y),d=t.pj(n);u.addColorStop(0,l+"00"),u.addColorStop(.16,l+"00"),u.addColorStop(.4,l+"ff");let p=[{d:t.pj(n).d/2+h.d/2,cor:i,...Yn(t,c,[a[0],a[1]]),fio0:u,some:tn(t,d,24,50,l)},{d:(f.d+t.pj(r).d)/2-.001,cor:i,...Yn(t,a,[c[2],c[3]]),some:tn(t,d,24,50,l)}];en(t,o===1?p.slice(0,1):o===2?p.slice(1):p,{sombra:!1,parte:o===2})},la=(t,e)=>{let n=e.s>0?1:0,r=Qi(t),i=Ls(t),s=e.z??[0,0,16],o=t.L.anat,c=mn(e.S,s[0],t.lw),a=mn(e.E,s[1],t.lw),l=mn(e.W,s[2],t.lw),h=T=>[T,T],f={peito:i,ombro:h(c),cotovelo:h(a),punho:h(l)},u=jh[e.mao],d={...ji,lPunho:u.lPunho,rPunho:u.lPunho,lAponta:u.lAponta??0,rAponta:u.lAponta??0,lQuebra:e.quebra??0,rQuebra:e.quebra??0},p=e.pega,m=K(e.abre??0,0,1),x=K(e.forca??1,0,1),g=p?p.palma==="corpo"?Ht().addScaledVector(i.X,-e.s).addScaledVector(i.Z,-.35):Ht(0,-.12,-1):ca(a,l,e.s,i);p&&x<1&&g.normalize().lerp(ca(a,l,e.s,i).normalize(),1-x),e.quebra&&g.lerp(Ht(0,-1,0),Math.min(1,Math.abs(e.quebra)/45));let b=!!(t.L.tank||t.L.semCamisa),M=b||e.jaqueta||e.metal?void 0:()=>Cs(r,$i(t.L),f,n);Ps(r,$i(t.L),d,f,n,e.metal?"#8e98a8":t.L.skin,!!e.metal,M,{n:g,solto:!!t.L.semCamisa,...p?{dedos:p.dedos.map((T,A)=>k(u.lPunho,k(T,.08+.05*A,m),x)),polegar:k(u.lPunho,k(p.polegar,0,m),x)}:{}}).pinta(e.parte),e.jaqueta&&Kh(r,c,a,l,e.jaqueta,o.musculo??.4,e.parte)},ua=(t,e="relaxed",n=0,r=1)=>{let i={relaxed:70,open:83,fist:50,hold:52,point:83}[e],s=Math.abs(oe(n)),o=Math.hypot(t.W[0]-t.E[0],t.W[1]-t.E[1]),c=t.b3?t.b3.dW-t.b3.dE:0,a=k(i,14,Math.sin(Math.min(s,Math.PI/2)))*r*(o/(Math.hypot(o,c)||1));return[t.W[0]+(t.W[0]-t.E[0])/(o||1)*a,t.W[1]+(t.W[1]-t.E[1])/(o||1)*a]},Zn=t=>({s:t.s,h:t.t>=0?1:-1,at:t.longe===t.s?1-(1-Math.min(1,Math.abs(t.t)))**2.6:Math.min(1,Math.abs(t.t)),S:t.S,cab:t.cab,R:t.R,cx:t.cx,meia:t.meia,shY:t.shY,hipY:t.hipY,chao:t.chao,braco:t.a}),ha=t=>{let e=t.solto,n=Math.min(1,Math.abs(t.t)),r=t.t>=0?1:-1;if(t.prop&&oa(t.prop)){let s=kt[t.prop].postura(Zn(t));return[k(t.W[0],s[0],e),k(Math.min(t.W[1],t.S[1]+t.a*.95),s[1],e)]}if(t.prop==="sacola")return[t.S[0]+k(t.s*26,(t.W[0]-t.S[0])*.5+(t.longe===t.s?r*34:0),n),k(t.W[1],t.S[1]+(t.a+t.b)*.97,e)];if(!t.longe)return t.W;let i=e*In(K((n-.3)/.6,0,1));return t.longe===t.s?[t.W[0]+r*42*i,t.W[1]-12*i]:[t.W[0]-r*10*i,t.W[1]]},Ln=t=>{let e=Math.min(1,Math.abs(t.t)),n=t.t>=0?1:-1,r=t.costas?-1:1,i=t.longe?t.longe===t.s?-1:1:0,s=(t.a+t.b)*.985,o=In(K((t.meia+24-Math.abs(t.W[0]-t.cx))/48,0,1))*(t.W[1]>t.shY-30&&t.W[1]<t.hipY+70?1:0),c=In(K((t.R*1.5-Math.hypot(t.W[0]-t.cab[0],t.W[1]-t.cab[1]))/(t.R*.5),0,1)),a=i*34*e,l=Math.hypot(t.W[0]-t.S[0],t.W[1]-t.S[1]),h=l>s?s/l:1,f=[t.S[0]+(t.W[0]-t.S[0])*h,t.S[1]+(t.W[1]-t.S[1])*h],u=k(r*Math.max(14+80*o,80*c),a+i*12+r*30*c,e),d=Math.sqrt(Math.max(0,s*s-(l*h)**2)),p=a+K(u-a,-d,d),m=In(K((t.shY+30-f[1])/150,0,1)),x=k(.6,1,m),g=k(1,.3,m),b=k(-.5,.25,m),M=[t.s*x*(1-e)+n*b*e,g,r*b*(1-e)+i*x*.6*e],T=mi([t.S[0],t.S[1],a],[f[0],f[1],p],t.a,t.b,M),A=[T.E[0],T.E[1]],C=(y,U,H)=>Math.hypot(U[0]-y[0],U[1]-y[1])<5?H:Math.atan2(U[0]-y[0],U[1]-y[1]),I=C(t.S,A,0);return{S0:t.S,E:A,W:f,ua:I,fa:C(A,f,I),b3:{S:t.S,E:A,W:f,dS:a,dE:T.E[2],dW:p,S3:[t.S[0],t.S[1],a],E3:T.E,W3:[f[0],f[1],p]}}},da=(t,e,n,r,i,s)=>{let o=t.b3.dW,c=Math.hypot(t.W[0]-i[0],t.W[1]-i[1])<s*1.45;return r?e===n?{cima:0,baixo:0}:{cima:1,baixo:o<-30?0:1}:e===n?o>8?{cima:0,baixo:c?2:1}:{cima:0,baixo:0}:{cima:1,baixo:c?2:1}},fa=Object.keys(kt),Ns=(t,e,n)=>{let r=[e[0]-(n.t>=0?1:-1)*30,e[1]],i=Zn(n);for(let s=0;s<12;s++){let o=Ln({...n,W:r}),c=bi(t,r,o.fa,i).C;r=[r[0]+(e[0]-c[0])*.7,r[1]+(e[1]-c[1])*.7]}return r},pa=(t,e)=>{let n=e.s>0?1:0,r=e.z??[0,0,0],i=t.L.calcado??(t.L.chinelo?"chinelo":"tenis"),s=Qi(t,.1,r[2]),o=t.lw,c=[e.A[0],e.chao-34*o],a=f=>[f,f],l={bacia:Ls(t),quadril:a(mn(e.H,r[0],o)),joelho:a(mn(e.K,r[1],o)),torn:a(mn(c,r[2],o))},h=$i(t.L,{skirt:t.L.skirt||t.L.vestido,chinelo:i==="chinelo"||i==="sandalia"||i==="descalco",descalco:i==="descalco"?n:void 0});Rs(s,h,{...ji,peL:e.pe,peR:e.pe,lSobe:e.ar,rSobe:e.ar},l,n).pinta()},ma=(t,e)=>t<68?k(e.hw,e.ww,In(K((t-14)/54,0,1))):k(e.ww,e.sw,In(K((t-68)/80,0,1))),ga=(t,e)=>(n,r,i)=>{let s=e.hipY-n*e.kT,o=ma(n,e),c=Math.cos(t.psi),a=Math.sin(t.psi);return mn([e.eixo(s)+r*o*c+i*a,s],-r*o*a+i*c,t.lw)},er=t=>!t.anat?.fem||t.mulher==="jovem"||t.idade==="crianca"||t.idade==="pre"?0:t.anat.busto??.6,ba=(t,e)=>{let n=Math.cos(t.psi),r=Math.sin(t.psi),i=Ki(t.L.anat).map(([c,a,l,h])=>{let f=e.hipY-c*e.kT,u=e.eixo(f)+h*r,d=Math.hypot(a*ma(c,e)*n,l*(t.L.anat.fem&&c>120?.88:1)*k(1,e.ww,.6)*r);return[f,u-d,u+d]}),s=er(t.L);s>0&&i.forEach((c,a)=>{let l=Ki(t.L.anat)[a][0],h=s*19*t.lw*Math.exp(-(((l-160)/(l>160?34:46))**2));r>0?c[2]+=h*r:c[1]+=h*r});let o=c=>{let a=[];for(let h=0;h<i.length-1;h++){let f=[i[Math.max(0,h-1)],i[h],i[h+1],i[Math.min(i.length-1,h+2)]];for(let u=0;u<5;u++){let d=u/5,p=(m,x,g,b)=>.5*(2*x+(g-m)*d+(2*m-5*x+4*g-b)*d*d+(3*x-m-3*g+b)*d**3);a.push([p(f[0][c],f[1][c],f[2][c],f[3][c]),p(f[0][0],f[1][0],f[2][0],f[3][0])])}}let l=i[i.length-1];return a.push([l[c],l[0]]),a};return[...o(1),...o(2).reverse()]},tr=(t,e,n,r,i,s)=>{let o=a=>mn(a,0,t.lw),c={peito:Ls(t),ombro:r.map(o),cotovelo:i.map(o)};Is(Qi(t),$i(t.L,{shirt:s,anat:t.L.anat.fem?{...t.L.anat,busto:er(t.L)}:t.L.anat}),ji,c,n,ga(t,e),Math.cos(t.psi),!0)},xa=(t,e,n,r)=>{let i=Qi(t),s=i.pj(ga(t,e)(243,0,6)),o=t.L.anat,c=o.musculo??.4,a=o.fem?.82:1,l=Math.sin(t.psi),h=Math.abs(l),f=t.lw,u=t.L.skin,d=k(s.x,n[0]-l*3,.75),p=37*(o.fem?.9:1)*k(1,e.sw,.6)*(1-.24*h),m=Cn(d,s.y,p,16,30),x=[n[0]-l*5,n[1]+r*.62],g=(25+4*c)*a*f*(1-.04*h),b=(26.5+6*c)*a*f*(1-.04*h),M=s.y-4,T=q=>[[x[0]+q*g,x[1]],[k(x[0],d,.5)+q*k(g,b,.35),k(x[1],M,.55)],[d+q*b,M-5],[d+q*Math.min(p,b+5),M+3]],A=T(1),C=T(-1).reverse(),I=Cn(d,s.y,p,16,30).filter(q=>q[1]>=s.y).sort((q,W)=>W[0]-q[0]),y=[...A,...I,...C],U=Math.cos(t.light)*9,H=Math.sin(t.light)*5;return en(i,[{d:0,cor:u,pol:[y],claro:[y.map(([q,W])=>[q+U,W+H])],brilho:[],enfeite:()=>{i.g.fillStyle=ht(u),i.g.beginPath(),i.g.ellipse(n[0]+l*6,n[1]+r*.78,r*.66,r*.5,0,0,7),i.g.fill()}}],{sombra:!1}),m};var jn=(t,e)=>e?180-62*t:62*t,Ds=["animeEspetado","animeChama","animeFranja","animeGoku"],Os=(t,e)=>!Ds.includes(t)||!!e,gn=(t,e)=>1-Math.abs((t/e%2+2)%2-1),Jn=t=>{let e=K(t,0,1);return e*e*(3-2*e)},_a=(t,e)=>{let n=Math.abs((t+540)%360-180),r=n<104?-8:k(-8,-42-5*gn(n,11),Jn((n-100)/26)),i=e==="coque"?k(52,12,(n/74)**1.6):e==="espetado"||Ds.includes(e)?24+18*gn(t+4,15):e==="curto"?27+11*gn(t,13):e==="franja"||e==="chanel"?15+2.5*gn(t,12):e==="lisoLongo"?k(46,20,Jn(n/60)):e==="degrade"?30:e==="cachos"||e==="cacheado"||e==="blackPower"?23+9*gn(t,16):27;return n<62?i:n<80?k(i,-12,Jn((n-62)/18)):n<92?e==="coque"||e==="rabo"||e==="coqueAlto"?-8:-15:r},nr=(()=>{let e=[];for(let n=0;n<135;n++)e.push({la:Math.asin(1-(n+.5)/135*2)*180/Math.PI,lo:n*137.508%360-180,h:Math.abs(Math.sin(n*12.9898)*43758.5453)%1});return e})(),Us=(t,e,n,r,i,s,o,c,a,l)=>{let h=jn(s,o),f=e.hairStyle,u=e.hair,d=t.g,p=l==="frente",m=parseInt(u.slice(1,3),16)+parseInt(u.slice(3,5),16)+parseInt(u.slice(5,7),16)<170,x=m?Pe(u,"#ffffff",.17):X(u,[.8,.79,.84]),g=X(u,[.82,.82,.9]),b=(O,R,L=1)=>{let E=oe(O),_=oe(R+h);return{x:n+Math.cos(E)*Math.sin(_)*i*L,y:r-Math.sin(E)*i*L,z:Math.cos(E)*Math.cos(_)}},M=O=>[O.x,O.y],T=O=>O>0?p:!p,A=(O,R={})=>{let L=R.linha??(se=>_a(se,f)),E=1+O/i,_=R.larga??E,w=[],z=se=>R.fim?.((se+540)%360-180)??null;for(let se=-90;se<=90;se+=3){let me=se-h,Te=z(me);w.push(Te!==null?[n+Math.sin(oe(se))*i*_+a*14*Te*.5,r+Te*i+5*gn(me,9)]:M(b(L(me),me)))}let J=L(90-h),te=L(-90-h),j=z(90-h)!==null,pe=z(-90-h)!==null,Se=j?-12:J,de=180-(pe?-12:te);for(let se=0;se<=60;se++){let me=k(Se,de,se/60),Te=(j&&me<50?k(_,E,Jn((me+12)/62)):pe&&me>130?k(_,E,Jn((192-me)/62)):E)+(R.rugas?R.rugas*Math.abs(Math.sin(oe(me*8+h*4))):0);w.push([n+Math.cos(oe(me))*i*Te,r-Math.sin(oe(me))*i*Te])}return w},C=(O,R,L,E=O/2)=>{for(let _=-180+E;_<180;_+=O){let w=b(30,_).z;if(w<.22)continue;let z=L(_);z>R-14||(d.save(),d.globalAlpha=K((w-.22)*4,0,1),v(t,Array.from({length:7},(J,te)=>M(b(k(R,z,te/6),_,1.03))),2.3,x),d.restore())}},I=(O,R,L=!0)=>{if(!O.length)return;let E=(_,w=0,z=0)=>{d.beginPath();for(let J of O){let[te,j]=t.P(J.x,J.y);d.moveTo(te+w+J.q+_,j+z),d.arc(te+w,j+z,J.q+_,0,7)}};d.save(),L&&(d.shadowColor="rgba(14,10,30,0.34)",d.shadowBlur=10,d.shadowOffsetX=2,d.shadowOffsetY=6),d.fillStyle=Ze(R),E(2.4),d.fill(),d.restore(),d.save(),E(0),d.fillStyle=ht(R),d.fill(),d.clip(),E(0,Math.cos(c)*9,Math.sin(c)*9),d.fillStyle=R,d.fill(),d.fillStyle=un(d),E(0),d.fill(),d.restore();for(let _ of O)_.z<.12&&p||_.v%10<3.6||(d.save(),d.globalAlpha=p?K((_.z-.12)*3,0,.8):.5,v(t,Array.from({length:9},(w,z)=>{let J=oe(_.v+z*27),te=_.q*.55;return[_.x+Math.cos(J)*te,_.y+Math.sin(J)*te]}),2.7,e.hairShine&&_.y<r-i*.45&&_.x<n+i*.1?"#ffffff":m?Pe(u,"#ffffff",.24):x),d.restore())},y=(O,R,L,E,_)=>({...b(O,R,L),q:E,v:_*360}),U=(O,R,L,E,_=0)=>{let w=[],z=[];O.forEach((pe,Se)=>{let de=O[Math.max(0,Se-1)],se=O[Math.min(O.length-1,Se+1)],me=Math.hypot(se[0]-de[0],se[1]-de[1])||1,Te=k(R,L,Se/(O.length-1)),Me=-(se[1]-de[1])/me*Te,Ce=(se[0]-de[0])/me*Te;w.push([pe[0]+Me,pe[1]+Ce]),z.push([pe[0]-Me,pe[1]-Ce])});let J=O[O.length-1],te=O[O.length-2],j=Math.hypot(J[0]-te[0],J[1]-te[1])||1;if(w.push([J[0]+(J[0]-te[0])/j*L*1.2,J[1]+(J[1]-te[1])/j*L*1.2]),P(t,[...w,...z.reverse()],E,c,{rim:2.5}),_)for(let pe=1;pe<O.length-1;pe++){let Se=k(R,L,pe/(O.length-1))*.7,[de,se]=O[pe];v(t,_===1?[[de-Se,se-4],[de,se+3],[de+Se,se-4]]:[[de-Se,se],[de+Se,se+3]],1.9,x)}},H=(O,R,L,E,_=1.05,w=.02)=>O.map((z,J)=>({lo:z,i:J,z:b(0,z).z})).filter(z=>z.z>0?p:l==="corpo").sort((z,J)=>z.z-J.z).forEach(({lo:z,i:J,z:te})=>{let j=b(0,z,_).x,pe=.12*Math.abs(Math.sin(J*2.7));U(Array.from({length:9},(Se,de)=>{let se=de/8;return[j+(j-n)*.08*se+a*16*se*se,k(r+i*w,r+i*(R-pe),se)]}),L,L*.85,te>0?u:g,E),e.hair2&&E===1&&J%2===0&&t.poly(Array.from({length:12},(Se,de)=>[j*1.08-n*.08+a*16+Math.cos(de/1.91)*7,r+i*(R-pe)+Math.sin(de/1.91)*6]),e.hair2,0)}),q=(O,R=u)=>O.map(([L,E,_,w])=>({a:b(L,E,.9),b:b(L+(90-L)*.12,E,1+_),w})).filter(L=>T(L.a.z)).sort((L,E)=>L.a.z-E.a.z).forEach(({a:L,b:E,w:_})=>{let w=E.x-L.x,z=E.y-L.y,J=Math.hypot(w,z);if(J<i*.16)return;let te=-z/J*_,j=w/J*_,pe=[k(L.x,E.x,.55),k(L.y,E.y,.55)];P(t,[[L.x+te,L.y+j],[pe[0]+te*.62,pe[1]+j*.62],[E.x,E.y],[pe[0]-te*.42,pe[1]-j*.42],[L.x-te,L.y-j]],R,c,{rim:3,shadow:!1})}),W=(O,R,L,E,_)=>{let w=b(O,R,L);if(l==="corpo"||!T(w.z))return;let z=b(O,R,1.04);_&&P(t,Array.from({length:20},(te,j)=>[z.x+Math.cos(j*.314)*E*.66,z.y+Math.sin(j*.314)*E*.4]),_,c,{rim:2,shadow:!1}),P(t,Array.from({length:36},(te,j)=>[w.x+Math.cos(j*.1745)*E*1.08,w.y+Math.sin(j*.1745)*E*.95]),u,c,{rim:4});let J=oe(h);v(t,Array.from({length:8},(te,j)=>{let pe=j/7-.5;return[w.x+Math.sin(pe*2.2+J*.6)*E*.62,w.y-E*.25+Math.cos(pe*3)*-E*.2]}),2.4,x)},Y=(O,R,L=1.5)=>{d.save(),d.globalAlpha=O,t.poly(A(L,{linha:R}),u,0),d.restore()},ne=()=>{e.hairShine&&(d.save(),d.globalAlpha=.5,v(t,Array.from({length:9},(O,R)=>{let L=oe(-58+R*6.5);return[n+Math.sin(L)*i*.84,r-Math.cos(L)*i*.84]}),6,"#ffffff"),d.restore())},Z=O=>_a(O,f);switch(f){case"cachos":case"cacheado":case"blackPower":{let O=f==="blackPower",R=f==="cacheado"||!!e.cabeloCheio,L=O?1.32:1.05,E=nr.filter(_=>_.la>=(Math.abs(_.lo)<60?Z(_.lo)+(O?9:12):Z(_.lo)+5)&&(_.la>24||Math.abs(_.lo)>=97)).map(_=>y(_.la,_.lo,L,(O?24:16)+4.5*_.h,_.h));if(R)for(let _=0;_<4;_++)for(let w=0;w<11;w++){let z=99+(w+_%2*.5)*15.6,J=Math.abs(Math.sin(w*7.3+_*3.1)),te=Math.sin(w*4.1+_*5.7);if(z>261)continue;let j=b(0,z+te*4,[1.1,1.16,1.13,.98][_]),pe=Math.abs(Math.sin(oe(z+h)));E.push({x:j.x+a*4*_,y:r+i*(.1+_*.25-(_>1?.1*pe*(_-1):0)+.05*te),z:j.z,q:17+6*J,v:J*360})}p?(P(t,A(O?10:8),u,c,{flat:.5,rim:3}),I(E.filter(_=>_.z>0),u)):I(E.filter(_=>_.z<=.04&&(l==="corpo"||_.y<r+i*.4)),u,l==="corpo");break}case"afroPuff":{p&&(P(t,A(5),u,c,{rim:4}),C(24,78,Z),v(t,[10,30,50,70,88].map(O=>M(b(Math.max(O,30),0,1.04))),2.4,Pe(e.skin,u,.35)));for(let O of[-1,1]){let R=b(44,O*96,1.34);l!=="corpo"&&T(R.z+.12)&&I(nr.filter((L,E)=>E%5===0).map(L=>{let E=oe(L.la),_=oe(L.lo+h);return{x:R.x+Math.cos(E)*Math.sin(_)*i*.36,y:R.y-Math.sin(E)*i*.34,z:.2+.6*Math.cos(E)*Math.cos(_),q:12+3*L.h,v:L.h*360}}),u)}break}case"lisoLongo":case"franja":case"chanel":{let O=f==="lisoLongo"?2.3:f==="franja"?1.5:.86,R=L=>Math.abs(L)>=80?O:null;if(l==="corpo"){let L=[];for(let _=90;_<=270;_+=4){let w=(_-h+540)%360-180,z=Math.abs(w)>=80;L.push([n+Math.sin(oe(_))*i*1.13+(z?a*7*O:0),r+(z?O*i+5*gn(w,9):-i*.1)])}for(let _=180;_<=360;_+=6)L.push([n+Math.cos(oe(_))*i*1.13,r+Math.sin(oe(_))*i*1.08]);P(t,L,g,c,{flat:.5})}else if(p){P(t,A(8,{fim:R,larga:1.13}),u,c,{flat:.5,rim:4}),C(20,80,L=>R(L)?-8:Z(L)+4);for(let L=90;L<272;L+=20){let E=b(0,L,1.1);E.z>.2&&v(t,[[E.x,r+i*.14],[E.x+a*7*O,r+i*O-10]],2.3,x)}f==="lisoLongo"&&v(t,[50,64,78,90].map(L=>M(b(L,0,1.06))),2.8,Pe(e.skin,u,.45)),ne()}break}case"boxBraids":case"dreads":{H(Array.from({length:14},(O,R)=>86+R*14.5),f==="dreads"?1.9:2.4,f==="dreads"?12:9.5,f==="dreads"?2:1),p&&(P(t,A(9),u,c,{flat:.5,rim:4}),C(18,80,O=>Z(O)+2));break}case"nago":{if(p){P(t,A(3),u,c,{rim:4});for(let O=-4;O<=4;O++){let R=O*.2,L=Math.sqrt(1-R*R),E=oe(h),_=[];for(let w=34;w<=212;w+=7){let z=L*Math.sin(oe(w)),J=L*Math.cos(oe(w)),te=R*Math.cos(E)+J*Math.sin(E);if(J*Math.cos(E)-R*Math.sin(E)>.05)_.push([n+te*i*1.02,r-z*i*1.02]);else{if(_.length>1)break;_.length=0}}_.length>1&&v(t,_,2.6,Pe(e.skin,u,.4))}}H([150,210],1.9,9,1,.84,.5);break}case"rabo":case"coque":case"coqueAlto":{if(f==="rabo"&&l!=="tras"){let R=b(26,180,1.06);if(R.z>0?p:l==="corpo"){let L=()=>{let E=Math.sin(oe(180+h)),_=Array.from({length:12},(w,z)=>{let J=z/11;return[R.x+E*i*.62*Math.sin(Math.min(1,J*1.5)*1.57)*(1-.25*J)+a*26*J*J,R.y-i*.12*Math.sin(J*3.1)+i*1.75*J**1.4]});U(_,i*.3,i*.09,R.z>0?u:g);for(let w of[-.4,.3])v(t,_.slice(1,9).map(([z,J])=>[z+w*12,J]),2.1,x);P(t,Array.from({length:18},(w,z)=>[R.x+Math.cos(z*.349)*15,R.y+Math.sin(z*.349)*10]),e.hair2??"#e9724c",c,{shadow:!1,rim:2})};if(p&&(P(t,A(5),u,c,{flat:.5,rim:4}),C(24,82,E=>Z(E)+3)),L(),p)break}}let O=()=>f==="coque"?W(66,180,1.26,32):f==="coqueAlto"?W(84,180,1.36,33,e.hair2??"#e9724c"):void 0;p&&(P(t,A(5),u,c,{flat:.5,rim:4}),C(24,82,R=>Z(R)+3),ne()),O();break}case"careca":case"calvicie":{if(!p)break;let O=[],R=()=>{if(O.length>2){let E=O.map(w=>M(b(Z(w-h),w-h,Math.abs(w)>88?1.1:1))),_=O.map(w=>{let z=Math.abs((w-h+540)%360-180);return M(b(k(0,22,Jn((z-78)/26)),w-h,Math.abs(w)>88?1.1:1.02))}).reverse();P(t,[...E,..._],u,c,{rim:3})}O=[]};for(let L=-90;L<=90;L+=3)Math.abs((L-h+540)%360-180)>=77?O.push(L):R();R();break}case"raspado":case"moicano":case"degrade":{if(p){Y(f==="raspado"?.55:.32),f==="degrade"&&Y(.4,O=>Math.max(Z(O),6));for(let O of nr)if(O.la>Z(O.lo)+4){let R=b(O.la,O.lo);R.z>.15&&t.dot(R.x,R.y,1.5,x)}}if(f==="degrade"&&p){let O=R=>34+4*gn(R,14);P(t,A(11,{linha:O}),u,c,{flat:.5,rim:4}),C(24,80,R=>O(R)+3),v(t,[M(b(26,-62,1.02)),M(b(26,-84,1.02))],2.6,Pe(e.skin,u,.25))}if(f==="moicano"){let O=[];for(let R=44;R<=196;R+=15)O.push(R<=90?[R,0,.42,15]:[180-R,180,.42-(R-90)*.0016,15]);q(O)}break}default:{let O=f==="animeGoku",R=f==="espetado"||Ds.includes(f),L=[];if(R&&f!=="animeFranja")for(let E=0;E<4;E++){let _=[80,54,28,2][E],w=[3,7,9,7][E];for(let z=0;z<w;z++){let J=(z+E%2*.5)/w*360-180,te=Math.abs((J+540)%360-180);E>1&&te<88||E===1&&te<34||L.push([_,J,(O?.72:f==="espetado"?.34:.5)*(.8+.35*Math.abs(Math.sin(z*5.1+E))),O?24:19])}}if(q(L),p){if(P(t,A(f==="crespoCurto"?9:7,{rugas:f==="crespoCurto"?.05:0}),u,c,{flat:.5,rim:4}),f==="crespoCurto"){for(let _ of nr)if(_.la>Z(_.lo)+7){let w=b(_.la,_.lo,1.04);w.z>.12&&v(t,[[w.x-4,w.y],[w.x,w.y-4],[w.x+4,w.y]],2,x)}}else C(26,78,_=>Z(_)+5);ne()}}}};var rn="#f8f4ea",Bt="#d9a832",Nn=[.72,.7,.78],va=t=>{let e=K(t,0,1);return e*e*(3-2*e)},Je=(t,e,n,r=n,i=28,s=0)=>Array.from({length:i},(o,c)=>{let a=c/i*Math.PI*2,l=Math.cos(a)*n,h=Math.sin(a)*r;return[t+l*Math.cos(s)-h*Math.sin(s),e+l*Math.sin(s)+h*Math.cos(s)]}),ie=(t,e,n,r=8)=>Array.from({length:r+1},(i,s)=>{let o=s/r,c=1-o;return[c*c*t[0]+2*c*o*e[0]+o*o*n[0],c*c*t[1]+2*c*o*e[1]+o*o*n[1]]}),Ma=(t,e)=>{let n=K(e.peso??0,-1,1),r=Math.max(0,n),i=Math.max(0,-n);t.sw*=1+.16*r-.16*i,t.ww*=1+.5*r-.2*i,t.hw*=1+.34*r-.16*i,t.lw*=1+.26*r-.2*i,r>.5&&!t.belly&&(t.belly=1);for(let[s,o]of Object.entries(e.forma??{}))t[s]*=o;t.lean+=e.curvado??0},ya=(t,e,n,r,i)=>{let s=t.rosto??{},o=Math.max(0,t.peso??0),c=(s.largo??1)+.2*o,a=s.queixo??0,l=s.quadrado??0,h=(s.ossudo??0)+.6*Math.max(0,-(t.peso??0));return e.map(([f,u])=>{let d=(u-r)/i,p=va((d+.7)/1.2),m=va((d-.45)/.5),x=(f-n)*(1+(c-1)*p*(1-.35*m));return x*=1+.3*l*m,x*=1-.13*h*Math.exp(-(((d-.45)/.25)**2)),[n+x,u+Math.max(0,d)**2*i*a-.06*i*l*m]})},Sa=(t,e,n,r,i,s,o)=>{let c=e.estilo,a=Math.max(c.rosto?.papada??0,((c.peso??0)-.35)*1.3);a<=.02||P(t,Je(n+s*15,r+i*(.74+.16*a),i*(.6+.2*a)*(1-.16*Math.abs(s)),i*(.3+.1*a)),e.skin,o,{rim:3})},wa=(t,e)=>{let n=e.palpebra==="lisa"?.8:e.palpebra==="caida"?.62:e.palpebra==="arregalada"?1.15:1;return n===1?t:{...t,lidUp:[t.lidUp[0]*n,t.lidUp[1]*n]}},ir=t=>t.estilo?.orelhas??1,Aa=(t,e,n,r,i,s)=>{let o=e.estilo?.nariz;if(!o)return!1;let c=X(e.skin,[.62,.48,.44]),a=i>=0?1:-1,l=n+i*9,h=r+13,f=Math.abs(i),u=(d,p=4)=>v(t,d,p,c);if(o==="batata"){P(t,Je(l,h,15,12),Pe(e.skin,"#e0605a",.12),s,{shadow:!1,rim:3});for(let d of[-1,1])t.poly(Je(l+d*6+i*3,h+7,2.6,1.8),c,0)}else if(o==="largo")u(ie([l-17,h+3],[l-15,h+13],[l-5,h+9])),u(ie([l+17,h+3],[l+15,h+13],[l+5,h+9])),u(ie([l-5,h+9],[l,h+13],[l+5,h+9]));else if(o==="fino")u([...ie([l-a*2,h-16],[l+a*3,h],[l+a*6,h+8]),[l-a*2,h+10]],3.6);else if(o==="adunco"){let d=[...ie([l-a*5,h-22],[l+a*17,h-20],[l+a*(14+5*f),h+6]),...ie([l+a*(12+5*f),h+15],[l+a*4,h+13],[l-a*5,h+8])];t.poly(d,Pe(e.skin,"#ffffff",.08),0),u(d,4.4)}else if(o==="arrebitado"){u(ie([l-9,h+2],[l,h-8],[l+9,h+2]));for(let d of[-1,1])t.poly(Je(l+d*4,h+4,2.4,2),c,0)}else{let d=[[l-a*6,h-9],[l+a*(20+16*f),h+6],[l-a*4,h+11]];t.poly(d,Pe(e.skin,"#ffffff",.08),0),u(d,4.4)}return!0},bn=(t,e,n,r,i,s,o)=>{let c=_t(i*97+13),a=Array.from({length:18},(l,h)=>{let f=h/18*6.283,u=r*(.7+.45*c());return[e+Math.cos(f)*u,n+Math.sin(f)*u*.8]});t.g.save(),t.g.globalAlpha=o,t.poly(a,s,0),t.g.restore()},Ta=(t,e,n,r,i,s,o,c,a,l)=>{let h=e.estilo,f=t.g,u=g=>s+g*27*(1-.3*Math.abs(o)),d=s+a*6,p=X(e.skin,[.62,.48,.5]),m=(g,b)=>{f.save(),f.globalAlpha=g,b(),f.restore()};if(h.olheiras)for(let g of[-1,1])m(.28*h.olheiras,()=>t.poly(Je(u(g),r+17,15,6),"#5a3a6a",0)),m(.75*h.olheiras,()=>v(t,ie([u(g)-13,r+18],[u(g),r+27],[u(g)+13,r+18]),2.4,p));if(h.espinhas)for(let[g,b]of[[-44,24],[-34,36],[40,28],[31,41]])t.dot(s+g,r+b,4.2,Pe(e.skin,"#d8403a",.55)),t.dot(s+g-1,r+b-1,1.5,"#ffe9c8");if(h.verruga&&(P(t,Je(s+38,r+40,7,6),X(e.skin,[.82,.7,.68]),c,{shadow:!1,rim:2}),v(t,ie([s+39,r+36],[s+46,r+28],[s+44,r+22]),1.8,"#2a1f1c")),h.pintura==="torcida")for(let g of[-1,1]){let b=u(g)+g*10;t.poly([[b-15,r+22],[b+15,r+22],[b+15,r+28],[b-15,r+28]],"#1f9c48",0),t.poly([[b-15,r+30],[b+15,r+30],[b+15,r+36],[b-15,r+36]],"#ffd400",0)}if(h.pintura==="urucum"&&m(.82,()=>{for(let g of[-1,1])v(t,ie([u(g)-18,r+25],[u(g),r+29],[u(g)+18,r+25]),8,"#b5301c")}),h.pintura==="palhaco"){for(let g of[-1,1])t.poly([[u(g)-6,r+20],[u(g)+6,r+20],[u(g),r+40]],"#2f5fc4",0),t.poly([[u(g)-6,r-24],[u(g)+6,r-24],[u(g),r-40]],"#2f5fc4",0);P(t,Je(s+a*9,r+12,16,15),"#e0303a",c,{shadow:!1,rim:3})}if(h.pintura==="gotica")for(let g of[-1,1])v(t,[[u(g)+g*12,r+4],[u(g)+g*24,r-4]],4,"#1a1420");if(h.cilios)for(let g of[-1,1])for(let b of[0,1])v(t,[[u(g)+g*(13+b*3),r-16+b*7],[u(g)+g*(21+b*3),r-22+b*9]],3,"#1b1420");if(h.dentes&&l<.25){let g=r+42;if(h.dentes==="dentuco")for(let b of[0,1])P(t,[[d-8+b*8,g],[d+b*8,g],[d-.6+b*8,g+13],[d-7.4+b*8,g+13]],"#fffbe8",c,{shadow:!1,rim:1.4});else h.dentes==="torto"?P(t,[[d+5,g],[d+13,g],[d+11,g-9]],"#f2e2a8",c,{shadow:!1,rim:1.4}):P(t,[[d+4,g],[d+12,g],[d+12,g+8],[d+4,g+8]],Bt,c,{shadow:!1,rim:1.4})}h.piercing&&(t.dot(s+a*9+8,r+20,3,"#e8edf4"),t.dot(u(1)+16,r-29,3,"#e8edf4"),t.dot(d+8,r+54,3,"#e8edf4"));let x=h.desleixo;if(x?.sujo&&(bn(t,s-36,r+26,13,3,"#4a3424",.34*x.sujo),bn(t,s+26,r-40,11,5,"#4a3424",.3*x.sujo)),x?.suor)for(let[g,b]of[[-50,-22],[48,-6]])(Math.abs(a)<.3||g*a<0)&&P(t,[[n+g,r+b-9],[n+g+5,r+b+3],[n+g,r+b+8],[n+g-5,r+b+3]],"#cfeeff",c,{shadow:!1,rim:1.6})},Fs=(t,e,n,r,i,s,o,c,a=0)=>{let l=e.estilo,h=jn(s,o),f=Math.round((l.desleixo?.fios??0)*20),u=_t(41),d=e.hair;for(let p=0;p<f;p++){let m=85*u(),x=-180+360*u(),g=1.24+.24*u(),b=(u()-.5)*26,M=oe(m),T=oe(x+h);if(Math.cos(M)*Math.cos(T)<-.25)continue;let C=[n+Math.cos(M)*Math.sin(T)*i,r-Math.sin(M)*i],I=[n+(C[0]-n)*g+a*6,r+(C[1]-r)*g];v(t,ie(C,[(C[0]+I[0])/2+b,(C[1]+I[1])/2-6],[I[0]+b*.6,I[1]]),3.4,d)}if(l.ahoge){let p=n+Math.sin(oe(h))*i*.1,m=Math.sin(c*5)*4+a*12;v(t,ie([p,r-i*1.02],[p+6+m*.4,r-i*1.62],[p+34+m,r-i*1.38],12),7,d)}if(l.desleixo?.moscas)for(let p=0;p<3;p++){let m=c*(3.1+p*.7)+p*2.1,x=n+Math.cos(m)*(i*1.35+12*p),g=r-i*.9+Math.sin(m*1.7)*34;t.dot(x,g,4,"#241726");for(let b of[-1,1])v(t,[[x,g],[x+b*8,g-6-3*Math.sin(c*60)]],2.2,"rgba(255,255,255,.75)")}},et=(t,e,n,r,i={})=>{let{p:s,tx:o,t:c,light:a,HW:l,hipY:h,waistY:f,sole:u,lw:d}=t,p=i.y0??f+18,m=k(h,u-16,n),x=l*(p<f?.8:.92),g=o(p)+c*6,b=o(h)+c*6,M=t.swing*12,T=b-l*.9-r,A=b+l*.9+r;for(let q of t.pernas)if(q){let W=K((m-q.K[1])/(q.A[1]-q.K[1]||1),-1,1),Y=W>0?k(q.K[0],q.A[0],W):k(q.K[0],q.H[0],-W);T=Math.min(T,Y-34*d),A=Math.max(A,Y+34*d)}let C=Math.min(h+26,k(p,m,.6)),I=Math.pow((C-p)/(m-p),.8),y=[[g-x,p],[g+x,p],[Math.max(k(g+x,A,I),b+l*.98),C],[A+M,m],...ie([A+M,m],[(A+T)/2+M,m+18],[T+M,m],10),[Math.min(k(g-x,T,I),b-l*.98),C]];P(s,y,e,a);let U=(q,W)=>{let Y=K((W-p)/(m-p),0,1);return k(g+q*x,k(T,A,(q+1)/2)+M,Y)},H=(q,W,Y)=>s.poly([...ie([U(-1,q)-30,q],[U(0,q),q+18],[U(1,q)+30,q],10),...ie([U(1,q)+30,q+W],[U(0,q),q+W+18],[U(-1,q)-30,q+W],10)],Y,0);s.clip(y,()=>{if(i.xadrez){for(let W=p;W<m+20;W+=34)H(W,9,i.xadrez);for(let W=-1;W<=1;W+=.22)v(s,[[U(W,p),p],[U(W,m),m+20]],6,i.xadrez)}(i.faixas??[]).forEach((W,Y)=>H(m-26-Y*34,14,W)),i.barra&&H(m-12,34,i.barra);let q=i.pregas??3;for(let W=0;W<q;W++){let Y=q===1?0:-.72+1.44*W/(q-1);v(s,[[U(Y*.8,p+14),p+14],[U(Y,m),m+20]],3,X(e,Nn))}i.fenda&&!t.cst&&v(s,[[U(.45,h+60),h+60],[U(.5,m),m+20]],5,X(e,[.5,.48,.55]))})},Ea=t=>{let{L:e,p:n,light:r}=t,i=e.estilo,s=e.shirt,o=i.cor2??"#c5283d",c=i.cor3??Bt;switch(i.roupa){case"quimono":et(t,s,.93,4,{pregas:1,barra:X(s,[.86,.84,.9])});break;case"hanfu":et(t,o,.96,44,{pregas:6});break;case"hanbok":et(t,o,.95,78,{pregas:8,barra:c,y0:t.shY+96});break;case"qipao":et(t,s,.72,2,{pregas:0,barra:c,fenda:!0});break;case"aodai":et(t,s,.66,10,{pregas:0,fenda:!0});break;case"sari":et(t,o,.96,22,{pregas:6,barra:c});break;case"kurta":et(t,s,.46,14,{pregas:2});break;case"sherwani":et(t,s,.48,10,{pregas:1,barra:c});break;case"thobe":et(t,s,.94,18,{pregas:3});break;case"abaya":et(t,s,.97,40,{pregas:4,barra:o});break;case"agbada":et(t,s,.55,64,{pregas:5});break;case"dashiki":et(t,s,.2,14,{pregas:0,barra:o});break;case"kente":et(t,s,.8,22,{pregas:0,xadrez:o,barra:c});break;case"shuka":et(t,s,.55,20,{pregas:0,xadrez:o});break;case"pollera":et(t,o,.62,92,{pregas:9,faixas:[c,Pe(o,"#ffffff",.4)]});break;case"huipil":et(t,o,.86,26,{pregas:5,barra:c});break;case"baiana":et(t,"#fbf8f0",.94,104,{pregas:9,faixas:["#e9e2d2","#e9e2d2"],barra:"#efe8d8"});break;case"kilt":et(t,o,.44,24,{pregas:0,xadrez:c});break;case"mago":et(t,s,.95,42,{pregas:5,barra:c});break;case"gotico":e.mulher&&et(t,"#1d1822",.5,50,{pregas:7,barra:o});break;case"samurai":et(t,o,.86,34,{pregas:7});for(let a of[-1,0,1])Pa(t,t.tx(t.hipY)+t.t*6+a*t.HW*.72,t.hipY-20,t.HW*.64,3,s);break;case"gaucho":for(let a of t.pernas)if(a){let l=[k(a.K[0],a.A[0],.3),k(a.K[1],a.A[1],.3)];P(n,[...Gt([...Je(a.H[0],a.H[1]+20,44*t.lw),...Je(l[0],l[1],50*t.lw,40)])],e.pants,r),v(n,[[l[0]-30,l[1]+34],[l[0]+30,l[1]+34]],5,X(e.pants,Nn));for(let f=0;f<3;f++)v(n,[[a.H[0]+(f-1)*16,a.H[1]+70],[l[0]+(f-1)*20,l[1]+20]],2.6,X(e.pants,Nn));let h=Gt([...Je(a.A[0],a.A[1]-4,25*t.lw,18),...Je(l[0],l[1]+46,26*t.lw,10)]);P(n,h,"#3a2418",r)}break}},Pa=(t,e,n,r,i,s)=>{for(let o=0;o<i;o++){let c=1+o*.07;P(t.p,[[e-r/2*c,n+o*26],[e+r/2*c,n+o*26],[e+r/2*(c+.05),n+o*26+30],[e-r/2*(c+.05),n+o*26+30]],s,t.light,{rim:3,shadow:o===0}),v(t.p,[[e-r*.36,n+o*26+20],[e+r*.36,n+o*26+20]],2.4,t.L.estilo.cor3??Bt)}},Ca=t=>{let{p:e,L:n,light:r,t:i,at:s,cst:o,sx:c,tx:a,neckY:l,shY:h,waistY:f,hipY:u,SW:d,WW:p,HW:m}=t,x=n.estilo,g=n.shirt,b=x.cor2??"#c5283d",M=x.cor3??Bt,T=1-.4*s,A=e.g,C=t.barriga?_=>{e.clip(t.torso,_),e.clip(t.barriga,_)}:_=>e.clip(t.torso,_),I=_=>X(_,Nn),y=_=>c+_*T,U=(_,w,z,J={})=>{let te=a(_)+i*5,j=Math.max(p,m*.86)+13+(t.barriga?18:0),pe=[...ie([te-j,_],[te,_+10],[te+j,_]),...ie([te+j,_+w],[te,_+w+10],[te-j,_+w])];if(P(e,pe,z,r,{rim:3}),J.cordao&&v(e,ie([te-j,_+w*.5],[te,_+w*.5+10],[te+j,_+w*.5]),6,J.cordao),J.no&&o)for(let Se of[-1,1])P(e,Je(te+Se*24,_+w*.4,30,22),z,r,{rim:3})},H=(_,w=rn,z=f+30)=>{o||C(()=>{e.poly([[y(-32),l+12],[y(32),l+12],[y(0),l+92]],w,0),v(e,[[y(-38),l+14],[y(22),l+118]],17,I(_)),v(e,[[y(38),l+12],[y(-52),z]],19,_),v(e,[[y(48),l+14],[y(-42),z]],2.6,I(_))})},q=(_,w=!1)=>{let z=a(l)+i*10;P(e,[...ie([z-33,l-2],[z,l+10],[z+33,l-2]),...ie([z+37,l+25],[z,l+38],[z-37,l+25])],_,r,{rim:3,shadow:!1}),w&&!o&&v(e,[[z+i*6,l+8],[z+i*6,l+34]],3,I(_))},W=(_,w,z,J,te=Bt,j=5)=>{if(!o)for(let pe=0;pe<J;pe++)e.dot(y(_),k(w,z,J===1?0:pe/(J-1)),j,te)},Y=(_,w,z=7,J=!0)=>{if(o)return;let te=ie([y(-30),l+22],[y(0),l+22+_*2],[y(30),l+22],18);J?te.forEach(([j,pe],Se)=>e.dot(j,pe,z*.62,Se%2?w:Pe(w,"#ffffff",.28))):v(e,te,z,w)},ne=(_,w,z)=>{if(!o){C(()=>{e.poly([[y(-30),l+14],[y(30),l+14],[y(5),z],[y(-5),z]],w,0)});for(let J of[-1,1])J*i<.6&&P(e,[[y(J*30),l+12],[y(J*56),l+40],[y(J*42),l+62],[y(J*50),l+70],[y(J*5),z]],X(_,[.88,.88,.94]),r,{rim:3})}},Z=(_,w,z=4)=>C(()=>{for(let J=0;J<z;J++)for(let te=-150;te<150;te+=24){let j=w+J*18;e.poly([[c+te,j],[c+te+12,j+8],[c+te,j+16],[c+te-12,j+8]],_[(J+Math.abs(Math.round(te/24)))%_.length],0)}}),O=(_,w,z,J)=>{let te=[a(h)+d*.92-w*.46,h-10],j=[a(u)-m*1.02,f+36],pe=[[te[0]-w*.5,te[1]],[te[0]+w*.3,te[1]+4],[te[0]+w*.46,te[1]+22],...ie([te[0]+w*.44,te[1]+46],[a(f)+30,f-30],[j[0]+w*.9,j[1]+22]),[j[0],j[1]],...ie([j[0]+4,j[1]-w*.5],[a(h)-30,h+100],[te[0]-w*.5,te[1]])];P(e,pe,_,r),e.clip(pe,()=>{if(J)for(let Se=-6;Se<14;Se++)v(e,[[te[0]-260,h+Se*30],[te[0]+60,h+Se*30-60]],6,J),v(e,[[a(h)-150+Se*30,h-40],[a(h)-110+Se*30,u+40]],6,J);z&&v(e,ie([j[0]+4,j[1]-w*.5],[a(h)-30,h+100],[te[0]-w*.5,te[1]]),18,z);for(let Se of[.35,.65])v(e,ie([te[0]-w*.5+w*Se,te[1]],[a(h)+10*Se,h+120+40*Se],[j[0]+w*Se*.6,j[1]]),2.8,I(_))})},R=_=>{if(o)return;let w=a(l)+i*10;P(e,[...ie([w-40,l+10],[w,l+24],[w+40,l+10]),[w+8,l+56],[w-8,l+56]],_,r,{rim:3});for(let z of[-1,1])P(e,[[w,l+46],[w+z*22,l+88],[w+z*6,l+92]],_,r,{rim:2.5})},L=(_="#dfe5ee")=>{for(let w of[-1,1])for(let z=0;z<5;z++)e.dot(a(h)+w*(d-48+z*10),h+14+z*4,4,_)};switch(x.roupa){case"quimono":H(M===Bt?X(g,[.86,.84,.9]):M),U(f-34,62,b,{no:!0,cordao:Pe(b,"#ffffff",.45)});break;case"hanfu":H(M,rn,f+14),U(f+2,26,M),o||v(e,[[y(16),f+26],[y(22),u+120]],8,M);break;case"hanbok":{if(C(()=>e.poly([[c-220,h+92],[c+220,h+92],[c+220,u+60],[c-220,u+60]],b,0)),v(e,ie([a(h+92)-d,h+88],[c,h+104],[a(h+92)+d,h+88]),6,I(g)),!o){C(()=>{v(e,[[y(-34),l+14],[y(6),l+80]],12,"#ffffff"),v(e,[[y(36),l+12],[y(-14),l+104]],14,"#ffffff")});for(let[_,w]of[[-10,150],[12,118]])P(e,[[y(-12),l+94],[y(4),l+92],[y(_+14),l+94+w],[y(_-6),l+98+w]],M,r,{rim:2.5});P(e,Je(y(8),l+92,20,8,20,-.5),M,r,{rim:2.5})}break}case"qipao":case"aodai":if(q(g,!0),!o){C(()=>v(e,ie([y(0),l+32],[y(-30),l+66],[y(-92),h+84]),5,M));for(let[_,w]of[[-5,42],[-42,72],[-74,98]])e.dot(y(_),l+w,5,M),v(e,[[y(_)-11,l+w+3],[y(_)+11,l+w-3]],3,M)}break;case"sari":C(()=>e.poly([[c-220,h+122],[c+220,h+122],[c+220,f+14],[c-220,f+14]],n.skin,0)),O(b,78,M);break;case"kurta":case"sherwani":case"thobe":if(q(g,!0),o||v(e,[[y(0),l+34],[y(0),x.roupa==="sherwani"?u+20:h+108]],3,I(g)),W(x.roupa==="sherwani"?6:0,l+48,x.roupa==="sherwani"?f+10:h+96,x.roupa==="sherwani"?6:3,M),x.roupa==="sherwani"&&!o&&C(()=>{for(let _ of[-1,1])v(e,ie([y(_*26),l+34],[y(_*46),h+60],[y(_*18),h+120]),5,M)}),x.roupa==="kurta"&&x.cor2&&!o)for(let _ of[-1,1])P(e,[[y(_*24),l+14],[y(_*58),l+22],[y(_*66),f+50],[y(_*40),f+56]],b,r,{rim:3});break;case"abaya":o||C(()=>v(e,[[y(0),l+30],[y(0),u+60]],9,b));break;case"agbada":{let _=a(h),w=d+34,z=[...ie([_-36,l+14],[_-w*.86,h-10],[_-w,h+56]),...ie([_-w-4,h+70],[_-w-22,h+130],[_-w-12,f+60]),...ie([_-w,u+20],[_,u+52],[_+w,u+20]),...ie([_+w+12,f+60],[_+w+22,h+130],[_+w+4,h+70]),...ie([_+w,h+56],[_+w*.86,h-10],[_+36,l+14])];P(e,z,g,r);for(let J of[-.6,-.25,.3,.65])v(e,[[_+J*w*.7,h+60],[_+J*w,u+20]],3,I(g));o||(P(e,[[y(-34),l+14],[y(34),l+14],[y(44),h+70],[y(10),h+120],[y(-26),h+96],[y(-44),h+50]],b,r,{rim:3}),v(e,Je(y(2),h+62,20,24),4,M),v(e,[[y(0),l+26],[y(0),h+34]],7,n.skin));break}case"dashiki":if(!o){P(e,[[y(-36),l+14],[y(36),l+14],[y(46),h+80],[y(0),h+136],[y(-46),h+80]],b,r,{rim:3});for(let[_,w]of[[.78,M],[.5,g],[.26,M]])v(e,[[y(-36*_-4),l+24],[y(-46*_),h+80*_+14],[y(0),h+136*_+10],[y(46*_),h+80*_+14],[y(36*_+4),l+24]],5,w)}Z([M,b],f+4,2);break;case"kente":C(()=>{for(let _=-6;_<8;_++)for(let w=0;w<12;w++)e.poly([[c+_*34,h+w*26],[c+_*34+17,h+w*26],[c+_*34+17,h+w*26+13],[c+_*34,h+w*26+13]],(_+w)%2?b:M,0)}),O(g,120,M,b);break;case"shuka":O(g,130,void 0,b),Y(20,"#f4f1ea",9),Y(34,"#2f6fc4",9),Y(48,"#f2c14e",9);break;case"pollera":{let _=a(h);if(P(e,[[_-d-4,h+8],[_-30,l+18],[_+30,l+18],[_+d+4,h+8],[_+d-2,h+110],[y(8),h+160],[y(-8),h+160],[_-d+2,h+110]],g,r),o)e.clip(t.torso,()=>{for(let w=0;w<6;w++)v(e,[[_-200,h+20+w*24],[_+200,h+20+w*24]],8,[M,b,rn][w%3])});else for(let[w,z]of[M,b,rn].entries())for(let J of[-1,1])v(e,[[_+J*(d-14-w*12),h+16+w*4],[y(J*4),h+150-w*12]],6,z);o||P(e,Je(y(0),h+34,12,12),"#cfd6e0",r,{rim:2});break}case"huipil":Z([M,b,"#3f8f4e","#2f6fc4"],h+34,3),Z([b,M],f-10,1);break;case"charro":ne(g,rn,f+10);for(let _ of[-1,1])for(let w=0;w<5;w++)e.dot(y(_*(56-w*3)),h+70+w*20,5,"#e8edf4");if(!o)for(let _ of[-1,1])P(e,[[y(0),l+40],[y(_*34),l+24],[y(_*36),l+60]],b,r,{rim:3});U(f+10,20,"#4a2e1c"),o||P(e,Je(a(f)+i*12,f+26,15,12),"#e8edf4",r,{rim:2});break;case"gibao":{let _=w=>{A.save(),A.setLineDash([7,6]),v(e,w,2.6,"#e6c38a"),A.restore()};if(C(()=>{o||e.poly([[y(-9),l+20],[y(9),l+20],[y(9),u+40],[y(-9),u+40]],X(g,[.6,.56,.6]),0);for(let w of[-1,1])_(ie([y(w*14),l+34],[y(w*18),h+100],[y(w*14),u])),_(ie([a(h)+w*(d-22),h+10],[a(h)+w*(d-46),h+70],[a(h)+w*(d-30),h+140]));_([[c-200,f+20],[c+200,f+20]])}),!o)for(let w=0;w<4;w++)v(e,[[y(-12),h+40+w*34],[y(12),h+52+w*34]],4,"#e6c38a");break}case"baiana":C(()=>{for(let _=0;_<2;_++)for(let w=-130;w<130;w+=18)e.dot(c+w,l+44+_*17+Math.abs(w)*.12,6,_?"#efe8d8":"#ffffff")}),O(b,62,M),Y(30,"#c5283d"),Y(46,"#f2c14e"),Y(62,"#3a6ea5");break;case"gaucho":R(b),U(f+12,26,"#5a3a22"),o||P(e,Je(a(f)+i*12,f+31,17,13),"#d8dde6",r,{rim:2});break;case"caipira":R(b);break;case"kilt":if(U(f+14,20,"#2a1d16"),!o){P(e,[...Je(a(u)+i*14,u+44,24,28)],"#4a2e1c",r,{rim:3});for(let _ of[-1,0,1])v(e,[[a(u)+i*14+_*9,u+50],[a(u)+i*14+_*9,u+82]],4,"#d8dde6")}break;case"terno":ne(g,rn,f-2),o||(P(e,[[y(-8),l+30],[y(8),l+30],[y(14),f-26],[y(0),f-10],[y(-14),f-26]],b,r,{rim:2.5,shadow:!1}),v(e,[[y(0),f],[y(3),u+10]],3,I(g)),P(e,[[y(44),h+62],[y(66),h+58],[y(64),h+72],[y(46),h+75]],rn,r,{shadow:!1,rim:1.6})),W(2,f+8,f+30,2,"#2a2230",4.5);break;case"punk":if(ne(g,b,u+20),L(),o)v(e,Je(c,h+90,40),7,b);else{v(e,[[y(22),h+120],[y(66),h+108]],4,"#dfe5ee"),e.dot(y(-58),h+66,9,"#e0303a"),e.dot(y(-52),h+92,7,"#f2c14e");for(let _=0;_<9;_++)e.dot(a(f)-60+_*17,f+66+12*Math.sin(_/8*3.14),3.6,"#dfe5ee")}break;case"gotico":C(()=>{e.poly([[c-200,h+110],[c+200,h+110],[c+200,f+50],[c-200,f+50]],"#1d1822",0);for(let _=0;_<5;_++)v(e,[[y(-15),h+120+_*20],[y(15),h+132+_*20]],3,b),v(e,[[y(15),h+120+_*20],[y(-15),h+132+_*20]],3,b)}),o||(v(e,[[y(0),l+40],[y(0),l+92]],6,"#cfd6e0"),v(e,[[y(-13),l+58],[y(13),l+58]],6,"#cfd6e0"));break;case"hiphop":o||(C(()=>v(e,[[c-200,h+80],[c+200,h+80]],34,b)),Y(44,Bt,8),P(e,Je(y(0),l+72,16,16),Bt,r,{rim:2}));break;case"grunge":ne(g,b,u+20),C(()=>{for(let _ of[-1,1])for(let w=0;w<8;w++)v(e,[[y(_*46),h+w*28],[a(h)+_*200,h+w*28-6]],7,M),v(e,[[y(_*(60+w*18)),h-10],[y(_*(60+w*18)),u+30]],5,M)});break;case"pirata":if(o)P(e,t.torso,b,r);else{C(()=>{e.poly([[y(-30),l+10],[y(30),l+10],[y(0),h+92]],n.skin,0);for(let _=0;_<3;_++)v(e,[[y(-16+_*4),h+12+_*22],[y(16-_*4),h+24+_*22]],3,"#6b4a2e")});for(let _ of[-1,1])P(e,[[y(_*44),l+20],[a(h)+_*(d-4),h+10],[a(f)+_*(p+8),f+40],[y(_*40),f+46]],b,r,{rim:3})}U(f+2,34,M);break;case"ninja":H(b,"#3a4250"),U(f+4,24,b);for(let _ of[-1,1])v(e,[[a(h)+_*(d-20),h+12],[a(f)-_*20,f+4]],9,"#4a3a2c");break;case"samurai":Pa(t,c-i*12,h+34,d*1.55,5,g);for(let _ of[-1,1])_*i<.7&&P(e,[[a(h)+_*(d*.4),l+20],[a(h)+_*(d*.66),l+22],[y(_*46),h+44],[y(_*26),h+44]],M,r,{rim:2.5});U(f+8,20,M);break;case"mago":C(()=>{o||v(e,[[y(0),l+30],[y(0),u+60]],12,M);for(let[_,w]of[[-52,60],[48,92],[-40,140],[56,30]])ks(e,c+_,h+w,9,M)}),U(f,18,b);break;case"uniforme":q(g,!0),o||v(e,[[y(0),l+34],[y(0),u+20]],3,I(g)),W(7,l+52,f+16,5,M);break}for(let _ of x.adorno??[]){if(_==="contas"&&(Y(28,b),Y(42,M)),_==="sementes"&&(Y(26,"#8c2f1c"),Y(40,"#e9dcb8"),Y(54,"#3a2418")),_==="argolas")for(let w=0;w<4;w++)v(e,ie([a(l)+i*10-30,l-2+w*7],[a(l)+i*10,l+10+w*7],[a(l)+i*10+30,l-2+w*7]),5,Bt);_==="medalhao"&&(Y(50,Bt,5,!1),o||P(e,Je(y(0),l+76,18,18),Bt,r,{rim:2})),_==="correntes"&&(Y(34,"#dfe5ee",6),Y(58,"#dfe5ee",6))}let E=x.desleixo;if(E){if(C(()=>{if(E.suor){bn(e,c,h+52,34,8,"#101830",.2*E.suor);for(let _ of[-1,1])bn(e,a(h)+_*(d-16),h+66,30,9,"#101830",.22*E.suor)}if(E.sujo&&(bn(e,c-34,h+96,24,1,"#5a3a1e",.42*E.sujo),bn(e,c+44,f-18,19,2,"#6a2a1a",.4*E.sujo),bn(e,c+18,h+54,10,4,"#8a6a1e",.5*E.sujo),bn(e,c-10,f+24,15,6,"#3a3020",.35*E.sujo)),E.amassado){let _=_t(23);for(let w=0;w<Math.round(9*E.amassado);w++){let z=c-70+140*_(),J=h+30+(f-h)*_(),te=(_()-.5)*1.5,j=16+22*_();v(e,ie([z,J],[z+Math.cos(te)*j*.5,J+Math.sin(te)*j+6],[z+Math.cos(te)*j,J+Math.sin(te)*j]),2.8,I(g))}}}),E.remendo&&!o&&C(()=>{let _=[[c+22,h+104],[c+62,h+100],[c+65,h+140],[c+25,h+144]];P(e,_,Pe(g,"#c98b3a",.6),r,{shadow:!1,rim:2});for(let w=0;w<4;w++)v(e,[[c+26+w*11,h+98],[c+27+w*11,h+109]],2.4,"#2a1f1c"),v(e,[[c+28+w*11,h+137],[c+29+w*11,h+148]],2.4,"#2a1f1c")}),E.remendo&&!o){let _=t.pernas[0];_&&P(e,[[_.K[0]-20,_.K[1]-18],[_.K[0]+19,_.K[1]-21],[_.K[0]+21,_.K[1]+17],[_.K[0]-18,_.K[1]+20]],Pe(n.pants,"#8fb06a",.6),r,{shadow:!1,rim:2})}if(E.rasgado){let _=f+48;for(let w=0;w<6;w++){let z=a(_)-m+14+w*((m*2-20)/6);e.poly([[z,_+12],[z+8,_-12-w%3*8],[z+17,_+12]],n.pants,0)}}if(E.barraTorta&&!o){let _=a(u)+m*.1;P(e,[[_-22,f+34],[a(u)+m*.96,f+30],[a(u)+m*1.02,u+14],[_+40,u+34],[_+4,u+8]],g,r,{rim:3}),e.poly([[_-26,f+22],[a(u)+m*.9,f+20],[a(u)+m*.9,f+46],[_-8,f+42]],g,0),v(e,[[_+26,f+34],[_+34,u+26]],2.8,I(g))}}},ks=(t,e,n,r,i)=>t.poly(Array.from({length:10},(s,o)=>{let c=o/10*6.283-1.57,a=o%2?r*.42:r;return[e+Math.cos(c)*a,n+Math.sin(c)*a]}),i,0),Ra=t=>{let{p:e,L:n,light:r,tx:i,t:s,neckY:o,shY:c,waistY:a,hipY:l,SW:h,sx:f,cst:u}=t,d=n.estilo;if(d.roupa!=="poncho")return;let p=i(c),m=n.shirt,x=d.cor2??"#c5283d",g=d.cor3??"#f2c14e",b=h+62,M=t.swing*10,T=[[p-34,o+14],...ie([p-h+4,c-2],[p-b+10,c+70],[p-b+M,a-6]),...ie([p-b+30+M,a+40],[f+M,l+92],[p+b-30+M,a+40]),...ie([p+b+M,a-6],[p+b-10,c+70],[p+h-4,c-2]),[p+34,o+14]];P(e,T,m,r),e.clip(T,()=>{for(let[A,C]of[x,g,x,rn,g].entries())v(e,ie([p-b-20,a-130+A*26],[f,a-20+A*30],[p+b+20,a-130+A*26],14),A%2?7:13,C)});for(let A=0;A<15;A++){let C=A/14,I=ie([p-b+30+M,a+40],[f+M,l+92],[p+b-30+M,a+40],14)[A];v(e,[I,[I[0]+(C-.5)*8,I[1]+17]],4,g)}u||v(e,[[i(o)+s*12-26,o+22],[f,o+60],[i(o)+s*12+26,o+22]],7,g)},Ia=(t,e,n,r,i,s,o)=>{let c=e.estilo?.mangaLarga??0;if(c<=0)return;let a=r[0]-n[0],l=r[1]-n[1],h=Math.hypot(a,l)||1,f=a/h,u=l/h,d=-u,p=f,m=p>=0?1:-1,x=(H,q)=>[n[0]+a*H+d*q,n[1]+l*H+p*q],g=26*c+74*c*Math.abs(f)+40*c*Math.max(0,-u),b=22*o,M=c*(14+8*Math.abs(f))*(u<0?1+.75*u:1),T=x(-.06,-m*b),A=x(.9,-m*(b+4)),C=x(.93,m*(b+M)),I=x(-.04,m*b),y=[T,A,...ie(C,[C[0]+4,C[1]+g*.9],[C[0]-f*22,C[1]+g]),...ie([k(C[0],I[0],.55),C[1]+g*.9],[I[0],I[1]+g*.35],I)];P(t,y,i,s);let U=e.estilo.cor3;v(t,[A,C,[C[0],C[1]+g*.75]],U?7:3,U??X(i,Nn)),v(t,[x(.25,m*6),[C[0]-f*34,C[1]+g*.6]],2.6,X(i,Nn))},Bs=(t,e,n,r,i,s,o,c,a)=>{let l=e.estilo,h=l.chapeuCor??"#3a6ea5",f=l.chapeuCor2??"#f2c14e",u=n-s*4,d=jn(s,o),p=X(h,Nn),m=t.g,x=(M,T,A)=>Array.from({length:25},(C,I)=>{let y=Math.PI+I/24*Math.PI;return[u+Math.cos(y)*i*M,A+Math.sin(y)*i*T]}),g=(M,T,A,C=h)=>P(t,Je(u,T,i*M,i*A,44),C,c,{rim:4}),b=(M,T,A=1)=>{let C=oe(M),I=oe(T+d);return{x:n+Math.cos(C)*Math.sin(I)*i*A,y:r-Math.sin(C)*i*A,z:Math.cos(C)*Math.cos(I)}};switch(l.chapeu){case"chullo":{for(let A of[-1,1]){let C=b(-2,A*88,1.04);C.z<-.2&&!o||(P(t,[[C.x-22,r-26],[C.x+22,r-26],[C.x+12,r+46],[C.x-12,r+46]],h,c,{rim:3}),v(t,[[C.x,r+44],[C.x+A*3,r+92]],5,f),t.dot(C.x+A*3,r+96,9,f))}let M=[...x(1.14,1.2,r-20)],T=[...M,...ie([u+i*1.14,r-20],[u,r-4],[u-i*1.14,r-20])];P(t,T,h,c),t.clip(T,()=>{for(let[A,C]of[-34,-60].entries()){let I=[];for(let y=-12;y<=12;y++)I.push([u+y*9,r+C+(y%2?-8:5)]);v(t,I,6,A?rn:f)}}),t.dot(u,r-i*1.28-18,17,f);break}case"bombin":{let M=[...x(.98,.95,r-i*.5)];P(t,M,h,c),v(t,[[u-i*.96,r-i*.56],[u+i*.96,r-i*.56]],11,f),P(t,[...ie([u-i*1.34,r-i*.6],[u,r-i*.28],[u+i*1.34,r-i*.6]),...ie([u+i*1.28,r-i*.46],[u,r-i*.2],[u-i*1.28,r-i*.46])],h,c,{rim:4});break}case"sombrero":{g(2.2,r-i*.58,.4),v(t,Je(u,r-i*.58,i*2.02,i*.34,44),6,f),P(t,[[u-i*.82,r-i*.52],[u-i*.42,r-i*1.66],...ie([u-i*.42,r-i*1.66],[u,r-i*1.86],[u+i*.42,r-i*1.66]),[u+i*.82,r-i*.52],...ie([u+i*.82,r-i*.52],[u,r-i*.34],[u-i*.82,r-i*.52])],h,c),v(t,ie([u-i*.78,r-i*.68],[u,r-i*.5],[u+i*.78,r-i*.68]),12,f);break}case"gaucho":{P(t,[[u-i*.9,r-i*.5],[u-i*.8,r-i*1.22],...ie([u-i*.8,r-i*1.22],[u,r-i*1.36],[u+i*.8,r-i*1.22]),[u+i*.9,r-i*.5]],h,c),v(t,[[u-i*.88,r-i*.62],[u+i*.88,r-i*.62]],12,f),P(t,[...ie([u-i*1.62,r-i*.62],[u,r-i*.3],[u+i*1.62,r-i*.62]),...ie([u+i*1.56,r-i*.48],[u,r-i*.16],[u-i*1.56,r-i*.48])],h,c,{rim:4});break}case"cone":{let M=[[u,r-i*1.72],[u+i*1.78,r-i*.34],...ie([u+i*1.78,r-i*.34],[u,r-i*.02],[u-i*1.78,r-i*.34])];P(t,M,h,c),t.clip(M,()=>{for(let T=1;T<6;T++)v(t,ie([u-T*34,r-i*1.72+T*22],[u,r-i*1.6+T*28],[u+T*34,r-i*1.72+T*22]),2.6,p);for(let T of[-1.2,-.6,0,.6,1.2])v(t,[[u,r-i*1.72],[u+T*i,r]],2,p)});break}case"hijab":case"keffiyeh":{let M=l.chapeu==="keffiyeh",T=M?[...x(1.2,1.2,r),[u+i*(1.34-.5*Math.max(0,s)),r+i*1.35],[u+i*.62,r+i*1.62],...o?[[u,r+i*1.9]]:[],[u-i*.62,r+i*1.62],[u-i*(1.34+.5*Math.min(0,s)),r+i*1.35]]:[...x(1.21,1.2,r),...ie([u+i*1.21,r],[u+i*1.24,r+i*.9],[u+i*.9,r+i*1.5]),...ie([u+i*.7,r+i*1.8],[u,r+i*1.98],[u-i*.7,r+i*1.8]),...ie([u-i*.9,r+i*1.5],[u-i*1.24,r+i*.9],[u-i*1.21,r])],A=a+s*4,C=o?[]:M?[...ie([A-i*.8,r+i*1.7],[A-i*1.02,r-i*.56],[A,r-i*.6],14),...ie([A,r-i*.6],[A+i*1.02,r-i*.56],[A+i*.8,r+i*1.7],14)]:Je(A,r+i*.16,i*(.8-.08*Math.abs(s)),i*.86,44),I=Je(n+s*2,r+2,i*1,i*1.04,44),y=()=>{m.beginPath();for(let U of[T,C])U.forEach(([H,q],W)=>{let[Y,ne]=t.P(H,q);W?m.lineTo(Y,ne):m.moveTo(Y,ne)})};if(m.save(),t.path(T,!0),m.clip(),y(),m.fillStyle=h,m.fill("evenodd"),m.restore(),m.save(),t.path(T,!0),m.clip(),C.length&&(m.save(),t.path(C,!0),m.clip(),m.beginPath(),M&&(m.rect(-9e3,-9e3,18e3,9e3+t.P(0,r+i*.55)[1]),m.clip(),m.beginPath()),m.rect(-9e3,-9e3,18e3,18e3),I.forEach(([U,H],q)=>{let[W,Y]=t.P(U,H);q?m.lineTo(W,Y):m.moveTo(W,Y)}),m.fillStyle=X(h,[.6,.56,.64]),m.fill("evenodd"),m.restore()),y(),m.clip("evenodd"),M)for(let U=-14;U<15;U++)v(t,[[u+U*15-60,r-i*1.4],[u+U*15+60,r+i*2]],2,f),v(t,[[u+U*15+60,r-i*1.4],[u+U*15-60,r+i*2]],2,f);else for(let U of[.35,.62])v(t,ie([u-i*1.1,r+i*(U-.1)],[u,r+i*(1.2+U)],[u+i*1.1,r+i*(U+.3)],14),3,p);if(m.restore(),m.save(),m.beginPath(),m.rect(-9e3,-9e3,18e3,18e3),C.forEach(([U,H],q)=>{let[W,Y]=t.P(U,H);q?m.lineTo(W,Y):m.moveTo(W,Y)}),m.clip("evenodd"),v(t,[...T,T[0]],3,X(h,[.55,.5,.58])),m.restore(),C.length&&t.clip(T,()=>v(t,M?C:[...C,C[0]],3,X(h,[.55,.5,.58]))),M)for(let U of[0,13])v(t,ie([u-i*1.17,r-i*.44-U],[u,r-i*.72-U],[u+i*1.17,r-i*.44-U],14),11,"#1c1820");break}case"turbanteAlto":{let M=[...x(1.22,1.4,r-i*.14),...o?ie([u+i*1.2,r-i*.1],[u,r+i*1.1],[u-i*1.2,r-i*.1]):[[a+s*4,r-i*.86]]];P(t,M,h,c),t.clip(M,()=>{for(let T=0;T<5;T++)v(t,ie([u-i*1.25,r-i*.5-T*15],[u-6,r-i*.9-T*22],[u+i*.3,r-i*1.9]),3,p),v(t,ie([u+i*1.25,r-i*.5-T*15],[u+6,r-i*.9-T*22],[u-i*.3,r-i*1.9]),3,p)});break}case"gele":{let M=[...ie([u-i*1.08,r-i*.3],[u-i*1.62,r-i*1],[u-i*1.28,r-i*1.5]),...ie([u-i*1.2,r-i*1.6],[u-i*.3,r-i*2.14],[u+i*.7,r-i*1.94]),...ie([u+i*.9,r-i*1.9],[u+i*1.9,r-i*1.6],[u+i*1.5,r-i*.96]),...ie([u+i*1.4,r-i*.8],[u+i*1.2,r-i*.5],[u+i*1.08,r-i*.3]),...o?ie([u+i*1,r],[u,r+i*.5],[u-i*1,r]):ie([u+i*1.06,r-i*.36],[u,r-i*.84],[u-i*1.06,r-i*.36])];P(t,M,h,c),t.clip(M,()=>{for(let[T,A,C]of[[-1.25,-1.5,5],[-.6,-1.95,4],[.15,-2.1,6],[.95,-1.9,4],[1.5,-1.3,5]])v(t,ie([u+i*.1,r-i*.5],[u+T*i*.25,r+A*i*.7],[u+T*i,r+A*i],12),C,p);t.poly([...ie([u-i*1.3,r-i*.62],[u-i*.2,r-i*1.36],[u+i*1.3,r-i*.92]),...ie([u+i*1.3,r-i*.66],[u-i*.1,r-i*1.08],[u-i*1.3,r-i*.34])],Pe(h,"#ffffff",.16),0);for(let T of[-1.7,-1.42])v(t,ie([u-i*1.4,r+(T+.45)*i],[u-i*.1,r+(T-.22)*i],[u+i*1.6,r+(T+.36)*i]),5,f)});break}case"kufi":{let M=[[u-i*1.02,r-i*.36],[u-i*.9,r-i*1.12],...ie([u-i*.9,r-i*1.12],[u,r-i*1.3],[u+i*.9,r-i*1.12]),[u+i*1.02,r-i*.36],...ie([u+i*1.02,r-i*.36],[u,r-i*.5],[u-i*1.02,r-i*.36])];P(t,M,h,c),t.clip(M,()=>{for(let T=-7;T<=7;T++)t.poly([[u+T*19,r-i*.92],[u+T*19+8,r-i*.78],[u+T*19,r-i*.64],[u+T*19-8,r-i*.78]],f,0)});break}case"coroaFlores":for(let M=0;M<13;M++){let T=b(38,M*27.7-180,1.12);if(T.z<-.05)continue;let A=[h,f,"#f8f4ea"][M%3];for(let C=0;C<5;C++)t.dot(T.x+Math.cos(C*1.257)*8,T.y+Math.sin(C*1.257)*8,7,A);t.dot(T.x,T.y,5,"#f2a93b")}break;case"boina":P(t,[...ie([u-i*1.02,r-i*.5],[u-i*1.2,r-i*1.42],[u+i*.2,r-i*1.36]),...ie([u+i*.2,r-i*1.36],[u+i*1.7,r-i*1.2],[u+i*1.14,r-i*.5]),...ie([u+i*1,r-i*.44],[u,r-i*.72],[u-i*1.02,r-i*.5])],h,c),v(t,[[u+6,r-i*1.28],[u+10,r-i*1.48]],6,p);break;case"cartola":case"pirata":l.chapeu==="cartola"?(P(t,[[u-i*.8,r-i*.6],[u-i*.88,r-i*2],...ie([u-i*.88,r-i*2],[u,r-i*2.12],[u+i*.88,r-i*2]),[u+i*.8,r-i*.6]],h,c),v(t,[[u-i*.8,r-i*.78],[u+i*.8,r-i*.78]],17,f),g(1.32,r-i*.58,.16)):(P(t,[...ie([u-i*1.6,r-i*.46],[u-i*1.3,r-i*1.2],[u,r-i*1.66]),...ie([u,r-i*1.66],[u+i*1.3,r-i*1.2],[u+i*1.6,r-i*.46]),...ie([u+i*1.5,r-i*.42],[u,r-i*.72],[u-i*1.5,r-i*.42])],h,c),v(t,ie([u-i*1.46,r-i*.52],[u,r-i*.82],[u+i*1.46,r-i*.52],14),6,f),o||ks(t,u,r-i*1.12,17,f));break;case"mago":P(t,[[u-i*.9,r-i*.5],...ie([u-i*.5,r-i*1.4],[u-6,r-i*2.3],[u+i*.62,r-i*2.5]),...ie([u+i*.4,r-i*2.1],[u+i*.5,r-i*1.4],[u+i*.9,r-i*.5])],h,c);for(let[M,T]of[[-.2,-1.1],[.3,-1.5],[.1,-1.95]])ks(t,u+M*i,r+T*i,11,f);g(1.62,r-i*.54,.22);break;case"faixaTesta":{let M=[];for(let A=-30;A<=30;A++)M.push([u+Math.sin(oe(A*3))*i*1.04,r-i*(.5+.06*Math.cos(oe(A*3)))]);v(t,M,24,h);let T=s>=0?-1:1;if(o)for(let A of[-1,1])P(t,[[u,r-i*.5],[u+A*22-6,r+i*.4],[u+A*22+10,r+i*.36]],h,c,{rim:2.5});else{Math.abs(s)>.3&&v(t,ie([u+T*i,r-i*.5],[u+T*i*1.4,r-i*.4],[u+T*i*1.6,r-i*.05]),12,h);let A=a+s*10;t.poly([[A,r-i*.72],[A+11,r-i*.565],[A,r-i*.41],[A-11,r-i*.565]],f,0)}break}case"orelhasGato":case"chifres":for(let M of[-1,1]){let T=b(58,M*62,1),A=l.chapeu==="orelhasGato",C=Math.sin(oe(M*62+d));if(A)P(t,[[T.x-22,T.y+14],[T.x+C*14,T.y-52],[T.x+22,T.y+12]],h,c,{rim:4}),o||t.poly([[T.x-11,T.y+6],[T.x+C*12,T.y-34],[T.x+12,T.y+4]],f,0);else{let I=C>=0?1:-1,y=Math.abs(C);P(t,[[T.x-I*13,T.y+10],...ie([T.x-I*10,T.y-10],[T.x+I*(34*y),T.y-24],[T.x+I*40*y,T.y-74]),...ie([T.x+I*40*y,T.y-74],[T.x+I*(60*y+10),T.y-14],[T.x+I*14,T.y+8])],h,c,{rim:3})}}break;case"gorroFrouxo":P(t,[...ie([u-i*1.1,r-i*.4],[u-i*1.1,r-i*1.5],[u,r-i*1.5]),...ie([u,r-i*1.5],[u+i*1,r-i*1.7],[u+i*1.42,r-i*.98]),...ie([u+i*1.42,r-i*.98],[u+i*1.1,r-i*.9],[u+i*1.1,r-i*.4]),...ie([u+i*1.1,r-i*.4],[u,r-i*.62],[u-i*1.1,r-i*.4])],h,c),v(t,ie([u-i*1.06,r-i*.5],[u,r-i*.72],[u+i*1.06,r-i*.5]),17,X(h,[.84,.84,.9]));break}if(l.adorno?.includes("flor")){let M=b(30,66,1.08);if(M.z>-.1){for(let T=0;T<6;T++)t.dot(M.x+Math.cos(T*1.047)*13,M.y+Math.sin(T*1.047)*13,11,f);t.dot(M.x,M.y,8,"#f2c14e")}}},Wt=(t,e,n={})=>{let i={quimono:{c:"#3a5a8c",c2:"#e9c46a",c3:"#f4f1ea",longa:!0,larga:.9,calcado:"sandalia"},hanbok:{c:"#f4c6d4",c2:"#c5283d",c3:"#7a3a8c",longa:!0,larga:.25,calcado:"sapato"},hanfu:{c:"#bfe0dc",c2:"#4a8c8a",c3:"#2f5f6a",longa:!0,larga:1,calcado:"sapato"},qipao:{c:"#b81f34",c2:"#d9a832",c3:"#e9c46a",perna:!0,calcado:"sapato"},aodai:{c:"#7ac4d9",c2:"#f4f1ea",c3:"#f4f1ea",calca:"#f8f4ea",longa:!0,calcado:"sapato"},sari:{c:"#c98b1e",c2:"#b01e5a",c3:"#e9c46a",calcado:"sandalia"},kurta:{c:"#3f8f7a",c2:"#f2c14e",c3:"#f4f1ea",calca:"#f4f1ea",longa:!0,calcado:"sandalia"},sherwani:{c:"#efe3c8",c2:"#b8862b",c3:"#b8862b",calca:"#f4f1ea",longa:!0,calcado:"sapato"},thobe:{c:"#f6f3ec",c2:"#c9c3b8",c3:"#c9c3b8",calca:"#f6f3ec",longa:!0,calcado:"sandalia"},abaya:{c:"#2a2433",c2:"#b8862b",longa:!0,larga:.5,calca:"#2a2433",calcado:"sapato"},agbada:{c:"#2f6fa8",c2:"#f4f1ea",c3:"#d9a832",calca:"#2f6fa8",longa:!0,larga:1,calcado:"sapato"},dashiki:{c:"#e07a2c",c2:"#2a2a3a",c3:"#f2c14e",calca:"#2a2a3a",calcado:"sandalia"},kente:{c:"#e0a52c",c2:"#2e8b57",c3:"#c5283d",perna:!0,calcado:"sandalia",mais:{tank:!0}},shuka:{c:"#c5283d",c2:"#2a1a2a",perna:!0,calcado:"sandalia",mais:{tank:!0}},poncho:{c:"#8c3a2a",c2:"#e9c46a",c3:"#2e7a6a",calca:"#4a3a30",longa:!0,calcado:"sandalia"},pollera:{c:"#3f6fb5",c2:"#c5283d",c3:"#f2c14e",longa:!0,perna:!0,calcado:"sapato"},huipil:{c:"#f8f4ea",c2:"#2f4a7a",c3:"#c5283d",perna:!0,calcado:"sandalia"},charro:{c:"#23212e",c2:"#c5283d",calca:"#23212e",longa:!0,calcado:"botina"},gibao:{c:"#9a5f32",c2:"#6b3f20",calca:"#8a5228",longa:!0,calcado:"botina",mais:{chapeu:"chapeuCouro",chapeuCor:"#8a5228"}},baiana:{c:"#fbf8f0",c2:"#f4f1ea",c3:"#3a6ea5",calcado:"sandalia",mais:{chapeu:"turbante",chapeuCor:"#fbf8f0",chapeuCor2:"#e9e2d2",brinco:"argola"}},gaucho:{c:"#f4f1ea",c2:"#c5283d",calca:"#6b5a44",longa:!0,calcado:"botina"},caipira:{c:"#d94a3a",c2:"#f2c14e",calca:"#4a6a9a",calcado:"botina",mais:{estampa:"xadrez",shirt2:"#7a1f1f",chapeu:"chapeuPalha",chapeuCor:"#e0b860"}},kilt:{c:"#f4f1ea",c2:"#7a2230",c3:"#22402f",perna:!0,calcado:"sapato"},terno:{c:"#2f3a52",c2:"#8c1f2f",calca:"#2f3a52",longa:!0,calcado:"sapato"},punk:{c:"#23202a",c2:"#c5283d",calca:"#3a2a2a",longa:!0,calcado:"botina"},gotico:{c:"#3a2a44",c2:"#8c1f3f",calca:"#1d1822",longa:!0,calcado:"botina"},hiphop:{c:"#2f5fc4",c2:"#f4f1ea",calca:"#3a3f4a",longa:!0,calcado:"tenis",mais:{corpo:void 0}},grunge:{c:"#8c2f2f",c2:"#e6e2d8",c3:"#2a2430",calca:"#5a7090",longa:!0,calcado:"botina"},pirata:{c:"#f4f1ea",c2:"#3a2a44",c3:"#c5283d",calca:"#4a3a30",longa:!0,calcado:"botina"},ninja:{c:"#2a3346",c2:"#4a5a78",calca:"#2a3346",longa:!0,calcado:"sandalia"},samurai:{c:"#8c1f2a",c2:"#2a2a3a",c3:"#e0b040",calca:"#2a2a3a",longa:!0,calcado:"sandalia"},mago:{c:"#4a3a8c",c2:"#2a2050",c3:"#f2c14e",longa:!0,larga:.9,calcado:"sapato"},uniforme:{c:"#262b3d",c2:"#262b3d",c3:"#e0b040",calca:"#262b3d",longa:!0,calcado:"sapato"}}[e],s=n.cor??i.c,o={...t,jacket:void 0,print:void 0,estampa:void 0,tank:void 0,skirt:void 0,vestido:void 0,moletom:void 0,shorts:void 0,chinelo:void 0,tie:void 0,time:void 0,...i.mais},c=n.chapeu&&["hijab","keffiyeh","turbanteAlto","gele"].includes(n.chapeu);return{...o,shirt:s,pants:n.calca??(n.cor&&i.calca===i.c?n.cor:i.calca)??t.pants,calcado:i.calcado,shoes:i.calcado==="botina"?"#4a2e1c":i.calcado==="sandalia"?"#6b4526":i.calcado==="sapato"?"#2a2230":t.shoes,...i.perna?{shorts:!0,pants:["kilt","huipil","pollera"].includes(e)?n.cor2??i.c2:s}:{},...c?{hairStyle:"raspado"}:{},estilo:{...t.estilo,roupa:e,cor2:n.cor2??i.c2,cor3:n.cor3??i.c3,manga:i.longa?s:void 0,mangaLarga:i.larga,...n.chapeu?{chapeu:n.chapeu,chapeuCor:n.chapeuCor,chapeuCor2:n.chapeuCor2}:{}}}};var Lt="#1b1420",La="#e9808a",Oa=(t,e,n,r,i,s,o)=>{let c=-i,a=n+Math.PI/2*c,l=X(s,[.72,.62,.6]);if(r==="fist"||r==="hold"){let M=Ke([ce(e,8,n),ce(e,40,n)],[44,48]);P(t,M,s,o,{rim:3.5});for(let A=1;A<4;A++){let C=ce(ce(e,30,n),(-19+A*10)*c,a);v(t,[C,ce(C,12,n)],2.6,l)}let T=ce(ce(e,14,n),18,a);P(t,Ke([T,ce(T,18,n+.9*c)],[15,13]),s,o,{shadow:!1,rim:3});return}let h=r==="open"?.17:.06,f=r==="relaxed"?.3*c:0,u=ce(e,42,n),d=[32,36,33,26],p=[Ke([ce(e,6,n),u],[38,42])];for(let M=0;M<4;M++){let T=(-13+M*9)*-c,A=ce(u,T,a-Math.PI),C=n+(M-1.5)*h*-c,I=r==="point"&&M>0?.42:1,y=ce(A,d[M]*.55*I,C),U=ce(y,d[M]*.45*I,C+f*(r==="point"&&M===0?0:1));p.push(Ke([A,y,U],[12,11,10]))}let m=t.g;m.save(),m.shadowColor="rgba(14,10,30,0.3)",m.shadowBlur=8,m.shadowOffsetY=4;for(let M of p)t.path(M,!0),m.fillStyle=s,m.fill();m.restore();for(let M of p)t.gradFill(M,s,X(s,[.7,.68,.8]),o,.4);for(let M of p.slice(1))ii(t,M,s,o,2.6);ii(t,p[0],s,o,3);let x=ce(ce(e,14,n),16,a),g=ce(x,20,n+.7*c),b=ce(g,15,n+.25*c);P(t,Ke([x,g,b],[16,13,11]),s,o,{shadow:!1,rim:2.8})},$h=!1;var Gs=(t,e,n={})=>{let r=$h&&!e.anat?nn(e):e;t.g.save(),t.g.translate(300,975),t.g.scale(sr,sr),t.g.translate(-300,-975);let i=Sn(r.material);try{r.anat&&!r.material?Na(t,...Qh(r,n)):Na(t,r,n)}finally{t.g.restore(),Sn(i)}},xn=t=>[t[1],t[0]],Qh=(t,e)=>{let n=K(e.turn??0,-2,2),r=Math.abs(n)>1,i=!e.perfil&&!e.anat&&!e.sentado,s=(r?Math.sign(n)*(2-Math.abs(n)):n)*(i?.62:1);if(!r)return[t,{...e,turn:s,costas:!1}];let o=e.juntas;return[{...t,shirt:t.jacket??t.shirt,print:void 0,tie:void 0,core:void 0,cracha:void 0,corrente:void 0,time:void 0,moletom:void 0,avental:void 0,pochete:void 0,bionic:t.bionic?-t.bionic:void 0},{...e,turn:s,costas:!0,armL:e.armR,armR:e.armL,handL:e.handR,handR:e.handL,legL:e.legR,legR:e.legL,fwdL:e.fwdR,fwdR:e.fwdL,maoL:e.maoR,maoR:e.maoL,maoLk:e.maoRk,maoRk:e.maoLk,pulsoL:e.pulsoR,pulsoR:e.pulsoL,alvoL:e.alvoR,alvoR:e.alvoL,alvoLk:e.alvoRk,alvoRk:e.alvoLk,pegaL:e.pegaR,pegaR:e.pegaL,pegaLk:e.pegaRk,pegaRk:e.pegaLk,abreL:e.abreR,abreR:e.abreL,propL:e.propR,propR:e.propL,propCorL:e.propCorR,propCorR:e.propCorL,juntas:o&&(c=>o({...c,ombro:xn(c.ombro),cotovelo:xn(c.cotovelo),punho:xn(c.punho),quadril:xn(c.quadril),joelho:xn(c.joelho),tornozelo:xn(c.tornozelo),ponta:c.ponta&&xn(c.ponta),braco3:c.braco3&&xn(c.braco3)}))}]},ed=t=>{let e={leg:1,torso:1,arm:1,sw:1,ww:1,hw:1,head:1,lw:1,belly:0,preg:!1,lean:0,knee:0},n=r=>{for(let i of Object.keys(r)){let s=r[i];typeof s=="number"?e[i]=i==="belly"||i==="lean"||i==="knee"?e[i]+s:e[i]*s:typeof s=="boolean"&&(e[i]=s)}};switch(t.corpo){case"magro":n({sw:.82,ww:.8,hw:.85,lw:.84});break;case"robusto":n({sw:1.2,ww:1.25,hw:1.15,torso:.93,lw:1.18});break;case"alto":n({leg:1.2,torso:1.06,arm:1.1});break;case"baixo":n({leg:.8,torso:.95,arm:.92});break;case"gordo":n({sw:1.12,ww:1.45,hw:1.3,lw:1.25,belly:1});break;case"musculoso":n({sw:1.35,ww:.95,lw:1.3});break;case"gestante":n({belly:1,preg:!0,lean:-3});break}switch(t.idade){case"crianca":n({leg:.52,torso:.62,arm:.62,sw:.72,ww:.82,hw:.8,head:1.12,lw:.78});break;case"pre":n({leg:.68,torso:.74,arm:.74,sw:.8,ww:.86,hw:.86,head:1.05,lw:.85});break;case"adolescente":n({leg:.92,torso:.9,arm:.93,sw:.86,ww:.9,lw:.86});break;case"idoso":n({leg:.96,torso:.96,lean:9,knee:.12});break}return t.estilo&&t.anat&&!t.material&&Ma(e,t.estilo),e},sr=.86,_n=74,Na=(t,e,n)=>{let r=K(n.turn??0,-1,1),i=Math.abs(r),s=n.light??oe(-125),o=ed(e),c=o.lw,a=e.anat&&!e.material?e.anat:null;a&&(Sn("anime"),o.head*=a.cabeca??.94,a.fem&&(o.sw*=.9));let l=Math.cos(Math.min(i,.84)*Math.PI/2),h=n.costas?Math.sign(r||1)*(2-i):r,f=K(h+K(n.giroCab??0,-.8,.8),-2,2),u=a&&n.giroCab?Math.abs(f)>1:!!n.costas,d=a&&n.giroCab?u?Math.sign(f)*(2-Math.abs(f)):f:r,p=n.armL??[8,-6],m=n.armR??[8,-6],x=S=>o.knee?[S[0],K(S[1]+o.knee,0,1)]:S,g=x(n.legL??[3,0]),b=x(n.legR??[3,0]),M=Math.sin((n.breathe??0)*Math.PI*2),T=300,A=975+(n.lift??0),C=190*o.leg,I=185*o.leg,y=30,U=S=>(C+I)*(1-.22*S[1])*Math.cos(oe(S[0]))+y,H=K(n.sentado??0,0,1),q=r>=0?1:-1,W=C*(1-i)*.25+4,Y=A-y-I*.96,ne=k(A-Math.max(U(g),U(b))-12,Y-W-12,H),Z=1-.5*i,O=oe((n.lean??0)+o.lean*(a?K(r*1.5,-1,1):1)),R=ne-66*o.torso,L=ne-240*o.torso+M*2,E=L-34,_=S=>T+Math.sin(O)*(ne-S)+r*10,w=108*o.sw*(1-.42*i),z=64*o.ww*(1-.25*i),J=80*o.hw*(1-.3*i),te=S=>a?[_(L)+S*(108*o.sw-22)*l+r*8,L+16]:[_(L)+S*(w-22)*(1-.75*i)+r*8,L+16],j=S=>[_(ne)+S*44*o.hw*Z,ne+12],pe=!!n.anat,Se=r>=0?1:-1,de=!!(a&&n.costas),se=de?-1:1,me=(de?r>=0?2-r:-2-r:r)*Math.PI/2,Te=a&&pe?de?Math.sign(me)*Math.max(Math.abs(me),1.16*Math.PI/2):K(me,-.84*Math.PI/2,.84*Math.PI/2):me,Me=se*(pe||a?r>.15?1:r<-.15?-1:0:r>.15?-1:r<-.15?1:0),Ce=null,rt=(S,N,B)=>Math.hypot(N[0]-S[0],N[1]-S[1])<5?B:Math.atan2(N[0]-S[0],N[1]-S[1]),ke=(S,N,B,ee)=>({S:N,W:B,s:S,prop:S<0?n.propL:n.propR,t:r,costas:de,longe:Me,a:150*o.arm,b:136*o.arm,cx:_(B[1])+r*8,meia:k(z,w,K((R-B[1])/(R-L),0,1)),shY:L,hipY:ne,cab:[_(E)+r*8,E-6-_n*o.head],R:_n*o.head,chao:A,solto:K((46-Math.abs(ee[0]))/24,0,1)*K((72-Math.abs(ee[1]))/34,0,1)}),tt=(S,N)=>{let B=N<0?n.alvoL:n.alvoR,ee=S.prop??(N<0?n.pegaL:n.pegaR),ae=K((N<0?n.alvoLk:n.alvoRk)??(B?1:0),0,1),ue=ha(S);if(B&&ee&&ae>0){let _e=Ns(ee,B,S);return Ln({...S,W:[k(ue[0],_e[0],ae),k(ue[1],_e[1],ae)]})}return Ln({...S,W:ue})},ye=[!1,!1],Fe=(S,N)=>{if(!pe||!Ce){let be=te(S),ze=S*oe(N[0])*(1-.25*i),st=ce(be,150*o.arm,ze),Ie=ze+S*oe(N[1]),Mt=ce(st,136*o.arm,Ie);return a?tt(ke(S,be,Mt,N),S):{S0:be,E:st,W:Mt,ua:ze,fa:Ie,b3:null}}let B=S<0?n.maoL:n.maoR,ee=(S<0?n.maoLk:n.maoRk)??(B?1:0),ae=S<0?n.fwdL:n.fwdR;if(a&&!de&&Me&&N[1]>-30){let be=ke(S,[0,0],[0,0],N).solto*K((i-.3)/.6,0,1)*K(1-Math.abs(ae?.[0]??0)/14,0,1);be>0&&(ae=[(ae?.[0]??0)+(S===Me?7:-6)*be,(ae?.[1]??0)+(S===Me?20:0)*be])}let ue=ra(S*se,N,ae,B,ee,Ce),_e=S<0?n.propL:n.propR,De=S<0?n.alvoL:n.alvoR;if(a&&!B&&(De||_e&&kt[_e]?.postura)){let be=ke(S,ue.S,ue.W,N);if(De||be.solto>.5)return ye[S<0?0:1]=!0,tt(De?be:{...be,solto:1},S)}let he=rt(ue.S,ue.E,S*oe(N[0])),xe=rt(ue.E,ue.W,he+S*oe(N[1]));return{S0:ue.S,E:ue.E,W:ue.W,ua:he,fa:xe,b3:ue}},Be=[],nt=(S,N)=>N?a&&S===e.skin?X(S,[.91,.85,.83]):vr(S)?Mr(S):X(S,[.8,.82,.9]):S,zt=e.jacket??e.shirt,on=(S,N,B,ee,ae=0)=>{let ue=ee??Fe(S,N),{S0:_e,E:De,W:he,ua:xe,fa:be}=ue,ze=S===Me,st=nt(e.skin,ze),Ie=nt(zt,ze);if(a&&(S<0?n.semBracoL:n.semBracoR))return;if(a)return br(S,B,ue,ze,ae);if(e.bionic===S){ae!==1&&td(t,_e,De,he,xe,be,B,S,ze,s,n.blades??0);return}let Mt=Ge=>ue.b3?[_e[0]+(De[0]-_e[0])*Ge/(150*o.arm),_e[1]+(De[1]-_e[1])*Ge/(150*o.arm)]:ce(_e,Ge,xe);if(ae!==1){e.bengala&&S===1&&(v(t,[ce(he,20,be),[he[0]+14,A-4]],11,"#6b4a2e"),v(t,[ce(he,20,be),[he[0]+14,A-4]],3,"#8a6442"));let Ge=S<0?n.propL:n.propR;if(Oa(t,he,be,B,S,st,s),Ge&&ci(t,Ge,he,be,S,s,S<0?n.propCorL:n.propCorR,n.fase??0,st),e.relogio&&S===1&&v(t,[ce(ce(he,-14,be),19*c,be+Math.PI/2),ce(ce(he,-14,be),19*c,be-Math.PI/2)],11,e.relogio),e.jacket)P(t,Ke([De,ce(he,-8,be)],[46*c,40*c]),Ie,s),v(t,[ce(ce(he,-10,be),20,be+Math.PI/2),ce(ce(he,-10,be),20,be-Math.PI/2)],5,X(Ie,[.72,.72,.82]));else{let yt=Ke([De,ce(he,-4,be)],[40*c,34*c]);if(P(t,yt,st,s),e.faixasPunho){let Re=nt(e.faixasPunho,ze);t.clip(yt,()=>{P(t,Ke([ce(he,-44,be),ce(he,-2,be)],[42*c,38*c]),Re,s,{shadow:!1,rim:2});for(let Oe of[-14,-26,-38])v(t,[ce(ce(he,Oe,be),22*c,be+Math.PI/2),ce(ce(he,Oe+5,be),22*c,be-Math.PI/2)],2.4,X(Re,[.72,.72,.78]))})}if(e.tatuagem&&S===-1){let Re=ce(De,60*o.arm,be);v(t,G(Re[0],Re[1],9,9,0,5),2.2,"#2b3a5e"),v(t,[ce(Re,-16,be),ce(Re,16,be)],1.6,"#2b3a5e")}}}if(ae!==2){if(e.jacket)P(t,Ke([_e,De],[54*c,48*c]),Ie,s);else if(P(t,Ke([_e,De],[46*c,42*c]),st,s),!e.tank&&!e.semCamisa){let Ge=Ke([Mt(-6),Mt(70*o.arm)],[60*c,56*c]);if(P(t,Ge,Ie,s),e.estampa&&t.clip(Ge,()=>Kn(t,e.estampa,e.shirt,e.shirt2??"#f8f4ea",_e[1]-60,_e[1]+110)),e.time){let yt=Mt(62*o.arm);v(t,[ce(yt,28*c,xe+Math.PI/2),ce(yt,28*c,xe-Math.PI/2)],6,e.shirt2??"#ffd400")}}}},Vt=(S=!1)=>({p:t,L:e,light:s,lw:c,psi:Te,lean:O,cor:N=>nt(N,S)}),an={hipY:ne,kT:o.torso*1.037,eixo:S=>_(S)+r*8,sw:o.sw,ww:o.ww,hw:o.hw},br=(S,N,B,ee,ae)=>{let{E:ue,W:_e,ua:De,fa:he}=B,xe=K((Math.abs(S<0?p[0]:m[0])-40)/110,0,1),be=[B.S0[0]-S*8*xe*(1-i),B.S0[1]-14*xe],ze=e.bionic===S,st=ze?Vs:nt(e.skin,ee);ae!==1&&e.bengala&&S===1&&(v(t,[ce(_e,20,he),[_e[0]+14,A-4]],11,"#6b4a2e"),v(t,[ce(_e,20,he),[_e[0]+14,A-4]],3,"#8a6442"));let Ie=S<0?n.propL:n.propR,Mt=S<0?n.propCorL:n.propCorR,Ge=Ie&&fa.includes(Ie),yt=S*se,Re=(Ge?Ie:void 0)??(S<0?n.pegaL:n.pegaR)??(Tt&&Tt.s===S?Tt.prop:void 0);if(Ie&&Ge&&ae!==1){let Oe=Zn(ke(S,B.S0,_e,S<0?p:m)),ut=bi(Ie,_e,he,Oe),xt=Math.sin(he);Es(t,Ie,ut.C,ut.ang*(1-K((S<0?n.alvoLk:n.alvoRk)??0,0,1)),Ji(xt,Oe),s,{cor:Mt,fase:n.fase,at:i,chao:A})}if(e.estilo?.mangaLarga&&ae!==1&&!ze&&Ia(t,e,ue,_e,nt(e.estilo.manga??e.shirt,ee),s,c),la(Vt(ee),{s:yt,S:be,E:ue,W:_e,z:B.b3?[B.b3.dS,B.b3.dE,B.b3.dW]:void 0,mao:N,pega:Re?kt[Re]:void 0,abre:S<0?n.abreL:n.abreR,forca:Ie?1:S<0?n.pegaLk:n.pegaRk,metal:ze,parte:ae,quebra:S<0?n.pulsoL:n.pulsoR,jaqueta:ze?void 0:e.estilo?.manga??e.jacket}),ae!==2&&!e.tank&&!e.jacket&&!ze&&!e.semCamisa&&!e.estilo?.manga){let Oe=ut=>[k(be[0],ue[0],ut/(150*o.arm)),k(be[1],ue[1],ut/(150*o.arm))];if(e.estampa&&t.clip(Ke([Oe(2),Oe(70*o.arm)],[50*c,50*c]),()=>Kn(t,e.estampa,e.shirt,e.shirt2??"#f8f4ea",be[1]-60,be[1]+110)),e.time){let ut=Oe(70*o.arm);v(t,[ce(ut,25*c,De+Math.PI/2),ce(ut,25*c,De-Math.PI/2)],6,e.shirt2??"#ffd400")}}if(ae!==1){if(Ie&&!Ge&&ci(t,Ie,_e,he,S,s,Mt,n.fase??0,st),e.relogio&&S===1&&v(t,[ce(ce(_e,-10,he),13*c,he+Math.PI/2),ce(ce(_e,-10,he),13*c,he-Math.PI/2)],10,e.relogio),e.tatuagem&&S===-1&&!e.jacket){let Oe=ce(ue,60*o.arm,he);v(t,G(Oe[0],Oe[1],9,9,0,5),2.2,"#2b3a5e"),v(t,[ce(Oe,-16,he),ce(Oe,16,he)],1.6,"#2b3a5e")}if(ze&&(n.blades??0)>.02)for(let Oe of[-1,0,1]){let ut=ce(ce(_e,-46,he),Oe*10,he+Math.PI/2),xt=ce(ut,50+150*n.blades-Math.abs(Oe)*24,he);P(t,[ce(ut,5,he+Math.PI/2),xt,ce(ut,5,he-Math.PI/2)],"#e8eef6",s,{rim:2.5})}}},yn=(S,N)=>{let B=j(S),ee=S*oe(N[0]),ae=N[1],ue=H===0&&Math.abs(N[0])>44,_e=ue?[B[0]+Math.sin(ee)*C,B[1]+Math.cos(ee)*C]:[B[0]+Math.sin(ee)*C*(1-.22*ae)+S*10*ae,B[1]+Math.cos(ee)*C*(1-.22*ae)],De=ee-Math.sign(ee||1)*ae*1.85,he=ue?[_e[0]+Math.sin(De)*I,Math.min(A-y,_e[1]+Math.cos(De)*I)]:[_e[0]+Math.sin(ee*.4)*I*(1-.22*ae)-S*6*ae,A-y];if(H>0){let Re=[B[0]+q*C*.95*i+S*16*(1-i),B[1]+W],Oe=[Re[0]+q*8*i+S*4*(1-i),A-y];_e[0]=k(_e[0],Re[0],H),_e[1]=k(_e[1],Re[1],H),he[0]=k(he[0],Oe[0],H)}if(!ue&&pe&&ae>0&&H<1){let Re=(1-H)*i*ae;_e[0]+=Se*C*.42*Re-S*10*ae*i,he[0]-=Se*I*.1*Re}Be[S<0?0:1]={H:B,K:[_e[0],_e[1]],A:[he[0],he[1]]};let xe=he[1]+y,be=S===Me,ze=nt(e.pants,be),st=nt(e.skin,be);if(a){let Re=(1-i)*(60*ae*(1-H)+150*H),Oe=K(i/.6,0,1),ut=Oe*Oe*(3-2*Oe);pa(Vt(be),{s:S*se,H:B,K:[_e[0],_e[1]],A:[he[0],he[1]],chao:xe,z:[0,Re*se,H*150*(1-i)*se],pe:k(de?180-S*22:ue?S*70:S*22,Se*90,ut),ar:Math.max(0,975-xe)});return}let Ie=i>.2?Math.sign(r):S*.35,Mt=50+30*i,Ge=e.calcado??(e.chinelo?"chinelo":"tenis");if(Ge==="chinelo"||Ge==="sandalia"){let Re=he[0]+(i<.3?S*8:Ie*14),Oe=i<.3?30:46;P(t,Ke([[Re-Oe,xe-5],[Re+Oe,xe-5]],[10,10]),nt(e.shoes,be),s,{rim:2.5}),P(t,i<.3?G(Re,xe-20,24,16):Ke([[he[0]-Ie*8,xe-22],[he[0]+Ie*34,xe-16]],[28,22]),st,s,{rim:3}),v(t,i<.3?F([Re-22,xe-12],[Re,xe-30],[Re+22,xe-12],6):[[he[0]+Ie*12,xe-30],[he[0]+Ie*22,xe-10]],7,nt(e.shoes,be)),Ge==="sandalia"&&v(t,i<.3?[[Re-20,xe-34],[Re+20,xe-34]]:[[he[0]-Ie*8,xe-34],[he[0]-Ie*4,xe-12]],6,nt(e.shoes,be))}else if(Ge==="descalco"){if(P(t,i<.3?G(he[0]+S*8,xe-14,30,15):Ke([[he[0]-Ie*12,xe-18],[he[0]+Ie*40,xe-10]],[30,18]),st,s,{rim:3}),i<.3)for(let Re=0;Re<4;Re++)v(t,[[he[0]+S*8-16+Re*10,xe-6],[he[0]+S*8-16+Re*10,xe-13]],2,X(st,[.72,.6,.58]))}else{let Re=Ge==="botina"?1.5:1,Oe=Ge==="sapato"?4:Ge==="tenisMola"?14:8,ut=Ge==="sapato"?X(e.shoes,[.55,.55,.6]):e.sole;if(i<.3){let xt=he[0]+S*8,ei=[...G(xt,xe-14*Re,34,26*Re,0,24,180,360),[xt+34,xe-2],[xt-34,xe-2]];if(P(t,ei,nt(e.shoes,be),s,{rim:3.5}),Ge==="botina")for(let Un=0;Un<3;Un++)v(t,[[xt-8,xe-46+Un*10],[xt+8,xe-46+Un*10]],2.5,X(e.shoes,[.6,.6,.6]));v(t,[[xt-32,xe-2-Oe*.5],[xt+32,xe-2-Oe*.5]],Oe,ut)}else{let xt=[he[0]+Ie*Mt,xe-8],ei=[he[0]-Ie*(14+10*i),xe-6],Un=[[ei[0],xe-34*Re],...F([he[0]+Ie*10,xe-40*Re],[he[0]+Ie*Mt*.7,xe-30],[xt[0],xe-14],6),[xt[0]+Ie*4,xe-2],[ei[0],xe-2]];P(t,Un,nt(e.shoes,be),s,{rim:3.5}),v(t,[[ei[0]+Ie*2,xe-3-Oe*.5],[xt[0]+Ie*2,xe-3-Oe*.5]],Oe,ut)}}let yt=e.shorts||e.skirt||e.vestido;P(t,Ke([_e,[he[0],he[1]-2]],[(yt?42:54)*c,(yt?34:46)*c]),yt?st:ze,s),P(t,Ke([B,_e],[(yt?54:68)*c,(yt?44:58)*c]),yt?st:ze,s),e.shorts&&P(t,Ke([ce(B,-10,ee),ce(B,C*.5,ee)],[74*c,66*c]),ze,s)},it=_n*o.head,Ye=[_(E)+(a?r*10:r*6+(pe?Se*i*8:0)),E-6+(a?3:0)];pe&&(Ce={ombroX:108*o.sw-22,ombroY:L+16,ombroZ:-6,braco:150*o.arm,antebraco:136*o.arm,shY:L,waistY:R,hipY:ne,HW:80*o.hw,hy:Ye[1]-it,R:it,eixo:S=>_(S)+r*8,psi:Te,cabT:a&&!de&&!u?d:void 0,cabRot:oe(n.headTilt??0)});let we=[Fe(-1,p),Fe(1,m)],Tt=null;if(a)for(let S of[1,-1]){let N=S<0?n.propL:n.propR,B=N?kt[N]?.outra:void 0,ee=S<0?m:p;if(!N||!B||(S<0?n.propR??n.maoR??n.alvoR:n.propL??n.maoL??n.alvoL))continue;let ae=S<0?0:1,ue=we[ae],_e=Zn(ke(S,ue.S0,ue.W,S<0?p:m)),De=bi(N,ue.W,ue.fa,_e),he=we[1-ae].S0,xe=ke(-S,he,we[1-ae].W,ee);if(xe.solto*=1-K((S<0?n.alvoLk:n.alvoRk)??((S<0?n.alvoL:n.alvoR)?1:0),0,1),xe.solto<.02||pe&&Math.abs(ee[1])>50)continue;let be=Ts(De.C,De.ang,B(_e)),ze=be;for(let Ie=0;Ie<8;Ie++){let Mt=Ln({...xe,prop:void 0,W:ze}),Ge=ce(ze,32,Mt.fa);ze=[ze[0]+(be[0]-Ge[0])*.7,ze[1]+(be[1]-Ge[1])*.7]}let st=we[1-ae].W;we[1-ae]=Ln({...xe,prop:void 0,W:[k(st[0],ze[0],xe.solto),k(st[1],ze[1],xe.solto)]}),xe.solto>.5&&(Tt={s:-S,prop:N});break}let cn=S=>(S<0?n.handL:n.handR)??"relaxed",Zt=we.map((S,N)=>pe&&S.b3&&Ce&&!ye[N]?sa(S.b3,N?1:-1,Me,Ce,[Ye[0],Ye[1]-it]):a?da(S,N?1:-1,Me,de,[Ye[0],Ye[1]-it],it):null),Pi=()=>{let S=n.pegaL?-1:1,N=S<0?0:1,B=ke(S,we[N].S0,we[N].W,S<0?p:m),ee=Math.sin(Ln({...B,W:Ns(n.solto.tipo,n.solto.C,B)}).fa);return Ji(ee,Zn(B))};if(a&&!de&&Zt.forEach((S,N)=>{let B=N?n.propR:n.propL;S&&B&&(N?1:-1)===Me&&i<.37&&kt[B]?.postura&&(!pe||ye[N])&&(S.cima=1,S.baixo=Math.max(1,S.baixo)),S&&(B==="microfone"||B==="pao")&&we[N].W[1]<L+120&&(S.baixo=2)}),a&&de&&Zt.forEach((S,N)=>{let B=we[N],ee=N?1:-1,ae=N?n.propR:n.propL,ue=ae&&kt[ae]?.postura||Tt?.s===ee||(N?n.alvoR??n.pegaR:n.alvoL??n.pegaL);if(!S||!ue||pe&&!ye[N]&&Tt?.s!==ee&&!(N?n.alvoR:n.alvoL))return;let _e=k(z,w,K((R-B.W[1])/(R-L),0,1));B.W[1]>L-20&&Math.abs(B.W[0]-_(B.W[1]))<_e+34&&Math.abs(B.E[0]-_(B.E[1]))>_e-6&&(S.baixo=0)}),a&&pe&&!de&&Zt.forEach((S,N)=>{let B=N?n.maoR:n.maoL,ee=(N?n.maoRk:n.maoLk)??(B?1:0);!S||!B?.ponta||ee<.45||(["nariz","boca","olhos","testa","queixo","bochecha","rosto","cabeca","orelha","pescoco"].includes(B.em)?S.baixo=2:(B.em==="bracoOposto"||B.em==="pulsoOposto")&&(S.baixo=1))}),a&&pe&&!de&&Me&&i>.7){let S=Me<0?0:1,N=Zt[S];if(N&&N.cima===0&&N.baixo===1&&!ye[S]&&Tt?.s!==Me&&!(S?n.maoR??n.alvoR:n.maoL??n.alvoL)){let B=we[S];(B.W[0]-B.S0[0])*r<40&&(N.baixo=0)}}let On=S=>{a&&n.solto&&S===(n.pegaL?Zt[0].baixo:n.pegaR?Zt[1].baixo:1)&&Es(t,n.solto.tipo,n.solto.C,n.solto.ang??0,n.solto.l??Pi(),s,{cor:n.solto.cor,fase:n.fase,at:i,chao:A});for(let N of Tt?[-Tt.s,Tt.s]:Me?[Me,-Me]:[-1,1]){let B=N<0?0:1,ee=Zt[B],ae=N<0?p:m;a&&pe&&!de&&N!==Me&&ee.cima===1&&ee.baixo===0&&(N<0?n.maoL:n.maoR)?.em!=="costas"&&(ee.baixo=1),ee.baixo===S&&ee.cima===S?on(N,ae,cn(N),we[B],0):(ee.baixo===S&&on(N,ae,cn(N),we[B],2),ee.cima===S&&on(N,ae,cn(N),we[B],1))}},io=()=>{for(let[S,N]of[[e.mochila,0],[e.mochilaTermica,34]]){if(!S)continue;let B=_(L+90)-r*(60+N),ee=(w+16+N)*(1-.45*i)+N*i,ae=L-6-N*1.4,ue=R+16;P(t,[[B-ee,ae+14],[B-ee+14,ae],[B+ee-14,ae],[B+ee,ae+14],[B+ee,ue],[B-ee,ue]],S,s),v(t,[[B-ee+8,ae+40],[B+ee-8,ae+40]],3,X(S,[.7,.7,.78]))}};if(de||io(),e.esferasCostas){let S=t.g;for(let N=0;N<5;N++){let B=Math.PI*.92+N/4*Math.PI*1.16+Math.sin((n.fase??0)*3+N)*.06,ee=_(L)+Math.cos(B)*168,ae=L+35+Math.sin(B)*168;S.save(),S.shadowColor=e.esferasCostas,S.shadowBlur=22,P(t,G(ee,ae,16,16,0,20),"#1e293b",s,{rim:3}),t.poly(G(ee,ae,9,9,0,16),e.esferasCostas,0),S.restore()}}if(e.capa){let S=r>=0?-1:1,N=(n.hairSwing??0)*24+Math.sin((n.fase??0)*4.8)*18,B=_(L)-w-8,ee=_(L)+w+8,ae=A-52,ue=e.capaForro??X(e.capa,[.78,.78,.88]),_e=[[B,L+6],[ee,L+6],...F([ee+S*24,R],[ee+S*68+N*.8,ne+90],[ee+S*92+N*1.2,ae-8],8),...F([_(ae)+S*65+N,ae+14],[_(ae)+S*10+N*.5,ae-6],[B+S*45+N*.6,ae+10],8),...F([B+S*32+N*.4,ne+90],[B+S*12,R],[B,L+6],8)];P(t,_e,ue,s,{rim:3.5});for(let De of[-.35,.05,.42])v(t,F([_(L)+De*w,L+24],[_(ne)+De*w*1.3+S*38+N*.5,ne+60],[_(ae)+De*w*1.6+S*64+N,ae-12],8),3,X(ue,[.72,.72,.8]))}if(e.cachecol){let S=r>=0?-1:1,N=(n.hairSwing??0)*24+Math.sin((n.fase??0)*5.2)*16,B=_(E)+r*8,ee=[[B+S*14,E+10],...F([B+S*72,E+12+N*.4],[B+S*128,E+46+N*.8],[B+S*158,E+96+N],8),[B+S*134,E+124+N],...F([B+S*104,E+80+N*.8],[B+S*56,E+46+N*.4],[B+S*8,E+38],8)];P(t,ee,X(e.cachecol,[.85,.85,.92]),s,{rim:3})}if(e.chapeu==="bandana"){let S=r>=0?1:-1,N=Math.sin((n.fase??0)*6)*10,B=e.chapeuCor??"#dc2626",ee=Ye[0]-S*it*.88,ae=Ye[1]-it-34;for(let ue of[0,16])P(t,[[ee,ae+ue*.4],...F([ee-S*32,ae+ue-6+N*.4],[ee-S*68,ae+ue+8+N],[ee-S*96,ae+ue+24+N],6),[ee-S*88,ae+ue+36+N],...F([ee-S*60,ae+ue+18+N],[ee-S*28,ae+ue+8+N*.4],[ee,ae+ue*.4+10],6)],X(B,[.86,.86,.92]),s,{rim:2})}a&&Os(e.hairStyle,u)?e.capuz||Us(t,e,Ye[0],Ye[1]-it,it,d,u,s,n.hairSwing??0,"corpo"):de||Oi(t,e,Ye[0],Ye[1]-it,it,r,s,n.hairSwing??0),pe||a?(Me&&yn(Me,Me<0?g:b),On(0)):Me&&(yn(Me,Me<0?g:b),on(Me,Me<0?p:m,(Me<0?n.handL:n.handR)??"relaxed"));for(let S of[-1,1])S!==Me&&yn(S,S<0?g:b);let vc=[[_(R+26)-J*.96,R+26],[_(R+26)+J*.96,R+26],[j(1)[0]+34*Z,ne+26],[_(ne),ne+34],[j(-1)[0]-34*Z,ne+26]];if(e.skirt||e.vestido){let S=ne+C*(e.vestido?.85:.62),N=(J+(e.vestido?44:34))*(1-.2*i),B=e.vestido?e.shirt:e.pants,ee=[[_(R+26)-J*.92,R+24],[_(R+26)+J*.92,R+24],[_(S)+N+10,S],...F([_(S)+N,S+4],[_(S),S+16],[_(S)-N,S+4],8),[_(S)-N-10,S]];if(a&&e.skirt&&!e.vestido){let ue=ne-26,_e=J*.84;ee[0]=[_(ue)+r*6-_e,ue],ee[1]=[_(ue)+r*6+_e,ue]}let ae=a&&H>.02?Gt([...ee.slice(0,2),...Be.flatMap(ue=>[...G(ue.H[0],ue.H[1],40*c,40*c,0,16),...G(k(ue.H[0],ue.K[0],.86*H),k(ue.H[1]+70*(1-H),ue.K[1]+6,H),37*c,37*c,0,16)])]):null;if(P(t,ae??ee,B,s),e.vestido&&e.estampa&&t.clip(ee,()=>Kn(t,e.estampa,B,e.shirt2??"#f8f4ea",R,S+30)),!ae)for(let ue of[-.5,0,.5])v(t,[[_(R)+ue*J*.8,R+40],[_(S)+ue*N*1.1,S+8]],3,X(B,[.7,.7,.78]))}else if(a){let S=o.hw*Z,N=B=>_(B)+r*4;t.poly([[N(ne-26)-66*S,ne-30],[N(ne-26)+66*S,ne-30],[N(ne)+58*S,ne+16],[N(ne)+12*S,ne+40],[N(ne)-12*S,ne+40],[N(ne)-58*S,ne+16]],e.pants,0),i<.7&&v(t,F([N(ne)+3,ne-10],[N(ne)+4,ne+14],[N(ne),ne+40],6),2.6,X(e.pants,[.62,.54,.6]))}else P(t,vc,e.pants,s);let ln=a&&e.estilo?{p:t,L:e,light:s,t:r,at:i,cst:de,lw:c,sx:_(L)+r*26,tx:_,neckY:E,shY:L,waistY:R,hipY:ne,SW:w,WW:z,HW:J,coxa:C,sole:A,torso:[],pernas:Be,fase:n.fase??0,swing:n.hairSwing??0,barriga:null}:null;ln&&Ea(ln);let Qe=_(E)+r*8;e.moletom&&!e.capuz&&P(t,G(Qe-r*20,E+6,74*(1-.3*i),34),X(e.jacket??e.shirt,[.82,.82,.9]),s),a||P(t,Ke([[Qe,E-34],[Qe,E+26]],[50*c,54*c]),X(e.skin,[.9,.86,.88]),s,{shadow:!1,rim:0});let Et=a?ba(Vt(),an):[[_(E+28)-34*Z,E+26],...F([_(L)-w+20,L+2],[_(L)-w-6,L+40],[_(L+110)-w+18,L+150],6),[_(R)-z-6,R],[_(R+40)-J,R+40],[_(R+40)+J,R+40],[_(R)+z+6,R],...F([_(L+110)+w-18,L+150],[_(L)+w+6,L+40],[_(L)+w-20,L+2],6),[_(E+28)+34*Z,E+26]],xr=()=>{if(!(o.belly>0))return null;let S=r>=0?1:-1,N=_(R-20)+S*i*(o.preg?110:40),B=o.preg?R-16:R-12;return G(N,B,(o.preg?J*.9:J*1.02+10)*(1-.3*i)+i*(o.preg?70:40),o.preg?88:74,0,40)};a&&o.belly>0&&P(t,xr(),e.shirt,s);let re=_(L)+r*26;if(e.jacket&&!de){a?tr(Vt(),an,Et,de?[we[1].S0,we[0].S0]:[we[0].S0,we[1].S0],de?[we[1].E,we[0].E]:[we[0].E,we[1].E],e.jacket):P(t,Et,e.jacket,s,{flat:.45});let S=44*(1-.3*i),N=[[re-S,E+22],...F([re-22,E+24],[re,E+40],[re+22,E+24],5),[re+S,E+22],[re+S*.82,R+40],[re-S*.82,R+40]];t.clip(Et,()=>{P(t,N,e.shirt,s,{rim:3}),e.estampa&&t.clip(N,()=>Kn(t,e.estampa,e.shirt,e.shirt2??"#f8f4ea",E,R+50))});for(let B of[-1,1]){if(B*r>.6)continue;let ee=1-.45*i;P(t,[[re+B*36*ee,E+14],[re+B*70*ee,E+24],[re+B*50*ee,E+76]],X(e.jacket,[.86,.88,.96]),s,{rim:3})}e.print&&i<.6&&zs(t,e.print,re,E+92,S*1.6,e.shirt)}else if(e.semCamisa){a?tr(Vt(),an,Et,de?[we[1].S0,we[0].S0]:[we[0].S0,we[1].S0],de?[we[1].E,we[0].E]:[we[0].E,we[1].E],e.skin):P(t,Et,e.skin,s,{flat:.45});let S=X(e.skin,[.78,.64,.62]),N=X(e.skin,[.62,.44,.44]),B=1-.42*i;t.clip(Et,()=>{for(let ee of[-1,1])v(t,F([re+ee*6*B,L+62],[re+ee*34*B,L+74],[re+ee*60*B,L+56],6),3.6,S);v(t,[[re,L+74],[re,R+6]],2.8,S);for(let ee of[104,134])v(t,[[re-26*B,L+ee],[re-6*B,L+ee+4]],2.6,S),v(t,[[re+6*B,L+ee+4],[re+26*B,L+ee]],2.6,S);v(t,[[re+22*B,L+34],[re+48*B,L+52]],3.2,N),v(t,[[re+28*B,L+46],[re+44*B,L+58]],2.4,N),v(t,[[re-44*B,L+92],[re-24*B,L+104]],2.8,N)})}else a?tr(Vt(),an,Et,de?[we[1].S0,we[0].S0]:[we[0].S0,we[1].S0],de?[we[1].E,we[0].E]:[we[0].E,we[1].E],e.shirt):P(t,Et,e.shirt,s,{flat:.45}),e.estampa&&t.clip(Et,()=>Kn(t,e.estampa,e.shirt,e.shirt2??"#f8f4ea",E,R+50)),e.tank&&t.clip(Et,()=>{for(let S of[-1,1]){let N=_(L)+S*(w+10),B=re+S*30;P(t,[[B+S*8,E+10],[N,L-10],[N,L+110],...F([_(L)+S*(w-6),L+100],[_(L)+S*(w-34),L+50],[B+S*18,E+40],6)],e.skin,s,{rim:0,shadow:!1})}P(t,F([re-34,E+20],[re,E+80],[re+34,E+20],10),e.skin,s,{rim:0,shadow:!1})}),e.time?v(t,[[re-30,E+24],[re,E+62],[re+30,E+24]],8,e.shirt2??"#ffd400"):a||v(t,F([re-30,E+26],[re,E+48],[re+30,E+26],6),5,X(e.shirt,[.7,.7,.8])),e.print&&i<.6&&!o.belly&&zs(t,e.print,re,E+110,118*(1-.4*i),e.shirt);if(a){let S=xa(Vt(),an,[Ye[0],Ye[1]-it],it);if(de&&!e.semCamisa){let N=Math.floor(S.length/2),B=S[0][1],ee=[...S.slice(N),S[0]].map(([ae,ue])=>[ae,B+(ue-B)*.5]);t.poly([...ee,...S.slice(0,N+1).map(([ae,ue])=>[ae,ue+5])],e.shirt,0),v(t,ee,5,X(e.shirt,[.7,.7,.8]))}else!e.semCamisa&&!e.time&&v(t,S.slice(0,Math.floor(S.length/2)+1),5,X(e.shirt,[.7,.7,.8]))}if(o.belly>0){let S=xr(),N=(e.vestido||!e.jacket,e.shirt);P(t,S,N,s,a?{rim:0,shadow:!1}:{flat:.4}),e.estampa&&t.clip(S,()=>Kn(t,e.estampa,N,e.shirt2??"#f8f4ea",R-96,R+70)),e.print&&i<.6&&zs(t,e.print,re,(o.preg?R-16:R-12)-10,110,e.shirt)}if(e.time&&i<.75){let S=re-34*(1-i),N=L+62;P(t,G(S,N,17,17),e.shirt2??"#ffd400",s,{shadow:!1,rim:2.5}),t.poly(G(S,N,10,10),e.shirt,0),t.dot(S,N,4,e.shirt2??"#ffd400")}if(e.moletom&&i<.8){let S=e.jacket??e.shirt,N=1-.4*i;P(t,[[re-50*N,R-30],[re+50*N,R-30],[re+64*N,R+30],[re-64*N,R+30]],X(S,[.92,.92,.97]),s,{rim:2.5});for(let B of[-1,1])v(t,[[re+B*14*N,E+32],[re+B*16*N,E+96]],4,"#f4f1ea")}if(e.colete){let S=1-.4*i;t.clip(Et,()=>{for(let N of[-1,1]){if(N*r>.6)continue;let B=[[re+N*26*S,E+26],[_(L)+N*(w+20),L+10],[_(L)+N*(w+20),R+44],[re+N*22*S,R+44]];P(t,B,e.colete,s,{rim:3});for(let ee of[L+70,R-6])v(t,[[re+N*26*S,ee],[_(ee)+N*(w+12),ee]],10,"#e9edf2")}})}if(e.avental&&i<.85){let S=1-.35*i,N=E+64,B=ne+C*.55;P(t,[[re-40*S,N],[re+40*S,N],[re+(z+4)*S,R],[re+(J+6)*S,B],[re-(J+6)*S,B],[re-(z+4)*S,R]],e.avental,s),v(t,[[re-36*S,N],[re-22*S,E+18]],5,e.avental),v(t,[[re+36*S,N],[re+22*S,E+18]],5,e.avental),v(t,[[_(R)-z-8,R+4],[_(R)+z+8,R+4]],5,X(e.avental,[.75,.75,.82])),P(t,[[re-26*S,R+30],[re+26*S,R+30],[re+26*S,R+64],[re-26*S,R+64]],X(e.avental,[.9,.9,.96]),s,{shadow:!1,rim:2})}if(e.jaleco&&i<.9){let S=e.jacket??"#f4f4f0",N=ne+C*.6,B=1-.4*i;for(let ee of[-1,1])P(t,[[re+ee*8*B,R+30],[_(R)+ee*(J+10),R+30],[_(N)+ee*(J+22),N],[re+ee*14*B,N]],S,s,{rim:3})}if(de)io();else if((e.mochila||e.mochilaTermica)&&i<.6)for(let S of[-1,1])v(t,F([_(L)+S*(w-34),L-2],[_(L+60)+S*(w-24),L+70],[_(R)+S*(z-6),R+6],6),12,X(e.mochila??e.mochilaTermica,[.78,.78,.86]));if(e.pochete&&i<.8&&(v(t,[[_(L)+w-30,L+8],[_(R)-z+10,R+10]],9,X(e.pochete,[.6,.6,.66])),P(t,Ke([[re-34,L+110],[re+20,L+96]],[44,40]),e.pochete,s,{rim:3})),e.corrente&&i<.8&&(v(t,F([re-26,E+26],[re,E+74],[re+26,E+26],10),4,ai),t.dot(re,E+76,6,ai)),e.cracha&&i<.8&&(v(t,[[re-22,E+26],[re-4,E+112],[re+22,E+26]],3.5,e.cracha),P(t,[[re-20,E+108],[re+14,E+108],[re+14,E+150],[re-20,E+150]],"#f8f4ea",s,{shadow:!1,rim:2}),t.poly([[re-16,E+114],[re+10,E+114],[re+10,E+122],[re-16,E+122]],e.cracha,0)),e.tie&&i<.75){let S=[[re-9,E+30],[re+9,E+30],[re+6,E+46],[re+15,R+10],[re,R+26],[re-15,R+10],[re-6,E+46]];P(t,S,e.tie,s,{rim:2.5})}if(e.capa){let S=_(L)-w+6,N=_(L)+w-6,B=[[S,L+6],...F([Qe-34,E+22],[Qe,E+34],[Qe+34,E+22],8),[N,L+6],[N-10,L+32],...F([Qe+28,E+56],[Qe,E+64],[Qe-28,E+56],8),[S+10,L+32]];P(t,B,e.capa,s,{rim:3}),P(t,G(re,E+48,12,12,0,16),ai,s,{shadow:!1,rim:2})}if(e.cachecol){let S=46*(1-.28*i),N=[...F([Qe-S,E-2],[Qe,E+6],[Qe+S,E-2],8),...F([Qe+S+5,E+26],[Qe,E+38],[Qe-S-5,E+26],8)];P(t,N,e.cachecol,s,{rim:3}),v(t,F([Qe-S+4,E+12],[Qe,E+22],[Qe+S-4,E+12],8),3.2,X(e.cachecol,[.74,.74,.82])),e.cachecol2&&v(t,F([Qe-S+8,E+22],[Qe,E+31],[Qe+S-8,E+22],8),6,e.cachecol2)}if(e.faixaCintura){let S=e.faixaCintura,N=X(S,[.76,.76,.86]),B=_(R+26)-(J+6),ee=_(R+26)+(J+6),ae=[...F([B,R+12],[_(R+14),R+22],[ee,R+12],6),...F([ee+3,R+44],[_(R+44),R+52],[B-3,R+44],6)];P(t,ae,S,s,{rim:2.5}),v(t,F([B+4,R+28],[_(R+28),R+37],[ee-4,R+28],6),3,N);let ue=r>=0?-1:1,_e=(n.hairSwing??0)*18+Math.sin((n.fase??0)*5.8)*14,De=_(R+30)+ue*(J*.42),he=R+38;for(let[xe,be]of[[112,0],[88,ue*18]])P(t,[[De+be-10,he],[De+be+10,he],...F([De+be+ue*18+_e*.4,he+xe*.55],[De+be+ue*28+_e,he+xe],[De+be+ue*10+_e,he+xe+6],6),[De+be-10+ue*12+_e*.7,he+xe*.55]],S,s,{rim:2});P(t,G(De,he,15,13,0,14),S,s,{shadow:!1,rim:2})}if(e.core&&i<.7){let[S,N]=[re-26*(1-i),L+70],B=t.g;B.save(),B.shadowColor="#ffd35a",B.shadowBlur=26,t.poly(G(S,N,20,20),"#3a3f4a",0),B.restore(),t.poly(G(S,N,12,12),"#ffe28a",0),t.poly(G(S,N,6,6),"#fffbe8",0),v(t,G(S,N,20,20),3,"#9aa3b2")}if(ln&&(ln.torso=Et,ln.barriga=xr(),Ca(ln)),pe||a)On(1);else if(Me){let S=-Me;on(S,S<0?p:m,(S<0?n.handL:n.handR)??"relaxed")}else for(let S of[-1,1])on(S,S<0?p:m,(S<0?n.handL:n.handR)??"relaxed");ln&&Ra(ln),o.head!==1&&(t.g.save(),t.g.translate(Ye[0],Ye[1]),t.g.scale(o.head,o.head),t.g.translate(-Ye[0],-Ye[1]));try{rd(t,e,a?{...n,costas:u}:n,[Ye[0],Ye[1]-_n],d,s,!0)}finally{o.head!==1&&t.g.restore()}(pe||a)&&On(2),n.juntas&&Be[0]&&Be[1]&&n.juntas({ombro:[we[0].S0,we[1].S0],cotovelo:[we[0].E,we[1].E],punho:[we[0].W,we[1].W],quadril:[Be[0].H,Be[1].H],joelho:[Be[0].K,Be[1].K],tornozelo:[Be[0].A,Be[1].A],pescoco:[_(E),E],cabeca:[Ye[0],Ye[1]-it],R:it,chao:A,braco3:[we[0].b3,we[1].b3],...a?{ponta:[-1,1].map((S,N)=>ua(we[N],S<0?n.handL:n.handR,S<0?n.pulsoL:n.pulsoR,c))}:{}}),n.field&&nd(t,T,(A+E-_n*2)/2,n.field,n.fieldHit??0)},Vs="#8e98a8",rr="#ffcf4a",td=(t,e,n,r,i,s,o,c,a,l,h)=>{let f=a?X(Vs,[.8,.8,.86]):Vs;Oa(t,r,s,o,c,f,l),P(t,Ke([n,ce(r,-6,s)],[44,40]),f,l),P(t,Ke([e,n],[52,46]),X(f,[.92,.94,1]),l);let u=t.g;if(u.save(),u.shadowColor=rr,u.shadowBlur=12,v(t,[ce(n,14,s),ce(r,-24,s)],3.5,rr),v(t,[ce(e,26,i),ce(n,-16,i)],3.5,rr),t.poly(G(n[0],n[1],9,9),rr,0),u.restore(),v(t,[ce(ce(n,34,s),18,s+Math.PI/2),ce(ce(n,34,s),18,s-Math.PI/2)],3,X(f,[.6,.6,.66])),h>.02)for(let d of[-1,0,1]){let p=ce(ce(r,-46,s),d*10,s+Math.PI/2),m=ce(p,50+150*h-Math.abs(d)*24,s);P(t,[ce(p,5,s+Math.PI/2),m,ce(p,5,s-Math.PI/2)],"#e8eef6",l,{rim:2.5})}},nd=(t,e,n,r,i)=>{let s=t.g,o=290,c=470,a=G(e,n,o,c,0,72);if(s.save(),s.globalAlpha=.18*r,t.poly(a,"#9fe8ff",0),s.globalAlpha=(.55+.45*i)*r,s.shadowColor="#7fe0ff",s.shadowBlur=24,s.beginPath(),t.path(a,!0),s.strokeStyle="#c8f6ff",s.lineWidth=6,s.stroke(),i>0){s.globalAlpha=i*r;for(let l=-3;l<=3;l++)for(let h=-5;h<=5;h++){let f=e+l*70+h%2*35,u=n+h*60;((f-e)/o)**2+((u-n)/c)**2>.95||v(t,G(f,u,32,32,0,6),2.5,"#d8fbff")}}s.restore()},zs=(t,e,n,r,i,s)=>{let o=t.g,[c,a]=t.P(n,r);o.save(),o.font="bold 22px Arial",o.textAlign="center",o.textBaseline="middle";let l=o.measureText(e).width,h=Math.min(1,i/l);o.translate(c,a),o.scale(h,h),o.globalAlpha=.55;let f=parseInt(s.slice(1,3),16)+parseInt(s.slice(3,5),16)+parseInt(s.slice(5,7),16);o.fillStyle=f>450?"#2b2f45":"#fdf8ee",o.fillText(e,0,0),o.restore()},Da=(t,e,n)=>{let r=o=>[1,3,5].map(c=>parseInt(o.slice(c,c+2),16)),i=r(t),s=r(e);return"#"+i.map((o,c)=>Math.round(k(o,s[c],n)).toString(16).padStart(2,"0")).join("")},id=(t,e)=>{let n=e.fase??(e.breathe??0)*3,r=Math.sin(n*1.3),i=Math.sin(n*.83+1.7);return e.expr==="smile"&&(t={...t,lidUp:[.95,.95],lidLow:[.2,.2],mouthOpen:0,mouthCorner:[.75,.75],mouthW:1,cheek:.35}),{...t,look:e.look??t.look,mouthCorner:[t.mouthCorner[0]+.1+.1*r,t.mouthCorner[1]+.1+.14*i],browOut:[t.browOut[0]+.12*i,t.browOut[1]+.12*r],browIn:[t.browIn[0]+.08*r,t.browIn[1]+.08*r]}},rd=(t,e,n,r,i,s=oe(-125),o=!1)=>{let c=!!e.anat?.fem&&!e.material,a=c&&er(e)>0,l=c?{...e,cilios:!0,sobrancelha:"fina",blush:!0,lip:e.labio??(a?Da(e.skin,"#c2455a",.5):Da(e.skin,"#d9707c",.28))}:e,h=o?null:Sn(l.material),f=c&&n.face===void 0?id(jt(n.expr??"neutral"),n):n.face!==void 0?jt(n.face,n.faceAmt??1):n.headPitch?jt(n.expr??"neutral"):null,u=f&&n.headPitch?{...f,headPitch:f.headPitch+n.headPitch}:f,d=u&&e.anat&&!e.material&&n.look?{...u,look:n.look}:u,p=e.anat&&!e.material?e.estilo:void 0,m=Math.abs(i),x=_n,[g,b]=r,M=oe((n.headTilt??0)+(d?d.headTilt:0)),T=t.rot;t.rot=M?[M,g,b+x]:null;let A=n.expr??"neutral",C=!!l.anat&&!l.material,I=g+i*x*(C?.37:.5),y=C?i*.29:i,U=l.jacket??l.shirt,H=C&&Os(l.hairStyle,n.costas),q=Z=>Us(t,l,g,b,x,i,!!n.costas,s,n.hairSwing??0,Z);H&&!l.capuz&&(o||q("corpo"),q("tras")),!H&&!o&&!l.capuz&&Oi(t,l,g,b,x,i,s,n.hairSwing??0),l.capuz?P(t,G(g-i*10,b-12,x+24,x+8,0,48),X(U,[.82,.82,.9]),s):H||uo(t,l,g,b,x,i,s),l.hairStyle==="coque"&&!n.costas&&!H&&P(t,G(g-i*30,b-x-8,34,30),l.hair,s);let W=()=>{let Z=i>0?-1:1,O=g+Z*x*.94*Math.cos(oe(jn(m)));od.includes(l.hairStyle)&&(P(t,G(O,b+10,17,22),l.skin,s,{rim:3,shadow:!1}),v(t,F([O+Z*3,b-1],[O+Z*-8,b+8],[O+Z*2,b+20],5),3,X(l.skin,[.72,.6,.58])),Ui(t,l.brinco,O,b+10,s))};if(C)for(let Z of[-1,1]){if(m>.12&&!n.costas&&Z*i<0)continue;let O=g+Z*x*(.94-(Z*i>0?.5*m:.3*m));P(t,G(O+(p?Z*9*(ir(l)-1):0),b+10,18*(p?ir(l):1),22*(p?ir(l):1)),l.skin,s,{rim:3}),n.costas||v(t,F([O+Z*4,b+2],[O+Z*9,b+10],[O+Z*4,b+19],4),3,X(l.skin,[.72,.6,.58])),Ui(t,l.brinco,O,b+10,s)}else for(let Z of[-1,1]){if(i*Z>.55)continue;let O=g+Z*x*.94*(1-.5*Math.max(0,i*Z))-i*x*.4*(Z*i<0?1:.2);P(t,G(O,b+10,18,22),l.skin,s,{rim:3}),v(t,F([O+Z*4,b+2],[O+Z*9,b+10],[O+Z*4,b+19],4),3,X(l.skin,[.72,.6,.58])),Ui(t,l.brinco,O,b+10,s)}p&&Sa(t,l,g,b,x,i,s);let Y=Z=>p?ya(p,Z,g,b,x):Z;if(P(t,l.anat&&!l.material?Y(G(g,b,x,x,0,56).map(([Z,O])=>{let R=K((O-b)/x,0,1);return[g+i*5*R+(Z-g)*(1-(c?.2:.13)*R*R),O+(c?3:5)*R*R]})):G(g,b,x,x,0,56),l.skin,s,{flat:.5,rim:5}),n.costas){H?q("frente"):cd(t,l,g,b,x,i,s),!H&&ad(l.hairStyle)&&Oi(t,l,g,b,x,i,s,n.hairSwing??0),l.capuz||Tr(t,l.chapeu,l.chapeuCor??"#3a6ea5",l.chapeuCor2??"#f2c14e",g,b,x,i,s),p&&(Fs(t,l,g,b,x,i,!0,n.fase??0,n.hairSwing??0),Bs(t,l,g,b,x,i,!0,s,I)),l.fone&&Pr(t,l.fone,g,b,x,i,s),t.rot=T,h!==null&&Sn(h);return}if(l.pele&&go(t,l.pele,l.skin,g,b,x,I,y,s),po(t,l.barba,l.barbaCor??l.hair,g,b,x,I,y,s),l.blush&&!d)for(let Z of[-1,1])y*Z<-.6||(t.g.save(),t.g.globalAlpha=.32,t.poly(G(I+Z*36*(1-.4*m),b+22,13,8),"#ff6f7d",0),t.g.restore());let ne=i>=0?1:-1;if(p&&Aa(t,l,I,b,i,s)||(c?v(t,F([I+2*ne+i*5,b+10],[I+7*ne+i*8,b+15],[I+1*ne+i*4,b+19],6),3.8,X(l.skin,[.62,.48,.44])):C?v(t,F([I+2*ne+i*5,b+1],[I+9*ne+i*9,b+14],[I+1*ne+i*4,b+20],6),4.5,X(l.skin,[.62,.48,.44])):m>.6?P(t,G(g+ne*(x-3),b+12,13,11),l.skin,s,{shadow:!1,rim:3}):v(t,F([I+2*ne,b+2],[I+8*ne+i*6,b+14],[I+1*ne,b+20],5),4.5,X(l.skin,[.62,.48,.44]))),H?q("frente"):ho(t,l,g,b,x,i,s)||sd(t,l,g,b,x,i,s),C&&m>.12&&!l.capuz&&W(),l.capuz){let Z=t.g,O=G(g-i*8,b-6,x+24,x+22,0,48),R=G(I+i*6,b+24,x*.82*(1-.25*m),x*.98,0,48);Z.save(),t.path(O,!0),Z.clip(),Z.shadowColor="rgba(14,10,30,0.3)",Z.shadowBlur=8,Z.shadowOffsetY=4,Z.beginPath(),Z.rect(-5e3,-5e3,1e4,1e4),R.forEach(([L,E],_)=>{let[w,z]=t.P(L,E);_?Z.lineTo(w,z):Z.moveTo(w,z)}),Z.closePath(),Z.fillStyle=U,Z.fill("evenodd"),Z.shadowColor="transparent",ii(t,R,U,s,4),v(t,R,2,X(U,[.6,.6,.7])),Z.restore();for(let L of[-1,1])i*L>-.5&&v(t,[[I+i*6+L*x*.5,b+x*.78],[I+i*6+L*x*.46,b+x*1.25]],4,"#f4f1ea")}if(l.hairStyle==="calvicie"&&fo(t,g,b,x),d){let Z={...p?wa(d,p):d,blush:l.blush?Math.max(d.blush,.65):d.blush,fx:n.sweat?{...d.fx,sweat:Math.max(d.fx.sweat??0,1)}:d.fx};if(co(t,l,Z,g,b,x,I,y,s,n.fase??0,n.blink??0),l.olhosGlow){let O=t.g;for(let R of[-1,1]){if(y*R<-.35&&m>.65)continue;let L=I+R*26*(1-.35*Math.abs(y)),E=b-4,[_,w]=t.P(L,E);O.save(),O.globalCompositeOperation="lighter";let z=O.createRadialGradient(_,w,2,_,w,28);z.addColorStop(0,"#ffffff"),z.addColorStop(.35,l.olhosGlow),z.addColorStop(1,"rgba(0,0,0,0)"),O.fillStyle=z,O.beginPath(),O.arc(_,w,28,0,Math.PI*2),O.fill(),O.restore()}}l.glasses&&!l.oculos&&Er(t,"redondo","#2b2733",I,b,y),l.patch&&Ua(t,l.patch,n.patchGlow??0,I,b,y,g)}else if(ld(t,l,n,A,I,b,y,g),ud(t,A,I+i*6,b+40,22*(1-.35*Math.abs(y))),n.sweat||A==="nervous"){let Z=g+(i>0?-1:1)*(x-8),O=b-28;P(t,[[Z,O-16],...F([Z+9,O+2],[Z,O+12],[Z-9,O+2],6)],"#bfe6ff",s,{shadow:!1,rim:2.5})}p&&(Ta(t,l,g,b,x,I,y,s,i,d?.mouthOpen??(["laugh","grin","shock","surprise"].includes(A)?1:0)),Fs(t,l,g,b,x,i,!1,n.fase??0,n.hairSwing??0)),mo(t,l.barba,l.barbaCor??l.hair,I,b,y,s),Er(t,l.oculos,l.oculosCor??"#2b2733",I,b,y),l.capuz||Tr(t,l.chapeu,l.chapeuCor??"#3a6ea5",l.chapeuCor2??"#f2c14e",g,b,x,i,s),p&&Bs(t,l,g,b,x,i,!1,s,I),n.luzTela&&bo(t,g,b,x,n.luzTela),l.fone&&Pr(t,l.fone,g,b,x,i,s),t.rot=T,h!==null&&Sn(h)},Kn=(t,e,n,r,i,s)=>{let o=t.g,c=-200,a=800;switch(e){case"listras":for(let l=i;l<s;l+=28)t.poly([[c,l],[a,l],[a,l+12],[c,l+12]],r,0);break;case"xadrez":o.save(),o.globalAlpha=.5;for(let l=i;l<s;l+=40)t.poly([[c,l],[a,l],[a,l+16],[c,l+16]],r,0);for(let l=c;l<a;l+=40)t.poly([[l,i],[l+16,i],[l+16,s],[l,s]],r,0);o.restore();break;case"poa":for(let l=i,h=0;l<s;l+=30,h++)for(let f=c+h%2*15;f<a;f+=30)t.dot(f,l,5,r);break;case"floral":case"chita":{let l=e==="chita",h=l?74:50,f=l?13:6,u=l?["#c5283d","#f2c14e","#3a6ea5"]:[r];for(let d=i,p=0;d<s+h;d+=h,p++)for(let m=c+p%2*h*.5,x=0;m<a;m+=h,x++){let g=u[(x+p)%u.length];l&&t.poly(G(m+18,d+14,14,7,30),"#2e8b57",0);for(let b=0;b<5;b++){let M=b/5*Math.PI*2;t.dot(m+Math.cos(M)*f,d+Math.sin(M)*f,f*.75,g)}t.dot(m,d,f*.55,l?"#fff3c4":"#f2c14e")}break}case"camuflado":{let l=f=>{let u=Math.sin(f*12.9898)*43758.5453;return u-Math.floor(u)},h=[r,X(n,[.7,.72,.68]),Pe(n,r,.5)];for(let f=0;f<70;f++){let u=c+l(f)*(a-c),d=i+l(f+99)*(s-i);t.poly(G(u,d,18+l(f+7)*22,10+l(f+3)*14,l(f+5)*180,14),h[f%3],0)}break}case"degrade":{let[,l]=t.P(0,i),[,h]=t.P(0,s),f=o.createLinearGradient(0,l,0,h);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,r),o.save(),o.fillStyle=f,o.fillRect(-2e3,Math.min(l,h)-10,5e3,Math.abs(h-l)+20),o.restore();break}}},sd=(t,e,n,r,i,s,o)=>{let c=-s*8,a=[],l=(f,u,d,p=n+c,m=r,x=40)=>{for(let g=0;g<=x;g++){let b=oe(f+(u-f)*g/x);a.push([p+Math.cos(b)*d(b),m+Math.sin(b)*d(b)])}},h=(f,u,d,p)=>{let m=n+i*.86+c*.5,x=n-i*.86+c*.5;for(let g=0;g<=d;g++){let b=m+(x-m)*g/d,M=g%2===0;a.push([b+s*10,(M?f:u)+0])}};if(e.hairStyle==="cachos"){l(150,390,f=>i+14+8*Math.abs(Math.sin(f*7)),n+c,r-6,84);for(let f=0;f<=8;f++){let u=n+i*.95-i*1.9*f/8+s*10,d=r-30-(f%2?12:0);a.push([u,d])}}else if(e.hairStyle==="espetado")l(160,380,f=>i+8+(Math.sin(f)<-.2?22*Math.max(0,Math.sin(f*9)):0),n+c,r,90),h(r-30,r-46,7,!0);else if(e.hairStyle==="coque")l(165,375,()=>i+5),a.push([n+i*.7+c,r-22],[n+i*.1+c+s*20,r-58],[n-i*.75+c,r-20]);else if(e.hairStyle==="careca"){for(let f of[-1,1]){let u=[];for(let d=0;d<=12;d++){let p=oe(f<0?150+d*4:30-d*4);u.push([n+c+Math.cos(p)*(i+6),r+Math.sin(p)*(i+6)])}u.push([n+c+f*i*.82,r-30],[n+c+f*i*.7,r-8]),P(t,u,e.hair,o,{rim:3})}return}else l(162,378,()=>i+8),h(r-34,r-46,6,!1);if(P(t,a,e.hair,o,{flat:.5,rim:4}),e.hairShine){let f=t.g;f.save(),f.globalAlpha=.55,v(t,F([n-i*.5+c,r-i*.72],[n+c,r-i-4],[n+i*.45+c,r-i*.78],8),7,"#ffffff"),f.restore()}if(e.hairStyle==="cachos")for(let f=0;f<6;f++){let u=oe(200+f*28),d=i*.7;v(t,G(n+c+Math.cos(u)*d,r-6+Math.sin(u)*d,9,8,0,10,20,250),3,Pe(e.hair,"#ffffff",.22))}},od=["curto","espetado","coque","careca","calvicie","degrade","raspado","moicano","rabo","coqueAlto","nago","crespoCurto","animeEspetado","animeGoku"],ad=t=>["lisoLongo","franja","boxBraids","dreads","chanel","cacheado"].includes(t),cd=(t,e,n,r,i,s,o)=>{let c=e.hairStyle,a=Math.abs(s),l=s>=0?1:-1,h=[],f=["cachos","blackPower","afroPuff","crespoCurto","cacheado"].includes(c)?8:0;if(c==="raspado"||c==="careca")return;let u=c==="careca"||c==="calvicie"?-8:0,d=140,p=360+k(40,-38,a);for(let m=0;m<=80;m++){let x=oe(d+(p-d)*m/80),g=i+7+f*Math.abs(Math.sin(x*7))+(c.includes("spetado")&&Math.sin(x)<-.2?20*Math.max(0,Math.sin(x*9)):0);h.push([Math.cos(x)*g,u?Math.max(k(14,-16,Math.min(1,Math.abs(Math.cos(x))**2.4)),Math.sin(x)*g):Math.sin(x)*g])}h.push(...F([i*k(.78,.5,a),k(50,4,a)],[i*.1,i*k(.86,.7,a)],[-i*.78,50],8)),P(t,h.map(([m,x])=>[n+l*m,r+x]),e.hair,o,{flat:.5,rim:4});for(let m of[-.4,0,.4])v(t,F([n+m*i*.7,r-i*.5],[n+m*i*1.1,r],[n+m*i,r+i*.4],6),2.4,Pe(e.hair,"#ffffff",.16));c==="coque"&&P(t,G(n-s*30,r-i*.75,34,30),e.hair,o,{rim:4})},ld=(t,e,n,r,i,s,o,c)=>{let a=Math.abs(o),l=K(n.blink??0,0,1),[h,f]=n.look??[0,0],u=r==="shock"?1.3:r==="surprise"?1.15:1;for(let d of[-1,1]){let p=o*d<-.3;if(p&&a>.7)continue;let m=p?1-.45*a:1,x=i+d*27*(1-.35*a),g=s-4,b=14*u,M=b*m;if(l>.6||r==="laugh"){v(t,F([x-M,g+2],[x,g-10],[x+M,g+2],6),4.5,Lt);continue}if(r==="effort"){v(t,[[x-d*M,g-8],[x+d*M*.6,g],[x-d*M,g+8]],4.5,Lt);continue}let T=G(x,g,M,b*(1-l*.8));t.poly(T,"#ffffff",0);let A=r==="shock"?4:5.5,C=x+K(h*6+o*5,-M+A+2,M-A-2),I=g+f*5;t.clip(T,()=>{e.iris&&(e.irisGlow?(t.g.save(),t.g.shadowColor=e.iris,t.g.shadowBlur=14,t.dot(C,I,A*2,e.iris),t.g.restore()):t.dot(C,I,A*2,e.iris)),t.dot(C,I,A,Lt);let y=r==="sad"||r==="smug"?.45:r==="angry"?.3:0;if(y){let U=g-b+2*b*y,H=r==="angry"?d*-6:r==="sad"?d*5:0;t.poly([[x-M-2,g-b-2],[x+M+2,g-b-2],[x+M+2,U-H],[x-M-2,U+H]],e.skin,0),v(t,[[x-M-2,U+H],[x+M+2,U-H]],3.5,Lt)}}),t.g.save(),t.path(T,!0),t.g.strokeStyle=Lt,t.g.lineWidth=3.2,t.g.stroke(),t.g.restore()}if(e.glasses)for(let d of[-1,1]){if(o*d<-.3&&a>.7)continue;let p=i+d*27*(1-.35*a),m=o*d<-.3?1-.45*a:1;v(t,G(p,s-4,21*m,19,0,28),4,"#2b2733"),d<0&&a<.7&&v(t,[[p+21*m,s-6],[i+27*(1-.35*a)-21,s-6]],4,"#2b2733")}for(let d of[-1,1]){if(o*d<-.3&&a>.7)continue;let p=o*d<-.3?1-.45*a:1,m=i+d*27*(1-.35*a),x=0,g=0,b=0;r==="shock"?b=-12:r==="surprise"?b=-8:r==="angry"||r==="effort"?(x=9,g=-5):r==="sad"||r==="worried"||r==="nervous"?(x=-9,g=4):r==="smug"?(x=d>0?-6:3,g=d>0?-2:3):(r==="grin"||r==="smile"||r==="laugh")&&(b=-4);let M=s-30+b;v(t,[[m-d*4*p,M+x],[m+d*16*p,M+g]],9,X(e.hair,[.8,.8,.8]))}e.patch&&Ua(t,e.patch,n.patchGlow??0,i,s,o,c)},Ua=(t,e,n,r,i,s,o)=>{let c=Math.abs(s),a=s*e<-.3;if(a&&c>.7)return;let l=a?1-.45*c:1,h=r+e*27*(1-.35*c),f=i-3,u=t.g,d=o??r-s*_n*.5,p=_n,m="#151b2c";v(t,F([h-e*12*l,f-15],[d-e*p*.2,i-p*.5],[d-e*p*.78,i-p*.62],8),6,m),v(t,F([h+e*17*l,f-8],[h+e*30*l,f-13],[d+e*p*.88,i-p*.3],8),6,m),n>.01&&(u.save(),u.globalAlpha=.5*n,u.shadowColor="#5ff0e0",u.shadowBlur=24*n,t.poly(G(h,f,24*l,22),"#5ff0e0",0),u.restore()),t.poly(G(h,f,22*l,20),"#1a2238",0),v(t,G(h,f,22*l,20,0,32),3.4,"#0b101c"),n>.01?(u.save(),u.shadowColor="#5ff0e0",u.shadowBlur=14*n,v(t,G(h,f,16*l,14.5,0,32),2,Pe("#2b3a5e","#7ffcef",n)),u.restore()):v(t,G(h,f,16*l,14.5,0,32),1.8,"#2b3a5e"),v(t,F([h-8*l,f+5],[h-1*l,f-4],[h+7*l,f+5],6),2.6,"#ffd400")},ud=(t,e,n,r,i)=>{let s="#3a1620";switch(e){case"neutral":v(t,[[n-i*.55,r],[n+i*.55,r]],4.5,Lt);break;case"smile":v(t,F([n-i,r-4],[n,r+8],[n+i,r-4],6),4.5,Lt);break;case"smug":v(t,F([n-i*.7,r+2],[n+i*.2,r+4],[n+i,r-7],6),4.5,Lt);break;case"sad":case"worried":v(t,F([n-i*.8,r+6],[n,r-4],[n+i*.8,r+6],6),4.5,Lt);break;case"angry":v(t,[[n-i*.75,r+3],[n+i*.75,r-1]],5,Lt);break;case"surprise":t.poly(G(n,r+3,7,9),s,0);break;case"nervous":{let o=[];for(let c=0;c<=8;c++)o.push([n-i+2*i*c/8,r+(c%2?-3:3)]);v(t,o,4,Lt);break}case"effort":{let o=[[n-i,r-6],[n+i,r-6],[n+i*.85,r+8],[n-i*.85,r+8]];t.poly(o,"#ffffff",0),v(t,[[n-i,r+1],[n+i,r+1]],2.5,"#8a8a96"),t.g.save(),t.path(o,!0),t.g.strokeStyle=Lt,t.g.lineWidth=3.5,t.g.lineJoin="round",t.g.stroke(),t.g.restore();break}case"grin":case"laugh":{let o=e==="laugh"?30:18,c=[[n-i-2,r-6],...F([n-i,r-4],[n,r+o],[n+i,r-4],10),[n+i+2,r-6]];t.poly(c,s,0),t.clip(c,()=>{t.poly([[n-i-4,r-9],[n+i+4,r-9],[n+i+4,r],[n-i-4,r]],"#ffffff",0),t.poly(G(n+2,r+o*.85,i*.55,o*.42),La,0)});break}case"shock":{let o=G(n,r+6,13,20);t.poly(o,s,0),t.clip(o,()=>t.poly(G(n+2,r+22,10,9),La,0));break}}};var Hs={skin:"#f1c7a3",hair:"#6b4226",hairStyle:"curto",iris:"#5a3a22",shirt:"#2f6fd1",pants:"#e8c33a",shoes:"#2a4fa8",sole:"#f4f1ea"},ka={...Hs,patch:1};var Fa={mulher:"adulta",cabeloCheio:!0,skin:"#b07045",hair:"#2b1a12",hairStyle:"cachos",iris:"#3a2214",shirt:"#2a9d8f",pants:"#2f3542",shoes:"#f4f1ea",sole:"#c9c3b8",blush:!0},Ba={skin:"#efc19a",hair:"#b9bcc4",hairStyle:"curto",shirt:"#f4f1ea",jacket:"#2b2f3a",tie:"#b3262e",pants:"#2b2f3a",shoes:"#1b1b1f",sole:"#0f0f12"};var or={skin:"#c98a5c",hair:"#3a2418",hairStyle:"cachos",iris:"#6b3f22",shirt:"#3d5a80",pants:"#2f3542",shorts:!0,shoes:"#3fa34d",sole:"#2f7a3a",chinelo:!0,print:"@Rickidiculo"},dd={...or,hair:"#d9dde4",hairShine:!0,iris:"#ffc62e",irisGlow:!0},za={...dd,bionic:1,core:!0},Mg={...or},Va={skin:"#e9b48c",hair:"#f2f2f0",hairStyle:"curto",glasses:!0,shirt:"#f7f6f2",tank:!0,pants:"#1c1c22",shoes:"#2a2622",sole:"#141210"},Ga={skin:"#f0c49a",hair:"#e3c46a",hairStyle:"espetado",shirt:"#1f3566",pants:"#18181d",shoes:"#f4f1ea",sole:"#c9c3b8"},Ha={mulher:"jovem",skin:"#f3d2b6",hair:"#6b4226",hairStyle:"coque",shirt:"#7a1f35",pants:"#1f2a4a",skirt:!0,shoes:"#f4f1ea",sole:"#c9c3b8",blush:!0};var Ws={skin:"#8f5635",hair:"#231815",hairStyle:"cachos",shirt:"#14907f",pants:"#f1ece0",shoes:"#e2453c",sole:"#f4f1ea",chinelo:!0,faixa:"#ffc933",iris:"#4a2c1c",print:"@Rickidiculo",anat:{musculo:.5}},fd={...Ws,corda:"#ffc933"},Sg={...fd,hair:"#dfe6f2",iris:"#8fe8ff",irisGlow:!0},Xs={mulher:"adulta",skin:"#9a5f3c",hair:"#3a2018",hairStyle:"coque",shirt:"#c2417a",pants:"#c2417a",skirt:!0,shoes:"#2f7fd6",sole:"#f4f1ea",chinelo:!0,argola:"#ffcf4a",iris:"#3a2116",anat:{musculo:.35,fem:!0}},wg={...Xs,descalco:1},Wa={mulher:"adulta",skin:"#7f4b30",hair:"#d9d6d2",hairStyle:"coque",shirt:"#fbf8f0",pants:"#f4efe2",skirt:!0,shoes:"#b98a4a",sole:"#f4f1ea",chinelo:!0,argola:"#e8dcc0",rugas:!0,corda:"#e8dcc0",iris:"#3a2116",anat:{musculo:.2,fem:!0}};var qa=30,V={linear:t=>t,smooth:t=>t*t*(3-2*t),smoother:t=>t*t*t*(t*(6*t-15)+10),inQuad:t=>t*t,outQuad:t=>1-(1-t)*(1-t),inCubic:t=>t*t*t,outCubic:t=>1-Math.pow(1-t,3),inOut:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,outQuart:t=>1-Math.pow(1-t,4),outBack:t=>1+2.70158*Math.pow(t-1,3)+1.70158*Math.pow(t-1,2),inBack:t=>2.70158*t*t*t-1.70158*t*t,outElastic:t=>t===0||t===1?t:Math.pow(2,-10*t)*Math.sin((t*10-.75)*(2*Math.PI/3))+1,outBounce:t=>t<1/2.75?7.5625*t*t:t<2/2.75?7.5625*(t-=1.5/2.75)*t+.75:t<2.5/2.75?7.5625*(t-=2.25/2.75)*t+.9375:7.5625*(t-=2.625/2.75)*t+.984375},pd=(t,e,n,r=V.smooth)=>r(K((t-e)/Math.max(1e-6,n-e),0,1));var Dn=t=>{let e=Math.sin(t*127.1+311.7)*43758.5453;return e-Math.floor(e)},Xa={parado:{armL:[8,-6],armR:[8,-6],handL:"relaxed",handR:"relaxed",legL:[3,0],legR:[3,0],lean:0,headTilt:0,lift:0,anat:!0,maoLk:0,maoRk:0},firme:{armL:[6,-4],armR:[6,-4],legL:[7,0],legR:[7,0]},maosNaCintura:{armL:[34,-92],armR:[34,-92],maoL:{em:"quadril"},maoR:{em:"quadril"},maoLk:1,maoRk:1,handL:"fist",handR:"fist",legL:[6,0],legR:[6,0]},bracosCruzados:{armL:[12,-104],armR:[14,-108],handL:"fist",handR:"fist",headTilt:-3},apontando:{armR:[86,6],handR:"point",lean:2},apontandoCima:{armR:[150,4],handR:"point"},acenando:{armR:[148,22],handR:"open"},pensando:{armR:[18,-152],maoR:{em:"queixo"},maoRk:1,handR:"fist",armL:[14,-96],handL:"fist",headTilt:6},cocandoCabeca:{armR:[142,96],maoR:{em:"cabeca"},maoRk:1,handR:"relaxed",headTilt:9},deOmbros:{armL:[30,78],armR:[30,78],handL:"open",handR:"open",headTilt:6},comemorando:{armL:[165,12],armR:[165,12],handL:"fist",handR:"fist",lift:-8},maosNaCabeca:{armL:[150,102],armR:[150,102],maoL:{em:"cabeca"},maoR:{em:"cabeca"},maoLk:1,maoRk:1,handL:"open",handR:"open"},maoNoPeito:{armR:[14,-138],maoR:{em:"coracao"},maoRk:1,handR:"open"},suplicando:{armL:[40,-60],armR:[40,-60],handL:"open",handR:"open",headTilt:8},celular:{armR:[14,-118],maoR:{em:"frente",dy:-10},maoRk:1,handR:"hold",armL:[12,-96],handL:"relaxed",headTilt:4},digitando:{armL:[22,-82],armR:[22,-82],handL:"relaxed",handR:"relaxed"},contandoDedos:{armL:[26,-112],armR:[30,-96],handL:"open",handR:"point"},explicando:{armL:[24,-58],armR:[36,-42],handL:"open",handR:"open"},segurando:{armL:[20,-70],armR:[20,-70],handL:"hold",handR:"hold"},agachado:{legL:[18,.8],legR:[18,.8],armL:[30,-40],armR:[30,-40],lean:6},sentado:{sentado:1,legL:[4,0],legR:[4,0],armL:[12,-40],armR:[12,-40],handL:"relaxed",handR:"relaxed"},pulando:{legL:[8,.35],legR:[8,.35],armL:[150,20],armR:[150,20],lift:-70,handL:"open",handR:"open"},susto:{armL:[62,62],armR:[62,62],handL:"open",handR:"open",lift:-36,lean:-6,legL:[10,.15],legR:[10,.15]},rindoBarriga:{armL:[16,-118],armR:[18,-112],maoL:{em:"barriga"},maoR:{em:"barriga"},maoLk:1,maoRk:1,handL:"open",handR:"open",lean:5},chorandoRosto:{armL:[30,-150],armR:[30,-150],maoL:{em:"olhos"},maoR:{em:"olhos"},maoLk:1,maoRk:1,handL:"open",handR:"open",headTilt:-4,lean:6},esforco:{armL:[70,-70],armR:[70,-70],handL:"fist",handR:"fist",legL:[12,.3],legR:[12,.3],lean:4},cansado:{armL:[4,-4],armR:[4,-4],lean:7,headTilt:-6,legL:[5,.1],legR:[5,.1]},orgulhoso:{armL:[34,-92],armR:[34,-92],maoL:{em:"quadril"},maoR:{em:"quadril"},maoLk:1,maoRk:1,handL:"fist",handR:"fist",lean:-4,headTilt:-4},sorrateiro:{armL:[40,-86],armR:[44,-80],handL:"relaxed",handR:"relaxed",legL:[10,.45],legR:[10,.45],lean:8},medo:{armL:[26,-126],armR:[28,-122],maoL:{em:"boca",dz:30},maoR:{em:"boca",dz:30},maoLk:1,maoRk:1,handL:"fist",handR:"fist",legL:[4,.2],legR:[4,.2],lean:-4}},ar=t=>Array.isArray(t)&&t.length===2&&typeof t[0]=="number",Ya=(t,e,n)=>{let r={...t};for(let i of Object.keys(e)){let s=t[i],o=e[i];if(s===void 0){r[i]=n>=.5||typeof o!="number"?o:o*n;continue}typeof s=="number"&&typeof o=="number"?r[i]=k(s,o,n):ar(s)&&ar(o)?r[i]=[k(s[0],o[0],n),k(s[1],o[1],n)]:i==="face"&&s&&o?r[i]=si(jt(s),jt(o),n):r[i]=n>=.5?o:s}return r},cr=(t,e)=>{let n={...t};for(let r of Object.keys(e)){let i=t[r],s=e[r];typeof s=="number"?n[r]=(typeof i=="number"?i:0)+s:ar(s)&&(n[r]=ar(i)?[i[0]+s[0],i[1]+s[1]]:s)}return n},dt=(t,e={})=>({...Xa.parado,...Xa[t],...e}),$=(t,e,n)=>({f:t,pose:e,e:n}),Q=(t,e={})=>dt(t,e),Cg={acenar:{nome:"acenar",dur:44,chaves:[$(0,Q("parado")),$(3,Q("parado",{armR:[4,-14]}),V.outQuad),$(10,Q("acenando"),V.outBack),$(17,Q("acenando",{armR:[148,52]})),$(24,Q("acenando",{armR:[148,4]})),$(31,Q("acenando",{armR:[148,44]})),$(36,Q("acenando")),$(44,Q("parado"),V.inOut)]},apontar:{nome:"apontar",dur:30,chaves:[$(0,Q("parado")),$(4,Q("parado",{armR:[20,-60],handR:"fist"}),V.outQuad),$(8,Q("apontando",{armR:[94,6]}),V.outBack),$(12,Q("apontando")),$(30,Q("apontando"))]},cruzarBracos:{nome:"cruzarBracos",dur:22,chaves:[$(0,Q("parado")),$(3,Q("parado",{armL:[14,-10],armR:[14,-10],lift:-3})),$(14,Q("bracosCruzados"),V.outCubic),$(22,Q("bracosCruzados",{headTilt:-2}))]},cocarCabeca:{nome:"cocarCabeca",dur:46,chaves:[$(0,Q("parado")),$(2,Q("parado",{armR:[4,-6]})),$(11,Q("cocandoCabeca"),V.outCubic),$(15,Q("cocandoCabeca",{armR:[138,104]})),$(19,Q("cocandoCabeca")),$(23,Q("cocandoCabeca",{armR:[138,104]})),$(27,Q("cocandoCabeca")),$(31,Q("cocandoCabeca",{armR:[138,104]})),$(38,Q("cocandoCabeca")),$(46,Q("parado"),V.inOut)]},darDeOmbros:{nome:"darDeOmbros",dur:40,chaves:[$(0,Q("parado")),$(3,Q("parado",{lift:2})),$(9,Q("deOmbros",{lift:-6}),V.outBack),$(21,Q("deOmbros")),$(31,Q("parado"),V.inOut),$(40,Q("parado"))]},susto:{nome:"susto",dur:40,chaves:[$(0,Q("parado")),$(1,Q("parado",{lift:4,legL:[3,.1],legR:[3,.1]})),$(4,Q("susto",{lift:-48}),V.outCubic),$(8,Q("susto"),V.outQuad),$(30,Q("susto",{lift:0,legL:[10,0],legR:[10,0]}),V.outBounce),$(40,Q("medo"),V.inOut)]},risada:{nome:"risada",dur:60,loop:!1,chaves:Array.from({length:9},(t,e)=>$(e*6+3,Q("rindoBarriga",{lean:5+(e%2?4:-1)*(1-e/10),headTilt:(e%2?5:-2)*(1-e/10),lift:e%2?0:-4*(1-e/10)}))).concat([$(0,Q("parado")),$(60,Q("parado"),V.inOut)]).sort((t,e)=>t.f-e.f)},suspiro:{nome:"suspiro",dur:52,chaves:[$(0,Q("parado")),$(13,Q("parado",{lift:-4,headTilt:3,lean:-2,armL:[12,-6],armR:[12,-6]}),V.inOut),$(18,Q("parado",{lift:-4,headTilt:3,lean:-2,armL:[12,-6],armR:[12,-6]})),$(40,Q("cansado",{armL:[2,-2],armR:[2,-2]}),V.outQuad),$(52,Q("parado"),V.inOut)]},sim:{nome:"sim",dur:34,chaves:[$(0,Q("parado",{headPitch:0})),$(4,Q("parado",{headPitch:-12}),V.outQuad),$(12,Q("parado",{headPitch:1}),V.inOut),$(16,Q("parado",{headPitch:-9}),V.outQuad),$(24,Q("parado",{headPitch:0}),V.inOut),$(34,Q("parado",{headPitch:0}))]},nao:{nome:"nao",dur:40,chaves:[$(0,Q("parado",{turn:0})),$(5,Q("parado",{turn:.22}),V.outQuad),$(14,Q("parado",{turn:-.2}),V.inOut),$(22,Q("parado",{turn:.14}),V.inOut),$(30,Q("parado",{turn:-.06}),V.inOut),$(40,Q("parado",{turn:0}),V.inOut)]},sentar:{nome:"sentar",dur:34,chaves:[$(0,Q("parado",{sentado:0})),$(5,Q("parado",{headTilt:-4,lift:-2,sentado:0})),$(12,Q("parado",{lean:20,sentado:.3,legL:[6,.2],legR:[6,.2]}),V.inOut),$(26,Q("sentado",{lean:6,sentado:1}),V.outCubic),$(28,Q("sentado",{lean:4,lift:4})),$(34,Q("sentado"),V.outQuad)]},levantar:{nome:"levantar",dur:34,chaves:[$(0,Q("sentado")),$(8,Q("sentado",{lean:26,armL:[30,-20],armR:[30,-20]}),V.outQuad),$(24,Q("parado",{lean:6,sentado:0}),V.inOut),$(34,Q("parado",{sentado:0}),V.outQuad)]},pegarDoChao:{nome:"pegarDoChao",dur:50,chaves:[$(0,Q("parado")),$(5,Q("parado",{headTilt:-6,lean:4})),$(17,Q("agachado",{armR:[22,8],handR:"open",lean:22}),V.inOut),$(21,Q("agachado",{armR:[22,8],handR:"hold",lean:22})),$(36,Q("segurando",{armL:[8,-6],handL:"relaxed",armR:[24,-78]}),V.inOut),$(50,Q("segurando",{armL:[8,-6],handL:"relaxed",armR:[24,-78]}),V.outQuad)]},abrirPorta:{nome:"abrirPorta",dur:44,chaves:[$(0,Q("parado")),$(4,Q("parado",{armR:[10,-20]})),$(12,Q("parado",{armR:[60,-36],handR:"hold"}),V.outCubic),$(17,Q("parado",{armR:[60,-36],handR:"hold",headTilt:3})),$(36,Q("parado",{armR:[34,-12],handR:"hold",lean:-5}),V.outQuart),$(44,Q("parado"),V.inOut)]},digitar:{nome:"digitar",dur:24,loop:!0,chaves:[$(0,Q("digitando")),$(4,Q("digitando",{armL:[24,-88]})),$(8,Q("digitando")),$(12,Q("digitando",{armR:[24,-88]})),$(16,Q("digitando")),$(20,Q("digitando",{armL:[24,-86],armR:[23,-86]})),$(24,Q("digitando"))]},usarCelular:{nome:"usarCelular",dur:30,loop:!0,chaves:[$(0,Q("celular")),$(5,Q("celular",{armL:[12,-104]})),$(10,Q("celular")),$(20,Q("celular",{armL:[12,-102]})),$(30,Q("celular"))]},comemorar:{nome:"comemorar",dur:40,chaves:[$(0,Q("parado")),$(4,Q("parado",{lift:6,legL:[4,.3],legR:[4,.3],armL:[14,-40],armR:[14,-40],handL:"fist",handR:"fist"})),$(10,Q("comemorando",{lift:-60}),V.outCubic),$(18,Q("comemorando",{lift:-40}),V.inQuad),$(24,Q("comemorando",{lift:4,legL:[6,.3],legR:[6,.3]}),V.inQuad),$(32,Q("comemorando",{lift:0}),V.outQuad),$(40,Q("comemorando"))]},pular:{nome:"pular",dur:36,chaves:[$(0,Q("parado")),$(6,Q("agachado",{armL:[40,10],armR:[40,10]}),V.inOut),$(12,Q("pulando"),V.outCubic),$(20,Q("pulando",{lift:-54}),V.inQuad),$(26,Q("agachado",{lift:0,armL:[30,-20],armR:[30,-20]}),V.inQuad),$(36,Q("parado"),V.outQuad)]}};var md=(t,e=1,n=18)=>{let r=60*qa/n,i=Math.floor(t/r);for(let s of[i-1,i]){let o=s*r+Dn(s*13.7+e)*r*.8,c=t-o;if(c>=0&&c<6)return c<1?.5:c<3?1:c<4?.6:c<5?.3:.1}return 0},gd=(t,e=1,n=.35)=>{let i=Math.floor(t/38),s=h=>[(Dn(h*3.1+e)-.5)*2*n,(Dn(h*7.7+e)-.5)*n],o=i*38+Dn(i*5.3+e)*20,c=s(i-1),a=s(i),l=pd(t,o,o+2,V.linear);return t<o?c:[k(c[0],a[0],l),k(c[1],a[1],l)]},lr=(t,e={})=>{let n=e.seed??1,r=e.calma??1,i=t/qa,s=Math.sin(i/5.3*Math.PI*2+n)*.6+Math.sin(i/7.9*Math.PI*2+n*2)*.4,o={breathe:(t/105+Dn(n))%1,lean:s*1.4*r,headTilt:Math.sin(i/6.7*Math.PI*2+n*3)*1.6*r,blink:md(t,n,e.pisca??18)};return e.olhos!==!1&&(o.look=gd(t,n,.3*r)),o},Za={passeio:{passoM:.55,perna:13,braco:12,joelho:.22,bob:8,lean:3,cot:-10},normal:{passoM:.7,perna:22,braco:24,joelho:.3,bob:14,lean:3,cot:-16},apressado:{passoM:.75,perna:30,braco:38,joelho:.38,bob:24,lean:7,cot:-30},trote:{passoM:.85,perna:34,braco:46,joelho:.55,bob:30,lean:8,cot:-80},correr:{passoM:1,perna:42,braco:58,joelho:.65,bob:38,lean:12,cot:-90},pontaPes:{passoM:.4,perna:14,braco:6,joelho:.45,bob:4,lean:9,cot:-84}},xi=(t,e="normal",n=1)=>{let r=Za[e],i=t/r.passoM*Math.PI,s=Math.sin(i),o=Math.cos(i),c=Math.max(0,o)*r.joelho+.04,a=Math.max(0,-o)*r.joelho+.04,l=-Math.abs(Math.sin(i))*r.bob*.5+r.bob*.25;if(n===0)return{turn:0,legL:[4+4*Math.max(0,o),c],legR:[4+4*Math.max(0,-o),a],armL:[6+r.braco*.15*Math.max(0,-s),-8-r.braco*.2*Math.max(0,-s)],armR:[6+r.braco*.15*Math.max(0,s),-8-r.braco*.2*Math.max(0,s)],lift:l,lean:r.lean*.3};let h=n;return{turn:h*.92,legL:[h*r.perna*s,c],legR:[h*r.perna*s,a],armL:[-h*r.braco*s,h*r.cot*.3+(e==="correr"||e==="trote"?-h*70:0)],armR:[-h*r.braco*s,-h*r.cot*.3+(e==="correr"||e==="trote"?h*70:0)],fwdL:[r.braco*s,r.braco*s+r.cot*.3+8],fwdR:[-r.braco*s,-r.braco*s+r.cot*.3+8],lift:l,lean:h*r.lean,headTilt:h*1.5*Math.sin(i*2)}};var vn=(t,e=0)=>{let n=(Math.imul(t|0,2654435761)^Math.imul(e|0,2246822507))>>>0;return n=n+1831565813>>>0,n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};var Ja=(t,e)=>{let n=t;for(let r of e)t>r.f&&(n-=Math.min(t-r.f,r.dur));return n};var ic=30,$e=975/1.7,rc=9.81,bd=t=>Math.max(6,Math.round(2*Math.sqrt(2*t/rc)*ic)),xd=t=>Math.max(3,Math.round(Math.sqrt(2*t/rc)*ic)),_d=415,sc=["x","y","rot","sx","sy","alpha","chao"],vd={x:0,y:0,rot:0,sx:1,sy:1,alpha:1,chao:0},oc=["rastro","linhas","linhasAng","aura","brilhoMao","raio","invis","branco","esticar","zzz","nuvem","cinza","punho"],ja=new WeakMap,Md=t=>{let e=ja.get(t);if(e)return e;let n=[...t.chaves].sort((c,a)=>c.f-a.f),r=n[0].pose??dt("parado"),i={...vd},s={},o=n.map(c=>(r=c.pose??r,i={...i,...c.corpo??{}},s={...s,...c.fx??{}},{f:c.f,pose:r,corpo:i,fx:s,e:c.e}));return ja.set(t,o),o},Ka=(t,e,n,r)=>{let i={...t};for(let s of r){let o=t[s]??0,c=e[s]??0;i[s]=k(o,c,n)}return i},$a=(t,e)=>{let n=Md(t);if(e<=n[0].f)return n[0];for(let r=1;r<n.length;r++)if(e<=n[r].f){let i=n[r-1],s=n[r],o=(s.e??V.smooth)(K((e-i.f)/Math.max(1,s.f-i.f),0,1));return{f:e,pose:Ya(i.pose,s.pose,o),corpo:Ka(i.corpo,s.corpo,o,sc),fx:Ka(i.fx,s.fx,o,oc)}}return n[n.length-1]},yd=[["armL",1],["armR",1],["fwdL",1],["fwdR",1],["headTilt",2],["headPitch",2],["handL",2],["handR",2]],Sd=(t,e,n)=>{if(n===1)return[t,e];let r={...t};return r.turn!==void 0&&(r.turn=-r.turn),r.lean!==void 0&&(r.lean=-r.lean),r.headTilt!==void 0&&(r.headTilt=-r.headTilt),[r,{...e,x:-e.x,rot:-e.rot}]},ac=(t,e,n=1,r=1)=>{let i=(t.eventos??[]).filter(p=>p.tipo==="hitstop").map(p=>({f:p.f,dur:p.dur??4})),s=Ja(e,i);r>1&&(s=Math.floor(s/r)*r);let o=t.loop?(s%t.dur+t.dur)%t.dur:K(s,0,t.dur),c=$a(t,o),a={...c.pose};for(let[p,m]of yd)if(c.pose[p]!==void 0){let x=$a(t,t.loop?((o-m)%t.dur+t.dur)%t.dur:Math.max(0,o-m)).pose[p];x!==void 0&&(a[p]=x)}let l=a,h={...c.corpo},f={...c.fx};if(t.extra){let p=t.extra(o,s);if(p.pose&&(l={...cr(l,p.pose)}),p.corpo)for(let m of sc)p.corpo[m]!==void 0&&(h[m]=m==="sx"||m==="sy"||m==="alpha"?h[m]*p.corpo[m]:h[m]+p.corpo[m]);if(p.fx)for(let m of oc)p.fx[m]!==void 0&&(f[m]=Math.max(f[m]??0,p.fx[m]))}let[u,d]=Sd(l,h,n);return{pose:u,corpo:d,fx:f,q:o}};var ur=(t="parado",e={})=>dt(t,e),le=(t={},e="parado")=>dt(e,{turn:1,fwdL:[4,4],fwdR:[4,4],...t}),Ae=(t={},e="parado")=>dt(e,{turn:.35,...t}),D=(t,e,n,r,i)=>({f:t,pose:e,corpo:n,fx:r,e:i}),wd=t=>4*t*(1-t),qs=(t,e="correr")=>{let n=xi(t,e,1);return{legL:n.legL,legR:n.legR,fwdL:n.fwdL,fwdR:n.fwdR}},Ad=()=>({nome:"abaixar",dur:18,chaves:[D(0,ur()),D(3,ur("parado",{lift:-4})),D(11,ur("agachado"),{sy:.97},void 0,V.inOut),D(15,void 0,{sy:1.01}),D(18,void 0,{sy:1})]}),Qa=(t={})=>{let e=t.h??.5,n=t.dist??0,r=bd(e),i=Math.round(7+4*Math.min(e,1.5)),s=12,o=i+1,c=le({legL:[-10,.8],legR:[12,.8],lean:16,fwdL:[-45,-15],fwdR:[-50,-20]});return{nome:"pulo",dur:o+r+s,chaves:[D(0,le()),D(Math.round(i*.6),c,{sy:.94}),D(i,le({legL:[-10,.9],legR:[12,.9],lean:18,fwdL:[-55,-20],fwdR:[-60,-25]}),{sy:.92}),D(o+1,le({legL:[12,0],legR:[-6,0],lean:6,fwdL:[155,160],fwdR:[140,150]}),{sy:1.1,sx:.95},void 0,V.outQuad),D(o+Math.round(r/2),le({legL:[-4,.55],legR:[26,.5],lean:4,fwdL:[120,100],fwdR:[105,90]}),{sy:1,sx:1}),D(o+r-1,le({legL:[2,.1],legR:[16,.1],fwdL:[70,60],fwdR:[60,50]})),D(o+r,le({legL:[-8,.8],legR:[12,.8],lean:18,fwdL:[40,20],fwdR:[30,10]}),{sy:.9,sx:1.04},void 0,V.linear),D(o+r+3,void 0,{sy:.96,sx:1}),D(o+r+s,le(),{sy:1},void 0,V.inOut)],eventos:[{f:o,tipo:"poeira",forca:.5},{f:o+r,tipo:"poeira",forca:.4+e*.5},...e>1?[{f:o+r,tipo:"tremor",forca:.2+e*.15}]:[]],extra:a=>{let l=K((a-o)/r,0,1);return{corpo:{y:a>o&&a<o+r?-wd(l)*e*$e:0,x:n*$e*V.smooth(l)}}}}},Td=(t={})=>{let e=t.h??1,n=xd(e),r=16,i=K(.92-e*.04,.8,.92);return{nome:"queda",dur:n+r+6,chaves:[D(0,Ae({legL:[8,.35],legR:[12,.25],armL:[150,40],armR:[140,30],handL:"open",handR:"open"})),D(n,Ae({legL:[16,.9],legR:[16,.9],lean:10,armL:[50,-20],armR:[50,-20]},"agachado"),{sy:i,sx:1.06},void 0,V.linear),D(n+3,void 0,{sy:.97,sx:1}),D(n+r,Ae(),{sy:1},void 0,V.inOut),D(n+r+6,Ae())],eventos:[{f:n,tipo:"poeira",forca:.6+e*.3},{f:n,tipo:"tremor",forca:K(.2+e*.15,0,.8)},...e>=2?[{f:n,tipo:"choque",forca:.6}]:[]],extra:s=>({corpo:{y:s<n?-e*$e*(1-(s/n)**2):0},pose:s<n?{armL:[Math.sin(s*1.3)*18,0],armR:[Math.cos(s*1.3)*18,0]}:{}})}},Ed=(t={})=>{let e=t.dist??6,n=18,r=23;return{nome:"arrancada",dur:r+10,chaves:[D(0,le()),D(5,le({lean:-10,fwdL:[-30,20],fwdR:[-30,20]}),{sx:.96}),D(9,le({lean:26,fwdL:[40,100],fwdR:[-50,40],handL:"fist",handR:"fist"}),{sx:1.04},void 0,V.outBack),D(n,void 0,{x:0},{linhas:.3,linhasAng:0}),D(n+1,void 0,{sx:1.25,sy:.92},{rastro:1,linhas:1}),D(r,void 0,{x:e*$e,sx:1},{rastro:.6,linhas:1},V.inQuad),D(r+10,void 0,void 0,{rastro:0,linhas:0})],eventos:[{f:9,tipo:"poeira",forca:.4},{f:13,tipo:"poeira",forca:.5},{f:n,tipo:"poeira",forca:1.1,dir:-1}],extra:i=>i>=8?{pose:{...qs(i*.42),lift:-6+Math.abs(Math.sin(i*1.5))*-8}}:{}}},Pd=(t={})=>{let e=(t.de??2.5)*$e;return{nome:"derrapar",dur:36,chaves:[D(0,le({lean:14}),{x:-e},{linhas:.8,linhasAng:0}),D(6,le({lean:14}),{x:-.7*$e},{linhas:.6},V.linear),D(9,le({lean:-18,legR:[38,.05],legL:[28,.65],fwdL:[70,80],fwdR:[-35,-20],handL:"open",handR:"open"}),{x:-.45*$e,sy:.95},{linhas:.2}),D(20,void 0,{x:0,sy:1},{linhas:0},V.outCubic),D(25,le({lean:9,legR:[8,.1],legL:[6,.2],fwdL:[60,70],fwdR:[30,40]}),void 0,void 0,V.outQuad),D(36,le(),void 0,void 0,V.inOut)],eventos:[6,9,12,15,18].map(n=>({f:n,tipo:"poeira",forca:.7-(n-6)*.03,dir:-1})),extra:n=>n<7?{pose:qs(n*.5)}:{}}},Cd=(t={})=>{let e=(t.h??.45)*$e,n=(t.dx??.55)*$e;return{nome:"subir",dur:40,chaves:[D(0,le()),D(4,le({lean:4,headPitch:-6})),D(10,le({legR:[70,.95],lean:12,fwdL:[35,50],fwdR:[-25,-10]}),void 0,void 0,V.outQuad),D(14,le({legR:[62,.92],lean:22,fwdL:[45,60],fwdR:[-30,-10]})),D(26,le({legR:[0,.05],legL:[34,.7],lean:6,fwdL:[10,20],fwdR:[20,30]}),{y:-e,x:n},void 0,V.inOut),D(32,le({legL:[3,.1]}),{y:-e,x:n}),D(40,le(),{y:-e,x:n},void 0,V.outQuad)],eventos:[{f:13,tipo:"poeira",forca:.2}]}},Rd=(t,e=.3,n=.1)=>{let r=_d*.98*.67*sr,i=a=>{let l=(a%1+1)%1,h,f;if(l<.5)h=e/2-l/.5*e,f=.05;else{let u=(l-.5)/.5,d=.5-.5*Math.cos(u*Math.PI);h=-e/2+d*e,f=.05+.55*Math.sin(u*Math.PI)}return[Math.asin(K((h-n)*$e/r,-.9,.9))*180/Math.PI,f]},s=t/(2*e),o=i(s),c=i(s+.5);return{legR:o,legL:[-c[0],c[1]]}},Id=(t={})=>{let e=t.passo??.33,n=le({lean:28,fwdL:[78,84],fwdR:[74,80],handL:"open",handR:"open",pulsoL:-86,pulsoR:-86,legR:[0,0],legL:[0,0]});return{nome:"empurrar",dur:30,loop:!0,chaves:[D(0,n),D(30,n)],extra:(r,i)=>{let s=i/30*e,o=Rd(s);return{corpo:{x:s*$e},pose:{...o,lean:Math.sin(s/.3*Math.PI)*1.2}}}}},ec=(t={})=>{let e=K(t.peso??.6,0,1),n=!!t.super,r=n?.6:1+e*.8,i=Math.round(14*r),s=Math.round(i+(n?6:28*r)),o=Ae(n?{armL:[52,0],armR:[52,0],fwdL:[172,172],fwdR:[172,172],handL:"open",handR:"open",lean:-2,legL:[10,.05],legR:[10,.05]}:{armL:[39,-42],armR:[39,-42],handL:"hold",handR:"hold",lean:-4-4*e,legL:[9,.12+.1*e],legR:[9,.12+.1*e]});return{nome:n?"superForca":"carregar",dur:s+26,chaves:[D(0,Ae()),D(Math.round(i*.6),Ae({headPitch:-8,lean:6})),D(i,Ae({legL:[16,.85],legR:[16,.85],lean:22,armL:[16,0],armR:[16,0],handL:"open",handR:"open"}),void 0,void 0,V.inOut),D(i+3,Ae({legL:[16,.85],legR:[16,.85],lean:22,armL:[16,0],armR:[16,0],handL:"hold",handR:"hold"})),D(s,o,{sy:n?1.04:1},void 0,n?V.outBack:V.inOut),D(s+6,void 0,{sy:1}),D(s+26,o)],eventos:[{f:i+2,tipo:"pega"},...n?[{f:s,tipo:"poeira",forca:.8},{f:s,tipo:"tremor",forca:.35}]:[]],extra:c=>{let a=!n&&c>i+3&&c<s+4?.6+e:0;return{pose:{lean:a*(vn(3,c)-.5)*3,lift:a*(vn(5,c)-.5)*3}}}}},Ld=()=>({nome:"arremessar",dur:40,chaves:[D(0,le({handL:"hold"})),D(10,le({lean:-12,fwdL:[-80,-10],fwdR:[70,80],handL:"hold",handR:"open",legR:[26,.2],legL:[16,.3]}),void 0,void 0,V.inOut),D(13,le({lean:-4,fwdL:[150,175],fwdR:[40,40],handL:"hold",handR:"open",legR:[24,.25],legL:[18,.1]}),{sx:1.03},{esticar:1},V.inQuad),D(15,le({lean:18,fwdL:[100,100],fwdR:[-20,-10],handL:"open",handR:"fist",legR:[22,.3],legL:[28,.05]}),{sx:1},{esticar:0},V.linear),D(22,le({lean:24,fwdL:[30,10],fwdR:[-30,-20],handL:"open",legR:[22,.35],legL:[30,.05]}),void 0,void 0,V.outQuad),D(40,le(),void 0,void 0,V.inOut)],eventos:[{f:15,tipo:"solta",onde:"mao"}]}),Nd=()=>({nome:"chutar",dur:38,chaves:[D(0,le()),D(7,le({legR:[-38,.75],lean:8,fwdL:[45,60],fwdR:[-35,-20],handL:"fist",handR:"fist"}),void 0,void 0,V.inOut),D(9,le({legR:[12,.12],lean:-4,fwdL:[-20,-10],fwdR:[50,50],handL:"fist",handR:"fist"}),{sx:1.03},{esticar:1},V.inQuad),D(12,le({legR:[86,0],lean:-16,fwdL:[-45,-30],fwdR:[70,70],handL:"fist",handR:"fist"}),{sx:1},{esticar:0},V.outQuad),D(19,le({legR:[70,.15],lean:-12,fwdL:[-40,-30],fwdR:[60,60]})),D(28,le({legR:[12,.3],lean:2}),void 0,void 0,V.inOut),D(38,le(),void 0,void 0,V.outQuad)],eventos:[{f:9,tipo:"impacto",forca:.35,onde:"pe"}]}),Dd=()=>({nome:"tropecar",dur:44,chaves:[D(0,le({legR:[18,.1],legL:[16,.2],fwdL:[-20,-10],fwdR:[20,20]})),D(4,le({legL:[38,.25],legR:[20,.1],lean:14,fwdL:[40,40],fwdR:[40,40]}),void 0,void 0,V.linear),D(9,le({legL:[40,.1],legR:[-10,.6],lean:10,fwdL:[160,150],fwdR:[130,170],handL:"open",handR:"open"}),{rot:30},void 0,V.inQuad),D(13,le({legL:[10,.1],legR:[0,.3],fwdL:[175,175],fwdR:[165,170],handL:"open",handR:"open"}),{rot:70,chao:.6},void 0,V.inQuad),D(16,le({legL:[4,.05],legR:[2,.15],fwdL:[178,178],fwdR:[172,172],handL:"open",handR:"open",lean:0}),{rot:92,chao:1,sy:.95},void 0,V.inQuad),D(19,void 0,{rot:88,sy:1},void 0,V.outQuad),D(22,void 0,{rot:90}),D(44,void 0,{rot:90})],eventos:[{f:16,tipo:"poeira",forca:.9,onde:"corpo"},{f:16,tipo:"tremor",forca:.4}]}),Od=()=>{let t=le({legL:[4,.05],legR:[2,.15],fwdL:[178,178],fwdR:[172,172],handL:"open",handR:"open"});return{nome:"levantarDoChao",dur:48,chaves:[D(0,t,{rot:90,chao:1}),D(6,t,{rot:90,chao:1}),D(13,le({fwdL:[95,95],fwdR:[92,92],handL:"open",handR:"open",legL:[4,.1],legR:[2,.2]}),{rot:72,chao:1},void 0,V.inOut),D(22,le({fwdL:[70,70],fwdR:[68,68],handL:"open",handR:"open",legL:[-60,1],legR:[-50,1]}),{rot:40,chao:1},void 0,V.inOut),D(31,le({fwdL:[40,40],fwdR:[20,20],legR:[80,.95],legL:[-20,1]}),{rot:14,chao:1},void 0,V.inOut),D(40,le({lean:8,legR:[6,.2],legL:[4,.2]}),{rot:0,chao:1},void 0,V.inOut),D(48,le(),{chao:1},void 0,V.outQuad)]}},Ud=()=>({nome:"escorregar",dur:50,chaves:[D(0,le({legR:[18,.1],legL:[16,.2]})),D(3,le({legR:[55,0],legL:[10,.2],lean:-10,fwdL:[80,120],fwdR:[60,100],handL:"open",handR:"open"}),{rot:-25},void 0,V.linear),D(7,le({legR:[40,.1],legL:[30,.3],fwdL:[170,150],fwdR:[150,170],handL:"open",handR:"open"}),{rot:-80,y:-.45*$e},void 0,V.outQuad),D(15,void 0,{rot:-84,y:-.48*$e}),D(19,le({legR:[20,.2],legL:[10,.3],fwdL:[120,130],fwdR:[110,120],handL:"open",handR:"open"}),{rot:-90,y:0,chao:1,sy:.92},void 0,V.inQuad),D(23,void 0,{sy:1,rot:-88},void 0,V.outQuad),D(26,le({legR:[12,.1],legL:[6,.2],fwdL:[100,100],fwdR:[95,95]}),{rot:-90}),D(50,void 0,{rot:-90})],eventos:[{f:19,tipo:"poeira",forca:.9,onde:"corpo"},{f:19,tipo:"tremor",forca:.5}],extra:t=>t>=7&&t<18?{pose:{fwdL:[Math.sin(t*1.4)*30,Math.sin(t*1.4+1)*30],fwdR:[Math.cos(t*1.4)*30,Math.cos(t*1.4+1)*30],legR:[Math.sin(t*1.1)*14,0],legL:[Math.cos(t*1.1)*14,0]}}:{}}),kd=(t={})=>{let e=1800/(t.bpm??120),n=(r,i)=>Ae({lean:7*r,legL:[r<0?16:6,.25],legR:[r>0?16:6,.25],armL:i?[150,30]:[40,-70],armR:i?[40,-70]:[150,30],handL:"point",handR:"point",headTilt:-6*r});return{nome:"dancar",dur:Math.round(4*e),loop:!0,chaves:[D(0,n(1,!0)),D(e,n(-1,!1),void 0,void 0,V.outBack),D(2*e,Ae({armL:[160,14],armR:[160,14],handL:"open",handR:"open",legL:[14,.35],legR:[14,.35]}),void 0,void 0,V.outBack),D(3*e,Ae({armL:[30,20],armR:[30,20],handL:"point",handR:"point",legL:[8,.5],legR:[8,.5],lean:0}),void 0,void 0,V.outBack),D(4*e,n(1,!0),void 0,void 0,V.outBack)],extra:r=>({corpo:{y:-Math.abs(Math.sin(r/e*Math.PI))*18}})}},Fd=()=>({nome:"nadar",dur:30,loop:!0,chaves:[D(0,le({legL:[6,.1],legR:[2,.1]}),{rot:82}),D(30,void 0,{rot:82})],extra:t=>{let e=t/30*Math.PI*2;return{pose:{fwdL:[85+95*Math.cos(e),85+95*Math.cos(e)],fwdR:[85-95*Math.cos(e),85-95*Math.cos(e)],handL:"open",handR:"open",legL:[8*Math.sin(e*3),0],legR:[-8*Math.sin(e*3),0],headTilt:4*Math.sin(e)},corpo:{y:-6*Math.sin(e*2)}}}}),Bd=()=>({nome:"cochilar",dur:84,loop:!0,chaves:[D(0,Ae({headPitch:0,lean:1}),void 0,{zzz:.6}),D(58,Ae({headPitch:-16,headTilt:5,lean:5,armL:[4,-2],armR:[4,-2]}),void 0,{zzz:1},V.inQuad),D(61,Ae({headPitch:6,lean:-3,armL:[16,-6],armR:[16,-6]}),{y:-8},{zzz:0},V.outQuad),D(70,Ae({headPitch:0,lean:1}),{y:0},void 0,V.outBounce),D(84,void 0,void 0,{zzz:.6})]}),zd=()=>({nome:"dormir",dur:90,loop:!0,chaves:[D(0,le({fwdL:[20,60],fwdR:[16,50],legL:[3,.1],legR:[6,.2]}),{rot:-90,chao:1},{zzz:1}),D(90,void 0,{rot:-90})],extra:t=>({corpo:{sx:1+.02*Math.sin(t/90*Math.PI*2)}})}),Vd=()=>({nome:"espreguicar",dur:64,chaves:[D(0,Ae()),D(8,Ae({lift:4,headPitch:-6})),D(22,Ae({armL:[172,18],armR:[172,18],handL:"fist",handR:"fist",lean:-6,headPitch:10,lift:-12,legL:[4,0],legR:[4,0]}),{sy:1.04},void 0,V.inOut),D(44,Ae({armL:[176,10],armR:[176,10],handL:"open",handR:"open",lean:-8,headPitch:12,lift:-14}),{sy:1.05}),D(56,Ae({armL:[30,-10],armR:[30,-10]}),{sy:.98},void 0,V.inQuad),D(64,Ae(),{sy:1},void 0,V.outQuad)]}),Gd=()=>({nome:"comer",dur:44,loop:!0,chaves:[D(0,Ae({armR:[16,-60],handR:"hold",maoR:{em:"boca",dz:30},maoRk:0})),D(10,Ae({handR:"hold",maoR:{em:"boca",dz:30},maoRk:1,headPitch:3}),void 0,void 0,V.inOut),D(24,Ae({handR:"hold",maoR:{em:"boca",dz:30},maoRk:1,headPitch:-2})),D(34,Ae({armR:[16,-60],handR:"hold",maoR:{em:"boca",dz:30},maoRk:0}),void 0,void 0,V.inOut),D(44,void 0)],extra:t=>t>12&&t<24?{pose:{headPitch:Math.sin(t*1.6)*3}}:{}}),Hd=()=>({nome:"abracar",dur:50,chaves:[D(0,le()),D(8,le({fwdL:[70,40],fwdR:[70,40],armL:[40,10],armR:[40,10],handL:"open",handR:"open",lean:-4}),void 0,void 0,V.outBack),D(16,le({fwdL:[72,98],fwdR:[70,96],handL:"open",handR:"open",lean:10}),void 0,void 0,V.inOut),D(24,void 0,{y:-10,sy:1.02}),D(32,void 0,{y:0,sy:1}),D(50,void 0)],extra:t=>t>16?{pose:{lean:Math.sin(t*.25)*3}}:{}}),Wd=()=>({nome:"brigaComica",dur:60,loop:!0,chaves:[D(0,ur(),{alpha:0},{nuvem:1}),D(60,void 0)],eventos:[]}),Xd=()=>({nome:"decolar",dur:32,chaves:[D(0,Ae()),D(8,Ae({legL:[14,.8],legR:[14,.8],lean:8,armL:[30,10],armR:[30,10],handL:"fist",handR:"fist"},"agachado"),{sy:.88,sx:1.06},void 0,V.inOut),D(10,Ae({legL:[2,0],legR:[2,0],armR:[176,2],armL:[14,-30],handL:"fist",handR:"fist",lean:0}),{sy:1.3,sx:.82},{rastro:.8,linhas:1,linhasAng:-Math.PI/2},V.linear),D(14,void 0,{sy:1.12,sx:.92}),D(24,void 0,{sy:1.05,sx:.96},{rastro:.5}),D(32,void 0,void 0,{rastro:0,linhas:0})],eventos:[{f:10,tipo:"poeira",forca:1.3},{f:10,tipo:"choque",forca:.7},{f:10,tipo:"tremor",forca:.4}],extra:t=>({corpo:{y:t>10?-Math.pow((t-10)/14,2)*3.5*$e:0}})}),qd=()=>({nome:"voar",dur:48,loop:!0,chaves:[D(0,le({fwdL:[178,178],fwdR:[-4,-4],handL:"fist",handR:"fist",legL:[6,.05],legR:[-4,.2]}),{rot:78,y:-.6*$e},{linhas:.8,linhasAng:0}),D(48,void 0)],extra:t=>({corpo:{y:Math.sin(t/48*Math.PI*2)*14,rot:Math.sin(t/48*Math.PI*2+1)*2},pose:{legR:[-4+Math.sin(t/24*Math.PI*2)*4,0]}})}),Yd=(t={})=>({nome:"pairar",dur:60,loop:!0,chaves:[D(0,Ae({legL:[5,.2],legR:[3,.35],armL:[26,-12],armR:[26,-12],handL:"open",handR:"open"}),{y:-(t.h??.35)*$e},{aura:.45}),D(60,void 0)],extra:e=>{let n=e/60*Math.PI*2;return{corpo:{y:Math.sin(n)*12},pose:{legL:[5+Math.sin(n-.8)*3,0],legR:[3+Math.sin(n-1.2)*3,0],armL:[Math.sin(n-.5)*4,0],armR:[Math.sin(n-.7)*4,0]}}}}),Zd=(t={})=>{let e=(t.de??3)*$e,n=8,r=le({legR:[66,1],legL:[62,1],lean:42,fwdL:[4,-4],fwdR:[-70,-40],handL:"fist",handR:"open",headPitch:-8});return{nome:"pousoHeroi",dur:72,chaves:[D(0,le({legL:[10,.3],legR:[16,.4],fwdL:[160,160],fwdR:[150,150],handL:"fist",handR:"fist"}),{y:-e},{rastro:.8,linhas:1,linhasAng:Math.PI/2}),D(n,r,{y:0,sy:.9,sx:1.06,chao:1},{rastro:0,linhas:0},V.inQuad),D(n+3,void 0,{sy:1,sx:1},void 0,V.outQuad),D(40,r,{chao:1}),D(50,le({legR:[40,.8],legL:[20,.6],lean:12,fwdL:[20,20],fwdR:[-20,-10],headPitch:4}),{chao:1},void 0,V.inOut),D(60,le({lean:-3,headPitch:6},"orgulhoso"),{chao:1},void 0,V.inOut),D(72,le({},"orgulhoso"),{chao:1})],eventos:[{f:n,tipo:"impacto",forca:.85},{f:n,tipo:"hitstop",dur:4},{f:n,tipo:"choque",forca:1},{f:n,tipo:"rachadura"},{f:n,tipo:"poeira",forca:1.5}]}},Jd=(t={})=>{let e=(t.dist??4)*$e,n=8,r=12;return{nome:"superVelocidade",dur:40,chaves:[D(0,le()),D(6,le({lean:-6,legL:[6,.3],legR:[6,.3],fwdL:[-20,10],fwdR:[-20,10]})),D(n,le({lean:32,fwdL:[60,120],fwdR:[-50,30],handL:"fist",handR:"fist"}),{x:0,sx:1.2},{rastro:1,linhas:1,linhasAng:0},V.linear),D(r,le({lean:-16,legR:[36,.05],legL:[26,.6],fwdL:[70,70],fwdR:[-40,-20]}),{x:e,sx:1},{rastro:.6,linhas:.4},V.linear),D(17,void 0,{x:e+.22*$e},{rastro:0,linhas:0},V.outQuad),D(26,le({lean:2}),{x:e+.18*$e},void 0,V.inOut),D(40,le({},"orgulhoso"),void 0,void 0,V.inOut)],eventos:[{f:n,tipo:"poeira",forca:1,dir:-1},{f:r,tipo:"poeira",forca:.9,dir:-1},{f:r+3,tipo:"poeira",forca:.6,dir:-1}],extra:i=>i>=n&&i<r?{pose:qs(i*.6)}:{}}},jd=(t={})=>{let e=t.dur??90,n=Ae({maoL:{em:"testa"},maoLk:1,armL:[150,120],handL:"point",armR:[84,8],handR:"open",headTilt:-5,headPitch:-4,lean:-2,legL:[8,.1],legR:[8,.1]});return{nome:"telecinese",dur:e,chaves:[D(0,Ae()),D(4,Ae({headPitch:-3,lift:2})),D(12,n,void 0,{aura:0},V.outBack),D(30,n,void 0,{aura:.8,brilhoMao:.8},V.inOut),D(e-10,n,void 0,{aura:.9,brilhoMao:1}),D(e,n)],extra:r=>{let i=K((r-12)/40,0,1)*1.4;return{pose:{headTilt:(vn(8,r)-.5)*i*2,armR:[(vn(9,r)-.5)*i*3,(vn(10,r)-.5)*i*3]}}}}};var Kd=()=>({nome:"soco",dur:38,chaves:[D(0,le({handL:"fist",handR:"fist",fwdL:[30,110],fwdR:[30,110]})),D(6,le({lean:-8,fwdL:[-40,60],fwdR:[50,120],handL:"fist",handR:"fist",legR:[22,.3],legL:[20,.15]}),void 0,void 0,V.inOut),D(8,le({lean:18,fwdL:[90,90],fwdR:[-10,70],handL:"fist",handR:"fist",legR:[24,.35],legL:[28,0]}),{sx:1.08},{esticar:1},V.inQuad),D(9,void 0,{sx:1},{esticar:0}),D(18,void 0),D(30,le({handL:"fist",handR:"fist",fwdL:[30,110],fwdR:[30,110]}),void 0,void 0,V.inOut),D(38,void 0)],eventos:[{f:8,tipo:"impacto",forca:.7,onde:"mao"},{f:8,tipo:"hitstop",dur:5},{f:8,tipo:"faiscas",onde:"mao"},{f:8,tipo:"choque",forca:.4,onde:"mao"}]}),$d=(t={})=>{let e=(t.dist??2)*$e;return{nome:"teleporte",dur:36,chaves:[D(0,Ae()),D(4,Ae({lift:3}),{sy:.92,sx:1.06}),D(8,void 0,{sx:.05,sy:1.3},{branco:1},V.inCubic),D(9,void 0,{alpha:0}),D(17,void 0,{alpha:0,sx:.05,sy:1.3}),D(18,void 0,{alpha:1,sx:.05,sy:1.3},{branco:1}),D(22,void 0,{sx:1.15,sy:.92},{branco:.3},V.outCubic),D(26,void 0,{sx:1,sy:1},{branco:0},V.inOut),D(36,void 0)],eventos:[{f:9,tipo:"pop",onde:"corpo"},{f:18,tipo:"pop",onde:"corpo"}],extra:n=>({corpo:{x:n>=13?e:0}})}},tc=(t={})=>{let[e,n]=t.volta?[1,0]:[0,1];return{nome:t.volta?"aparecer":"ficarInvisivel",dur:30,chaves:[D(0,Ae(),void 0,{invis:e}),D(4,Ae({headPitch:-3}),void 0,{invis:e}),D(24,Ae(),void 0,{invis:n},V.inOut),D(30,void 0)]}},Qd=(t={})=>{let e=t.carga??42,n=10+e,r=t.disparo??30,i=le({legR:[30,.5],legL:[30,.4],lean:-6,fwdL:[-35,40],fwdR:[-30,45],handL:"open",handR:"open"}),s=le({legR:[32,.45],legL:[34,.15],lean:10,fwdL:[90,90],fwdR:[87,87],handL:"open",handR:"open"});return{nome:"raio",dur:n+r+16,chaves:[D(0,le()),D(10,i,void 0,{aura:0,brilhoMao:.2},V.inOut),D(n-2,i,void 0,{aura:.9,brilhoMao:1},V.inQuad),D(n,s,{x:0},{raio:1,aura:1},V.outBack),D(n+8,void 0,{x:-.15*$e},void 0,V.outCubic),D(n+r,void 0,void 0,{raio:1,aura:.6}),D(n+r+6,void 0,void 0,{raio:0,aura:0,brilhoMao:0}),D(n+r+16,le(),{x:-.15*$e},void 0,V.inOut)],eventos:[{f:n,tipo:"impacto",forca:.65,onde:"maos"},{f:n,tipo:"tremor",forca:.4},{f:n,tipo:"poeira",forca:.8,dir:-1}],extra:o=>{let c=o>10&&o<n?(o-10)/e*1.5:0;return{pose:{lean:(vn(14,o)-.5)*c*2,lift:(vn(15,o)-.5)*c*2}}}}},nc=(t={})=>{let e=t.escala??1.8;return{nome:e>=1?"crescer":"encolher",dur:34,chaves:[D(0,Ae()),D(4,Ae({lift:2}),{sx:1.04,sy:.95}),D(26,Ae({},e>=1?"orgulhoso":"medo"),{sx:e,sy:e},void 0,V.outElastic),D(34,void 0)],eventos:[{f:4,tipo:"faiscas",onde:"corpo"}]}},ef=()=>({nome:"congelarTempo",dur:40,chaves:[D(0,Ae()),D(8,Ae({armR:[120,70],handR:"fist",headPitch:-3}),void 0,{cinza:0},V.outBack),D(12,Ae({armR:[124,66],handR:"point"}),void 0,{cinza:0}),D(20,void 0,void 0,{cinza:1},V.outCubic),D(40,Ae({},"orgulhoso"),void 0,{cinza:1},V.inOut)],eventos:[{f:12,tipo:"estalo",onde:"mao"}]}),Ys={abaixar:Ad,pulo:Qa,pulao:()=>Qa({h:1.1,dist:.6}),queda:Td,arrancada:Ed,derrapar:Pd,subir:Cd,empurrar:Id,carregar:ec,arremessar:Ld,chutar:Nd,tropecar:Dd,levantarDoChao:Od,escorregar:Ud,dancar:kd,nadar:Fd,cochilar:Bd,dormir:zd,espreguicar:Vd,comer:Gd,abracar:Hd,brigaComica:Wd,decolar:Xd,voar:qd,pairar:Yd,pousoHeroi:Zd,superVelocidade:Jd,telecinese:jd,soco:Kd,superForca:()=>ec({super:!0}),teleporte:$d,ficarInvisivel:()=>tc(),aparecer:()=>tc({volta:!0}),raio:Qd,crescer:()=>nc({escala:1.7}),encolher:()=>nc({escala:.45}),congelarTempo:ef};var ct=(t,e,n)=>K((t-e)/Math.max(1,n-e),0,1),bt=t=>t*t*t*(t*(t*6-15)+10),tf=t=>t<.7?bt(t/.7):k(1,.72,bt((t-.7)/.3)),Zs=t=>{let e=t.peso??.3,n=t.inicio??0,r=n+6,i=r+Math.round(17+5*e),s=i+Math.round(4+3*e),o=s+Math.round(15+9*e),c=o+(t.segura??30),a=c+Math.round(18+8*e),l=a+5,h=l+17;return{olha:n,vai:r,toca:i,pega:s,em:o,leva:c,poe:a,solta:l,fim:h}},cc=(t,e)=>{let n=Zs(e),r=e.peso??.3,i=e.lado??1,s=e.para,o=!s,c=bt(ct(t,n.vai,n.toca)),a=bt(ct(t,n.pega,n.em)),l=s?bt(ct(t,n.leva,n.poe)):0,h=s?bt(ct(t,n.solta,n.fim)):0,f=t>=n.pega&&(o||t<n.poe),u=t<n.em+1||o?e.de:s,d=t<=n.em?c*(1-a):l*(1-h),p=t<n.toca?Math.sin(Math.PI*c)*26:t<n.leva?0:Math.sin(Math.PI*l)*18-Math.sin(Math.PI*Math.min(1,h*1.4))*-14,m=t<n.toca?tf(ct(t,n.vai,n.toca)):t<n.pega?.72*(1-bt(ct(t,n.toca,n.pega))):!o&&t>=n.poe?t<n.solta?.8*bt(ct(t,n.poe,n.solta)):.8*(1-.6*h):0,x=s&&t>=n.leva-8?bt(ct(t,n.leva-8,n.leva))*(1-h):bt(ct(t,n.olha,n.olha+7))*(1-bt(ct(t,n.pega+6,n.em+6))),g=Math.max(x,t<n.em?bt(ct(t,n.olha-2,n.olha+2))*(1-bt(ct(t,n.pega+6,n.em+6))):s?bt(ct(t,n.leva-10,n.leva-6))*(1-h):0),b=Math.sin(Math.PI*ct(t,n.olha+1,n.vai+6)),M=Math.sign(u[0]-300)||i,T=K(Math.abs(u[0]-300)/220,0,1),A=K((u[1]-590)/140,0,1),C=Math.sin(Math.PI*ct(t,n.toca,n.pega+8))*r,I=i>0?"R":"L",y=t<n.pega?{C:e.de,ang:e.ang??0}:!o&&t>=n.poe?{C:s,ang:e.angPara??e.ang??0}:null,U=f||t>=n.vai&&t<n.pega||!o&&t<n.fim,H={look:[M*.9*g*(1-.4*x),(.35+.65*A)*g],giroCab:M*.3*x,headTilt:M*4*x,lean:M*d*(3+7*T+4*r)-M*C*5-M*b*(1.6+2.5*r),lift:b*(1.5+3*r)+Math.sin(Math.PI*ct(t,n.pega,n.pega+12))*5*r,[`arm${i>0?"L":"R"}`]:[8+(6+9*T)*d+8*C,-6-10*d],[`prop${I}`]:f?e.prop:void 0,[`propCor${I}`]:e.cor,[`pega${I}`]:U?e.prop:void 0,[`pega${I}k`]:Math.min(bt(ct(t,n.vai,n.vai+9)),o?1:1-bt(ct(t,n.solta+3,n.fim))),[`hand${I}`]:f?"hold":"relaxed",[`alvo${I}`]:[u[0],u[1]-p],[`alvo${I}k`]:d,[`abre${I}`]:m,solto:y?{tipo:e.prop,cor:e.cor,...y}:void 0},q=A*d*.95;q>.02&&(H.legL=[6,q],H.legR=[6,q]);let W=t<n.olha?"antes":t<n.vai?"olha":t<n.toca?"alcanca":t<n.pega?"fecha":t<n.em?"levanta":o||t<n.leva?"segura":t<n.poe?"leva":t<n.poe+2?"encosta":t<n.solta?"solta":t<n.fim?"volta":"fim";return{pose:H,fase:W,naMao:f}};var hr=t=>(t=K(t,0,1),t*t*t*(t*(t*6-15)+10)),Xt=(t,e)=>Array.isArray(t)?t:e,lt=(t,e=0)=>typeof t=="number"?t:e,_i=[8,-6],Js=[3,0],js=t=>jt(t.face??Ar[t.expr??"neutral"]??"neutro",t.faceAmt??1),vi=(t,e)=>{let n=e<0?t.maoL:t.maoR;return{m:n,k:n?lt(e<0?t.maoLk:t.maoRk,1):0}},uc=(t,e)=>!!t&&!!e&&t.em===e.em&&!!t.ponta==!!e.ponta,lc=(t,e,n)=>{let r=Xt(n<0?t.armL:t.armR,_i),i=Xt(n<0?e.armL:e.armR,_i),s=vi(t,n),o=vi(e,n);return Math.abs(r[0]-i[0])+Math.abs(r[1]-i[1])*.6+(uc(s.m,o.m)?Math.abs(s.k-o.k)*90:(s.k+o.k)*90)},hc=(t,e,n)=>{let r=e.filter(m=>m.f-10<=n).sort((m,x)=>m.f-x.f).slice(-9),i=m=>({...t,...m.pose});if(!r.length)return{...t,face:js(t)};let s=r.length===9,o=s?i(r[0]):t,c=s?r.slice(1):r,a={L:Xt(o.armL,_i),R:Xt(o.armR,_i),fL:o.fwdL,fR:o.fwdR,pL:lt(o.pulsoL),pR:lt(o.pulsoR),pernaL:Xt(o.legL,Js),pernaR:Xt(o.legR,Js),turn:lt(o.turn),cab:lt(o.giroCab),lean:lt(o.lean),lift:lt(o.lift),tilt:lt(o.headTilt),pitch:lt(o.headPitch),sent:lt(o.sentado),look:Xt(o.look,[0,0]),mL:vi(o,-1),mR:vi(o,1),face:js(o)},l={};for(let m of["handL","handR","propL","propR","propCorL","propCorR","perfil"])l[m]=o[m];let h=o,f=0,u=0;c.forEach((m,x)=>{let g=i(m),b=lc(h,g,-1),M=lc(h,g,1),T=Math.max(b,M),A=m.lado??(b>M?-1:1),C=m.peso??0,I=m.dur??K(7+T/11+4*C,8,22),y=(O,R)=>hr((n-m.f-O)/Math.max(2,I*R)),U=c[x+1]?.f??1/0,H=n-m.f,q=hr((H+6)/3),W=y(-4,.7),Y=m.olhar,ne=Y?[Y[0]*k(1,.5,W),Y[1]*k(1,.6,W)]:Xt(g.look,[0,0]);a.look=[k(a.look[0],ne[0],q),k(a.look[1],ne[1],q)],a.cab=k(a.cab,lt(g.giroCab)+(Y?Y[0]*.42:0),W),a.tilt=k(a.tilt,lt(g.headTilt)+(Y?Y[0]*2.5:0),W),a.pitch=k(a.pitch,lt(g.headPitch)-(Y?Y[1]*7:0),W),a.face=si(a.face,js(g),hr((H+4)/6));let Z=K((H+4)/9,0,1);f+=-A*Math.sin(Math.PI*Z)*K(T/110,0,1)*(1.5+3*C),u+=Math.sin(Math.PI*Z)*K(T/130,0,1)*(1.5+5*C),a.lean=k(a.lean,lt(g.lean),y(-3,.9)),a.lift=k(a.lift,lt(g.lift),y(-2,.9)),a.turn=k(a.turn,lt(g.turn),y(-1,1)),a.sent=k(a.sent,lt(g.sentado),y(-2,1));for(let[O,R]of[["pernaL",y(-4,.85)],["pernaR",y(-2,.85)]]){let L=Xt(O==="pernaL"?g.legL:g.legR,Js);a[O]=[k(a[O][0],L[0],R),k(a[O][1],L[1],R)]}for(let O of[-1,1]){let R=O===A?0:2.5,L=O<0?"L":"R",E=Xt(O<0?g.armL:g.armR,_i),_=y(R,.8),w=y(R+I*.12,.88),z=a[L],J=(ke,tt)=>{let ye=H-R-I;return ke>=1&&ye>0&&ye<22?tt*.05*Math.exp(-ye/4.5)*Math.sin(ye*.75):0};a[L]=[k(z[0],E[0],_)+J(_,E[0]-z[0]),k(z[1],E[1],w)+J(w,E[1]-z[1])];let te=O<0?"fL":"fR",j=O<0?g.fwdL:g.fwdR;if(j||a[te]){let ke=a[te]??[0,0],tt=j??[0,0];a[te]=w>=1&&!j?void 0:[k(ke[0],tt[0],_),k(ke[1],tt[1],w)]}let pe=O<0?"pL":"pR";a[pe]=k(a[pe],lt(O<0?g.pulsoL:g.pulsoR),y(R+I*.22,.85));let Se=O<0?"mL":"mR",de=a[Se],se=vi(g,O),me=y(R+I*.1,.95),Te=ke=>{let tt=m.esfrega&&se.m&&H>I+R&&O===A?K(Math.min(H-I-R,U-n)/4,0,1):0;if(!tt||!se.m)return se.m;let ye=(H-I)/30,Fe=ye%1.5<1.15?1:.15,Be=Math.sin(ye*Math.PI*2*m.esfrega[0])*tt*Fe*ke;return{...se.m,dx:(se.m.dx??0)+m.esfrega[1]*Be,dy:(se.m.dy??0)+m.esfrega[2]*Be}};if(uc(de.m,se.m)){let ke=de.m,tt=Te(1);a[Se]={m:{...tt,dx:k(ke.dx??0,tt.dx??0,me),dy:k(ke.dy??0,tt.dy??0,me),dz:k(ke.dz??0,tt.dz??0,me)},k:k(de.k,se.k,me)}}else!de.m||de.k<.01?a[Se]={m:Te(1),k:se.k*me}:se.m?a[Se]=me<.5?{m:de.m,k:de.k*(1-me*1.4)}:{m:{...se.m,dx:k(nf(de.m,se.m),se.m.dx??0,hr(me*2-1))},k:k(de.k*.3,se.k,me*2-1)}:a[Se]={m:de.m,k:de.k*(1-me)};let Me=O<0?"handL":"handR",Ce=O<0?"propL":"propR",rt=O<0?"propCorL":"propCorR";me>.45&&(l[Me]=g[Me]),me>.5&&(l[Ce]=g[Ce],l[rt]=g[rt])}if(m.pe&&H>4&&n<U){let O=(H-4)/30,R=Math.max(0,Math.sin(O*Math.PI*2*m.pe[0]))*(O%2.2<1.5?1:.1)*K((U-n)/5,0,1),L=m.pe[1]<0?"pernaL":"pernaR";a[L]=[a[L][0]+1.2*R,a[L][1]+.12*R]}if(m.sacode&&H>3&&n<U){let O=(H-3)/30,R=K((H-3)/5,0,1)*K((U-n)/5,0,1)*(O%1.7<1.25?1:.3),L=Math.sin(O*Math.PI*2*m.sacode[0])*R;u+=L*m.sacode[1],f+=L*m.sacode[1]*.12,a.pitch+=L*m.sacode[1]*.5}H>-1&&(l.perfil=g.perfil),h=g});let d=a.face,p=[K(d.look[0]*.5+a.look[0],-1,1),K(d.look[1]*.5+a.look[1],-1,1)];return{...t,...h,...l,expr:void 0,face:{...d,look:p},faceAmt:1,look:p,armL:a.L,armR:a.R,fwdL:a.fL,fwdR:a.fR,pulsoL:a.pL||void 0,pulsoR:a.pR||void 0,legL:a.pernaL,legR:a.pernaR,turn:a.turn,giroCab:a.cab,lean:a.lean+f,lift:a.lift+u,headTilt:a.tilt,headPitch:a.pitch,sentado:a.sent||void 0,maoL:a.mL.m,maoR:a.mR.m,maoLk:a.mL.k,maoRk:a.mR.k}},nf=(t,e)=>(e.dx??0)+((t.dx??0)-(e.dx??0))*.3,dc=(t,e,n=1,r=1)=>({...cr(t,lr(e,{seed:n,calma:r,olhos:!1})),fase:e/30});var Ue=(t,e,n,r="relaxed",i={},s=[30,-110])=>t>0?{armR:s,maoR:{em:e,ponta:n,...i},maoRk:1,handR:r}:{armL:s,maoL:{em:e,ponta:n,...i},maoLk:1,handL:r},ft=t=>({face:t}),dr={cocarCabeca:(t,e)=>{let n=34+e(1)*26;return{dur:n+18,marcas:[{f:0,pose:{...Ue(t,"cabeca",62,"relaxed",{},[120,90]),headTilt:-t*7,...ft("confuso"),faceAmt:.6},olhar:[t*.3,-.5],esfrega:[3.4,4,8],lado:t},{f:n,pose:{}}]}},cocarBraco:(t,e)=>{let n=36+e(1)*30;return{dur:n+16,marcas:[{f:0,pose:{...Ue(t,"bracoOposto",62),headTilt:-t*4},olhar:[-t*.6,.8],esfrega:[3.8,2,13],lado:t},{f:n,pose:{}}]}},cocarPescoco:(t,e)=>{let n=32+e(1)*22;return{dur:n+16,marcas:[{f:0,pose:{...Ue(t,"pescoco",60),headTilt:t*8},olhar:[-t*.5,-.1],esfrega:[3.2,5,6],lado:t},{f:n,pose:{}}]}},cocarBarriga:(t,e)=>{let n=34+e(1)*24;return{dur:n+16,marcas:[{f:0,pose:{...Ue(t,"barriga",58,"relaxed",{dx:-34,dy:-18}),...ft("paisagem")},esfrega:[2.6,13,4],lado:t},{f:n,pose:{}}]}},cutucarNariz:(t,e)=>{let n=66+e(1)*26;return{dur:n+78,marcas:[{f:0,pose:ft("sorrateiro"),olhar:[t*.9,0]},{f:13,pose:ft("sorrateiro"),olhar:[-t*.9,0]},{f:26,pose:{...Ue(t,"nariz",78,"point"),headTilt:t*4,headPitch:4,...ft("paisagem")},olhar:[0,-.5],esfrega:[2.1,3,4],lado:t},{f:n,pose:{...Ue(t,"frente",40,"point",{dx:34,dy:-6}),...ft("curioso")},olhar:[t*.35,.5],lado:t},{f:n+24,pose:{...Ue(t,"bolso",40,"relaxed",{dy:-4}),...ft("assobiando")},olhar:[-t*.6,-.5],esfrega:[2.2,2,12],lado:t},{f:n+56,pose:{}}]}},cocarNariz:t=>({dur:44,marcas:[{f:0,pose:{...Ue(t,"nariz",72,"point"),face:"nojo",faceAmt:.3},esfrega:[4,6,2],lado:t},{f:28,pose:{}}]}),cocarOlho:t=>({dur:52,marcas:[{f:0,pose:{...Ue(t,"olhos",48,"fist"),face:"sono",faceAmt:.7,headTilt:t*4},esfrega:[2.4,6,3],lado:t},{f:36,pose:{}}]}),bocejar:t=>({dur:84,marcas:[{f:0,pose:{headPitch:8,lift:-3,...ft("bocejo")},dur:18},{f:12,pose:{...Ue(t,"boca",52,"open"),headPitch:12,lean:-2,...ft("bocejo")},dur:16,lado:t},{f:54,pose:{face:"sono",faceAmt:.6,headPitch:-5},dur:18},{f:72,pose:{}}]}),espirrar:t=>({dur:74,marcas:[{f:0,pose:{face:"nojo",faceAmt:.5,headPitch:14,lean:-2},olhar:[0,-.7],dur:14},{f:13,pose:{...Ue(t,"boca",30,"fist"),headPitch:18,lean:-3,lift:-4,...ft("esforco")},dur:13,lado:t},{f:29,pose:{...Ue(t,"boca",30,"fist"),headPitch:-18,lean:t*4,lift:10,legL:[5,.22],legR:[5,.22],...ft("gritando")},dur:5,lado:t},{f:42,pose:{...Ue(t,"nariz",74,"point"),face:"tonto",faceAmt:.5},esfrega:[3.5,5,1],lado:t},{f:62,pose:{}}]}),olharRelogio:(t,e)=>{let n=28+e(1)*16;return{dur:n+16,marcas:[{f:0,pose:{...Ue(t,"frente",30,"fist",{dx:-14,dy:12}),...ft("irritado"),faceAmt:.6},olhar:[t*.15,.85],lado:t},{f:n,pose:{},olhar:[-t*.7,-.2]},{f:n+22,pose:{}}]}},ajeitarCabelo:t=>({dur:48,marcas:[{f:0,pose:{...Ue(t,"testa",64,"open",{dx:-10,dy:4}),headTilt:t*5},lado:t},{f:13,pose:{...Ue(t,"testa",64,"open",{dx:30,dy:-34}),headTilt:-t*5,headPitch:6},lado:t,dur:12},{f:30,pose:{}}]}),limparSuor:t=>({dur:56,marcas:[{f:0,pose:{...Ue(t,"testa",40,"relaxed",{dx:-34}),face:"alivio"},lado:t},{f:14,pose:{...Ue(t,"testa",40,"relaxed",{dx:26}),face:"alivio",headTilt:-t*4},lado:t,dur:13},{f:32,pose:{[t>0?"armR":"armL"]:[34,-10],[t>0?"handR":"handL"]:"open"},lado:t,dur:11},{f:44,pose:{}}]}),baterPe:(t,e)=>{let n=60+e(1)*50;return{dur:n+12,marcas:[{f:0,pose:{...dt("bracosCruzados"),...ft("irritado"),faceAmt:.7},pe:[3,t],lado:t},{f:n,pose:{}}]}},trocarPeso:t=>({dur:70,marcas:[{f:0,pose:{lean:t*3.5,headTilt:-t*3,legL:t>0?[7,.16]:[1,0],legR:t>0?[1,0]:[7,.16]},dur:18}]}),maoNaCintura:(t,e)=>{let n=60+e(1)*50;return{dur:n+16,marcas:[{f:0,pose:{...t>0?{armR:[34,-92],maoR:{em:"quadril"},maoRk:1,handR:"fist"}:{armL:[34,-92],maoL:{em:"quadril"},maoLk:1,handL:"fist"},lean:-t*2.5,legL:t>0?[2,0]:[8,.12],legR:t>0?[8,.12]:[2,0]},lado:t},{f:n,pose:{}}]}},esfregarMaos:(t,e)=>{let n=40+e(1)*24;return{dur:n+16,marcas:[{f:0,pose:{...Ue(1,"peito",30,"relaxed",{dx:-2,dy:62,dz:34}),...Ue(-1,"peito",30,"relaxed",{dx:-2,dy:70,dz:30}),...ft("preocupado"),faceAmt:.6},olhar:[t*.4,.7],esfrega:[2.6,4,12],lado:t},{f:n,pose:{}}]}},suspirar:t=>({dur:60,marcas:[{f:0,pose:{lift:-5,headPitch:6,armL:[13,-8],armR:[13,-8]},dur:16},{f:18,pose:{lift:6,lean:t*1.5,headPitch:-9,face:"entediado",legL:[3,.08],legR:[3,.08]},dur:20},{f:46,pose:{}}]}),olharEmVolta:(t,e)=>{let n=22+e(1)*14,r=n+24+e(2)*14;return{dur:r+16,marcas:[{f:0,pose:{turn:t*.18},olhar:[t,-.1]},{f:n,pose:{turn:-t*.2,face:"curioso"},olhar:[-t,0],dur:16},{f:r,pose:{}}]}},espreguicar:t=>({dur:92,marcas:[{f:0,pose:{armL:[158,18],armR:[164,12],handL:"fist",handR:"fist",lift:-7,lean:-t*3,headPitch:10,...ft("bocejo")},dur:27,lado:t},{f:34,pose:{armL:[150,34],armR:[168,8],handL:"fist",handR:"open",lift:-8,lean:t*4,headPitch:10,...ft("bocejo")},dur:14,lado:t},{f:54,pose:{...ft("alivio"),lift:4},dur:25},{f:82,pose:{}}]})},fc=Object.keys(dr),pc={comum:{face:"neutro",pausa:[1.6,4],calma:1,faz:{trocarPeso:4,olharEmVolta:3,cocarNariz:1,cocarBraco:1,maoNaCintura:2,ajeitarCabelo:1,cocarCabeca:1}},nervoso:{face:"preocupado",pausa:[.5,1.6],calma:1.5,faz:{esfregarMaos:4,limparSuor:2,cocarPescoco:3,olharEmVolta:3,baterPe:1,cocarBraco:2}},entediado:{face:"entediado",pausa:[1,3],calma:.8,faz:{suspirar:4,cutucarNariz:2,bocejar:2,trocarPeso:3,maoNaCintura:2,cocarBarriga:1}},impaciente:{face:"irritado",pausa:[.6,1.8],calma:1.2,faz:{baterPe:5,olharRelogio:4,suspirar:2,maoNaCintura:2}},coceira:{face:"neutro",pausa:[.2,.9],calma:1.2,faz:{cocarBraco:4,cocarCabeca:4,cocarPescoco:3,cocarBarriga:3}},distraido:{face:"paisagem",pausa:[1,2.6],calma:.9,faz:{cutucarNariz:4,olharEmVolta:2,cocarCabeca:2,cocarBarriga:2}},sonolento:{face:"sono",pausa:[.8,2.4],calma:.7,faz:{bocejar:4,cocarOlho:3,espreguicar:2,suspirar:1}},alergico:{face:"neutro",pausa:[.8,2.2],calma:1,faz:{espirrar:4,cocarNariz:4,cocarOlho:2,cocarBraco:1}},vaidoso:{face:"convencido",pausa:[1,2.8],calma:1,faz:{ajeitarCabelo:5,maoNaCintura:3,trocarPeso:2,olharEmVolta:1}}},Ks=(t,e,n,r={})=>({...Ue(1,t,e,n,r),...Ue(-1,t,e,n,r)}),rf={susto:[()=>({...dt("susto"),lift:-14,face:"surpresaAssustada"}),t=>({...Ue(t,"boca",50,"open"),lean:-t*4,face:"choque"}),()=>({...Ks("bochecha",60,"open"),face:"panico"}),t=>({...Ue(t,"coracao",30,"open"),lean:-t*5,face:"surpresa"})],graca:[t=>({...Ue(t,"coracao",30,"open"),face:"rindo",headPitch:12,lean:-t*4}),()=>({...dt("rindoBarriga"),face:"rindo"}),t=>({...Ue(t,"boca",50,"open"),face:"rindo",headTilt:t*6}),t=>({[t>0?"armR":"armL"]:[78,8],[t>0?"handR":"handL"]:"point",face:"rindo",lean:-t*3})],nojo:[t=>({...Ue(t,"nariz",46,"fist"),lean:-t*5,face:"nojo"}),t=>({[t>0?"armR":"armL"]:[52,70],[t>0?"handR":"handL"]:"open",lean:-t*6,face:"nojo"})],medo:[()=>({...Ks("boca",46,"fist",{dx:10}),legL:[4,.22],legR:[4,.22],face:"medo"}),()=>({...dt("maosNaCabeca"),face:"panico"}),t=>({...Ue(t,"olhos",56,"open",{dx:-10}),lean:-t*6,face:"medo"})],comemora:[()=>({...dt("comemorando"),face:"empolgado"}),t=>({[t>0?"armR":"armL"]:[160,6],[t>0?"handR":"handL"]:"fist",lift:-8,face:"sorrisao"}),()=>({...Ks("peito",34,"open",{dx:-6,dy:20,dz:40}),face:"admiracao"})],curiosidade:[t=>({lean:t*7,headTilt:t*5,face:"curioso"}),t=>({...Ue(t,"queixo",44,"fist"),lean:t*3,face:"curioso"}),t=>({...Ue(t,"testa",52,"relaxed",{dx:8,dy:-14}),lean:t*4,face:"curioso"})],pena:[t=>({...Ue(t,"coracao",30,"open"),headTilt:t*8,face:"tristeza"}),()=>({lean:2,headTilt:6,headPitch:-5,face:"preocupado"})],duvida:[()=>({...dt("deOmbros"),face:"confuso"}),t=>({...Ue(t,"cabeca",62,"relaxed",{},[120,90]),headTilt:-t*8,face:"confuso"}),t=>({...Ue(t,"queixo",44,"fist"),face:"cetico"})]},sf=(t,e)=>{let n=pc[e.jeito??"comum"],r=p=>Dn(e.seed*17.3+p*3.71),i=(e.base?.propL?-1:0)+(e.base?.propR?1:0),s=["espreguicar","limparSuor"],o=Object.entries(n.faz).filter(([p])=>!e.apertado||!s.includes(p)),c=o.reduce((p,[,m])=>p+m,0),a=[],l=(p,m,x,g)=>{let b=dr[m](x,M=>r(g*11+M));return a.push({f:p,fim:p+b.dur,nome:m,marcas:b.marcas.map(M=>({...M,f:M.f+p}))}),p+b.dur},h=(p,m)=>{let x=p.f+4+Math.round(r(900+m)*13+(1-(p.perto??.5))*8);return[x,x+9+(p.dur??46)*(.75+.6*r(920+m))]},f=(e.eventos??[]).map(h);if(e.roteiro)e.roteiro.forEach(([p,m,x],g)=>l(p,m,x??1,g));else{let p=(e.inicio??-90)+r(1)*70,m="",x=1+(1-(e.presenca??1))*1.5;for(let g=0;g<400&&p<t+12;g++){for(let[A,C]of f)p>A-14&&p<C+22&&(p=C+22+r(g+700)*22);let b=r(g*5+2)*c,M=o[0][0];for(let[A,C]of o)if(b-=C,b<=0){M=A;break}M===m&&o.length>1&&(M=o[(o.findIndex(([A])=>A===M)+1)%o.length][0]);let T=i===1?-1:i===-1||r(g*5+3)<.62?1:-1;m=M,p=l(p,M,T,g)+(n.pausa[0]+(n.pausa[1]-n.pausa[0])*r(g*5+4))*18*x}}(e.eventos??[]).forEach((p,m)=>{let[x,g]=f[m],b=p.x??0,M=i===1?-1:i===-1?1:b?b>0?1:-1:r(910+m)<.5?1:-1,T=U=>Math.max(...[U.armL,U.armR].map(H=>H&&H[0]>45&&H[0]<130?1:0))===0,A=rf[p.tipo],C=e.apertado?A.filter(U=>T(U(1))):A,I=[b*.95,p.y??0],y=C[(Math.floor(Math.abs(e.seed))+m+p.tipo.length%3)%C.length](M);for(let U of a)U.fim>x&&U.f<g+10&&(U.marcas=U.f>=x-2?[]:U.marcas.filter(H=>H.f<x-2),U.f>=x-2?U.nome="":U.fim=x);a.push({f:x-4,fim:g+18,nome:p.tipo,marcas:[{f:x,pose:{turn:(e.base?.turn??0)*.5+b*.22,face:p.tipo==="graca"||p.tipo==="comemora"?"curioso":"surpresa",faceAmt:.7},olhar:I,dur:9},{f:x+9,pose:{turn:(e.base?.turn??0)*.6+b*.2,...y},olhar:I,lado:M,dur:p.tipo==="susto"||p.tipo==="medo"?8:12,sacode:p.tipo==="graca"?[3.6,5]:p.tipo==="medo"?[9,1.6]:p.tipo==="susto"?[8,1]:void 0},{f:g,pose:{turn:e.base?.turn??0},olhar:[b*.5,I[1]*.5],dur:16},{f:g+26,pose:{}}]})});let u=a.flatMap(p=>p.marcas),d=a.filter(p=>p.nome&&t>=p.f-2&&t<p.fim).pop();return{marcas:u,fazendo:d?.nome??"parado"}},fr=(t,e)=>{let n=pc[e.jeito??"comum"],r={...dt("parado"),face:n.face,...e.base};return dc(hc(r,sf(t,e).marcas,t),t,e.seed,n.calma*(e.presenca??1))};var $s=t=>({...t,anat:void 0}),Mi={Ivou:Hs,"Ivou (tapa-olho)":ka,Davi:or,"Davi ciborgue":za,Ca\u00EDque:$s(Ws),"Dona Lu":nn($s(Xs),{fem:!0}),"V\xF3 Dita":nn($s(Wa),{fem:!0}),Nara:nn(Fa,{fem:!0}),Vereador:Ba,Professor:Va,Amigo:Ga,Garota:nn(Ha,{fem:!0})},Nt=(t,e,n,r={})=>({skin:t,hair:e,hairStyle:n,shirt:"#3f7fc4",pants:"#3a4258",shoes:"#3a3f4a",sole:"#f4f1ea",iris:"#3a2116",...r}),pr={mulher:"adulta"},mr=(t,e)=>({...t,estilo:{...t.estilo,...e}});Object.assign(Mi,Object.fromEntries(Object.entries({"Magrelo alto":mr(Nt("#e8b98f","#5a3018","curto",{shirt:"#e0703c"}),{peso:-1,forma:{leg:1.12},nariz:"fino"}),"Gordo barbudo":mr(Nt("#8a5230","#1e1512","crespoCurto",{shirt:"#2e9c8c",barba:"cheia"}),{peso:1,rosto:{papada:.8},nariz:"largo"}),Desleixado:mr(Nt("#e8b98f","#5a3018","curto",{shirt:"#6aa6d8",barba:"porFazer"}),{peso:-.3,olheiras:1,desleixo:{amassado:1,fios:1,sujo:1,barraTorta:!0,remendo:!0,rasgado:!0,suor:1,moscas:!0}}),Vaqueiro:Wt(Nt("#b97a4e","#231815","curto"),"gibao"),Baiana:Wt(Nt("#6b3d24","#1a1210","crespoCurto",pr),"baiana"),Quimono:Wt(Nt("#f0cfa8","#17120f","coque",pr),"quimono",{cor:"#b5364a",cor2:"#f2c14e"}),Sari:Wt(Nt("#9a5f3c","#14100e","lisoLongo",pr),"sari"),Agbada:Wt(Nt("#4f2d1c","#140e0c","crespoCurto"),"agbada",{chapeu:"kufi",chapeuCor:"#2f6fa8",chapeuCor2:"#f4f1ea"}),"Poncho andino":Wt(Nt("#b5784c","#14100e","curto"),"poncho",{chapeu:"chullo",chapeuCor:"#c5283d"}),Punk:mr(Wt(Nt("#f0c8a4","#3ac46a","moicano"),"punk"),{piercing:!0}),Espadachim:Wt(Nt("#c98f62","#1c2a5a","rabo",pr),"samurai",{cor:"#2f5f9c",cor2:"#1c2a4a",cor3:"#cfe6f2"}),Ninja:Wt(Nt("#8a5230","#c5283d","espetado"),"ninja",{cor:"#7a1f24",cor2:"#f2a93b",chapeu:"faixaTesta",chapeuCor:"#f2a93b",chapeuCor2:"#7a1f24"})}).map(([t,e])=>[t,nn(e)])));var of=[["Parado","parado"],["M\xE3os na cintura","maosNaCintura"],["Bra\xE7os cruzados","bracosCruzados"],["Apontando","apontando"],["Acenando","acenando"],["Pensando","pensando"],["Dando de ombros","deOmbros"],["Comemorando","comemorando"],["M\xE3os na cabe\xE7a","maosNaCabeca"],["M\xE3o no peito","maoNoPeito"],["Explicando","explicando"],["Mexendo no celular","celular"],["Agachado","agachado"],["Susto","susto"],["Medo","medo"]],af=[["Pulo","pulo"],["Empurrar","empurrar"],["Carregar peso","carregar"],["Arremessar","arremessar"],["Chutar","chutar"],["Dan\xE7ar","dancar"],["Comer","comer"],["Espregui\xE7ar","espreguicar"],["Soco","soco"],["Voar","voar"],["Pouso de her\xF3i","pousoHeroi"],["Telecinese","telecinese"]],cf=[["Nada",""],["X\xEDcara","xicara"],["Copo","copo"],["Garrafa","garrafa"],["Celular","celular"],["Livro","livro"],["Sacola","sacola"],["Chaves","chaves"],["Caneta","caneta"],["Microfone","microfone"],["Folha","folha"],["P\xE3o","pao"],["Moeda","moeda"],["Guarda-chuva","guardaChuva"],["Controle","controle"],["Lupa","lupa"],["Vassoura","vassoura"]],lf=[["Neutro","neutral"],["Sorriso","smile"],["Rindo","laugh"],["Surpreso","surprise"],["Bravo","angry"],["Triste","sad"],["Preocupado","worried"],["Convencido","smug"]],uf=[["Frente",0],["3/4",45],["De lado",90],["3/4 de costas",135],["De costas",180],["3/4 de costas",225],["De lado",270],["3/4",315]],Yt=t=>document.getElementById(t),yi=Yt("quem"),sn=Yt("pose"),$n=Yt("objeto"),wi=Yt("rosto"),qt=Yt("giro"),gc=Yt("tocar"),bc=Yt("girar"),Dt=Yt("palco"),hf=Yt("vistas"),gr=(t,e)=>e.forEach(([n,r])=>{let i=document.createElement("option");i.textContent=n,i.value=r,t.append(i)}),Ti=(t,e)=>{let n=document.createElement("optgroup");n.label=t,gr(n,e),sn.append(n)};gr(yi,Object.keys(Mi).map(t=>[t,t]));gr($n,cf);gr(wi,lf);Ti("Poses",of.map(([t,e])=>[t,"p:"+e]));Ti("Movimentos",[["Pegar e colocar","pegar:0"],["Andando","andar:normal"],["Correndo","andar:correr"],...af.map(([t,e])=>[t,"a:"+e])]);var df={cocarCabeca:"Co\xE7ar a cabe\xE7a",cocarBraco:"Co\xE7ar o bra\xE7o",cocarPescoco:"Co\xE7ar o pesco\xE7o",cocarBarriga:"Co\xE7ar a barriga",cutucarNariz:"Cutucar o nariz",cocarNariz:"Co\xE7ar o nariz",cocarOlho:"Esfregar o olho",bocejar:"Bocejar",espirrar:"Espirrar",olharRelogio:"Olhar a hora",ajeitarCabelo:"Ajeitar o cabelo",limparSuor:"Limpar o suor",baterPe:"Bater o p\xE9",trocarPeso:"Trocar de perna",maoNaCintura:"M\xE3o na cintura",esfregarMaos:"Esfregar as m\xE3os",suspirar:"Suspirar",olharEmVolta:"Olhar em volta",espreguicar:"Se espregui\xE7ar"};Ti("Figurante (jeito)",[["Comum","comum"],["Nervoso","nervoso"],["Entediado","entediado"],["Impaciente","impaciente"],["Com coceira","coceira"],["Distra\xEDdo","distraido"],["Sonolento","sonolento"],["Al\xE9rgico","alergico"],["Vaidoso","vaidoso"]].map(([t,e])=>[t,"j:"+e]));Ti("Tiques",fc.map(t=>[df[t],"t:"+t]));Ti("Rea\xE7\xF5es",[["Susto","susto"],["Achar gra\xE7a","graca"],["Nojo","nojo"],["Medo","medo"],["Comemorar","comemora"],["Curiosidade","curiosidade"],["Pena","pena"],["D\xFAvida","duvida"]].map(([t,e])=>[t,"r:"+e]));var eo=0,Ai=!matchMedia("(prefers-reduced-motion: reduce)").matches,Mn=!1,Qs=new Map,ff={xicara:26,copo:32,garrafa:54,livro:43,pao:18,controle:18},to=(t,e,n,r,i=!1)=>{let s=t.getContext("2d"),[o,c]=sn.value.split(":"),a=t.width,l=t.height;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,a,l);let h,f=0,u=0,d=0,p=1,m=1;if(o==="a"){let I=Qs.get(c);I||Qs.set(c,I=Ys[c]());let y=ac(I,I.loop?n:n%(I.dur+20));h=y.pose,u=y.corpo.y,d=y.corpo.rot,p=y.corpo.sx,m=y.corpo.sy}else if(o==="andar")h={...dt("parado"),...xi(n/30*(c==="correr"?3:1.3),c,1)};else if(o==="j")h=fr(n,{seed:5,jeito:c});else if(o==="t"){let I=dr[c](1,()=>.4).dur+26;h=fr(n%I,{seed:3,roteiro:[[10,c,1]]})}else if(o==="r"){let I=Math.floor(n/110);h=fr(n%110,{seed:1+I,roteiro:[],eventos:[{f:8,tipo:c,x:I%2?-.8:.8}]})}else h=dt(c,lr(n,{seed:3}));let x=(e>180?e-360:e)/90,g=o==="j"||o==="t"||o==="r";h={...h,turn:g?x+(h.turn??0)*(Math.abs(x)>1?0:1):x,perfil:!0,expr:wi.value},(!g||wi.value!=="neutral")&&delete h.face;let b=x<0?400:470,M=$n.value||"copo",T=ff[M],A=o==="pegar"&&T!==void 0;if(A){let I=[b,585-T],y={prop:M,de:I,para:I,segura:34},U=Zs(y);h={...h,anat:void 0,...cc(n%(U.fim+24),y).pose}}else $n.value&&(h.propR=$n.value,h.handR="hold");let C=Math.min(l/1060,a/560)*r;if(s.setTransform(C,0,0,C,a/2-300*C+f,l-1040*C),i&&(s.fillStyle="rgba(0,40,44,.28)",s.beginPath(),s.ellipse(300,978,150*Math.max(.55,1+u/900),20,0,0,7),s.fill()),s.translate(300,975+u),s.scale(p,m),s.translate(0,-415),s.rotate(d*(e>180?-1:1)*Math.PI/180),s.translate(-300,-560),A){let I=300+(b-300)*.86,y=975-390*.86;s.fillStyle="#7a4f2c",s.fillRect(I-7,y,14,975-y),s.fillRect(I-34,965,68,10),s.fillStyle="#b57a48",s.fillRect(I-48,y,96,14)}Gs(new kn(s),Mi[yi.value].anat?Mi[yi.value]:nn(Mi[yi.value]),h)},xc=uf.map(([t,e])=>{let n=document.createElement("button"),r=document.createElement("canvas"),i=document.createElement("span");return r.width=200,r.height=340,i.textContent=t,n.type="button",n.append(r,i),n.onclick=()=>{qt.value=String(e),Mn=!1,no()},hf.append(n),{b:n,c:r,a:e}}),Qn=()=>{gc.textContent=Ai?"Pausar":"Tocar",bc.textContent=Mn?"Parar de girar":"Girar sozinho",Yt("graus").textContent=qt.value+"\xB0";let t=+qt.value;xc.forEach(e=>e.b.setAttribute("aria-pressed",String(Math.abs((t-e.a+540)%360-180)<23)))},Ei=()=>{let t=Dt.getBoundingClientRect(),e=Math.min(2,devicePixelRatio||1),n=Math.round(t.width*e),r=Math.round(t.height*e);(Dt.width!==n||Dt.height!==r)&&(Dt.width=n,Dt.height=r),to(Dt,+qt.value,eo,1.04,!0)},no=()=>{xc.forEach(t=>to(t.c,t.a,sn.value[0]==="a"?Math.round((Qs.get(sn.value.slice(2))??Ys[sn.value.slice(2)]()).dur*.45):sn.value[0]==="p"&&sn.value.startsWith("pegar")?27:"jtr".includes(sn.value[0])?40:8,1)),Qn(),Ei()};[yi,sn,$n,wi].forEach(t=>t.onchange=()=>{eo=0,no()});qt.oninput=()=>{Mn=!1,Qn(),Ei()};gc.onclick=()=>{Ai=!Ai,Qn()};bc.onclick=()=>{Mn=!Mn,Qn()};var Si=null;Dt.onpointerdown=t=>{Si=t.clientX,Dt.setPointerCapture(t.pointerId),Mn=!1};Dt.onpointermove=t=>{Si!==null&&(qt.value=String((Math.round(+qt.value+(t.clientX-Si)*.7)+360)%360),Si=t.clientX,Qn(),Ei())};Dt.onpointerup=Dt.onpointercancel=()=>{Si=null};window.desenhar=to;var mc=0,_c=t=>{t-mc>32&&(mc=t,Ai&&eo++,Mn&&(qt.value=String((+qt.value+3)%360),Qn()),(Ai||Mn)&&Ei()),requestAnimationFrame(_c)};qt.value="45";$n.value="xicara";wi.value="smile";var pf=new ResizeObserver(Ei);pf.observe(Dt);no();requestAnimationFrame(_c);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
