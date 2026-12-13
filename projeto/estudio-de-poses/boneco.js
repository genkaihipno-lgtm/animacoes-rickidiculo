(()=>{var Ot="#241726";var Un=n=>n*Math.PI/180;var H=(n,e)=>{let t=parseInt(n.slice(1),16),i=(s,r)=>Math.min(255,Math.round(s*r)).toString(16).padStart(2,"0");return`#${i(t>>16&255,e[0])}${i(t>>8&255,e[1])}${i(t&255,e[2])}`};var He=(n,e,t)=>{let i=parseInt(n.slice(1),16),s=parseInt(e.slice(1),16),r=o=>Math.round((i>>o&255)*(1-t)+(s>>o&255)*t).toString(16).padStart(2,"0");return`#${r(16)}${r(8)}${r(0)}`};var ma={jacket:"#357650",pants:"#3d4440",boots:Ot,hat:"shako",belt:"#f1efe6",buttons:"#d9dde0",rifle:!0},od={...ma,hat:"shako_tall",buttons:"#e8c45a",sash:"#c0353a",sword:!0,moustache:"#4a3020",rifle:!1,belt:null,build:"stout"};var gn=class{g;ol=12;rot=null;constructor(e){this.g=e}P(e,t){if(!this.rot)return[e,t];let i=this.rot,s=i[0],r=i[1],o=i[2],a=i.length>3?i[3]:0,l=i.length>4?i[4]:0,c=Math.cos(s),u=Math.sin(s);return[r+(e-r)*c-(t-o)*u+a,o+(e-r)*u+(t-o)*c+l]}path(e,t){let i=this.g;i.beginPath(),e.forEach((s,r)=>{let[o,a]=this.P(s[0],s[1]);r?i.lineTo(o,a):i.moveTo(o,a)}),t&&i.closePath()}poly(e,t,i){let s=this.g,r=i??this.ol;this.path(e,!0),t&&(s.fillStyle=t,s.fill()),r&&(s.lineWidth=r,s.strokeStyle=Ot,s.lineJoin="round",s.stroke())}ell(e,t,i,s,r,o,a=0,l=360,c=0){this.poly(ga(e,t,i,s,a,l,c),r,o)}line(e,t,i,s=!0){let r=this.g;r.lineCap="round",r.lineJoin="round",s&&(this.path(e,!1),r.strokeStyle=Ot,r.lineWidth=i+2*this.ol*.9,r.stroke()),this.path(e,!1),r.strokeStyle=t,r.lineWidth=i,r.stroke()}stroke(e,t,i=Ot){let s=this.g;s.lineCap="round",s.lineJoin="round",this.path(e,!1),s.strokeStyle=i,s.lineWidth=t,s.stroke()}arc(e,t,i,s,r,o,a,l=Ot){let c=[];for(let u=0;u<=24;u++)c.push([e+i*Math.cos(Un(r+(o-r)*u/24)),t+s*Math.sin(Un(r+(o-r)*u/24))]);this.stroke(c,a,l)}dot(e,t,i,s=Ot){let[r,o]=this.P(e,t);this.g.beginPath(),this.g.arc(r,o,i,0,Math.PI*2),this.g.fillStyle=s,this.g.fill()}clip(e,t){let i=this.g;i.save(),this.path(e,!0),i.clip(),t(),i.restore()}shadedFill(e,t,i,s,r,o=.45,a=1.05,l=1.25){let c=this.g,u=e.length,m=0,h=0;for(let[g,b]of e)m+=g/u,h+=b/u;let[d,f]=this.P(m+Math.cos(s)*o*r,h+Math.sin(s)*o*r),p=c.createRadialGradient(d,f,0,d,f,l*r);p.addColorStop(0,t),p.addColorStop(a/l,t),p.addColorStop(1,i),this.path(e,!0),c.fillStyle=p,c.fill()}gradFill(e,t,i,s,r=.22){let o=this.g,a=Math.cos(s),l=Math.sin(s),c=e.length,u=0,m=0,h=1/0,d=-1/0;for(let[I,A]of e){u+=I/c,m+=A/c;let N=I*a+A*l;h=Math.min(h,N),d=Math.max(d,N)}let f=u*a+m*l,[p,g]=this.P(u+a*(d-f),m+l*(d-f)),[b,x]=this.P(u+a*(h-f),m+l*(h-f)),M=o.createLinearGradient(p,g,b,x);M.addColorStop(0,t),M.addColorStop(r,t),M.addColorStop(1,i),this.path(e,!0),o.fillStyle=M,o.fill()}inkRing(e,t,i,s=.45,r=Ot){let o=e.length,a=0,l=0;for(let[d,f]of e)a+=d/o,l+=f/o;let c=[],u=[];e.forEach((d,f)=>{let p=e[(f+o-1)%o],g=e[(f+1)%o],b=g[1]-p[1],x=p[0]-g[0],M=Math.hypot(b,x)||1;b/=M,x/=M;let I=.5*t*(1+s*Math.cos(Math.atan2(d[1]-l,d[0]-a)-i));c.push([d[0]+b*I,d[1]+x*I]),u.push([d[0]-b*I,d[1]-x*I])});let m=this.g,h=d=>{d.forEach(([f,p],g)=>{let[b,x]=this.P(f,p);g?m.lineTo(b,x):m.moveTo(b,x)}),m.closePath()};m.beginPath(),h(c),h(u.reverse()),m.fillStyle=r,m.fill("evenodd")}band(e,t,i,s,r="butt"){let o=this.g;o.lineCap=r,o.lineJoin="round",this.path(e,!1),o.strokeStyle=Ot,o.lineWidth=i+2*s,o.stroke(),this.path(e,!1),o.strokeStyle=t,o.lineWidth=i,o.stroke(),o.lineCap="round"}},ga=(n,e,t,i,s=0,r=360,o=0,a=48)=>{let l=Un(o),c=[];for(let u=0;u<=a;u++){let m=Un(s+(r-s)*u/a),h=t*Math.cos(m),d=i*Math.sin(m);c.push([n+h*Math.cos(l)-d*Math.sin(l),e+h*Math.sin(l)+d*Math.cos(l)])}return c};var ad=Un(-120);var ba=n=>n*Math.PI/180;var We=(n,e)=>{let t=n.length,i=[],s=[],r=c=>{let u=n[Math.max(0,c-1)],m=n[Math.min(t-1,c+1)],h=m[0]-u[0],d=m[1]-u[1],f=Math.hypot(h,d)||1;return[-d/f,h/f]};for(let c=0;c<t;c++){let[u,m]=r(c),h=e[c]/2;i.push([n[c][0]+u*h,n[c][1]+m*h]),s.push([n[c][0]-u*h,n[c][1]-m*h])}let o=(c,u,m,h)=>{let d=[],f=Math.atan2(u[1]-c[1],u[0]-c[0]);for(let p=1;p<8;p++){let g=f+h*(Math.PI*p)/8;d.push([c[0]+Math.cos(g)*m,c[1]+Math.sin(g)*m])}return d},a=o(n[t-1],i[t-1],e[t-1]/2,-1),l=o(n[0],s[0],e[0]/2,-1);return[...i,...a,...s.reverse(),...l]},S=(n,e,t,i=8)=>{let s=[2*e[0]-(n[0]+t[0])/2,2*e[1]-(n[1]+t[1])/2],r=[];for(let o=0;o<=i;o++){let a=o/i,l=1-a;r.push([l*l*n[0]+2*l*a*s[0]+a*a*t[0],l*l*n[1]+2*l*a*s[1]+a*a*t[1]])}return r},O=(n,e,t,i,s=0,r=40,o=0,a=360)=>{let l=[],c=Math.cos(s),u=Math.sin(s);for(let m=0;m<=r;m++){let h=ba(o+(a-o)*m/r),d=Math.cos(h)*t,f=Math.sin(h)*i;l.push([n+d*c-f*u,e+d*u+f*c])}return l};var se=n=>n*Math.PI/180,Z=(n,e,t)=>Math.max(e,Math.min(t,n)),D=(n,e,t)=>n+(e-n)*t,J=(n,e,t)=>[n[0]+Math.sin(t)*e,n[1]+Math.cos(t)*e],ki="papel",nn=n=>{let e=ki;return ki=n??"papel",e};var gr=new WeakMap,Fn=(n,e,t,i)=>{let s=gr.get(n);if(s||(s={},gr.set(n,s)),!s[e]){let r=document.createElement("canvas");r.width=r.height=i,t(r.getContext("2d"),r),s[e]=n.createPattern(r,"repeat")}return s[e]},At=n=>()=>(n=(n*16807+11)%2147483647,n%1e5/1e5),bn=n=>Fn(n,"trama",e=>{for(let t=0;t<6;t++)for(let i=0;i<6;i++){let s=t%3===0||i%3===0,r=t%3===0&&i%3===0,o=r?0:s?255:0,a=r?.08:s?.06:.03;e.fillStyle=`rgba(${o},${o},${o},${a})`,e.fillRect(t,i,1,1)}},6),_a=n=>Fn(n,"feltro",e=>{let t=At(7);for(let i=0;i<260;i++){let s=t()>.5?255:0;e.fillStyle=`rgba(${s},${s},${s},${.05+t()*.07})`,e.fillRect(t()*24,t()*24,1+t()*2,1)}},24),xa=n=>Fn(n,"papelao",e=>{for(let t=0;t<12;t++)e.fillStyle=`rgba(60,35,10,${.05+.05*Math.sin(t/12*Math.PI*2)})`,e.fillRect(t,0,1,12)},12),va=n=>Fn(n,"colagem",e=>{for(let t=0;t<4;t++)for(let i=0;i<4;i++)e.fillStyle="rgba(20,20,40,0.12)",e.beginPath(),e.arc(t*5+2.5+i%2*2.5,i*5+2.5,1.1,0,7),e.fill()},20),Ma=n=>Fn(n,"giz",e=>{let t=At(3);for(let i=-16;i<32;i+=3)e.strokeStyle=`rgba(255,255,255,${.16+t()*.12})`,e.lineWidth=1+t(),e.beginPath(),e.moveTo(i,16),e.lineTo(i+16,0),e.stroke()},16),ya=n=>{let e=0,t=0;for(let[s,r]of n)e+=s/n.length,t+=r/n.length;let i=1;for(let[s,r]of n)i=Math.max(i,Math.hypot(s-e,r-t));return{cx:e,cy:t,R:i}},kn=(n,e,t,i,s)=>{let r=n.g,{cx:o,cy:a,R:l}=ya(e),c=Math.cos(i),u=Math.sin(i),[m,h]=n.P(o+c*l,a+u*l),[d,f]=n.P(o-c*l,a-u*l),p=r.createLinearGradient(m,h,d,f);p.addColorStop(0,He(t,"#fff4dc",.72)),p.addColorStop(.45,He(t,"#ffffff",.28)),p.addColorStop(1,H(t,[.62,.62,.74])),r.save(),n.path(e,!0),r.strokeStyle=p,r.lineWidth=s,r.lineJoin="round",r.stroke(),r.restore()},Bi=n=>{let e=parseInt(n.slice(1,3),16),t=parseInt(n.slice(3,5),16),i=parseInt(n.slice(5,7),16);return(e+t+i)/765>.84&&e-i>15},_r=new Set,zi=n=>{let e=H(n,[.86,.8,.79]);return _r.add(e),e},Sa=(n,e=!1)=>_r.has(n)||Bi(n)?H(n,e?[.86,.8,.8]:[.8,.68,.66]):H(n,e?[.8,.8,.9]:[.66,.68,.84]),br=n=>[1,3,5].reduce((e,t)=>e+parseInt(n.slice(t,t+2),16),0),ot=n=>H(n,br(n)>500&&parseInt(n.slice(1,3),16)-parseInt(n.slice(5,7),16)>40&&parseInt(n.slice(5,7),16)>100?[.83,.66,.63]:br(n)>600?[.73,.74,.86]:[.66,.57,.64]),Xe=n=>H(He(n,"#2a1424",.45),[.52,.46,.52]),wa=n=>{let e=0,t=0;return n.forEach((i,s)=>{let r=n[(s+1)%n.length];e+=i[0]*r[1]-r[0]*i[1],t+=Math.hypot(r[0]-i[0],r[1]-i[1])}),Math.abs(e)/(t||1)},Aa=(n,e,t,i,s)=>{let r=n.g,o=s.rim??4.5,a=Math.min(20,wa(e)*.34),l=Math.cos(i)*a,c=Math.sin(i)*a;r.save(),r.lineJoin="round",n.path(e,!0),s.shadow!==!1&&(r.save(),r.shadowColor="rgba(14,10,30,0.34)",r.shadowBlur=10,r.shadowOffsetX=2,r.shadowOffsetY=6,r.fillStyle=t,r.fill(),r.restore()),o>0&&(r.strokeStyle=Xe(t),r.lineWidth=Math.min(5.2,1.8+o*.75),r.stroke()),r.fillStyle=ot(t),r.fill(),r.clip(),n.path(e.map(([u,m])=>[u+l,m+c]),!0),r.fillStyle=t,r.fill(),s.tex!==!1&&(n.path(e,!0),r.fillStyle=bn(r),r.fill()),r.restore()},E=(n,e,t,i,s={})=>{let r=n.g,o=ki;if(o==="anime")return Aa(n,e,t,i,s);let a=o==="papelao"?He(t,"#b98e5a",.3):t;if(s.shadow!==!1&&(r.save(),r.shadowColor=o==="feltro"?"rgba(14,10,30,0.25)":"rgba(14,10,30,0.34)",r.shadowBlur=o==="feltro"?14:10,r.shadowOffsetX=2,r.shadowOffsetY=6,n.path(e,!0),r.fillStyle=a,r.fill(),r.restore()),o==="giz"?(n.path(e,!0),r.fillStyle=a,r.fill()):n.gradFill(e,a,Sa(a,o==="cartolina"),i,o==="cartolina"?.6:s.flat??.35),s.tex!==!1){let c=o==="feltro"?_a(r):o==="papelao"?xa(r):o==="colagem"?va(r):o==="giz"?Ma(r):o==="cartolina"?null:bn(r);c&&n.clip(e,()=>{r.fillStyle=c,r.fillRect(-1e3,-1e3,3e3,3e3)})}let l=s.rim??4.5;l<=0||(o==="feltro"?(r.save(),r.setLineDash([5,5]),n.path(e,!0),r.strokeStyle=H(a,[.6,.6,.7]),r.lineWidth=Math.max(1.5,l*.45),r.stroke(),r.restore()):o==="cartolina"?(r.save(),n.path(e,!0),r.strokeStyle=He(a,"#ffffff",.55),r.lineWidth=l*.7,r.lineJoin="round",r.stroke(),r.restore()):o==="giz"?(r.save(),n.path(e,!0),r.strokeStyle=H(a,[.55,.55,.62]),r.lineWidth=l*.8,r.setLineDash([9,3,2,3]),r.stroke(),r.restore()):kn(n,e,a,i,l))},v=(n,e,t,i)=>n.stroke(e,t,i),ti=(n,e,t,i,s=.45)=>{let r=e.length;if(!(r<2))for(let o=0;o<r-1;o++){let a=(o+.5)/(r-1),l=s+(1-s)*Math.sin(a*Math.PI);n.stroke([e[o],e[o+1]],t*l,i)}};var dt={browIn:[0,0],browOut:[0,0],browCurve:.2,browX:0,lidUp:[1,1],lidLow:[0,0],lidTilt:0,pupil:1,look:[0,0],eye:["normal","normal"],mouthW:1,mouthOpen:0,mouthCorner:[0,0],mouthShape:"line",mouthX:0,teeth:0,tongue:0,upperLip:0,cheek:0,blush:0,noseWrinkle:0,headTilt:0,headPitch:0,fx:{},shake:0},Bn=(n,e)=>n===void 0?e:typeof n=="number"?[n,n]:n,re=n=>({...dt,...n,browIn:Bn(n.browIn,dt.browIn),browOut:Bn(n.browOut,dt.browOut),lidUp:Bn(n.lidUp,dt.lidUp),lidLow:Bn(n.lidLow,dt.lidLow),mouthCorner:Bn(n.mouthCorner,dt.mouthCorner),eye:n.eye===void 0?dt.eye:typeof n.eye=="string"?[n.eye,n.eye]:n.eye,look:n.look??dt.look,fx:n.fx??{}}),Hi={neutro:re({}),alegria:re({browIn:.2,browOut:.2,browCurve:.5,lidUp:.8,lidLow:.6,pupil:1.1,mouthW:1.3,mouthOpen:.3,mouthCorner:.9,mouthShape:"D",teeth:1,cheek:.7,blush:.3}),tristeza:re({browIn:.7,browOut:-.3,lidUp:.7,lidLow:.1,lidTilt:.6,pupil:1.1,look:[0,.4],mouthW:.8,mouthCorner:-.7,mouthShape:"frown",headPitch:-8}),surpresa:re({browIn:.9,browOut:.9,browCurve:.8,lidUp:1.3,pupil:.8,mouthW:.6,mouthOpen:.9,mouthShape:"O",headPitch:5}),medo:re({browIn:.8,browOut:.3,browX:-.3,lidUp:1.35,lidLow:.2,lidTilt:.3,pupil:.5,mouthW:1.4,mouthOpen:.6,mouthCorner:-.4,mouthShape:"rect",teeth:1,fx:{sweat:1}}),raiva:re({browIn:-1,browOut:.3,browCurve:-.4,browX:-.4,lidUp:.75,lidLow:.4,lidTilt:-.8,pupil:.8,mouthW:.9,mouthCorner:-.4,mouthShape:"rect",teeth:1,mouthOpen:.1,headPitch:-6,fx:{vein:1}}),nojo:re({browIn:-.5,browOut:-.2,lidUp:.6,lidLow:.6,mouthW:.8,mouthOpen:.1,mouthCorner:[.2,-.5],mouthShape:"wavy",upperLip:.7,noseWrinkle:1,headPitch:-4,fx:{pale:.4}}),desprezo:re({browIn:[0,-.2],browOut:[0,-.2],lidUp:.7,look:[.6,-.2],mouthCorner:[-.1,.5],mouthShape:"smirk",mouthX:.2,headPitch:8}),feliz:re({browIn:.2,browOut:.2,browCurve:.5,lidUp:.8,lidLow:.6,mouthShape:"smile",mouthCorner:.9,mouthOpen:.2,teeth:1,cheek:.7,blush:.3}),rindo:re({browIn:.5,browOut:.3,browCurve:.6,eye:"feliz",lidUp:0,lidLow:1,mouthShape:"D",mouthOpen:1.2,mouthW:1.4,mouthCorner:1,teeth:1,tongue:.5,cheek:1,blush:.4,headPitch:12,fx:{tears:.6}}),timido:re({browIn:.4,browOut:0,lidUp:.7,look:[.6,.6],mouthShape:"smile",mouthCorner:.5,mouthW:.8,blush:.7,headTilt:8,fx:{blushLines:1}}),sorrisoTriste:re({browIn:.7,browOut:-.2,lidUp:.7,lidTilt:.4,mouthShape:"smile",mouthCorner:[.4,.2],mouthW:.85,headTilt:6}),sorrisoForcado:re({lidUp:1,lidLow:0,mouthShape:"rect",mouthW:1.4,mouthCorner:.6,mouthOpen:.25,teeth:1,shake:1,fx:{sweat:1}}),sorrisoNervoso:re({browIn:.6,browOut:-.1,lidUp:1.1,pupil:.8,look:[.5,0],mouthShape:"wavy",mouthW:1.3,mouthCorner:.4,fx:{sweat:2}}),convencido:re({browIn:[-.1,.1],browOut:[.2,.4],lidUp:.55,lidLow:.3,look:[.5,0],mouthShape:"smirk",mouthCorner:[.1,.7],headPitch:8}),sarcastico:re({browIn:[.7,-.2],browOut:[.7,-.2],lidUp:.6,look:[.4,-.8],mouthShape:"smirk",mouthCorner:[.4,-.1],headTilt:-5}),desconfiado:re({browIn:[-.5,-.3],browOut:[-.1,.1],lidUp:.5,lidLow:.4,look:[.8,0],mouthShape:"line",mouthW:.7,mouthCorner:-.2,mouthX:-.3}),cetico:re({browIn:[0,.9],browOut:[0,.9],lidUp:[.7,1],mouthShape:"line",mouthX:.4,mouthCorner:[-.2,.1],headTilt:5}),culpado:re({browIn:.6,browOut:-.3,lidUp:.7,look:[-.7,.6],mouthShape:"wavy",mouthW:.6,mouthCorner:-.2,headPitch:-10,fx:{sweat:1}}),envergonhado:re({browIn:.6,lidUp:.6,look:[.3,.8],mouthShape:"wavy",mouthW:.6,blush:1,fx:{blushLines:1,sweat:1}}),vergonhaProfunda:re({browIn:.8,browOut:-.4,eye:"aperto",mouthShape:"frown",mouthCorner:-.6,headPitch:-15,blush:.6,fx:{gloom:1}}),determinado:re({browIn:-.6,browOut:.2,browX:-.2,lidUp:.85,lidLow:.3,lidTilt:-.4,mouthShape:"line",mouthW:.9,mouthCorner:-.1,fx:{sparkle:1}}),orgulhoso:re({browIn:.1,browOut:.3,lidUp:.7,mouthShape:"smile",mouthCorner:.6,headPitch:12}),entediado:re({browIn:0,browOut:-.2,browCurve:0,lidUp:.45,look:[.3,.2],mouthShape:"line",mouthW:.8,mouthX:.3}),sono:re({browIn:.3,browOut:-.3,lidUp:.3,lidTilt:.5,mouthShape:"line",mouthW:.7,mouthOpen:.05,headTilt:10,fx:{zzz:1}}),confuso:re({browIn:[.8,-.4],browOut:[.8,-.4],look:[.6,-.7],mouthShape:"wavy",mouthW:.7,mouthX:.3,headTilt:15,fx:{question:1}}),pensando:re({browIn:[.3,.6],browOut:[.1,.5],look:[.6,-.7],mouthShape:"line",mouthW:.6,mouthX:.4,mouthCorner:[0,.2],fx:{dots:1}}),ideia:re({browIn:.9,browOut:.9,browCurve:.8,lidUp:1.3,pupil:1.2,mouthShape:"D",mouthOpen:.6,mouthCorner:.6,teeth:1,fx:{bulb:1,sparkle:1}}),planoMaligno:re({browIn:-1,browOut:.5,browCurve:-.5,lidUp:.55,lidLow:.4,lidTilt:-.6,mouthShape:"D",mouthW:1.6,mouthCorner:1,mouthOpen:.4,teeth:1,headPitch:-8,fx:{shadow:1}}),paquerador:re({browIn:[0,.5],browOut:[0,.5],eye:["normal","feliz"],lidUp:[.6,0],lidLow:[.2,.6],mouthShape:"smirk",mouthCorner:[.3,.6],blush:.4,headTilt:10,fx:{sparkle:1}}),alivio:re({browIn:.5,browOut:-.1,lidUp:.3,mouthShape:"smile",mouthCorner:.4,mouthW:.8,headPitch:4}),admiracao:re({browIn:.7,browOut:.7,browCurve:.8,eye:"estrela",lidUp:1.2,pupil:1.4,look:[0,-.5],mouthShape:"O",mouthOpen:.6,mouthW:.6,headPitch:8,fx:{sparkle:1,stars:.6}}),panico:re({browIn:1,browOut:.2,browX:-.3,lidUp:1.4,pupil:.35,mouthShape:"triangle",mouthOpen:1.2,mouthW:1.5,mouthCorner:-.3,tongue:.5,shake:2,fx:{sweat:3,gloom:.6,pale:.5}}),chorando:re({browIn:1,browOut:-.5,eye:"aperto",lidUp:.3,mouthShape:"wavy",mouthOpen:.8,mouthW:1.3,mouthCorner:-.8,tongue:.4,shake:.6,fx:{stream:1}}),quaseChorando:re({browIn:.8,browOut:-.3,lidUp:.9,lidTilt:.5,pupil:1.3,mouthShape:"wavy",mouthW:.8,mouthCorner:-.5,shake:.4,fx:{tears:.5,sparkle:.5}}),paisagem:re({browCurve:0,lidUp:.8,mouthShape:"line",mouthW:.7}),deadpan:re({browCurve:-.1,eye:"linha",lidUp:.6,mouthShape:"line",mouthW:.6}),irritado:re({browIn:-.6,browOut:.1,browX:-.2,lidUp:.7,lidTilt:-.4,mouthShape:"line",mouthW:.8,mouthCorner:-.3,fx:{vein:.7}}),furioso:re({browIn:-1,browOut:.4,browCurve:-.5,browX:-.5,lidUp:.7,lidLow:.5,lidTilt:-.9,pupil:.5,mouthShape:"rect",mouthW:1.4,mouthOpen:.3,mouthCorner:-.5,teeth:1,shake:1,fx:{vein:1,steam:1,red:.5}}),preocupado:re({browIn:.7,browOut:-.1,browX:-.2,lidUp:1,look:[-.3,.2],mouthShape:"wavy",mouthW:.7,mouthCorner:-.3,fx:{sweat:1}}),esperancoso:re({browIn:.6,browOut:.3,lidUp:1.1,pupil:1.3,look:[0,-.4],mouthShape:"smile",mouthCorner:.3,mouthW:.8,headPitch:5,fx:{sparkle:1}}),surpresaFeliz:re({browIn:.9,browOut:.9,browCurve:.8,lidUp:1.3,pupil:1.2,mouthShape:"D",mouthOpen:1,mouthCorner:.8,teeth:1,tongue:.4,fx:{stars:.6}}),surpresaAssustada:re({browIn:.9,browOut:.4,lidUp:1.4,pupil:.4,mouthShape:"O",mouthOpen:.8,mouthCorner:-.4,headPitch:-4,fx:{sweat:1,exclaim:1}}),empolgado:re({browIn:.6,browOut:.6,browCurve:.7,lidUp:1.2,pupil:1.3,mouthShape:"D",mouthOpen:1,mouthW:1.4,mouthCorner:1,teeth:1,tongue:.5,cheek:.6,fx:{sparkle:1}}),sorrateiro:re({browIn:-.4,browOut:.3,lidUp:.5,look:[.8,0],mouthShape:"smirk",mouthCorner:[.1,.5]}),tonto:re({browIn:[.5,-.3],browOut:[.5,-.3],eye:"espiral",mouthShape:"lingua",mouthOpen:.3,mouthX:.2,tongue:1,headTilt:-12,fx:{stars:1}}),apaixonado:re({browIn:.5,browOut:.2,eye:"coracao",mouthShape:"cat",mouthCorner:.6,blush:1,headTilt:8,fx:{hearts:1}}),menteExplodida:re({browIn:1,browOut:1,browCurve:1,lidUp:1.4,pupil:.3,mouthShape:"O",mouthOpen:1.4,mouthW:.9,fx:{impact:1,stars:.5}}),choque:re({browIn:1,browOut:1,browCurve:.9,eye:"branco",lidUp:1.35,mouthShape:"O",mouthOpen:1.3,mouthW:.8,fx:{gloom:1,pale:.6}}),bocejo:re({browIn:.3,browOut:-.2,eye:"aperto",lidUp:0,mouthShape:"O",mouthOpen:1.5,mouthW:.9,tongue:.6,headPitch:10,fx:{tears:.5}}),piscadela:re({browIn:[.3,-.3],browOut:[.3,-.3],eye:["normal","feliz"],lidLow:[0,.6],mouthShape:"smile",mouthCorner:[.4,.8],teeth:0,fx:{sparkle:1}}),emburrado:re({browIn:-.6,browOut:0,lidUp:.8,look:[.8,.2],mouthShape:"bico",mouthW:.7,cheek:.8,headTilt:-6}),esforco:re({browIn:-.8,browOut:.3,eye:"aperto",mouthShape:"rect",mouthW:1.2,mouthOpen:.25,mouthCorner:-.2,teeth:1,shake:1,fx:{sweat:2,red:.3}}),sorrisao:re({browIn:.3,browOut:.3,browCurve:.5,lidUp:.9,lidLow:.4,mouthShape:"D",mouthOpen:.6,mouthW:1.3,mouthCorner:.9,teeth:1,tongue:.4,cheek:.6}),assobiando:re({browIn:.4,browOut:.4,lidUp:.8,look:[.6,-.6],mouthShape:"bico",mouthW:.5,mouthX:.3,fx:{music:1}}),falando:re({browIn:.15,browOut:.1,mouthShape:"D",mouthOpen:.45,mouthCorner:.2,teeth:1,tongue:.3}),gritando:re({browIn:-.7,browOut:.4,lidUp:1.1,lidTilt:-.4,mouthShape:"D",mouthOpen:1.4,mouthW:1.4,mouthCorner:-.2,teeth:1,tongue:.6,headPitch:6,shake:1,fx:{exclaim:1}}),curioso:re({browIn:[.2,.6],browOut:[.1,.5],lidUp:1.1,pupil:1.2,look:[.5,0],mouthShape:"O",mouthOpen:.25,mouthW:.5,headTilt:10}),serio:re({browIn:-.25,browOut:0,browCurve:0,lidUp:.9,mouthShape:"line",mouthW:.85,mouthCorner:-.15}),melancia:re({browIn:.4,browOut:.3,eye:"feliz",lidUp:0,mouthShape:"D",mouthOpen:.8,mouthW:1.6,mouthCorner:1,teeth:1,cheek:.9,blush:.5})},vd=Object.keys(Hi),Ta={neutral:"neutro",smile:"feliz",grin:"sorrisao",laugh:"rindo",surprise:"surpresa",shock:"choque",angry:"raiva",sad:"tristeza",worried:"preocupado",nervous:"sorrisoNervoso",smug:"convencido",effort:"esforco"},_n=(n,e,t)=>[D(n[0],e[0],t),D(n[1],e[1],t)],Wi=(n,e,t)=>{t=Z(t,0,1.6);let i={};for(let o of new Set([...Object.keys(n.fx),...Object.keys(e.fx)])){let a=D(n.fx[o]??0,e.fx[o]??0,Z(t,0,1));a>.01&&(i[o]=a)}let s=t>=.5,r=n.mouthShape===e.mouthShape?D(n.mouthOpen,e.mouthOpen,t):t<.5?D(n.mouthOpen,0,t*2):D(0,e.mouthOpen,(t-.5)*2);return{browIn:_n(n.browIn,e.browIn,t),browOut:_n(n.browOut,e.browOut,t),browCurve:D(n.browCurve,e.browCurve,t),browX:D(n.browX,e.browX,t),lidUp:_n(n.lidUp,e.lidUp,t),lidLow:_n(n.lidLow,e.lidLow,t),lidTilt:D(n.lidTilt,e.lidTilt,t),pupil:D(n.pupil,e.pupil,t),look:_n(n.look,e.look,t),eye:[t>=.5?e.eye[0]:n.eye[0],t>=.5?e.eye[1]:n.eye[1]],mouthW:D(n.mouthW,e.mouthW,t),mouthOpen:Math.max(0,r),mouthCorner:_n(n.mouthCorner,e.mouthCorner,t),mouthShape:s?e.mouthShape:n.mouthShape,mouthX:D(n.mouthX,e.mouthX,t),teeth:D(n.teeth,e.teeth,t),tongue:D(n.tongue,e.tongue,t),upperLip:D(n.upperLip,e.upperLip,t),cheek:D(n.cheek,e.cheek,t),blush:D(n.blush,e.blush,t),noseWrinkle:D(n.noseWrinkle,e.noseWrinkle,t),headTilt:D(n.headTilt,e.headTilt,t),headPitch:D(n.headPitch,e.headPitch,t),fx:i,shake:D(n.shake,e.shake,t)}},Ea=(n,e=1,t=0,i=.07)=>{let s=typeof n=="string"?Hi[n]??dt:n,r=Wi(dt,s,e);r.eye=s.eye,r.mouthShape=e>.25?s.mouthShape:"line";let o=t*.5+i,a=(l,c)=>[c[0]+(l[0]-c[0])*(1-o),c[1]+(l[1]-c[1])*(1+o)];return r.browIn=a(r.browIn,dt.browIn),r.browOut=a(r.browOut,dt.browOut),r.mouthCorner=a(r.mouthCorner,dt.mouthCorner),r},sn=(n,e=1)=>{if(typeof n=="string"){let t=n in Hi?n:Ta[n]??"neutro";return Ea(t,e)}return{...dt,...n}};var Oe="#1b1420",ni="#3a1620",ii="#e9808a",xr=(n,e,t)=>{let i=[];for(let s=0;s<=40;s++){let r=s/40*Math.PI*2;i.push([n+t*.95*Math.pow(Math.sin(r),3),e-t*(.8*Math.cos(r)-.3*Math.cos(2*r)-.12*Math.cos(3*r)-.05*Math.cos(4*r))-t*.1])}return i},Gi=(n,e,t,i=5,s=.45,r=-90)=>{let o=[];for(let a=0;a<i*2;a++){let l=se(r+a*180/i),c=a%2?t*s:t;o.push([n+Math.cos(l)*c,e+Math.sin(l)*c])}return o},Vi=(n,e,t)=>[[n,e-16*t],...S([n+9*t,e+2*t],[n,e+12*t],[n-9*t,e+2*t],8)],Re=(n,e,t)=>{e<=.01||(n.g.save(),n.g.globalAlpha*=Z(e,0,1),t(),n.g.restore())},si=(n,e,t,i,s,r,o=0)=>{let a=n.g,[l,c]=n.P(t,i);a.save(),a.translate(l,c),a.rotate(o),a.font=`900 ${s}px Arial`,a.textAlign="center",a.textBaseline="middle",a.lineWidth=s*.18,a.strokeStyle="#fdf8ee",a.strokeText(e,0,0),a.fillStyle=r,a.fillText(e,0,0),a.restore()},vr=(n,e,t,i,s,r,o,a,l,c=0,u=0)=>{let m=Math.abs(a),h=t.shake?t.shake*1.6*Math.sin(c*71):0,d=t.shake?t.shake*1.2*Math.cos(c*53):0,f=Z(t.headPitch,-20,20),p=s+d-f*.55,g=o+h,b=t.look,x=O(i,s,r,r,0,48);t.fx.red&&Re(n,t.fx.red*.4,()=>n.clip(x,()=>n.poly(O(i,s+20,r*1.1,r*.9),"#ff3b3b",0))),t.fx.pale&&Re(n,t.fx.pale*.35,()=>n.clip(x,()=>n.poly(O(i,s-r*.7,r*1.2,r*.8),"#7fb8c9",0))),t.fx.shadow&&Re(n,t.fx.shadow*.55,()=>n.clip(x,()=>{let U=n.g,[,k]=n.P(i,s-r),[,P]=n.P(i,s-6),G=U.createLinearGradient(0,k,0,P);G.addColorStop(0,"#1a0f2e"),G.addColorStop(1,"rgba(26,15,46,0)"),n.path(x,!0),U.fillStyle=G,U.fill()})),t.fx.gloom&&Re(n,t.fx.gloom,()=>n.clip(x,()=>{for(let U=0;U<7;U++){let k=i-r*.6+U*r*.2;v(n,[[k,s-r],[k,s-r*.35-U%2*10]],4,"rgba(60,50,120,0.55)")}}));let M=e.blushCol??"#ff6f7d";for(let U of[-1,1]){if(a*U<-.6)continue;let k=g+U*36*(1-.4*m);t.blush>.01&&Re(n,t.blush*.5,()=>n.poly(O(k,p+22,14,8.5),M,0)),t.fx.blushLines&&Re(n,t.fx.blushLines,()=>{for(let P=-1;P<=1;P++)v(n,[[k+P*8-4,p+27],[k+P*8+3,p+17]],2.6,H(M,[.75,.5,.5]))}),t.cheek>.05&&Re(n,t.cheek*.8,()=>v(n,S([k-12,p+20],[k-U*2,p+14-t.cheek*3],[k+10,p+19],6),2.6,H(e.skin,[.72,.6,.58])))}t.noseWrinkle>.05&&Re(n,t.noseWrinkle,()=>{for(let U of[-1,1])v(n,S([g+U*4,p-2],[g+U*9,p+2],[g+U*6,p+7],4),2.4,H(e.skin,[.62,.48,.44]))});for(let U of[-1,1]){let k=U<0?0:1,P=a*U<-.3;if(P&&m>.7)continue;let G=P?1-.45*m:1,Y=g+U*27*(1-.35*m),T=p-4,F=e.cilios?15.5:14,L=e.cilios?u:0,X=L>.75?0:Z(t.lidUp[k]*(1-(e.cilios?0:u)),0,1.5),oe=Z(t.lidLow[k],0,1),De=Math.max(1,X),ae=F*G*(1+(De-1)*.4),ce=F*De*(1-.85*L),ue=t.eye[k];ue==="normal"&&X<.12&&(ue=oe>.4?"feliz":"fechado");let Ce=4.5,yt=()=>{if(e.cilios)for(let[ge,pe]of[[-30,8],[-56,7]]){let we=Math.cos(se(ge)),Me=Math.sin(se(ge));v(n,[[Y+U*(ae-1)*we,T+(F-1)*Me],[Y+U*(ae+pe*G)*we,T+(F+pe)*Me-2]],3.4,Oe)}};if((ue==="feliz"||ue==="fechado"||ue==="linha")&&e.cilios&&v(n,[[Y+U*ae*.9,T+1],[Y+U*(ae+6),T-4]],3.4,Oe),ue==="feliz"){v(n,S([Y-ae,T+4],[Y,T-9],[Y+ae,T+4],6),Ce,Oe);continue}if(ue==="fechado"){v(n,S([Y-ae,T-1],[Y,T+6],[Y+ae,T-1],6),Ce,Oe);continue}if(ue==="linha"){v(n,[[Y-ae,T],[Y+ae,T]],Ce,Oe);continue}if(ue==="aperto"){v(n,[[Y-U*ae,T-8],[Y+U*ae*.6,T],[Y-U*ae,T+8]],Ce,Oe);continue}if(ue==="xis"){v(n,[[Y-10*G,T-10],[Y+10*G,T+10]],Ce,Oe),v(n,[[Y+10*G,T-10],[Y-10*G,T+10]],Ce,Oe);continue}if(ue==="espiral"){let ge=[];for(let pe=0;pe<=40;pe++){let we=pe*.45+c*8*U,Me=1.5+pe*.33;ge.push([Y+Math.cos(we)*Me*G,T+Math.sin(we)*Me])}n.poly(O(Y,T,ae,F),"#ffffff",0),v(n,ge,2.8,Oe),v(n,O(Y,T,ae,F,0,28),3.2,Oe);continue}if(ue==="coracao"){let ge=1+.1*Math.sin(c*12);E(n,xr(Y,T,15*ge*G),"#e63950",l,{shadow:!1,rim:2.5});continue}if(ue==="estrela"){n.poly(O(Y,T,ae,ce),"#ffffff",0),n.poly(Gi(Y,T,11*G,5,.45),"#ffcf3a",0),v(n,O(Y,T,ae,ce,0,28),3.2,Oe);continue}let ve=O(Y,T,ae,ce);n.poly(ve,"#ffffff",0);let he=5.5*Z(t.pupil,.3,1.6),lt=Y+Z(b[0]*6+a*5,-ae+he+2,ae-he-2),$e=T+Z(b[1]*6,-ce+he+1,ce-he-1);n.clip(ve,()=>{ue!=="branco"&&(e.iris&&(e.irisGlow?(n.g.save(),n.g.shadowColor=e.iris,n.g.shadowBlur=14,n.dot(lt,$e,he*2,e.iris),n.g.restore()):n.dot(lt,$e,he*2,e.iris)),n.dot(lt,$e,he,Oe),(t.pupil>1.15||t.fx.sparkle)&&(n.dot(lt-he*.35,$e-he*.4,Math.max(1.6,he*.38),"#ffffff"),n.dot(lt+he*.4,$e+he*.35,Math.max(1,he*.18),"#ffffff")));let ge=X>=1?0:1-X,pe=T-ce+2*ce*ge,we=-U,Me=t.lidTilt*7;if(ge>.01||Math.abs(Me)>.5){let Ie=pe-Me,Pe=pe+Me,Qe=Y+we*(ae+2),Ve=Y-we*(ae+2);n.poly([[Qe,T-ce-3],[Ve,T-ce-3],[Ve,Pe],[Qe,Ie]],e.skin,0),v(n,[[Qe,Ie],[Ve,Pe]],3.5,Oe)}if(oe>.02){let Ie=T+ce-2*ce*oe*.55,Pe=S([Y-ae-3,Ie+5],[Y,Ie-3-3*oe],[Y+ae+3,Ie+5],8);n.poly([...Pe,[Y+ae+3,T+ce+3],[Y-ae-3,T+ce+3]],e.skin,0),v(n,Pe,2.8,Oe)}}),n.g.save(),n.path(ve,!0),n.g.strokeStyle=Oe,n.g.lineWidth=3.2,n.g.stroke(),n.g.restore(),e.cilios&&(v(n,O(Y,T,ae,ce,0,16,195,345),5,Oe),yt())}let I=e.sobrancelha??"grossa",A=e.browCol??(I==="grisalha"?"#c9cfd6":H(e.hair,[.8,.8,.8])),N=I==="fina"?5:I==="grisalha"?10:9,B=[];for(let U of[-1,1]){let k=U<0?0:1;if(a*U<-.3&&m>.7)continue;let P=a*U<-.3?1-.45*m:1,G=g+U*27*(1-.35*m),Y=p-(e.cilios?29:30)-Math.max(0,Math.max(t.lidUp[k],1)-1)*8,T=[G-U*(4+t.browX*9)*P,Y-t.browIn[k]*10],F=[G+U*16*P,Y-t.browOut[k]*8],L=[(T[0]+F[0])/2,(T[1]+F[1])/2-t.browCurve*5-(e.cilios?4:0)];ti(n,S(T,L,F,6),N,A,.7),B.push(T)}I==="unida"&&B.length===2&&v(n,S(B[0],[(B[0][0]+B[1][0])/2,(B[0][1]+B[1][1])/2+3],B[1],4),N*.6,A),Pa(n,e,t,g+a*6+t.mouthX*10,p+40+f*.15,22*(1-.35*m)),Ca(n,t,i+h,s+d,r,g,p,a,l,c)},Pa=(n,e,t,i,s,r)=>{let o=r*Z(t.mouthW,.3,1.8),a=Z(t.mouthOpen,0,1.6),l=t.mouthCorner[0]+t.upperLip*.4,c=t.mouthCorner[1],u=[i-o,s-l*8],m=[i+o,s-c*8],h=(l+c)/2,d=p=>v(n,p,4.5,Oe),f=(p,g)=>{let b=[...p,...g];n.poly(b,ni,0),n.clip(b,()=>{t.teeth>.3&&n.poly([[i-o*1.3,s-30],[i+o*1.3,s-30],[i+o*1.3,Math.min(...p.map(M=>M[1]))+7],[i-o*1.3,Math.min(...p.map(M=>M[1]))+7]],"#ffffff",0);let x=Math.max(...g.map(M=>M[1]));t.tongue>.05&&n.poly(O(i+2,x-2,o*.55,6+8*t.tongue),ii,0)}),n.g.save(),n.path(b,!0),n.g.strokeStyle=Oe,n.g.lineWidth=3.2,n.g.lineJoin="round",n.g.stroke(),n.g.restore()};if(e.cilios&&e.lip&&a<=.15&&(t.mouthShape==="line"||t.mouthShape==="smile")){let p=o*.62,g=t.mouthShape==="smile"?5:1,b=s+h*1.5;n.poly([...S([i-p,b-1],[i-p*.35,b-5+g*.3],[i,b-2+g*.4],5),...S([i,b-2+g*.4],[i+p*.35,b-5+g*.3],[i+p,b-1],5),...S([i+p,b-1],[i,b+10+g],[i-p,b-1],8)],e.lip,0)}switch(t.mouthShape){case"line":a>.12?f(S(u,[i,s-1-h*3],m,8),S(m,[i,s+6+16*a],u,8)):d(S(u,[i,s+h*2],m,6));break;case"smile":a>.15?f(S(u,[i,s+1],m,8),S(m,[i,s+8+6*Math.max(0,h)+18*a],u,10)):d(S(u,[i,s+5+5*Math.max(0,h)],m,8));break;case"D":f(S(u,[i,s-2],m,8),S(m,[i,s+8+20*a+4*Math.max(0,h)],u,10));break;case"frown":a>.15?f(S(u,[i,s-6-4*a],m,8),S(m,[i,s+4+8*a],u,8)):d(S([u[0]*.95+i*.05,u[1]+4],[i,s-4-3*Math.abs(h)],[m[0]*.95+i*.05,m[1]+4],8));break;case"O":{let p=O(i,s+3+4*a,Math.max(5,o*.42),5+13*a,0,36);n.poly(p,ni,0),t.tongue>.05&&n.clip(p,()=>n.poly(O(i+1,s+3+17*a,o*.4,4+6*t.tongue),ii,0)),v(n,p,3,Oe);break}case"rect":{let p=6+18*a,g=s-p/2-h*3,b=[[u[0],g-(l-h)*4],[m[0],g-(c-h)*4],[m[0]-3,g+p],[u[0]+3,g+p]];if(a>.45)n.poly(b,ni,0),n.clip(b,()=>{n.poly([[i-o*1.2,g-20],[i+o*1.2,g-20],[i+o*1.2,g+7],[i-o*1.2,g+7]],"#ffffff",0),n.poly([[i-o*1.2,g+p-6],[i+o*1.2,g+p-6],[i+o*1.2,g+p+9],[i-o*1.2,g+p+9]],"#ffffff",0)});else{n.poly(b,"#ffffff",0),v(n,[[u[0]+2,g+p/2],[m[0]-2,g+p/2]],2.2,"#8a8a96");for(let x=1;x<4;x++){let M=D(u[0],m[0],x/4);v(n,[[M,g+1],[M,g+p-1]],1.6,"#a9a9b4")}}n.g.save(),n.path(b,!0),n.g.strokeStyle=Oe,n.g.lineWidth=3.4,n.g.lineJoin="round",n.g.stroke(),n.g.restore();break}case"wavy":{if(a>.25){let g=[],b=[];for(let x=0;x<=8;x++)g.push([D(u[0],m[0],x/8),D(u[1],m[1],x/8)-4+(x%2?-3:3)]);for(let x=8;x>=0;x--)b.push([D(u[0],m[0],x/8)*.92+i*.08,s+6+18*a+(x%2?-3:3)-Math.sin(x/8*Math.PI)*3]);f(g,b)}else{let p=[];for(let g=0;g<=8;g++)p.push([D(u[0],m[0],g/8),D(u[1],m[1],g/8)+(g%2?-3:3)]);v(n,p,4,Oe)}t.upperLip>.2&&v(n,[[i-o*.5,s-4],[i-o*.3,s-4-8*t.upperLip]],3,Oe);break}case"smirk":{let p=c>=l?1:-1,g=p>0?m:u;d(S(u,[i+p*o*.25,s+3],m,8)),v(n,[g,[g[0]+p*5,g[1]-5]],3.4,Oe);break}case"triangle":{let p=14+14*a;f([[i,s-8],[i+o*.9,s+p]],[[i-o*.9,s+p]]);break}case"cat":{let p=o*.5;d([...S([i-o,s-4-h*2],[i-p,s+6],[i,s-1],6),...S([i,s-1],[i+p,s+6],[i+o,s-4-h*2],6).slice(1)]);break}case"bico":{let p=e.lip??H(e.skin,[.82,.62,.6]);n.poly(O(i,s+2,9*Z(t.mouthW,.5,1.5),8,0,24),p,0),v(n,O(i,s+2,9*Z(t.mouthW,.5,1.5),8,0,24),3,Oe),n.dot(i,s+2,2.6,ni);break}case"lingua":{d(S(u,[i,s+3],m,6));let p=i+o*.45;E(n,[[p-9,s+1],[p+9,s+1],...S([p+9,s+10],[p+2,s+22+6*t.tongue],[p-9,s+10],6)],ii,-2.2,{shadow:!1,rim:2.2}),v(n,[[p,s+4],[p,s+13]],1.8,H(ii,[.7,.55,.6]));break}case"dentes":{let p=[[i-o*.75,s-5],[i+o*.75,s-5],[i+o*.7,s+4],[i-o*.7,s+4]];n.poly(p,"#ffffff",0),v(n,p.concat([p[0]]),3,Oe),v(n,S([i-o*.85,s+6],[i,s+10],[i+o*.85,s+6],6),3.6,Oe);break}}},Ca=(n,e,t,i,s,r,o,a,l,c)=>{let u=e.fx,m=a>0?-1:1;if(u.sweat){let h=Math.round(Z(u.sweat,1,3)),d=[[t+m*(s-8),i-28],[t-m*(s-6),i-18],[t+m*(s-2),i+6]];for(let f=0;f<h;f++)Re(n,Math.min(1,u.sweat),()=>E(n,Vi(d[f][0],d[f][1]+(c*30+f*13)%20*.3*(h>1?1:0),1-f*.12),"#bfe6ff",l,{shadow:!1,rim:2.5}))}u.gota&&Re(n,u.gota,()=>E(n,Vi(t+m*(s+4),i-s*.55,1.9),"#bfe6ff",l,{shadow:!1,rim:3})),u.tears&&Re(n,u.tears,()=>{for(let h of[-1,1])a*h<-.5||E(n,Vi(r+h*40,o+16,.55),"#bfe6ff",l,{shadow:!1,rim:2})}),u.stream&&Re(n,u.stream*.85,()=>{for(let h of[-1,1]){if(a*h<-.5)continue;let d=r+h*27,f=7+2*Math.sin(c*20+h);n.poly([[d-f,o+6],[d+f,o+6],[d+f+4*h,i+s+30],[d-f+4*h,i+s+30]],"#8fd3ff",0),v(n,[[d-f*.3,o+10],[d-f*.3+2*h,i+s+26]],2.5,"#e6f7ff")}}),u.vein&&Re(n,u.vein,()=>{let h=t-m*s*.5,d=i-s*.62,f=1+.15*Math.sin(c*14);for(let p=0;p<4;p++){let g=se(45+p*90),b=h+Math.cos(g)*15*f,x=d+Math.sin(g)*15*f,M=10*f,I=[];for(let A=0;A<=10;A++){let N=g+Math.PI+se(-48+A*9.6);I.push([b+Math.cos(N)*M,x+Math.sin(N)*M])}v(n,I,4.5,"#d62839")}}),u.stars&&Re(n,u.stars,()=>{for(let h=0;h<4;h++){let d=c*3+h*Math.PI/2;E(n,Gi(t+Math.cos(d)*s*.95,i-s*1.08+Math.sin(d)*16,11,5),"#ffd23f",l,{shadow:!1,rim:2})}}),u.hearts&&Re(n,u.hearts,()=>{for(let h=0;h<3;h++){let d=(c*.6+h/3)%1;Re(n,1-d,()=>E(n,xr(t+(h-1)*40+Math.sin(d*9)*8,i-s-10-d*60,12+4*h%8),"#ef476f",l,{shadow:!1,rim:2}))}}),u.zzz&&Re(n,u.zzz,()=>{for(let h=0;h<3;h++){let d=(c*.5+h/3)%1;Re(n,Math.sin(d*Math.PI),()=>si(n,"Z",t-m*(s*.7+d*50),i-s-d*70,22+h*6,"#3a6ea5",-.2))}}),u.bulb&&Re(n,u.bulb,()=>{let h=t,d=i-s-62,f=n.g;f.save(),f.shadowColor="#fff27a",f.shadowBlur=30,E(n,O(h,d,24,26),"#ffe55c",l,{shadow:!1,rim:3}),f.restore(),E(n,[[h-11,d+20],[h+11,d+20],[h+9,d+36],[h-9,d+36]],"#9aa3b2",l,{shadow:!1,rim:2});for(let p=0;p<7;p++){let g=se(-180+p*30);v(n,[[h+Math.cos(g)*34,d+Math.sin(g)*34],[h+Math.cos(g)*48,d+Math.sin(g)*48]],4,"#ffd23f")}}),u.question&&Re(n,u.question,()=>si(n,"?",t-m*(s+22),i-s*.9+Math.sin(c*4)*4,64,"#3a6ea5",-m*.25)),u.exclaim&&Re(n,u.exclaim,()=>si(n,"!",t-m*(s+18),i-s*.95,70,"#e9724c",-m*.15)),u.dots&&Re(n,u.dots,()=>{for(let h=0;h<3;h++)n.dot(t-m*(s+14+h*20),i-s*.7-h*10,5+(Math.floor(c*3)%3===h?2:0),"#3b3f52")}),u.sparkle&&Re(n,u.sparkle,()=>{for(let h=0;h<3;h++){let d=(c*.8+h*.37)%1,f=Math.sin(d*Math.PI);f>.05&&n.poly(Gi(t+(h-1)*s*.9,i-s*(.95+.2*(h%2)),10*f,4,.3,0),"#fff6b8",0)}}),u.steam&&Re(n,u.steam,()=>{for(let h of[-1,1])for(let d=0;d<3;d++){let f=(c*.9+d/3)%1;Re(n,1-f,()=>n.poly(O(t+h*(s*.75+f*30),i-s*.85-f*60,12+f*14,10+f*10),"#f4f1ea",0))}}),u.music&&Re(n,u.music,()=>{for(let h=0;h<2;h++){let d=(c*.7+h/2)%1;Re(n,Math.sin(d*Math.PI),()=>si(n,"\u266A",r+30+d*40,o+20-d*60-h*10,34,"#3a6ea5",.2))}}),u.impact&&Re(n,u.impact,()=>{for(let h=0;h<16;h++){let d=h/16*Math.PI*2+.2,f=s*1.25+h%3*8;v(n,[[t+Math.cos(d)*f,i+Math.sin(d)*f],[t+Math.cos(d)*(f+26+h%2*14),i+Math.sin(d)*(f+26+h%2*14)]],4,"#2a2a2a")}})};var Vn="#d4a62a",Ra=["blackPower","crespoCurto","afroPuff","cacheado","boxBraids","nago","dreads","rabo","coqueAlto","lisoLongo","chanel","franja","degrade","moicano","raspado","calvicie","animeEspetado","animeChama","animeFranja","animeGoku"],Ia=n=>Ra.includes(n),oi=n=>parseInt(n.slice(1,3),16)+parseInt(n.slice(3,5),16)+parseInt(n.slice(5,7),16)<150?He(n,"#8a7a70",.35):H(n,[.8,.8,.82]),zn=(n,e,t,i,s,r,o=0,a=360,l=0)=>{let c=[],u=s*8;for(let m=0;m<=u;m++){let h=se(o+(a-o)*m/u),d=Math.abs(Math.sin(m/8*Math.PI+l));c.push([n+Math.cos(h)*(t+r*d),e+Math.sin(h)*(i+r*d)])}return c},Mr=(n,e,t,i,s,r=2.6)=>{let o=[];for(let a=0;a<=14;a++){let l=a*.55,c=i*(.25+a/18);o.push([e+Math.cos(l)*c,t+Math.sin(l)*c])}v(n,o,r,s)},Ht=(n,e,t,i,s,r,o)=>{let a=[];for(let l=0;l<=40;l++){let c=se(160+220*l/40);a.push([n+r+Math.cos(c)*(t+i),e+Math.sin(c)*(t+i)])}return a.push([n+t*.82+r*.5+o*8,e-s+6],[n+o*14,e-s-4],[n-t*.82+r*.5+o*8,e-s+6]),a},ai=(n,e,t,i,s,r,o,a=0)=>{let l=e.hairStyle,c=-r*8,u=e.hair,m=H(u,[.82,.82,.9]);if(l==="lisoLongo"||l==="franja"){let h=l==="franja"?i+s*1.5:i+s*2.35,d=s*1.08,f=[...O(t+c,i-6,d,s+8,0,30,180,360),[t+c+d+4+a*10,h-20],...S([t+c+d-6+a*14,h],[t+c+a*14,h+10],[t+c-d+6+a*14,h],8),[t+c-d-4+a*10,h-20]];E(n,f,m,o,{flat:.5});for(let p=-2;p<=2;p++)v(n,[[t+c+p*d*.32,i+s*.6],[t+c+p*d*.36+a*12,h-6]],2.4,H(m,[.82,.82,.88]))}else if(l==="boxBraids"||l==="dreads"){let h=l==="dreads"?12:11,d=i+s*(l==="dreads"?1.9:2.4),f=At(l.length*31);for(let p=0;p<h;p++){let g=p/(h-1),b=se(180-g*180),x=t+c+Math.cos(b)*s*.92,M=i+Math.sin(b)*s*.3+10,I=x*1.04-t*.04+(g-.5)*30+a*16,A=d-Math.abs(g-.5)*40+f()*20,N=l==="dreads"?13+f()*5:11;E(n,[[x-N,M],[x+N,M],[I+N*.8,A],...S([I+N*.8,A],[I,A+N],[I-N*.8,A],5),[I-N*.8,A]],m,o,{rim:2.5});let B=oi(m);for(let U=1;U<8;U++){let k=M+(A-M)*U/8,P=x+(I-x)*U/8;v(n,l==="dreads"?[[P-N*.7,k],[P+N*.7,k+3]]:[[P-N*.7,k-4],[P,k+3],[P+N*.7,k-4]],2,B)}l==="boxBraids"&&e.hair2&&p%2===0&&n.poly(O(I,A+N*.2,7,6),e.hair2,0)}}else if(l==="rabo"){let h=r>=0?-1:1,d=t+h*s*.55*(.4+Math.abs(r))+c,f=i-s*.55,p=se(28+a*22)*h,g=[d+Math.sin(p)*s*1.9+h*20,f+Math.cos(p)*s*1.9];E(n,[[d-18,f],[d+18,f],...S([d+26,f+s*.7],[g[0]+10,g[1]-30],g,8),...S(g,[g[0]-16,g[1]-40],[d-22,f+s*.6],8)],m,o),E(n,O(d,f+6,15,9),e.hair2??"#e9724c",o,{shadow:!1,rim:2})}else if(l==="nago")for(let h of[-1,1]){let d=t+c+h*22,f=i+s*.6;E(n,[[d-9,f],[d+9,f],[d+h*8+6,i+s*1.9],[d+h*8-6,i+s*1.9]],m,o,{rim:2});for(let p=1;p<7;p++){let g=f+(i+s*1.9-f)*p/7,b=d+h*8*p/7;v(n,[[b-6,g-3],[b,g+2],[b+6,g-3]],2,oi(m))}}else if(l==="animeEspetado"||l==="animeChama"||l==="animeGoku"){let h=r>=0?1:-1,d=-h,f=l==="animeGoku"?[[t+c-s*.72,i+12],[t+c+d*s*1.38+a*8,i+s*.42],[t+c+d*s*.78+a*6,i+s*.62],[t+c+a*8,i+s*.84],[t+c+h*s*.72,i+s*.52],[t+c+s*.72,i+12]]:[[t+c-s*.72,i+20],[t+c-s*.88+a*6,i+s*.82],[t+c-s*.42+a*8,i+s*.62],[t+c+a*10,i+s*.92],[t+c+s*.42+a*8,i+s*.62],[t+c+s*.88+a*6,i+s*.82],[t+c+s*.72,i+20]];E(n,f,m,o,{rim:2.5})}else if(l==="animeFranja"){let h=i+s*1.15;E(n,[...O(t+c,i-8,s+8,s+8,0,24,175,365),[t+c+s+6+a*6,h],[t+c+s*.38+a*8,h-14],[t+c+a*8,h+8],[t+c-s*.38+a*8,h-14],[t+c-s-6+a*6,h]],m,o,{rim:3})}},yr=(n,e,t,i,s,r,o)=>{let a=e.hairStyle,l=-r*10,c=e.hair,u=oi(c);if(a==="blackPower"){let m=t+l,h=i-s*.32,d=s*1.5;E(n,zn(m,h,d,d*.92,18,9),c,o,{flat:.55,rim:4});let f=At(11);for(let p=0;p<16;p++){let g=f()*Math.PI*2,b=d*(.35+f()*.55),x=m+Math.cos(g)*b,M=h+Math.sin(g)*b*.9;M>i+s*.2&&Math.abs(x-t)<s*.9||Mr(n,x,M,8+f()*5,u)}}else if(a==="afroPuff")for(let m of[-1,1]){let h=t+l+m*s*.78,d=i-s*.72;E(n,zn(h,d,s*.52,s*.5,10,6,0,360,m),c,o,{flat:.55,rim:3.5});for(let f=0;f<4;f++)Mr(n,h+Math.cos(f*1.7+m)*s*.25,d+Math.sin(f*1.7+m)*s*.25,7,u)}else if(a==="cacheado"){let m=t+l,h=i+s*.05;E(n,zn(m,h,s*1.32,s*1.18,12,10),c,o,{flat:.55,rim:4});for(let d=0;d<10;d++){let f=se(30+d*13),p=d%2?-1:1,g=m+p*Math.cos(f)*s*1.1,b=h+Math.sin(f)*s*.95-10;v(n,S([g,b-10],[g+7*p,b],[g,b+10],6),2.6,u)}}else if(a==="coqueAlto"){let m=t+l*.5,h=i-s-22;E(n,O(m,h,36,30),c,o,{rim:3.5}),v(n,S([m-24,h-6],[m,h-18],[m+24,h-6],6),2.6,u),E(n,[[m-22,h+22],[m+22,h+22],[m+20,h+30],[m-20,h+30]],e.hair2??"#e9724c",o,{shadow:!1,rim:2})}else if(a==="dreads"||a==="boxBraids")E(n,O(t+l,i-8,s*1.08,s*1.02),H(c,[.9,.9,.95]),o,{flat:.5});else if(a==="chanel"||a==="lisoLongo"||a==="franja"){let m=a==="chanel"?i+s*.85:i+s*.95,h=[...O(t+l,i-4,s*1.12,s+10,0,32,180,360),[t+l+s*1.12,m],[t+l-s*1.12,m]];E(n,h,H(c,[.88,.88,.94]),o,{flat:.5})}},Sr=(n,e,t,i,s,r,o)=>{let a=e.hairStyle;if(!Ia(a))return!1;let l=-r*8,c=e.hair,u=oi(c),m=(h,d=c)=>E(n,h,d,o,{flat:.5,rim:4});switch(a){case"blackPower":case"afroPuff":case"coqueAlto":case"rabo":{let h=Ht(t,i,s,a==="blackPower"?6:3,a==="blackPower"?26:30,l,r);if(m(h),a==="blackPower")for(let d=0;d<9;d++)n.poly(O(t+l*.5+r*8-s*.8+d*s*.2,i-22-d%2*5,11,9),c,0);if(a==="rabo"||a==="coqueAlto")for(let d of[-.4,0,.4])v(n,S([t+l+d*s*1.5,i-26],[t+l+d*s*.9,i-s*.85],[t+l+d*s*.2-r*20,i-s-4],6),2.2,u);a==="afroPuff"&&v(n,[[t+l,i-s-6],[t+l+r*14,i-34]],2.4,u);break}case"crespoCurto":{m(zn(t+l,i-8,s+10,s+6,16,4,175,365).concat([[t+s*.86+l*.5+r*8,i-24],[t-s*.86+l*.5+r*8,i-24]]));let h=At(5);for(let d=0;d<26;d++){let f=se(195+h()*150),p=s*(.5+h()*.45);n.dot(t+l+Math.cos(f)*p,i-8+Math.sin(f)*p,2.2,u)}break}case"cacheado":{let h=zn(t+l,i-6,s+12,s+8,12,6,170,370);for(let d=0;d<=8;d++)h.push([t+s*.95-s*1.9*d/8+r*10,i-26-(d%2?14:0)]);m(h);for(let d=0;d<6;d++){let f=se(200+d*28);v(n,S([t+l+Math.cos(f)*s*.75-6,i-6+Math.sin(f)*s*.75],[t+l+Math.cos(f)*s*.75+4,i+Math.sin(f)*s*.75],[t+l+Math.cos(f)*s*.75-4,i+8+Math.sin(f)*s*.75],5),2.6,u)}break}case"boxBraids":case"dreads":{m(Ht(t,i,s,4,30,l,r));for(let h=0;h<7;h++){let d=h/6-.5;v(n,S([t+l+d*s*1.6,i-28],[t+l+d*s*1.1,i-s*.8],[t+l+d*s*.3,i-s-2],6),2.2,u)}if(a==="dreads")for(let h of[-1,1]){let d=t+l+h*s*.7;E(n,[[d-10,i-40],[d+10,i-40],[d+8+h*6,i+18],[d-8+h*6,i+18]],c,o,{rim:2.5})}break}case"nago":{m(Ht(t,i,s,2,32,l,r),H(c,[.95,.95,1]));let h=6;for(let d=0;d<=h;d++){let f=d/h-.5,p=t+l*.5+r*8+f*s*1.5,g=S([p,i-30],[t+l+f*s*1.25,i-s*.75],[t+l+f*s*.9-r*26,i-s-2],8);if(d<h){let b=(d+.5)/h-.5;v(n,S([t+l*.5+r*8+b*s*1.5,i-30],[t+l+b*s*1.25,i-s*.75],[t+l+b*s*.9-r*26,i-s-2],8),2.4,He(e.skin,c,.45))}for(let b=0;b<g.length-1;b+=2){let[x,M]=g[b];v(n,[[x-4,M-3],[x,M+2],[x+4,M-3]],1.8,u)}}break}case"lisoLongo":case"franja":case"chanel":{let h=Ht(t,i,s,8,a==="lisoLongo"?34:18,l,r);if(m(h),a==="lisoLongo")v(n,[[t+l+r*14,i-s-6],[t+l*.5+r*18,i-30]],2.6,u);else{let d=i-18;m([[t-s*.92+l*.5,i-s*.6],[t+s*.92+l*.5,i-s*.6],[t+s*.9+l*.5,d],[t-s*.9+l*.5,d]]);for(let f=1;f<6;f++)v(n,[[t-s*.9+l*.5+f*s*1.8/6,d-30],[t-s*.9+l*.5+f*s*1.8/6,d-2]],2,u)}for(let d of[-1,1]){if(r*d<-.55)continue;let f=t+l+d*s*.98,p=a==="chanel"?i+s*.82:i+s*1.05;E(n,[[f-d*30,i-s*.55],[f+d*10,i-s*.3],[f+d*6,p],[f-d*16,p-6],[f-d*24,i+6]],c,o,{rim:3})}break}case"degrade":{for(let[f,p]of[[1,.25],[.97,.6]])n.g.save(),n.g.globalAlpha=p,E(n,Ht(t,i,s*f,2,6-(1-f)*200,l,r),c,o,{shadow:!1,rim:0}),n.g.restore();let h=[];for(let f=0;f<=30;f++){let p=se(195+150*f/30);h.push([t+l+Math.cos(p)*(s+12),i-10+Math.sin(p)*(s+10)])}h.push([t+s*.78+l*.5+r*8,i-30],[t-s*.78+l*.5+r*8,i-30]),m(h);let d=At(9);for(let f=0;f<16;f++)n.dot(t+l+(d()-.5)*s*1.5,i-s*.55-d()*s*.4,2,u);v(n,[[t+l-s*.45,i-s*.62],[t+l-s*.2,i-s*.84]],2.4,He(e.skin,c,.3));break}case"moicano":{n.g.save(),n.g.globalAlpha=.3,E(n,Ht(t,i,s,2,22,l,r),c,o,{shadow:!1,rim:0}),n.g.restore();let h=[[t+l-20,i-s*.6]];for(let d=0;d<=6;d++){let f=se(200+d*23),p=d%2===0?34:8;h.push([t+l+Math.cos(f)*(s+p)*.5,i-10+Math.sin(f)*(s+p)])}h.push([t+l+20,i-s*.6]),m(h);break}case"raspado":{n.g.save(),n.g.globalAlpha=.55,E(n,Ht(t,i,s,2,24,l,r),c,o,{shadow:!1,rim:0}),n.g.restore();let h=At(13);for(let d=0;d<30;d++){let f=se(190+h()*160),p=s*(.3+h()*.62);n.dot(t+l+Math.cos(f)*p,i-6+Math.sin(f)*p,1.5,u)}break}case"calvicie":{for(let h of[-1,1]){let d=[];for(let f=0;f<=14;f++){let p=se(h<0?140+f*5:40-f*5);d.push([t+l+Math.cos(p)*(s+8),i+Math.sin(p)*(s+8)])}d.push([t+l+h*s*.8,i-24],[t+l+h*s*.72,i+10]),E(n,d,c,o,{rim:3})}break}case"animeEspetado":case"animeChama":{let h=a==="animeChama"?1.24:1,d=r>=0?1:-1,f=[[t+l-s*.96,i+18],...S([t+l-s*1.05,i-6],[t+l-s*1.28,i-s*.38*h],[t+l-s*1.22,i-s*.52*h],6),...S([t+l-s*1.05,i-s*.52*h],[t+l-s*.88,i-s*.62],[t+l-s*.78,i-s*.68],5),...S([t+l-s*.84,i-s*.92*h],[t+l-s*.82,i-s*1.18*h],[t+l-s*.74,i-s*1.28*h],6),...S([t+l-s*.52,i-s*1.06*h],[t+l-s*.38,i-s*.96],[t+l-s*.28,i-s*.96],5),...S([t+l-s*.22,i-s*1.22*h],[t+l-s*.06,i-s*1.44*h],[t+l+d*10,i-s*1.5*h],6),...S([t+l+s*.2,i-s*1.2*h],[t+l+s*.28,i-s*1.02],[t+l+s*.34,i-s*.94],5),...S([t+l+s*.54,i-s*1.12*h],[t+l+s*.72,i-s*1.24*h],[t+l+s*.82,i-s*1.22*h],6),...S([t+l+s*.82,i-s*.88*h],[t+l+s*.8,i-s*.68],[t+l+s*.82,i-s*.62],5),...S([t+l+s*1.04,i-s*.52*h],[t+l+s*1.24,i-s*.44*h],[t+l+s*1.2,i-s*.32*h],6),...S([t+l+s*1.06,i-4],[t+l+s*1.02,i+10],[t+l+s*.96,i+18],5),[t+l+s*.78+r*8,i-22],...S([t+l+s*.64+r*10,i-14],[t+l+s*.5+r*12,i-2],[t+l+s*.42+r*12,i-28],5),...S([t+l+s*.26+r*14,i-12],[t+l+s*.14+r*16,i+4],[t+l+s*.04+r*14,i-30],5),...S([t+l-s*.18+r*12,i-14],[t+l-s*.34+r*10,i-2],[t+l-s*.48+r*8,i-28],5),[t+l-s*.76+r*6,i-20]];m(f);for(let p of[-.52,-.06,.42])v(n,S([t+l+p*s*1.05,i-s*1.05*h],[t+l+p*s*.72,i-s*.55],[t+l+p*s*.52+r*10,i-14],6),2.4,u);break}case"animeGoku":{let h=r>=0?1:-1,d=-h,f=x=>t+l+x*s,p=x=>i+x*s,g=[[f(d*.92),p(.24)],...S([f(d*1.18),p(.1)],[f(d*1.62),p(-.04)],[f(d*1.76),p(-.18)],6),...S([f(d*1.48),p(-.26)],[f(d*1.24),p(-.32)],[f(d*1.06),p(-.36)],5),...S([f(d*1.46),p(-.46)],[f(d*1.88),p(-.62)],[f(d*2.12),p(-.78)],7),...S([f(d*1.68),p(-.84)],[f(d*1.32),p(-.82)],[f(d*1.02),p(-.78)],6),...S([f(d*1.32),p(-1.08)],[f(d*1.56),p(-1.38)],[f(d*1.68),p(-1.58)],7),...S([f(d*1.18),p(-1.4)],[f(d*.84),p(-1.22)],[f(d*.56),p(-1.08)],6),...S([f(d*.44),p(-1.42)],[f(d*.28),p(-1.74)],[f(d*.14),p(-1.92)],7),...S([f(h*.08),p(-1.58)],[f(h*.2),p(-1.32)],[f(h*.28),p(-1.12)],6),...S([f(h*.54),p(-1.38)],[f(h*.78),p(-1.58)],[f(h*.94),p(-1.66)],6),...S([f(h*.96),p(-1.28)],[f(h*.9),p(-1.02)],[f(h*.86),p(-.84)],5),...S([f(h*1.2),p(-.96)],[f(h*1.48),p(-.94)],[f(h*1.62),p(-.88)],6),...S([f(h*1.3),p(-.66)],[f(h*1.08),p(-.52)],[f(h*.96),p(-.42)],5),...S([f(h*1.22),p(-.4)],[f(h*1.36),p(-.3)],[f(h*1.38),p(-.18)],5),...S([f(h*1.12),p(-.08)],[f(h*1),p(.08)],[f(h*.9),p(.24)],5),[f(h*.78)+r*6,p(-.24)],...S([f(h*.62)+r*8,p(-.16)],[f(h*.54)+r*10,p(.02)],[f(h*.44)+r*10,p(-.38)],5),...S([f(h*.22)+r*12,p(-.32)],[f(h*.14)+r*14,p(-.06)],[f(h*.04)+r*12,p(-.46)],5),...S([f(d*.28)+r*8,p(-.42)],[f(d*.46)+r*6,p(-.1)],[f(d*.64)+r*4,p(-.38)],5),[f(d*.78)+r*4,p(-.22)]];m(g);let b=H(c,[.76,.8,.92]);v(n,S([f(d*1.92),p(-.74)],[f(d*1.25),p(-.56)],[f(d*.62),p(-.42)],6),2.8,b),v(n,S([f(d*1.5),p(-1.42)],[f(d*.92),p(-.98)],[f(d*.4),p(-.56)],6),2.8,b),v(n,S([f(d*.14),p(-1.74)],[f(d*.04),p(-1.12)],[f(h*.06),p(-.52)],6),2.8,b),v(n,S([f(h*.84),p(-1.48)],[f(h*.62),p(-.98)],[f(h*.44),p(-.5)],6),2.6,b),v(n,S([f(h*1.44),p(-.84)],[f(h*1.05),p(-.62)],[f(h*.68),p(-.4)],6),2.6,b);break}case"animeFranja":{let h=r>=0?1:-1,d=Ht(t,i,s,8,22,l,r);m(d);for(let p of[-1,1]){if(r*p<-.55)continue;let g=t+l+p*s*.96;E(n,[[g-p*24,i-s*.52],[g+p*8,i-s*.25],[g+p*4,i+s*.85],[g-p*14,i+s*.62]],c,o,{rim:3})}let f=[[t+l-s*.88,i-s*.58],[t+l+s*.88,i-s*.58],...S([t+l+h*s*.74,i-10],[t+l+h*s*.64,i+18],[t+l+h*s*.46,i-14],5),...S([t+l+h*s*.28,i+2],[t+l+h*s*.16,i+28],[t+l-h*s*.08,i-18],5),...S([t+l-h*s*.34,i-4],[t+l-h*s*.52,i+16],[t+l-h*s*.74,i-20],5)];m(f),v(n,S([t+l,i-s*.82],[t+l+h*s*.16,i-16],[t+l+h*s*.16,i+20],6),2.2,u);break}}if(e.mechas&&a!=="raspado"&&a!=="calvicie"){n.g.save(),n.g.globalAlpha=.85;for(let h of[-.45,.1,.5])v(n,S([t+l+h*s*1.4,i-30],[t+l+h*s,i-s*.75],[t+l+h*s*.4,i-s-2],6),6,e.mechas);n.g.restore()}return!0},wr=(n,e,t,i)=>{n.g.save(),n.g.globalAlpha=.45,v(n,S([e-i*.45,t-i*.7],[e-i*.1,t-i*.9],[e+i*.25,t-i*.86],6),7,"#ffffff"),n.g.restore()},Ar=(n,e,t,i,s,r,o,a,l)=>{if(!e||e==="bigode"||e==="bigodao")return;let c=O(i,s,r,r,0,48),u=Math.abs(a),m=()=>{let h=[];for(let d=0;d<=30;d++){let f=se(8+164*d/30);h.push([i+Math.cos(f)*(r+4)+a*10*Math.sin(f),s+Math.sin(f)*(r+4)+(e==="cheia"?10*Math.sin(f):0)])}return h.push([o-50*(1-.4*u),s+8],...S([o-30,s+30],[o,s+26],[o+30,s+30],6),[o+50*(1-.4*u),s+8]),h};if(e==="porFazer"){n.g.save(),n.g.globalAlpha=.28,n.clip(c,()=>n.poly(m(),t,0)),n.g.restore();return}if(e==="rala"){let h=At(21);n.clip(c,()=>{for(let d=0;d<90;d++){let f=se(15+h()*150),p=r*(.55+h()*.42),g=i+Math.cos(f)*p,b=s+Math.sin(f)*p;b<s+12||Math.abs(g-o)<26&&b<s+52||n.dot(g,b,1.8,t)}});return}if(e==="cheia"){E(n,m(),t,l,{flat:.5,rim:3.5});return}e==="cavanhaque"&&E(n,[[o-18,s+50],[o+18,s+50],...S([o+20,s+62],[o,s+r+8],[o-20,s+62],8)],t,l,{rim:2.5})},Tr=(n,e,t,i,s,r,o)=>{if(!e||e==="rala"||e==="porFazer")return;let a=1-.35*Math.abs(r),l=i+r*6;if(e==="bigodao")for(let c of[-1,1])E(n,[[l,s+26],...S([l+c*14*a,s+22],[l+c*30*a,s+28],[l+c*36*a,s+46],6),[l+c*22*a,s+38],[l,s+36]],t,o,{rim:2.5});else ti(n,S([l-22*a,s+33],[l,s+27],[l+22*a,s+33],8),e==="cheia"||e==="cavanhaque"?9:6,t,.5)},Er=(n,e,t,i,s,r,o,a,l)=>{let c=H(t,[.72,.58,.55]);if(e.vitiligo){let u=He(t,"#fbeee6",.75);n.clip(O(i,s,r,r,0,48),()=>{n.poly(ri(i-r*.55,s-r*.35,26,20,1),u,0),n.poly(ri(o+30,s+30,18,14,2),u,0),n.poly(ri(i+r*.2,s-r*.75,20,13,3),u,0)})}if(e.sardas){let u=At(4);for(let m of[-1,1])for(let h=0;h<7;h++)n.dot(o+m*(22+u()*22),s+10+u()*16,1.8,H(t,[.68,.5,.42]))}if(e.rugas){for(let u=0;u<2;u++)v(n,S([o-24,s-46-u*9],[o,s-50-u*9],[o+24,s-46-u*9],6),2.2,c);for(let u of[-1,1]){let m=o+u*46;v(n,[[m,s-10],[m+u*8,s-13]],2,c),v(n,[[m,s-3],[m+u*9,s-2]],2,c),v(n,S([o+u*16,s+22],[o+u*24,s+34],[o+u*26,s+46],5),2.2,c)}}if(e.pinta&&n.dot(o+30,s+30,3,H(t,[.45,.35,.3])),e.curativo){let u=o-38,m=s+22;E(n,[[u-16,m-10],[u+16,m-2],[u+12,m+10],[u-20,m+2]],"#f2c9a0",l,{shadow:!1,rim:2}),v(n,[[u-4,m-4],[u+2,m+4]],1.5,"#d9a57a")}if(e.cicatriz){let u=a>=0?1:-1,m=o+u*24,h=s-26,d=H(t,[.58,.34,.32]);v(n,S([m-u*4,h],[m+u*3,h+24],[m+u*8,h+50],6),4,d);for(let f of[12,26,40])v(n,[[m+u*(f*.14)-6,h+f-2],[m+u*(f*.14)+6,h+f+2]],2,d)}},ri=(n,e,t,i,s)=>{let r=At(s*17),o=[];for(let a=0;a<18;a++){let l=a/18*Math.PI*2,c=.75+r()*.4;o.push([n+Math.cos(l)*t*c,e+Math.sin(l)*i*c])}return o},Xi=(n,e,t,i,s,r,o,a,l)=>{if(!e)return;let c=-a*6,u=a>=0?1:-1,m=(h,d)=>{let f=[];for(let p=0;p<=36;p++){let g=se(180+180*p/36);f.push([s+c+Math.cos(g)*(o+h),r-d+Math.sin(g)*(o+h)*.95])}return f};switch(e){case"bone":case"boneTras":{let h=e==="bone"?1:-1;E(n,[...m(6,22)],t,l),v(n,[[s+c,r-o-18],[s+c+a*30,r-30]],2.5,H(t,[.75,.75,.82])),n.dot(s+c+a*10,r-o-20,5,H(t,[.8,.8,.86]));let d=Math.abs(a)>.3?u*h:0,f=d===0&&h>0?O(s+c,r-24,o*1,14,0,30,0,180):d===0?[]:[[s+c+d*o*.5,r-30],[s+c+d*(o+60),r-22],[s+c+d*(o+56),r-12],[s+c+d*o*.5,r-16]];f.length&&E(n,f,H(t,[.88,.88,.94]),l,{rim:3});break}case"touca":{E(n,m(10,14),t,l),E(n,[[s+c-o-10,r-38],[s+c+o+10,r-38],[s+c+o+8,r-12],[s+c-o-8,r-12]],H(t,[.85,.85,.92]),l,{rim:3});for(let h=-4;h<=4;h++)v(n,[[s+c+h*o*.22,r-36],[s+c+h*o*.22,r-14]],2,H(t,[.7,.7,.8]));E(n,O(s+c,r-o*1.95+22,18,16),i,l,{rim:3});break}case"turbante":{let h=m(16,20);E(n,h,t,l);for(let d=0;d<4;d++)v(n,S([s+c-o*.95,r-30-d*22],[s+c-o*.1,r-o*.9-d*6+30],[s+c+o*.95,r-44-d*26],8),4,H(t,[.72,.72,.8]));E(n,ri(s+c+o*.35,r-o-34,32,22,5),i,l,{rim:3});break}case"lenco":{E(n,m(8,16),t,l);for(let d of[-1,1])n.dot(s+c+d*o*.5,r-o*.7,6,i);n.dot(s+c,r-o*.95,6,i);let h=s+c-u*o*.9;E(n,[[h,r-10],[h-u*30,r+18],[h-u*6,r+30]],t,l,{rim:2.5});break}case"rolos":{E(n,m(4,18),He(i,"#ffffff",.2),l,{rim:2.5});for(let h=0;h<5;h++){let d=se(205+h*32),f=s+c+Math.cos(d)*(o+4),p=r-14+Math.sin(d)*(o+4);E(n,O(f,p,20,14,d*180/Math.PI+90),t,l,{rim:2.5});for(let g of[-6,0,6])n.dot(f+Math.cos(d)*g*.2+Math.sin(d)*g,p-Math.cos(d)*g,2,H(t,[.7,.7,.78]))}break}case"chapeuPalha":case"chapeuCouro":{let h=O(s+c,r-34,o*1.75,22,0,40);E(n,h,t,l,{rim:3.5});let d=[[s+c-o*.72,r-36],...S([s+c-o*.8,r-o-30],[s+c,r-o-50],[s+c+o*.8,r-o-30],10),[s+c+o*.72,r-36]];if(E(n,d,t,l),e==="chapeuPalha"){for(let f=-3;f<=3;f++)v(n,[[s+c+f*o*.22,r-40],[s+c+f*o*.18,r-o-34]],2,H(t,[.78,.74,.62]));E(n,[[s+c-o*.74,r-58],[s+c+o*.74,r-58],[s+c+o*.73,r-44],[s+c-o*.73,r-44]],i,l,{shadow:!1,rim:2})}else n.poly(La(s+c,r-o-8,14,5,.42),i,0),v(n,S([s+c-o*1.5,r-34],[s+c,r-16],[s+c+o*1.5,r-34],10),3,i);break}case"capacete":{E(n,m(16,6),t,l),E(n,[[s+c-o-14,r-4],[s+c+o+14,r-4],[s+c+o+10,r+10],[s+c-o-10,r+10]],H(t,[.8,.8,.88]),l,{rim:2.5}),v(n,[[s+c-o*.5,r-o-8],[s+c+o*.6,r-o*.6-10]],8,i);break}case"bandana":{let h=r-44,d=r-23,f=O(s,r,o+3.5,o+3.5,0,56),p=[...S([s-o-10,h+2],[s+a*14,h-8],[s+o+10,h+2],12),...S([s+o+10,d+2],[s+a*14,d-8],[s-o-10,d+2],12)];n.clip(f,()=>{E(n,p,t,l,{rim:2.5,shadow:!1}),v(n,S([s-o-6,d-1],[s+a*14,d-10],[s+o+6,d-1],10),2.2,H(t,[.68,.68,.74]));let g=s+a*o*.5,b=32*(1-.35*Math.abs(a)),x=h-2-4*(1-Math.abs(a)),M=d-4-4*(1-Math.abs(a));E(n,[[g-b,x],[g+b,x],[g+b-2,M],[g-b+2,M]],i,l,{rim:1.8,shadow:!1}),n.dot(g-b+6,(x+M)/2,2.2,H(i,[.55,.55,.6])),n.dot(g+b-6,(x+M)/2,2.2,H(i,[.55,.55,.6]))});break}}},La=(n,e,t,i=5,s=.45)=>{let r=[];for(let o=0;o<i*2;o++){let a=se(-90+o*180/i),l=o%2?t*s:t;r.push([n+Math.cos(a)*l,e+Math.sin(a)*l])}return r},qi=(n,e,t,i,s,r)=>{if(!e)return;let o=Math.abs(r);if(e==="scouter"){let l=r>=0?-1:1,c=i-r*74*.5,u=74,m=c+l*u*.94*(1-.5*Math.max(0,r*l))-r*u*.4*(l*r<0?1:.2),h=s+6,d=i+l*26*(1-.35*o),f=s-4;E(n,O(m,h,15,20,0,18),"#e2e8f0",se(-125),{rim:2.5}),n.dot(m,h,6,"#64748b"),v(n,S([m,h-8],[(m+d)/2,f-6],[d+l*20,f-4],6),5,"#cbd5e1");let p=[[d-20,f-14],[d+22,f-14],[d+18,f+13],[d-18,f+13]];n.g.save(),n.g.globalAlpha=.36,n.poly(p,t,0),n.g.globalAlpha=.9,v(n,[...p,p[0]],2.6,t),v(n,[[d-7,f],[d+7,f]],1.5,"#ffffff"),v(n,[[d,f-6],[d,f+6]],1.5,"#ffffff"),n.g.restore();return}let a=[];for(let l of[-1,1]){if(r*l<-.3&&o>.7)continue;let c=i+l*27*(1-.35*o),u=r*l<-.3?1-.45*o:1,m=s-4,h=e==="redondo"?O(c,m,20*u,19,0,28):e==="gatinho"?[[c-l*20*u,m-8],[c+l*26*u,m-20],[c+l*20*u,m+8],...S([c+l*14*u,m+16],[c,m+18],[c-l*18*u,m+10],5)]:[[c-22*u,m-16],[c+22*u,m-16],[c+20*u,m+15],[c-20*u,m+15]];a.push(h)}for(let l of a)e==="escuro"?(n.poly(l,"#1d2230",0),n.g.save(),n.g.globalAlpha=.5,v(n,[l[2],l[Math.floor(l.length/2)]],3,"#8fa3c8"),n.g.restore()):(n.g.save(),n.g.globalAlpha=.18,n.poly(l,"#dff3ff",0),n.g.restore()),v(n,[...l,l[0]],e==="gatinho"?5:4,t);a.length===2&&v(n,[[i-27*(1-.35*o)+20,s-6],[i+27*(1-.35*o)-20,s-6]],4,t)},li=(n,e,t,i,s)=>{e&&(e==="argola"?v(n,O(t,i+30,11,13,0,24),3.5,Vn):E(n,O(t,i+22,5,5),"#f4f1ea",s,{shadow:!1,rim:1.5}))},Yi=(n,e,t,i,s,r,o)=>{v(n,O(t-r*6,i-4,s+12,s+10,0,30,185,355),10,e);for(let a of[-1,1]){if(r*a>.55)continue;let l=t+a*s*.96*(1-.5*Math.max(0,r*a))-r*s*.4*(a*r<0?1:.2);E(n,O(l,i+8,20,26),e,o,{rim:3})}};var Zi=["xicara","copo","garrafa","sacola","chaves","guardaChuva","vassoura"],Gn=(n,e,t,i,s,r,o,a=0,l,c=1.45)=>{let u=n.g,m=J(t,22,i),[h,d]=n.P(m[0],m[1]);u.save(),u.translate(h,d),Zi.includes(e)||u.rotate(-i),u.scale(c,c);let f=n.rot;n.rot=null;let p=(b,x,M=2.5)=>E(n,b,x,r-(Zi.includes(e)?0:-i),{rim:M,shadow:!0}),g=(b,x,M,I,A)=>[...O(M-A,x+A,A,A,0,6,270,360),...O(M-A,I-A,A,A,0,6,0,90),...O(b+A,I-A,A,A,0,6,90,180),...O(b+A,x+A,A,A,0,6,180,270)];switch(e){case"celular":{let b=o??"#22252e";p(g(-19,-36,19,36,7),b,2),u.save(),u.shadowColor="#9fd8ff",u.shadowBlur=10,n.poly(g(-15,-30,15,28,4),"#bfe7ff",0),u.restore();for(let x=0;x<3;x++)n.poly(g(-11,-24+x*14,11,-16+x*14,2),x===1?"#ffffff":"#8fc4ea",0);break}case"xicara":{let b=o??"#f4f1ea";v(n,O(s*22,-6,10,11,0,20),5,H(b,[.85,.85,.9])),p([[-20,-26],[20,-26],[16,8],...S([12,14],[0,16],[-12,14],4),[-16,8]],b),n.poly(O(0,-26,20,5),"#5a3420",0);for(let x=0;x<2;x++){let M=(a*.7+x/2)%1;u.save(),u.globalAlpha=.5*(1-M),v(n,S([-4+x*8,-32-M*30],[2+x*8,-42-M*30],[-4+x*8,-52-M*30],5),3,"#ffffff"),u.restore()}break}case"copo":{let b=o??"#f2c14e";u.save(),u.globalAlpha=.85,p([[-17,-34],[17,-34],[13,20],[-13,20]],"#e6f2f7",2),u.restore(),n.poly([[-15,-18],[15,-18],[13,18],[-13,18]],b,0);break}case"garrafa":{p([[-6,-64],[6,-64],[6,-46],[15,-30],[15,30],[-15,30],[-15,-30],[-6,-46]],o??"#2e8b57"),n.poly([[-15,-12],[15,-12],[15,10],[-15,10]],"#f8f4ea",0),n.poly([[-7,-70],[7,-70],[7,-62],[-7,-62]],"#c5283d",0);break}case"livro":{let b=o??"#c5283d";p([[-30,-40],[30,-40],[30,40],[-30,40]],b),n.poly([[-26,-36],[-22,-36],[-22,36],[-26,36]],H(b,[.7,.7,.75]),0),v(n,[[-10,-20],[20,-20]],3,"#f8f4ea");break}case"sacola":{let b=o??"#f8f4ea";v(n,S([-16,6],[0,-16],[16,6],6),4,H(b,[.7,.7,.75])),p([[-30,6],[30,6],[34,84],[-34,84]],b);for(let x=0;x<4;x++)n.poly([[-31+x*0,18+x*18],[31,18+x*18],[32,26+x*18],[-32,26+x*18]],"#3a6ea5",0);n.poly(O(-10,4,12,10),"#2e8b57",0),n.poly(O(12,2,10,12),"#e9724c",0);break}case"chaves":{v(n,O(0,8,10,10,0,18),3,"#9aa3b2");for(let[b,x]of[[-6,-.3],[4,.1],[10,.4]]){let M=[b,16],I=[b+Math.sin(x+Math.sin(a*6)*.15)*30,16+Math.cos(x)*30];v(n,[M,I],6,"#d4a62a"),n.dot(M[0],M[1]+2,6,"#d4a62a")}break}case"caneta":{p([[-4,-46],[4,-46],[4,30],[0,42],[-4,30]],o??"#3a6ea5",1.5),n.poly([[-4,-46],[4,-46],[4,-36],[-4,-36]],"#f8f4ea",0);break}case"microfone":{p([[-7,-10],[7,-10],[5,50],[-5,50]],o??"#2a2a2a",2),p(O(0,-24,16,18),"#9aa3b2",2);for(let x=-1;x<=1;x++)v(n,[[-12,-24+x*8],[12,-24+x*8]],1.5,"#5a6170");break}case"folha":{p([[-34,-10],[34,-16],[38,70],[-30,76]],o??"#fbf8f0",2);for(let b=0;b<4;b++)v(n,[[-22,6+b*14],[26,2+b*14]],2,"#9aa3b2");break}case"pao":{p(O(0,0,34,18,0,24),o??"#d9a05b");for(let b=-1;b<=1;b++)v(n,[[b*14-5,-10],[b*14+5,10]],3,"#a8703a");break}case"moeda":{p(O(0,0,14,14),o??"#f2c14e",2),n.poly(O(0,0,8,8),"#e0a92a",0);break}case"controle":{p(g(-34,-14,34,14,12),o??"#22252e",2),n.dot(-18,0,5,"#e9724c"),n.dot(18,-4,4,"#3a6ea5"),n.dot(24,4,4,"#2e8b57");break}case"lupa":{v(n,[[0,0],[0,-40]],9,"#5c4033"),v(n,O(0,-66,26,26,0,30),7,"#9aa3b2"),u.save(),u.globalAlpha=.25,n.poly(O(0,-66,23,23),"#dff3ff",0),u.restore();break}case"guardaChuva":{let b=o??"#c5283d";v(n,[[0,10],[0,-220]],5,"#3b3f52"),u.translate(0,-70),p([[-92,-140],...S([-60,-196],[0,-214],[60,-196],10),[92,-140],...S([62,-150],[46,-136],[31,-150],3),...S([16,-140],[0,-152],[-16,-140],3),...S([-31,-150],[-46,-136],[-62,-150],3)],b),u.translate(0,70),v(n,S([0,10],[6,22],[14,16],4),5,"#3b3f52");break}case"vassoura":{v(n,[[0,-130],[0,120]],8,"#a8703a"),p([[-14,110],[14,110],[32,170],[-32,170]],o??"#e9c46a");for(let b=-2;b<=2;b++)v(n,[[b*6,120],[b*12,166]],2,"#b8933a");break}case"katana":{let b=o??"#38bdf8";u.save(),u.rotate(s*.68),p([[-6,-38],[6,-38],[6,22],[-6,22]],"#1e293b",2);for(let x=-30;x<=14;x+=11)v(n,[[-5,x],[5,x+4]],2.2,"#facc15");if(u.save(),u.shadowColor=b,u.shadowBlur=16,p([[-5,24],[5,24],[4,225],[0,252],[-4,222]],"#e2e8f0",2.4),v(n,[[-1,28],[0,246]],2.6,b),u.restore(),p([[-18,18],[18,18],[18,26],[-18,26]],"#d4a62a",2),l)for(let x of[-18,-6,6])E(n,O(s*4,x,9,5.5,0,10),l,r,{rim:1.4,shadow:!1});u.restore();break}case"laminaPlasma":{let b=o??"#22d3ee";if(u.save(),u.rotate(s*.68),p(g(-7,-40,7,24,4),"#1e293b",2),v(n,[[s*11,-24],[s*14,18]],3.5,b),p([[-16,18],[16,18],[12,30],[-12,30]],"#334155",2),n.dot(0,24,4.5,b),u.save(),u.shadowColor=b,u.shadowBlur=22,n.poly([[-7,30],[7,30],[5,232],[0,264],[-5,232]],b,0),n.poly([[-3.5,32],[3.5,32],[2.2,230],[0,256],[-2.2,230]],"#ffffff",0),u.restore(),l)for(let x of[-18,-6,6])E(n,O(s*4,x,9,5.5,0,10),l,r,{rim:1.4,shadow:!1});u.restore();break}case"pistolaPlasma":{let b=o??"#38bdf8",x=-s;if(p([[x*6,-12],[-x*26,-2],[-x*24,14],[x*4,8]],"#1e293b",2),p(g(Math.min(x*2,x*24),-18,Math.max(x*2,x*24),78,5),"#334155",2.4),u.save(),u.shadowColor=b,u.shadowBlur=14,v(n,[[x*15,-4],[x*15,72]],4,b),n.dot(x*15,78,4.5,"#ffffff"),u.restore(),l){E(n,O(x*2,16,6,8,0,10),l,r,{rim:1.3,shadow:!1});for(let M of[8,17])E(n,O(-x*M,4,5.5,8,0,10),l,r,{rim:1.3,shadow:!1})}break}case"railgun":{let b=o??"#38bdf8",x=-s;p([[x*4,-58],[x*24,-52],[x*24,18],[x*4,18]],"#1e293b",2.2),p([[x*4,-10],[-x*26,0],[-x*22,16],[x*4,10]],"#0f172a",2),p(g(Math.min(x*2,x*28),-14,Math.max(x*2,x*28),54,5),"#334155",2.5),p([[x*20,50],[x*28,50],[x*27,152],[x*20,152]],"#475569",2),p([[x*5,50],[x*12,50],[x*12,152],[x*6,152]],"#475569",2),u.save(),u.shadowColor=b,u.shadowBlur=18,v(n,[[x*16,12],[x*16,150]],4.5,b),v(n,[[x*16,54],[x*16,148]],2,"#ffffff");for(let M=0;M<3;M++)n.dot(x*16,4+M*16,3.8,(Math.floor(a*8)+M)%3===0?"#ffffff":b);if(u.restore(),l){E(n,O(x*2,18,6,8,0,10),l,r,{rim:1.3,shadow:!1});for(let M of[8,17])E(n,O(-x*M,5,5.5,8,0,10),l,r,{rim:1.3,shadow:!1})}break}case"escudoEnergia":{let b=o??"#38bdf8",x=-s;p(g(-14,-30,14,6,4),"#1e293b",2.2),n.dot(x*10,-12,5,b);let M=[[x*18,-96],...S([x*34,-52],[x*38,0],[x*34,56],8),[x*18,98],...S([x*24,52],[x*26,0],[x*24,-52],8)];u.save(),u.shadowColor=b,u.shadowBlur=20,u.globalAlpha=.34+.08*Math.sin(a*6),n.poly(M,b,0),u.globalAlpha=.92,v(n,[...M,M[0]],3.6,"#e0f2fe");for(let I of[-58,-28,0,28,58])v(n,O(x*30,I,5,11,0,6),1.8,"#ffffff");u.restore();break}case"manoplaGravidade":{let b=o??"#a855f7";p(g(-17,-38,17,22,6),"#1e293b",2.5),p(g(-14,-14,14,24,5),"#334155",2.2),v(n,[[-12,-26],[12,-26]],3,b),u.save(),u.shadowColor=b,u.shadowBlur=18,n.dot(0,10,6,b),v(n,O(0,42,24,9,Math.sin(a*5)*22,24),3,b),v(n,O(0,42,16,16,-a*90,20),2.2,"#f3e8ff"),n.dot(0,42,5.5,"#ffffff"),u.restore();break}case"orbeQuantico":{let b=o??"#5ef6ff",x=34+Math.sin(a*5)*4;u.save(),u.shadowColor=b,u.shadowBlur=22,v(n,O(0,x,24,9,a*85,24),2.6,b),v(n,O(0,x,24,9,-a*65+60,24),2.6,"#bae6fd"),n.poly(O(0,x,12,12,0,20),"#0f172a",0),v(n,O(0,x,12,12,0,20),2.5,b),n.dot(0,x,5.5,"#ffffff"),u.restore();break}}l&&!["guardaChuva","vassoura","sacola","chaves","manoplaGravidade","escudoEnergia","orbeQuantico"].includes(e)&&(u.save(),Zi.includes(e)&&u.rotate(-i),E(n,O(-s*13,4,7,11,s*20,12),l,r,{rim:1.5}),u.restore()),n.rot=f,u.restore()},Pr=(n,e,t,i,s,r="#9fd8ff")=>{if(s<=.01)return;let o=n.g,[a,l]=n.P(e,t+i*1.1),[c,u]=n.P(e,t-i*.4);o.save(),n.path(O(e,t,i,i,0,48),!0),o.clip();let m=o.createLinearGradient(a,l,c,u);m.addColorStop(0,`rgba(159,216,255,${.26*s})`),m.addColorStop(1,"rgba(159,216,255,0)"),o.globalCompositeOperation="screen",o.fillStyle=m,o.fillRect(-3e3,-3e3,9e3,9e3),o.restore()};var Jr=1;var Kr=3;var is=0,ss=1,rs=2,os=3,as=4,ls=5,cs=6,us=7,$r=0,jr=1,Qr=2;var Is=1,Ls=2,Ds=3,Ns=4,Os=5,Us=6,Fs=7;var eo=300;var to=302;var hs=1e3,Wn=1001,ds=1002;var no=1006;var io=1008;var so=1009;var ro=1023;var mi=2300,fs=2301,Ji=2302,Cr=2303,Rr=2400,Ir=2401,Lr=2402;var ks="",_t="srgb",ps="srgb-linear",ms="linear",fi="srgb";var Xn=2e3,Dr=2001;function Da(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function gs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}var Nr={},gi=null;function oo(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function st(...n){n=oo(n);let e="THREE."+n.shift();if(gi)gi("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=oo(n);let e="THREE."+n.shift();if(gi)gi("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function pi(...n){let e=n.join(" ");e in Nr||(Nr[e]=!0,st(...n))}var Na={[is]:is,[rs]:cs,[as]:as,[os]:ls,[ss]:ss,[cs]:rs,[us]:us,[ls]:os},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nd=Math.PI/180,Oa=180/Math.PI;function Bs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nt[n&255]+nt[n>>8&255]+nt[n>>16&255]+nt[n>>24&255]+"-"+nt[e&255]+nt[e>>8&255]+"-"+nt[e>>16&15|64]+nt[e>>24&255]+"-"+nt[t&63|128]+nt[t>>8&255]+"-"+nt[t>>16&255]+nt[t>>24&255]+nt[i&255]+nt[i>>8&255]+nt[i>>16&255]+nt[i>>24&255]).toLowerCase()}function Se(n,e,t){return Math.max(e,Math.min(t,n))}function Ua(n,e){return(n%e+e)%e}function Ki(n,e,t){return(1-t)*n+t*e}var Et=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Se(this.x,e.x,t.x),this.y=Se(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Se(this.x,e,t),this.y=Se(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Se(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],m=i[s+3],h=r[o+0],d=r[o+1],f=r[o+2],p=r[o+3];if(m!==p||l!==h||c!==d||u!==f){let g=l*h+c*d+u*f+m*p;g<0&&(h=-h,d=-d,f=-f,p=-p,g=-g);let b=1-a;if(g<.9995){let x=Math.acos(g),M=Math.sin(x);b=Math.sin(b*x)/M,a=Math.sin(a*x)/M,l=l*b+h*a,c=c*b+d*a,u=u*b+f*a,m=m*b+p*a}else{l=l*b+h*a,c=c*b+d*a,u=u*b+f*a,m=m*b+p*a;let x=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=x,c*=x,u*=x,m*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],m=r[o],h=r[o+1],d=r[o+2],f=r[o+3];return e[t]=a*f+u*m+l*d-c*h,e[t+1]=l*f+u*h+c*m-a*d,e[t+2]=c*f+u*d+a*h-l*m,e[t+3]=u*f-a*m-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),m=a(r/2),h=l(i/2),d=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=h*u*m+c*d*f,this._y=c*d*m-h*u*f,this._z=c*u*f+h*d*m,this._w=c*u*m-h*d*f;break;case"YXZ":this._x=h*u*m+c*d*f,this._y=c*d*m-h*u*f,this._z=c*u*f-h*d*m,this._w=c*u*m+h*d*f;break;case"ZXY":this._x=h*u*m-c*d*f,this._y=c*d*m+h*u*f,this._z=c*u*f+h*d*m,this._w=c*u*m-h*d*f;break;case"ZYX":this._x=h*u*m-c*d*f,this._y=c*d*m+h*u*f,this._z=c*u*f-h*d*m,this._w=c*u*m+h*d*f;break;case"YZX":this._x=h*u*m+c*d*f,this._y=c*d*m+h*u*f,this._z=c*u*f-h*d*m,this._w=c*u*m-h*d*f;break;case"XZY":this._x=h*u*m-c*d*f,this._y=c*d*m-h*u*f,this._z=c*u*f+h*d*m,this._w=c*u*m+h*d*f;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],m=t[10],h=i+a+m;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>m){let d=2*Math.sqrt(1+i-a-m);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>m){let d=2*Math.sqrt(1+a-i-m);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+m-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Se(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ue=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Or.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Or.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),m=2*(r*i-o*t);return this.x=t+l*c+o*m-a*u,this.y=i+l*u+a*c-r*m,this.z=s+l*m+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Se(this.x,e.x,t.x),this.y=Se(this.y,e.y,t.y),this.z=Se(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Se(this.x,e,t),this.y=Se(this.y,e,t),this.z=Se(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $i.copy(this).projectOnVector(e),this.sub($i)}reflect(e){return this.sub($i.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Se(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$i=new Ue,Or=new qt,be=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],m=i[7],h=i[2],d=i[5],f=i[8],p=s[0],g=s[3],b=s[6],x=s[1],M=s[4],I=s[7],A=s[2],N=s[5],B=s[8];return r[0]=o*p+a*x+l*A,r[3]=o*g+a*M+l*N,r[6]=o*b+a*I+l*B,r[1]=c*p+u*x+m*A,r[4]=c*g+u*M+m*N,r[7]=c*b+u*I+m*B,r[2]=h*p+d*x+f*A,r[5]=h*g+d*M+f*N,r[8]=h*b+d*I+f*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],m=u*o-a*c,h=a*l-u*r,d=c*r-o*l,f=t*m+i*h+s*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/f;return e[0]=m*p,e[1]=(s*c-u*i)*p,e[2]=(a*i-s*o)*p,e[3]=h*p,e[4]=(u*t-s*l)*p,e[5]=(s*r-a*t)*p,e[6]=d*p,e[7]=(i*l-c*t)*p,e[8]=(o*t-i*r)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ji.makeScale(e,t)),this}rotate(e){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ji.makeRotation(-e)),this}translate(e,t){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ji.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ji=new be,Ur=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fr=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fa(){let n={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fi&&(s.r=Ft(s.r),s.g=Ft(s.g),s.b=Ft(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fi&&(s.r=wn(s.r),s.g=wn(s.g),s.b=wn(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ks?ms:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ps]:{primaries:e,whitePoint:i,transfer:ms,toXYZ:Ur,fromXYZ:Fr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:i,transfer:fi,toXYZ:Ur,fromXYZ:Fr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),n}var bt=Fa();function Ft(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xn,bs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xn===void 0&&(xn=gs("canvas")),xn.width=e.width,xn.height=e.height;let s=xn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=xn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ft(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ft(t[i]/255)*255):t[i]=Ft(t[i]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ka=0,_s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ka++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qi(s[o].image)):r.push(Qi(s[o]))}else r=Qi(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Qi(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bs.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var Ba=0,es=new Ue,An=class n extends qn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wn,s=Wn,r=no,o=io,a=ro,l=so,c=n.DEFAULT_ANISOTROPY,u=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ba++}),this.uuid=Bs(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(es).x}get height(){return this.source.getSize(es).y}get depth(){return this.source.getSize(es).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hs:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case ds:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hs:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case ds:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=eo;An.DEFAULT_ANISOTROPY=1;var xs=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],m=l[8],h=l[1],d=l[5],f=l[9],p=l[2],g=l[6],b=l[10];if(Math.abs(u-h)<.01&&Math.abs(m-p)<.01&&Math.abs(f-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(m+p)<.1&&Math.abs(f+g)<.1&&Math.abs(c+d+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,I=(d+1)/2,A=(b+1)/2,N=(u+h)/4,B=(m+p)/4,U=(f+g)/4;return M>I&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=N/i,r=B/i):I>A?I<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),i=N/s,r=U/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=B/r,s=U/r),this.set(i,s,r,t),this}let x=Math.sqrt((g-f)*(g-f)+(m-p)*(m-p)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(g-f)/x,this.y=(m-p)/x,this.z=(h-u)/x,this.w=Math.acos((c+d+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Se(this.x,e.x,t.x),this.y=Se(this.y,e.y,t.y),this.z=Se(this.z,e.z,t.z),this.w=Se(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Se(this.x,e,t),this.y=Se(this.y,e,t),this.z=Se(this.z,e,t),this.w=Se(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var kt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,m,h,d,f,p,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,m,h,d,f,p,g)}set(e,t,i,s,r,o,a,l,c,u,m,h,d,f,p,g){let b=this.elements;return b[0]=e,b[4]=t,b[8]=i,b[12]=s,b[1]=r,b[5]=o,b[9]=a,b[13]=l,b[2]=c,b[6]=u,b[10]=m,b[14]=h,b[3]=d,b[7]=f,b[11]=p,b[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/vn.setFromMatrixColumn(e,0).length(),r=1/vn.setFromMatrixColumn(e,1).length(),o=1/vn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*m,f=a*u,p=a*m;t[0]=l*u,t[4]=-l*m,t[8]=c,t[1]=d+f*c,t[5]=h-p*c,t[9]=-a*l,t[2]=p-h*c,t[6]=f+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*m,f=c*u,p=c*m;t[0]=h+p*a,t[4]=f*a-d,t[8]=o*c,t[1]=o*m,t[5]=o*u,t[9]=-a,t[2]=d*a-f,t[6]=p+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*m,f=c*u,p=c*m;t[0]=h-p*a,t[4]=-o*m,t[8]=f+d*a,t[1]=d+f*a,t[5]=o*u,t[9]=p-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*m,f=a*u,p=a*m;t[0]=l*u,t[4]=f*c-d,t[8]=h*c+p,t[1]=l*m,t[5]=p*c+h,t[9]=d*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,f=a*l,p=a*c;t[0]=l*u,t[4]=p-h*m,t[8]=f*m+d,t[1]=m,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*m+f,t[10]=h-p*m}else if(e.order==="XZY"){let h=o*l,d=o*c,f=a*l,p=a*c;t[0]=l*u,t[4]=-m,t[8]=c*u,t[1]=h*m+p,t[5]=o*u,t[9]=d*m-f,t[2]=f*m-d,t[6]=a*u,t[10]=p*m+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(za,e,Va)}lookAt(e,t,i){let s=this.elements;return ft.subVectors(e,t),ft.lengthSq()===0&&(ft.z=1),ft.normalize(),Wt.crossVectors(i,ft),Wt.lengthSq()===0&&(Math.abs(i.z)===1?ft.x+=1e-4:ft.z+=1e-4,ft.normalize(),Wt.crossVectors(i,ft)),Wt.normalize(),ci.crossVectors(ft,Wt),s[0]=Wt.x,s[4]=ci.x,s[8]=ft.x,s[1]=Wt.y,s[5]=ci.y,s[9]=ft.y,s[2]=Wt.z,s[6]=ci.z,s[10]=ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],m=i[5],h=i[9],d=i[13],f=i[2],p=i[6],g=i[10],b=i[14],x=i[3],M=i[7],I=i[11],A=i[15],N=s[0],B=s[4],U=s[8],k=s[12],P=s[1],G=s[5],Y=s[9],T=s[13],F=s[2],L=s[6],X=s[10],oe=s[14],De=s[3],ae=s[7],ce=s[11],ue=s[15];return r[0]=o*N+a*P+l*F+c*De,r[4]=o*B+a*G+l*L+c*ae,r[8]=o*U+a*Y+l*X+c*ce,r[12]=o*k+a*T+l*oe+c*ue,r[1]=u*N+m*P+h*F+d*De,r[5]=u*B+m*G+h*L+d*ae,r[9]=u*U+m*Y+h*X+d*ce,r[13]=u*k+m*T+h*oe+d*ue,r[2]=f*N+p*P+g*F+b*De,r[6]=f*B+p*G+g*L+b*ae,r[10]=f*U+p*Y+g*X+b*ce,r[14]=f*k+p*T+g*oe+b*ue,r[3]=x*N+M*P+I*F+A*De,r[7]=x*B+M*G+I*L+A*ae,r[11]=x*U+M*Y+I*X+A*ce,r[15]=x*k+M*T+I*oe+A*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],m=e[6],h=e[10],d=e[14],f=e[3],p=e[7],g=e[11],b=e[15],x=l*d-c*h,M=a*d-c*m,I=a*h-l*m,A=o*d-c*u,N=o*h-l*u,B=o*m-a*u;return t*(p*x-g*M+b*I)-i*(f*x-g*A+b*N)+s*(f*M-p*A+b*B)-r*(f*I-p*N+g*B)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],m=e[9],h=e[10],d=e[11],f=e[12],p=e[13],g=e[14],b=e[15],x=t*a-i*o,M=t*l-s*o,I=t*c-r*o,A=i*l-s*a,N=i*c-r*a,B=s*c-r*l,U=u*p-m*f,k=u*g-h*f,P=u*b-d*f,G=m*g-h*p,Y=m*b-d*p,T=h*b-d*g,F=x*T-M*Y+I*G+A*P-N*k+B*U;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/F;return e[0]=(a*T-l*Y+c*G)*L,e[1]=(s*Y-i*T-r*G)*L,e[2]=(p*B-g*N+b*A)*L,e[3]=(h*N-m*B-d*A)*L,e[4]=(l*P-o*T-c*k)*L,e[5]=(t*T-s*P+r*k)*L,e[6]=(g*I-f*B-b*M)*L,e[7]=(u*B-h*I+d*M)*L,e[8]=(o*Y-a*P+c*U)*L,e[9]=(i*P-t*Y-r*U)*L,e[10]=(f*N-p*I+b*x)*L,e[11]=(m*I-u*N-d*x)*L,e[12]=(a*k-o*G-l*U)*L,e[13]=(t*G-i*k+s*U)*L,e[14]=(p*M-f*A-g*x)*L,e[15]=(u*A-m*M+h*x)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,m=a+a,h=r*c,d=r*u,f=r*m,p=o*u,g=o*m,b=a*m,x=l*c,M=l*u,I=l*m,A=i.x,N=i.y,B=i.z;return s[0]=(1-(p+b))*A,s[1]=(d+I)*A,s[2]=(f-M)*A,s[3]=0,s[4]=(d-I)*N,s[5]=(1-(h+b))*N,s[6]=(g+x)*N,s[7]=0,s[8]=(f+M)*B,s[9]=(g-x)*B,s[10]=(1-(h+p))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=vn.set(s[0],s[1],s[2]).length(),a=vn.set(s[4],s[5],s[6]).length(),l=vn.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Tt.copy(this);let c=1/o,u=1/a,m=1/l;return Tt.elements[0]*=c,Tt.elements[1]*=c,Tt.elements[2]*=c,Tt.elements[4]*=u,Tt.elements[5]*=u,Tt.elements[6]*=u,Tt.elements[8]*=m,Tt.elements[9]*=m,Tt.elements[10]*=m,t.setFromRotationMatrix(Tt),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Xn,l=!1){let c=this.elements,u=2*r/(t-e),m=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),f,p;if(l)f=r/(o-r),p=o*r/(o-r);else if(a===Xn)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Dr)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Xn,l=!1){let c=this.elements,u=2/(t-e),m=2/(i-s),h=-(t+e)/(t-e),d=-(i+s)/(i-s),f,p;if(l)f=1/(o-r),p=o/(o-r);else if(a===Xn)f=-2/(o-r),p=-(o+r)/(o-r);else if(a===Dr)f=-1/(o-r),p=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vn=new Ue,Tt=new kt,za=new Ue(0,0,0),Va=new Ue(1,1,1),Wt=new Ue,ci=new Ue,ft=new Ue,kr=new kt,Br=new qt,bi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],m=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kr,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Br.setFromEuler(this),this.setFromQuaternion(Br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var _i=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ga=0,zr=new Ue,Mn=new qt,Ut=new kt,ui=new Ue,Hn=new Ue,Ha=new Ue,Wa=new qt,Vr=new Ue(1,0,0),Gr=new Ue(0,1,0),Hr=new Ue(0,0,1),Wr={type:"added"},Xa={type:"removed"},yn={type:"childadded",child:null},ts={type:"childremoved",child:null},Yn=class n extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ga++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Ue,t=new bi,i=new qt,s=new Ue(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new be}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _i,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.multiply(Mn),this}rotateOnWorldAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.premultiply(Mn),this}rotateX(e){return this.rotateOnAxis(Vr,e)}rotateY(e){return this.rotateOnAxis(Gr,e)}rotateZ(e){return this.rotateOnAxis(Hr,e)}translateOnAxis(e,t){return zr.copy(e).applyQuaternion(this.quaternion),this.position.add(zr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vr,e)}translateY(e){return this.translateOnAxis(Gr,e)}translateZ(e){return this.translateOnAxis(Hr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ut.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ui.copy(e):ui.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Hn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ut.lookAt(Hn,ui,this.up):Ut.lookAt(ui,Hn,this.up),this.quaternion.setFromRotationMatrix(Ut),s&&(Ut.extractRotation(s.matrixWorld),Mn.setFromRotationMatrix(Ut),this.quaternion.premultiply(Mn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wr),yn.child=e,this.dispatchEvent(yn),yn.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xa),ts.child=e,this.dispatchEvent(ts),ts.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ut.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ut.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ut),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wr),yn.child=e,this.dispatchEvent(yn),yn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hn,e,Ha),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hn,Wa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),m=o(e.shapes),h=o(e.skeletons),d=o(e.animations),f=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),m.length>0&&(i.shapes=m),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yn.DEFAULT_UP=new Ue(0,1,0);Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ao={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xt={h:0,s:0,l:0},hi={h:0,s:0,l:0};function ns(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=bt.workingColorSpace){if(e=Ua(e,1),t=Se(t,0,1),i=Se(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ns(o,r,e+1/3),this.g=ns(o,r,e),this.b=ns(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=_t){function i(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let i=ao[e.toLowerCase()];return i!==void 0?this.setHex(i,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ft(e.r),this.g=Ft(e.g),this.b=Ft(e.b),this}copyLinearToSRGB(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return bt.workingToColorSpace(it.copy(this),e),Math.round(Se(it.r*255,0,255))*65536+Math.round(Se(it.g*255,0,255))*256+Math.round(Se(it.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(it.copy(this),t);let i=it.r,s=it.g,r=it.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=u<=.5?m/(o+a):m/(2-o-a),o){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(it.copy(this),t),e.r=it.r,e.g=it.g,e.b=it.b,e}getStyle(e=_t){bt.workingToColorSpace(it.copy(this),e);let t=it.r,i=it.g,s=it.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Xt),this.setHSL(Xt.h+e,Xt.s+t,Xt.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xt),e.getHSL(hi);let i=Ki(Xt.h,hi.h,t),s=Ki(Xt.s,hi.s,t),r=Ki(Xt.l,hi.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},it=new Ke;Ke.NAMES=ao;function lo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Xr(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Xr(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function at(n){let e={};for(let t=0;t<n.length;t++){let i=lo(n[t]);for(let s in i)e[s]=i[s]}return e}function Xr(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sn(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function di(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vs=class extends rn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rr,endingEnd:Rr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ir:r=e,a=2*t-i;break;case Lr:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ir:o=e,l=2*i-t;break;case Lr:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,d=this._weightNext,f=(i-t)/(s-t),p=f*f,g=p*f,b=-h*g+2*h*p-h*f,x=(1+h)*g+(-1.5-2*h)*p+(-.5+h)*f+1,M=(-1-d)*g+(1.5+d)*p+.5*f,I=d*g-d*p;for(let A=0;A!==a;++A)r[A]=b*o[u+A]+x*o[c+A]+M*o[l+A]+I*o[m+A];return r}},Ms=class extends rn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),m=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*m+o[l+h]*u;return r}},ys=class extends rn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ss=class extends rn{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,m=this.outTangents;if(!u||!m){let f=(i-t)/(s-t),p=1-f;for(let g=0;g!==a;++g)r[g]=o[c+g]*p+o[l+g]*f;return r}let h=a*2,d=e-1;for(let f=0;f!==a;++f){let p=o[c+f],g=o[l+f],b=d*h+f*2,x=m[b],M=m[b+1],I=e*h+f*2,A=u[I],N=u[I+1],B=Ya(i,t,x,A,s);r[f]=co(B,p,M,N,g)}return r}};function co(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function qa(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Ya(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=co(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=qa(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xt=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sn(t,this.TimeBufferType),this.values=Sn(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sn(e.times,Array),values:Sn(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),di(e.settings)&&(i.settings={inTangents:Sn(e.settings.inTangents,Array),outTangents:Sn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ys(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ms(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ss(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mi:t=this.InterpolantFactoryMethodDiscrete;break;case fs:t=this.InterpolantFactoryMethodLinear;break;case Ji:t=this.InterpolantFactoryMethodSmooth;break;case Cr:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return st("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mi;case this.InterpolantFactoryMethodLinear:return fs;case this.InterpolantFactoryMethodSmooth:return Ji;case this.InterpolantFactoryMethodBezier:return Cr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;di(this.settings)&&(qr(this.settings.inTangents,e),qr(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;di(this.settings)&&(Yr(this.settings.inTangents,e),Yr(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Da(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ji,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let m=a*i,h=m-i,d=m+i;for(let f=0;f!==i;++f){let p=t[m+f];if(p!==t[h+f]||p!==t[d+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let m=a*i,h=o*i;for(let d=0;d!==i;++d)t[h+d]=t[m+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,di(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qr(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Yr(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}xt.prototype.ValueTypeName="";xt.prototype.TimeBufferType=Float32Array;xt.prototype.ValueBufferType=Float32Array;xt.prototype.DefaultInterpolation=fs;var on=class extends xt{constructor(e,t,i){super(e,t,i)}};on.prototype.ValueTypeName="bool";on.prototype.ValueBufferType=Array;on.prototype.DefaultInterpolation=mi;on.prototype.InterpolantFactoryMethodLinear=void 0;on.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends xt{constructor(e,t,i,s){super(e,t,i,s)}};ws.prototype.ValueTypeName="color";var As=class extends xt{constructor(e,t,i,s){super(e,t,i,s)}};As.prototype.ValueTypeName="number";var Ts=class extends rn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)qt.slerpFlat(r,0,o,c-a,o,c,l);return r}},xi=class extends xt{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ts(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var an=class extends xt{constructor(e,t,i){super(e,t,i)}};an.prototype.ValueTypeName="string";an.prototype.ValueBufferType=Array;an.prototype.DefaultInterpolation=mi;an.prototype.InterpolantFactoryMethodLinear=void 0;an.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends xt{constructor(e,t,i,s){super(e,t,i,s)}};Es.prototype.ValueTypeName="vector";var Ps=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,h=c.length;m<h;m+=2){let d=c[m],f=c[m+1];if(d.global&&(d.lastIndex=0),d.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Za=new Ps,Cs=class{constructor(e){this.manager=e!==void 0?e:Za,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs="\\[\\]\\.:\\/",Ja=new RegExp("["+zs+"]","g"),Vs="[^"+zs+"]",Ka="[^"+zs.replace("\\.","")+"]",$a=/((?:WC+[\/:])*)/.source.replace("WC",Vs),ja=/(WCOD+)?/.source.replace("WCOD",Ka),Qa=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vs),el=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vs),tl=new RegExp("^"+$a+ja+Qa+el+"$"),nl=["material","materials","bones","map"],Rs=class{constructor(e,t,i){let s=i||ze.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ze=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ja,"")}static parseTrackName(e){let t=tl.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);nl.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Rs;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Od=new Float32Array(1);var Zr=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var il=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sl=`#ifdef USE_ALPHAHASH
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
#endif`,rl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ol=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,al=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ll=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cl=`#ifdef USE_AOMAP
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
#endif`,ul=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hl=`#ifdef USE_BATCHING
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
#endif`,dl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ml=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gl=`#ifdef USE_IRIDESCENCE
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
#endif`,bl=`#ifdef USE_BUMPMAP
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
#endif`,_l=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ml=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Al=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tl=`#define PI 3.141592653589793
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
} // validated`,El=`vec3 transformedNormal = objectNormal;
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
#endif`,Pl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Il=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ll="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nl=`#ifdef USE_ENVMAP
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
#endif`,Ol=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ul=`#ifdef USE_ENVMAP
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
#endif`,Fl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kl=`#ifdef USE_ENVMAP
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
#endif`,Bl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hl=`#ifdef USE_GRADIENTMAP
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
}`,Wl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ql=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yl=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zl=`#ifdef USE_ENVMAP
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
#endif`,Jl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$l=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ql=`PhysicalMaterial material;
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
#endif`,ec=`uniform sampler2D dfgLUT;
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
}`,tc=`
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
#endif`,nc=`#if defined( RE_IndirectDiffuse )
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
#endif`,ic=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sc=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ac=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dc=`#if defined( USE_POINTS_UV )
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
#endif`,fc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gc=`#if defined( USE_MORPHCOLORS )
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
#endif`,bc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_c=`#ifdef USE_MORPHTARGETS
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
#endif`,xc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ac=`#ifdef USE_NORMALMAP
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
#endif`,Tc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ec=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ic=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vc=`float getShadowMask() {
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
}`,Gc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hc=`#ifdef USE_SKINNING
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
#endif`,Wc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xc=`#ifdef USE_SKINNING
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
#endif`,qc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kc=`#ifdef USE_TRANSMISSION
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
#endif`,$c=`#ifdef USE_TRANSMISSION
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
#endif`,jc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iu=`uniform sampler2D t2D;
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
}`,su=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ru=`uniform float backgroundBlurriness;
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
}`,ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,au=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lu=`#include <common>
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
}`,cu=`#if DEPTH_PACKING == 3200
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
}`,uu=`#define DISTANCE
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
}`,hu=`#define DISTANCE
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
}`,du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pu=`uniform float scale;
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
}`,mu=`uniform vec3 diffuse;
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
}`,gu=`#include <common>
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
}`,bu=`uniform vec3 diffuse;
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
}`,_u=`#define LAMBERT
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
}`,xu=`#define LAMBERT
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
}`,vu=`#define MATCAP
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
}`,Mu=`#define MATCAP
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
}`,yu=`#define NORMAL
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
}`,Su=`#define NORMAL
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
}`,wu=`#define PHONG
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
}`,Au=`#define PHONG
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
}`,Tu=`#define STANDARD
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
}`,Eu=`#define STANDARD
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
}`,Pu=`#define TOON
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
}`,Cu=`#define TOON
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
}`,Ru=`uniform float size;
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
}`,Iu=`uniform vec3 diffuse;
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
}`,Lu=`#include <common>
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
}`,Du=`uniform vec3 color;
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
}`,Nu=`uniform float rotation;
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
}`,Ou=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:il,alphahash_pars_fragment:sl,alphamap_fragment:rl,alphamap_pars_fragment:ol,alphatest_fragment:al,alphatest_pars_fragment:ll,aomap_fragment:cl,aomap_pars_fragment:ul,batching_pars_vertex:hl,batching_vertex:dl,begin_vertex:fl,beginnormal_vertex:pl,bsdfs:ml,iridescence_fragment:gl,bumpmap_pars_fragment:bl,clipping_planes_fragment:_l,clipping_planes_pars_fragment:xl,clipping_planes_pars_vertex:vl,clipping_planes_vertex:Ml,color_fragment:yl,color_pars_fragment:Sl,color_pars_vertex:wl,color_vertex:Al,common:Tl,defaultnormal_vertex:El,displacementmap_pars_vertex:Pl,displacementmap_vertex:Cl,emissivemap_fragment:Rl,emissivemap_pars_fragment:Il,colorspace_fragment:Ll,colorspace_pars_fragment:Dl,envmap_fragment:Nl,envmap_common_pars_fragment:Ol,envmap_pars_fragment:Ul,envmap_pars_vertex:Fl,envmap_physical_pars_fragment:Zl,envmap_vertex:kl,fog_vertex:Bl,fog_pars_vertex:zl,fog_fragment:Vl,fog_pars_fragment:Gl,gradientmap_pars_fragment:Hl,lightmap_pars_fragment:Wl,lights_lambert_fragment:Xl,lights_lambert_pars_fragment:ql,lights_pars_begin:Yl,lights_toon_fragment:Jl,lights_toon_pars_fragment:Kl,lights_phong_fragment:$l,lights_phong_pars_fragment:jl,lights_physical_fragment:Ql,lights_physical_pars_fragment:ec,lights_fragment_begin:tc,lights_fragment_maps:nc,lights_fragment_end:ic,lightprobes_pars_fragment:sc,logdepthbuf_fragment:rc,logdepthbuf_pars_fragment:oc,logdepthbuf_pars_vertex:ac,logdepthbuf_vertex:lc,map_fragment:cc,map_pars_fragment:uc,map_particle_fragment:hc,map_particle_pars_fragment:dc,metalnessmap_fragment:fc,metalnessmap_pars_fragment:pc,morphinstance_vertex:mc,morphcolor_vertex:gc,morphnormal_vertex:bc,morphtarget_pars_vertex:_c,morphtarget_vertex:xc,normal_fragment_begin:vc,normal_fragment_maps:Mc,normal_pars_fragment:yc,normal_pars_vertex:Sc,normal_vertex:wc,normalmap_pars_fragment:Ac,clearcoat_normal_fragment_begin:Tc,clearcoat_normal_fragment_maps:Ec,clearcoat_pars_fragment:Pc,iridescence_pars_fragment:Cc,opaque_fragment:Rc,packing:Ic,premultiplied_alpha_fragment:Lc,project_vertex:Dc,dithering_fragment:Nc,dithering_pars_fragment:Oc,roughnessmap_fragment:Uc,roughnessmap_pars_fragment:Fc,shadowmap_pars_fragment:kc,shadowmap_pars_vertex:Bc,shadowmap_vertex:zc,shadowmask_pars_fragment:Vc,skinbase_vertex:Gc,skinning_pars_vertex:Hc,skinning_vertex:Wc,skinnormal_vertex:Xc,specularmap_fragment:qc,specularmap_pars_fragment:Yc,tonemapping_fragment:Zc,tonemapping_pars_fragment:Jc,transmission_fragment:Kc,transmission_pars_fragment:$c,uv_pars_fragment:jc,uv_pars_vertex:Qc,uv_vertex:eu,worldpos_vertex:tu,background_vert:nu,background_frag:iu,backgroundCube_vert:su,backgroundCube_frag:ru,cube_vert:ou,cube_frag:au,depth_vert:lu,depth_frag:cu,distance_vert:uu,distance_frag:hu,equirect_vert:du,equirect_frag:fu,linedashed_vert:pu,linedashed_frag:mu,meshbasic_vert:gu,meshbasic_frag:bu,meshlambert_vert:_u,meshlambert_frag:xu,meshmatcap_vert:vu,meshmatcap_frag:Mu,meshnormal_vert:yu,meshnormal_frag:Su,meshphong_vert:wu,meshphong_frag:Au,meshphysical_vert:Tu,meshphysical_frag:Eu,meshtoon_vert:Pu,meshtoon_frag:Cu,points_vert:Ru,points_frag:Iu,shadow_vert:Lu,shadow_frag:Du,sprite_vert:Nu,sprite_frag:Ou},ee={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},uo={basic:{uniforms:at([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:at([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:at([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:at([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:at([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:at([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:at([ee.points,ee.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:at([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:at([ee.common,ee.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:at([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:at([ee.sprite,ee.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:at([ee.common,ee.displacementmap,{referencePosition:{value:new Ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:at([ee.lights,ee.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};uo.physical={uniforms:at([uo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Uu=new be;Uu.set(-1,0,0,0,1,0,0,0,1);var y0={[Is]:"LINEAR_TONE_MAPPING",[Ls]:"REINHARD_TONE_MAPPING",[Ds]:"CINEON_TONE_MAPPING",[Ns]:"ACES_FILMIC_TONE_MAPPING",[Us]:"AGX_TONE_MAPPING",[Fs]:"NEUTRAL_TONE_MAPPING",[Os]:"CUSTOM_TONE_MAPPING"};var S0=new Float32Array(16),w0=new Float32Array(9),A0=new Float32Array(4);var T0={[Is]:"Linear",[Ls]:"Reinhard",[Ds]:"Cineon",[Ns]:"ACESFilmic",[Us]:"AgX",[Fs]:"Neutral",[Os]:"Custom"};var E0={[Jr]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};var P0={[to]:"ENVMAP_MODE_REFRACTION"};var C0={[$r]:"ENVMAP_BLENDING_MULTIPLY",[jr]:"ENVMAP_BLENDING_MIX",[Qr]:"ENVMAP_BLENDING_ADD"};var Fu=new be;Fu.set(-1,0,0,0,1,0,0,0,1);var R0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var ln=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Hs=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Pt=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],po=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Ws=n=>Math.sqrt(po(n,n)),ku=n=>{let e=Ws(n)||1;return Pt(n,1/e)},fo=(n,e,t)=>[D(n[0],e[0],t),D(n[1],e[1],t),D(n[2],e[2],t)];var Bu=(n,e,t)=>{let i=t.R,s=t.hy;switch(n){case"rosto":return[e*.62*i,s+.3*i,.55*i];case"olhos":return[e*.3*i,s+.22*i,.95*i];case"boca":return[e*.16*i,s+.56*i,.98*i];case"queixo":return[e*.05*i,s+1.08*i,.6*i];case"testa":return[e*.2*i,s-.5*i,.85*i];case"cabeca":return[e*.72*i,s-.72*i,-.05*i];case"nuca":return[e*.35*i,s-.05*i,-.98*i];case"orelha":return[e*1.02*i,s+.05*i,0];case"peito":return[e*10,t.shY+64,70];case"coracao":return[-e*34,t.shY+70,72];case"barriga":return[e*36,t.waistY-6,70];case"quadril":return[e*(t.HW+4),t.hipY-22,6];case"bolso":return[e*(t.HW-6),t.hipY+30,34];case"frente":return[e*26,t.shY+104,120];case"costas":return[e*20,t.waistY+16,-74];case"ombroOposto":return[-e*t.ombroX*.9,t.shY+26,52]}},zu=(n,e)=>{switch(n){case"cabeca":case"nuca":case"orelha":return[e,.15,-.35];case"testa":case"olhos":case"rosto":case"boca":case"queixo":return[e*.3,1,.55];case"quadril":case"costas":return[e,.35,-.6];case"coracao":case"ombroOposto":return[e*.5,1,.2];default:return[e*.65,1,-.45]}},Xs=(n,e,t,i,s)=>{let r=Hs(e,n),o=Ws(r),a=Z(o,Math.abs(t-i)+1,(t+i)*.995),l=o>1e-6?Pt(r,1/o):[0,1,0],c=(t*t-i*i+a*a)/(2*a),u=Math.sqrt(Math.max(0,t*t-c*c)),m=Hs(s,Pt(l,po(s,l)));Ws(m)<1e-6&&(m=[0,0,1]),m=ku(m);let h=ln(ln(n,Pt(l,c)),Pt(m,u)),d=ln(n,Pt(l,a));return{E:h,W:d}},vi=(n,e,t)=>[n*Math.sin(se(e))*Math.cos(se(t)),Math.cos(se(e))*Math.cos(se(t)),Math.sin(se(t))],Gs=(n,e)=>{let t=Math.cos(e.psi),i=Math.sin(e.psi);return{p:[e.eixo(n[1])+n[0]*t+n[2]*i,n[1]],d:-n[0]*i+n[2]*t}},mo=(n,e,t,i,s,r)=>{let o=[n*r.ombroX,r.ombroY,r.ombroZ],a=t??[0,0];if(!t){let p=vi(n,e[0],0),g=vi(n,e[0]+e[1],0),b=ln(ln(o,Pt(p,r.braco)),Pt(g,r.antebraco));b[1]>r.shY-20&&b[1]<r.hipY+40&&Math.abs(b[0])<r.ombroX+4&&e[1]<-30&&(a=[26,6])}let l=vi(n,e[0],a[0]),c=vi(n,e[0]+e[1],a[1]),u=ln(o,Pt(l,r.braco)),m=ln(u,Pt(c,r.antebraco));if(i&&s>.001){let p=Bu(i.em,n,r),g=[p[0]+n*(i.dx??0),p[1]+(i.dy??0),p[2]+(i.dz??0)],b=Xs(o,fo(m,g,Z(s,0,1)),r.braco,r.antebraco,fo(Hs(u,o),Pt(zu(i.em,n),60),Z(s,0,1)));u=b.E,m=b.W}let h=Gs(o,r),d=Gs(u,r),f=Gs(m,r);return{S:h.p,E:d.p,W:f.p,dS:h.d,dE:d.d,dW:f.d,S3:o,E3:u,W3:m}},go=(n,e,t,i,s)=>{let a=Math.hypot(n.W[0]-s[0],n.W[1]-s[1])<i.R*1.4&&(n.dW>.18*i.R||n.W[1]<i.hy-.78*i.R),l=e!==t?n.dE<-60?0:1:Math.max(n.dE,n.dS)>-26?1:0,c=a?2:e!==t?n.dW<-40?0:1:n.dW>-26||n.dE>-6?1:0;return{cima:l,baixo:c}};var qs=1.45,Zn=(n,e,t)=>[D(n.cx+n.s*e,n.cx+n.h*(n.meia+62),n.at),t],Tn=(n,e=0)=>[D(n.S[0]-n.s*34,n.cx+n.h*(n.meia+74),n.at),n.S[1]+n.braco*.8+e],Vu=(n,e)=>Z((Math.abs(n)-Math.PI/2)*-e,-.5,.5)*.5,It={xicara:{nome:"gancho na al\xE7a: dois dedos na al\xE7a, polegar em cima",dedos:[.95,.95,1,1],polegar:.8,frente:26,dx:33,dy:4,postura:n=>Tn(n)},copo:{nome:"cilindro: quatro dedos de um lado, polegar do outro",dedos:[.72,.76,.8,.84],polegar:.75,frente:32,dy:-6,postura:n=>Tn(n)},garrafa:{nome:"cilindro, perto do ombro da garrafa",dedos:[.76,.8,.84,.88],polegar:.8,frente:32,dy:18,ang:(n,e)=>Vu(n,e),postura:n=>Tn(n,8)},celular:{nome:"base do aparelho na palma, dedos na borda, polegar livre na tela",dedos:[.5,.56,.62,.7],polegar:.25,frente:34,dy:-24,ang:(n,e,t,i)=>-e*.1*(1-i.at)+i.h*.3*i.at,postura:n=>Zn(n,34,n.shY+100)},livro:{nome:"aberto: a m\xE3o apoia a lombada por baixo, polegar na dobra",dedos:[.12,.1,.14,.3],polegar:.6,frente:30,dy:-40,ang:(n,e,t,i)=>i.h*.22*i.at,postura:n=>Zn(n,44,n.shY+138),outra:n=>[-n.s*24*(1-n.at),26]},sacola:{nome:"gancho: dedos dobrados na al\xE7a, bra\xE7o reto, peso para baixo",dedos:[.96,.96,.96,.96],polegar:.7,palma:"corpo",frente:42,dy:10},chaves:{nome:"pin\xE7a lateral: a chave entre o polegar e o lado do indicador",dedos:[.82,.95,1,1],polegar:.75,frente:44,dy:-8,postura:n=>Tn(n)},caneta:{nome:"trip\xE9: polegar, indicador e m\xE9dio; anelar e mindinho recolhidos",dedos:[.5,.62,.9,.95],polegar:.75,frente:46,dy:-18,ang:(n,e)=>e*.62,postura:n=>Tn(n,10)},microfone:{nome:"no meio do cabo, longe da tela, inclinado para a boca",dedos:[.86,.9,.94,.96],polegar:.85,frente:32,ang:(n,e,t,i)=>{let s=[i.cab[0]+i.h*i.R*.5*i.at,i.cab[1]+i.R*.56];return Z(Math.atan2(t[0]-s[0],t[1]-s[1]),-.75,.75)},postura:n=>[D(n.cab[0]+n.s*74,n.cab[0]+n.h*(n.R+62),n.at),n.cab[1]+n.R*D(2.3,1.95,n.at)]},folha:{nome:"pin\xE7a na borda: polegar na frente, dedos esticados atr\xE1s",dedos:[.22,.26,.34,.45],polegar:.55,frente:40,dx:-8,dy:-48,ang:(n,e,t,i)=>i.h*.22*i.at,postura:n=>Zn(n,50,n.shY+152),outra:n=>[-n.s*24*(1-n.at),62]},pao:{nome:"embaixo e em volta, perto da boca",dedos:[.55,.6,.64,.7],polegar:.5,frente:46,dy:-8,postura:n=>Zn(n,46,n.shY+64)},moeda:{nome:"pin\xE7a de ponta: s\xF3 polegar e indicador",dedos:[.5,.34,.3,.34],polegar:.8,frente:56,dy:-14,postura:n=>Tn(n,-20)},guardaChuva:{nome:"cilindro na altura do peito, cabo de p\xE9 ao lado da cabe\xE7a, pano por cima dela",dedos:[.92,.95,.97,1],polegar:.9,frente:30,ang:(n,e,t,i)=>Z((t[0]-i.cab[0])/560,-.2,.2),postura:n=>[D(n.S[0]+n.s*14,n.cab[0]+n.h*(n.R+34),n.at),n.shY+84]},controle:{nome:"duas m\xE3os nas pontas, polegares em cima",dedos:[.72,.8,.86,.9],polegar:.35,frente:34,dx:40,dy:0,postura:n=>Zn(n,62,n.shY+150),outra:n=>[-n.s*34*(1-n.at),2]},lupa:{nome:"cabo na m\xE3o e indicador esticado, lente na altura do olho",dedos:[.45,.88,.94,.97],polegar:.75,frente:32,dy:12,ang:(n,e)=>-e*.28,postura:n=>[D(n.cx+n.s*64,n.cx+n.h*(n.meia+96),n.at),n.shY+D(138,96,n.at)]},vassoura:{nome:"duas m\xE3os no cabo: uma perto da ponta, a outra uns 40 cm abaixo",dedos:[.93,.95,.97,1],polegar:.9,frente:30,ang:(n,e,t,i)=>{let s=D(i.cx+i.s*168,i.cx+i.h*215,i.at);return Math.atan2(s-t[0],i.chao-t[1])},postura:n=>[D(n.cx+n.s*52,n.cx+n.h*(n.meia+36),n.at),n.shY+82],outra:()=>[0,92]}},bo=n=>!!n&&!!It[n]?.postura,Mi=(n,e)=>e.at>.3?n*e.h<-.6?-e.h:e.h:Math.abs(n)>.12?Math.sign(n):-e.s,Jn=(n,e,t,i)=>{let s=It[n],r=J(e,s.frente,t),o=Math.sin(t),a=Mi(o,i),l=[r[0]+(s.dx??0)*a,r[1]+(s.dy??0)];return{C:l,ang:s.ang?s.ang(t,a,l,i):0}},Ys=(n,e,t)=>{let i=Math.cos(e),s=Math.sin(e),r=t[0]*qs,o=t[1]*qs;return[n[0]+r*i+o*s,n[1]+o*i-r*s]},Zs=(n,e,t,i,s,r,o={})=>{let a=o.at??0,l=(p,g)=>Ys(t,i,[p,g]),c=p=>p.map(([g,b])=>l(g,b)),u=D(1,.3,a);if(e==="celular"){let p=13*u+2,g=(x,M,I)=>O(x,M,Math.min(6,p*.6),6,0,5,I,I+90),b=p-Math.min(6,p*.6);if(E(n,c([...g(b,-24,270),...g(b,24,0),...g(-b,24,90),...g(-b,-24,180)]),o.cor??"#2b2f3a",r,{rim:3}),a<.6){let x=l(-s*(b-3),-22);n.poly(O(x[0],x[1],7*u,7),"#0d1017",0),n.poly(O(x[0],x[1],3*u,3),"#7fb6e6",0)}return}if(e==="livro"){let p=o.cor??"#c5283d",g=40*D(1,.42,a),b=5*(1-a)+3;for(let x of[-1,1])E(n,c([[0,-30],[x*g,-30-b],[x*g,28-b],[0,30]]),x>0?p:H(p,[.9,.88,.92]),r,{rim:2.5});for(let x of[-1,1])v(n,c([[x*3,-31],[x*(g-1),-32-b]]),4,"#f8f4ea");v(n,c([[0,-30],[0,30]]),5,H(p,[.66,.6,.68])),a<.5&&v(n,c([[s*12,-14],[s*30,-15]]),3.5,"#f8e2b0");return}if(e==="folha"){let p=32*D(1,.4,a);E(n,c([[-p,-42],[p,-42],[p,42],[-p,42]]),o.cor??"#fbf8f0",r,{rim:2});for(let g=0;g<4;g++)v(n,c([[-p*.7,-26+g*13],[p*(g===3?.1:.7),-26+g*13]]),2,"#b9c0cc");return}if(e==="xicara"){let p=o.cor??"#f4f1ea";v(n,c(O(-s*21,-8,11,12,0,24)),7,H(p,[.78,.78,.86])),v(n,c(O(-s*21,-8,11,12,0,24)),4,H(p,[.93,.93,.96])),E(n,c([[-19,-26],[19,-26],[17,10],...S([14,15],[0,18],[-14,15],4),[-17,10]]),p,r,{rim:2.5}),n.poly(c(O(0,-26,19,4.5)),"#5a3420",0);for(let g=0;g<2;g++){let b=((o.fase??0)*.7+g/2)%1;n.g.save(),n.g.globalAlpha=.5*(1-b),v(n,c(S([-4+g*8,-32-b*30],[2+g*8,-42-b*30],[-4+g*8,-52-b*30],5)),4,"#ffffff"),n.g.restore()}return}if(e==="chaves"){let p=(b,x)=>{let M=l(...b),I=l(...x);v(n,[M,I],6,"#b98a1e"),v(n,[M,I],3.4,"#e6bd4a")},g=Math.sin((o.fase??0)*6)*3;p([-s*6,0],[s*22,0]),p([s*14,1],[s*14,6]),p([s*20,1],[s*20,6]),v(n,c(O(-s*8,9,8,8,0,18)),3.4,"#8a93a3"),p([-s*11,16],[-s*14+g,38]),p([-s*6,16],[-s*2+g,36]);return}if(e==="vassoura"){let p=o.chao?(o.chao-t[1])/(qs*Math.max(.4,Math.cos(i))):170,g=p-44;v(n,c([[0,-34],[0,g+6]]),11,"#8a5a2e"),v(n,c([[-1,-34],[-1,g+6]]),5,"#b98350"),E(n,c([[-12,g],[12,g],[26,p],[-26,p]]),o.cor??"#e9c46a",r,{rim:2.5}),v(n,c([[-14,g+7],[14,g+7]]),4,"#c5283d");for(let b=-2;b<=2;b++)v(n,c([[b*5,g+12],[b*10,p-3]]),2,"#b8933a");return}if(e==="guardaChuva"){let p=o.cor??"#c5283d";v(n,c([[0,14],[0,-226]]),8,"#3b3f52"),v(n,c(S([0,14],[0,30],[-s*12,28],6)),9,"#8a5a2e"),E(n,c([[-96,-196],...S([-64,-252],[0,-270],[64,-252],12),[96,-196],...S([64,-206],[48,-192],[32,-206],3),...S([16,-196],[0,-208],[-16,-196],3),...S([-32,-206],[-48,-192],[-64,-206],3)]),p,r,{rim:4});for(let g of[-32,0,32])v(n,c(S([g,-203],[g*.8,-238],[0,-262],6)),2.5,H(p,[.72,.68,.76]));return}let m=n,[h,d]=n.P(t[0],t[1]),f=m.rot;m.rot=null,n.g.save(),n.g.translate(h,d),n.g.rotate(-i),n.g.translate(-h,-d),Gn(n,e,[h,d-22],0,-s,r,o.cor,o.fase??0),n.g.restore(),m.rot=f};var Fe=.00205;var yi={x:0,y:0,z:0,giro:0,torcao:0,frente:0,lado:0,cabGiro:0,cabFrente:0,cabLado:0,lx:24,ly:-274,lz:18,rx:24,ry:-274,rz:18,lPunho:.3,rPunho:.3,lPalma:0,rPalma:0,lAponta:0,rAponta:0,lTam:1,rTam:1,lQuebra:0,rQuebra:0,peL:0,peR:0,lAbre:46,rAbre:46,lFrente:0,rFrente:0,lSobe:0,rSobe:0,pisca:0,olho:1,olhaX:0,olhaY:0,sobrDentro:0,sobrFora:0,sobrSobe:-3,sorriso:.6,boca:0,dentes:0},cn=n=>n*n*(3-2*n);var un=n=>{let e=[...n].sort((s,r)=>s[0]-r[0]||s[1]-r[1]),t=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),i=s=>{let r=[];for(let o of s){for(;r.length>1&&t(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return r.pop(),r};return[...i(e),...i(e.reverse())]},hn=(n,e,t,i,s=28)=>Array.from({length:s},(r,o)=>[n+Math.cos(o/s*2*Math.PI)*t,e+Math.sin(o/s*2*Math.PI)*i]);var Gu=(n,e)=>{let t=Math.abs(n),i=(s,r)=>r*(1-Math.abs((n/s%2+2)%2-1));return e==="cachos"?t<52?30:t<78?D(30,-6,cn((t-52)/26)):t<112?D(-6,-36,cn((t-92)/20<0?0:(t-92)/20)):-40:e==="coque"?t<60?D(40,26,(t/60)**2):t<84?D(26,-6,cn((t-60)/24)):t<104?-4:t<124?D(-4,-34,cn((t-104)/20)):-36:t<58?27+i(17,11):t<70?D(27,-4,cn((t-58)/12)):t<84?D(-4,-22,(t-70)/14):t<100?D(-22,-6,cn((t-84)/16)):t<116?D(-6,-44,cn((t-100)/16)):-46-i(13,8)},q0=(()=>{let e=[];for(let t=0;t<135;t++){let i=1-(t+.5)/135*2,s=t*137.508%360-180,r=Math.asin(i)*180/Math.PI,o=Math.abs(Math.sin(t*12.9898)*43758.5453)%1;r>=Gu(s,"cachos")+(Math.abs(s)<60?13:5)&&e.push({la:r,lo:s,r:15.5+4.5*o,v:o*360})}return e})();var dn=(n=0,e=0,t=0)=>new Ue(n,e,t);var pt=(n,e)=>{let t=Math.cos(n.luz),i=Math.sin(n.luz),s=[],r=[],o=[];for(let a of e){let l=a.map(([c,u])=>[n.pj(c),u]);for(let c=0;c<l.length-1;c++){let u=(m,h)=>un([l[c],l[c+1]].flatMap(([d,f])=>hn(d.x+t*h*f*d.k,d.y+i*h*f*d.k,f*m*d.k,f*m*d.k,18)));s.push(u(1,0)),r.push(u(.9,.34)),o.push(u(.34,.52))}}return{pol:s,claro:r,brilho:o}},Ct=n=>{let e=new Path2D;for(let t of n)t.forEach(([i,s],r)=>r?e.lineTo(i,s):e.moveTo(i,s)),e.closePath();return e},zt=(n,e,t,i,s)=>{let r=n.g.createRadialGradient(e.x,e.y,t*e.k,e.x,e.y,i*e.k);return r.addColorStop(0,s+"00"),r.addColorStop(1,s+"ff"),r},Bt=(n,e,t={})=>{let{g:i,K:s}=n,r=(t.fio??2.6)*s,o=Ct(e.flatMap(a=>a.pol));i.save(),i.lineJoin="round",i.lineCap="round",t.sombra!==!1&&(i.save(),i.shadowColor="rgba(14,10,30,0.34)",i.shadowBlur=11,i.shadowOffsetY=6,i.fillStyle=Xe(e[0].cor),i.fill(o),i.restore());for(let a of e)i.strokeStyle=a.fio0??(t.parte?a.some:void 0)??Xe(a.cor),i.lineWidth=r*2,i.stroke(Ct(a.pol));e.sort((a,l)=>l.d-a.d).forEach((a,l)=>{let c=Ct(a.pol);l&&(i.strokeStyle=a.some??Xe(a.cor),i.lineWidth=r*1.7*(a.fio??1),i.stroke(c)),i.fillStyle=ot(a.cor),i.fill(c),i.save(),i.clip(c),i.fillStyle=a.cor,i.fill(Ct(a.claro)),i.globalAlpha=.2,i.fillStyle=He(a.cor,"#fff3df",.75),i.fill(Ct(a.brilho)),i.globalAlpha=1,i.fillStyle=bn(i),i.fill(c),a.enfeite?.(),i.restore(),a.depois?.()}),i.restore()},En=(n,e,t)=>{let i=pt(n,[e]),s=pt(n,[t]);return{pol:i.pol,claro:[...i.claro,...s.claro],brilho:[...i.brilho,...s.brilho]}},te=(n,e,t,i,s=0)=>{let r=n.clone().lerp(e,t);return i?r.addScaledVector(i,s*Fe):r},ke=(n,e)=>{let t=n.pj(e);return[t.x,t.y]},Hu=[39,43,40,32],Js=(n,e,t,i,s,r,o,a,l={})=>{let c=e.anat.musculo??.4,u=s?1:-1,m=e.anat.fem?.88:1,h=i.ombro[s],d=i.cotovelo[s],f=i.punho[s],p=(s?t.rTam:t.lTam)*(e.anat.fem?1:1.06),g=d.clone().sub(h.clone().lerp(f,.5));g.lengthSq()<1e-7&&g.copy(i.peito.Z).negate(),g.normalize();let b=(p-1)*.5+1,x=n.pj(h).d,M=n.pj(d).d,I=n.pj(f).d,A=n.cor(r,(x+M)/2,!o),N=n.cor(r,(M+I)/2,!o),B=Xe(N),U=(me,Ee)=>(me+Ee*c)*m,k=[o?[te(h,d,0),U(22,8)]:[te(h,d,.1),U(18,6)],[te(h,d,.2,g,1),U(23,8)],[te(h,d,.48,g,-3*c),U(20,8)],[te(h,d,.78),U(16.5,4)],[d.clone(),U(16,2.5)]],P=[[d.clone(),U(16,2.5)],[te(d,f,.16,g,2.5),U(18.5,5)],[te(d,f,.34,g,2),U(18.5,5.5)],[te(d,f,.6),U(15.5,3)*D(1,b,.5)],[te(d,f,.86),U(12.2,1.4)*b],[f.clone(),U(11.8,1)*b]],G=s?t.rPalma:t.lPalma,Y=Z(s?t.rPunho:t.lPunho,0,1.1)**1.4,T=s?t.rAponta:t.lAponta,F=se(s?t.rQuebra:t.lQuebra),L=f.clone().sub(d).normalize(),X=l.n?l.n.clone():dn().addScaledVector(i.peito.X,-u*(1-G)).addScaledVector(i.peito.Y,-G).addScaledVector(i.peito.Z,-.12*(1-G));X.addScaledVector(L,-X.dot(L)).normalize();let oe=L.clone().multiplyScalar(Math.cos(F)).addScaledVector(X,Math.sin(F)),De=X.clone().multiplyScalar(Math.cos(F)).addScaledVector(L,-Math.sin(F)),ae=oe.clone().cross(De).multiplyScalar(-u),ce=(me,Ee,Ge)=>f.clone().addScaledVector(oe,me*p*Fe).addScaledVector(ae,Ee*p*Fe).addScaledVector(De,Ge*p*Fe),ue=me=>me*p,Ce=[f.clone(),U(11.8,1)*b],yt=[[Ce,[ce(13,7,0),ue(10.5)],[ce(38,13.5,0),ue(8.4)]],[Ce,[ce(13,-7,0),ue(10.5)],[ce(36,-13.5,0),ue(8)]],[[ce(13,7,0),ue(10.5)],[ce(13,-7,0),ue(10.5)]],[[ce(24,8,0),ue(9.5)],[ce(24,-8,0),ue(9.5)]],[[ce(38,13.5,0),ue(8.4)],[ce(39,4,-1),ue(8.6)],[ce(36,-13.5,0),ue(8)]],[[ce(8,8,3),ue(9)],[ce(22,14,5),ue(9.5)]]],ve=n.pj(ce(38,0,0)),he=n.pj(d),lt=Math.hypot(ve.x-he.x,ve.y-he.y)/n.K,$e=n.g.createLinearGradient(he.x,he.y,ve.x+.01,ve.y+.01);$e.addColorStop(0,B+"00"),$e.addColorStop(.24,B+"ff"),$e.addColorStop(.86,B+"ff"),$e.addColorStop(1,B+Math.round(255*Z(1.5-lt/70,0,1)).toString(16).padStart(2,"0"));let ge=De.dot(n.olho.clone().sub(f).normalize())<0,pe=(me,Ee)=>{n.g.save(),n.g.globalAlpha=me,Ee(),n.g.restore()},we=Z((h.distanceTo(f)/(h.distanceTo(d)+d.distanceTo(f)||1)-.88)*9,0,1),Me=me=>{n.g.save(),n.g.shadowColor="#ffcf4a",n.g.shadowBlur=12*n.K,v(n.p,me.map(Ee=>ke(n,Ee)),3.5*n.K,"#ffcf4a"),n.g.restore()},Ie=[{d:(x+M)/2,cor:A,...En(n,k,[P[0],P[1]]),depois:a,fio0:l.solto?(()=>{let me=n.pj(h),Ee=n.pj(te(h,d,.5)),Ge=n.g.createLinearGradient(me.x,me.y,Ee.x+.01,Ee.y);return Ge.addColorStop(0,Xe(A)+"00"),Ge.addColorStop(.45,Xe(A)+"00"),Ge.addColorStop(.9,Xe(A)+"ff"),Ge})():void 0,some:zt(n,n.pj(d),14+12*we,30+26*we,Xe(A)),enfeite:()=>{o&&Me([te(h,d,.16),te(h,d,.86)]),c>.3&&!o&&pe(.5*c,()=>v(n.p,[ke(n,te(h,d,.3,g,8)),ke(n,te(h,d,.62,g,13))],2.6*n.K,Xe(A)))}},{d:(M+Math.min(I,ve.d))/2,cor:N,...(()=>{let me=pt(n,[P,...yt]),Ee=pt(n,[[k[3],k[4]]]);return{pol:me.pol,claro:[...me.claro,...Ee.claro],brilho:[...me.brilho,...Ee.brilho]}})(),some:$e,enfeite:()=>{if(o&&Me([te(d,f,.14),te(d,f,.84)]),c>.3&&!o&&pe(.45*c,()=>v(n.p,[ke(n,te(d,f,.14,g,-5)),ke(n,te(d,f,.32,g,-2)),ke(n,te(d,f,.5,g,1))],2.4*n.K,B)),ge)for(let me of[9.2,0,-9])v(n.p,[ke(n,ce(40,me,-6)),ke(n,ce(33,me*.96,-7))],2*n.K*p,ot(N));else v(n.p,[ke(n,ce(34,6,8)),ke(n,ce(22,1,9)),ke(n,ce(10,3,9))],2*n.K*p,ot(N))}}];for(let me=0;me<4;me++){let Ee=l.dedos?l.dedos[me]:me?Y:Y*(1-T),Ge=13.8-me*9.2,St=se(Ge/13.8*11*(1-Ee)),Rt=Hu[me],Ln=oe.clone().multiplyScalar(Math.cos(St)).addScaledVector(ae,Math.sin(St)),tt=se(D(7+me*3,80,Ee)),Ye=tt+se(D(12+me*3,106,Ee)),de=Ye+se(D(8,62,Ee)),wt=(Fi,Be,ct)=>Fi.clone().addScaledVector(Ln,Math.cos(Be)*ct*p*Fe).addScaledVector(De,Math.sin(Be)*ct*p*Fe),en=ce(me===3?35:38.5,Ge,0),Gt=wt(en,tt,Rt*.45),Dn=wt(Gt,Ye,Rt*.31),Nn=wt(Dn,de,Rt*.2),tn=me===3?.88:1;Ie.push({d:(n.pj(Gt).d+n.pj(Dn).d)/2-.003,cor:N,fio:.62,...pt(n,[[[en,ue(7.4*tn)],[Gt,ue(6.9*tn)],[Dn,ue(6.1*tn)],[Nn,ue(5*tn)]]]),some:Ee>.6?void 0:zt(n,n.pj(en),5*p,15*p,B)})}let Pe=(me,Ee)=>{let Ge=l.polegar??Y;return ce(D(me[0],Ee[0],Ge),D(me[1],Ee[1],Ge),D(me[2],Ee[2],Ge))},Qe=Pe([23,22,8],[21,21,14]),Ve=Pe([37,29,10],[33,11,24]),et=Pe([48,31,10],[35,-3,25]);return Ie.push({d:n.pj(Ve).d-.006,cor:N,fio:.75,...pt(n,[[[ce(11,11,5),ue(9.2)],[Qe,ue(8.2)],[Ve,ue(7.2)],[et,ue(5.8)]]]),some:zt(n,n.pj(ce(12,11,5)),9*p,19*p,B)}),{d:Math.min((x+M)/2,(M+I)/2,ve.d+.02),dBraco:(x+M)/2,pinta:(me=0)=>Bt(n,me===1?Ie.slice(0,1):me===2?Ie.slice(1):Ie,{parte:me>0})}},_o=(n,e,t)=>{let i=n.anat.musculo??.4,s=n.anat.fem?.86:1,r=e.ombro[t],o=e.cotovelo[t],a=t?1:-1;return[[r.clone().addScaledVector(e.peito.X,-a*12*Fe).addScaledVector(e.peito.Y,-4*Fe),(27+6*i)*s],[te(r,o,.12),(27+8*i)*s],[te(r,o,.3),(26.5+8*i)*s],[te(r,o,.5),(26+7*i)*s]]},Ks=(n,e,t,i)=>{let s=e.anat.musculo??.4,r=e.anat.fem?.88:1,o=t.ombro[i],a=t.cotovelo[i],l=_o(e,t,i),c=n.pj(o),u=n.cor(e.shirt,(c.d+n.pj(a).d)/2),m=a.clone().sub(o).normalize(),{g:h,K:d}=n,f=o.clone().addScaledVector(t.peito.X,(i?-1:1)*34*Fe),p=n.pj(o.clone().addScaledVector(t.peito.X,(i?-1:1)*26*Fe).addScaledVector(t.peito.Y,10*Fe)),g=te(o,a,.54),b=m.clone().cross(Math.abs(m.y)<.9?dn(0,1):dn(1)).normalize(),x=m.clone().cross(b),M=l[3][1]+1,I=n.olho.clone().sub(g).normalize(),A=Math.atan2(I.dot(x),I.dot(b)),N=T=>ke(n,g.clone().addScaledVector(b,Math.cos(T)*M*Fe).addScaledVector(x,Math.sin(T)*M*Fe)),B=Array.from({length:26},(T,F)=>N(F/26*Math.PI*2)),U=I.dot(m)>.02,k=pt(n,[l.slice(0,3)]),P=pt(n,[[[f,l[0][1]],l[0]],l.slice(2)]),G=n.pj(l[2][0]),Y=Ct([...k.pol,un([...hn(G.x,G.y,l[2][1]*G.k,l[2][1]*G.k,18),...B])]);if(h.save(),h.lineJoin="round",h.strokeStyle=zt(n,p,40,68,Xe(u)),h.lineWidth=4.6*d,h.stroke(Y),h.fillStyle=ot(u),h.fill(Y),h.clip(Y),h.fillStyle=u,h.fill(Ct([...k.claro,...P.claro])),h.fillStyle=bn(h),h.fill(Y),U||v(n.p,Array.from({length:19},(T,F)=>N(A+(F/9-1)*1.5)),2.2*d,Xe(u)),h.restore(),U){let T=Ct([B]);h.save(),h.strokeStyle=Xe(u),h.lineWidth=2.2*d,h.fillStyle=H(ot(u),[.7,.7,.76]),h.fill(T),h.stroke(T),h.restore();let F=n.cor(e.skin,(c.d+n.pj(a).d)/2,!0);Bt(n,[{d:0,cor:F,...pt(n,[[[te(o,a,.52),(19.5+7*s)*r],[te(o,a,.78),(16.5+4*s)*r],[a.clone(),(16+2.5*s)*r]]])}],{sombra:!1})}},$s=(n,e,t,i,s)=>{let r=e.anat.musculo??.4,o=i.quadril[s],a=i.joelho[s],l=i.torn[s],c=!!(e.shorts||e.skirt),u=n.pj(o).d,m=n.pj(a).d,h=n.pj(l).d,d=o.clone().lerp(l,.5).sub(a);d.length()<.02&&d.copy(i.bacia.Z).negate(),d.normalize();let f=c?n.cor(e.skin,(u+m)/2,!0):n.cor(e.pants,(u+m)/2),p=c?n.cor(e.skin,(m+h)/2,!0):n.cor(e.pants,(m+h)/2),g=c?[[o.clone(),33+5*r],[te(o,a,.3),32+6*r],[te(o,a,.72),24+4*r],[a.clone(),20+2*r]]:[[o.clone(),38+4*r],[te(o,a,.28),38+6*r],[te(o,a,.7),31+4*r],[a.clone(),27+2*r]],b=c?[[a.clone(),20+2*r],[te(a,l,.26,d,5),20+5*r],[te(a,l,.45,d,4),18+4*r],[te(a,l,.78),12.5+r],[l.clone(),12]]:[[a.clone(),27+2*r],[te(a,l,.28,d,5),27+5*r],[te(a,l,.6,d,2),24+2*r],[te(a,l,.9),21+r]],x=(pe,we,Me,Ie)=>{n.g.fillStyle=Ie,n.g.beginPath(),[pe,we,Me].forEach((Pe,Qe)=>{let Ve=ke(n,Pe);Qe?n.g.lineTo(...Ve):n.g.moveTo(...Ve)}),n.g.fill()},M=Z((1-o.distanceTo(l)/Math.max(1e-6,o.distanceTo(a)+a.distanceTo(l)))*5,0,1),I=1-M,A=i.bacia.X,N=ot(f),B=ot(p),U=s?-1:1,k=[{d:(u+m)/2,cor:f,...En(n,g,[b[0],b[1]]),some:zt(n,n.pj(a),24+14*I,40+34*I,Xe(f)),enfeite:()=>{c||(M>.1&&(x(te(o,a,1,d,30),te(o,a,.7+.12*I,d,34),te(o,a,.9,d,18-26*M),N),x(te(o,a,.8,d,34),te(o,a,.6,d,38),te(o,a,.74,d,24-18*M),N)),x(te(o,a,.02,A,U*36),te(o,a,.17,A,U*38),te(o,a,.05,A,U*14),N))}},{d:(m+h)/2,cor:p,...En(n,b,[g[2],g[3]]),some:zt(n,n.pj(a),24+14*I,40+34*I,Xe(p)),enfeite:()=>{if(c){r>.3&&(n.g.save(),n.g.globalAlpha=.4*r,v(n.p,[ke(n,te(a,l,.2,d,-4)),ke(n,te(a,l,.5,d,2))],2.4*n.K,Xe(p)),n.g.restore());return}M>.1&&x(te(a,l,.02,d,30),te(a,l,.2,d,32),te(a,l,.08,d,16-22*M),B),x(te(a,l,.92,A,U*26),te(a,l,.78,A,U*26),te(a,l,.87,A,U*4),B),x(te(a,l,.82,A,-U*26),te(a,l,.7,A,-U*26),te(a,l,.77,A,-U*8),B)}}],P=se(s?t.peR:t.peL),G=Z(Math.max(s?t.rSobe:t.lSobe,t.y-10)/90,0,1),Y=dn(Math.sin(P),0,Math.cos(P)),T=l.clone().sub(a).normalize();Y.lerp(T.addScaledVector(Y,.75).normalize(),G*.85).normalize();let F=dn(Math.cos(P),0,-Math.sin(P)),L=Y.clone().cross(F).normalize(),X=n.olho.clone().sub(l).normalize(),oe=(pe,we,Me)=>l.clone().addScaledVector(F,pe*Fe).addScaledVector(L,we*Fe).addScaledVector(Y,Me*Fe),De=pe=>Array.from({length:24},(we,Me)=>{let Ie=Me/24*Math.PI*2,Pe=Math.cos(Ie);return ke(n,oe(Math.sin(Ie)*(Pe>0?29:23),pe-30,22+Pe*51))}),ae=n.cor(e.chinelo?e.shoes:e.sole,h),ce=n.cor(e.shoes,h),ue=n.cor(e.skin,h,!0),Ce=L.dot(X)<-.1,yt=(pe,we,Me)=>{let Ie=Ct([un([...De(pe),...De(we)])]),Pe=n.g;Pe.save(),Pe.lineJoin="round",Pe.strokeStyle=Xe(Me),Pe.lineWidth=5*n.K,Pe.stroke(Ie),Pe.fillStyle=Ce?Me:ot(Me),Pe.fill(Ie),Ce||(Pe.fillStyle=Me,Pe.fill(Ct([De(we)]))),Pe.restore()},ve=s?-1:1,he=(pe,we,Me,Ie)=>[oe(pe*ve,we,Me),Ie],lt=()=>({d:0,cor:ue,...pt(n,[[he(0,4,0,13),he(0,-13,-12,15)],[he(0,4,0,13),he(0,-7,20,13.5),he(7,-15,46,10),he(9,-20,66,7.5)],[he(0,-13,-12,15),he(-8,-19,42,9.5),he(-11,-22,56,6)],[he(7,-15,46,10),he(-8,-19,42,9.5)],[he(9,-20,66,7.5),he(-11,-22,56,6)]]),enfeite:()=>{for(let[pe,we]of[[3,62],[-3,60],[-8,57]])v(n.p,[ke(n,oe(pe*ve,-12,we-6)),ke(n,oe(pe*ve*1.1,-20,we+8))],2*n.K,ot(ue))}}),$e=()=>{if(e.chinelo){let pe=e.descalco===s;if(pe||yt(0,9,ae),Ce&&!pe||(Bt(n,[lt()],{sombra:!1}),pe||Y.clone().addScaledVector(L,.5).dot(X)<-.2))return;for(let we of[-25,25])v(n.p,[ke(n,oe(we,-18,16)),ke(n,oe(we*.5,2,34)),ke(n,oe(4*ve,-8,55))],6.5*n.K,ce);return}yt(0,9,ae),!Ce&&Bt(n,[{d:0,cor:ce,...pt(n,[[he(0,5,-2,19),he(0,-9,-10,20)],[he(0,5,-2,19),he(0,-7,26,17),he(0,-13,48,16),he(0,-16,59,13)],[he(0,-9,-10,20),he(0,-13,48,16)]]),enfeite:()=>{for(let pe of[14,25,36])v(n.p,[ke(n,oe(-9,15-pe*.42,pe)),ke(n,oe(9,15-pe*.42,pe))],3*n.K,"#f4f1ea")}}],{sombra:!1})},ge=n.pj(oe(0,0,30)).d<h-.07&&h<m-.1;return{d:Math.min((u+m)/2,(m+h)/2),frente:Z((u-Math.min(m,h))/.3,0,1)*Z((a.y-o.y+.24)/.2,0,1),pinta:()=>{if(ge||$e(),Bt(n,k),ge&&$e(),e.shorts&&!e.skirt){let pe=pt(n,[[[o.clone(),38+4*r],[te(o,a,.3),38+6*r]]]),we=a.clone().sub(o).normalize(),Me=we.clone().cross(Math.abs(we.y)<.9?dn(0,1):dn(1)).normalize(),Ie=we.clone().cross(Me),Pe=te(o,a,.72),Qe=n.pj(te(o,a,.3)),Ve=39+4*r,et=Array.from({length:26},(St,Rt)=>ke(n,Pe.clone().addScaledVector(Me,Math.cos(Rt/26*Math.PI*2)*Ve*Fe).addScaledVector(Ie,Math.sin(Rt/26*Math.PI*2)*Ve*Fe))),me=un([...hn(Qe.x,Qe.y,(38+6*r)*Qe.k,(38+6*r)*Qe.k,18),...et]),Ee=Math.cos(n.luz)*11*n.K,Ge=Math.sin(n.luz)*5*n.K;Bt(n,[{d:0,cor:n.cor(e.pants,(u+m)/2),pol:[...pe.pol,me],claro:[...pe.claro,me.map(([St,Rt])=>[St+Ee,Rt+Ge])],brilho:[]}],{sombra:!1})}}}},Si=n=>{let e=n.musculo??.4,t=[[14,74,50,0],[40,68+2*e,49,0],[68,65+3*e,47,1],[96,71+7*e,49,3],[126,82+11*e,52,5],[158,92+14*e,55+3*e,6],[190,97+14*e,54+3*e,4],[212,93+11*e,48,0],[230,74+8*e,42,-3],[242,52+8*e,37,-4],[249,38+4*e,31,-4]];return n.fem?t.map(([i,s,r,o])=>[i,s*(i<30?1.06:i<110?.9:.87),r*(i>140&&i<195?1.12:.95),o+(i>140&&i<195?5:0)]):t},js=(n,e,t,i,s,r,o,a=!1)=>{let{g:l,K:c}=n,u=e.shirt,m=ot(u),h=(a?[]:[0,1]).map(B=>pt(n,[_o(e,i,B)])),d=e.anat.musculo??.4,f=B=>{let U=0;return B.forEach((k,P)=>{let G=B[(P+1)%B.length];U+=k[0]*G[1]-G[0]*k[1]}),U<0?[...B].reverse():B},p=Ct([f(s),...h.flatMap(B=>B.pol.slice(0,1).map(f))]);l.save(),l.lineJoin="round",l.save(),l.shadowColor="rgba(14,10,30,0.34)",l.shadowBlur=12,l.shadowOffsetY=6,l.strokeStyle=Xe(u),l.lineWidth=5.2*c,l.stroke(p),l.restore(),l.fillStyle=m,l.fill(p),l.clip(p),l.save(),l.translate(Math.cos(n.luz)*22*c,Math.sin(n.luz)*13*c),l.fillStyle=u,l.fill(p),l.restore();let g=(B,U)=>{l.save(),l.globalAlpha=U,l.fillStyle=m,l.beginPath(),B.forEach((k,P)=>{let G=ke(n,r(...k));P?l.lineTo(...G):l.moveTo(...G)}),l.closePath(),l.fill(),l.restore()},b=(B,U,k,P)=>{l.save(),l.globalAlpha=P,v(n.p,B.map(G=>ke(n,r(...G))),U*c,k),l.restore()},x=Z(o*1.6,0,1),M=Z(-o*1.6,0,1);if(x>.05){for(let k of[-1,1])e.anat.busto===void 0&&g([[176,k*10,56],[168,k*44,50],[178,k*84,24],[160,k*76,30],[154,k*46,48],[162,k*18,54]],x*(.12+.6*d*d)),g([[78,k*70,14],[62,k*24,48],[54,k*70,14]],x*.5),g([[46,k*72,14],[36,k*36,46],[26,k*76,12]],x*.45);let U=e.anat.busto??0;if(U>0)for(let k of[-1,1])g([[158,k*12,60],[146,k*24,58],[142,k*42,54],[147,k*60,44],[160,k*70,30],[152,k*56,48],[149,k*40,56],[152,k*24,60]],x*(.35+.4*U)),g([[144,k*46,52],[112,k*44,48],[144,k*38,52]],x*.4*U),g([[186,k*78,20],[174,k*56,46],[180,k*78,20]],x*.5*U);U||b([[206,0,46],[170,0,56]],2.6,Xe(u),x*.5*d)}if(M>.05){for(let U of[-1,1])g([[204,U*30,-50],[172,U*26,-52],[148,U*56,-42],[166,U*48,-48]],M*.75),g([[78,U*70,-14],[64,U*18,-50],[50,U*70,-14]],M*.7);b([[190,0,-50],[120,0,-50],[50,0,-50]],3,m,M*.7)}let I=Z(Math.abs(t.torcao)/45,0,1),A=Math.sign(t.torcao),N=o>0?1:-1;if(I>.1)for(let B of[0,1,2])g([[64+B*24,-A*N*66,24*N],[92+B*28,A*N*10,52*N],[72+B*25,-A*N*60,28*N]],I*.9);l.fillStyle=bn(l),l.fill(p),l.restore()};var Lt=(n=0,e=0,t=0)=>new Ue(n,e,t),fn=n=>n*n*(3-2*n),Zt=(n,e={})=>{let t={magro:.15,robusto:.45,musculoso:1,gordo:.2},i={crianca:.05,pre:.15,idoso:.2},s=!!n.mulher||!!n.vestido||n.corpo==="gestante",r=n.mulher==="jovem"||n.idade==="crianca"||n.idade==="pre";return{...n,anat:{musculo:Math.min(t[n.corpo??""]??.4,i[n.idade??""]??1),fem:s,...s?{busto:r?0:n.idade==="idoso"?.5:.62}:{},...e}}},Yt=(n,e,t)=>Lt(n[0]/t*Fe,-n[1]/t*Fe,e/t*Fe),Ai=(n,e=0,t=0)=>({g:n.p.g,p:n.p,K:1,luz:n.light,olho:Lt(0,0,1e4),cor:i=>n.cor(i),pj:i=>({x:i.x/Fe*n.lw,y:-i.y/Fe*n.lw+(i.z/Fe*n.lw-t)*e,k:n.lw,d:-i.z})}),Qs=n=>{let e=Math.cos(n.psi),t=Math.sin(n.psi),i=n.lean;return{o:Lt(),X:Lt(e*Math.cos(i),-e*Math.sin(i),-t),Y:Lt(Math.sin(i),Math.cos(i),0),Z:Lt(t,0,e)}},wi=(n,e={})=>({...n,...e}),Wu={relaxed:{lPunho:.34},open:{lPunho:0},fist:{lPunho:1},hold:{lPunho:.92},point:{lPunho:1,lAponta:1}},xo=(n,e,t,i)=>{let s=e.clone().sub(n).normalize(),r=Z(-t*s.dot(i.X)*1.6,0,1),o=fn(Z((s.y+.35)/.8,0,1)),a=se(D(-52,78,o)-110*r);return Lt().addScaledVector(i.X,-t*Math.cos(a)).addScaledVector(i.Y,-.45*(1-Math.abs(s.y))).addScaledVector(i.Z,Math.sin(a))},Xu=(n,e,t,i,s,r,o)=>{let a=[[e.clone(),28+7*r],[te(e,t,.25),28+7*r],[te(e,t,.6),25+5*r],[t.clone(),22+3*r]],l=[[t.clone(),22+3*r],[te(t,i,.25),23.5+5*r],[te(t,i,.6),21+3*r],[te(t,i,.86),18.5+r],[te(t,i,.94),16+r]],c=Xe(s),u=n.pj(e),m=n.pj(t),h=n.g.createLinearGradient(u.x,u.y,m.x+.01,m.y),d=n.pj(t);h.addColorStop(0,c+"00"),h.addColorStop(.16,c+"00"),h.addColorStop(.4,c+"ff");let f=[{d:n.pj(t).d/2+u.d/2,cor:s,...En(n,a,[l[0],l[1]]),fio0:h,some:zt(n,d,24,50,c)},{d:(m.d+n.pj(i).d)/2-.001,cor:s,...En(n,l,[a[2],a[3]]),some:zt(n,d,24,50,c)}];Bt(n,o===1?f.slice(0,1):o===2?f.slice(1):f,{sombra:!1,parte:o===2})},vo=(n,e)=>{let t=e.s>0?1:0,i=Ai(n),s=Qs(n),r=e.z??[0,0,16],o=n.L.anat,a=Yt(e.S,r[0],n.lw),l=Yt(e.E,r[1],n.lw),c=Yt(e.W,r[2],n.lw),u=I=>[I,I],m={peito:s,ombro:u(a),cotovelo:u(l),punho:u(c)},h=Wu[e.mao],d={...yi,lPunho:h.lPunho,rPunho:h.lPunho,lAponta:h.lAponta??0,rAponta:h.lAponta??0,lQuebra:e.quebra??0,rQuebra:e.quebra??0},f=e.pega,p=Z(e.abre??0,0,1),g=Z(e.forca??1,0,1),b=f?f.palma==="corpo"?Lt().addScaledVector(s.X,-e.s).addScaledVector(s.Z,-.35):Lt(0,-.12,-1):xo(l,c,e.s,s);f&&g<1&&b.normalize().lerp(xo(l,c,e.s,s).normalize(),1-g),e.quebra&&b.lerp(Lt(0,-1,0),Math.min(1,Math.abs(e.quebra)/45));let x=!!(n.L.tank||n.L.semCamisa),M=x||e.jaqueta||e.metal?void 0:()=>Ks(i,wi(n.L),m,t);Js(i,wi(n.L),d,m,t,e.metal?"#8e98a8":n.L.skin,!!e.metal,M,{n:b,solto:!!n.L.semCamisa,...f?{dedos:f.dedos.map((I,A)=>D(h.lPunho,D(I,.08+.05*A,p),g)),polegar:D(h.lPunho,D(f.polegar,0,p),g)}:{}}).pinta(e.parte),e.jaqueta&&Xu(i,a,l,c,e.jaqueta,o.musculo??.4,e.parte)},Mo=(n,e="relaxed",t=0,i=1)=>{let s={relaxed:70,open:83,fist:50,hold:52,point:83}[e],r=Math.abs(se(t)),o=Math.hypot(n.W[0]-n.E[0],n.W[1]-n.E[1]),a=n.b3?n.b3.dW-n.b3.dE:0,l=D(s,14,Math.sin(Math.min(r,Math.PI/2)))*i*(o/(Math.hypot(o,a)||1));return[n.W[0]+(n.W[0]-n.E[0])/(o||1)*l,n.W[1]+(n.W[1]-n.E[1])/(o||1)*l]},Pn=n=>({s:n.s,h:n.t>=0?1:-1,at:n.longe===n.s?1-(1-Math.min(1,Math.abs(n.t)))**2.6:Math.min(1,Math.abs(n.t)),S:n.S,cab:n.cab,R:n.R,cx:n.cx,meia:n.meia,shY:n.shY,hipY:n.hipY,chao:n.chao,braco:n.a}),yo=n=>{let e=n.solto,t=Math.min(1,Math.abs(n.t)),i=n.t>=0?1:-1;if(n.prop&&bo(n.prop)){let r=It[n.prop].postura(Pn(n));return[D(n.W[0],r[0],e),D(Math.min(n.W[1],n.S[1]+n.a*.95),r[1],e)]}if(n.prop==="sacola")return[n.S[0]+D(n.s*26,(n.W[0]-n.S[0])*.5+(n.longe===n.s?i*34:0),t),D(n.W[1],n.S[1]+(n.a+n.b)*.97,e)];if(!n.longe)return n.W;let s=e*fn(Z((t-.3)/.6,0,1));return n.longe===n.s?[n.W[0]+i*42*s,n.W[1]-12*s]:[n.W[0]-i*10*s,n.W[1]]},pn=n=>{let e=Math.min(1,Math.abs(n.t)),t=n.t>=0?1:-1,i=n.costas?-1:1,s=n.longe?n.longe===n.s?-1:1:0,r=(n.a+n.b)*.985,o=fn(Z((n.meia+24-Math.abs(n.W[0]-n.cx))/48,0,1))*(n.W[1]>n.shY-30&&n.W[1]<n.hipY+70?1:0),a=fn(Z((n.R*1.5-Math.hypot(n.W[0]-n.cab[0],n.W[1]-n.cab[1]))/(n.R*.5),0,1)),l=s*34*e,c=Math.hypot(n.W[0]-n.S[0],n.W[1]-n.S[1]),u=c>r?r/c:1,m=[n.S[0]+(n.W[0]-n.S[0])*u,n.S[1]+(n.W[1]-n.S[1])*u],h=D(i*Math.max(14+80*o,80*a),l+s*12+i*30*a,e),d=Math.sqrt(Math.max(0,r*r-(c*u)**2)),f=l+Z(h-l,-d,d),p=fn(Z((n.shY+30-m[1])/150,0,1)),g=D(.6,1,p),b=D(1,.3,p),x=D(-.5,.25,p),M=[n.s*g*(1-e)+t*x*e,b,i*x*(1-e)+s*g*.6*e],I=Xs([n.S[0],n.S[1],l],[m[0],m[1],f],n.a,n.b,M),A=[I.E[0],I.E[1]],N=(U,k,P)=>Math.hypot(k[0]-U[0],k[1]-U[1])<5?P:Math.atan2(k[0]-U[0],k[1]-U[1]),B=N(n.S,A,0);return{S0:n.S,E:A,W:m,ua:B,fa:N(A,m,B),b3:{S:n.S,E:A,W:m,dS:l,dE:I.E[2],dW:f,S3:[n.S[0],n.S[1],l],E3:I.E,W3:[m[0],m[1],f]}}},So=(n,e,t,i,s,r)=>{let o=n.b3.dW,a=Math.hypot(n.W[0]-s[0],n.W[1]-s[1])<r*1.45;return i?e===t?{cima:0,baixo:0}:{cima:1,baixo:o<-30?0:1}:e===t?o>8?{cima:0,baixo:a?2:1}:{cima:0,baixo:0}:{cima:1,baixo:a?2:1}},wo=Object.keys(It),er=(n,e,t)=>{let i=[e[0]-(t.t>=0?1:-1)*30,e[1]],s=Pn(t);for(let r=0;r<12;r++){let o=pn({...t,W:i}),a=Jn(n,i,o.fa,s).C;i=[i[0]+(e[0]-a[0])*.7,i[1]+(e[1]-a[1])*.7]}return i},Ao=(n,e)=>{let t=e.s>0?1:0,i=e.z??[0,0,0],s=n.L.calcado??(n.L.chinelo?"chinelo":"tenis"),r=Ai(n,.1,i[2]),o=n.lw,a=[e.A[0],e.chao-34*o],l=m=>[m,m],c={bacia:Qs(n),quadril:l(Yt(e.H,i[0],o)),joelho:l(Yt(e.K,i[1],o)),torn:l(Yt(a,i[2],o))},u=wi(n.L,{skirt:n.L.skirt||n.L.vestido,chinelo:s==="chinelo"||s==="sandalia"||s==="descalco",descalco:s==="descalco"?t:void 0});$s(r,u,{...yi,peL:e.pe,peR:e.pe,lSobe:e.ar,rSobe:e.ar},c,t).pinta()},To=(n,e)=>n<68?D(e.hw,e.ww,fn(Z((n-14)/54,0,1))):D(e.ww,e.sw,fn(Z((n-68)/80,0,1))),Eo=(n,e)=>(t,i,s)=>{let r=e.hipY-t*e.kT,o=To(t,e),a=Math.cos(n.psi),l=Math.sin(n.psi);return Yt([e.eixo(r)+i*o*a+s*l,r],-i*o*l+s*a,n.lw)},Ti=n=>!n.anat?.fem||n.mulher==="jovem"||n.idade==="crianca"||n.idade==="pre"?0:n.anat.busto??.6,Po=(n,e)=>{let t=Math.cos(n.psi),i=Math.sin(n.psi),s=Si(n.L.anat).map(([a,l,c,u])=>{let m=e.hipY-a*e.kT,h=e.eixo(m)+u*i,d=Math.hypot(l*To(a,e)*t,c*(n.L.anat.fem&&a>120?.88:1)*D(1,e.ww,.6)*i);return[m,h-d,h+d]}),r=Ti(n.L);r>0&&s.forEach((a,l)=>{let c=Si(n.L.anat)[l][0],u=r*19*n.lw*Math.exp(-(((c-160)/(c>160?34:46))**2));i>0?a[2]+=u*i:a[1]+=u*i});let o=a=>{let l=[];for(let u=0;u<s.length-1;u++){let m=[s[Math.max(0,u-1)],s[u],s[u+1],s[Math.min(s.length-1,u+2)]];for(let h=0;h<5;h++){let d=h/5,f=(p,g,b,x)=>.5*(2*g+(b-p)*d+(2*p-5*g+4*b-x)*d*d+(3*g-p-3*b+x)*d**3);l.push([f(m[0][a],m[1][a],m[2][a],m[3][a]),f(m[0][0],m[1][0],m[2][0],m[3][0])])}}let c=s[s.length-1];return l.push([c[a],c[0]]),l};return[...o(1),...o(2).reverse()]},Ei=(n,e,t,i,s,r)=>{let o=l=>Yt(l,0,n.lw),a={peito:Qs(n),ombro:i.map(o),cotovelo:s.map(o)};js(Ai(n),wi(n.L,{shirt:r,anat:n.L.anat.fem?{...n.L.anat,busto:Ti(n.L)}:n.L.anat}),yi,a,t,Eo(n,e),Math.cos(n.psi),!0)},Co=(n,e,t,i)=>{let s=Ai(n),r=s.pj(Eo(n,e)(243,0,6)),o=n.L.anat,a=o.musculo??.4,l=o.fem?.82:1,c=Math.sin(n.psi),u=Math.abs(c),m=n.lw,h=n.L.skin,d=D(r.x,t[0]-c*3,.75),f=37*(o.fem?.9:1)*D(1,e.sw,.6)*(1-.24*u),p=hn(d,r.y,f,16,30),g=[t[0]-c*5,t[1]+i*.62],b=(25+4*a)*l*m*(1-.04*u),x=(26.5+6*a)*l*m*(1-.04*u),M=r.y-4,I=G=>[[g[0]+G*b,g[1]],[D(g[0],d,.5)+G*D(b,x,.35),D(g[1],M,.55)],[d+G*x,M-5],[d+G*Math.min(f,x+5),M+3]],A=I(1),N=I(-1).reverse(),B=hn(d,r.y,f,16,30).filter(G=>G[1]>=r.y).sort((G,Y)=>Y[0]-G[0]),U=[...A,...B,...N],k=Math.cos(n.light)*9,P=Math.sin(n.light)*5;return Bt(s,[{d:0,cor:h,pol:[U],claro:[U.map(([G,Y])=>[G+k,Y+P])],brilho:[],enfeite:()=>{s.g.fillStyle=ot(h),s.g.beginPath(),s.g.ellipse(t[0]+c*6,t[1]+i*.78,i*.66,i*.5,0,0,7),s.g.fill()}}],{sombra:!1}),p};var vt="#1b1420",Ro="#e9808a",Do=(n,e,t,i,s,r,o)=>{let a=-s,l=t+Math.PI/2*a,c=H(r,[.72,.62,.6]);if(i==="fist"||i==="hold"){let M=We([J(e,8,t),J(e,40,t)],[44,48]);E(n,M,r,o,{rim:3.5});for(let A=1;A<4;A++){let N=J(J(e,30,t),(-19+A*10)*a,l);v(n,[N,J(N,12,t)],2.6,c)}let I=J(J(e,14,t),18,l);E(n,We([I,J(I,18,t+.9*a)],[15,13]),r,o,{shadow:!1,rim:3});return}let u=i==="open"?.17:.06,m=i==="relaxed"?.3*a:0,h=J(e,42,t),d=[32,36,33,26],f=[We([J(e,6,t),h],[38,42])];for(let M=0;M<4;M++){let I=(-13+M*9)*-a,A=J(h,I,l-Math.PI),N=t+(M-1.5)*u*-a,B=i==="point"&&M>0?.42:1,U=J(A,d[M]*.55*B,N),k=J(U,d[M]*.45*B,N+m*(i==="point"&&M===0?0:1));f.push(We([A,U,k],[12,11,10]))}let p=n.g;p.save(),p.shadowColor="rgba(14,10,30,0.3)",p.shadowBlur=8,p.shadowOffsetY=4;for(let M of f)n.path(M,!0),p.fillStyle=r,p.fill();p.restore();for(let M of f)n.gradFill(M,r,H(r,[.7,.68,.8]),o,.4);for(let M of f.slice(1))kn(n,M,r,o,2.6);kn(n,f[0],r,o,3);let g=J(J(e,14,t),16,l),b=J(g,20,t+.7*a),x=J(b,15,t+.25*a);E(n,We([g,b,x],[16,13,11]),r,o,{shadow:!1,rim:2.8})},qu=!1;var ir=(n,e,t={})=>{let i=qu&&!e.anat?Zt(e):e;n.g.save(),n.g.translate(300,975),n.g.scale(Ci,Ci),n.g.translate(-300,-975);let s=nn(i.material);try{i.anat&&!i.material?Io(n,...Yu(i,t)):Io(n,i,t)}finally{n.g.restore(),nn(s)}},Jt=n=>[n[1],n[0]],Yu=(n,e)=>{let t=Z(e.turn??0,-2,2),i=Math.abs(t)>1,s=!e.perfil&&!e.anat&&!e.sentado,r=(i?Math.sign(t)*(2-Math.abs(t)):t)*(s?.62:1);if(!i)return[n,{...e,turn:r,costas:!1}];let o=e.juntas;return[{...n,shirt:n.jacket??n.shirt,print:void 0,tie:void 0,core:void 0,cracha:void 0,corrente:void 0,time:void 0,moletom:void 0,avental:void 0,pochete:void 0,bionic:n.bionic?-n.bionic:void 0},{...e,turn:r,costas:!0,armL:e.armR,armR:e.armL,handL:e.handR,handR:e.handL,legL:e.legR,legR:e.legL,fwdL:e.fwdR,fwdR:e.fwdL,maoL:e.maoR,maoR:e.maoL,maoLk:e.maoRk,maoRk:e.maoLk,pulsoL:e.pulsoR,pulsoR:e.pulsoL,alvoL:e.alvoR,alvoR:e.alvoL,alvoLk:e.alvoRk,alvoRk:e.alvoLk,pegaL:e.pegaR,pegaR:e.pegaL,pegaLk:e.pegaRk,pegaRk:e.pegaLk,abreL:e.abreR,abreR:e.abreL,propL:e.propR,propR:e.propL,propCorL:e.propCorR,propCorR:e.propCorL,juntas:o&&(a=>o({...a,ombro:Jt(a.ombro),cotovelo:Jt(a.cotovelo),punho:Jt(a.punho),quadril:Jt(a.quadril),joelho:Jt(a.joelho),tornozelo:Jt(a.tornozelo),ponta:a.ponta&&Jt(a.ponta),braco3:a.braco3&&Jt(a.braco3)}))}]},Zu=n=>{let e={leg:1,torso:1,arm:1,sw:1,ww:1,hw:1,head:1,lw:1,belly:0,preg:!1,lean:0,knee:0},t=i=>{for(let s of Object.keys(i)){let r=i[s];typeof r=="number"?e[s]=s==="belly"||s==="lean"||s==="knee"?e[s]+r:e[s]*r:typeof r=="boolean"&&(e[s]=r)}};switch(n.corpo){case"magro":t({sw:.82,ww:.8,hw:.85,lw:.84});break;case"robusto":t({sw:1.2,ww:1.25,hw:1.15,torso:.93,lw:1.18});break;case"alto":t({leg:1.2,torso:1.06,arm:1.1});break;case"baixo":t({leg:.8,torso:.95,arm:.92});break;case"gordo":t({sw:1.12,ww:1.45,hw:1.3,lw:1.25,belly:1});break;case"musculoso":t({sw:1.35,ww:.95,lw:1.3});break;case"gestante":t({belly:1,preg:!0,lean:-3});break}switch(n.idade){case"crianca":t({leg:.52,torso:.62,arm:.62,sw:.72,ww:.82,hw:.8,head:1.12,lw:.78});break;case"pre":t({leg:.68,torso:.74,arm:.74,sw:.8,ww:.86,hw:.86,head:1.05,lw:.85});break;case"adolescente":t({leg:.92,torso:.9,arm:.93,sw:.86,ww:.9,lw:.86});break;case"idoso":t({leg:.96,torso:.96,lean:9,knee:.12});break}return e},Ci=.86,Kt=74,Io=(n,e,t)=>{let i=Z(t.turn??0,-1,1),s=Math.abs(i),r=t.light??se(-125),o=Zu(e),a=o.lw,l=e.anat&&!e.material?e.anat:null;l&&(nn("anime"),o.head*=l.cabeca??.94,l.fem&&(o.sw*=.9));let c=Math.cos(Math.min(s,.84)*Math.PI/2),u=t.armL??[8,-6],m=t.armR??[8,-6],h=_=>o.knee?[_[0],Z(_[1]+o.knee,0,1)]:_,d=h(t.legL??[3,0]),f=h(t.legR??[3,0]),p=Math.sin((t.breathe??0)*Math.PI*2),g=300,b=975+(t.lift??0),x=190*o.leg,M=185*o.leg,I=30,A=_=>(x+M)*(1-.22*_[1])*Math.cos(se(_[0]))+I,N=Z(t.sentado??0,0,1),B=i>=0?1:-1,U=x*(1-s)*.25+4,k=b-I-M*.96,P=D(b-Math.max(A(d),A(f))-12,k-U-12,N),G=1-.5*s,Y=se((t.lean??0)+o.lean),T=P-66*o.torso,F=P-240*o.torso+p*2,L=F-34,X=_=>g+Math.sin(Y)*(P-_)+i*10,oe=108*o.sw*(1-.42*s),De=64*o.ww*(1-.25*s),ae=80*o.hw*(1-.3*s),ce=_=>l?[X(F)+_*(108*o.sw-22)*c+i*8,F+16]:[X(F)+_*(oe-22)*(1-.75*s)+i*8,F+16],ue=_=>[X(P)+_*44*o.hw*G,P+12],Ce=!!t.anat,yt=i>=0?1:-1,ve=!!(l&&t.costas),he=ve?-1:1,lt=(ve?i>=0?2-i:-2-i:i)*Math.PI/2,$e=l&&Ce?ve?Math.sign(lt)*Math.max(Math.abs(lt),1.16*Math.PI/2):Z(lt,-.84*Math.PI/2,.84*Math.PI/2):lt,ge=he*(Ce||l?i>.15?1:i<-.15?-1:0:i>.15?-1:i<-.15?1:0),pe=null,we=(_,w,C)=>Math.hypot(w[0]-_[0],w[1]-_[1])<5?C:Math.atan2(w[0]-_[0],w[1]-_[1]),Me=(_,w,C,W)=>({S:w,W:C,s:_,prop:_<0?t.propL:t.propR,t:i,costas:ve,longe:ge,a:150*o.arm,b:136*o.arm,cx:X(C[1])+i*8,meia:D(De,oe,Z((T-C[1])/(T-F),0,1)),shY:F,hipY:P,cab:[X(L)+i*8,L-6-Kt*o.head],R:Kt*o.head,chao:b,solto:Z((46-Math.abs(W[0]))/24,0,1)*Z((72-Math.abs(W[1]))/34,0,1)}),Ie=(_,w)=>{let C=w<0?t.alvoL:t.alvoR,W=_.prop??(w<0?t.pegaL:t.pegaR),K=Z((w<0?t.alvoLk:t.alvoRk)??(C?1:0),0,1),Q=yo(_);if(C&&W&&K>0){let le=er(W,C,_);return pn({..._,W:[D(Q[0],le[0],K),D(Q[1],le[1],K)]})}return pn({..._,W:Q})},Pe=[!1,!1],Qe=(_,w)=>{if(!Ce||!pe){let ne=ce(_),Le=_*se(w[0])*(1-.25*s),Ze=J(ne,150*o.arm,Le),xe=Le+_*se(w[1]),ut=J(Ze,136*o.arm,xe);return l?Ie(Me(_,ne,ut,w),_):{S0:ne,E:Ze,W:ut,ua:Le,fa:xe,b3:null}}let C=_<0?t.maoL:t.maoR,W=(_<0?t.maoLk:t.maoRk)??(C?1:0),K=_<0?t.fwdL:t.fwdR;if(l&&!ve&&ge&&w[1]>-30){let ne=Me(_,[0,0],[0,0],w).solto*Z((s-.3)/.6,0,1)*Z(1-Math.abs(K?.[0]??0)/14,0,1);ne>0&&(K=[(K?.[0]??0)+(_===ge?7:-6)*ne,(K?.[1]??0)+(_===ge?20:0)*ne])}let Q=mo(_*he,w,K,C,W,pe),le=_<0?t.propL:t.propR,Ae=_<0?t.alvoL:t.alvoR;if(l&&!C&&(Ae||le&&It[le]?.postura)){let ne=Me(_,Q.S,Q.W,w);if(Ae||ne.solto>.5)return Pe[_<0?0:1]=!0,Ie(Ae?ne:{...ne,solto:1},_)}let j=we(Q.S,Q.E,_*se(w[0])),ie=we(Q.E,Q.W,j+_*se(w[1]));return{S0:Q.S,E:Q.E,W:Q.W,ua:j,fa:ie,b3:Q}},Ve=[],et=(_,w)=>w?l&&_===e.skin?H(_,[.91,.85,.83]):Bi(_)?zi(_):H(_,[.8,.82,.9]):_,me=e.jacket??e.shirt,Ee=(_,w,C,W,K=0)=>{let Q=W??Qe(_,w),{S0:le,E:Ae,W:j,ua:ie,fa:ne}=Q,Le=_===ge,Ze=et(e.skin,Le),xe=et(me,Le);if(l)return Rt(_,C,Q,Le,K);if(e.bionic===_){K!==1&&Ju(n,le,Ae,j,ie,ne,C,_,Le,r,t.blades??0);return}let ut=Ne=>Q.b3?[le[0]+(Ae[0]-le[0])*Ne/(150*o.arm),le[1]+(Ae[1]-le[1])*Ne/(150*o.arm)]:J(le,Ne,ie);if(K!==1){e.bengala&&_===1&&(v(n,[J(j,20,ne),[j[0]+14,b-4]],11,"#6b4a2e"),v(n,[J(j,20,ne),[j[0]+14,b-4]],3,"#8a6442"));let Ne=_<0?t.propL:t.propR;if(Do(n,j,ne,C,_,Ze,r),Ne&&Gn(n,Ne,j,ne,_,r,_<0?t.propCorL:t.propCorR,t.fase??0,Ze),e.relogio&&_===1&&v(n,[J(J(j,-14,ne),19*a,ne+Math.PI/2),J(J(j,-14,ne),19*a,ne-Math.PI/2)],11,e.relogio),e.jacket)E(n,We([Ae,J(j,-8,ne)],[46*a,40*a]),xe,r),v(n,[J(J(j,-10,ne),20,ne+Math.PI/2),J(J(j,-10,ne),20,ne-Math.PI/2)],5,H(xe,[.72,.72,.82]));else{let ht=We([Ae,J(j,-4,ne)],[40*a,34*a]);if(E(n,ht,Ze,r),e.faixasPunho){let _e=et(e.faixasPunho,Le);n.clip(ht,()=>{E(n,We([J(j,-44,ne),J(j,-2,ne)],[42*a,38*a]),_e,r,{shadow:!1,rim:2});for(let Te of[-14,-26,-38])v(n,[J(J(j,Te,ne),22*a,ne+Math.PI/2),J(J(j,Te+5,ne),22*a,ne-Math.PI/2)],2.4,H(_e,[.72,.72,.78]))})}if(e.tatuagem&&_===-1){let _e=J(Ae,60*o.arm,ne);v(n,O(_e[0],_e[1],9,9,0,5),2.2,"#2b3a5e"),v(n,[J(_e,-16,ne),J(_e,16,ne)],1.6,"#2b3a5e")}}}if(K!==2){if(e.jacket)E(n,We([le,Ae],[54*a,48*a]),xe,r);else if(E(n,We([le,Ae],[46*a,42*a]),Ze,r),!e.tank&&!e.semCamisa){let Ne=We([ut(-6),ut(70*o.arm)],[60*a,56*a]);if(E(n,Ne,xe,r),e.estampa&&n.clip(Ne,()=>Cn(n,e.estampa,e.shirt,e.shirt2??"#f8f4ea",le[1]-60,le[1]+110)),e.time){let ht=ut(62*o.arm);v(n,[J(ht,28*a,ie+Math.PI/2),J(ht,28*a,ie-Math.PI/2)],6,e.shirt2??"#ffd400")}}}},Ge=(_=!1)=>({p:n,L:e,light:r,lw:a,psi:$e,lean:Y,cor:w=>et(w,_)}),St={hipY:P,kT:o.torso*1.037,eixo:_=>X(_)+i*8,sw:o.sw,ww:o.ww,hw:o.hw},Rt=(_,w,C,W,K)=>{let{E:Q,W:le,ua:Ae,fa:j}=C,ie=Z((Math.abs(_<0?u[0]:m[0])-40)/110,0,1),ne=[C.S0[0]-_*8*ie*(1-s),C.S0[1]-14*ie],Le=e.bionic===_,Ze=Le?nr:et(e.skin,W);K!==1&&e.bengala&&_===1&&(v(n,[J(le,20,j),[le[0]+14,b-4]],11,"#6b4a2e"),v(n,[J(le,20,j),[le[0]+14,b-4]],3,"#8a6442"));let xe=_<0?t.propL:t.propR,ut=_<0?t.propCorL:t.propCorR,Ne=xe&&wo.includes(xe),ht=_*he,_e=(Ne?xe:void 0)??(_<0?t.pegaL:t.pegaR)??(wt&&wt.s===_?wt.prop:void 0);if(xe&&Ne&&K!==1){let Te=Pn(Me(_,C.S0,le,_<0?u:m)),je=Jn(xe,le,j,Te),rt=Math.sin(j);Zs(n,xe,je.C,je.ang*(1-Z((_<0?t.alvoLk:t.alvoRk)??0,0,1)),Mi(rt,Te),r,{cor:ut,fase:t.fase,at:s,chao:b})}if(vo(Ge(W),{s:ht,S:ne,E:Q,W:le,z:C.b3?[C.b3.dS,C.b3.dE,C.b3.dW]:void 0,mao:w,pega:_e?It[_e]:void 0,abre:_<0?t.abreL:t.abreR,forca:xe?1:_<0?t.pegaLk:t.pegaRk,metal:Le,parte:K,quebra:_<0?t.pulsoL:t.pulsoR,jaqueta:Le?void 0:e.jacket}),K!==2&&!e.tank&&!e.jacket&&!Le&&!e.semCamisa){let Te=je=>[D(ne[0],Q[0],je/(150*o.arm)),D(ne[1],Q[1],je/(150*o.arm))];if(e.estampa&&n.clip(We([Te(2),Te(70*o.arm)],[50*a,50*a]),()=>Cn(n,e.estampa,e.shirt,e.shirt2??"#f8f4ea",ne[1]-60,ne[1]+110)),e.time){let je=Te(70*o.arm);v(n,[J(je,25*a,Ae+Math.PI/2),J(je,25*a,Ae-Math.PI/2)],6,e.shirt2??"#ffd400")}}if(K!==1){if(xe&&!Ne&&Gn(n,xe,le,j,_,r,ut,t.fase??0,Ze),e.relogio&&_===1&&v(n,[J(J(le,-10,j),13*a,j+Math.PI/2),J(J(le,-10,j),13*a,j-Math.PI/2)],10,e.relogio),e.tatuagem&&_===-1&&!e.jacket){let Te=J(Q,60*o.arm,j);v(n,O(Te[0],Te[1],9,9,0,5),2.2,"#2b3a5e"),v(n,[J(Te,-16,j),J(Te,16,j)],1.6,"#2b3a5e")}if(Le&&(t.blades??0)>.02)for(let Te of[-1,0,1]){let je=J(J(le,-46,j),Te*10,j+Math.PI/2),rt=J(je,50+150*t.blades-Math.abs(Te)*24,j);E(n,[J(je,5,j+Math.PI/2),rt,J(je,5,j-Math.PI/2)],"#e8eef6",r,{rim:2.5})}}},Ln=(_,w)=>{let C=ue(_),W=_*se(w[0]),K=w[1],Q=N===0&&Math.abs(w[0])>44,le=Q?[C[0]+Math.sin(W)*x,C[1]+Math.cos(W)*x]:[C[0]+Math.sin(W)*x*(1-.22*K)+_*10*K,C[1]+Math.cos(W)*x*(1-.22*K)],Ae=W-Math.sign(W||1)*K*1.85,j=Q?[le[0]+Math.sin(Ae)*M,Math.min(b-I,le[1]+Math.cos(Ae)*M)]:[le[0]+Math.sin(W*.4)*M*(1-.22*K)-_*6*K,b-I];if(N>0){let _e=[C[0]+B*x*.95*s+_*16*(1-s),C[1]+U],Te=[_e[0]+B*8*s+_*4*(1-s),b-I];le[0]=D(le[0],_e[0],N),le[1]=D(le[1],_e[1],N),j[0]=D(j[0],Te[0],N)}if(!Q&&Ce&&K>0&&N<1){let _e=(1-N)*s*K;le[0]+=yt*x*.42*_e-_*10*K*s,j[0]-=yt*M*.1*_e}Ve[_<0?0:1]={H:C,K:[le[0],le[1]],A:[j[0],j[1]]};let ie=j[1]+I,ne=_===ge,Le=et(e.pants,ne),Ze=et(e.skin,ne);if(l){let _e=(1-s)*(60*K*(1-N)+150*N),Te=Z(s/.6,0,1),je=Te*Te*(3-2*Te);Ao(Ge(ne),{s:_*he,H:C,K:[le[0],le[1]],A:[j[0],j[1]],chao:ie,z:[0,_e*he,N*150*(1-s)*he],pe:D(ve?180-_*22:Q?_*70:_*22,yt*90,je),ar:Math.max(0,975-ie)});return}let xe=s>.2?Math.sign(i):_*.35,ut=50+30*s,Ne=e.calcado??(e.chinelo?"chinelo":"tenis");if(Ne==="chinelo"||Ne==="sandalia"){let _e=j[0]+(s<.3?_*8:xe*14),Te=s<.3?30:46;E(n,We([[_e-Te,ie-5],[_e+Te,ie-5]],[10,10]),et(e.shoes,ne),r,{rim:2.5}),E(n,s<.3?O(_e,ie-20,24,16):We([[j[0]-xe*8,ie-22],[j[0]+xe*34,ie-16]],[28,22]),Ze,r,{rim:3}),v(n,s<.3?S([_e-22,ie-12],[_e,ie-30],[_e+22,ie-12],6):[[j[0]+xe*12,ie-30],[j[0]+xe*22,ie-10]],7,et(e.shoes,ne)),Ne==="sandalia"&&v(n,s<.3?[[_e-20,ie-34],[_e+20,ie-34]]:[[j[0]-xe*8,ie-34],[j[0]-xe*4,ie-12]],6,et(e.shoes,ne))}else if(Ne==="descalco"){if(E(n,s<.3?O(j[0]+_*8,ie-14,30,15):We([[j[0]-xe*12,ie-18],[j[0]+xe*40,ie-10]],[30,18]),Ze,r,{rim:3}),s<.3)for(let _e=0;_e<4;_e++)v(n,[[j[0]+_*8-16+_e*10,ie-6],[j[0]+_*8-16+_e*10,ie-13]],2,H(Ze,[.72,.6,.58]))}else{let _e=Ne==="botina"?1.5:1,Te=Ne==="sapato"?4:Ne==="tenisMola"?14:8,je=Ne==="sapato"?H(e.shoes,[.55,.55,.6]):e.sole;if(s<.3){let rt=j[0]+_*8,On=[...O(rt,ie-14*_e,34,26*_e,0,24,180,360),[rt+34,ie-2],[rt-34,ie-2]];if(E(n,On,et(e.shoes,ne),r,{rim:3.5}),Ne==="botina")for(let mn=0;mn<3;mn++)v(n,[[rt-8,ie-46+mn*10],[rt+8,ie-46+mn*10]],2.5,H(e.shoes,[.6,.6,.6]));v(n,[[rt-32,ie-2-Te*.5],[rt+32,ie-2-Te*.5]],Te,je)}else{let rt=[j[0]+xe*ut,ie-8],On=[j[0]-xe*(14+10*s),ie-6],mn=[[On[0],ie-34*_e],...S([j[0]+xe*10,ie-40*_e],[j[0]+xe*ut*.7,ie-30],[rt[0],ie-14],6),[rt[0]+xe*4,ie-2],[On[0],ie-2]];E(n,mn,et(e.shoes,ne),r,{rim:3.5}),v(n,[[On[0]+xe*2,ie-3-Te*.5],[rt[0]+xe*2,ie-3-Te*.5]],Te,je)}}let ht=e.shorts||e.skirt||e.vestido;E(n,We([le,[j[0],j[1]-2]],[(ht?42:54)*a,(ht?34:46)*a]),ht?Ze:Le,r),E(n,We([C,le],[(ht?54:68)*a,(ht?44:58)*a]),ht?Ze:Le,r),e.shorts&&E(n,We([J(C,-10,W),J(C,x*.5,W)],[74*a,66*a]),Le,r)},tt=Kt*o.head,Ye=[X(L)+(l?i*10:i*6+(Ce?yt*s*8:0)),L-6+(l?3:0)];Ce&&(pe={ombroX:108*o.sw-22,ombroY:F+16,ombroZ:-6,braco:150*o.arm,antebraco:136*o.arm,shY:F,waistY:T,hipY:P,HW:80*o.hw,hy:Ye[1]-tt,R:tt,eixo:_=>X(_)+i*8,psi:$e});let de=[Qe(-1,u),Qe(1,m)],wt=null;if(l)for(let _ of[1,-1]){let w=_<0?t.propL:t.propR,C=w?It[w]?.outra:void 0,W=_<0?m:u;if(!w||!C||(_<0?t.propR??t.maoR??t.alvoR:t.propL??t.maoL??t.alvoL))continue;let K=_<0?0:1,Q=de[K],le=Pn(Me(_,Q.S0,Q.W,_<0?u:m)),Ae=Jn(w,Q.W,Q.fa,le),j=de[1-K].S0,ie=Me(-_,j,de[1-K].W,W);if(ie.solto*=1-Z((_<0?t.alvoLk:t.alvoRk)??((_<0?t.alvoL:t.alvoR)?1:0),0,1),ie.solto<.02||Ce&&Math.abs(W[1])>50)continue;let ne=Ys(Ae.C,Ae.ang,C(le)),Le=ne;for(let xe=0;xe<8;xe++){let ut=pn({...ie,prop:void 0,W:Le}),Ne=J(Le,32,ut.fa);Le=[Le[0]+(ne[0]-Ne[0])*.7,Le[1]+(ne[1]-Ne[1])*.7]}let Ze=de[1-K].W;de[1-K]=pn({...ie,prop:void 0,W:[D(Ze[0],Le[0],ie.solto),D(Ze[1],Le[1],ie.solto)]}),ie.solto>.5&&(wt={s:-_,prop:w});break}let en=_=>(_<0?t.handL:t.handR)??"relaxed",Gt=de.map((_,w)=>Ce&&_.b3&&pe&&!Pe[w]?go(_.b3,w?1:-1,ge,pe,[Ye[0],Ye[1]-tt]):l?So(_,w?1:-1,ge,ve,[Ye[0],Ye[1]-tt],tt):null),Dn=()=>{let _=t.pegaL?-1:1,w=_<0?0:1,C=Me(_,de[w].S0,de[w].W,_<0?u:m),W=Math.sin(pn({...C,W:er(t.solto.tipo,t.solto.C,C)}).fa);return Mi(W,Pn(C))};l&&!ve&&Gt.forEach((_,w)=>{let C=w?t.propR:t.propL;_&&C&&(w?1:-1)===ge&&s<.37&&It[C]?.postura&&(!Ce||Pe[w])&&(_.cima=1,_.baixo=Math.max(1,_.baixo)),_&&(C==="microfone"||C==="pao")&&de[w].W[1]<F+120&&(_.baixo=2)});let Nn=_=>{l&&t.solto&&_===(t.pegaL?Gt[0].baixo:t.pegaR?Gt[1].baixo:1)&&Zs(n,t.solto.tipo,t.solto.C,t.solto.ang??0,t.solto.l??Dn(),r,{cor:t.solto.cor,fase:t.fase,at:s,chao:b});for(let w of wt?[-wt.s,wt.s]:ge?[ge,-ge]:[-1,1]){let C=w<0?0:1,W=Gt[C],K=w<0?u:m;l&&Ce&&!ve&&w!==ge&&W.cima===1&&W.baixo===0&&(w<0?t.maoL:t.maoR)?.em!=="costas"&&(W.baixo=1),W.baixo===_&&W.cima===_?Ee(w,K,en(w),de[C],0):(W.baixo===_&&Ee(w,K,en(w),de[C],2),W.cima===_&&Ee(w,K,en(w),de[C],1))}},tn=()=>{for(let[_,w]of[[e.mochila,0],[e.mochilaTermica,34]]){if(!_)continue;let C=X(F+90)-i*(60+w),W=(oe+16+w)*(1-.45*s)+w*s,K=F-6-w*1.4,Q=T+16;E(n,[[C-W,K+14],[C-W+14,K],[C+W-14,K],[C+W,K+14],[C+W,Q],[C-W,Q]],_,r),v(n,[[C-W+8,K+40],[C+W-8,K+40]],3,H(_,[.7,.7,.78]))}};if(ve||tn(),e.esferasCostas){let _=n.g;for(let w=0;w<5;w++){let C=Math.PI*.92+w/4*Math.PI*1.16+Math.sin((t.fase??0)*3+w)*.06,W=X(F)+Math.cos(C)*168,K=F+35+Math.sin(C)*168;_.save(),_.shadowColor=e.esferasCostas,_.shadowBlur=22,E(n,O(W,K,16,16,0,20),"#1e293b",r,{rim:3}),n.poly(O(W,K,9,9,0,16),e.esferasCostas,0),_.restore()}}if(e.capa){let _=i>=0?-1:1,w=(t.hairSwing??0)*24+Math.sin((t.fase??0)*4.8)*18,C=X(F)-oe-8,W=X(F)+oe+8,K=b-52,Q=e.capaForro??H(e.capa,[.78,.78,.88]),le=[[C,F+6],[W,F+6],...S([W+_*24,T],[W+_*68+w*.8,P+90],[W+_*92+w*1.2,K-8],8),...S([X(K)+_*65+w,K+14],[X(K)+_*10+w*.5,K-6],[C+_*45+w*.6,K+10],8),...S([C+_*32+w*.4,P+90],[C+_*12,T],[C,F+6],8)];E(n,le,Q,r,{rim:3.5});for(let Ae of[-.35,.05,.42])v(n,S([X(F)+Ae*oe,F+24],[X(P)+Ae*oe*1.3+_*38+w*.5,P+60],[X(K)+Ae*oe*1.6+_*64+w,K-12],8),3,H(Q,[.72,.72,.8]))}if(e.cachecol){let _=i>=0?-1:1,w=(t.hairSwing??0)*24+Math.sin((t.fase??0)*5.2)*16,C=X(L)+i*8,W=[[C+_*14,L+10],...S([C+_*72,L+12+w*.4],[C+_*128,L+46+w*.8],[C+_*158,L+96+w],8),[C+_*134,L+124+w],...S([C+_*104,L+80+w*.8],[C+_*56,L+46+w*.4],[C+_*8,L+38],8)];E(n,W,H(e.cachecol,[.85,.85,.92]),r,{rim:3})}if(e.chapeu==="bandana"){let _=i>=0?1:-1,w=Math.sin((t.fase??0)*6)*10,C=e.chapeuCor??"#dc2626",W=Ye[0]-_*tt*.88,K=Ye[1]-tt-34;for(let Q of[0,16])E(n,[[W,K+Q*.4],...S([W-_*32,K+Q-6+w*.4],[W-_*68,K+Q+8+w],[W-_*96,K+Q+24+w],6),[W-_*88,K+Q+36+w],...S([W-_*60,K+Q+18+w],[W-_*28,K+Q+8+w*.4],[W,K+Q*.4+10],6)],H(C,[.86,.86,.92]),r,{rim:2})}ve||ai(n,e,Ye[0],Ye[1]-tt,tt,i,r,t.hairSwing??0),Ce||l?(ge&&Ln(ge,ge<0?d:f),Nn(0)):ge&&(Ln(ge,ge<0?d:f),Ee(ge,ge<0?u:m,(ge<0?t.handL:t.handR)??"relaxed"));for(let _ of[-1,1])_!==ge&&Ln(_,_<0?d:f);let Fi=[[X(T+26)-ae*.96,T+26],[X(T+26)+ae*.96,T+26],[ue(1)[0]+34*G,P+26],[X(P),P+34],[ue(-1)[0]-34*G,P+26]];if(e.skirt||e.vestido){let _=P+x*(e.vestido?.85:.62),w=(ae+(e.vestido?44:34))*(1-.2*s),C=e.vestido?e.shirt:e.pants,W=[[X(T+26)-ae*.92,T+24],[X(T+26)+ae*.92,T+24],[X(_)+w+10,_],...S([X(_)+w,_+4],[X(_),_+16],[X(_)-w,_+4],8),[X(_)-w-10,_]];if(l&&e.skirt&&!e.vestido){let Q=P-26,le=ae*.84;W[0]=[X(Q)+i*6-le,Q],W[1]=[X(Q)+i*6+le,Q]}let K=l&&N>.02?un([...W.slice(0,2),...Ve.flatMap(Q=>[...O(Q.H[0],Q.H[1],40*a,40*a,0,16),...O(D(Q.H[0],Q.K[0],.86*N),D(Q.H[1]+70*(1-N),Q.K[1]+6,N),37*a,37*a,0,16)])]):null;if(E(n,K??W,C,r),e.vestido&&e.estampa&&n.clip(W,()=>Cn(n,e.estampa,C,e.shirt2??"#f8f4ea",T,_+30)),!K)for(let Q of[-.5,0,.5])v(n,[[X(T)+Q*ae*.8,T+40],[X(_)+Q*w*1.1,_+8]],3,H(C,[.7,.7,.78]))}else if(l){let _=o.hw*G,w=C=>X(C)+i*4;n.poly([[w(P-26)-66*_,P-30],[w(P-26)+66*_,P-30],[w(P)+58*_,P+16],[w(P)+12*_,P+40],[w(P)-12*_,P+40],[w(P)-58*_,P+16]],e.pants,0),s<.7&&v(n,S([w(P)+3,P-10],[w(P)+4,P+14],[w(P),P+40],6),2.6,H(e.pants,[.62,.54,.6]))}else E(n,Fi,e.pants,r);let Be=X(L)+i*8;e.moletom&&!e.capuz&&E(n,O(Be-i*20,L+6,74*(1-.3*s),34),H(e.jacket??e.shirt,[.82,.82,.9]),r),l||E(n,We([[Be,L-34],[Be,L+26]],[50*a,54*a]),H(e.skin,[.9,.86,.88]),r,{shadow:!1,rim:0});let ct=l?Po(Ge(),St):[[X(L+28)-34*G,L+26],...S([X(F)-oe+20,F+2],[X(F)-oe-6,F+40],[X(F+110)-oe+18,F+150],6),[X(T)-De-6,T],[X(T+40)-ae,T+40],[X(T+40)+ae,T+40],[X(T)+De+6,T],...S([X(F+110)+oe-18,F+150],[X(F)+oe+6,F+40],[X(F)+oe-20,F+2],6),[X(L+28)+34*G,L+26]],mr=()=>{if(!(o.belly>0))return null;let _=i>=0?1:-1,w=X(T-20)+_*s*(o.preg?110:40),C=o.preg?T-16:T-12;return O(w,C,(o.preg?ae*.9:ae*1.02+10)*(1-.3*s)+s*(o.preg?70:40),o.preg?88:74,0,40)};l&&o.belly>0&&E(n,mr(),e.shirt,r);let q=X(F)+i*26;if(e.jacket&&!ve){l?Ei(Ge(),St,ct,ve?[de[1].S0,de[0].S0]:[de[0].S0,de[1].S0],ve?[de[1].E,de[0].E]:[de[0].E,de[1].E],e.jacket):E(n,ct,e.jacket,r,{flat:.45});let _=44*(1-.3*s),w=[[q-_,L+22],...S([q-22,L+24],[q,L+40],[q+22,L+24],5),[q+_,L+22],[q+_*.82,T+40],[q-_*.82,T+40]];n.clip(ct,()=>{E(n,w,e.shirt,r,{rim:3}),e.estampa&&n.clip(w,()=>Cn(n,e.estampa,e.shirt,e.shirt2??"#f8f4ea",L,T+50))});for(let C of[-1,1]){if(C*i>.6)continue;let W=1-.45*s;E(n,[[q+C*36*W,L+14],[q+C*70*W,L+24],[q+C*50*W,L+76]],H(e.jacket,[.86,.88,.96]),r,{rim:3})}e.print&&s<.6&&tr(n,e.print,q,L+92,_*1.6,e.shirt)}else if(e.semCamisa){l?Ei(Ge(),St,ct,ve?[de[1].S0,de[0].S0]:[de[0].S0,de[1].S0],ve?[de[1].E,de[0].E]:[de[0].E,de[1].E],e.skin):E(n,ct,e.skin,r,{flat:.45});let _=H(e.skin,[.78,.64,.62]),w=H(e.skin,[.62,.44,.44]),C=1-.42*s;n.clip(ct,()=>{for(let W of[-1,1])v(n,S([q+W*6*C,F+62],[q+W*34*C,F+74],[q+W*60*C,F+56],6),3.6,_);v(n,[[q,F+74],[q,T+6]],2.8,_);for(let W of[104,134])v(n,[[q-26*C,F+W],[q-6*C,F+W+4]],2.6,_),v(n,[[q+6*C,F+W+4],[q+26*C,F+W]],2.6,_);v(n,[[q+22*C,F+34],[q+48*C,F+52]],3.2,w),v(n,[[q+28*C,F+46],[q+44*C,F+58]],2.4,w),v(n,[[q-44*C,F+92],[q-24*C,F+104]],2.8,w)})}else l?Ei(Ge(),St,ct,ve?[de[1].S0,de[0].S0]:[de[0].S0,de[1].S0],ve?[de[1].E,de[0].E]:[de[0].E,de[1].E],e.shirt):E(n,ct,e.shirt,r,{flat:.45}),e.estampa&&n.clip(ct,()=>Cn(n,e.estampa,e.shirt,e.shirt2??"#f8f4ea",L,T+50)),e.tank&&n.clip(ct,()=>{for(let _ of[-1,1]){let w=X(F)+_*(oe+10),C=q+_*30;E(n,[[C+_*8,L+10],[w,F-10],[w,F+110],...S([X(F)+_*(oe-6),F+100],[X(F)+_*(oe-34),F+50],[C+_*18,L+40],6)],e.skin,r,{rim:0,shadow:!1})}E(n,S([q-34,L+20],[q,L+80],[q+34,L+20],10),e.skin,r,{rim:0,shadow:!1})}),e.time?v(n,[[q-30,L+24],[q,L+62],[q+30,L+24]],8,e.shirt2??"#ffd400"):l||v(n,S([q-30,L+26],[q,L+48],[q+30,L+26],6),5,H(e.shirt,[.7,.7,.8])),e.print&&s<.6&&!o.belly&&tr(n,e.print,q,L+110,118*(1-.4*s),e.shirt);if(l){let _=Co(Ge(),St,[Ye[0],Ye[1]-tt],tt);if(ve&&!e.semCamisa){let w=Math.floor(_.length/2),C=_[0][1],W=[..._.slice(w),_[0]].map(([K,Q])=>[K,C+(Q-C)*.5]);n.poly([...W,..._.slice(0,w+1).map(([K,Q])=>[K,Q+5])],e.shirt,0),v(n,W,5,H(e.shirt,[.7,.7,.8]))}else!e.semCamisa&&!e.time&&v(n,_.slice(0,Math.floor(_.length/2)+1),5,H(e.shirt,[.7,.7,.8]))}if(o.belly>0){let _=mr(),w=(e.vestido||!e.jacket,e.shirt);E(n,_,w,r,l?{rim:0,shadow:!1}:{flat:.4}),e.estampa&&n.clip(_,()=>Cn(n,e.estampa,w,e.shirt2??"#f8f4ea",T-96,T+70)),e.print&&s<.6&&tr(n,e.print,q,(o.preg?T-16:T-12)-10,110,e.shirt)}if(e.time&&s<.75){let _=q-34*(1-s),w=F+62;E(n,O(_,w,17,17),e.shirt2??"#ffd400",r,{shadow:!1,rim:2.5}),n.poly(O(_,w,10,10),e.shirt,0),n.dot(_,w,4,e.shirt2??"#ffd400")}if(e.moletom&&s<.8){let _=e.jacket??e.shirt,w=1-.4*s;E(n,[[q-50*w,T-30],[q+50*w,T-30],[q+64*w,T+30],[q-64*w,T+30]],H(_,[.92,.92,.97]),r,{rim:2.5});for(let C of[-1,1])v(n,[[q+C*14*w,L+32],[q+C*16*w,L+96]],4,"#f4f1ea")}if(e.colete){let _=1-.4*s;n.clip(ct,()=>{for(let w of[-1,1]){if(w*i>.6)continue;let C=[[q+w*26*_,L+26],[X(F)+w*(oe+20),F+10],[X(F)+w*(oe+20),T+44],[q+w*22*_,T+44]];E(n,C,e.colete,r,{rim:3});for(let W of[F+70,T-6])v(n,[[q+w*26*_,W],[X(W)+w*(oe+12),W]],10,"#e9edf2")}})}if(e.avental&&s<.85){let _=1-.35*s,w=L+64,C=P+x*.55;E(n,[[q-40*_,w],[q+40*_,w],[q+(De+4)*_,T],[q+(ae+6)*_,C],[q-(ae+6)*_,C],[q-(De+4)*_,T]],e.avental,r),v(n,[[q-36*_,w],[q-22*_,L+18]],5,e.avental),v(n,[[q+36*_,w],[q+22*_,L+18]],5,e.avental),v(n,[[X(T)-De-8,T+4],[X(T)+De+8,T+4]],5,H(e.avental,[.75,.75,.82])),E(n,[[q-26*_,T+30],[q+26*_,T+30],[q+26*_,T+64],[q-26*_,T+64]],H(e.avental,[.9,.9,.96]),r,{shadow:!1,rim:2})}if(e.jaleco&&s<.9){let _=e.jacket??"#f4f4f0",w=P+x*.6,C=1-.4*s;for(let W of[-1,1])E(n,[[q+W*8*C,T+30],[X(T)+W*(ae+10),T+30],[X(w)+W*(ae+22),w],[q+W*14*C,w]],_,r,{rim:3})}if(ve)tn();else if((e.mochila||e.mochilaTermica)&&s<.6)for(let _ of[-1,1])v(n,S([X(F)+_*(oe-34),F-2],[X(F+60)+_*(oe-24),F+70],[X(T)+_*(De-6),T+6],6),12,H(e.mochila??e.mochilaTermica,[.78,.78,.86]));if(e.pochete&&s<.8&&(v(n,[[X(F)+oe-30,F+8],[X(T)-De+10,T+10]],9,H(e.pochete,[.6,.6,.66])),E(n,We([[q-34,F+110],[q+20,F+96]],[44,40]),e.pochete,r,{rim:3})),e.corrente&&s<.8&&(v(n,S([q-26,L+26],[q,L+74],[q+26,L+26],10),4,Vn),n.dot(q,L+76,6,Vn)),e.cracha&&s<.8&&(v(n,[[q-22,L+26],[q-4,L+112],[q+22,L+26]],3.5,e.cracha),E(n,[[q-20,L+108],[q+14,L+108],[q+14,L+150],[q-20,L+150]],"#f8f4ea",r,{shadow:!1,rim:2}),n.poly([[q-16,L+114],[q+10,L+114],[q+10,L+122],[q-16,L+122]],e.cracha,0)),e.tie&&s<.75){let _=[[q-9,L+30],[q+9,L+30],[q+6,L+46],[q+15,T+10],[q,T+26],[q-15,T+10],[q-6,L+46]];E(n,_,e.tie,r,{rim:2.5})}if(e.capa){let _=X(F)-oe+6,w=X(F)+oe-6,C=[[_,F+6],...S([Be-34,L+22],[Be,L+34],[Be+34,L+22],8),[w,F+6],[w-10,F+32],...S([Be+28,L+56],[Be,L+64],[Be-28,L+56],8),[_+10,F+32]];E(n,C,e.capa,r,{rim:3}),E(n,O(q,L+48,12,12,0,16),Vn,r,{shadow:!1,rim:2})}if(e.cachecol){let _=46*(1-.28*s),w=[...S([Be-_,L-2],[Be,L+6],[Be+_,L-2],8),...S([Be+_+5,L+26],[Be,L+38],[Be-_-5,L+26],8)];E(n,w,e.cachecol,r,{rim:3}),v(n,S([Be-_+4,L+12],[Be,L+22],[Be+_-4,L+12],8),3.2,H(e.cachecol,[.74,.74,.82])),e.cachecol2&&v(n,S([Be-_+8,L+22],[Be,L+31],[Be+_-8,L+22],8),6,e.cachecol2)}if(e.faixaCintura){let _=e.faixaCintura,w=H(_,[.76,.76,.86]),C=X(T+26)-(ae+6),W=X(T+26)+(ae+6),K=[...S([C,T+12],[X(T+14),T+22],[W,T+12],6),...S([W+3,T+44],[X(T+44),T+52],[C-3,T+44],6)];E(n,K,_,r,{rim:2.5}),v(n,S([C+4,T+28],[X(T+28),T+37],[W-4,T+28],6),3,w);let Q=i>=0?-1:1,le=(t.hairSwing??0)*18+Math.sin((t.fase??0)*5.8)*14,Ae=X(T+30)+Q*(ae*.42),j=T+38;for(let[ie,ne]of[[112,0],[88,Q*18]])E(n,[[Ae+ne-10,j],[Ae+ne+10,j],...S([Ae+ne+Q*18+le*.4,j+ie*.55],[Ae+ne+Q*28+le,j+ie],[Ae+ne+Q*10+le,j+ie+6],6),[Ae+ne-10+Q*12+le*.7,j+ie*.55]],_,r,{rim:2});E(n,O(Ae,j,15,13,0,14),_,r,{shadow:!1,rim:2})}if(e.core&&s<.7){let[_,w]=[q-26*(1-s),F+70],C=n.g;C.save(),C.shadowColor="#ffd35a",C.shadowBlur=26,n.poly(O(_,w,20,20),"#3a3f4a",0),C.restore(),n.poly(O(_,w,12,12),"#ffe28a",0),n.poly(O(_,w,6,6),"#fffbe8",0),v(n,O(_,w,20,20),3,"#9aa3b2")}if(Ce||l)Nn(1);else if(ge){let _=-ge;Ee(_,_<0?u:m,(_<0?t.handL:t.handR)??"relaxed")}else for(let _ of[-1,1])Ee(_,_<0?u:m,(_<0?t.handL:t.handR)??"relaxed");o.head!==1&&(n.g.save(),n.g.translate(Ye[0],Ye[1]),n.g.scale(o.head,o.head),n.g.translate(-Ye[0],-Ye[1]));try{Qu(n,e,t,[Ye[0],Ye[1]-Kt],i,r,!0)}finally{o.head!==1&&n.g.restore()}(Ce||l)&&Nn(2),t.juntas&&Ve[0]&&Ve[1]&&t.juntas({ombro:[de[0].S0,de[1].S0],cotovelo:[de[0].E,de[1].E],punho:[de[0].W,de[1].W],quadril:[Ve[0].H,Ve[1].H],joelho:[Ve[0].K,Ve[1].K],tornozelo:[Ve[0].A,Ve[1].A],pescoco:[X(L),L],cabeca:[Ye[0],Ye[1]-tt],R:tt,chao:b,braco3:[de[0].b3,de[1].b3],...l?{ponta:[-1,1].map((_,w)=>Mo(de[w],_<0?t.handL:t.handR,_<0?t.pulsoL:t.pulsoR,a))}:{}}),t.field&&Ku(n,g,(b+L-Kt*2)/2,t.field,t.fieldHit??0)},nr="#8e98a8",Pi="#ffcf4a",Ju=(n,e,t,i,s,r,o,a,l,c,u)=>{let m=l?H(nr,[.8,.8,.86]):nr;Do(n,i,r,o,a,m,c),E(n,We([t,J(i,-6,r)],[44,40]),m,c),E(n,We([e,t],[52,46]),H(m,[.92,.94,1]),c);let h=n.g;if(h.save(),h.shadowColor=Pi,h.shadowBlur=12,v(n,[J(t,14,r),J(i,-24,r)],3.5,Pi),v(n,[J(e,26,s),J(t,-16,s)],3.5,Pi),n.poly(O(t[0],t[1],9,9),Pi,0),h.restore(),v(n,[J(J(t,34,r),18,r+Math.PI/2),J(J(t,34,r),18,r-Math.PI/2)],3,H(m,[.6,.6,.66])),u>.02)for(let d of[-1,0,1]){let f=J(J(i,-46,r),d*10,r+Math.PI/2),p=J(f,50+150*u-Math.abs(d)*24,r);E(n,[J(f,5,r+Math.PI/2),p,J(f,5,r-Math.PI/2)],"#e8eef6",c,{rim:2.5})}},Ku=(n,e,t,i,s)=>{let r=n.g,o=290,a=470,l=O(e,t,o,a,0,72);if(r.save(),r.globalAlpha=.18*i,n.poly(l,"#9fe8ff",0),r.globalAlpha=(.55+.45*s)*i,r.shadowColor="#7fe0ff",r.shadowBlur=24,r.beginPath(),n.path(l,!0),r.strokeStyle="#c8f6ff",r.lineWidth=6,r.stroke(),s>0){r.globalAlpha=s*i;for(let c=-3;c<=3;c++)for(let u=-5;u<=5;u++){let m=e+c*70+u%2*35,h=t+u*60;((m-e)/o)**2+((h-t)/a)**2>.95||v(n,O(m,h,32,32,0,6),2.5,"#d8fbff")}}r.restore()},tr=(n,e,t,i,s,r)=>{let o=n.g,[a,l]=n.P(t,i);o.save(),o.font="bold 22px Arial",o.textAlign="center",o.textBaseline="middle";let c=o.measureText(e).width,u=Math.min(1,s/c);o.translate(a,l),o.scale(u,u),o.globalAlpha=.55;let m=parseInt(r.slice(1,3),16)+parseInt(r.slice(3,5),16)+parseInt(r.slice(5,7),16);o.fillStyle=m>450?"#2b2f45":"#fdf8ee",o.fillText(e,0,0),o.restore()},Lo=(n,e,t)=>{let i=o=>[1,3,5].map(a=>parseInt(o.slice(a,a+2),16)),s=i(n),r=i(e);return"#"+s.map((o,a)=>Math.round(D(o,r[a],t)).toString(16).padStart(2,"0")).join("")},$u=(n,e,t,i,s,r)=>{let o=[];for(let u=0;u<=150;u++){let m=se(-232+u/150*284),h=1+.055*Math.abs(Math.sin(u/150*Math.PI*13)),d=Math.max(0,Math.sin(m));o.push([t+Math.cos(m)*s*(1.24+.12*d)*h,i+Math.sin(m)*s*(1.14+.16*d)*h])}let a=o[o.length-1],l=o[0],c=i+s*.84;o.push(...S([a[0]-8,a[1]+5],[a[0]-s*.2,a[1]+4],[t+s*.5,c],8),...S([t-s*.5,c],[l[0]+s*.2,l[1]+4],[l[0]+8,l[1]+5],8)),E(n,o,e,r,{flat:.5});for(let u of[-1,1])for(let[m,h]of[[1.08,.1],[1.12,.48],[.96,.82]])v(n,S([t+u*s*m-8,i+s*h],[t+u*s*m,i+s*h+13],[t+u*s*m+8,i+s*h],6),3,H(e,[1.6,1.5,1.45]))},ju=(n,e)=>{let t=e.fase??(e.breathe??0)*3,i=Math.sin(t*1.3),s=Math.sin(t*.83+1.7);return e.expr==="smile"&&(n={...n,lidUp:[.95,.95],lidLow:[.2,.2],mouthOpen:0,mouthCorner:[.75,.75],mouthW:1,cheek:.35}),{...n,look:e.look??n.look,mouthCorner:[n.mouthCorner[0]+.1+.1*i,n.mouthCorner[1]+.1+.14*s],browOut:[n.browOut[0]+.12*s,n.browOut[1]+.12*i],browIn:[n.browIn[0]+.08*i,n.browIn[1]+.08*i]}},Qu=(n,e,t,i,s,r=se(-125),o=!1)=>{let a=!!e.anat?.fem&&!e.material,l=a&&Ti(e)>0,c=a?{...e,cilios:!0,sobrancelha:"fina",blush:!0,lip:e.labio??(l?Lo(e.skin,"#c2455a",.5):Lo(e.skin,"#d9707c",.28))}:e,u=o?null:nn(c.material),m=a&&t.face===void 0?ju(sn(t.expr??"neutral"),t):t.face!==void 0?sn(t.face,t.faceAmt??1):t.headPitch?sn(t.expr??"neutral"):null,h=m&&t.headPitch?{...m,headPitch:m.headPitch+t.headPitch}:m,d=Math.abs(s),f=Kt,[p,g]=i,b=se((t.headTilt??0)+(h?h.headTilt:0)),x=n.rot;n.rot=b?[b,p,g+f]:null;let M=t.expr??"neutral",I=!!c.anat&&!c.material,A=p+s*f*(I?.37:.5),N=I?s*.29:s,B=c.jacket??c.shirt;c.cabeloCheio&&I&&!c.capuz&&$u(n,c.hair,p-s*f*.3,g,f,r),!o&&!c.capuz&&ai(n,c,p,g,f,s,r,t.hairSwing??0),c.capuz?E(n,O(p-s*10,g-12,f+24,f+8,0,48),H(B,[.82,.82,.9]),r):yr(n,c,p,g,f,s,r),c.hairStyle==="coque"&&!t.costas&&E(n,O(p-s*30,g-f-8,34,30),c.hair,r);let U=()=>{let P=s>0?-1:1,G=p+P*f*D(.94,.46,d);eh.includes(c.hairStyle)&&(E(n,O(G,g+10,17,22),c.skin,r,{rim:3,shadow:!1}),v(n,S([G+P*3,g-1],[G+P*-8,g+8],[G+P*2,g+20],5),3,H(c.skin,[.72,.6,.58])),li(n,c.brinco,G,g+10,r))};if(I)for(let P of[-1,1]){if(d>.12&&!t.costas&&P*s<0)continue;let G=p+P*f*(.94-(P*s>0?.5*d:.3*d));E(n,O(G,g+10,18,22),c.skin,r,{rim:3}),t.costas||v(n,S([G+P*4,g+2],[G+P*9,g+10],[G+P*4,g+19],4),3,H(c.skin,[.72,.6,.58])),li(n,c.brinco,G,g+10,r)}else for(let P of[-1,1]){if(s*P>.55)continue;let G=p+P*f*.94*(1-.5*Math.max(0,s*P))-s*f*.4*(P*s<0?1:.2);E(n,O(G,g+10,18,22),c.skin,r,{rim:3}),v(n,S([G+P*4,g+2],[G+P*9,g+10],[G+P*4,g+19],4),3,H(c.skin,[.72,.6,.58])),li(n,c.brinco,G,g+10,r)}if(E(n,c.anat&&!c.material?O(p,g,f,f,0,56).map(([P,G])=>{let Y=Z((G-g)/f,0,1);return[p+s*5*Y+(P-p)*(1-(a?.2:.13)*Y*Y),G+(a?3:5)*Y*Y]}):O(p,g,f,f,0,56),c.skin,r,{flat:.5,rim:5}),t.costas){ih(n,c,p,g,f,s,r),th(c.hairStyle)&&ai(n,c,p,g,f,s,r,t.hairSwing??0),c.capuz||Xi(n,c.chapeu,c.chapeuCor??"#3a6ea5",c.chapeuCor2??"#f2c14e",p,g,f,s,r),c.fone&&Yi(n,c.fone,p,g,f,s,r),n.rot=x,u!==null&&nn(u);return}if(c.pele&&Er(n,c.pele,c.skin,p,g,f,A,N,r),Ar(n,c.barba,c.barbaCor??c.hair,p,g,f,A,N,r),c.blush&&!h)for(let P of[-1,1])N*P<-.6||(n.g.save(),n.g.globalAlpha=.32,n.poly(O(A+P*36*(1-.4*d),g+22,13,8),"#ff6f7d",0),n.g.restore());let k=s>=0?1:-1;if(a?v(n,S([A+2*k+s*5,g+10],[A+7*k+s*8,g+15],[A+1*k+s*4,g+19],6),3.8,H(c.skin,[.62,.48,.44])):I?v(n,S([A+2*k+s*5,g+1],[A+9*k+s*9,g+14],[A+1*k+s*4,g+20],6),4.5,H(c.skin,[.62,.48,.44])):d>.6?E(n,O(p+k*(f-3),g+12,13,11),c.skin,r,{shadow:!1,rim:3}):v(n,S([A+2*k,g+2],[A+8*k+s*6,g+14],[A+1*k,g+20],5),4.5,H(c.skin,[.62,.48,.44])),Sr(n,c,p,g,f,s,r)||(I?nh:No)(n,c,p,g,f,s,r),I&&d>.12&&!c.capuz&&U(),c.capuz){let P=n.g,G=O(p-s*8,g-6,f+24,f+22,0,48),Y=O(A+s*6,g+24,f*.82*(1-.25*d),f*.98,0,48);P.save(),n.path(G,!0),P.clip(),P.shadowColor="rgba(14,10,30,0.3)",P.shadowBlur=8,P.shadowOffsetY=4,P.beginPath(),P.rect(-5e3,-5e3,1e4,1e4),Y.forEach(([T,F],L)=>{let[X,oe]=n.P(T,F);L?P.lineTo(X,oe):P.moveTo(X,oe)}),P.closePath(),P.fillStyle=B,P.fill("evenodd"),P.shadowColor="transparent",kn(n,Y,B,r,4),v(n,Y,2,H(B,[.6,.6,.7])),P.restore();for(let T of[-1,1])s*T>-.5&&v(n,[[A+s*6+T*f*.5,g+f*.78],[A+s*6+T*f*.46,g+f*1.25]],4,"#f4f1ea")}if(c.hairStyle==="calvicie"&&wr(n,p,g,f),h){let P={...h,blush:c.blush?Math.max(h.blush,.65):h.blush,fx:t.sweat?{...h.fx,sweat:Math.max(h.fx.sweat??0,1)}:h.fx};if(vr(n,c,P,p,g,f,A,N,r,t.fase??0,t.blink??0),c.olhosGlow){let G=n.g;for(let Y of[-1,1]){if(N*Y<-.35&&d>.65)continue;let T=A+Y*26*(1-.35*Math.abs(N)),F=g-4,[L,X]=n.P(T,F);G.save(),G.globalCompositeOperation="lighter";let oe=G.createRadialGradient(L,X,2,L,X,28);oe.addColorStop(0,"#ffffff"),oe.addColorStop(.35,c.olhosGlow),oe.addColorStop(1,"rgba(0,0,0,0)"),G.fillStyle=oe,G.beginPath(),G.arc(L,X,28,0,Math.PI*2),G.fill(),G.restore()}}c.glasses&&!c.oculos&&qi(n,"redondo","#2b2733",A,g,N),c.patch&&Oo(n,c.patch,t.patchGlow??0,A,g,N,p)}else if(sh(n,c,t,M,A,g,N,p),rh(n,M,A+s*6,g+40,22*(1-.35*Math.abs(N))),t.sweat||M==="nervous"){let P=p+(s>0?-1:1)*(f-8),G=g-28;E(n,[[P,G-16],...S([P+9,G+2],[P,G+12],[P-9,G+2],6)],"#bfe6ff",r,{shadow:!1,rim:2.5})}Tr(n,c.barba,c.barbaCor??c.hair,A,g,N,r),qi(n,c.oculos,c.oculosCor??"#2b2733",A,g,N),c.capuz||Xi(n,c.chapeu,c.chapeuCor??"#3a6ea5",c.chapeuCor2??"#f2c14e",p,g,f,s,r),t.luzTela&&Pr(n,p,g,f,t.luzTela),c.fone&&Yi(n,c.fone,p,g,f,s,r),n.rot=x,u!==null&&nn(u)},Cn=(n,e,t,i,s,r)=>{let o=n.g,a=-200,l=800;switch(e){case"listras":for(let c=s;c<r;c+=28)n.poly([[a,c],[l,c],[l,c+12],[a,c+12]],i,0);break;case"xadrez":o.save(),o.globalAlpha=.5;for(let c=s;c<r;c+=40)n.poly([[a,c],[l,c],[l,c+16],[a,c+16]],i,0);for(let c=a;c<l;c+=40)n.poly([[c,s],[c+16,s],[c+16,r],[c,r]],i,0);o.restore();break;case"poa":for(let c=s,u=0;c<r;c+=30,u++)for(let m=a+u%2*15;m<l;m+=30)n.dot(m,c,5,i);break;case"floral":case"chita":{let c=e==="chita",u=c?74:50,m=c?13:6,h=c?["#c5283d","#f2c14e","#3a6ea5"]:[i];for(let d=s,f=0;d<r+u;d+=u,f++)for(let p=a+f%2*u*.5,g=0;p<l;p+=u,g++){let b=h[(g+f)%h.length];c&&n.poly(O(p+18,d+14,14,7,30),"#2e8b57",0);for(let x=0;x<5;x++){let M=x/5*Math.PI*2;n.dot(p+Math.cos(M)*m,d+Math.sin(M)*m,m*.75,b)}n.dot(p,d,m*.55,c?"#fff3c4":"#f2c14e")}break}case"camuflado":{let c=m=>{let h=Math.sin(m*12.9898)*43758.5453;return h-Math.floor(h)},u=[i,H(t,[.7,.72,.68]),He(t,i,.5)];for(let m=0;m<70;m++){let h=a+c(m)*(l-a),d=s+c(m+99)*(r-s);n.poly(O(h,d,18+c(m+7)*22,10+c(m+3)*14,c(m+5)*180,14),u[m%3],0)}break}case"degrade":{let[,c]=n.P(0,s),[,u]=n.P(0,r),m=o.createLinearGradient(0,c,0,u);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(1,i),o.save(),o.fillStyle=m,o.fillRect(-2e3,Math.min(c,u)-10,5e3,Math.abs(u-c)+20),o.restore();break}}},No=(n,e,t,i,s,r,o)=>{let a=-r*8,l=[],c=(m,h,d,f=t+a,p=i,g=40)=>{for(let b=0;b<=g;b++){let x=se(m+(h-m)*b/g);l.push([f+Math.cos(x)*d(x),p+Math.sin(x)*d(x)])}},u=(m,h,d,f)=>{let p=t+s*.86+a*.5,g=t-s*.86+a*.5;for(let b=0;b<=d;b++){let x=p+(g-p)*b/d,M=b%2===0;l.push([x+r*10,(M?m:h)+0])}};if(e.hairStyle==="cachos"){c(150,390,m=>s+14+8*Math.abs(Math.sin(m*7)),t+a,i-6,84);for(let m=0;m<=8;m++){let h=t+s*.95-s*1.9*m/8+r*10,d=i-30-(m%2?12:0);l.push([h,d])}}else if(e.hairStyle==="espetado")c(160,380,m=>s+8+(Math.sin(m)<-.2?22*Math.max(0,Math.sin(m*9)):0),t+a,i,90),u(i-30,i-46,7,!0);else if(e.hairStyle==="coque")c(165,375,()=>s+5),l.push([t+s*.7+a,i-22],[t+s*.1+a+r*20,i-58],[t-s*.75+a,i-20]);else if(e.hairStyle==="careca"){for(let m of[-1,1]){let h=[];for(let d=0;d<=12;d++){let f=se(m<0?150+d*4:30-d*4);h.push([t+a+Math.cos(f)*(s+6),i+Math.sin(f)*(s+6)])}h.push([t+a+m*s*.82,i-30],[t+a+m*s*.7,i-8]),E(n,h,e.hair,o,{rim:3})}return}else c(162,378,()=>s+8),u(i-34,i-46,6,!1);if(E(n,l,e.hair,o,{flat:.5,rim:4}),e.hairShine){let m=n.g;m.save(),m.globalAlpha=.55,v(n,S([t-s*.5+a,i-s*.72],[t+a,i-s-4],[t+s*.45+a,i-s*.78],8),7,"#ffffff"),m.restore()}if(e.hairStyle==="cachos")for(let m=0;m<6;m++){let h=se(200+m*28),d=s*.7;v(n,O(t+a+Math.cos(h)*d,i-6+Math.sin(h)*d,9,8,0,10,20,250),3,He(e.hair,"#ffffff",.22))}},eh=["curto","espetado","coque","careca","calvicie","degrade","raspado","moicano","rabo","coqueAlto","nago","crespoCurto","animeEspetado","animeGoku"],th=n=>["lisoLongo","franja","boxBraids","dreads","chanel","cacheado"].includes(n),nh=(n,e,t,i,s,r,o)=>{let a=e.hairStyle,l=Math.abs(r),c=r>=0?1:-1,u=[];if(l<.02||a==="careca")return No(n,e,t,i,s,r,o);let m=180-D(18,50,l),h=360+D(18,-33,Math.min(1,l*1.5)),d=90,f=a==="cachos"?i-6:i;for(let M=0;M<=d;M++){let I=se(m+(h-m)*M/d),A=a==="cachos"?s+13+8*Math.abs(Math.sin(I*7)):a==="espetado"?s+7+(Math.sin(I)<-.2?22*Math.max(0,Math.sin(I*9)):0):s+(a==="coque"?5:7);u.push([Math.cos(I)*A-5*l,f-i+Math.sin(I)*A])}let p=s*D(.86,.8,l),g=-s*D(.86,.16,l),b=6,x=a==="cachos"?-34:-36;if(a==="coque")u.push([p*.9,-30],[D(8,26,l),-58],[g,-24]);else for(let M=0;M<=b;M++)u.push([D(p,g,M/b),M%2?x-12:x]);if(a==="cachos"?u.push([g-4,D(-30,-8,l)],[g-14*l,D(-28,4,l)]):u.push([g-1,D(-30,8,l)],[g-13*l,D(-30,10,l)],[g-15*l,D(-30,2,l)]),u.push([-s*D(.88,.7,l),D(-28,2,l)],[-s*D(.9,.74,l),D(-10,34,l)]),E(n,u.map(([M,I])=>[t+c*M,i+I]),e.hair,o,{flat:.5,rim:4}),a==="cachos")for(let M=0;M<6;M++){let I=se(195+M*24),A=s*.74;v(n,O(t+c*Math.cos(I)*A,i-6+Math.sin(I)*A,9,8,0,10,20,250),3,He(e.hair,"#ffffff",.22))}if(e.hairShine){let M=n.g;M.save(),M.globalAlpha=.55,v(n,S([t-c*s*.6,i-s*.68],[t-c*8,i-s-2],[t+c*s*.4,i-s*.8],8),7,"#ffffff"),M.restore()}},ih=(n,e,t,i,s,r,o)=>{let a=e.hairStyle,l=Math.abs(r),c=r>=0?1:-1,u=[],m=["cachos","blackPower","afroPuff","crespoCurto","cacheado"].includes(a)?8:0;if(a==="raspado")return;let h=a==="careca"||a==="calvicie"?-8:0,d=140,f=360+D(40,-38,l);for(let p=0;p<=80;p++){let g=se(d+(f-d)*p/80),b=s+7+m*Math.abs(Math.sin(g*7))+(a.includes("spetado")&&Math.sin(g)<-.2?20*Math.max(0,Math.sin(g*9)):0);u.push([Math.cos(g)*b,h?Math.max(h-6,Math.sin(g)*b):Math.sin(g)*b])}u.push(...S([s*D(.78,.5,l),D(50,4,l)],[s*.1,s*D(.86,.7,l)],[-s*.78,50],8)),E(n,u.map(([p,g])=>[t+c*p,i+g]),e.hair,o,{flat:.5,rim:4});for(let p of[-.4,0,.4])v(n,S([t+p*s*.7,i-s*.5],[t+p*s*1.1,i],[t+p*s,i+s*.4],6),2.4,He(e.hair,"#ffffff",.16));a==="coque"&&E(n,O(t-r*30,i-s*.75,34,30),e.hair,o,{rim:4})},sh=(n,e,t,i,s,r,o,a)=>{let l=Math.abs(o),c=Z(t.blink??0,0,1),[u,m]=t.look??[0,0],h=i==="shock"?1.3:i==="surprise"?1.15:1;for(let d of[-1,1]){let f=o*d<-.3;if(f&&l>.7)continue;let p=f?1-.45*l:1,g=s+d*27*(1-.35*l),b=r-4,x=14*h,M=x*p;if(c>.6||i==="laugh"){v(n,S([g-M,b+2],[g,b-10],[g+M,b+2],6),4.5,vt);continue}if(i==="effort"){v(n,[[g-d*M,b-8],[g+d*M*.6,b],[g-d*M,b+8]],4.5,vt);continue}let I=O(g,b,M,x*(1-c*.8));n.poly(I,"#ffffff",0);let A=i==="shock"?4:5.5,N=g+Z(u*6+o*5,-M+A+2,M-A-2),B=b+m*5;n.clip(I,()=>{e.iris&&(e.irisGlow?(n.g.save(),n.g.shadowColor=e.iris,n.g.shadowBlur=14,n.dot(N,B,A*2,e.iris),n.g.restore()):n.dot(N,B,A*2,e.iris)),n.dot(N,B,A,vt);let U=i==="sad"||i==="smug"?.45:i==="angry"?.3:0;if(U){let k=b-x+2*x*U,P=i==="angry"?d*-6:i==="sad"?d*5:0;n.poly([[g-M-2,b-x-2],[g+M+2,b-x-2],[g+M+2,k-P],[g-M-2,k+P]],e.skin,0),v(n,[[g-M-2,k+P],[g+M+2,k-P]],3.5,vt)}}),n.g.save(),n.path(I,!0),n.g.strokeStyle=vt,n.g.lineWidth=3.2,n.g.stroke(),n.g.restore()}if(e.glasses)for(let d of[-1,1]){if(o*d<-.3&&l>.7)continue;let f=s+d*27*(1-.35*l),p=o*d<-.3?1-.45*l:1;v(n,O(f,r-4,21*p,19,0,28),4,"#2b2733"),d<0&&l<.7&&v(n,[[f+21*p,r-6],[s+27*(1-.35*l)-21,r-6]],4,"#2b2733")}for(let d of[-1,1]){if(o*d<-.3&&l>.7)continue;let f=o*d<-.3?1-.45*l:1,p=s+d*27*(1-.35*l),g=0,b=0,x=0;i==="shock"?x=-12:i==="surprise"?x=-8:i==="angry"||i==="effort"?(g=9,b=-5):i==="sad"||i==="worried"||i==="nervous"?(g=-9,b=4):i==="smug"?(g=d>0?-6:3,b=d>0?-2:3):(i==="grin"||i==="smile"||i==="laugh")&&(x=-4);let M=r-30+x;v(n,[[p-d*4*f,M+g],[p+d*16*f,M+b]],9,H(e.hair,[.8,.8,.8]))}e.patch&&Oo(n,e.patch,t.patchGlow??0,s,r,o,a)},Oo=(n,e,t,i,s,r,o)=>{let a=Math.abs(r),l=r*e<-.3;if(l&&a>.7)return;let c=l?1-.45*a:1,u=i+e*27*(1-.35*a),m=s-3,h=n.g,d=o??i-r*Kt*.5,f=Kt,p="#151b2c";v(n,S([u-e*12*c,m-15],[d-e*f*.2,s-f*.5],[d-e*f*.78,s-f*.62],8),6,p),v(n,S([u+e*17*c,m-8],[u+e*30*c,m-13],[d+e*f*.88,s-f*.3],8),6,p),t>.01&&(h.save(),h.globalAlpha=.5*t,h.shadowColor="#5ff0e0",h.shadowBlur=24*t,n.poly(O(u,m,24*c,22),"#5ff0e0",0),h.restore()),n.poly(O(u,m,22*c,20),"#1a2238",0),v(n,O(u,m,22*c,20,0,32),3.4,"#0b101c"),t>.01?(h.save(),h.shadowColor="#5ff0e0",h.shadowBlur=14*t,v(n,O(u,m,16*c,14.5,0,32),2,He("#2b3a5e","#7ffcef",t)),h.restore()):v(n,O(u,m,16*c,14.5,0,32),1.8,"#2b3a5e"),v(n,S([u-8*c,m+5],[u-1*c,m-4],[u+7*c,m+5],6),2.6,"#ffd400")},rh=(n,e,t,i,s)=>{let r="#3a1620";switch(e){case"neutral":v(n,[[t-s*.55,i],[t+s*.55,i]],4.5,vt);break;case"smile":v(n,S([t-s,i-4],[t,i+8],[t+s,i-4],6),4.5,vt);break;case"smug":v(n,S([t-s*.7,i+2],[t+s*.2,i+4],[t+s,i-7],6),4.5,vt);break;case"sad":case"worried":v(n,S([t-s*.8,i+6],[t,i-4],[t+s*.8,i+6],6),4.5,vt);break;case"angry":v(n,[[t-s*.75,i+3],[t+s*.75,i-1]],5,vt);break;case"surprise":n.poly(O(t,i+3,7,9),r,0);break;case"nervous":{let o=[];for(let a=0;a<=8;a++)o.push([t-s+2*s*a/8,i+(a%2?-3:3)]);v(n,o,4,vt);break}case"effort":{let o=[[t-s,i-6],[t+s,i-6],[t+s*.85,i+8],[t-s*.85,i+8]];n.poly(o,"#ffffff",0),v(n,[[t-s,i+1],[t+s,i+1]],2.5,"#8a8a96"),n.g.save(),n.path(o,!0),n.g.strokeStyle=vt,n.g.lineWidth=3.5,n.g.lineJoin="round",n.g.stroke(),n.g.restore();break}case"grin":case"laugh":{let o=e==="laugh"?30:18,a=[[t-s-2,i-6],...S([t-s,i-4],[t,i+o],[t+s,i-4],10),[t+s+2,i-6]];n.poly(a,r,0),n.clip(a,()=>{n.poly([[t-s-4,i-9],[t+s+4,i-9],[t+s+4,i],[t-s-4,i]],"#ffffff",0),n.poly(O(t+2,i+o*.85,s*.55,o*.42),Ro,0)});break}case"shock":{let o=O(t,i+6,13,20);n.poly(o,r,0),n.clip(o,()=>n.poly(O(t+2,i+22,10,9),Ro,0));break}}};var sr={skin:"#f1c7a3",hair:"#6b4226",hairStyle:"curto",iris:"#5a3a22",shirt:"#2f6fd1",pants:"#e8c33a",shoes:"#2a4fa8",sole:"#f4f1ea"},Uo={...sr,patch:1};var Fo={mulher:"adulta",cabeloCheio:!0,skin:"#b07045",hair:"#2b1a12",hairStyle:"cachos",iris:"#3a2214",shirt:"#2a9d8f",pants:"#2f3542",shoes:"#f4f1ea",sole:"#c9c3b8",blush:!0},ko={skin:"#efc19a",hair:"#b9bcc4",hairStyle:"curto",shirt:"#f4f1ea",jacket:"#2b2f3a",tie:"#b3262e",pants:"#2b2f3a",shoes:"#1b1b1f",sole:"#0f0f12"};var Ri={skin:"#c98a5c",hair:"#3a2418",hairStyle:"cachos",iris:"#6b3f22",shirt:"#3d5a80",pants:"#2f3542",shorts:!0,shoes:"#3fa34d",sole:"#2f7a3a",chinelo:!0,print:"@Rickidiculo"},ah={...Ri,hair:"#d9dde4",hairShine:!0,iris:"#ffc62e",irisGlow:!0},Bo={...ah,bionic:1,core:!0},$m={...Ri},zo={skin:"#e9b48c",hair:"#f2f2f0",hairStyle:"curto",glasses:!0,shirt:"#f7f6f2",tank:!0,pants:"#1c1c22",shoes:"#2a2622",sole:"#141210"},Vo={skin:"#f0c49a",hair:"#e3c46a",hairStyle:"espetado",shirt:"#1f3566",pants:"#18181d",shoes:"#f4f1ea",sole:"#c9c3b8"},Go={mulher:"jovem",skin:"#f3d2b6",hair:"#6b4226",hairStyle:"coque",shirt:"#7a1f35",pants:"#1f2a4a",skirt:!0,shoes:"#f4f1ea",sole:"#c9c3b8",blush:!0};var rr={skin:"#8f5635",hair:"#231815",hairStyle:"cachos",shirt:"#14907f",pants:"#f1ece0",shoes:"#e2453c",sole:"#f4f1ea",chinelo:!0,faixa:"#ffc933",iris:"#4a2c1c",print:"@Rickidiculo",anat:{musculo:.5}},lh={...rr,corda:"#ffc933"},Qm={...lh,hair:"#dfe6f2",iris:"#8fe8ff",irisGlow:!0},or={mulher:"adulta",skin:"#9a5f3c",hair:"#3a2018",hairStyle:"coque",shirt:"#c2417a",pants:"#c2417a",skirt:!0,shoes:"#2f7fd6",sole:"#f4f1ea",chinelo:!0,argola:"#ffcf4a",iris:"#3a2116",anat:{musculo:.35,fem:!0}},eg={...or,descalco:1},Ho={mulher:"adulta",skin:"#7f4b30",hair:"#d9d6d2",hairStyle:"coque",shirt:"#fbf8f0",pants:"#f4efe2",skirt:!0,shoes:"#b98a4a",sole:"#f4f1ea",chinelo:!0,argola:"#e8dcc0",rugas:!0,corda:"#e8dcc0",iris:"#3a2116",anat:{musculo:.2,fem:!0}};var Xo=30,R={linear:n=>n,smooth:n=>n*n*(3-2*n),smoother:n=>n*n*n*(n*(6*n-15)+10),inQuad:n=>n*n,outQuad:n=>1-(1-n)*(1-n),inCubic:n=>n*n*n,outCubic:n=>1-Math.pow(1-n,3),inOut:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,outQuart:n=>1-Math.pow(1-n,4),outBack:n=>1+2.70158*Math.pow(n-1,3)+1.70158*Math.pow(n-1,2),inBack:n=>2.70158*n*n*n-1.70158*n*n,outElastic:n=>n===0||n===1?n:Math.pow(2,-10*n)*Math.sin((n*10-.75)*(2*Math.PI/3))+1,outBounce:n=>n<1/2.75?7.5625*n*n:n<2/2.75?7.5625*(n-=1.5/2.75)*n+.75:n<2.5/2.75?7.5625*(n-=2.25/2.75)*n+.9375:7.5625*(n-=2.625/2.75)*n+.984375},ch=(n,e,t,i=R.smooth)=>i(Z((n-e)/Math.max(1e-6,t-e),0,1));var Kn=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Wo={parado:{armL:[8,-6],armR:[8,-6],handL:"relaxed",handR:"relaxed",legL:[3,0],legR:[3,0],lean:0,headTilt:0,lift:0,anat:!0,maoLk:0,maoRk:0},firme:{armL:[6,-4],armR:[6,-4],legL:[7,0],legR:[7,0]},maosNaCintura:{armL:[34,-92],armR:[34,-92],maoL:{em:"quadril"},maoR:{em:"quadril"},maoLk:1,maoRk:1,handL:"fist",handR:"fist",legL:[6,0],legR:[6,0]},bracosCruzados:{armL:[12,-104],armR:[14,-108],handL:"fist",handR:"fist",headTilt:-3},apontando:{armR:[86,6],handR:"point",lean:2},apontandoCima:{armR:[150,4],handR:"point"},acenando:{armR:[148,22],handR:"open"},pensando:{armR:[18,-152],maoR:{em:"queixo"},maoRk:1,handR:"fist",armL:[14,-96],handL:"fist",headTilt:6},cocandoCabeca:{armR:[142,96],maoR:{em:"cabeca"},maoRk:1,handR:"relaxed",headTilt:9},deOmbros:{armL:[30,78],armR:[30,78],handL:"open",handR:"open",headTilt:6},comemorando:{armL:[165,12],armR:[165,12],handL:"fist",handR:"fist",lift:-8},maosNaCabeca:{armL:[150,102],armR:[150,102],maoL:{em:"cabeca"},maoR:{em:"cabeca"},maoLk:1,maoRk:1,handL:"open",handR:"open"},maoNoPeito:{armR:[14,-138],maoR:{em:"coracao"},maoRk:1,handR:"open"},suplicando:{armL:[40,-60],armR:[40,-60],handL:"open",handR:"open",headTilt:8},celular:{armR:[14,-118],maoR:{em:"frente",dy:-10},maoRk:1,handR:"hold",armL:[12,-96],handL:"relaxed",headTilt:4},digitando:{armL:[22,-82],armR:[22,-82],handL:"relaxed",handR:"relaxed"},contandoDedos:{armL:[26,-112],armR:[30,-96],handL:"open",handR:"point"},explicando:{armL:[24,-58],armR:[36,-42],handL:"open",handR:"open"},segurando:{armL:[20,-70],armR:[20,-70],handL:"hold",handR:"hold"},agachado:{legL:[18,.8],legR:[18,.8],armL:[30,-40],armR:[30,-40],lean:6},sentado:{sentado:1,legL:[4,0],legR:[4,0],armL:[12,-40],armR:[12,-40],handL:"relaxed",handR:"relaxed"},pulando:{legL:[8,.35],legR:[8,.35],armL:[150,20],armR:[150,20],lift:-70,handL:"open",handR:"open"},susto:{armL:[62,62],armR:[62,62],handL:"open",handR:"open",lift:-36,lean:-6,legL:[10,.15],legR:[10,.15]},rindoBarriga:{armL:[16,-118],armR:[18,-112],maoL:{em:"barriga"},maoR:{em:"barriga"},maoLk:1,maoRk:1,handL:"open",handR:"open",lean:5},chorandoRosto:{armL:[30,-150],armR:[30,-150],maoL:{em:"olhos"},maoR:{em:"olhos"},maoLk:1,maoRk:1,handL:"open",handR:"open",headTilt:-4,lean:6},esforco:{armL:[70,-70],armR:[70,-70],handL:"fist",handR:"fist",legL:[12,.3],legR:[12,.3],lean:4},cansado:{armL:[4,-4],armR:[4,-4],lean:7,headTilt:-6,legL:[5,.1],legR:[5,.1]},orgulhoso:{armL:[34,-92],armR:[34,-92],maoL:{em:"quadril"},maoR:{em:"quadril"},maoLk:1,maoRk:1,handL:"fist",handR:"fist",lean:-4,headTilt:-4},sorrateiro:{armL:[40,-86],armR:[44,-80],handL:"relaxed",handR:"relaxed",legL:[10,.45],legR:[10,.45],lean:8},medo:{armL:[26,-126],armR:[28,-122],maoL:{em:"boca",dz:30},maoR:{em:"boca",dz:30},maoLk:1,maoRk:1,handL:"fist",handR:"fist",legL:[4,.2],legR:[4,.2],lean:-4}},Ii=n=>Array.isArray(n)&&n.length===2&&typeof n[0]=="number",qo=(n,e,t)=>{let i={...n};for(let s of Object.keys(e)){let r=n[s],o=e[s];if(r===void 0){i[s]=t>=.5||typeof o!="number"?o:o*t;continue}typeof r=="number"&&typeof o=="number"?i[s]=D(r,o,t):Ii(r)&&Ii(o)?i[s]=[D(r[0],o[0],t),D(r[1],o[1],t)]:s==="face"&&r&&o?i[s]=Wi(sn(r),sn(o),t):i[s]=t>=.5?o:r}return i},Yo=(n,e)=>{let t={...n};for(let i of Object.keys(e)){let s=n[i],r=e[i];typeof r=="number"?t[i]=(typeof s=="number"?s:0)+r:Ii(r)&&(t[i]=Ii(s)?[s[0]+r[0],s[1]+r[1]]:r)}return t},Vt=(n,e={})=>({...Wo.parado,...Wo[n],...e}),z=(n,e,t)=>({f:n,pose:e,e:t}),V=(n,e={})=>Vt(n,e),rg={acenar:{nome:"acenar",dur:44,chaves:[z(0,V("parado")),z(3,V("parado",{armR:[4,-14]}),R.outQuad),z(10,V("acenando"),R.outBack),z(17,V("acenando",{armR:[148,52]})),z(24,V("acenando",{armR:[148,4]})),z(31,V("acenando",{armR:[148,44]})),z(36,V("acenando")),z(44,V("parado"),R.inOut)]},apontar:{nome:"apontar",dur:30,chaves:[z(0,V("parado")),z(4,V("parado",{armR:[20,-60],handR:"fist"}),R.outQuad),z(8,V("apontando",{armR:[94,6]}),R.outBack),z(12,V("apontando")),z(30,V("apontando"))]},cruzarBracos:{nome:"cruzarBracos",dur:22,chaves:[z(0,V("parado")),z(3,V("parado",{armL:[14,-10],armR:[14,-10],lift:-3})),z(14,V("bracosCruzados"),R.outCubic),z(22,V("bracosCruzados",{headTilt:-2}))]},cocarCabeca:{nome:"cocarCabeca",dur:46,chaves:[z(0,V("parado")),z(2,V("parado",{armR:[4,-6]})),z(11,V("cocandoCabeca"),R.outCubic),z(15,V("cocandoCabeca",{armR:[138,104]})),z(19,V("cocandoCabeca")),z(23,V("cocandoCabeca",{armR:[138,104]})),z(27,V("cocandoCabeca")),z(31,V("cocandoCabeca",{armR:[138,104]})),z(38,V("cocandoCabeca")),z(46,V("parado"),R.inOut)]},darDeOmbros:{nome:"darDeOmbros",dur:40,chaves:[z(0,V("parado")),z(3,V("parado",{lift:2})),z(9,V("deOmbros",{lift:-6}),R.outBack),z(21,V("deOmbros")),z(31,V("parado"),R.inOut),z(40,V("parado"))]},susto:{nome:"susto",dur:40,chaves:[z(0,V("parado")),z(1,V("parado",{lift:4,legL:[3,.1],legR:[3,.1]})),z(4,V("susto",{lift:-48}),R.outCubic),z(8,V("susto"),R.outQuad),z(30,V("susto",{lift:0,legL:[10,0],legR:[10,0]}),R.outBounce),z(40,V("medo"),R.inOut)]},risada:{nome:"risada",dur:60,loop:!1,chaves:Array.from({length:9},(n,e)=>z(e*6+3,V("rindoBarriga",{lean:5+(e%2?4:-1)*(1-e/10),headTilt:(e%2?5:-2)*(1-e/10),lift:e%2?0:-4*(1-e/10)}))).concat([z(0,V("parado")),z(60,V("parado"),R.inOut)]).sort((n,e)=>n.f-e.f)},suspiro:{nome:"suspiro",dur:52,chaves:[z(0,V("parado")),z(13,V("parado",{lift:-4,headTilt:3,lean:-2,armL:[12,-6],armR:[12,-6]}),R.inOut),z(18,V("parado",{lift:-4,headTilt:3,lean:-2,armL:[12,-6],armR:[12,-6]})),z(40,V("cansado",{armL:[2,-2],armR:[2,-2]}),R.outQuad),z(52,V("parado"),R.inOut)]},sim:{nome:"sim",dur:34,chaves:[z(0,V("parado",{headPitch:0})),z(4,V("parado",{headPitch:-12}),R.outQuad),z(12,V("parado",{headPitch:1}),R.inOut),z(16,V("parado",{headPitch:-9}),R.outQuad),z(24,V("parado",{headPitch:0}),R.inOut),z(34,V("parado",{headPitch:0}))]},nao:{nome:"nao",dur:40,chaves:[z(0,V("parado",{turn:0})),z(5,V("parado",{turn:.22}),R.outQuad),z(14,V("parado",{turn:-.2}),R.inOut),z(22,V("parado",{turn:.14}),R.inOut),z(30,V("parado",{turn:-.06}),R.inOut),z(40,V("parado",{turn:0}),R.inOut)]},sentar:{nome:"sentar",dur:34,chaves:[z(0,V("parado",{sentado:0})),z(5,V("parado",{headTilt:-4,lift:-2,sentado:0})),z(12,V("parado",{lean:20,sentado:.3,legL:[6,.2],legR:[6,.2]}),R.inOut),z(26,V("sentado",{lean:6,sentado:1}),R.outCubic),z(28,V("sentado",{lean:4,lift:4})),z(34,V("sentado"),R.outQuad)]},levantar:{nome:"levantar",dur:34,chaves:[z(0,V("sentado")),z(8,V("sentado",{lean:26,armL:[30,-20],armR:[30,-20]}),R.outQuad),z(24,V("parado",{lean:6,sentado:0}),R.inOut),z(34,V("parado",{sentado:0}),R.outQuad)]},pegarDoChao:{nome:"pegarDoChao",dur:50,chaves:[z(0,V("parado")),z(5,V("parado",{headTilt:-6,lean:4})),z(17,V("agachado",{armR:[22,8],handR:"open",lean:22}),R.inOut),z(21,V("agachado",{armR:[22,8],handR:"hold",lean:22})),z(36,V("segurando",{armL:[8,-6],handL:"relaxed",armR:[24,-78]}),R.inOut),z(50,V("segurando",{armL:[8,-6],handL:"relaxed",armR:[24,-78]}),R.outQuad)]},abrirPorta:{nome:"abrirPorta",dur:44,chaves:[z(0,V("parado")),z(4,V("parado",{armR:[10,-20]})),z(12,V("parado",{armR:[60,-36],handR:"hold"}),R.outCubic),z(17,V("parado",{armR:[60,-36],handR:"hold",headTilt:3})),z(36,V("parado",{armR:[34,-12],handR:"hold",lean:-5}),R.outQuart),z(44,V("parado"),R.inOut)]},digitar:{nome:"digitar",dur:24,loop:!0,chaves:[z(0,V("digitando")),z(4,V("digitando",{armL:[24,-88]})),z(8,V("digitando")),z(12,V("digitando",{armR:[24,-88]})),z(16,V("digitando")),z(20,V("digitando",{armL:[24,-86],armR:[23,-86]})),z(24,V("digitando"))]},usarCelular:{nome:"usarCelular",dur:30,loop:!0,chaves:[z(0,V("celular")),z(5,V("celular",{armL:[12,-104]})),z(10,V("celular")),z(20,V("celular",{armL:[12,-102]})),z(30,V("celular"))]},comemorar:{nome:"comemorar",dur:40,chaves:[z(0,V("parado")),z(4,V("parado",{lift:6,legL:[4,.3],legR:[4,.3],armL:[14,-40],armR:[14,-40],handL:"fist",handR:"fist"})),z(10,V("comemorando",{lift:-60}),R.outCubic),z(18,V("comemorando",{lift:-40}),R.inQuad),z(24,V("comemorando",{lift:4,legL:[6,.3],legR:[6,.3]}),R.inQuad),z(32,V("comemorando",{lift:0}),R.outQuad),z(40,V("comemorando"))]},pular:{nome:"pular",dur:36,chaves:[z(0,V("parado")),z(6,V("agachado",{armL:[40,10],armR:[40,10]}),R.inOut),z(12,V("pulando"),R.outCubic),z(20,V("pulando",{lift:-54}),R.inQuad),z(26,V("agachado",{lift:0,armL:[30,-20],armR:[30,-20]}),R.inQuad),z(36,V("parado"),R.outQuad)]}};var uh=(n,e=1,t=18)=>{let i=60*Xo/t,s=Math.floor(n/i);for(let r of[s-1,s]){let o=r*i+Kn(r*13.7+e)*i*.8,a=n-o;if(a>=0&&a<6)return a<1?.5:a<3?1:a<4?.6:a<5?.3:.1}return 0},hh=(n,e=1,t=.35)=>{let s=Math.floor(n/38),r=u=>[(Kn(u*3.1+e)-.5)*2*t,(Kn(u*7.7+e)-.5)*t],o=s*38+Kn(s*5.3+e)*20,a=r(s-1),l=r(s),c=ch(n,o,o+2,R.linear);return n<o?a:[D(a[0],l[0],c),D(a[1],l[1],c)]},Zo=(n,e={})=>{let t=e.seed??1,i=e.calma??1,s=n/Xo,r=Math.sin(s/5.3*Math.PI*2+t)*.6+Math.sin(s/7.9*Math.PI*2+t*2)*.4,o={breathe:(n/105+Kn(t))%1,lean:r*1.4*i,headTilt:Math.sin(s/6.7*Math.PI*2+t*3)*1.6*i,blink:uh(n,t,e.pisca??18)};return e.olhos!==!1&&(o.look=hh(n,t,.3*i)),o},dh={passeio:{passoM:.55,perna:13,braco:12,joelho:.22,bob:8,lean:3,cot:-10},normal:{passoM:.7,perna:22,braco:24,joelho:.3,bob:14,lean:3,cot:-16},apressado:{passoM:.75,perna:30,braco:38,joelho:.38,bob:24,lean:7,cot:-30},trote:{passoM:.85,perna:34,braco:46,joelho:.55,bob:30,lean:8,cot:-80},correr:{passoM:1,perna:42,braco:58,joelho:.65,bob:38,lean:12,cot:-90},pontaPes:{passoM:.4,perna:14,braco:6,joelho:.45,bob:4,lean:9,cot:-84}},Li=(n,e="normal",t=1)=>{let i=dh[e],s=n/i.passoM*Math.PI,r=Math.sin(s),o=Math.cos(s),a=Math.max(0,o)*i.joelho+.04,l=Math.max(0,-o)*i.joelho+.04,c=-Math.abs(Math.sin(s))*i.bob*.5+i.bob*.25;if(t===0)return{turn:0,legL:[4+4*Math.max(0,o),a],legR:[4+4*Math.max(0,-o),l],armL:[6+i.braco*.15*Math.max(0,-r),-8-i.braco*.2*Math.max(0,-r)],armR:[6+i.braco*.15*Math.max(0,r),-8-i.braco*.2*Math.max(0,r)],lift:c,lean:i.lean*.3};let u=t;return{turn:u*.92,legL:[u*i.perna*r,a],legR:[u*i.perna*r,l],armL:[-u*i.braco*r,u*i.cot*.3+(e==="correr"||e==="trote"?-u*70:0)],armR:[-u*i.braco*r,-u*i.cot*.3+(e==="correr"||e==="trote"?u*70:0)],fwdL:[i.braco*r,i.braco*r+i.cot*.3+8],fwdR:[-i.braco*r,-i.braco*r+i.cot*.3+8],lift:c,lean:u*i.lean,headTilt:u*1.5*Math.sin(s*2)}};var $t=(n,e=0)=>{let t=(Math.imul(n|0,2654435761)^Math.imul(e|0,2246822507))>>>0;return t=t+1831565813>>>0,t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296};var Jo=(n,e)=>{let t=n;for(let i of e)n>i.f&&(t-=Math.min(n-i.f,i.dur));return t};var ia=30,qe=975/1.7,sa=9.81,fh=n=>Math.max(6,Math.round(2*Math.sqrt(2*n/sa)*ia)),ph=n=>Math.max(3,Math.round(Math.sqrt(2*n/sa)*ia)),mh=415,ra=["x","y","rot","sx","sy","alpha","chao"],gh={x:0,y:0,rot:0,sx:1,sy:1,alpha:1,chao:0},oa=["rastro","linhas","linhasAng","aura","brilhoMao","raio","invis","branco","esticar","zzz","nuvem","cinza","punho"],Ko=new WeakMap,bh=n=>{let e=Ko.get(n);if(e)return e;let t=[...n.chaves].sort((a,l)=>a.f-l.f),i=t[0].pose??Vt("parado"),s={...gh},r={},o=t.map(a=>(i=a.pose??i,s={...s,...a.corpo??{}},r={...r,...a.fx??{}},{f:a.f,pose:i,corpo:s,fx:r,e:a.e}));return Ko.set(n,o),o},$o=(n,e,t,i)=>{let s={...n};for(let r of i){let o=n[r]??0,a=e[r]??0;s[r]=D(o,a,t)}return s},jo=(n,e)=>{let t=bh(n);if(e<=t[0].f)return t[0];for(let i=1;i<t.length;i++)if(e<=t[i].f){let s=t[i-1],r=t[i],o=(r.e??R.smooth)(Z((e-s.f)/Math.max(1,r.f-s.f),0,1));return{f:e,pose:qo(s.pose,r.pose,o),corpo:$o(s.corpo,r.corpo,o,ra),fx:$o(s.fx,r.fx,o,oa)}}return t[t.length-1]},_h=[["armL",1],["armR",1],["fwdL",1],["fwdR",1],["headTilt",2],["headPitch",2],["handL",2],["handR",2]],xh=(n,e,t)=>{if(t===1)return[n,e];let i={...n};return i.turn!==void 0&&(i.turn=-i.turn),i.lean!==void 0&&(i.lean=-i.lean),i.headTilt!==void 0&&(i.headTilt=-i.headTilt),[i,{...e,x:-e.x,rot:-e.rot}]},aa=(n,e,t=1,i=1)=>{let s=(n.eventos??[]).filter(f=>f.tipo==="hitstop").map(f=>({f:f.f,dur:f.dur??4})),r=Jo(e,s);i>1&&(r=Math.floor(r/i)*i);let o=n.loop?(r%n.dur+n.dur)%n.dur:Z(r,0,n.dur),a=jo(n,o),l={...a.pose};for(let[f,p]of _h)if(a.pose[f]!==void 0){let g=jo(n,n.loop?((o-p)%n.dur+n.dur)%n.dur:Math.max(0,o-p)).pose[f];g!==void 0&&(l[f]=g)}let c=l,u={...a.corpo},m={...a.fx};if(n.extra){let f=n.extra(o,r);if(f.pose&&(c={...Yo(c,f.pose)}),f.corpo)for(let p of ra)f.corpo[p]!==void 0&&(u[p]=p==="sx"||p==="sy"||p==="alpha"?u[p]*f.corpo[p]:u[p]+f.corpo[p]);if(f.fx)for(let p of oa)f.fx[p]!==void 0&&(m[p]=Math.max(m[p]??0,f.fx[p]))}let[h,d]=xh(c,u,t);return{pose:h,corpo:d,fx:m,q:o}};var Di=(n="parado",e={})=>Vt(n,e),$=(n={},e="parado")=>Vt(e,{turn:1,fwdL:[4,4],fwdR:[4,4],...n}),fe=(n={},e="parado")=>Vt(e,{turn:.35,...n}),y=(n,e,t,i,s)=>({f:n,pose:e,corpo:t,fx:i,e:s}),vh=n=>4*n*(1-n),ar=(n,e="correr")=>{let t=Li(n,e,1);return{legL:t.legL,legR:t.legR,fwdL:t.fwdL,fwdR:t.fwdR}},Mh=()=>({nome:"abaixar",dur:18,chaves:[y(0,Di()),y(3,Di("parado",{lift:-4})),y(11,Di("agachado"),{sy:.97},void 0,R.inOut),y(15,void 0,{sy:1.01}),y(18,void 0,{sy:1})]}),Qo=(n={})=>{let e=n.h??.5,t=n.dist??0,i=fh(e),s=Math.round(7+4*Math.min(e,1.5)),r=12,o=s+1,a=$({legL:[-10,.8],legR:[12,.8],lean:16,fwdL:[-45,-15],fwdR:[-50,-20]});return{nome:"pulo",dur:o+i+r,chaves:[y(0,$()),y(Math.round(s*.6),a,{sy:.94}),y(s,$({legL:[-10,.9],legR:[12,.9],lean:18,fwdL:[-55,-20],fwdR:[-60,-25]}),{sy:.92}),y(o+1,$({legL:[12,0],legR:[-6,0],lean:6,fwdL:[155,160],fwdR:[140,150]}),{sy:1.1,sx:.95},void 0,R.outQuad),y(o+Math.round(i/2),$({legL:[-4,.55],legR:[26,.5],lean:4,fwdL:[120,100],fwdR:[105,90]}),{sy:1,sx:1}),y(o+i-1,$({legL:[2,.1],legR:[16,.1],fwdL:[70,60],fwdR:[60,50]})),y(o+i,$({legL:[-8,.8],legR:[12,.8],lean:18,fwdL:[40,20],fwdR:[30,10]}),{sy:.9,sx:1.04},void 0,R.linear),y(o+i+3,void 0,{sy:.96,sx:1}),y(o+i+r,$(),{sy:1},void 0,R.inOut)],eventos:[{f:o,tipo:"poeira",forca:.5},{f:o+i,tipo:"poeira",forca:.4+e*.5},...e>1?[{f:o+i,tipo:"tremor",forca:.2+e*.15}]:[]],extra:l=>{let c=Z((l-o)/i,0,1);return{corpo:{y:l>o&&l<o+i?-vh(c)*e*qe:0,x:t*qe*R.smooth(c)}}}}},yh=(n={})=>{let e=n.h??1,t=ph(e),i=16,s=Z(.92-e*.04,.8,.92);return{nome:"queda",dur:t+i+6,chaves:[y(0,fe({legL:[8,.35],legR:[12,.25],armL:[150,40],armR:[140,30],handL:"open",handR:"open"})),y(t,fe({legL:[16,.9],legR:[16,.9],lean:10,armL:[50,-20],armR:[50,-20]},"agachado"),{sy:s,sx:1.06},void 0,R.linear),y(t+3,void 0,{sy:.97,sx:1}),y(t+i,fe(),{sy:1},void 0,R.inOut),y(t+i+6,fe())],eventos:[{f:t,tipo:"poeira",forca:.6+e*.3},{f:t,tipo:"tremor",forca:Z(.2+e*.15,0,.8)},...e>=2?[{f:t,tipo:"choque",forca:.6}]:[]],extra:r=>({corpo:{y:r<t?-e*qe*(1-(r/t)**2):0},pose:r<t?{armL:[Math.sin(r*1.3)*18,0],armR:[Math.cos(r*1.3)*18,0]}:{}})}},Sh=(n={})=>{let e=n.dist??6,t=18,i=23;return{nome:"arrancada",dur:i+10,chaves:[y(0,$()),y(5,$({lean:-10,fwdL:[-30,20],fwdR:[-30,20]}),{sx:.96}),y(9,$({lean:26,fwdL:[40,100],fwdR:[-50,40],handL:"fist",handR:"fist"}),{sx:1.04},void 0,R.outBack),y(t,void 0,{x:0},{linhas:.3,linhasAng:0}),y(t+1,void 0,{sx:1.25,sy:.92},{rastro:1,linhas:1}),y(i,void 0,{x:e*qe,sx:1},{rastro:.6,linhas:1},R.inQuad),y(i+10,void 0,void 0,{rastro:0,linhas:0})],eventos:[{f:9,tipo:"poeira",forca:.4},{f:13,tipo:"poeira",forca:.5},{f:t,tipo:"poeira",forca:1.1,dir:-1}],extra:s=>s>=8?{pose:{...ar(s*.42),lift:-6+Math.abs(Math.sin(s*1.5))*-8}}:{}}},wh=(n={})=>{let e=(n.de??2.5)*qe;return{nome:"derrapar",dur:36,chaves:[y(0,$({lean:14}),{x:-e},{linhas:.8,linhasAng:0}),y(6,$({lean:14}),{x:-.7*qe},{linhas:.6},R.linear),y(9,$({lean:-18,legR:[38,.05],legL:[28,.65],fwdL:[70,80],fwdR:[-35,-20],handL:"open",handR:"open"}),{x:-.45*qe,sy:.95},{linhas:.2}),y(20,void 0,{x:0,sy:1},{linhas:0},R.outCubic),y(25,$({lean:9,legR:[8,.1],legL:[6,.2],fwdL:[60,70],fwdR:[30,40]}),void 0,void 0,R.outQuad),y(36,$(),void 0,void 0,R.inOut)],eventos:[6,9,12,15,18].map(t=>({f:t,tipo:"poeira",forca:.7-(t-6)*.03,dir:-1})),extra:t=>t<7?{pose:ar(t*.5)}:{}}},Ah=(n={})=>{let e=(n.h??.45)*qe,t=(n.dx??.55)*qe;return{nome:"subir",dur:40,chaves:[y(0,$()),y(4,$({lean:4,headPitch:-6})),y(10,$({legR:[70,.95],lean:12,fwdL:[35,50],fwdR:[-25,-10]}),void 0,void 0,R.outQuad),y(14,$({legR:[62,.92],lean:22,fwdL:[45,60],fwdR:[-30,-10]})),y(26,$({legR:[0,.05],legL:[34,.7],lean:6,fwdL:[10,20],fwdR:[20,30]}),{y:-e,x:t},void 0,R.inOut),y(32,$({legL:[3,.1]}),{y:-e,x:t}),y(40,$(),{y:-e,x:t},void 0,R.outQuad)],eventos:[{f:13,tipo:"poeira",forca:.2}]}},Th=(n,e=.3,t=.1)=>{let i=mh*.98*.67*Ci,s=l=>{let c=(l%1+1)%1,u,m;if(c<.5)u=e/2-c/.5*e,m=.05;else{let h=(c-.5)/.5,d=.5-.5*Math.cos(h*Math.PI);u=-e/2+d*e,m=.05+.55*Math.sin(h*Math.PI)}return[Math.asin(Z((u-t)*qe/i,-.9,.9))*180/Math.PI,m]},r=n/(2*e),o=s(r),a=s(r+.5);return{legR:o,legL:[-a[0],a[1]]}},Eh=(n={})=>{let e=n.passo??.33,t=$({lean:28,fwdL:[78,84],fwdR:[74,80],handL:"open",handR:"open",pulsoL:-86,pulsoR:-86,legR:[0,0],legL:[0,0]});return{nome:"empurrar",dur:30,loop:!0,chaves:[y(0,t),y(30,t)],extra:(i,s)=>{let r=s/30*e,o=Th(r);return{corpo:{x:r*qe},pose:{...o,lean:Math.sin(r/.3*Math.PI)*1.2}}}}},ea=(n={})=>{let e=Z(n.peso??.6,0,1),t=!!n.super,i=t?.6:1+e*.8,s=Math.round(14*i),r=Math.round(s+(t?6:28*i)),o=fe(t?{armL:[52,0],armR:[52,0],fwdL:[172,172],fwdR:[172,172],handL:"open",handR:"open",lean:-2,legL:[10,.05],legR:[10,.05]}:{armL:[39,-42],armR:[39,-42],handL:"hold",handR:"hold",lean:-4-4*e,legL:[9,.12+.1*e],legR:[9,.12+.1*e]});return{nome:t?"superForca":"carregar",dur:r+26,chaves:[y(0,fe()),y(Math.round(s*.6),fe({headPitch:-8,lean:6})),y(s,fe({legL:[16,.85],legR:[16,.85],lean:22,armL:[16,0],armR:[16,0],handL:"open",handR:"open"}),void 0,void 0,R.inOut),y(s+3,fe({legL:[16,.85],legR:[16,.85],lean:22,armL:[16,0],armR:[16,0],handL:"hold",handR:"hold"})),y(r,o,{sy:t?1.04:1},void 0,t?R.outBack:R.inOut),y(r+6,void 0,{sy:1}),y(r+26,o)],eventos:[{f:s+2,tipo:"pega"},...t?[{f:r,tipo:"poeira",forca:.8},{f:r,tipo:"tremor",forca:.35}]:[]],extra:a=>{let l=!t&&a>s+3&&a<r+4?.6+e:0;return{pose:{lean:l*($t(3,a)-.5)*3,lift:l*($t(5,a)-.5)*3}}}}},Ph=()=>({nome:"arremessar",dur:40,chaves:[y(0,$({handL:"hold"})),y(10,$({lean:-12,fwdL:[-80,-10],fwdR:[70,80],handL:"hold",handR:"open",legR:[26,.2],legL:[16,.3]}),void 0,void 0,R.inOut),y(13,$({lean:-4,fwdL:[150,175],fwdR:[40,40],handL:"hold",handR:"open",legR:[24,.25],legL:[18,.1]}),{sx:1.03},{esticar:1},R.inQuad),y(15,$({lean:18,fwdL:[100,100],fwdR:[-20,-10],handL:"open",handR:"fist",legR:[22,.3],legL:[28,.05]}),{sx:1},{esticar:0},R.linear),y(22,$({lean:24,fwdL:[30,10],fwdR:[-30,-20],handL:"open",legR:[22,.35],legL:[30,.05]}),void 0,void 0,R.outQuad),y(40,$(),void 0,void 0,R.inOut)],eventos:[{f:15,tipo:"solta",onde:"mao"}]}),Ch=()=>({nome:"chutar",dur:38,chaves:[y(0,$()),y(7,$({legR:[-38,.75],lean:8,fwdL:[45,60],fwdR:[-35,-20],handL:"fist",handR:"fist"}),void 0,void 0,R.inOut),y(9,$({legR:[12,.12],lean:-4,fwdL:[-20,-10],fwdR:[50,50],handL:"fist",handR:"fist"}),{sx:1.03},{esticar:1},R.inQuad),y(12,$({legR:[86,0],lean:-16,fwdL:[-45,-30],fwdR:[70,70],handL:"fist",handR:"fist"}),{sx:1},{esticar:0},R.outQuad),y(19,$({legR:[70,.15],lean:-12,fwdL:[-40,-30],fwdR:[60,60]})),y(28,$({legR:[12,.3],lean:2}),void 0,void 0,R.inOut),y(38,$(),void 0,void 0,R.outQuad)],eventos:[{f:9,tipo:"impacto",forca:.35,onde:"pe"}]}),Rh=()=>({nome:"tropecar",dur:44,chaves:[y(0,$({legR:[18,.1],legL:[16,.2],fwdL:[-20,-10],fwdR:[20,20]})),y(4,$({legL:[38,.25],legR:[20,.1],lean:14,fwdL:[40,40],fwdR:[40,40]}),void 0,void 0,R.linear),y(9,$({legL:[40,.1],legR:[-10,.6],lean:10,fwdL:[160,150],fwdR:[130,170],handL:"open",handR:"open"}),{rot:30},void 0,R.inQuad),y(13,$({legL:[10,.1],legR:[0,.3],fwdL:[175,175],fwdR:[165,170],handL:"open",handR:"open"}),{rot:70,chao:.6},void 0,R.inQuad),y(16,$({legL:[4,.05],legR:[2,.15],fwdL:[178,178],fwdR:[172,172],handL:"open",handR:"open",lean:0}),{rot:92,chao:1,sy:.95},void 0,R.inQuad),y(19,void 0,{rot:88,sy:1},void 0,R.outQuad),y(22,void 0,{rot:90}),y(44,void 0,{rot:90})],eventos:[{f:16,tipo:"poeira",forca:.9,onde:"corpo"},{f:16,tipo:"tremor",forca:.4}]}),Ih=()=>{let n=$({legL:[4,.05],legR:[2,.15],fwdL:[178,178],fwdR:[172,172],handL:"open",handR:"open"});return{nome:"levantarDoChao",dur:48,chaves:[y(0,n,{rot:90,chao:1}),y(6,n,{rot:90,chao:1}),y(13,$({fwdL:[95,95],fwdR:[92,92],handL:"open",handR:"open",legL:[4,.1],legR:[2,.2]}),{rot:72,chao:1},void 0,R.inOut),y(22,$({fwdL:[70,70],fwdR:[68,68],handL:"open",handR:"open",legL:[-60,1],legR:[-50,1]}),{rot:40,chao:1},void 0,R.inOut),y(31,$({fwdL:[40,40],fwdR:[20,20],legR:[80,.95],legL:[-20,1]}),{rot:14,chao:1},void 0,R.inOut),y(40,$({lean:8,legR:[6,.2],legL:[4,.2]}),{rot:0,chao:1},void 0,R.inOut),y(48,$(),{chao:1},void 0,R.outQuad)]}},Lh=()=>({nome:"escorregar",dur:50,chaves:[y(0,$({legR:[18,.1],legL:[16,.2]})),y(3,$({legR:[55,0],legL:[10,.2],lean:-10,fwdL:[80,120],fwdR:[60,100],handL:"open",handR:"open"}),{rot:-25},void 0,R.linear),y(7,$({legR:[40,.1],legL:[30,.3],fwdL:[170,150],fwdR:[150,170],handL:"open",handR:"open"}),{rot:-80,y:-.45*qe},void 0,R.outQuad),y(15,void 0,{rot:-84,y:-.48*qe}),y(19,$({legR:[20,.2],legL:[10,.3],fwdL:[120,130],fwdR:[110,120],handL:"open",handR:"open"}),{rot:-90,y:0,chao:1,sy:.92},void 0,R.inQuad),y(23,void 0,{sy:1,rot:-88},void 0,R.outQuad),y(26,$({legR:[12,.1],legL:[6,.2],fwdL:[100,100],fwdR:[95,95]}),{rot:-90}),y(50,void 0,{rot:-90})],eventos:[{f:19,tipo:"poeira",forca:.9,onde:"corpo"},{f:19,tipo:"tremor",forca:.5}],extra:n=>n>=7&&n<18?{pose:{fwdL:[Math.sin(n*1.4)*30,Math.sin(n*1.4+1)*30],fwdR:[Math.cos(n*1.4)*30,Math.cos(n*1.4+1)*30],legR:[Math.sin(n*1.1)*14,0],legL:[Math.cos(n*1.1)*14,0]}}:{}}),Dh=(n={})=>{let e=1800/(n.bpm??120),t=(i,s)=>fe({lean:7*i,legL:[i<0?16:6,.25],legR:[i>0?16:6,.25],armL:s?[150,30]:[40,-70],armR:s?[40,-70]:[150,30],handL:"point",handR:"point",headTilt:-6*i});return{nome:"dancar",dur:Math.round(4*e),loop:!0,chaves:[y(0,t(1,!0)),y(e,t(-1,!1),void 0,void 0,R.outBack),y(2*e,fe({armL:[160,14],armR:[160,14],handL:"open",handR:"open",legL:[14,.35],legR:[14,.35]}),void 0,void 0,R.outBack),y(3*e,fe({armL:[30,20],armR:[30,20],handL:"point",handR:"point",legL:[8,.5],legR:[8,.5],lean:0}),void 0,void 0,R.outBack),y(4*e,t(1,!0),void 0,void 0,R.outBack)],extra:i=>({corpo:{y:-Math.abs(Math.sin(i/e*Math.PI))*18}})}},Nh=()=>({nome:"nadar",dur:30,loop:!0,chaves:[y(0,$({legL:[6,.1],legR:[2,.1]}),{rot:82}),y(30,void 0,{rot:82})],extra:n=>{let e=n/30*Math.PI*2;return{pose:{fwdL:[85+95*Math.cos(e),85+95*Math.cos(e)],fwdR:[85-95*Math.cos(e),85-95*Math.cos(e)],handL:"open",handR:"open",legL:[8*Math.sin(e*3),0],legR:[-8*Math.sin(e*3),0],headTilt:4*Math.sin(e)},corpo:{y:-6*Math.sin(e*2)}}}}),Oh=()=>({nome:"cochilar",dur:84,loop:!0,chaves:[y(0,fe({headPitch:0,lean:1}),void 0,{zzz:.6}),y(58,fe({headPitch:-16,headTilt:5,lean:5,armL:[4,-2],armR:[4,-2]}),void 0,{zzz:1},R.inQuad),y(61,fe({headPitch:6,lean:-3,armL:[16,-6],armR:[16,-6]}),{y:-8},{zzz:0},R.outQuad),y(70,fe({headPitch:0,lean:1}),{y:0},void 0,R.outBounce),y(84,void 0,void 0,{zzz:.6})]}),Uh=()=>({nome:"dormir",dur:90,loop:!0,chaves:[y(0,$({fwdL:[20,60],fwdR:[16,50],legL:[3,.1],legR:[6,.2]}),{rot:-90,chao:1},{zzz:1}),y(90,void 0,{rot:-90})],extra:n=>({corpo:{sx:1+.02*Math.sin(n/90*Math.PI*2)}})}),Fh=()=>({nome:"espreguicar",dur:64,chaves:[y(0,fe()),y(8,fe({lift:4,headPitch:-6})),y(22,fe({armL:[172,18],armR:[172,18],handL:"fist",handR:"fist",lean:-6,headPitch:10,lift:-12,legL:[4,0],legR:[4,0]}),{sy:1.04},void 0,R.inOut),y(44,fe({armL:[176,10],armR:[176,10],handL:"open",handR:"open",lean:-8,headPitch:12,lift:-14}),{sy:1.05}),y(56,fe({armL:[30,-10],armR:[30,-10]}),{sy:.98},void 0,R.inQuad),y(64,fe(),{sy:1},void 0,R.outQuad)]}),kh=()=>({nome:"comer",dur:44,loop:!0,chaves:[y(0,fe({armR:[16,-60],handR:"hold",maoR:{em:"boca",dz:30},maoRk:0})),y(10,fe({handR:"hold",maoR:{em:"boca",dz:30},maoRk:1,headPitch:3}),void 0,void 0,R.inOut),y(24,fe({handR:"hold",maoR:{em:"boca",dz:30},maoRk:1,headPitch:-2})),y(34,fe({armR:[16,-60],handR:"hold",maoR:{em:"boca",dz:30},maoRk:0}),void 0,void 0,R.inOut),y(44,void 0)],extra:n=>n>12&&n<24?{pose:{headPitch:Math.sin(n*1.6)*3}}:{}}),Bh=()=>({nome:"abracar",dur:50,chaves:[y(0,$()),y(8,$({fwdL:[70,40],fwdR:[70,40],armL:[40,10],armR:[40,10],handL:"open",handR:"open",lean:-4}),void 0,void 0,R.outBack),y(16,$({fwdL:[72,98],fwdR:[70,96],handL:"open",handR:"open",lean:10}),void 0,void 0,R.inOut),y(24,void 0,{y:-10,sy:1.02}),y(32,void 0,{y:0,sy:1}),y(50,void 0)],extra:n=>n>16?{pose:{lean:Math.sin(n*.25)*3}}:{}}),zh=()=>({nome:"brigaComica",dur:60,loop:!0,chaves:[y(0,Di(),{alpha:0},{nuvem:1}),y(60,void 0)],eventos:[]}),Vh=()=>({nome:"decolar",dur:32,chaves:[y(0,fe()),y(8,fe({legL:[14,.8],legR:[14,.8],lean:8,armL:[30,10],armR:[30,10],handL:"fist",handR:"fist"},"agachado"),{sy:.88,sx:1.06},void 0,R.inOut),y(10,fe({legL:[2,0],legR:[2,0],armR:[176,2],armL:[14,-30],handL:"fist",handR:"fist",lean:0}),{sy:1.3,sx:.82},{rastro:.8,linhas:1,linhasAng:-Math.PI/2},R.linear),y(14,void 0,{sy:1.12,sx:.92}),y(24,void 0,{sy:1.05,sx:.96},{rastro:.5}),y(32,void 0,void 0,{rastro:0,linhas:0})],eventos:[{f:10,tipo:"poeira",forca:1.3},{f:10,tipo:"choque",forca:.7},{f:10,tipo:"tremor",forca:.4}],extra:n=>({corpo:{y:n>10?-Math.pow((n-10)/14,2)*3.5*qe:0}})}),Gh=()=>({nome:"voar",dur:48,loop:!0,chaves:[y(0,$({fwdL:[178,178],fwdR:[-4,-4],handL:"fist",handR:"fist",legL:[6,.05],legR:[-4,.2]}),{rot:78,y:-.6*qe},{linhas:.8,linhasAng:0}),y(48,void 0)],extra:n=>({corpo:{y:Math.sin(n/48*Math.PI*2)*14,rot:Math.sin(n/48*Math.PI*2+1)*2},pose:{legR:[-4+Math.sin(n/24*Math.PI*2)*4,0]}})}),Hh=(n={})=>({nome:"pairar",dur:60,loop:!0,chaves:[y(0,fe({legL:[5,.2],legR:[3,.35],armL:[26,-12],armR:[26,-12],handL:"open",handR:"open"}),{y:-(n.h??.35)*qe},{aura:.45}),y(60,void 0)],extra:e=>{let t=e/60*Math.PI*2;return{corpo:{y:Math.sin(t)*12},pose:{legL:[5+Math.sin(t-.8)*3,0],legR:[3+Math.sin(t-1.2)*3,0],armL:[Math.sin(t-.5)*4,0],armR:[Math.sin(t-.7)*4,0]}}}}),Wh=(n={})=>{let e=(n.de??3)*qe,t=8,i=$({legR:[66,1],legL:[62,1],lean:42,fwdL:[4,-4],fwdR:[-70,-40],handL:"fist",handR:"open",headPitch:-8});return{nome:"pousoHeroi",dur:72,chaves:[y(0,$({legL:[10,.3],legR:[16,.4],fwdL:[160,160],fwdR:[150,150],handL:"fist",handR:"fist"}),{y:-e},{rastro:.8,linhas:1,linhasAng:Math.PI/2}),y(t,i,{y:0,sy:.9,sx:1.06,chao:1},{rastro:0,linhas:0},R.inQuad),y(t+3,void 0,{sy:1,sx:1},void 0,R.outQuad),y(40,i,{chao:1}),y(50,$({legR:[40,.8],legL:[20,.6],lean:12,fwdL:[20,20],fwdR:[-20,-10],headPitch:4}),{chao:1},void 0,R.inOut),y(60,$({lean:-3,headPitch:6},"orgulhoso"),{chao:1},void 0,R.inOut),y(72,$({},"orgulhoso"),{chao:1})],eventos:[{f:t,tipo:"impacto",forca:.85},{f:t,tipo:"hitstop",dur:4},{f:t,tipo:"choque",forca:1},{f:t,tipo:"rachadura"},{f:t,tipo:"poeira",forca:1.5}]}},Xh=(n={})=>{let e=(n.dist??4)*qe,t=8,i=12;return{nome:"superVelocidade",dur:40,chaves:[y(0,$()),y(6,$({lean:-6,legL:[6,.3],legR:[6,.3],fwdL:[-20,10],fwdR:[-20,10]})),y(t,$({lean:32,fwdL:[60,120],fwdR:[-50,30],handL:"fist",handR:"fist"}),{x:0,sx:1.2},{rastro:1,linhas:1,linhasAng:0},R.linear),y(i,$({lean:-16,legR:[36,.05],legL:[26,.6],fwdL:[70,70],fwdR:[-40,-20]}),{x:e,sx:1},{rastro:.6,linhas:.4},R.linear),y(17,void 0,{x:e+.22*qe},{rastro:0,linhas:0},R.outQuad),y(26,$({lean:2}),{x:e+.18*qe},void 0,R.inOut),y(40,$({},"orgulhoso"),void 0,void 0,R.inOut)],eventos:[{f:t,tipo:"poeira",forca:1,dir:-1},{f:i,tipo:"poeira",forca:.9,dir:-1},{f:i+3,tipo:"poeira",forca:.6,dir:-1}],extra:s=>s>=t&&s<i?{pose:ar(s*.6)}:{}}},qh=(n={})=>{let e=n.dur??90,t=fe({maoL:{em:"testa"},maoLk:1,armL:[150,120],handL:"point",armR:[84,8],handR:"open",headTilt:-5,headPitch:-4,lean:-2,legL:[8,.1],legR:[8,.1]});return{nome:"telecinese",dur:e,chaves:[y(0,fe()),y(4,fe({headPitch:-3,lift:2})),y(12,t,void 0,{aura:0},R.outBack),y(30,t,void 0,{aura:.8,brilhoMao:.8},R.inOut),y(e-10,t,void 0,{aura:.9,brilhoMao:1}),y(e,t)],extra:i=>{let s=Z((i-12)/40,0,1)*1.4;return{pose:{headTilt:($t(8,i)-.5)*s*2,armR:[($t(9,i)-.5)*s*3,($t(10,i)-.5)*s*3]}}}}};var Yh=()=>({nome:"soco",dur:38,chaves:[y(0,$({handL:"fist",handR:"fist",fwdL:[30,110],fwdR:[30,110]})),y(6,$({lean:-8,fwdL:[-40,60],fwdR:[50,120],handL:"fist",handR:"fist",legR:[22,.3],legL:[20,.15]}),void 0,void 0,R.inOut),y(8,$({lean:18,fwdL:[90,90],fwdR:[-10,70],handL:"fist",handR:"fist",legR:[24,.35],legL:[28,0]}),{sx:1.08},{esticar:1},R.inQuad),y(9,void 0,{sx:1},{esticar:0}),y(18,void 0),y(30,$({handL:"fist",handR:"fist",fwdL:[30,110],fwdR:[30,110]}),void 0,void 0,R.inOut),y(38,void 0)],eventos:[{f:8,tipo:"impacto",forca:.7,onde:"mao"},{f:8,tipo:"hitstop",dur:5},{f:8,tipo:"faiscas",onde:"mao"},{f:8,tipo:"choque",forca:.4,onde:"mao"}]}),Zh=(n={})=>{let e=(n.dist??2)*qe;return{nome:"teleporte",dur:36,chaves:[y(0,fe()),y(4,fe({lift:3}),{sy:.92,sx:1.06}),y(8,void 0,{sx:.05,sy:1.3},{branco:1},R.inCubic),y(9,void 0,{alpha:0}),y(17,void 0,{alpha:0,sx:.05,sy:1.3}),y(18,void 0,{alpha:1,sx:.05,sy:1.3},{branco:1}),y(22,void 0,{sx:1.15,sy:.92},{branco:.3},R.outCubic),y(26,void 0,{sx:1,sy:1},{branco:0},R.inOut),y(36,void 0)],eventos:[{f:9,tipo:"pop",onde:"corpo"},{f:18,tipo:"pop",onde:"corpo"}],extra:t=>({corpo:{x:t>=13?e:0}})}},ta=(n={})=>{let[e,t]=n.volta?[1,0]:[0,1];return{nome:n.volta?"aparecer":"ficarInvisivel",dur:30,chaves:[y(0,fe(),void 0,{invis:e}),y(4,fe({headPitch:-3}),void 0,{invis:e}),y(24,fe(),void 0,{invis:t},R.inOut),y(30,void 0)]}},Jh=(n={})=>{let e=n.carga??42,t=10+e,i=n.disparo??30,s=$({legR:[30,.5],legL:[30,.4],lean:-6,fwdL:[-35,40],fwdR:[-30,45],handL:"open",handR:"open"}),r=$({legR:[32,.45],legL:[34,.15],lean:10,fwdL:[90,90],fwdR:[87,87],handL:"open",handR:"open"});return{nome:"raio",dur:t+i+16,chaves:[y(0,$()),y(10,s,void 0,{aura:0,brilhoMao:.2},R.inOut),y(t-2,s,void 0,{aura:.9,brilhoMao:1},R.inQuad),y(t,r,{x:0},{raio:1,aura:1},R.outBack),y(t+8,void 0,{x:-.15*qe},void 0,R.outCubic),y(t+i,void 0,void 0,{raio:1,aura:.6}),y(t+i+6,void 0,void 0,{raio:0,aura:0,brilhoMao:0}),y(t+i+16,$(),{x:-.15*qe},void 0,R.inOut)],eventos:[{f:t,tipo:"impacto",forca:.65,onde:"maos"},{f:t,tipo:"tremor",forca:.4},{f:t,tipo:"poeira",forca:.8,dir:-1}],extra:o=>{let a=o>10&&o<t?(o-10)/e*1.5:0;return{pose:{lean:($t(14,o)-.5)*a*2,lift:($t(15,o)-.5)*a*2}}}}},na=(n={})=>{let e=n.escala??1.8;return{nome:e>=1?"crescer":"encolher",dur:34,chaves:[y(0,fe()),y(4,fe({lift:2}),{sx:1.04,sy:.95}),y(26,fe({},e>=1?"orgulhoso":"medo"),{sx:e,sy:e},void 0,R.outElastic),y(34,void 0)],eventos:[{f:4,tipo:"faiscas",onde:"corpo"}]}},Kh=()=>({nome:"congelarTempo",dur:40,chaves:[y(0,fe()),y(8,fe({armR:[120,70],handR:"fist",headPitch:-3}),void 0,{cinza:0},R.outBack),y(12,fe({armR:[124,66],handR:"point"}),void 0,{cinza:0}),y(20,void 0,void 0,{cinza:1},R.outCubic),y(40,fe({},"orgulhoso"),void 0,{cinza:1},R.inOut)],eventos:[{f:12,tipo:"estalo",onde:"mao"}]}),lr={abaixar:Mh,pulo:Qo,pulao:()=>Qo({h:1.1,dist:.6}),queda:yh,arrancada:Sh,derrapar:wh,subir:Ah,empurrar:Eh,carregar:ea,arremessar:Ph,chutar:Ch,tropecar:Rh,levantarDoChao:Ih,escorregar:Lh,dancar:Dh,nadar:Nh,cochilar:Oh,dormir:Uh,espreguicar:Fh,comer:kh,abracar:Bh,brigaComica:zh,decolar:Vh,voar:Gh,pairar:Hh,pousoHeroi:Wh,superVelocidade:Xh,telecinese:qh,soco:Yh,superForca:()=>ea({super:!0}),teleporte:Zh,ficarInvisivel:()=>ta(),aparecer:()=>ta({volta:!0}),raio:Jh,crescer:()=>na({escala:1.7}),encolher:()=>na({escala:.45}),congelarTempo:Kh};var mt=(n,e,t)=>Z((n-e)/Math.max(1,t-e),0,1),gt=n=>n*n*n*(n*(n*6-15)+10),$h=n=>n<.7?gt(n/.7):D(1,.72,gt((n-.7)/.3)),cr=n=>{let e=n.peso??.3,t=n.inicio??0,i=t+6,s=i+Math.round(17+5*e),r=s+Math.round(4+3*e),o=r+Math.round(15+9*e),a=o+(n.segura??30),l=a+Math.round(18+8*e),c=l+5,u=c+17;return{olha:t,vai:i,toca:s,pega:r,em:o,leva:a,poe:l,solta:c,fim:u}},la=(n,e)=>{let t=cr(e),i=e.peso??.3,s=e.lado??1,r=e.para,o=!r,a=gt(mt(n,t.vai,t.toca)),l=gt(mt(n,t.pega,t.em)),c=r?gt(mt(n,t.leva,t.poe)):0,u=r?gt(mt(n,t.solta,t.fim)):0,m=n>=t.pega&&(o||n<t.poe),h=n<t.em+1||o?e.de:r,d=n<=t.em?a*(1-l):c*(1-u),f=n<t.toca?Math.sin(Math.PI*a)*26:n<t.leva?0:Math.sin(Math.PI*c)*18-Math.sin(Math.PI*Math.min(1,u*1.4))*-14,p=n<t.toca?$h(mt(n,t.vai,t.toca)):n<t.pega?.72*(1-gt(mt(n,t.toca,t.pega))):!o&&n>=t.poe?n<t.solta?.8*gt(mt(n,t.poe,t.solta)):.8*(1-.6*u):0,g=r&&n>=t.leva-8?gt(mt(n,t.leva-8,t.leva))*(1-u):gt(mt(n,t.olha,t.olha+7))*(1-gt(mt(n,t.pega+6,t.em+6))),b=Math.sign(h[0]-300)||s,x=Z(Math.abs(h[0]-300)/220,0,1),M=Z((h[1]-590)/140,0,1),I=Math.sin(Math.PI*mt(n,t.toca,t.pega+8))*i,A=s>0?"R":"L",N=n<t.pega?{C:e.de,ang:e.ang??0}:!o&&n>=t.poe?{C:r,ang:e.angPara??e.ang??0}:null,B=m||n>=t.vai&&n<t.pega||!o&&n<t.fim,U={look:[b*.9*g,(.35+.65*M)*g],headTilt:b*5*g,lean:b*d*(3+7*x+4*i)-b*I*5,[`prop${A}`]:m?e.prop:void 0,[`propCor${A}`]:e.cor,[`pega${A}`]:B?e.prop:void 0,[`pega${A}k`]:Math.min(gt(mt(n,t.vai,t.vai+9)),o?1:1-gt(mt(n,t.solta+3,t.fim))),[`hand${A}`]:m?"hold":"relaxed",[`alvo${A}`]:[h[0],h[1]-f],[`alvo${A}k`]:d,[`abre${A}`]:p,solto:N?{tipo:e.prop,cor:e.cor,...N}:void 0},k=M*d*.95;k>.02&&(U.legL=[6,k],U.legR=[6,k]);let P=n<t.olha?"antes":n<t.vai?"olha":n<t.toca?"alcanca":n<t.pega?"fecha":n<t.em?"levanta":o||n<t.leva?"segura":n<t.poe?"leva":n<t.poe+2?"encosta":n<t.solta?"solta":n<t.fim?"volta":"fim";return{pose:U,fase:P,naMao:m}};var ur=n=>({...n,anat:void 0}),Ni={Ivou:sr,"Ivou (tapa-olho)":Uo,Davi:Ri,"Davi ciborgue":Bo,Ca\u00EDque:ur(rr),"Dona Lu":Zt(ur(or),{fem:!0}),"V\xF3 Dita":Zt(ur(Ho),{fem:!0}),Nara:Zt(Fo,{fem:!0}),Vereador:ko,Professor:zo,Amigo:Vo,Garota:Zt(Go,{fem:!0})},jh=[["Parado","parado"],["M\xE3os na cintura","maosNaCintura"],["Bra\xE7os cruzados","bracosCruzados"],["Apontando","apontando"],["Acenando","acenando"],["Pensando","pensando"],["Dando de ombros","deOmbros"],["Comemorando","comemorando"],["M\xE3os na cabe\xE7a","maosNaCabeca"],["M\xE3o no peito","maoNoPeito"],["Explicando","explicando"],["Mexendo no celular","celular"],["Agachado","agachado"],["Susto","susto"],["Medo","medo"]],Qh=[["Pulo","pulo"],["Empurrar","empurrar"],["Carregar peso","carregar"],["Arremessar","arremessar"],["Chutar","chutar"],["Dan\xE7ar","dancar"],["Comer","comer"],["Espregui\xE7ar","espreguicar"],["Soco","soco"],["Voar","voar"],["Pouso de her\xF3i","pousoHeroi"],["Telecinese","telecinese"]],ed=[["Nada",""],["X\xEDcara","xicara"],["Copo","copo"],["Garrafa","garrafa"],["Celular","celular"],["Livro","livro"],["Sacola","sacola"],["Chaves","chaves"],["Caneta","caneta"],["Microfone","microfone"],["Folha","folha"],["P\xE3o","pao"],["Moeda","moeda"],["Guarda-chuva","guardaChuva"],["Controle","controle"],["Lupa","lupa"],["Vassoura","vassoura"]],td=[["Neutro","neutral"],["Sorriso","smile"],["Rindo","laugh"],["Surpreso","surprise"],["Bravo","angry"],["Triste","sad"],["Preocupado","worried"],["Convencido","smug"]],nd=[["Frente",0],["3/4",45],["De lado",90],["3/4 de costas",135],["De costas",180],["3/4 de costas",225],["De lado",270],["3/4",315]],Nt=n=>document.getElementById(n),$n=Nt("quem"),jt=Nt("pose"),Rn=Nt("objeto"),Oi=Nt("rosto"),Dt=Nt("giro"),ua=Nt("tocar"),ha=Nt("girar"),Mt=Nt("palco"),id=Nt("vistas"),Ui=(n,e)=>e.forEach(([t,i])=>{let s=document.createElement("option");s.textContent=t,s.value=i,n.append(s)}),da=(n,e)=>{let t=document.createElement("optgroup");t.label=n,Ui(t,e),jt.append(t)};Ui($n,Object.keys(Ni).map(n=>[n,n]));Ui(Rn,ed);Ui(Oi,td);da("Poses",jh.map(([n,e])=>[n,"p:"+e]));da("Movimentos",[["Pegar e colocar","pegar:0"],["Andando","andar:normal"],["Correndo","andar:correr"],...Qh.map(([n,e])=>[n,"a:"+e])]);var dr=0,Qn=!matchMedia("(prefers-reduced-motion: reduce)").matches,Qt=!1,hr=new Map,sd={xicara:26,copo:32,garrafa:54,livro:43,pao:18,controle:18},fr=(n,e,t,i,s=!1)=>{let r=n.getContext("2d"),[o,a]=jt.value.split(":"),l=n.width,c=n.height;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,l,c);let u,m=0,h=0,d=0,f=1,p=1;if(o==="a"){let N=hr.get(a);N||hr.set(a,N=lr[a]());let B=aa(N,N.loop?t:t%(N.dur+20));u=B.pose,h=B.corpo.y,d=B.corpo.rot,f=B.corpo.sx,p=B.corpo.sy}else o==="andar"?u={...Vt("parado"),...Li(t/30*(a==="correr"?3:1.3),a,1)}:u=Vt(a,Zo(t,{seed:3}));let g=(e>180?e-360:e)/90;u={...u,turn:g,perfil:!0,expr:Oi.value},delete u.face;let b=g<0?400:470,x=Rn.value||"copo",M=sd[x],I=o==="pegar"&&M!==void 0;if(I){let N=[b,585-M],B={prop:x,de:N,para:N,segura:34},U=cr(B);u={...u,anat:void 0,...la(t%(U.fim+24),B).pose}}else Rn.value&&(u.propR=Rn.value,u.handR="hold");let A=Math.min(c/1060,l/560)*i;if(r.setTransform(A,0,0,A,l/2-300*A+m,c-1040*A),s&&(r.fillStyle="rgba(0,40,44,.28)",r.beginPath(),r.ellipse(300,978,150*Math.max(.55,1+h/900),20,0,0,7),r.fill()),r.translate(300,975+h),r.scale(f,p),r.translate(0,-415),r.rotate(d*(e>180?-1:1)*Math.PI/180),r.translate(-300,-560),I){let N=300+(b-300)*.86,B=975-390*.86;r.fillStyle="#7a4f2c",r.fillRect(N-7,B,14,975-B),r.fillRect(N-34,965,68,10),r.fillStyle="#b57a48",r.fillRect(N-48,B,96,14)}ir(new gn(r),Ni[$n.value].anat?Ni[$n.value]:Zt(Ni[$n.value]),u)},fa=nd.map(([n,e])=>{let t=document.createElement("button"),i=document.createElement("canvas"),s=document.createElement("span");return i.width=200,i.height=340,s.textContent=n,t.type="button",t.append(i,s),t.onclick=()=>{Dt.value=String(e),Qt=!1,pr()},id.append(t),{b:t,c:i,a:e}}),In=()=>{ua.textContent=Qn?"Pausar":"Tocar",ha.textContent=Qt?"Parar de girar":"Girar sozinho",Nt("graus").textContent=Dt.value+"\xB0";let n=+Dt.value;fa.forEach(e=>e.b.setAttribute("aria-pressed",String(Math.abs((n-e.a+540)%360-180)<23)))},ei=()=>{let n=Mt.getBoundingClientRect(),e=Math.min(2,devicePixelRatio||1),t=Math.round(n.width*e),i=Math.round(n.height*e);(Mt.width!==t||Mt.height!==i)&&(Mt.width=t,Mt.height=i),fr(Mt,+Dt.value,dr,1.04,!0)},pr=()=>{fa.forEach(n=>fr(n.c,n.a,jt.value[0]==="a"?Math.round((hr.get(jt.value.slice(2))??lr[jt.value.slice(2)]()).dur*.45):jt.value[0]==="p"&&jt.value.startsWith("pegar")?27:8,1)),In(),ei()};[$n,jt,Rn,Oi].forEach(n=>n.onchange=()=>{dr=0,pr()});Dt.oninput=()=>{Qt=!1,In(),ei()};ua.onclick=()=>{Qn=!Qn,In()};ha.onclick=()=>{Qt=!Qt,In()};var jn=null;Mt.onpointerdown=n=>{jn=n.clientX,Mt.setPointerCapture(n.pointerId),Qt=!1};Mt.onpointermove=n=>{jn!==null&&(Dt.value=String((Math.round(+Dt.value+(n.clientX-jn)*.7)+360)%360),jn=n.clientX,In(),ei())};Mt.onpointerup=Mt.onpointercancel=()=>{jn=null};window.desenhar=fr;var ca=0,pa=n=>{n-ca>32&&(ca=n,Qn&&dr++,Qt&&(Dt.value=String((+Dt.value+3)%360),In()),(Qn||Qt)&&ei()),requestAnimationFrame(pa)};Dt.value="45";Rn.value="xicara";Oi.value="smile";var rd=new ResizeObserver(ei);rd.observe(Mt);pr();requestAnimationFrame(pa);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
