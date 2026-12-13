(()=>{var At="#241726";var Sn=n=>n*Math.PI/180;var H=(n,e)=>{let t=parseInt(n.slice(1),16),i=(s,r)=>Math.min(255,Math.round(s*r)).toString(16).padStart(2,"0");return`#${i(t>>16&255,e[0])}${i(t>>8&255,e[1])}${i(t&255,e[2])}`};var ze=(n,e,t)=>{let i=parseInt(n.slice(1),16),s=parseInt(e.slice(1),16),r=o=>Math.round((i>>o&255)*(1-t)+(s>>o&255)*t).toString(16).padStart(2,"0");return`#${r(16)}${r(8)}${r(0)}`};var Xo={jacket:"#357650",pants:"#3d4440",boots:At,hat:"shako",belt:"#f1efe6",buttons:"#d9dde0",rifle:!0},Dh={...Xo,hat:"shako_tall",buttons:"#e8c45a",sash:"#c0353a",sword:!0,moustache:"#4a3020",rifle:!1,belt:null,build:"stout"};var sn=class{g;ol=12;rot=null;constructor(e){this.g=e}P(e,t){if(!this.rot)return[e,t];let i=this.rot,s=i[0],r=i[1],o=i[2],a=i.length>3?i[3]:0,c=i.length>4?i[4]:0,l=Math.cos(s),d=Math.sin(s);return[r+(e-r)*l-(t-o)*d+a,o+(e-r)*d+(t-o)*l+c]}path(e,t){let i=this.g;i.beginPath(),e.forEach((s,r)=>{let[o,a]=this.P(s[0],s[1]);r?i.lineTo(o,a):i.moveTo(o,a)}),t&&i.closePath()}poly(e,t,i){let s=this.g,r=i??this.ol;this.path(e,!0),t&&(s.fillStyle=t,s.fill()),r&&(s.lineWidth=r,s.strokeStyle=At,s.lineJoin="round",s.stroke())}ell(e,t,i,s,r,o,a=0,c=360,l=0){this.poly(qo(e,t,i,s,a,c,l),r,o)}line(e,t,i,s=!0){let r=this.g;r.lineCap="round",r.lineJoin="round",s&&(this.path(e,!1),r.strokeStyle=At,r.lineWidth=i+2*this.ol*.9,r.stroke()),this.path(e,!1),r.strokeStyle=t,r.lineWidth=i,r.stroke()}stroke(e,t,i=At){let s=this.g;s.lineCap="round",s.lineJoin="round",this.path(e,!1),s.strokeStyle=i,s.lineWidth=t,s.stroke()}arc(e,t,i,s,r,o,a,c=At){let l=[];for(let d=0;d<=24;d++)l.push([e+i*Math.cos(Sn(r+(o-r)*d/24)),t+s*Math.sin(Sn(r+(o-r)*d/24))]);this.stroke(l,a,c)}dot(e,t,i,s=At){let[r,o]=this.P(e,t);this.g.beginPath(),this.g.arc(r,o,i,0,Math.PI*2),this.g.fillStyle=s,this.g.fill()}clip(e,t){let i=this.g;i.save(),this.path(e,!0),i.clip(),t(),i.restore()}shadedFill(e,t,i,s,r,o=.45,a=1.05,c=1.25){let l=this.g,d=e.length,f=0,h=0;for(let[b,g]of e)f+=b/d,h+=g/d;let[u,p]=this.P(f+Math.cos(s)*o*r,h+Math.sin(s)*o*r),m=l.createRadialGradient(u,p,0,u,p,c*r);m.addColorStop(0,t),m.addColorStop(a/c,t),m.addColorStop(1,i),this.path(e,!0),l.fillStyle=m,l.fill()}gradFill(e,t,i,s,r=.22){let o=this.g,a=Math.cos(s),c=Math.sin(s),l=e.length,d=0,f=0,h=1/0,u=-1/0;for(let[F,R]of e){d+=F/l,f+=R/l;let V=F*a+R*c;h=Math.min(h,V),u=Math.max(u,V)}let p=d*a+f*c,[m,b]=this.P(d+a*(u-p),f+c*(u-p)),[g,_]=this.P(d+a*(h-p),f+c*(h-p)),v=o.createLinearGradient(m,b,g,_);v.addColorStop(0,t),v.addColorStop(r,t),v.addColorStop(1,i),this.path(e,!0),o.fillStyle=v,o.fill()}inkRing(e,t,i,s=.45,r=At){let o=e.length,a=0,c=0;for(let[u,p]of e)a+=u/o,c+=p/o;let l=[],d=[];e.forEach((u,p)=>{let m=e[(p+o-1)%o],b=e[(p+1)%o],g=b[1]-m[1],_=m[0]-b[0],v=Math.hypot(g,_)||1;g/=v,_/=v;let F=.5*t*(1+s*Math.cos(Math.atan2(u[1]-c,u[0]-a)-i));l.push([u[0]+g*F,u[1]+_*F]),d.push([u[0]-g*F,u[1]-_*F])});let f=this.g,h=u=>{u.forEach(([p,m],b)=>{let[g,_]=this.P(p,m);b?f.lineTo(g,_):f.moveTo(g,_)}),f.closePath()};f.beginPath(),h(l),h(d.reverse()),f.fillStyle=r,f.fill("evenodd")}band(e,t,i,s,r="butt"){let o=this.g;o.lineCap=r,o.lineJoin="round",this.path(e,!1),o.strokeStyle=At,o.lineWidth=i+2*s,o.stroke(),this.path(e,!1),o.strokeStyle=t,o.lineWidth=i,o.stroke(),o.lineCap="round"}},qo=(n,e,t,i,s=0,r=360,o=0,a=48)=>{let c=Sn(o),l=[];for(let d=0;d<=a;d++){let f=Sn(s+(r-s)*d/a),h=t*Math.cos(f),u=i*Math.sin(f);l.push([n+h*Math.cos(c)-u*Math.sin(c),e+h*Math.sin(c)+u*Math.cos(c)])}return l};var Nh=Sn(-120);var Yo=n=>n*Math.PI/180;var Ve=(n,e)=>{let t=n.length,i=[],s=[],r=l=>{let d=n[Math.max(0,l-1)],f=n[Math.min(t-1,l+1)],h=f[0]-d[0],u=f[1]-d[1],p=Math.hypot(h,u)||1;return[-u/p,h/p]};for(let l=0;l<t;l++){let[d,f]=r(l),h=e[l]/2;i.push([n[l][0]+d*h,n[l][1]+f*h]),s.push([n[l][0]-d*h,n[l][1]-f*h])}let o=(l,d,f,h)=>{let u=[],p=Math.atan2(d[1]-l[1],d[0]-l[0]);for(let m=1;m<8;m++){let b=p+h*(Math.PI*m)/8;u.push([l[0]+Math.cos(b)*f,l[1]+Math.sin(b)*f])}return u},a=o(n[t-1],i[t-1],e[t-1]/2,-1),c=o(n[0],s[0],e[0]/2,-1);return[...i,...a,...s.reverse(),...c]},S=(n,e,t,i=8)=>{let s=[2*e[0]-(n[0]+t[0])/2,2*e[1]-(n[1]+t[1])/2],r=[];for(let o=0;o<=i;o++){let a=o/i,c=1-a;r.push([c*c*n[0]+2*c*a*s[0]+a*a*t[0],c*c*n[1]+2*c*a*s[1]+a*a*t[1]])}return r},D=(n,e,t,i,s=0,r=40,o=0,a=360)=>{let c=[],l=Math.cos(s),d=Math.sin(s);for(let f=0;f<=r;f++){let h=Yo(o+(a-o)*f/r),u=Math.cos(h)*t,p=Math.sin(h)*i;c.push([n+u*l-p*d,e+u*d+p*l])}return c};var ne=n=>n*Math.PI/180,$=(n,e,t)=>Math.max(e,Math.min(t,n)),z=(n,e,t)=>n+(e-n)*t,X=(n,e,t)=>[n[0]+Math.sin(t)*e,n[1]+Math.cos(t)*e],yi="papel",Wt=n=>{let e=yi;return yi=n??"papel",e};var Js=new WeakMap,wn=(n,e,t,i)=>{let s=Js.get(n);if(s||(s={},Js.set(n,s)),!s[e]){let r=document.createElement("canvas");r.width=r.height=i,t(r.getContext("2d"),r),s[e]=n.createPattern(r,"repeat")}return s[e]},bt=n=>()=>(n=(n*16807+11)%2147483647,n%1e5/1e5),rn=n=>wn(n,"trama",e=>{for(let t=0;t<6;t++)for(let i=0;i<6;i++){let s=t%3===0||i%3===0,r=t%3===0&&i%3===0,o=r?0:s?255:0,a=r?.08:s?.06:.03;e.fillStyle=`rgba(${o},${o},${o},${a})`,e.fillRect(t,i,1,1)}},6),Zo=n=>wn(n,"feltro",e=>{let t=bt(7);for(let i=0;i<260;i++){let s=t()>.5?255:0;e.fillStyle=`rgba(${s},${s},${s},${.05+t()*.07})`,e.fillRect(t()*24,t()*24,1+t()*2,1)}},24),Jo=n=>wn(n,"papelao",e=>{for(let t=0;t<12;t++)e.fillStyle=`rgba(60,35,10,${.05+.05*Math.sin(t/12*Math.PI*2)})`,e.fillRect(t,0,1,12)},12),Ko=n=>wn(n,"colagem",e=>{for(let t=0;t<4;t++)for(let i=0;i<4;i++)e.fillStyle="rgba(20,20,40,0.12)",e.beginPath(),e.arc(t*5+2.5+i%2*2.5,i*5+2.5,1.1,0,7),e.fill()},20),$o=n=>wn(n,"giz",e=>{let t=bt(3);for(let i=-16;i<32;i+=3)e.strokeStyle=`rgba(255,255,255,${.16+t()*.12})`,e.lineWidth=1+t(),e.beginPath(),e.moveTo(i,16),e.lineTo(i+16,0),e.stroke()},16),jo=n=>{let e=0,t=0;for(let[s,r]of n)e+=s/n.length,t+=r/n.length;let i=1;for(let[s,r]of n)i=Math.max(i,Math.hypot(s-e,r-t));return{cx:e,cy:t,R:i}},An=(n,e,t,i,s)=>{let r=n.g,{cx:o,cy:a,R:c}=jo(e),l=Math.cos(i),d=Math.sin(i),[f,h]=n.P(o+l*c,a+d*c),[u,p]=n.P(o-l*c,a-d*c),m=r.createLinearGradient(f,h,u,p);m.addColorStop(0,ze(t,"#fff4dc",.72)),m.addColorStop(.45,ze(t,"#ffffff",.28)),m.addColorStop(1,H(t,[.62,.62,.74])),r.save(),n.path(e,!0),r.strokeStyle=m,r.lineWidth=s,r.lineJoin="round",r.stroke(),r.restore()},Si=n=>{let e=parseInt(n.slice(1,3),16),t=parseInt(n.slice(3,5),16),i=parseInt(n.slice(5,7),16);return(e+t+i)/765>.84&&e-i>15},$s=new Set,wi=n=>{let e=H(n,[.86,.8,.79]);return $s.add(e),e},Qo=(n,e=!1)=>$s.has(n)||Si(n)?H(n,e?[.86,.8,.8]:[.8,.68,.66]):H(n,e?[.8,.8,.9]:[.66,.68,.84]),Ks=n=>[1,3,5].reduce((e,t)=>e+parseInt(n.slice(t,t+2),16),0),st=n=>H(n,Ks(n)>500&&parseInt(n.slice(1,3),16)-parseInt(n.slice(5,7),16)>40&&parseInt(n.slice(5,7),16)>100?[.83,.66,.63]:Ks(n)>600?[.73,.74,.86]:[.66,.57,.64]),Fe=n=>H(ze(n,"#2a1424",.45),[.52,.46,.52]),ea=n=>{let e=0,t=0;return n.forEach((i,s)=>{let r=n[(s+1)%n.length];e+=i[0]*r[1]-r[0]*i[1],t+=Math.hypot(r[0]-i[0],r[1]-i[1])}),Math.abs(e)/(t||1)},ta=(n,e,t,i,s)=>{let r=n.g,o=s.rim??4.5,a=Math.min(20,ea(e)*.34),c=Math.cos(i)*a,l=Math.sin(i)*a;r.save(),r.lineJoin="round",n.path(e,!0),s.shadow!==!1&&(r.save(),r.shadowColor="rgba(14,10,30,0.34)",r.shadowBlur=10,r.shadowOffsetX=2,r.shadowOffsetY=6,r.fillStyle=t,r.fill(),r.restore()),o>0&&(r.strokeStyle=Fe(t),r.lineWidth=Math.min(5.2,1.8+o*.75),r.stroke()),r.fillStyle=st(t),r.fill(),r.clip(),n.path(e.map(([d,f])=>[d+c,f+l]),!0),r.fillStyle=t,r.fill(),s.tex!==!1&&(n.path(e,!0),r.fillStyle=rn(r),r.fill()),r.restore()},P=(n,e,t,i,s={})=>{let r=n.g,o=yi;if(o==="anime")return ta(n,e,t,i,s);let a=o==="papelao"?ze(t,"#b98e5a",.3):t;if(s.shadow!==!1&&(r.save(),r.shadowColor=o==="feltro"?"rgba(14,10,30,0.25)":"rgba(14,10,30,0.34)",r.shadowBlur=o==="feltro"?14:10,r.shadowOffsetX=2,r.shadowOffsetY=6,n.path(e,!0),r.fillStyle=a,r.fill(),r.restore()),o==="giz"?(n.path(e,!0),r.fillStyle=a,r.fill()):n.gradFill(e,a,Qo(a,o==="cartolina"),i,o==="cartolina"?.6:s.flat??.35),s.tex!==!1){let l=o==="feltro"?Zo(r):o==="papelao"?Jo(r):o==="colagem"?Ko(r):o==="giz"?$o(r):o==="cartolina"?null:rn(r);l&&n.clip(e,()=>{r.fillStyle=l,r.fillRect(-1e3,-1e3,3e3,3e3)})}let c=s.rim??4.5;c<=0||(o==="feltro"?(r.save(),r.setLineDash([5,5]),n.path(e,!0),r.strokeStyle=H(a,[.6,.6,.7]),r.lineWidth=Math.max(1.5,c*.45),r.stroke(),r.restore()):o==="cartolina"?(r.save(),n.path(e,!0),r.strokeStyle=ze(a,"#ffffff",.55),r.lineWidth=c*.7,r.lineJoin="round",r.stroke(),r.restore()):o==="giz"?(r.save(),n.path(e,!0),r.strokeStyle=H(a,[.55,.55,.62]),r.lineWidth=c*.8,r.setLineDash([9,3,2,3]),r.stroke(),r.restore()):An(n,e,a,i,c))},M=(n,e,t,i)=>n.stroke(e,t,i),Vn=(n,e,t,i,s=.45)=>{let r=e.length;if(!(r<2))for(let o=0;o<r-1;o++){let a=(o+.5)/(r-1),c=s+(1-s)*Math.sin(a*Math.PI);n.stroke([e[o],e[o+1]],t*c,i)}};var rt={browIn:[0,0],browOut:[0,0],browCurve:.2,browX:0,lidUp:[1,1],lidLow:[0,0],lidTilt:0,pupil:1,look:[0,0],eye:["normal","normal"],mouthW:1,mouthOpen:0,mouthCorner:[0,0],mouthShape:"line",mouthX:0,teeth:0,tongue:0,upperLip:0,cheek:0,blush:0,noseWrinkle:0,headTilt:0,headPitch:0,fx:{},shake:0},Tn=(n,e)=>n===void 0?e:typeof n=="number"?[n,n]:n,Q=n=>({...rt,...n,browIn:Tn(n.browIn,rt.browIn),browOut:Tn(n.browOut,rt.browOut),lidUp:Tn(n.lidUp,rt.lidUp),lidLow:Tn(n.lidLow,rt.lidLow),mouthCorner:Tn(n.mouthCorner,rt.mouthCorner),eye:n.eye===void 0?rt.eye:typeof n.eye=="string"?[n.eye,n.eye]:n.eye,look:n.look??rt.look,fx:n.fx??{}}),Ei={neutro:Q({}),alegria:Q({browIn:.2,browOut:.2,browCurve:.5,lidUp:.8,lidLow:.6,pupil:1.1,mouthW:1.3,mouthOpen:.3,mouthCorner:.9,mouthShape:"D",teeth:1,cheek:.7,blush:.3}),tristeza:Q({browIn:.7,browOut:-.3,lidUp:.7,lidLow:.1,lidTilt:.6,pupil:1.1,look:[0,.4],mouthW:.8,mouthCorner:-.7,mouthShape:"frown",headPitch:-8}),surpresa:Q({browIn:.9,browOut:.9,browCurve:.8,lidUp:1.3,pupil:.8,mouthW:.6,mouthOpen:.9,mouthShape:"O",headPitch:5}),medo:Q({browIn:.8,browOut:.3,browX:-.3,lidUp:1.35,lidLow:.2,lidTilt:.3,pupil:.5,mouthW:1.4,mouthOpen:.6,mouthCorner:-.4,mouthShape:"rect",teeth:1,fx:{sweat:1}}),raiva:Q({browIn:-1,browOut:.3,browCurve:-.4,browX:-.4,lidUp:.75,lidLow:.4,lidTilt:-.8,pupil:.8,mouthW:.9,mouthCorner:-.4,mouthShape:"rect",teeth:1,mouthOpen:.1,headPitch:-6,fx:{vein:1}}),nojo:Q({browIn:-.5,browOut:-.2,lidUp:.6,lidLow:.6,mouthW:.8,mouthOpen:.1,mouthCorner:[.2,-.5],mouthShape:"wavy",upperLip:.7,noseWrinkle:1,headPitch:-4,fx:{pale:.4}}),desprezo:Q({browIn:[0,-.2],browOut:[0,-.2],lidUp:.7,look:[.6,-.2],mouthCorner:[-.1,.5],mouthShape:"smirk",mouthX:.2,headPitch:8}),feliz:Q({browIn:.2,browOut:.2,browCurve:.5,lidUp:.8,lidLow:.6,mouthShape:"smile",mouthCorner:.9,mouthOpen:.2,teeth:1,cheek:.7,blush:.3}),rindo:Q({browIn:.5,browOut:.3,browCurve:.6,eye:"feliz",lidUp:0,lidLow:1,mouthShape:"D",mouthOpen:1.2,mouthW:1.4,mouthCorner:1,teeth:1,tongue:.5,cheek:1,blush:.4,headPitch:12,fx:{tears:.6}}),timido:Q({browIn:.4,browOut:0,lidUp:.7,look:[.6,.6],mouthShape:"smile",mouthCorner:.5,mouthW:.8,blush:.7,headTilt:8,fx:{blushLines:1}}),sorrisoTriste:Q({browIn:.7,browOut:-.2,lidUp:.7,lidTilt:.4,mouthShape:"smile",mouthCorner:[.4,.2],mouthW:.85,headTilt:6}),sorrisoForcado:Q({lidUp:1,lidLow:0,mouthShape:"rect",mouthW:1.4,mouthCorner:.6,mouthOpen:.25,teeth:1,shake:1,fx:{sweat:1}}),sorrisoNervoso:Q({browIn:.6,browOut:-.1,lidUp:1.1,pupil:.8,look:[.5,0],mouthShape:"wavy",mouthW:1.3,mouthCorner:.4,fx:{sweat:2}}),convencido:Q({browIn:[-.1,.1],browOut:[.2,.4],lidUp:.55,lidLow:.3,look:[.5,0],mouthShape:"smirk",mouthCorner:[.1,.7],headPitch:8}),sarcastico:Q({browIn:[.7,-.2],browOut:[.7,-.2],lidUp:.6,look:[.4,-.8],mouthShape:"smirk",mouthCorner:[.4,-.1],headTilt:-5}),desconfiado:Q({browIn:[-.5,-.3],browOut:[-.1,.1],lidUp:.5,lidLow:.4,look:[.8,0],mouthShape:"line",mouthW:.7,mouthCorner:-.2,mouthX:-.3}),cetico:Q({browIn:[0,.9],browOut:[0,.9],lidUp:[.7,1],mouthShape:"line",mouthX:.4,mouthCorner:[-.2,.1],headTilt:5}),culpado:Q({browIn:.6,browOut:-.3,lidUp:.7,look:[-.7,.6],mouthShape:"wavy",mouthW:.6,mouthCorner:-.2,headPitch:-10,fx:{sweat:1}}),envergonhado:Q({browIn:.6,lidUp:.6,look:[.3,.8],mouthShape:"wavy",mouthW:.6,blush:1,fx:{blushLines:1,sweat:1}}),vergonhaProfunda:Q({browIn:.8,browOut:-.4,eye:"aperto",mouthShape:"frown",mouthCorner:-.6,headPitch:-15,blush:.6,fx:{gloom:1}}),determinado:Q({browIn:-.6,browOut:.2,browX:-.2,lidUp:.85,lidLow:.3,lidTilt:-.4,mouthShape:"line",mouthW:.9,mouthCorner:-.1,fx:{sparkle:1}}),orgulhoso:Q({browIn:.1,browOut:.3,lidUp:.7,mouthShape:"smile",mouthCorner:.6,headPitch:12}),entediado:Q({browIn:0,browOut:-.2,browCurve:0,lidUp:.45,look:[.3,.2],mouthShape:"line",mouthW:.8,mouthX:.3}),sono:Q({browIn:.3,browOut:-.3,lidUp:.3,lidTilt:.5,mouthShape:"line",mouthW:.7,mouthOpen:.05,headTilt:10,fx:{zzz:1}}),confuso:Q({browIn:[.8,-.4],browOut:[.8,-.4],look:[.6,-.7],mouthShape:"wavy",mouthW:.7,mouthX:.3,headTilt:15,fx:{question:1}}),pensando:Q({browIn:[.3,.6],browOut:[.1,.5],look:[.6,-.7],mouthShape:"line",mouthW:.6,mouthX:.4,mouthCorner:[0,.2],fx:{dots:1}}),ideia:Q({browIn:.9,browOut:.9,browCurve:.8,lidUp:1.3,pupil:1.2,mouthShape:"D",mouthOpen:.6,mouthCorner:.6,teeth:1,fx:{bulb:1,sparkle:1}}),planoMaligno:Q({browIn:-1,browOut:.5,browCurve:-.5,lidUp:.55,lidLow:.4,lidTilt:-.6,mouthShape:"D",mouthW:1.6,mouthCorner:1,mouthOpen:.4,teeth:1,headPitch:-8,fx:{shadow:1}}),paquerador:Q({browIn:[0,.5],browOut:[0,.5],eye:["normal","feliz"],lidUp:[.6,0],lidLow:[.2,.6],mouthShape:"smirk",mouthCorner:[.3,.6],blush:.4,headTilt:10,fx:{sparkle:1}}),alivio:Q({browIn:.5,browOut:-.1,lidUp:.3,mouthShape:"smile",mouthCorner:.4,mouthW:.8,headPitch:4}),admiracao:Q({browIn:.7,browOut:.7,browCurve:.8,eye:"estrela",lidUp:1.2,pupil:1.4,look:[0,-.5],mouthShape:"O",mouthOpen:.6,mouthW:.6,headPitch:8,fx:{sparkle:1,stars:.6}}),panico:Q({browIn:1,browOut:.2,browX:-.3,lidUp:1.4,pupil:.35,mouthShape:"triangle",mouthOpen:1.2,mouthW:1.5,mouthCorner:-.3,tongue:.5,shake:2,fx:{sweat:3,gloom:.6,pale:.5}}),chorando:Q({browIn:1,browOut:-.5,eye:"aperto",lidUp:.3,mouthShape:"wavy",mouthOpen:.8,mouthW:1.3,mouthCorner:-.8,tongue:.4,shake:.6,fx:{stream:1}}),quaseChorando:Q({browIn:.8,browOut:-.3,lidUp:.9,lidTilt:.5,pupil:1.3,mouthShape:"wavy",mouthW:.8,mouthCorner:-.5,shake:.4,fx:{tears:.5,sparkle:.5}}),paisagem:Q({browCurve:0,lidUp:.8,mouthShape:"line",mouthW:.7}),deadpan:Q({browCurve:-.1,eye:"linha",lidUp:.6,mouthShape:"line",mouthW:.6}),irritado:Q({browIn:-.6,browOut:.1,browX:-.2,lidUp:.7,lidTilt:-.4,mouthShape:"line",mouthW:.8,mouthCorner:-.3,fx:{vein:.7}}),furioso:Q({browIn:-1,browOut:.4,browCurve:-.5,browX:-.5,lidUp:.7,lidLow:.5,lidTilt:-.9,pupil:.5,mouthShape:"rect",mouthW:1.4,mouthOpen:.3,mouthCorner:-.5,teeth:1,shake:1,fx:{vein:1,steam:1,red:.5}}),preocupado:Q({browIn:.7,browOut:-.1,browX:-.2,lidUp:1,look:[-.3,.2],mouthShape:"wavy",mouthW:.7,mouthCorner:-.3,fx:{sweat:1}}),esperancoso:Q({browIn:.6,browOut:.3,lidUp:1.1,pupil:1.3,look:[0,-.4],mouthShape:"smile",mouthCorner:.3,mouthW:.8,headPitch:5,fx:{sparkle:1}}),surpresaFeliz:Q({browIn:.9,browOut:.9,browCurve:.8,lidUp:1.3,pupil:1.2,mouthShape:"D",mouthOpen:1,mouthCorner:.8,teeth:1,tongue:.4,fx:{stars:.6}}),surpresaAssustada:Q({browIn:.9,browOut:.4,lidUp:1.4,pupil:.4,mouthShape:"O",mouthOpen:.8,mouthCorner:-.4,headPitch:-4,fx:{sweat:1,exclaim:1}}),empolgado:Q({browIn:.6,browOut:.6,browCurve:.7,lidUp:1.2,pupil:1.3,mouthShape:"D",mouthOpen:1,mouthW:1.4,mouthCorner:1,teeth:1,tongue:.5,cheek:.6,fx:{sparkle:1}}),sorrateiro:Q({browIn:-.4,browOut:.3,lidUp:.5,look:[.8,0],mouthShape:"smirk",mouthCorner:[.1,.5]}),tonto:Q({browIn:[.5,-.3],browOut:[.5,-.3],eye:"espiral",mouthShape:"lingua",mouthOpen:.3,mouthX:.2,tongue:1,headTilt:-12,fx:{stars:1}}),apaixonado:Q({browIn:.5,browOut:.2,eye:"coracao",mouthShape:"cat",mouthCorner:.6,blush:1,headTilt:8,fx:{hearts:1}}),menteExplodida:Q({browIn:1,browOut:1,browCurve:1,lidUp:1.4,pupil:.3,mouthShape:"O",mouthOpen:1.4,mouthW:.9,fx:{impact:1,stars:.5}}),choque:Q({browIn:1,browOut:1,browCurve:.9,eye:"branco",lidUp:1.35,mouthShape:"O",mouthOpen:1.3,mouthW:.8,fx:{gloom:1,pale:.6}}),bocejo:Q({browIn:.3,browOut:-.2,eye:"aperto",lidUp:0,mouthShape:"O",mouthOpen:1.5,mouthW:.9,tongue:.6,headPitch:10,fx:{tears:.5}}),piscadela:Q({browIn:[.3,-.3],browOut:[.3,-.3],eye:["normal","feliz"],lidLow:[0,.6],mouthShape:"smile",mouthCorner:[.4,.8],teeth:0,fx:{sparkle:1}}),emburrado:Q({browIn:-.6,browOut:0,lidUp:.8,look:[.8,.2],mouthShape:"bico",mouthW:.7,cheek:.8,headTilt:-6}),esforco:Q({browIn:-.8,browOut:.3,eye:"aperto",mouthShape:"rect",mouthW:1.2,mouthOpen:.25,mouthCorner:-.2,teeth:1,shake:1,fx:{sweat:2,red:.3}}),sorrisao:Q({browIn:.3,browOut:.3,browCurve:.5,lidUp:.9,lidLow:.4,mouthShape:"D",mouthOpen:.6,mouthW:1.3,mouthCorner:.9,teeth:1,tongue:.4,cheek:.6}),assobiando:Q({browIn:.4,browOut:.4,lidUp:.8,look:[.6,-.6],mouthShape:"bico",mouthW:.5,mouthX:.3,fx:{music:1}}),falando:Q({browIn:.15,browOut:.1,mouthShape:"D",mouthOpen:.45,mouthCorner:.2,teeth:1,tongue:.3}),gritando:Q({browIn:-.7,browOut:.4,lidUp:1.1,lidTilt:-.4,mouthShape:"D",mouthOpen:1.4,mouthW:1.4,mouthCorner:-.2,teeth:1,tongue:.6,headPitch:6,shake:1,fx:{exclaim:1}}),curioso:Q({browIn:[.2,.6],browOut:[.1,.5],lidUp:1.1,pupil:1.2,look:[.5,0],mouthShape:"O",mouthOpen:.25,mouthW:.5,headTilt:10}),serio:Q({browIn:-.25,browOut:0,browCurve:0,lidUp:.9,mouthShape:"line",mouthW:.85,mouthCorner:-.15}),melancia:Q({browIn:.4,browOut:.3,eye:"feliz",lidUp:0,mouthShape:"D",mouthOpen:.8,mouthW:1.6,mouthCorner:1,teeth:1,cheek:.9,blush:.5})},Yh=Object.keys(Ei),na={neutral:"neutro",smile:"feliz",grin:"sorrisao",laugh:"rindo",surprise:"surpresa",shock:"choque",angry:"raiva",sad:"tristeza",worried:"preocupado",nervous:"sorrisoNervoso",smug:"convencido",effort:"esforco"},on=(n,e,t)=>[z(n[0],e[0],t),z(n[1],e[1],t)],Pi=(n,e,t)=>{t=$(t,0,1.6);let i={};for(let o of new Set([...Object.keys(n.fx),...Object.keys(e.fx)])){let a=z(n.fx[o]??0,e.fx[o]??0,$(t,0,1));a>.01&&(i[o]=a)}let s=t>=.5,r=n.mouthShape===e.mouthShape?z(n.mouthOpen,e.mouthOpen,t):t<.5?z(n.mouthOpen,0,t*2):z(0,e.mouthOpen,(t-.5)*2);return{browIn:on(n.browIn,e.browIn,t),browOut:on(n.browOut,e.browOut,t),browCurve:z(n.browCurve,e.browCurve,t),browX:z(n.browX,e.browX,t),lidUp:on(n.lidUp,e.lidUp,t),lidLow:on(n.lidLow,e.lidLow,t),lidTilt:z(n.lidTilt,e.lidTilt,t),pupil:z(n.pupil,e.pupil,t),look:on(n.look,e.look,t),eye:[t>=.5?e.eye[0]:n.eye[0],t>=.5?e.eye[1]:n.eye[1]],mouthW:z(n.mouthW,e.mouthW,t),mouthOpen:Math.max(0,r),mouthCorner:on(n.mouthCorner,e.mouthCorner,t),mouthShape:s?e.mouthShape:n.mouthShape,mouthX:z(n.mouthX,e.mouthX,t),teeth:z(n.teeth,e.teeth,t),tongue:z(n.tongue,e.tongue,t),upperLip:z(n.upperLip,e.upperLip,t),cheek:z(n.cheek,e.cheek,t),blush:z(n.blush,e.blush,t),noseWrinkle:z(n.noseWrinkle,e.noseWrinkle,t),headTilt:z(n.headTilt,e.headTilt,t),headPitch:z(n.headPitch,e.headPitch,t),fx:i,shake:z(n.shake,e.shake,t)}},ia=(n,e=1,t=0,i=.07)=>{let s=typeof n=="string"?Ei[n]??rt:n,r=Pi(rt,s,e);r.eye=s.eye,r.mouthShape=e>.25?s.mouthShape:"line";let o=t*.5+i,a=(c,l)=>[l[0]+(c[0]-l[0])*(1-o),l[1]+(c[1]-l[1])*(1+o)];return r.browIn=a(r.browIn,rt.browIn),r.browOut=a(r.browOut,rt.browOut),r.mouthCorner=a(r.mouthCorner,rt.mouthCorner),r},an=(n,e=1)=>{if(typeof n=="string"){let t=n in Ei?n:na[n]??"neutro";return ia(t,e)}return{...rt,...n}};var Ge="#1b1420",Gn="#3a1620",Hn="#e9808a",js=(n,e,t)=>{let i=[];for(let s=0;s<=40;s++){let r=s/40*Math.PI*2;i.push([n+t*.95*Math.pow(Math.sin(r),3),e-t*(.8*Math.cos(r)-.3*Math.cos(2*r)-.12*Math.cos(3*r)-.05*Math.cos(4*r))-t*.1])}return i},Ti=(n,e,t,i=5,s=.45,r=-90)=>{let o=[];for(let a=0;a<i*2;a++){let c=ne(r+a*180/i),l=a%2?t*s:t;o.push([n+Math.cos(c)*l,e+Math.sin(c)*l])}return o},Ai=(n,e,t)=>[[n,e-16*t],...S([n+9*t,e+2*t],[n,e+12*t],[n-9*t,e+2*t],8)],Ie=(n,e,t)=>{e<=.01||(n.g.save(),n.g.globalAlpha*=$(e,0,1),t(),n.g.restore())},Wn=(n,e,t,i,s,r,o=0)=>{let a=n.g,[c,l]=n.P(t,i);a.save(),a.translate(c,l),a.rotate(o),a.font=`900 ${s}px Arial`,a.textAlign="center",a.textBaseline="middle",a.lineWidth=s*.18,a.strokeStyle="#fdf8ee",a.strokeText(e,0,0),a.fillStyle=r,a.fillText(e,0,0),a.restore()},Qs=(n,e,t,i,s,r,o,a,c,l=0,d=0)=>{let f=Math.abs(a),h=t.shake?t.shake*1.6*Math.sin(l*71):0,u=t.shake?t.shake*1.2*Math.cos(l*53):0,p=$(t.headPitch,-20,20),m=s+u-p*.55,b=o+h,g=t.look,_=D(i,s,r,r,0,48);t.fx.red&&Ie(n,t.fx.red*.4,()=>n.clip(_,()=>n.poly(D(i,s+20,r*1.1,r*.9),"#ff3b3b",0))),t.fx.pale&&Ie(n,t.fx.pale*.35,()=>n.clip(_,()=>n.poly(D(i,s-r*.7,r*1.2,r*.8),"#7fb8c9",0))),t.fx.shadow&&Ie(n,t.fx.shadow*.55,()=>n.clip(_,()=>{let w=n.g,[,O]=n.P(i,s-r),[,Y]=n.P(i,s-6),ee=w.createLinearGradient(0,O,0,Y);ee.addColorStop(0,"#1a0f2e"),ee.addColorStop(1,"rgba(26,15,46,0)"),n.path(_,!0),w.fillStyle=ee,w.fill()})),t.fx.gloom&&Ie(n,t.fx.gloom,()=>n.clip(_,()=>{for(let w=0;w<7;w++){let O=i-r*.6+w*r*.2;M(n,[[O,s-r],[O,s-r*.35-w%2*10]],4,"rgba(60,50,120,0.55)")}}));let v=e.blushCol??"#ff6f7d";for(let w of[-1,1]){if(a*w<-.6)continue;let O=b+w*36*(1-.4*f);t.blush>.01&&Ie(n,t.blush*.5,()=>n.poly(D(O,m+22,14,8.5),v,0)),t.fx.blushLines&&Ie(n,t.fx.blushLines,()=>{for(let Y=-1;Y<=1;Y++)M(n,[[O+Y*8-4,m+27],[O+Y*8+3,m+17]],2.6,H(v,[.75,.5,.5]))}),t.cheek>.05&&Ie(n,t.cheek*.8,()=>M(n,S([O-12,m+20],[O-w*2,m+14-t.cheek*3],[O+10,m+19],6),2.6,H(e.skin,[.72,.6,.58])))}t.noseWrinkle>.05&&Ie(n,t.noseWrinkle,()=>{for(let w of[-1,1])M(n,S([b+w*4,m-2],[b+w*9,m+2],[b+w*6,m+7],4),2.4,H(e.skin,[.62,.48,.44]))});for(let w of[-1,1]){let O=w<0?0:1,Y=a*w<-.3;if(Y&&f>.7)continue;let ee=Y?1-.45*f:1,A=b+w*27*(1-.35*f),E=m-4,L=14,U=$(t.lidUp[O]*(1-d),0,1.5),de=$(t.lidLow[O],0,1),we=Math.max(1,U),ie=L*ee*(1+(we-1)*.4),De=L*we,ce=t.eye[O];ce==="normal"&&U<.12&&(ce=de>.4?"feliz":"fechado");let oe=4.5;if(ce==="feliz"){M(n,S([A-ie,E+4],[A,E-9],[A+ie,E+4],6),oe,Ge);continue}if(ce==="fechado"){M(n,S([A-ie,E-1],[A,E+6],[A+ie,E-1],6),oe,Ge);continue}if(ce==="linha"){M(n,[[A-ie,E],[A+ie,E]],oe,Ge);continue}if(ce==="aperto"){M(n,[[A-w*ie,E-8],[A+w*ie*.6,E],[A-w*ie,E+8]],oe,Ge);continue}if(ce==="xis"){M(n,[[A-10*ee,E-10],[A+10*ee,E+10]],oe,Ge),M(n,[[A+10*ee,E-10],[A-10*ee,E+10]],oe,Ge);continue}if(ce==="espiral"){let Se=[];for(let We=0;We<=40;We++){let at=We*.45+l*8*w,be=1.5+We*.33;Se.push([A+Math.cos(at)*be*ee,E+Math.sin(at)*be])}n.poly(D(A,E,ie,L),"#ffffff",0),M(n,Se,2.8,Ge),M(n,D(A,E,ie,L,0,28),3.2,Ge);continue}if(ce==="coracao"){let Se=1+.1*Math.sin(l*12);P(n,js(A,E,15*Se*ee),"#e63950",c,{shadow:!1,rim:2.5});continue}if(ce==="estrela"){n.poly(D(A,E,ie,De),"#ffffff",0),n.poly(Ti(A,E,11*ee,5,.45),"#ffcf3a",0),M(n,D(A,E,ie,De,0,28),3.2,Ge);continue}let Je=D(A,E,ie,De);n.poly(Je,"#ffffff",0);let xe=5.5*$(t.pupil,.3,1.6),Ne=A+$(g[0]*6+a*5,-ie+xe+2,ie-xe-2),Me=E+$(g[1]*6,-De+xe+1,De-xe-1);n.clip(Je,()=>{ce!=="branco"&&(e.iris&&(e.irisGlow?(n.g.save(),n.g.shadowColor=e.iris,n.g.shadowBlur=14,n.dot(Ne,Me,xe*2,e.iris),n.g.restore()):n.dot(Ne,Me,xe*2,e.iris)),n.dot(Ne,Me,xe,Ge),(t.pupil>1.15||t.fx.sparkle)&&(n.dot(Ne-xe*.35,Me-xe*.4,Math.max(1.6,xe*.38),"#ffffff"),n.dot(Ne+xe*.4,Me+xe*.35,Math.max(1,xe*.18),"#ffffff")));let Se=U>=1?0:1-U,We=E-De+2*De*Se,at=-w,be=t.lidTilt*7;if(Se>.01||Math.abs(be)>.5){let me=We-be,_e=We+be,Be=A+at*(ie+2),Ae=A-at*(ie+2);n.poly([[Be,E-De-3],[Ae,E-De-3],[Ae,_e],[Be,me]],e.skin,0),M(n,[[Be,me],[Ae,_e]],3.5,Ge)}if(de>.02){let me=E+De-2*De*de*.55,_e=S([A-ie-3,me+5],[A,me-3-3*de],[A+ie+3,me+5],8);n.poly([..._e,[A+ie+3,E+De+3],[A-ie-3,E+De+3]],e.skin,0),M(n,_e,2.8,Ge)}}),n.g.save(),n.path(Je,!0),n.g.strokeStyle=Ge,n.g.lineWidth=3.2,n.g.stroke(),n.g.restore()}let F=e.sobrancelha??"grossa",R=e.browCol??(F==="grisalha"?"#c9cfd6":H(e.hair,[.8,.8,.8])),V=F==="fina"?5:F==="grisalha"?10:9,I=[];for(let w of[-1,1]){let O=w<0?0:1;if(a*w<-.3&&f>.7)continue;let Y=a*w<-.3?1-.45*f:1,ee=b+w*27*(1-.35*f),A=m-30-Math.max(0,Math.max(t.lidUp[O],1)-1)*8,E=[ee-w*(4+t.browX*9)*Y,A-t.browIn[O]*10],L=[ee+w*16*Y,A-t.browOut[O]*8],U=[(E[0]+L[0])/2,(E[1]+L[1])/2-t.browCurve*5];Vn(n,S(E,U,L,6),V,R,.7),I.push(E)}F==="unida"&&I.length===2&&M(n,S(I[0],[(I[0][0]+I[1][0])/2,(I[0][1]+I[1][1])/2+3],I[1],4),V*.6,R),sa(n,e,t,b+a*6+t.mouthX*10,m+40+p*.15,22*(1-.35*f)),ra(n,t,i+h,s+u,r,b,m,a,c,l)},sa=(n,e,t,i,s,r)=>{let o=r*$(t.mouthW,.3,1.8),a=$(t.mouthOpen,0,1.6),c=t.mouthCorner[0]+t.upperLip*.4,l=t.mouthCorner[1],d=[i-o,s-c*8],f=[i+o,s-l*8],h=(c+l)/2,u=m=>M(n,m,4.5,Ge),p=(m,b)=>{let g=[...m,...b];n.poly(g,Gn,0),n.clip(g,()=>{t.teeth>.3&&n.poly([[i-o*1.3,s-30],[i+o*1.3,s-30],[i+o*1.3,Math.min(...m.map(v=>v[1]))+7],[i-o*1.3,Math.min(...m.map(v=>v[1]))+7]],"#ffffff",0);let _=Math.max(...b.map(v=>v[1]));t.tongue>.05&&n.poly(D(i+2,_-2,o*.55,6+8*t.tongue),Hn,0)}),n.g.save(),n.path(g,!0),n.g.strokeStyle=Ge,n.g.lineWidth=3.2,n.g.lineJoin="round",n.g.stroke(),n.g.restore()};switch(t.mouthShape){case"line":a>.12?p(S(d,[i,s-1-h*3],f,8),S(f,[i,s+6+16*a],d,8)):u(S(d,[i,s+h*2],f,6));break;case"smile":a>.15?p(S(d,[i,s+1],f,8),S(f,[i,s+8+6*Math.max(0,h)+18*a],d,10)):u(S(d,[i,s+5+5*Math.max(0,h)],f,8));break;case"D":p(S(d,[i,s-2],f,8),S(f,[i,s+8+20*a+4*Math.max(0,h)],d,10));break;case"frown":a>.15?p(S(d,[i,s-6-4*a],f,8),S(f,[i,s+4+8*a],d,8)):u(S([d[0]*.95+i*.05,d[1]+4],[i,s-4-3*Math.abs(h)],[f[0]*.95+i*.05,f[1]+4],8));break;case"O":{let m=D(i,s+3+4*a,Math.max(5,o*.42),5+13*a,0,36);n.poly(m,Gn,0),t.tongue>.05&&n.clip(m,()=>n.poly(D(i+1,s+3+17*a,o*.4,4+6*t.tongue),Hn,0)),M(n,m,3,Ge);break}case"rect":{let m=6+18*a,b=s-m/2-h*3,g=[[d[0],b-(c-h)*4],[f[0],b-(l-h)*4],[f[0]-3,b+m],[d[0]+3,b+m]];if(a>.45)n.poly(g,Gn,0),n.clip(g,()=>{n.poly([[i-o*1.2,b-20],[i+o*1.2,b-20],[i+o*1.2,b+7],[i-o*1.2,b+7]],"#ffffff",0),n.poly([[i-o*1.2,b+m-6],[i+o*1.2,b+m-6],[i+o*1.2,b+m+9],[i-o*1.2,b+m+9]],"#ffffff",0)});else{n.poly(g,"#ffffff",0),M(n,[[d[0]+2,b+m/2],[f[0]-2,b+m/2]],2.2,"#8a8a96");for(let _=1;_<4;_++){let v=z(d[0],f[0],_/4);M(n,[[v,b+1],[v,b+m-1]],1.6,"#a9a9b4")}}n.g.save(),n.path(g,!0),n.g.strokeStyle=Ge,n.g.lineWidth=3.4,n.g.lineJoin="round",n.g.stroke(),n.g.restore();break}case"wavy":{if(a>.25){let b=[],g=[];for(let _=0;_<=8;_++)b.push([z(d[0],f[0],_/8),z(d[1],f[1],_/8)-4+(_%2?-3:3)]);for(let _=8;_>=0;_--)g.push([z(d[0],f[0],_/8)*.92+i*.08,s+6+18*a+(_%2?-3:3)-Math.sin(_/8*Math.PI)*3]);p(b,g)}else{let m=[];for(let b=0;b<=8;b++)m.push([z(d[0],f[0],b/8),z(d[1],f[1],b/8)+(b%2?-3:3)]);M(n,m,4,Ge)}t.upperLip>.2&&M(n,[[i-o*.5,s-4],[i-o*.3,s-4-8*t.upperLip]],3,Ge);break}case"smirk":{let m=l>=c?1:-1,b=m>0?f:d;u(S(d,[i+m*o*.25,s+3],f,8)),M(n,[b,[b[0]+m*5,b[1]-5]],3.4,Ge);break}case"triangle":{let m=14+14*a;p([[i,s-8],[i+o*.9,s+m]],[[i-o*.9,s+m]]);break}case"cat":{let m=o*.5;u([...S([i-o,s-4-h*2],[i-m,s+6],[i,s-1],6),...S([i,s-1],[i+m,s+6],[i+o,s-4-h*2],6).slice(1)]);break}case"bico":{let m=e.lip??H(e.skin,[.82,.62,.6]);n.poly(D(i,s+2,9*$(t.mouthW,.5,1.5),8,0,24),m,0),M(n,D(i,s+2,9*$(t.mouthW,.5,1.5),8,0,24),3,Ge),n.dot(i,s+2,2.6,Gn);break}case"lingua":{u(S(d,[i,s+3],f,6));let m=i+o*.45;P(n,[[m-9,s+1],[m+9,s+1],...S([m+9,s+10],[m+2,s+22+6*t.tongue],[m-9,s+10],6)],Hn,-2.2,{shadow:!1,rim:2.2}),M(n,[[m,s+4],[m,s+13]],1.8,H(Hn,[.7,.55,.6]));break}case"dentes":{let m=[[i-o*.75,s-5],[i+o*.75,s-5],[i+o*.7,s+4],[i-o*.7,s+4]];n.poly(m,"#ffffff",0),M(n,m.concat([m[0]]),3,Ge),M(n,S([i-o*.85,s+6],[i,s+10],[i+o*.85,s+6],6),3.6,Ge);break}}},ra=(n,e,t,i,s,r,o,a,c,l)=>{let d=e.fx,f=a>0?-1:1;if(d.sweat){let h=Math.round($(d.sweat,1,3)),u=[[t+f*(s-8),i-28],[t-f*(s-6),i-18],[t+f*(s-2),i+6]];for(let p=0;p<h;p++)Ie(n,Math.min(1,d.sweat),()=>P(n,Ai(u[p][0],u[p][1]+(l*30+p*13)%20*.3*(h>1?1:0),1-p*.12),"#bfe6ff",c,{shadow:!1,rim:2.5}))}d.gota&&Ie(n,d.gota,()=>P(n,Ai(t+f*(s+4),i-s*.55,1.9),"#bfe6ff",c,{shadow:!1,rim:3})),d.tears&&Ie(n,d.tears,()=>{for(let h of[-1,1])a*h<-.5||P(n,Ai(r+h*40,o+16,.55),"#bfe6ff",c,{shadow:!1,rim:2})}),d.stream&&Ie(n,d.stream*.85,()=>{for(let h of[-1,1]){if(a*h<-.5)continue;let u=r+h*27,p=7+2*Math.sin(l*20+h);n.poly([[u-p,o+6],[u+p,o+6],[u+p+4*h,i+s+30],[u-p+4*h,i+s+30]],"#8fd3ff",0),M(n,[[u-p*.3,o+10],[u-p*.3+2*h,i+s+26]],2.5,"#e6f7ff")}}),d.vein&&Ie(n,d.vein,()=>{let h=t-f*s*.5,u=i-s*.62,p=1+.15*Math.sin(l*14);for(let m=0;m<4;m++){let b=ne(45+m*90),g=h+Math.cos(b)*15*p,_=u+Math.sin(b)*15*p,v=10*p,F=[];for(let R=0;R<=10;R++){let V=b+Math.PI+ne(-48+R*9.6);F.push([g+Math.cos(V)*v,_+Math.sin(V)*v])}M(n,F,4.5,"#d62839")}}),d.stars&&Ie(n,d.stars,()=>{for(let h=0;h<4;h++){let u=l*3+h*Math.PI/2;P(n,Ti(t+Math.cos(u)*s*.95,i-s*1.08+Math.sin(u)*16,11,5),"#ffd23f",c,{shadow:!1,rim:2})}}),d.hearts&&Ie(n,d.hearts,()=>{for(let h=0;h<3;h++){let u=(l*.6+h/3)%1;Ie(n,1-u,()=>P(n,js(t+(h-1)*40+Math.sin(u*9)*8,i-s-10-u*60,12+4*h%8),"#ef476f",c,{shadow:!1,rim:2}))}}),d.zzz&&Ie(n,d.zzz,()=>{for(let h=0;h<3;h++){let u=(l*.5+h/3)%1;Ie(n,Math.sin(u*Math.PI),()=>Wn(n,"Z",t-f*(s*.7+u*50),i-s-u*70,22+h*6,"#3a6ea5",-.2))}}),d.bulb&&Ie(n,d.bulb,()=>{let h=t,u=i-s-62,p=n.g;p.save(),p.shadowColor="#fff27a",p.shadowBlur=30,P(n,D(h,u,24,26),"#ffe55c",c,{shadow:!1,rim:3}),p.restore(),P(n,[[h-11,u+20],[h+11,u+20],[h+9,u+36],[h-9,u+36]],"#9aa3b2",c,{shadow:!1,rim:2});for(let m=0;m<7;m++){let b=ne(-180+m*30);M(n,[[h+Math.cos(b)*34,u+Math.sin(b)*34],[h+Math.cos(b)*48,u+Math.sin(b)*48]],4,"#ffd23f")}}),d.question&&Ie(n,d.question,()=>Wn(n,"?",t-f*(s+22),i-s*.9+Math.sin(l*4)*4,64,"#3a6ea5",-f*.25)),d.exclaim&&Ie(n,d.exclaim,()=>Wn(n,"!",t-f*(s+18),i-s*.95,70,"#e9724c",-f*.15)),d.dots&&Ie(n,d.dots,()=>{for(let h=0;h<3;h++)n.dot(t-f*(s+14+h*20),i-s*.7-h*10,5+(Math.floor(l*3)%3===h?2:0),"#3b3f52")}),d.sparkle&&Ie(n,d.sparkle,()=>{for(let h=0;h<3;h++){let u=(l*.8+h*.37)%1,p=Math.sin(u*Math.PI);p>.05&&n.poly(Ti(t+(h-1)*s*.9,i-s*(.95+.2*(h%2)),10*p,4,.3,0),"#fff6b8",0)}}),d.steam&&Ie(n,d.steam,()=>{for(let h of[-1,1])for(let u=0;u<3;u++){let p=(l*.9+u/3)%1;Ie(n,1-p,()=>n.poly(D(t+h*(s*.75+p*30),i-s*.85-p*60,12+p*14,10+p*10),"#f4f1ea",0))}}),d.music&&Ie(n,d.music,()=>{for(let h=0;h<2;h++){let u=(l*.7+h/2)%1;Ie(n,Math.sin(u*Math.PI),()=>Wn(n,"\u266A",r+30+u*40,o+20-u*60-h*10,34,"#3a6ea5",.2))}}),d.impact&&Ie(n,d.impact,()=>{for(let h=0;h<16;h++){let u=h/16*Math.PI*2+.2,p=s*1.25+h%3*8;M(n,[[t+Math.cos(u)*p,i+Math.sin(u)*p],[t+Math.cos(u)*(p+26+h%2*14),i+Math.sin(u)*(p+26+h%2*14)]],4,"#2a2a2a")}})};var Pn="#d4a62a",oa=["blackPower","crespoCurto","afroPuff","cacheado","boxBraids","nago","dreads","rabo","coqueAlto","lisoLongo","chanel","franja","degrade","moicano","raspado","calvicie","animeEspetado","animeChama","animeFranja","animeGoku"],aa=n=>oa.includes(n),qn=n=>parseInt(n.slice(1,3),16)+parseInt(n.slice(3,5),16)+parseInt(n.slice(5,7),16)<150?ze(n,"#8a7a70",.35):H(n,[.8,.8,.82]),En=(n,e,t,i,s,r,o=0,a=360,c=0)=>{let l=[],d=s*8;for(let f=0;f<=d;f++){let h=ne(o+(a-o)*f/d),u=Math.abs(Math.sin(f/8*Math.PI+c));l.push([n+Math.cos(h)*(t+r*u),e+Math.sin(h)*(i+r*u)])}return l},er=(n,e,t,i,s,r=2.6)=>{let o=[];for(let a=0;a<=14;a++){let c=a*.55,l=i*(.25+a/18);o.push([e+Math.cos(c)*l,t+Math.sin(c)*l])}M(n,o,r,s)},Nt=(n,e,t,i,s,r,o)=>{let a=[];for(let c=0;c<=40;c++){let l=ne(160+220*c/40);a.push([n+r+Math.cos(l)*(t+i),e+Math.sin(l)*(t+i)])}return a.push([n+t*.82+r*.5+o*8,e-s+6],[n+o*14,e-s-4],[n-t*.82+r*.5+o*8,e-s+6]),a},Yn=(n,e,t,i,s,r,o,a=0)=>{let c=e.hairStyle,l=-r*8,d=e.hair,f=H(d,[.82,.82,.9]);if(c==="lisoLongo"||c==="franja"){let h=c==="franja"?i+s*1.5:i+s*2.35,u=s*1.08,p=[...D(t+l,i-6,u,s+8,0,30,180,360),[t+l+u+4+a*10,h-20],...S([t+l+u-6+a*14,h],[t+l+a*14,h+10],[t+l-u+6+a*14,h],8),[t+l-u-4+a*10,h-20]];P(n,p,f,o,{flat:.5});for(let m=-2;m<=2;m++)M(n,[[t+l+m*u*.32,i+s*.6],[t+l+m*u*.36+a*12,h-6]],2.4,H(f,[.82,.82,.88]))}else if(c==="boxBraids"||c==="dreads"){let h=c==="dreads"?12:11,u=i+s*(c==="dreads"?1.9:2.4),p=bt(c.length*31);for(let m=0;m<h;m++){let b=m/(h-1),g=ne(180-b*180),_=t+l+Math.cos(g)*s*.92,v=i+Math.sin(g)*s*.3+10,F=_*1.04-t*.04+(b-.5)*30+a*16,R=u-Math.abs(b-.5)*40+p()*20,V=c==="dreads"?13+p()*5:11;P(n,[[_-V,v],[_+V,v],[F+V*.8,R],...S([F+V*.8,R],[F,R+V],[F-V*.8,R],5),[F-V*.8,R]],f,o,{rim:2.5});let I=qn(f);for(let w=1;w<8;w++){let O=v+(R-v)*w/8,Y=_+(F-_)*w/8;M(n,c==="dreads"?[[Y-V*.7,O],[Y+V*.7,O+3]]:[[Y-V*.7,O-4],[Y,O+3],[Y+V*.7,O-4]],2,I)}c==="boxBraids"&&e.hair2&&m%2===0&&n.poly(D(F,R+V*.2,7,6),e.hair2,0)}}else if(c==="rabo"){let h=r>=0?-1:1,u=t+h*s*.55*(.4+Math.abs(r))+l,p=i-s*.55,m=ne(28+a*22)*h,b=[u+Math.sin(m)*s*1.9+h*20,p+Math.cos(m)*s*1.9];P(n,[[u-18,p],[u+18,p],...S([u+26,p+s*.7],[b[0]+10,b[1]-30],b,8),...S(b,[b[0]-16,b[1]-40],[u-22,p+s*.6],8)],f,o),P(n,D(u,p+6,15,9),e.hair2??"#e9724c",o,{shadow:!1,rim:2})}else if(c==="nago")for(let h of[-1,1]){let u=t+l+h*22,p=i+s*.6;P(n,[[u-9,p],[u+9,p],[u+h*8+6,i+s*1.9],[u+h*8-6,i+s*1.9]],f,o,{rim:2});for(let m=1;m<7;m++){let b=p+(i+s*1.9-p)*m/7,g=u+h*8*m/7;M(n,[[g-6,b-3],[g,b+2],[g+6,b-3]],2,qn(f))}}else if(c==="animeEspetado"||c==="animeChama"||c==="animeGoku"){let h=r>=0?1:-1,u=-h,p=c==="animeGoku"?[[t+l-s*.72,i+12],[t+l+u*s*1.38+a*8,i+s*.42],[t+l+u*s*.78+a*6,i+s*.62],[t+l+a*8,i+s*.84],[t+l+h*s*.72,i+s*.52],[t+l+s*.72,i+12]]:[[t+l-s*.72,i+20],[t+l-s*.88+a*6,i+s*.82],[t+l-s*.42+a*8,i+s*.62],[t+l+a*10,i+s*.92],[t+l+s*.42+a*8,i+s*.62],[t+l+s*.88+a*6,i+s*.82],[t+l+s*.72,i+20]];P(n,p,f,o,{rim:2.5})}else if(c==="animeFranja"){let h=i+s*1.15;P(n,[...D(t+l,i-8,s+8,s+8,0,24,175,365),[t+l+s+6+a*6,h],[t+l+s*.38+a*8,h-14],[t+l+a*8,h+8],[t+l-s*.38+a*8,h-14],[t+l-s-6+a*6,h]],f,o,{rim:3})}},tr=(n,e,t,i,s,r,o)=>{let a=e.hairStyle,c=-r*10,l=e.hair,d=qn(l);if(a==="blackPower"){let f=t+c,h=i-s*.32,u=s*1.5;P(n,En(f,h,u,u*.92,18,9),l,o,{flat:.55,rim:4});let p=bt(11);for(let m=0;m<16;m++){let b=p()*Math.PI*2,g=u*(.35+p()*.55),_=f+Math.cos(b)*g,v=h+Math.sin(b)*g*.9;v>i+s*.2&&Math.abs(_-t)<s*.9||er(n,_,v,8+p()*5,d)}}else if(a==="afroPuff")for(let f of[-1,1]){let h=t+c+f*s*.78,u=i-s*.72;P(n,En(h,u,s*.52,s*.5,10,6,0,360,f),l,o,{flat:.55,rim:3.5});for(let p=0;p<4;p++)er(n,h+Math.cos(p*1.7+f)*s*.25,u+Math.sin(p*1.7+f)*s*.25,7,d)}else if(a==="cacheado"){let f=t+c,h=i+s*.05;P(n,En(f,h,s*1.32,s*1.18,12,10),l,o,{flat:.55,rim:4});for(let u=0;u<10;u++){let p=ne(30+u*13),m=u%2?-1:1,b=f+m*Math.cos(p)*s*1.1,g=h+Math.sin(p)*s*.95-10;M(n,S([b,g-10],[b+7*m,g],[b,g+10],6),2.6,d)}}else if(a==="coqueAlto"){let f=t+c*.5,h=i-s-22;P(n,D(f,h,36,30),l,o,{rim:3.5}),M(n,S([f-24,h-6],[f,h-18],[f+24,h-6],6),2.6,d),P(n,[[f-22,h+22],[f+22,h+22],[f+20,h+30],[f-20,h+30]],e.hair2??"#e9724c",o,{shadow:!1,rim:2})}else if(a==="dreads"||a==="boxBraids")P(n,D(t+c,i-8,s*1.08,s*1.02),H(l,[.9,.9,.95]),o,{flat:.5});else if(a==="chanel"||a==="lisoLongo"||a==="franja"){let f=a==="chanel"?i+s*.85:i+s*.95,h=[...D(t+c,i-4,s*1.12,s+10,0,32,180,360),[t+c+s*1.12,f],[t+c-s*1.12,f]];P(n,h,H(l,[.88,.88,.94]),o,{flat:.5})}},nr=(n,e,t,i,s,r,o)=>{let a=e.hairStyle;if(!aa(a))return!1;let c=-r*8,l=e.hair,d=qn(l),f=(h,u=l)=>P(n,h,u,o,{flat:.5,rim:4});switch(a){case"blackPower":case"afroPuff":case"coqueAlto":case"rabo":{let h=Nt(t,i,s,a==="blackPower"?6:3,a==="blackPower"?26:30,c,r);if(f(h),a==="blackPower")for(let u=0;u<9;u++)n.poly(D(t+c*.5+r*8-s*.8+u*s*.2,i-22-u%2*5,11,9),l,0);if(a==="rabo"||a==="coqueAlto")for(let u of[-.4,0,.4])M(n,S([t+c+u*s*1.5,i-26],[t+c+u*s*.9,i-s*.85],[t+c+u*s*.2-r*20,i-s-4],6),2.2,d);a==="afroPuff"&&M(n,[[t+c,i-s-6],[t+c+r*14,i-34]],2.4,d);break}case"crespoCurto":{f(En(t+c,i-8,s+10,s+6,16,4,175,365).concat([[t+s*.86+c*.5+r*8,i-24],[t-s*.86+c*.5+r*8,i-24]]));let h=bt(5);for(let u=0;u<26;u++){let p=ne(195+h()*150),m=s*(.5+h()*.45);n.dot(t+c+Math.cos(p)*m,i-8+Math.sin(p)*m,2.2,d)}break}case"cacheado":{let h=En(t+c,i-6,s+12,s+8,12,6,170,370);for(let u=0;u<=8;u++)h.push([t+s*.95-s*1.9*u/8+r*10,i-26-(u%2?14:0)]);f(h);for(let u=0;u<6;u++){let p=ne(200+u*28);M(n,S([t+c+Math.cos(p)*s*.75-6,i-6+Math.sin(p)*s*.75],[t+c+Math.cos(p)*s*.75+4,i+Math.sin(p)*s*.75],[t+c+Math.cos(p)*s*.75-4,i+8+Math.sin(p)*s*.75],5),2.6,d)}break}case"boxBraids":case"dreads":{f(Nt(t,i,s,4,30,c,r));for(let h=0;h<7;h++){let u=h/6-.5;M(n,S([t+c+u*s*1.6,i-28],[t+c+u*s*1.1,i-s*.8],[t+c+u*s*.3,i-s-2],6),2.2,d)}if(a==="dreads")for(let h of[-1,1]){let u=t+c+h*s*.7;P(n,[[u-10,i-40],[u+10,i-40],[u+8+h*6,i+18],[u-8+h*6,i+18]],l,o,{rim:2.5})}break}case"nago":{f(Nt(t,i,s,2,32,c,r),H(l,[.95,.95,1]));let h=6;for(let u=0;u<=h;u++){let p=u/h-.5,m=t+c*.5+r*8+p*s*1.5,b=S([m,i-30],[t+c+p*s*1.25,i-s*.75],[t+c+p*s*.9-r*26,i-s-2],8);if(u<h){let g=(u+.5)/h-.5;M(n,S([t+c*.5+r*8+g*s*1.5,i-30],[t+c+g*s*1.25,i-s*.75],[t+c+g*s*.9-r*26,i-s-2],8),2.4,ze(e.skin,l,.45))}for(let g=0;g<b.length-1;g+=2){let[_,v]=b[g];M(n,[[_-4,v-3],[_,v+2],[_+4,v-3]],1.8,d)}}break}case"lisoLongo":case"franja":case"chanel":{let h=Nt(t,i,s,8,a==="lisoLongo"?34:18,c,r);if(f(h),a==="lisoLongo")M(n,[[t+c+r*14,i-s-6],[t+c*.5+r*18,i-30]],2.6,d);else{let u=i-18;f([[t-s*.92+c*.5,i-s*.6],[t+s*.92+c*.5,i-s*.6],[t+s*.9+c*.5,u],[t-s*.9+c*.5,u]]);for(let p=1;p<6;p++)M(n,[[t-s*.9+c*.5+p*s*1.8/6,u-30],[t-s*.9+c*.5+p*s*1.8/6,u-2]],2,d)}for(let u of[-1,1]){if(r*u<-.55)continue;let p=t+c+u*s*.98,m=a==="chanel"?i+s*.82:i+s*1.05;P(n,[[p-u*30,i-s*.55],[p+u*10,i-s*.3],[p+u*6,m],[p-u*16,m-6],[p-u*24,i+6]],l,o,{rim:3})}break}case"degrade":{for(let[p,m]of[[1,.25],[.97,.6]])n.g.save(),n.g.globalAlpha=m,P(n,Nt(t,i,s*p,2,6-(1-p)*200,c,r),l,o,{shadow:!1,rim:0}),n.g.restore();let h=[];for(let p=0;p<=30;p++){let m=ne(195+150*p/30);h.push([t+c+Math.cos(m)*(s+12),i-10+Math.sin(m)*(s+10)])}h.push([t+s*.78+c*.5+r*8,i-30],[t-s*.78+c*.5+r*8,i-30]),f(h);let u=bt(9);for(let p=0;p<16;p++)n.dot(t+c+(u()-.5)*s*1.5,i-s*.55-u()*s*.4,2,d);M(n,[[t+c-s*.45,i-s*.62],[t+c-s*.2,i-s*.84]],2.4,ze(e.skin,l,.3));break}case"moicano":{n.g.save(),n.g.globalAlpha=.3,P(n,Nt(t,i,s,2,22,c,r),l,o,{shadow:!1,rim:0}),n.g.restore();let h=[[t+c-20,i-s*.6]];for(let u=0;u<=6;u++){let p=ne(200+u*23),m=u%2===0?34:8;h.push([t+c+Math.cos(p)*(s+m)*.5,i-10+Math.sin(p)*(s+m)])}h.push([t+c+20,i-s*.6]),f(h);break}case"raspado":{n.g.save(),n.g.globalAlpha=.55,P(n,Nt(t,i,s,2,24,c,r),l,o,{shadow:!1,rim:0}),n.g.restore();let h=bt(13);for(let u=0;u<30;u++){let p=ne(190+h()*160),m=s*(.3+h()*.62);n.dot(t+c+Math.cos(p)*m,i-6+Math.sin(p)*m,1.5,d)}break}case"calvicie":{for(let h of[-1,1]){let u=[];for(let p=0;p<=14;p++){let m=ne(h<0?140+p*5:40-p*5);u.push([t+c+Math.cos(m)*(s+8),i+Math.sin(m)*(s+8)])}u.push([t+c+h*s*.8,i-24],[t+c+h*s*.72,i+10]),P(n,u,l,o,{rim:3})}break}case"animeEspetado":case"animeChama":{let h=a==="animeChama"?1.24:1,u=r>=0?1:-1,p=[[t+c-s*.96,i+18],...S([t+c-s*1.05,i-6],[t+c-s*1.28,i-s*.38*h],[t+c-s*1.22,i-s*.52*h],6),...S([t+c-s*1.05,i-s*.52*h],[t+c-s*.88,i-s*.62],[t+c-s*.78,i-s*.68],5),...S([t+c-s*.84,i-s*.92*h],[t+c-s*.82,i-s*1.18*h],[t+c-s*.74,i-s*1.28*h],6),...S([t+c-s*.52,i-s*1.06*h],[t+c-s*.38,i-s*.96],[t+c-s*.28,i-s*.96],5),...S([t+c-s*.22,i-s*1.22*h],[t+c-s*.06,i-s*1.44*h],[t+c+u*10,i-s*1.5*h],6),...S([t+c+s*.2,i-s*1.2*h],[t+c+s*.28,i-s*1.02],[t+c+s*.34,i-s*.94],5),...S([t+c+s*.54,i-s*1.12*h],[t+c+s*.72,i-s*1.24*h],[t+c+s*.82,i-s*1.22*h],6),...S([t+c+s*.82,i-s*.88*h],[t+c+s*.8,i-s*.68],[t+c+s*.82,i-s*.62],5),...S([t+c+s*1.04,i-s*.52*h],[t+c+s*1.24,i-s*.44*h],[t+c+s*1.2,i-s*.32*h],6),...S([t+c+s*1.06,i-4],[t+c+s*1.02,i+10],[t+c+s*.96,i+18],5),[t+c+s*.78+r*8,i-22],...S([t+c+s*.64+r*10,i-14],[t+c+s*.5+r*12,i-2],[t+c+s*.42+r*12,i-28],5),...S([t+c+s*.26+r*14,i-12],[t+c+s*.14+r*16,i+4],[t+c+s*.04+r*14,i-30],5),...S([t+c-s*.18+r*12,i-14],[t+c-s*.34+r*10,i-2],[t+c-s*.48+r*8,i-28],5),[t+c-s*.76+r*6,i-20]];f(p);for(let m of[-.52,-.06,.42])M(n,S([t+c+m*s*1.05,i-s*1.05*h],[t+c+m*s*.72,i-s*.55],[t+c+m*s*.52+r*10,i-14],6),2.4,d);break}case"animeGoku":{let h=r>=0?1:-1,u=-h,p=_=>t+c+_*s,m=_=>i+_*s,b=[[p(u*.92),m(.24)],...S([p(u*1.18),m(.1)],[p(u*1.62),m(-.04)],[p(u*1.76),m(-.18)],6),...S([p(u*1.48),m(-.26)],[p(u*1.24),m(-.32)],[p(u*1.06),m(-.36)],5),...S([p(u*1.46),m(-.46)],[p(u*1.88),m(-.62)],[p(u*2.12),m(-.78)],7),...S([p(u*1.68),m(-.84)],[p(u*1.32),m(-.82)],[p(u*1.02),m(-.78)],6),...S([p(u*1.32),m(-1.08)],[p(u*1.56),m(-1.38)],[p(u*1.68),m(-1.58)],7),...S([p(u*1.18),m(-1.4)],[p(u*.84),m(-1.22)],[p(u*.56),m(-1.08)],6),...S([p(u*.44),m(-1.42)],[p(u*.28),m(-1.74)],[p(u*.14),m(-1.92)],7),...S([p(h*.08),m(-1.58)],[p(h*.2),m(-1.32)],[p(h*.28),m(-1.12)],6),...S([p(h*.54),m(-1.38)],[p(h*.78),m(-1.58)],[p(h*.94),m(-1.66)],6),...S([p(h*.96),m(-1.28)],[p(h*.9),m(-1.02)],[p(h*.86),m(-.84)],5),...S([p(h*1.2),m(-.96)],[p(h*1.48),m(-.94)],[p(h*1.62),m(-.88)],6),...S([p(h*1.3),m(-.66)],[p(h*1.08),m(-.52)],[p(h*.96),m(-.42)],5),...S([p(h*1.22),m(-.4)],[p(h*1.36),m(-.3)],[p(h*1.38),m(-.18)],5),...S([p(h*1.12),m(-.08)],[p(h*1),m(.08)],[p(h*.9),m(.24)],5),[p(h*.78)+r*6,m(-.24)],...S([p(h*.62)+r*8,m(-.16)],[p(h*.54)+r*10,m(.02)],[p(h*.44)+r*10,m(-.38)],5),...S([p(h*.22)+r*12,m(-.32)],[p(h*.14)+r*14,m(-.06)],[p(h*.04)+r*12,m(-.46)],5),...S([p(u*.28)+r*8,m(-.42)],[p(u*.46)+r*6,m(-.1)],[p(u*.64)+r*4,m(-.38)],5),[p(u*.78)+r*4,m(-.22)]];f(b);let g=H(l,[.76,.8,.92]);M(n,S([p(u*1.92),m(-.74)],[p(u*1.25),m(-.56)],[p(u*.62),m(-.42)],6),2.8,g),M(n,S([p(u*1.5),m(-1.42)],[p(u*.92),m(-.98)],[p(u*.4),m(-.56)],6),2.8,g),M(n,S([p(u*.14),m(-1.74)],[p(u*.04),m(-1.12)],[p(h*.06),m(-.52)],6),2.8,g),M(n,S([p(h*.84),m(-1.48)],[p(h*.62),m(-.98)],[p(h*.44),m(-.5)],6),2.6,g),M(n,S([p(h*1.44),m(-.84)],[p(h*1.05),m(-.62)],[p(h*.68),m(-.4)],6),2.6,g);break}case"animeFranja":{let h=r>=0?1:-1,u=Nt(t,i,s,8,22,c,r);f(u);for(let m of[-1,1]){if(r*m<-.55)continue;let b=t+c+m*s*.96;P(n,[[b-m*24,i-s*.52],[b+m*8,i-s*.25],[b+m*4,i+s*.85],[b-m*14,i+s*.62]],l,o,{rim:3})}let p=[[t+c-s*.88,i-s*.58],[t+c+s*.88,i-s*.58],...S([t+c+h*s*.74,i-10],[t+c+h*s*.64,i+18],[t+c+h*s*.46,i-14],5),...S([t+c+h*s*.28,i+2],[t+c+h*s*.16,i+28],[t+c-h*s*.08,i-18],5),...S([t+c-h*s*.34,i-4],[t+c-h*s*.52,i+16],[t+c-h*s*.74,i-20],5)];f(p),M(n,S([t+c,i-s*.82],[t+c+h*s*.16,i-16],[t+c+h*s*.16,i+20],6),2.2,d);break}}if(e.mechas&&a!=="raspado"&&a!=="calvicie"){n.g.save(),n.g.globalAlpha=.85;for(let h of[-.45,.1,.5])M(n,S([t+c+h*s*1.4,i-30],[t+c+h*s,i-s*.75],[t+c+h*s*.4,i-s-2],6),6,e.mechas);n.g.restore()}return!0},ir=(n,e,t,i)=>{n.g.save(),n.g.globalAlpha=.45,M(n,S([e-i*.45,t-i*.7],[e-i*.1,t-i*.9],[e+i*.25,t-i*.86],6),7,"#ffffff"),n.g.restore()},sr=(n,e,t,i,s,r,o,a,c)=>{if(!e||e==="bigode"||e==="bigodao")return;let l=D(i,s,r,r,0,48),d=Math.abs(a),f=()=>{let h=[];for(let u=0;u<=30;u++){let p=ne(8+164*u/30);h.push([i+Math.cos(p)*(r+4)+a*10*Math.sin(p),s+Math.sin(p)*(r+4)+(e==="cheia"?10*Math.sin(p):0)])}return h.push([o-50*(1-.4*d),s+8],...S([o-30,s+30],[o,s+26],[o+30,s+30],6),[o+50*(1-.4*d),s+8]),h};if(e==="porFazer"){n.g.save(),n.g.globalAlpha=.28,n.clip(l,()=>n.poly(f(),t,0)),n.g.restore();return}if(e==="rala"){let h=bt(21);n.clip(l,()=>{for(let u=0;u<90;u++){let p=ne(15+h()*150),m=r*(.55+h()*.42),b=i+Math.cos(p)*m,g=s+Math.sin(p)*m;g<s+12||Math.abs(b-o)<26&&g<s+52||n.dot(b,g,1.8,t)}});return}if(e==="cheia"){P(n,f(),t,c,{flat:.5,rim:3.5});return}e==="cavanhaque"&&P(n,[[o-18,s+50],[o+18,s+50],...S([o+20,s+62],[o,s+r+8],[o-20,s+62],8)],t,c,{rim:2.5})},rr=(n,e,t,i,s,r,o)=>{if(!e||e==="rala"||e==="porFazer")return;let a=1-.35*Math.abs(r),c=i+r*6;if(e==="bigodao")for(let l of[-1,1])P(n,[[c,s+26],...S([c+l*14*a,s+22],[c+l*30*a,s+28],[c+l*36*a,s+46],6),[c+l*22*a,s+38],[c,s+36]],t,o,{rim:2.5});else Vn(n,S([c-22*a,s+33],[c,s+27],[c+22*a,s+33],8),e==="cheia"||e==="cavanhaque"?9:6,t,.5)},or=(n,e,t,i,s,r,o,a,c)=>{let l=H(t,[.72,.58,.55]);if(e.vitiligo){let d=ze(t,"#fbeee6",.75);n.clip(D(i,s,r,r,0,48),()=>{n.poly(Xn(i-r*.55,s-r*.35,26,20,1),d,0),n.poly(Xn(o+30,s+30,18,14,2),d,0),n.poly(Xn(i+r*.2,s-r*.75,20,13,3),d,0)})}if(e.sardas){let d=bt(4);for(let f of[-1,1])for(let h=0;h<7;h++)n.dot(o+f*(22+d()*22),s+10+d()*16,1.8,H(t,[.68,.5,.42]))}if(e.rugas){for(let d=0;d<2;d++)M(n,S([o-24,s-46-d*9],[o,s-50-d*9],[o+24,s-46-d*9],6),2.2,l);for(let d of[-1,1]){let f=o+d*46;M(n,[[f,s-10],[f+d*8,s-13]],2,l),M(n,[[f,s-3],[f+d*9,s-2]],2,l),M(n,S([o+d*16,s+22],[o+d*24,s+34],[o+d*26,s+46],5),2.2,l)}}if(e.pinta&&n.dot(o+30,s+30,3,H(t,[.45,.35,.3])),e.curativo){let d=o-38,f=s+22;P(n,[[d-16,f-10],[d+16,f-2],[d+12,f+10],[d-20,f+2]],"#f2c9a0",c,{shadow:!1,rim:2}),M(n,[[d-4,f-4],[d+2,f+4]],1.5,"#d9a57a")}if(e.cicatriz){let d=a>=0?1:-1,f=o+d*24,h=s-26,u=H(t,[.58,.34,.32]);M(n,S([f-d*4,h],[f+d*3,h+24],[f+d*8,h+50],6),4,u);for(let p of[12,26,40])M(n,[[f+d*(p*.14)-6,h+p-2],[f+d*(p*.14)+6,h+p+2]],2,u)}},Xn=(n,e,t,i,s)=>{let r=bt(s*17),o=[];for(let a=0;a<18;a++){let c=a/18*Math.PI*2,l=.75+r()*.4;o.push([n+Math.cos(c)*t*l,e+Math.sin(c)*i*l])}return o},Ci=(n,e,t,i,s,r,o,a,c)=>{if(!e)return;let l=-a*6,d=a>=0?1:-1,f=(h,u)=>{let p=[];for(let m=0;m<=36;m++){let b=ne(180+180*m/36);p.push([s+l+Math.cos(b)*(o+h),r-u+Math.sin(b)*(o+h)*.95])}return p};switch(e){case"bone":case"boneTras":{let h=e==="bone"?1:-1;P(n,[...f(6,22)],t,c),M(n,[[s+l,r-o-18],[s+l+a*30,r-30]],2.5,H(t,[.75,.75,.82])),n.dot(s+l+a*10,r-o-20,5,H(t,[.8,.8,.86]));let u=Math.abs(a)>.3?d*h:0,p=u===0&&h>0?D(s+l,r-24,o*1,14,0,30,0,180):u===0?[]:[[s+l+u*o*.5,r-30],[s+l+u*(o+60),r-22],[s+l+u*(o+56),r-12],[s+l+u*o*.5,r-16]];p.length&&P(n,p,H(t,[.88,.88,.94]),c,{rim:3});break}case"touca":{P(n,f(10,14),t,c),P(n,[[s+l-o-10,r-38],[s+l+o+10,r-38],[s+l+o+8,r-12],[s+l-o-8,r-12]],H(t,[.85,.85,.92]),c,{rim:3});for(let h=-4;h<=4;h++)M(n,[[s+l+h*o*.22,r-36],[s+l+h*o*.22,r-14]],2,H(t,[.7,.7,.8]));P(n,D(s+l,r-o*1.95+22,18,16),i,c,{rim:3});break}case"turbante":{let h=f(16,20);P(n,h,t,c);for(let u=0;u<4;u++)M(n,S([s+l-o*.95,r-30-u*22],[s+l-o*.1,r-o*.9-u*6+30],[s+l+o*.95,r-44-u*26],8),4,H(t,[.72,.72,.8]));P(n,Xn(s+l+o*.35,r-o-34,32,22,5),i,c,{rim:3});break}case"lenco":{P(n,f(8,16),t,c);for(let u of[-1,1])n.dot(s+l+u*o*.5,r-o*.7,6,i);n.dot(s+l,r-o*.95,6,i);let h=s+l-d*o*.9;P(n,[[h,r-10],[h-d*30,r+18],[h-d*6,r+30]],t,c,{rim:2.5});break}case"rolos":{P(n,f(4,18),ze(i,"#ffffff",.2),c,{rim:2.5});for(let h=0;h<5;h++){let u=ne(205+h*32),p=s+l+Math.cos(u)*(o+4),m=r-14+Math.sin(u)*(o+4);P(n,D(p,m,20,14,u*180/Math.PI+90),t,c,{rim:2.5});for(let b of[-6,0,6])n.dot(p+Math.cos(u)*b*.2+Math.sin(u)*b,m-Math.cos(u)*b,2,H(t,[.7,.7,.78]))}break}case"chapeuPalha":case"chapeuCouro":{let h=D(s+l,r-34,o*1.75,22,0,40);P(n,h,t,c,{rim:3.5});let u=[[s+l-o*.72,r-36],...S([s+l-o*.8,r-o-30],[s+l,r-o-50],[s+l+o*.8,r-o-30],10),[s+l+o*.72,r-36]];if(P(n,u,t,c),e==="chapeuPalha"){for(let p=-3;p<=3;p++)M(n,[[s+l+p*o*.22,r-40],[s+l+p*o*.18,r-o-34]],2,H(t,[.78,.74,.62]));P(n,[[s+l-o*.74,r-58],[s+l+o*.74,r-58],[s+l+o*.73,r-44],[s+l-o*.73,r-44]],i,c,{shadow:!1,rim:2})}else n.poly(ca(s+l,r-o-8,14,5,.42),i,0),M(n,S([s+l-o*1.5,r-34],[s+l,r-16],[s+l+o*1.5,r-34],10),3,i);break}case"capacete":{P(n,f(16,6),t,c),P(n,[[s+l-o-14,r-4],[s+l+o+14,r-4],[s+l+o+10,r+10],[s+l-o-10,r+10]],H(t,[.8,.8,.88]),c,{rim:2.5}),M(n,[[s+l-o*.5,r-o-8],[s+l+o*.6,r-o*.6-10]],8,i);break}case"bandana":{let h=r-44,u=r-23,p=D(s,r,o+3.5,o+3.5,0,56),m=[...S([s-o-10,h+2],[s+a*14,h-8],[s+o+10,h+2],12),...S([s+o+10,u+2],[s+a*14,u-8],[s-o-10,u+2],12)];n.clip(p,()=>{P(n,m,t,c,{rim:2.5,shadow:!1}),M(n,S([s-o-6,u-1],[s+a*14,u-10],[s+o+6,u-1],10),2.2,H(t,[.68,.68,.74]));let b=s+a*o*.5,g=32*(1-.35*Math.abs(a)),_=h-2-4*(1-Math.abs(a)),v=u-4-4*(1-Math.abs(a));P(n,[[b-g,_],[b+g,_],[b+g-2,v],[b-g+2,v]],i,c,{rim:1.8,shadow:!1}),n.dot(b-g+6,(_+v)/2,2.2,H(i,[.55,.55,.6])),n.dot(b+g-6,(_+v)/2,2.2,H(i,[.55,.55,.6]))});break}}},ca=(n,e,t,i=5,s=.45)=>{let r=[];for(let o=0;o<i*2;o++){let a=ne(-90+o*180/i),c=o%2?t*s:t;r.push([n+Math.cos(a)*c,e+Math.sin(a)*c])}return r},Ri=(n,e,t,i,s,r)=>{if(!e)return;let o=Math.abs(r);if(e==="scouter"){let c=r>=0?-1:1,l=i-r*74*.5,d=74,f=l+c*d*.94*(1-.5*Math.max(0,r*c))-r*d*.4*(c*r<0?1:.2),h=s+6,u=i+c*26*(1-.35*o),p=s-4;P(n,D(f,h,15,20,0,18),"#e2e8f0",ne(-125),{rim:2.5}),n.dot(f,h,6,"#64748b"),M(n,S([f,h-8],[(f+u)/2,p-6],[u+c*20,p-4],6),5,"#cbd5e1");let m=[[u-20,p-14],[u+22,p-14],[u+18,p+13],[u-18,p+13]];n.g.save(),n.g.globalAlpha=.36,n.poly(m,t,0),n.g.globalAlpha=.9,M(n,[...m,m[0]],2.6,t),M(n,[[u-7,p],[u+7,p]],1.5,"#ffffff"),M(n,[[u,p-6],[u,p+6]],1.5,"#ffffff"),n.g.restore();return}let a=[];for(let c of[-1,1]){if(r*c<-.3&&o>.7)continue;let l=i+c*27*(1-.35*o),d=r*c<-.3?1-.45*o:1,f=s-4,h=e==="redondo"?D(l,f,20*d,19,0,28):e==="gatinho"?[[l-c*20*d,f-8],[l+c*26*d,f-20],[l+c*20*d,f+8],...S([l+c*14*d,f+16],[l,f+18],[l-c*18*d,f+10],5)]:[[l-22*d,f-16],[l+22*d,f-16],[l+20*d,f+15],[l-20*d,f+15]];a.push(h)}for(let c of a)e==="escuro"?(n.poly(c,"#1d2230",0),n.g.save(),n.g.globalAlpha=.5,M(n,[c[2],c[Math.floor(c.length/2)]],3,"#8fa3c8"),n.g.restore()):(n.g.save(),n.g.globalAlpha=.18,n.poly(c,"#dff3ff",0),n.g.restore()),M(n,[...c,c[0]],e==="gatinho"?5:4,t);a.length===2&&M(n,[[i-27*(1-.35*o)+20,s-6],[i+27*(1-.35*o)-20,s-6]],4,t)},Zn=(n,e,t,i,s)=>{e&&(e==="argola"?M(n,D(t,i+30,11,13,0,24),3.5,Pn):P(n,D(t,i+22,5,5),"#f4f1ea",s,{shadow:!1,rim:1.5}))},Ii=(n,e,t,i,s,r,o)=>{M(n,D(t-r*6,i-4,s+12,s+10,0,30,185,355),10,e);for(let a of[-1,1]){if(r*a>.55)continue;let c=t+a*s*.96*(1-.5*Math.max(0,r*a))-r*s*.4*(a*r<0?1:.2);P(n,D(c,i+8,20,26),e,o,{rim:3})}};var Li=["xicara","copo","garrafa","sacola","chaves","guardaChuva","vassoura"],Cn=(n,e,t,i,s,r,o,a=0,c,l=1.45)=>{let d=n.g,f=X(t,22,i),[h,u]=n.P(f[0],f[1]);d.save(),d.translate(h,u),Li.includes(e)||d.rotate(-i),d.scale(l,l);let p=n.rot;n.rot=null;let m=(g,_,v=2.5)=>P(n,g,_,r-(Li.includes(e)?0:-i),{rim:v,shadow:!0}),b=(g,_,v,F,R)=>[...D(v-R,_+R,R,R,0,6,270,360),...D(v-R,F-R,R,R,0,6,0,90),...D(g+R,F-R,R,R,0,6,90,180),...D(g+R,_+R,R,R,0,6,180,270)];switch(e){case"celular":{let g=o??"#22252e";m(b(-19,-36,19,36,7),g,2),d.save(),d.shadowColor="#9fd8ff",d.shadowBlur=10,n.poly(b(-15,-30,15,28,4),"#bfe7ff",0),d.restore();for(let _=0;_<3;_++)n.poly(b(-11,-24+_*14,11,-16+_*14,2),_===1?"#ffffff":"#8fc4ea",0);break}case"xicara":{let g=o??"#f4f1ea";M(n,D(s*22,-6,10,11,0,20),5,H(g,[.85,.85,.9])),m([[-20,-26],[20,-26],[16,8],...S([12,14],[0,16],[-12,14],4),[-16,8]],g),n.poly(D(0,-26,20,5),"#5a3420",0);for(let _=0;_<2;_++){let v=(a*.7+_/2)%1;d.save(),d.globalAlpha=.5*(1-v),M(n,S([-4+_*8,-32-v*30],[2+_*8,-42-v*30],[-4+_*8,-52-v*30],5),3,"#ffffff"),d.restore()}break}case"copo":{let g=o??"#f2c14e";d.save(),d.globalAlpha=.85,m([[-17,-34],[17,-34],[13,20],[-13,20]],"#e6f2f7",2),d.restore(),n.poly([[-15,-18],[15,-18],[13,18],[-13,18]],g,0);break}case"garrafa":{m([[-6,-64],[6,-64],[6,-46],[15,-30],[15,30],[-15,30],[-15,-30],[-6,-46]],o??"#2e8b57"),n.poly([[-15,-12],[15,-12],[15,10],[-15,10]],"#f8f4ea",0),n.poly([[-7,-70],[7,-70],[7,-62],[-7,-62]],"#c5283d",0);break}case"livro":{let g=o??"#c5283d";m([[-30,-40],[30,-40],[30,40],[-30,40]],g),n.poly([[-26,-36],[-22,-36],[-22,36],[-26,36]],H(g,[.7,.7,.75]),0),M(n,[[-10,-20],[20,-20]],3,"#f8f4ea");break}case"sacola":{let g=o??"#f8f4ea";M(n,S([-16,6],[0,-16],[16,6],6),4,H(g,[.7,.7,.75])),m([[-30,6],[30,6],[34,84],[-34,84]],g);for(let _=0;_<4;_++)n.poly([[-31+_*0,18+_*18],[31,18+_*18],[32,26+_*18],[-32,26+_*18]],"#3a6ea5",0);n.poly(D(-10,4,12,10),"#2e8b57",0),n.poly(D(12,2,10,12),"#e9724c",0);break}case"chaves":{M(n,D(0,8,10,10,0,18),3,"#9aa3b2");for(let[g,_]of[[-6,-.3],[4,.1],[10,.4]]){let v=[g,16],F=[g+Math.sin(_+Math.sin(a*6)*.15)*30,16+Math.cos(_)*30];M(n,[v,F],6,"#d4a62a"),n.dot(v[0],v[1]+2,6,"#d4a62a")}break}case"caneta":{m([[-4,-46],[4,-46],[4,30],[0,42],[-4,30]],o??"#3a6ea5",1.5),n.poly([[-4,-46],[4,-46],[4,-36],[-4,-36]],"#f8f4ea",0);break}case"microfone":{m([[-7,-10],[7,-10],[5,50],[-5,50]],o??"#2a2a2a",2),m(D(0,-24,16,18),"#9aa3b2",2);for(let _=-1;_<=1;_++)M(n,[[-12,-24+_*8],[12,-24+_*8]],1.5,"#5a6170");break}case"folha":{m([[-34,-10],[34,-16],[38,70],[-30,76]],o??"#fbf8f0",2);for(let g=0;g<4;g++)M(n,[[-22,6+g*14],[26,2+g*14]],2,"#9aa3b2");break}case"pao":{m(D(0,0,34,18,0,24),o??"#d9a05b");for(let g=-1;g<=1;g++)M(n,[[g*14-5,-10],[g*14+5,10]],3,"#a8703a");break}case"moeda":{m(D(0,0,14,14),o??"#f2c14e",2),n.poly(D(0,0,8,8),"#e0a92a",0);break}case"controle":{m(b(-34,-14,34,14,12),o??"#22252e",2),n.dot(-18,0,5,"#e9724c"),n.dot(18,-4,4,"#3a6ea5"),n.dot(24,4,4,"#2e8b57");break}case"lupa":{M(n,[[0,0],[0,-40]],9,"#5c4033"),M(n,D(0,-66,26,26,0,30),7,"#9aa3b2"),d.save(),d.globalAlpha=.25,n.poly(D(0,-66,23,23),"#dff3ff",0),d.restore();break}case"guardaChuva":{let g=o??"#c5283d";M(n,[[0,10],[0,-220]],5,"#3b3f52"),d.translate(0,-70),m([[-92,-140],...S([-60,-196],[0,-214],[60,-196],10),[92,-140],...S([62,-150],[46,-136],[31,-150],3),...S([16,-140],[0,-152],[-16,-140],3),...S([-31,-150],[-46,-136],[-62,-150],3)],g),d.translate(0,70),M(n,S([0,10],[6,22],[14,16],4),5,"#3b3f52");break}case"vassoura":{M(n,[[0,-130],[0,120]],8,"#a8703a"),m([[-14,110],[14,110],[32,170],[-32,170]],o??"#e9c46a");for(let g=-2;g<=2;g++)M(n,[[g*6,120],[g*12,166]],2,"#b8933a");break}case"katana":{let g=o??"#38bdf8";d.save(),d.rotate(s*.68),m([[-6,-38],[6,-38],[6,22],[-6,22]],"#1e293b",2);for(let _=-30;_<=14;_+=11)M(n,[[-5,_],[5,_+4]],2.2,"#facc15");if(d.save(),d.shadowColor=g,d.shadowBlur=16,m([[-5,24],[5,24],[4,225],[0,252],[-4,222]],"#e2e8f0",2.4),M(n,[[-1,28],[0,246]],2.6,g),d.restore(),m([[-18,18],[18,18],[18,26],[-18,26]],"#d4a62a",2),c)for(let _ of[-18,-6,6])P(n,D(s*4,_,9,5.5,0,10),c,r,{rim:1.4,shadow:!1});d.restore();break}case"laminaPlasma":{let g=o??"#22d3ee";if(d.save(),d.rotate(s*.68),m(b(-7,-40,7,24,4),"#1e293b",2),M(n,[[s*11,-24],[s*14,18]],3.5,g),m([[-16,18],[16,18],[12,30],[-12,30]],"#334155",2),n.dot(0,24,4.5,g),d.save(),d.shadowColor=g,d.shadowBlur=22,n.poly([[-7,30],[7,30],[5,232],[0,264],[-5,232]],g,0),n.poly([[-3.5,32],[3.5,32],[2.2,230],[0,256],[-2.2,230]],"#ffffff",0),d.restore(),c)for(let _ of[-18,-6,6])P(n,D(s*4,_,9,5.5,0,10),c,r,{rim:1.4,shadow:!1});d.restore();break}case"pistolaPlasma":{let g=o??"#38bdf8",_=-s;if(m([[_*6,-12],[-_*26,-2],[-_*24,14],[_*4,8]],"#1e293b",2),m(b(Math.min(_*2,_*24),-18,Math.max(_*2,_*24),78,5),"#334155",2.4),d.save(),d.shadowColor=g,d.shadowBlur=14,M(n,[[_*15,-4],[_*15,72]],4,g),n.dot(_*15,78,4.5,"#ffffff"),d.restore(),c){P(n,D(_*2,16,6,8,0,10),c,r,{rim:1.3,shadow:!1});for(let v of[8,17])P(n,D(-_*v,4,5.5,8,0,10),c,r,{rim:1.3,shadow:!1})}break}case"railgun":{let g=o??"#38bdf8",_=-s;m([[_*4,-58],[_*24,-52],[_*24,18],[_*4,18]],"#1e293b",2.2),m([[_*4,-10],[-_*26,0],[-_*22,16],[_*4,10]],"#0f172a",2),m(b(Math.min(_*2,_*28),-14,Math.max(_*2,_*28),54,5),"#334155",2.5),m([[_*20,50],[_*28,50],[_*27,152],[_*20,152]],"#475569",2),m([[_*5,50],[_*12,50],[_*12,152],[_*6,152]],"#475569",2),d.save(),d.shadowColor=g,d.shadowBlur=18,M(n,[[_*16,12],[_*16,150]],4.5,g),M(n,[[_*16,54],[_*16,148]],2,"#ffffff");for(let v=0;v<3;v++)n.dot(_*16,4+v*16,3.8,(Math.floor(a*8)+v)%3===0?"#ffffff":g);if(d.restore(),c){P(n,D(_*2,18,6,8,0,10),c,r,{rim:1.3,shadow:!1});for(let v of[8,17])P(n,D(-_*v,5,5.5,8,0,10),c,r,{rim:1.3,shadow:!1})}break}case"escudoEnergia":{let g=o??"#38bdf8",_=-s;m(b(-14,-30,14,6,4),"#1e293b",2.2),n.dot(_*10,-12,5,g);let v=[[_*18,-96],...S([_*34,-52],[_*38,0],[_*34,56],8),[_*18,98],...S([_*24,52],[_*26,0],[_*24,-52],8)];d.save(),d.shadowColor=g,d.shadowBlur=20,d.globalAlpha=.34+.08*Math.sin(a*6),n.poly(v,g,0),d.globalAlpha=.92,M(n,[...v,v[0]],3.6,"#e0f2fe");for(let F of[-58,-28,0,28,58])M(n,D(_*30,F,5,11,0,6),1.8,"#ffffff");d.restore();break}case"manoplaGravidade":{let g=o??"#a855f7";m(b(-17,-38,17,22,6),"#1e293b",2.5),m(b(-14,-14,14,24,5),"#334155",2.2),M(n,[[-12,-26],[12,-26]],3,g),d.save(),d.shadowColor=g,d.shadowBlur=18,n.dot(0,10,6,g),M(n,D(0,42,24,9,Math.sin(a*5)*22,24),3,g),M(n,D(0,42,16,16,-a*90,20),2.2,"#f3e8ff"),n.dot(0,42,5.5,"#ffffff"),d.restore();break}case"orbeQuantico":{let g=o??"#5ef6ff",_=34+Math.sin(a*5)*4;d.save(),d.shadowColor=g,d.shadowBlur=22,M(n,D(0,_,24,9,a*85,24),2.6,g),M(n,D(0,_,24,9,-a*65+60,24),2.6,"#bae6fd"),n.poly(D(0,_,12,12,0,20),"#0f172a",0),M(n,D(0,_,12,12,0,20),2.5,g),n.dot(0,_,5.5,"#ffffff"),d.restore();break}}c&&!["guardaChuva","vassoura","sacola","chaves","manoplaGravidade","escudoEnergia","orbeQuantico"].includes(e)&&(d.save(),Li.includes(e)&&d.rotate(-i),P(n,D(-s*13,4,7,11,s*20,12),c,r,{rim:1.5}),d.restore()),n.rot=p,d.restore()},ar=(n,e,t,i,s,r="#9fd8ff")=>{if(s<=.01)return;let o=n.g,[a,c]=n.P(e,t+i*1.1),[l,d]=n.P(e,t-i*.4);o.save(),n.path(D(e,t,i,i,0,48),!0),o.clip();let f=o.createLinearGradient(a,c,l,d);f.addColorStop(0,`rgba(159,216,255,${.26*s})`),f.addColorStop(1,"rgba(159,216,255,0)"),o.globalCompositeOperation="screen",o.fillStyle=f,o.fillRect(-3e3,-3e3,9e3,9e3),o.restore()};var Pr=1;var Cr=3;var Vi=0,Gi=1,Hi=2,Wi=3,Xi=4,qi=5,Yi=6,Zi=7,Rr=0,Ir=1,Lr=2;var ms=1,gs=2,bs=3,_s=4,xs=5,vs=6,Ms=7;var Dr=300;var Nr=302;var Ji=1e3,In=1001,Ki=1002;var Or=1006;var Ur=1008;var Fr=1009;var kr=1023;var ti=2300,$i=2301,Di=2302,cr=2303,lr=2400,ur=2401,hr=2402;var ys="",dt="srgb",ji="srgb-linear",Qi="linear",Qn="srgb";var Ln=2e3,dr=2001;function la(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function es(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}var fr={},ni=null;function Br(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=Br(n);let e="THREE."+n.shift();if(ni)ni("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=Br(n);let e="THREE."+n.shift();if(ni)ni("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ei(...n){let e=n.join(" ");e in fr||(fr[e]=!0,Qe(...n))}var ua={[Vi]:Vi,[Hi]:Yi,[Xi]:Xi,[Wi]:qi,[Gi]:Gi,[Yi]:Hi,[Zi]:Zi,[qi]:Wi},Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ad=Math.PI/180,ha=180/Math.PI;function Ss(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[e&255]+$e[e>>8&255]+"-"+$e[e>>16&15|64]+$e[e>>24&255]+"-"+$e[t&63|128]+$e[t>>8&255]+"-"+$e[t>>16&255]+$e[t>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function ye(n,e,t){return Math.max(e,Math.min(t,n))}function da(n,e){return(n%e+e)%e}function Ni(n,e,t){return(1-t)*n+t*e}var xt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ye(this.x,e.x,t.x),this.y=ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ye(this.x,e,t),this.y=ye(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],d=i[s+2],f=i[s+3],h=r[o+0],u=r[o+1],p=r[o+2],m=r[o+3];if(f!==m||c!==h||l!==u||d!==p){let b=c*h+l*u+d*p+f*m;b<0&&(h=-h,u=-u,p=-p,m=-m,b=-b);let g=1-a;if(b<.9995){let _=Math.acos(b),v=Math.sin(_);g=Math.sin(g*_)/v,a=Math.sin(a*_)/v,c=c*g+h*a,l=l*g+u*a,d=d*g+p*a,f=f*g+m*a}else{c=c*g+h*a,l=l*g+u*a,d=d*g+p*a,f=f*g+m*a;let _=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=_,l*=_,d*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],d=i[s+3],f=r[o],h=r[o+1],u=r[o+2],p=r[o+3];return e[t]=a*p+d*f+c*u-l*h,e[t+1]=c*p+d*h+l*f-a*u,e[t+2]=l*p+d*u+a*h-c*f,e[t+3]=d*p-a*f-c*h-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),d=a(s/2),f=a(r/2),h=c(i/2),u=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=h*d*f+l*u*p,this._y=l*u*f-h*d*p,this._z=l*d*p+h*u*f,this._w=l*d*f-h*u*p;break;case"YXZ":this._x=h*d*f+l*u*p,this._y=l*u*f-h*d*p,this._z=l*d*p-h*u*f,this._w=l*d*f+h*u*p;break;case"ZXY":this._x=h*d*f-l*u*p,this._y=l*u*f+h*d*p,this._z=l*d*p+h*u*f,this._w=l*d*f-h*u*p;break;case"ZYX":this._x=h*d*f-l*u*p,this._y=l*u*f+h*d*p,this._z=l*d*p-h*u*f,this._w=l*d*f+h*u*p;break;case"YZX":this._x=h*d*f+l*u*p,this._y=l*u*f+h*d*p,this._z=l*d*p-h*u*f,this._w=l*d*f-h*u*p;break;case"XZY":this._x=h*d*f-l*u*p,this._y=l*u*f-h*d*p,this._z=l*d*p+h*u*f,this._w=l*d*f+h*u*p;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],d=t[6],f=t[10],h=i+a+f;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(d-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+d)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ye(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-i*l,this._z=r*d+o*l+i*c-s*a,this._w=o*d-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oe=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),d=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+c*l+o*f-a*d,this.y=i+c*d+a*l-r*f,this.z=s+c*f+r*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ye(this.x,e.x,t.x),this.y=ye(this.y,e.y,t.y),this.z=ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ye(this.x,e,t),this.y=ye(this.y,e,t),this.z=ye(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oi.copy(this).projectOnVector(e),this.sub(Oi)}reflect(e){return this.sub(Oi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oi=new Oe,pr=new Ft,pe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],d=i[4],f=i[7],h=i[2],u=i[5],p=i[8],m=s[0],b=s[3],g=s[6],_=s[1],v=s[4],F=s[7],R=s[2],V=s[5],I=s[8];return r[0]=o*m+a*_+c*R,r[3]=o*b+a*v+c*V,r[6]=o*g+a*F+c*I,r[1]=l*m+d*_+f*R,r[4]=l*b+d*v+f*V,r[7]=l*g+d*F+f*I,r[2]=h*m+u*_+p*R,r[5]=h*b+u*v+p*V,r[8]=h*g+u*F+p*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8];return t*o*d-t*a*l-i*r*d+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],f=d*o-a*l,h=a*c-d*r,u=l*r-o*c,p=t*f+i*h+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=f*m,e[1]=(s*l-d*i)*m,e[2]=(a*i-s*o)*m,e[3]=h*m,e[4]=(d*t-s*c)*m,e[5]=(s*r-a*t)*m,e[6]=u*m,e[7]=(i*c-l*t)*m,e[8]=(o*t-i*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ui.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ui.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ui.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ui=new pe,mr=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gr=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fa(){let n={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qn&&(s.r=Et(s.r),s.g=Et(s.g),s.b=Et(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qn&&(s.r=fn(s.r),s.g=fn(s.g),s.b=fn(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?Qi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ji]:{primaries:e,whitePoint:i,transfer:Qi,toXYZ:mr,fromXYZ:gr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:e,whitePoint:i,transfer:Qn,toXYZ:mr,fromXYZ:gr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),n}var ht=fa();function Et(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cn,ts=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cn===void 0&&(cn=es("canvas")),cn.width=e.width,cn.height=e.height;let s=cn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=cn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=es("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Et(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Et(t[i]/255)*255):t[i]=Et(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pa=0,ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pa++}),this.uuid=Ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fi(s[o].image)):r.push(Fi(s[o]))}else r=Fi(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Fi(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ts.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var ma=0,ki=new Oe,pn=class n extends Dn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=In,s=In,r=Or,o=Ur,a=kr,c=Fr,l=n.DEFAULT_ANISOTROPY,d=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ma++}),this.uuid=Ss(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ki).x}get height(){return this.source.getSize(ki).y}get depth(){return this.source.getSize(ki).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dr)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Ki:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Ki:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Dr;pn.DEFAULT_ANISOTROPY=1;var is=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],d=c[4],f=c[8],h=c[1],u=c[5],p=c[9],m=c[2],b=c[6],g=c[10];if(Math.abs(d-h)<.01&&Math.abs(f-m)<.01&&Math.abs(p-b)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+m)<.1&&Math.abs(p+b)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,F=(u+1)/2,R=(g+1)/2,V=(d+h)/4,I=(f+m)/4,w=(p+b)/4;return v>F&&v>R?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=V/i,r=I/i):F>R?F<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(F),i=V/s,r=w/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=I/r,s=w/r),this.set(i,s,r,t),this}let _=Math.sqrt((b-p)*(b-p)+(f-m)*(f-m)+(h-d)*(h-d));return Math.abs(_)<.001&&(_=1),this.x=(b-p)/_,this.y=(f-m)/_,this.z=(h-d)/_,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ye(this.x,e.x,t.x),this.y=ye(this.y,e.y,t.y),this.z=ye(this.z,e.z,t.z),this.w=ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ye(this.x,e,t),this.y=ye(this.y,e,t),this.z=ye(this.z,e,t),this.w=ye(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Pt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,l,d,f,h,u,p,m,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,d,f,h,u,p,m,b)}set(e,t,i,s,r,o,a,c,l,d,f,h,u,p,m,b){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=d,g[10]=f,g[14]=h,g[3]=u,g[7]=p,g[11]=m,g[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ln.setFromMatrixColumn(e,0).length(),r=1/ln.setFromMatrixColumn(e,1).length(),o=1/ln.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*d,u=o*f,p=a*d,m=a*f;t[0]=c*d,t[4]=-c*f,t[8]=l,t[1]=u+p*l,t[5]=h-m*l,t[9]=-a*c,t[2]=m-h*l,t[6]=p+u*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*d,u=c*f,p=l*d,m=l*f;t[0]=h+m*a,t[4]=p*a-u,t[8]=o*l,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=u*a-p,t[6]=m+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*d,u=c*f,p=l*d,m=l*f;t[0]=h-m*a,t[4]=-o*f,t[8]=p+u*a,t[1]=u+p*a,t[5]=o*d,t[9]=m-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*d,u=o*f,p=a*d,m=a*f;t[0]=c*d,t[4]=p*l-u,t[8]=h*l+m,t[1]=c*f,t[5]=m*l+h,t[9]=u*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,u=o*l,p=a*c,m=a*l;t[0]=c*d,t[4]=m-h*f,t[8]=p*f+u,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-l*d,t[6]=u*f+p,t[10]=h-m*f}else if(e.order==="XZY"){let h=o*c,u=o*l,p=a*c,m=a*l;t[0]=c*d,t[4]=-f,t[8]=l*d,t[1]=h*f+m,t[5]=o*d,t[9]=u*f-p,t[2]=p*f-u,t[6]=a*d,t[10]=m*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ga,e,ba)}lookAt(e,t,i){let s=this.elements;return ct.subVectors(e,t),ct.lengthSq()===0&&(ct.z=1),ct.normalize(),Ot.crossVectors(i,ct),Ot.lengthSq()===0&&(Math.abs(i.z)===1?ct.x+=1e-4:ct.z+=1e-4,ct.normalize(),Ot.crossVectors(i,ct)),Ot.normalize(),Jn.crossVectors(ct,Ot),s[0]=Ot.x,s[4]=Jn.x,s[8]=ct.x,s[1]=Ot.y,s[5]=Jn.y,s[9]=ct.y,s[2]=Ot.z,s[6]=Jn.z,s[10]=ct.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],d=i[1],f=i[5],h=i[9],u=i[13],p=i[2],m=i[6],b=i[10],g=i[14],_=i[3],v=i[7],F=i[11],R=i[15],V=s[0],I=s[4],w=s[8],O=s[12],Y=s[1],ee=s[5],A=s[9],E=s[13],L=s[2],U=s[6],de=s[10],we=s[14],ie=s[3],De=s[7],ce=s[11],oe=s[15];return r[0]=o*V+a*Y+c*L+l*ie,r[4]=o*I+a*ee+c*U+l*De,r[8]=o*w+a*A+c*de+l*ce,r[12]=o*O+a*E+c*we+l*oe,r[1]=d*V+f*Y+h*L+u*ie,r[5]=d*I+f*ee+h*U+u*De,r[9]=d*w+f*A+h*de+u*ce,r[13]=d*O+f*E+h*we+u*oe,r[2]=p*V+m*Y+b*L+g*ie,r[6]=p*I+m*ee+b*U+g*De,r[10]=p*w+m*A+b*de+g*ce,r[14]=p*O+m*E+b*we+g*oe,r[3]=_*V+v*Y+F*L+R*ie,r[7]=_*I+v*ee+F*U+R*De,r[11]=_*w+v*A+F*de+R*ce,r[15]=_*O+v*E+F*we+R*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],d=e[2],f=e[6],h=e[10],u=e[14],p=e[3],m=e[7],b=e[11],g=e[15],_=c*u-l*h,v=a*u-l*f,F=a*h-c*f,R=o*u-l*d,V=o*h-c*d,I=o*f-a*d;return t*(m*_-b*v+g*F)-i*(p*_-b*R+g*V)+s*(p*v-m*R+g*I)-r*(p*F-m*V+b*I)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],d=e[10];return t*(o*d-a*l)-i*(r*d-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],f=e[9],h=e[10],u=e[11],p=e[12],m=e[13],b=e[14],g=e[15],_=t*a-i*o,v=t*c-s*o,F=t*l-r*o,R=i*c-s*a,V=i*l-r*a,I=s*l-r*c,w=d*m-f*p,O=d*b-h*p,Y=d*g-u*p,ee=f*b-h*m,A=f*g-u*m,E=h*g-u*b,L=_*E-v*A+F*ee+R*Y-V*O+I*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=(a*E-c*A+l*ee)*U,e[1]=(s*A-i*E-r*ee)*U,e[2]=(m*I-b*V+g*R)*U,e[3]=(h*V-f*I-u*R)*U,e[4]=(c*Y-o*E-l*O)*U,e[5]=(t*E-s*Y+r*O)*U,e[6]=(b*F-p*I-g*v)*U,e[7]=(d*I-h*F+u*v)*U,e[8]=(o*A-a*Y+l*w)*U,e[9]=(i*Y-t*A-r*w)*U,e[10]=(p*V-m*F+g*_)*U,e[11]=(f*F-d*V-u*_)*U,e[12]=(a*O-o*ee-c*w)*U,e[13]=(t*ee-i*O+s*w)*U,e[14]=(m*v-p*R-b*_)*U,e[15]=(d*R-f*v+h*_)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,d=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+i,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,d=o+o,f=a+a,h=r*l,u=r*d,p=r*f,m=o*d,b=o*f,g=a*f,_=c*l,v=c*d,F=c*f,R=i.x,V=i.y,I=i.z;return s[0]=(1-(m+g))*R,s[1]=(u+F)*R,s[2]=(p-v)*R,s[3]=0,s[4]=(u-F)*V,s[5]=(1-(h+g))*V,s[6]=(b+_)*V,s[7]=0,s[8]=(p+v)*I,s[9]=(b-_)*I,s[10]=(1-(h+m))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=ln.set(s[0],s[1],s[2]).length(),a=ln.set(s[4],s[5],s[6]).length(),c=ln.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_t.copy(this);let l=1/o,d=1/a,f=1/c;return _t.elements[0]*=l,_t.elements[1]*=l,_t.elements[2]*=l,_t.elements[4]*=d,_t.elements[5]*=d,_t.elements[6]*=d,_t.elements[8]*=f,_t.elements[9]*=f,_t.elements[10]*=f,t.setFromRotationMatrix(_t),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Ln,c=!1){let l=this.elements,d=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),u=(i+s)/(i-s),p,m;if(c)p=r/(o-r),m=o*r/(o-r);else if(a===Ln)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===dr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ln,c=!1){let l=this.elements,d=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),u=-(i+s)/(i-s),p,m;if(c)p=1/(o-r),m=o/(o-r);else if(a===Ln)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===dr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ln=new Oe,_t=new Pt,ga=new Oe(0,0,0),ba=new Oe(1,1,1),Ot=new Oe,Jn=new Oe,ct=new Oe,br=new Pt,_r=new Ft,ii=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],f=s[2],h=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _r.setFromEuler(this),this.setFromQuaternion(_r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var si=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_a=0,xr=new Oe,un=new Ft,Tt=new Pt,Kn=new Oe,Rn=new Oe,xa=new Oe,va=new Ft,vr=new Oe(1,0,0),Mr=new Oe(0,1,0),yr=new Oe(0,0,1),Sr={type:"added"},Ma={type:"removed"},hn={type:"childadded",child:null},Bi={type:"childremoved",child:null},Nn=class n extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_a++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Oe,t=new ii,i=new Ft,s=new Oe(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new pe}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new si,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return un.setFromAxisAngle(e,t),this.quaternion.multiply(un),this}rotateOnWorldAxis(e,t){return un.setFromAxisAngle(e,t),this.quaternion.premultiply(un),this}rotateX(e){return this.rotateOnAxis(vr,e)}rotateY(e){return this.rotateOnAxis(Mr,e)}rotateZ(e){return this.rotateOnAxis(yr,e)}translateOnAxis(e,t){return xr.copy(e).applyQuaternion(this.quaternion),this.position.add(xr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vr,e)}translateY(e){return this.translateOnAxis(Mr,e)}translateZ(e){return this.translateOnAxis(yr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tt.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Kn.copy(e):Kn.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Rn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tt.lookAt(Rn,Kn,this.up):Tt.lookAt(Kn,Rn,this.up),this.quaternion.setFromRotationMatrix(Tt),s&&(Tt.extractRotation(s.matrixWorld),un.setFromRotationMatrix(Tt),this.quaternion.premultiply(un.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sr),hn.child=e,this.dispatchEvent(hn),hn.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ma),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sr),hn.child=e,this.dispatchEvent(hn),hn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,e,xa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,va,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),d=o(e.images),f=o(e.shapes),h=o(e.skeletons),u=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nn.DEFAULT_UP=new Oe(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ut={h:0,s:0,l:0},$n={h:0,s:0,l:0};function zi(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=da(e,1),t=ye(t,0,1),i=ye(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=zi(o,r,e+1/3),this.g=zi(o,r,e),this.b=zi(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=dt){function i(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let i=zr[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Et(e.r),this.g=Et(e.g),this.b=Et(e.b),this}copyLinearToSRGB(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return ht.workingToColorSpace(je.copy(this),e),Math.round(ye(je.r*255,0,255))*65536+Math.round(ye(je.g*255,0,255))*256+Math.round(ye(je.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(je.copy(this),t);let i=je.r,s=je.g,r=je.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=d<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(je.copy(this),t),e.r=je.r,e.g=je.g,e.b=je.b,e}getStyle(e=dt){ht.workingToColorSpace(je.copy(this),e);let t=je.r,i=je.g,s=je.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ut),this.setHSL(Ut.h+e,Ut.s+t,Ut.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ut),e.getHSL($n);let i=Ni(Ut.h,$n.h,t),s=Ni(Ut.s,$n.s,t),r=Ni(Ut.l,$n.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Ze;Ze.NAMES=zr;function Vr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(wr(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(wr(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function tt(n){let e={};for(let t=0;t<n.length;t++){let i=Vr(n[t]);for(let s in i)e[s]=i[s]}return e}function wr(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function dn(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function jn(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Xt=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ss=class extends Xt{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lr,endingEnd:lr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ur:r=e,a=2*t-i;break;case hr:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ur:o=e,c=2*i-t;break;case hr:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,d=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,d=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,u=this._weightNext,p=(i-t)/(s-t),m=p*p,b=m*p,g=-h*b+2*h*m-h*p,_=(1+h)*b+(-1.5-2*h)*m+(-.5+h)*p+1,v=(-1-u)*b+(1.5+u)*m+.5*p,F=u*b-u*m;for(let R=0;R!==a;++R)r[R]=g*o[d+R]+_*o[l+R]+v*o[c+R]+F*o[f+R];return r}},rs=class extends Xt{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,d=(i-t)/(s-t),f=1-d;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*d;return r}},os=class extends Xt{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},as=class extends Xt{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,d=this.inTangents,f=this.outTangents;if(!d||!f){let p=(i-t)/(s-t),m=1-p;for(let b=0;b!==a;++b)r[b]=o[l+b]*m+o[c+b]*p;return r}let h=a*2,u=e-1;for(let p=0;p!==a;++p){let m=o[l+p],b=o[c+p],g=u*h+p*2,_=f[g],v=f[g+1],F=e*h+p*2,R=d[F],V=d[F+1],I=Sa(i,t,_,R,s);r[p]=Gr(I,m,v,V,b)}return r}};function Gr(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ya(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Sa(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Gr(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=ya(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ft=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dn(t,this.TimeBufferType),this.values=dn(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:dn(e.times,Array),values:dn(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),jn(e.settings)&&(i.settings={inTangents:dn(e.settings.inTangents,Array),outTangents:dn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new os(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ss(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new as(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ti:t=this.InterpolantFactoryMethodDiscrete;break;case $i:t=this.InterpolantFactoryMethodLinear;break;case Di:t=this.InterpolantFactoryMethodSmooth;break;case cr:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ti;case this.InterpolantFactoryMethodLinear:return $i;case this.InterpolantFactoryMethodSmooth:return Di;case this.InterpolantFactoryMethodBezier:return cr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;jn(this.settings)&&(Ar(this.settings.inTangents,e),Ar(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;jn(this.settings)&&(Tr(this.settings.inTangents,e),Tr(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ye("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ye("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&la(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ye("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Di,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],d=e[a+1];if(l!==d&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*i,h=f-i,u=f+i;for(let p=0;p!==i;++p){let m=t[f+p];if(m!==t[h+p]||m!==t[u+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,h=o*i;for(let u=0;u!==i;++u)t[h+u]=t[f+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,jn(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ar(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Tr(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ft.prototype.ValueTypeName="";ft.prototype.TimeBufferType=Float32Array;ft.prototype.ValueBufferType=Float32Array;ft.prototype.DefaultInterpolation=$i;var qt=class extends ft{constructor(e,t,i){super(e,t,i)}};qt.prototype.ValueTypeName="bool";qt.prototype.ValueBufferType=Array;qt.prototype.DefaultInterpolation=ti;qt.prototype.InterpolantFactoryMethodLinear=void 0;qt.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends ft{constructor(e,t,i,s){super(e,t,i,s)}};cs.prototype.ValueTypeName="color";var ls=class extends ft{constructor(e,t,i,s){super(e,t,i,s)}};ls.prototype.ValueTypeName="number";var us=class extends Xt{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let d=l+a;l!==d;l+=4)Ft.slerpFlat(r,0,o,l-a,o,l,c);return r}},ri=class extends ft{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new us(this.times,this.values,this.getValueSize(),e)}};ri.prototype.ValueTypeName="quaternion";ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Yt=class extends ft{constructor(e,t,i){super(e,t,i)}};Yt.prototype.ValueTypeName="string";Yt.prototype.ValueBufferType=Array;Yt.prototype.DefaultInterpolation=ti;Yt.prototype.InterpolantFactoryMethodLinear=void 0;Yt.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends ft{constructor(e,t,i,s){super(e,t,i,s)}};hs.prototype.ValueTypeName="vector";var ds=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return l.push(d,f),this},this.removeHandler=function(d){let f=l.indexOf(d);return f!==-1&&l.splice(f,2),this},this.getHandler=function(d){for(let f=0,h=l.length;f<h;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wa=new ds,fs=class{constructor(e){this.manager=e!==void 0?e:wa,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ws="\\[\\]\\.:\\/",Aa=new RegExp("["+ws+"]","g"),As="[^"+ws+"]",Ta="[^"+ws.replace("\\.","")+"]",Ea=/((?:WC+[\/:])*)/.source.replace("WC",As),Pa=/(WCOD+)?/.source.replace("WCOD",Ta),Ca=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",As),Ra=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",As),Ia=new RegExp("^"+Ea+Pa+Ca+Ra+"$"),La=["material","materials","bones","map"],ps=class{constructor(e,t,i){let s=i||ke.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ke=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Aa,"")}static parseTrackName(e){let t=Ia.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);La.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=ps;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cd=new Float32Array(1);var Er=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Da=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Na=`#ifdef USE_ALPHAHASH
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
#endif`,Oa=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ua=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fa=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ka=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ba=`#ifdef USE_AOMAP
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
#endif`,za=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Va=`#ifdef USE_BATCHING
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
#endif`,Ga=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ha=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wa=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xa=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qa=`#ifdef USE_IRIDESCENCE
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
#endif`,Ya=`#ifdef USE_BUMPMAP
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
#endif`,Za=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ja=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ka=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$a=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ja=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qa=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ec=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nc=`#define PI 3.141592653589793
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
} // validated`,ic=`vec3 transformedNormal = objectNormal;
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
#endif`,sc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ac=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cc="gl_FragColor = linearToOutputTexel( gl_FragColor );",lc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uc=`#ifdef USE_ENVMAP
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
#endif`,hc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dc=`#ifdef USE_ENVMAP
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
#endif`,fc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pc=`#ifdef USE_ENVMAP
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
#endif`,mc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_c=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xc=`#ifdef USE_GRADIENTMAP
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
}`,vc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wc=`#ifdef USE_ENVMAP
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
#endif`,Ac=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ec=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cc=`PhysicalMaterial material;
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
#endif`,Rc=`uniform sampler2D dfgLUT;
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
}`,Ic=`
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
#endif`,Lc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nc=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Oc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gc=`#if defined( USE_POINTS_UV )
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
#endif`,Hc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qc=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zc=`#ifdef USE_MORPHTARGETS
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
#endif`,Jc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$c=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,el=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tl=`#ifdef USE_NORMALMAP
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
#endif`,nl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,il=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ol=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,al=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ll=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ul=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ml=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bl=`float getShadowMask() {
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
}`,_l=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xl=`#ifdef USE_SKINNING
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
#endif`,vl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ml=`#ifdef USE_SKINNING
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
#endif`,yl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Al=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tl=`#ifdef USE_TRANSMISSION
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
#endif`,El=`#ifdef USE_TRANSMISSION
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
#endif`,Pl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Il=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ll=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dl=`uniform sampler2D t2D;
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
}`,Nl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ol=`uniform float backgroundBlurriness;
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
}`,Ul=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kl=`#include <common>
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
}`,Bl=`#if DEPTH_PACKING == 3200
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
}`,zl=`#define DISTANCE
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
}`,Vl=`#define DISTANCE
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
}`,Gl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wl=`uniform float scale;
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
}`,Xl=`uniform vec3 diffuse;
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
}`,ql=`#include <common>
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
}`,Yl=`uniform vec3 diffuse;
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
}`,Zl=`#define LAMBERT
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
}`,Jl=`#define LAMBERT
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
}`,Kl=`#define MATCAP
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
}`,$l=`#define MATCAP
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
}`,jl=`#define NORMAL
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
}`,Ql=`#define NORMAL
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
}`,eu=`#define PHONG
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
}`,tu=`#define PHONG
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
}`,nu=`#define STANDARD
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
}`,iu=`#define STANDARD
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
}`,su=`#define TOON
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
}`,ru=`#define TOON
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
}`,ou=`uniform float size;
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
}`,au=`uniform vec3 diffuse;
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
}`,cu=`#include <common>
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
}`,lu=`uniform vec3 color;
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
}`,uu=`uniform float rotation;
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
}`,hu=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:Da,alphahash_pars_fragment:Na,alphamap_fragment:Oa,alphamap_pars_fragment:Ua,alphatest_fragment:Fa,alphatest_pars_fragment:ka,aomap_fragment:Ba,aomap_pars_fragment:za,batching_pars_vertex:Va,batching_vertex:Ga,begin_vertex:Ha,beginnormal_vertex:Wa,bsdfs:Xa,iridescence_fragment:qa,bumpmap_pars_fragment:Ya,clipping_planes_fragment:Za,clipping_planes_pars_fragment:Ja,clipping_planes_pars_vertex:Ka,clipping_planes_vertex:$a,color_fragment:ja,color_pars_fragment:Qa,color_pars_vertex:ec,color_vertex:tc,common:nc,defaultnormal_vertex:ic,displacementmap_pars_vertex:sc,displacementmap_vertex:rc,emissivemap_fragment:oc,emissivemap_pars_fragment:ac,colorspace_fragment:cc,colorspace_pars_fragment:lc,envmap_fragment:uc,envmap_common_pars_fragment:hc,envmap_pars_fragment:dc,envmap_pars_vertex:fc,envmap_physical_pars_fragment:wc,envmap_vertex:pc,fog_vertex:mc,fog_pars_vertex:gc,fog_fragment:bc,fog_pars_fragment:_c,gradientmap_pars_fragment:xc,lightmap_pars_fragment:vc,lights_lambert_fragment:Mc,lights_lambert_pars_fragment:yc,lights_pars_begin:Sc,lights_toon_fragment:Ac,lights_toon_pars_fragment:Tc,lights_phong_fragment:Ec,lights_phong_pars_fragment:Pc,lights_physical_fragment:Cc,lights_physical_pars_fragment:Rc,lights_fragment_begin:Ic,lights_fragment_maps:Lc,lights_fragment_end:Dc,lightprobes_pars_fragment:Nc,logdepthbuf_fragment:Oc,logdepthbuf_pars_fragment:Uc,logdepthbuf_pars_vertex:Fc,logdepthbuf_vertex:kc,map_fragment:Bc,map_pars_fragment:zc,map_particle_fragment:Vc,map_particle_pars_fragment:Gc,metalnessmap_fragment:Hc,metalnessmap_pars_fragment:Wc,morphinstance_vertex:Xc,morphcolor_vertex:qc,morphnormal_vertex:Yc,morphtarget_pars_vertex:Zc,morphtarget_vertex:Jc,normal_fragment_begin:Kc,normal_fragment_maps:$c,normal_pars_fragment:jc,normal_pars_vertex:Qc,normal_vertex:el,normalmap_pars_fragment:tl,clearcoat_normal_fragment_begin:nl,clearcoat_normal_fragment_maps:il,clearcoat_pars_fragment:sl,iridescence_pars_fragment:rl,opaque_fragment:ol,packing:al,premultiplied_alpha_fragment:cl,project_vertex:ll,dithering_fragment:ul,dithering_pars_fragment:hl,roughnessmap_fragment:dl,roughnessmap_pars_fragment:fl,shadowmap_pars_fragment:pl,shadowmap_pars_vertex:ml,shadowmap_vertex:gl,shadowmask_pars_fragment:bl,skinbase_vertex:_l,skinning_pars_vertex:xl,skinning_vertex:vl,skinnormal_vertex:Ml,specularmap_fragment:yl,specularmap_pars_fragment:Sl,tonemapping_fragment:wl,tonemapping_pars_fragment:Al,transmission_fragment:Tl,transmission_pars_fragment:El,uv_pars_fragment:Pl,uv_pars_vertex:Cl,uv_vertex:Rl,worldpos_vertex:Il,background_vert:Ll,background_frag:Dl,backgroundCube_vert:Nl,backgroundCube_frag:Ol,cube_vert:Ul,cube_frag:Fl,depth_vert:kl,depth_frag:Bl,distance_vert:zl,distance_frag:Vl,equirect_vert:Gl,equirect_frag:Hl,linedashed_vert:Wl,linedashed_frag:Xl,meshbasic_vert:ql,meshbasic_frag:Yl,meshlambert_vert:Zl,meshlambert_frag:Jl,meshmatcap_vert:Kl,meshmatcap_frag:$l,meshnormal_vert:jl,meshnormal_frag:Ql,meshphong_vert:eu,meshphong_frag:tu,meshphysical_vert:nu,meshphysical_frag:iu,meshtoon_vert:su,meshtoon_frag:ru,points_vert:ou,points_frag:au,shadow_vert:cu,shadow_frag:lu,sprite_vert:uu,sprite_frag:hu},K={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Hr={basic:{uniforms:tt([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:tt([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:tt([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:tt([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:tt([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:tt([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:tt([K.points,K.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:tt([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:tt([K.common,K.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:tt([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:tt([K.sprite,K.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:tt([K.common,K.displacementmap,{referencePosition:{value:new Oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:tt([K.lights,K.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Hr.physical={uniforms:tt([Hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var du=new pe;du.set(-1,0,0,0,1,0,0,0,1);var Jp={[ms]:"LINEAR_TONE_MAPPING",[gs]:"REINHARD_TONE_MAPPING",[bs]:"CINEON_TONE_MAPPING",[_s]:"ACES_FILMIC_TONE_MAPPING",[vs]:"AGX_TONE_MAPPING",[Ms]:"NEUTRAL_TONE_MAPPING",[xs]:"CUSTOM_TONE_MAPPING"};var Kp=new Float32Array(16),$p=new Float32Array(9),jp=new Float32Array(4);var Qp={[ms]:"Linear",[gs]:"Reinhard",[bs]:"Cineon",[_s]:"ACESFilmic",[vs]:"AgX",[Ms]:"Neutral",[xs]:"Custom"};var e0={[Pr]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};var t0={[Nr]:"ENVMAP_MODE_REFRACTION"};var n0={[Rr]:"ENVMAP_BLENDING_MULTIPLY",[Ir]:"ENVMAP_BLENDING_MIX",[Lr]:"ENVMAP_BLENDING_ADD"};var fu=new pe;fu.set(-1,0,0,0,1,0,0,0,1);var i0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Zt=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Es=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],vt=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],qr=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Ps=n=>Math.sqrt(qr(n,n)),pu=n=>{let e=Ps(n)||1;return vt(n,1/e)},Xr=(n,e,t)=>[z(n[0],e[0],t),z(n[1],e[1],t),z(n[2],e[2],t)];var mu=(n,e,t)=>{let i=t.R,s=t.hy;switch(n){case"rosto":return[e*.62*i,s+.3*i,.55*i];case"olhos":return[e*.3*i,s+.22*i,.95*i];case"boca":return[e*.16*i,s+.56*i,.98*i];case"queixo":return[e*.05*i,s+1.08*i,.6*i];case"testa":return[e*.2*i,s-.5*i,.85*i];case"cabeca":return[e*.72*i,s-.72*i,-.05*i];case"nuca":return[e*.35*i,s-.05*i,-.98*i];case"orelha":return[e*1.02*i,s+.05*i,0];case"peito":return[e*10,t.shY+64,70];case"coracao":return[-e*34,t.shY+70,72];case"barriga":return[e*36,t.waistY-6,70];case"quadril":return[e*(t.HW+4),t.hipY-22,6];case"bolso":return[e*(t.HW-6),t.hipY+30,34];case"frente":return[e*26,t.shY+104,120];case"costas":return[e*20,t.waistY+16,-74];case"ombroOposto":return[-e*t.ombroX*.9,t.shY+26,52]}},gu=(n,e)=>{switch(n){case"cabeca":case"nuca":case"orelha":return[e,.15,-.35];case"testa":case"olhos":case"rosto":case"boca":case"queixo":return[e*.3,1,.55];case"quadril":case"costas":return[e,.35,-.6];case"coracao":case"ombroOposto":return[e*.5,1,.2];default:return[e*.65,1,-.45]}},Cs=(n,e,t,i,s)=>{let r=Es(e,n),o=Ps(r),a=$(o,Math.abs(t-i)+1,(t+i)*.995),c=o>1e-6?vt(r,1/o):[0,1,0],l=(t*t-i*i+a*a)/(2*a),d=Math.sqrt(Math.max(0,t*t-l*l)),f=Es(s,vt(c,qr(s,c)));Ps(f)<1e-6&&(f=[0,0,1]),f=pu(f);let h=Zt(Zt(n,vt(c,l)),vt(f,d)),u=Zt(n,vt(c,a));return{E:h,W:u}},oi=(n,e,t)=>[n*Math.sin(ne(e))*Math.cos(ne(t)),Math.cos(ne(e))*Math.cos(ne(t)),Math.sin(ne(t))],Ts=(n,e)=>{let t=Math.cos(e.psi),i=Math.sin(e.psi);return{p:[e.eixo(n[1])+n[0]*t+n[2]*i,n[1]],d:-n[0]*i+n[2]*t}},Yr=(n,e,t,i,s,r)=>{let o=[n*r.ombroX,r.ombroY,r.ombroZ],a=t??[0,0];if(!t){let m=oi(n,e[0],0),b=oi(n,e[0]+e[1],0),g=Zt(Zt(o,vt(m,r.braco)),vt(b,r.antebraco));g[1]>r.shY-20&&g[1]<r.hipY+40&&Math.abs(g[0])<r.ombroX+4&&e[1]<-30&&(a=[26,6])}let c=oi(n,e[0],a[0]),l=oi(n,e[0]+e[1],a[1]),d=Zt(o,vt(c,r.braco)),f=Zt(d,vt(l,r.antebraco));if(i&&s>.001){let m=mu(i.em,n,r),b=[m[0]+n*(i.dx??0),m[1]+(i.dy??0),m[2]+(i.dz??0)],g=Cs(o,Xr(f,b,$(s,0,1)),r.braco,r.antebraco,Xr(Es(d,o),vt(gu(i.em,n),60),$(s,0,1)));d=g.E,f=g.W}let h=Ts(o,r),u=Ts(d,r),p=Ts(f,r);return{S:h.p,E:u.p,W:p.p,dS:h.d,dE:u.d,dW:p.d,S3:o,E3:d,W3:f}},Zr=(n,e,t,i,s)=>{let a=Math.hypot(n.W[0]-s[0],n.W[1]-s[1])<i.R*1.4&&(n.dW>.18*i.R||n.W[1]<i.hy-.78*i.R),c=e!==t?n.dE<-60?0:1:Math.max(n.dE,n.dS)>-26?1:0,l=a?2:e!==t?n.dW<-40?0:1:n.dW>-26||n.dE>-6?1:0;return{cima:c,baixo:l}};var Pe=.00205;var ai={x:0,y:0,z:0,giro:0,torcao:0,frente:0,lado:0,cabGiro:0,cabFrente:0,cabLado:0,lx:24,ly:-274,lz:18,rx:24,ry:-274,rz:18,lPunho:.3,rPunho:.3,lPalma:0,rPalma:0,lAponta:0,rAponta:0,lTam:1,rTam:1,lQuebra:0,rQuebra:0,peL:0,peR:0,lAbre:46,rAbre:46,lFrente:0,rFrente:0,lSobe:0,rSobe:0,pisca:0,olho:1,olhaX:0,olhaY:0,sobrDentro:0,sobrFora:0,sobrSobe:-3,sorriso:.6,boca:0,dentes:0},Jt=n=>n*n*(3-2*n);var kt=n=>{let e=[...n].sort((s,r)=>s[0]-r[0]||s[1]-r[1]),t=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),i=s=>{let r=[];for(let o of s){for(;r.length>1&&t(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return r.pop(),r};return[...i(e),...i(e.reverse())]},Kt=(n,e,t,i,s=28)=>Array.from({length:s},(r,o)=>[n+Math.cos(o/s*2*Math.PI)*t,e+Math.sin(o/s*2*Math.PI)*i]);var bu=(n,e)=>{let t=Math.abs(n),i=(s,r)=>r*(1-Math.abs((n/s%2+2)%2-1));return e==="cachos"?t<52?30:t<78?z(30,-6,Jt((t-52)/26)):t<112?z(-6,-36,Jt((t-92)/20<0?0:(t-92)/20)):-40:e==="coque"?t<60?z(40,26,(t/60)**2):t<84?z(26,-6,Jt((t-60)/24)):t<104?-4:t<124?z(-4,-34,Jt((t-104)/20)):-36:t<58?27+i(17,11):t<70?z(27,-4,Jt((t-58)/12)):t<84?z(-4,-22,(t-70)/14):t<100?z(-22,-6,Jt((t-84)/16)):t<116?z(-6,-44,Jt((t-100)/16)):-46-i(13,8)},d0=(()=>{let e=[];for(let t=0;t<135;t++){let i=1-(t+.5)/135*2,s=t*137.508%360-180,r=Math.asin(i)*180/Math.PI,o=Math.abs(Math.sin(t*12.9898)*43758.5453)%1;r>=bu(s,"cachos")+(Math.abs(s)<60?13:5)&&e.push({la:r,lo:s,r:15.5+4.5*o,v:o*360})}return e})();var $t=(n=0,e=0,t=0)=>new Oe(n,e,t);var ot=(n,e)=>{let t=Math.cos(n.luz),i=Math.sin(n.luz),s=[],r=[],o=[];for(let a of e){let c=a.map(([l,d])=>[n.pj(l),d]);for(let l=0;l<c.length-1;l++){let d=(f,h)=>kt([c[l],c[l+1]].flatMap(([u,p])=>Kt(u.x+t*h*p*u.k,u.y+i*h*p*u.k,p*f*u.k,p*f*u.k,18)));s.push(d(1,0)),r.push(d(.9,.34)),o.push(d(.34,.52))}}return{pol:s,claro:r,brilho:o}},Mt=n=>{let e=new Path2D;for(let t of n)t.forEach(([i,s],r)=>r?e.lineTo(i,s):e.moveTo(i,s)),e.closePath();return e},Rt=(n,e,t,i,s)=>{let r=n.g.createRadialGradient(e.x,e.y,t*e.k,e.x,e.y,i*e.k);return r.addColorStop(0,s+"00"),r.addColorStop(1,s+"ff"),r},Ct=(n,e,t={})=>{let{g:i,K:s}=n,r=(t.fio??2.6)*s,o=Mt(e.flatMap(a=>a.pol));i.save(),i.lineJoin="round",i.lineCap="round",t.sombra!==!1&&(i.save(),i.shadowColor="rgba(14,10,30,0.34)",i.shadowBlur=11,i.shadowOffsetY=6,i.fillStyle=Fe(e[0].cor),i.fill(o),i.restore());for(let a of e)i.strokeStyle=a.fio0??(t.parte?a.some:void 0)??Fe(a.cor),i.lineWidth=r*2,i.stroke(Mt(a.pol));e.sort((a,c)=>c.d-a.d).forEach((a,c)=>{let l=Mt(a.pol);c&&(i.strokeStyle=a.some??Fe(a.cor),i.lineWidth=r*1.7*(a.fio??1),i.stroke(l)),i.fillStyle=st(a.cor),i.fill(l),i.save(),i.clip(l),i.fillStyle=a.cor,i.fill(Mt(a.claro)),i.globalAlpha=.2,i.fillStyle=ze(a.cor,"#fff3df",.75),i.fill(Mt(a.brilho)),i.globalAlpha=1,i.fillStyle=rn(i),i.fill(l),a.enfeite?.(),i.restore(),a.depois?.()}),i.restore()},mn=(n,e,t)=>{let i=ot(n,[e]),s=ot(n,[t]);return{pol:i.pol,claro:[...i.claro,...s.claro],brilho:[...i.brilho,...s.brilho]}},j=(n,e,t,i,s=0)=>{let r=n.clone().lerp(e,t);return i?r.addScaledVector(i,s*Pe):r},Le=(n,e)=>{let t=n.pj(e);return[t.x,t.y]},_u=[39,43,40,32],Rs=(n,e,t,i,s,r,o,a,c={})=>{let l=e.anat.musculo??.4,d=s?1:-1,f=e.anat.fem?.88:1,h=i.ombro[s],u=i.cotovelo[s],p=i.punho[s],m=(s?t.rTam:t.lTam)*(e.anat.fem?1:1.06),b=u.clone().sub(h.clone().lerp(p,.5));b.lengthSq()<1e-7&&b.copy(i.peito.Z).negate(),b.normalize();let g=(m-1)*.5+1,_=n.pj(h).d,v=n.pj(u).d,F=n.pj(p).d,R=n.cor(r,(_+v)/2,!o),V=n.cor(r,(v+F)/2,!o),I=Fe(V),w=(he,ge)=>(he+ge*l)*f,O=[o?[j(h,u,0),w(22,8)]:[j(h,u,.1),w(18,6)],[j(h,u,.2,b,1),w(23,8)],[j(h,u,.48,b,-3*l),w(20,8)],[j(h,u,.78),w(16.5,4)],[u.clone(),w(16,2.5)]],Y=[[u.clone(),w(16,2.5)],[j(u,p,.16,b,2.5),w(18.5,5)],[j(u,p,.34,b,2),w(18.5,5.5)],[j(u,p,.6),w(15.5,3)*z(1,g,.5)],[j(u,p,.86),w(12.2,1.4)*g],[p.clone(),w(11.8,1)*g]],ee=s?t.rPalma:t.lPalma,A=$(s?t.rPunho:t.lPunho,0,1.1)**1.4,E=s?t.rAponta:t.lAponta,L=ne(s?t.rQuebra:t.lQuebra),U=p.clone().sub(u).normalize(),de=c.n?c.n.clone():$t().addScaledVector(i.peito.X,-d*(1-ee)).addScaledVector(i.peito.Y,-ee).addScaledVector(i.peito.Z,-.12*(1-ee));de.addScaledVector(U,-de.dot(U)).normalize();let we=U.clone().multiplyScalar(Math.cos(L)).addScaledVector(de,Math.sin(L)),ie=de.clone().multiplyScalar(Math.cos(L)).addScaledVector(U,-Math.sin(L)),De=we.clone().cross(ie).multiplyScalar(-d),ce=(he,ge,Te)=>p.clone().addScaledVector(we,he*m*Pe).addScaledVector(De,ge*m*Pe).addScaledVector(ie,Te*m*Pe),oe=he=>he*m,Je=[p.clone(),w(11.8,1)*g],xe=[[Je,[ce(13,7,0),oe(10.5)],[ce(38,13.5,0),oe(8.4)]],[Je,[ce(13,-7,0),oe(10.5)],[ce(36,-13.5,0),oe(8)]],[[ce(13,7,0),oe(10.5)],[ce(13,-7,0),oe(10.5)]],[[ce(24,8,0),oe(9.5)],[ce(24,-8,0),oe(9.5)]],[[ce(38,13.5,0),oe(8.4)],[ce(39,4,-1),oe(8.6)],[ce(36,-13.5,0),oe(8)]],[[ce(8,8,3),oe(9)],[ce(22,14,5),oe(9.5)]]],Ne=n.pj(ce(38,0,0)),Me=n.pj(u),Se=Math.hypot(Ne.x-Me.x,Ne.y-Me.y)/n.K,We=n.g.createLinearGradient(Me.x,Me.y,Ne.x+.01,Ne.y+.01);We.addColorStop(0,I+"00"),We.addColorStop(.24,I+"ff"),We.addColorStop(.86,I+"ff"),We.addColorStop(1,I+Math.round(255*$(1.5-Se/70,0,1)).toString(16).padStart(2,"0"));let at=ie.dot(n.olho.clone().sub(p).normalize())<0,be=(he,ge)=>{n.g.save(),n.g.globalAlpha=he,ge(),n.g.restore()},me=$((h.distanceTo(p)/(h.distanceTo(u)+u.distanceTo(p)||1)-.88)*9,0,1),_e=he=>{n.g.save(),n.g.shadowColor="#ffcf4a",n.g.shadowBlur=12*n.K,M(n.p,he.map(ge=>Le(n,ge)),3.5*n.K,"#ffcf4a"),n.g.restore()},Be=[{d:(_+v)/2,cor:R,...mn(n,O,[Y[0],Y[1]]),depois:a,fio0:c.solto?(()=>{let he=n.pj(h),ge=n.pj(j(h,u,.5)),Te=n.g.createLinearGradient(he.x,he.y,ge.x+.01,ge.y);return Te.addColorStop(0,Fe(R)+"00"),Te.addColorStop(.45,Fe(R)+"00"),Te.addColorStop(.9,Fe(R)+"ff"),Te})():void 0,some:Rt(n,n.pj(u),14+12*me,30+26*me,Fe(R)),enfeite:()=>{o&&_e([j(h,u,.16),j(h,u,.86)]),l>.3&&!o&&be(.5*l,()=>M(n.p,[Le(n,j(h,u,.3,b,8)),Le(n,j(h,u,.62,b,13))],2.6*n.K,Fe(R)))}},{d:(v+Math.min(F,Ne.d))/2,cor:V,...(()=>{let he=ot(n,[Y,...xe]),ge=ot(n,[[O[3],O[4]]]);return{pol:he.pol,claro:[...he.claro,...ge.claro],brilho:[...he.brilho,...ge.brilho]}})(),some:We,enfeite:()=>{if(o&&_e([j(u,p,.14),j(u,p,.84)]),l>.3&&!o&&be(.45*l,()=>M(n.p,[Le(n,j(u,p,.14,b,-5)),Le(n,j(u,p,.32,b,-2)),Le(n,j(u,p,.5,b,1))],2.4*n.K,I)),at)for(let he of[9.2,0,-9])M(n.p,[Le(n,ce(40,he,-6)),Le(n,ce(33,he*.96,-7))],2*n.K*m,st(V));else M(n.p,[Le(n,ce(34,6,8)),Le(n,ce(22,1,9)),Le(n,ce(10,3,9))],2*n.K*m,st(V))}}];for(let he=0;he<4;he++){let ge=he?A:A*(1-E),Te=13.8-he*9.2,fe=ne(Te/13.8*11*(1-ge)),lt=_u[he],vi=we.clone().multiplyScalar(Math.cos(fe)).addScaledVector(De,Math.sin(fe)),Qt=ne(z(7+he*3,80,ge)),Mn=Qt+ne(z(12+he*3,106,ge)),Mi=Mn+ne(z(8,62,ge)),Ue=(N,W,Z)=>N.clone().addScaledVector(vi,Math.cos(W)*Z*m*Pe).addScaledVector(ie,Math.sin(W)*Z*m*Pe),et=ce(he===3?35:38.5,Te,0),en=Ue(et,Qt,lt*.45),G=Ue(en,Mn,lt*.31),x=Ue(G,Mi,lt*.2),T=he===3?.88:1;Be.push({d:(n.pj(en).d+n.pj(G).d)/2-.003,cor:V,fio:.62,...ot(n,[[[et,oe(7.4*T)],[en,oe(6.9*T)],[G,oe(6.1*T)],[x,oe(5*T)]]]),some:ge>.6?void 0:Rt(n,n.pj(et),5*m,15*m,I)})}let Ae=(he,ge)=>ce(z(he[0],ge[0],A),z(he[1],ge[1],A),z(he[2],ge[2],A)),Ke=Ae([23,22,8],[21,21,14]),nt=Ae([37,29,10],[33,11,24]),vn=Ae([48,31,10],[35,-3,25]);return Be.push({d:n.pj(nt).d-.006,cor:V,fio:.75,...ot(n,[[[ce(11,11,5),oe(9.2)],[Ke,oe(8.2)],[nt,oe(7.2)],[vn,oe(5.8)]]]),some:Rt(n,n.pj(ce(12,11,5)),9*m,19*m,I)}),{d:Math.min((_+v)/2,(v+F)/2,Ne.d+.02),dBraco:(_+v)/2,pinta:(he=0)=>Ct(n,he===1?Be.slice(0,1):he===2?Be.slice(1):Be,{parte:he>0})}},Jr=(n,e,t)=>{let i=n.anat.musculo??.4,s=n.anat.fem?.86:1,r=e.ombro[t],o=e.cotovelo[t],a=t?1:-1;return[[r.clone().addScaledVector(e.peito.X,-a*12*Pe).addScaledVector(e.peito.Y,-4*Pe),(27+6*i)*s],[j(r,o,.12),(27+8*i)*s],[j(r,o,.3),(26.5+8*i)*s],[j(r,o,.5),(26+7*i)*s]]},Is=(n,e,t,i)=>{let s=e.anat.musculo??.4,r=e.anat.fem?.88:1,o=t.ombro[i],a=t.cotovelo[i],c=Jr(e,t,i),l=n.pj(o),d=n.cor(e.shirt,(l.d+n.pj(a).d)/2),f=a.clone().sub(o).normalize(),{g:h,K:u}=n,p=o.clone().addScaledVector(t.peito.X,(i?-1:1)*34*Pe),m=n.pj(o.clone().addScaledVector(t.peito.X,(i?-1:1)*26*Pe).addScaledVector(t.peito.Y,10*Pe)),b=j(o,a,.54),g=f.clone().cross(Math.abs(f.y)<.9?$t(0,1):$t(1)).normalize(),_=f.clone().cross(g),v=c[3][1]+1,F=n.olho.clone().sub(b).normalize(),R=Math.atan2(F.dot(_),F.dot(g)),V=E=>Le(n,b.clone().addScaledVector(g,Math.cos(E)*v*Pe).addScaledVector(_,Math.sin(E)*v*Pe)),I=Array.from({length:26},(E,L)=>V(L/26*Math.PI*2)),w=F.dot(f)>.02,O=ot(n,[c.slice(0,3)]),Y=ot(n,[[[p,c[0][1]],c[0]],c.slice(2)]),ee=n.pj(c[2][0]),A=Mt([...O.pol,kt([...Kt(ee.x,ee.y,c[2][1]*ee.k,c[2][1]*ee.k,18),...I])]);if(h.save(),h.lineJoin="round",h.strokeStyle=Rt(n,m,40,68,Fe(d)),h.lineWidth=4.6*u,h.stroke(A),h.fillStyle=st(d),h.fill(A),h.clip(A),h.fillStyle=d,h.fill(Mt([...O.claro,...Y.claro])),h.fillStyle=rn(h),h.fill(A),w||M(n.p,Array.from({length:19},(E,L)=>V(R+(L/9-1)*1.5)),2.2*u,Fe(d)),h.restore(),w){let E=Mt([I]);h.save(),h.strokeStyle=Fe(d),h.lineWidth=2.2*u,h.fillStyle=H(st(d),[.7,.7,.76]),h.fill(E),h.stroke(E),h.restore();let L=n.cor(e.skin,(l.d+n.pj(a).d)/2,!0);Ct(n,[{d:0,cor:L,...ot(n,[[[j(o,a,.52),(19.5+7*s)*r],[j(o,a,.78),(16.5+4*s)*r],[a.clone(),(16+2.5*s)*r]]])}],{sombra:!1})}},Ls=(n,e,t,i,s)=>{let r=e.anat.musculo??.4,o=i.quadril[s],a=i.joelho[s],c=i.torn[s],l=!!(e.shorts||e.skirt),d=n.pj(o).d,f=n.pj(a).d,h=n.pj(c).d,u=o.clone().lerp(c,.5).sub(a);u.length()<.02&&u.copy(i.bacia.Z).negate(),u.normalize();let p=l?n.cor(e.skin,(d+f)/2,!0):n.cor(e.pants,(d+f)/2),m=l?n.cor(e.skin,(f+h)/2,!0):n.cor(e.pants,(f+h)/2),b=l?[[o.clone(),33+5*r],[j(o,a,.3),32+6*r],[j(o,a,.72),24+4*r],[a.clone(),20+2*r]]:[[o.clone(),38+4*r],[j(o,a,.28),38+6*r],[j(o,a,.7),31+4*r],[a.clone(),27+2*r]],g=l?[[a.clone(),20+2*r],[j(a,c,.26,u,5),20+5*r],[j(a,c,.45,u,4),18+4*r],[j(a,c,.78),12.5+r],[c.clone(),12]]:[[a.clone(),27+2*r],[j(a,c,.28,u,5),27+5*r],[j(a,c,.6,u,2),24+2*r],[j(a,c,.9),21+r]],_=(be,me,_e,Be)=>{n.g.fillStyle=Be,n.g.beginPath(),[be,me,_e].forEach((Ae,Ke)=>{let nt=Le(n,Ae);Ke?n.g.lineTo(...nt):n.g.moveTo(...nt)}),n.g.fill()},v=$((1-o.distanceTo(c)/Math.max(1e-6,o.distanceTo(a)+a.distanceTo(c)))*5,0,1),F=1-v,R=i.bacia.X,V=st(p),I=st(m),w=s?-1:1,O=[{d:(d+f)/2,cor:p,...mn(n,b,[g[0],g[1]]),some:Rt(n,n.pj(a),24+14*F,40+34*F,Fe(p)),enfeite:()=>{l||(v>.1&&(_(j(o,a,1,u,30),j(o,a,.7+.12*F,u,34),j(o,a,.9,u,18-26*v),V),_(j(o,a,.8,u,34),j(o,a,.6,u,38),j(o,a,.74,u,24-18*v),V)),_(j(o,a,.02,R,w*36),j(o,a,.17,R,w*38),j(o,a,.05,R,w*14),V))}},{d:(f+h)/2,cor:m,...mn(n,g,[b[2],b[3]]),some:Rt(n,n.pj(a),24+14*F,40+34*F,Fe(m)),enfeite:()=>{if(l){r>.3&&(n.g.save(),n.g.globalAlpha=.4*r,M(n.p,[Le(n,j(a,c,.2,u,-4)),Le(n,j(a,c,.5,u,2))],2.4*n.K,Fe(m)),n.g.restore());return}v>.1&&_(j(a,c,.02,u,30),j(a,c,.2,u,32),j(a,c,.08,u,16-22*v),I),_(j(a,c,.92,R,w*26),j(a,c,.78,R,w*26),j(a,c,.87,R,w*4),I),_(j(a,c,.82,R,-w*26),j(a,c,.7,R,-w*26),j(a,c,.77,R,-w*8),I)}}],Y=ne(s?t.peR:t.peL),ee=$(Math.max(s?t.rSobe:t.lSobe,t.y-10)/90,0,1),A=$t(Math.sin(Y),0,Math.cos(Y)),E=c.clone().sub(a).normalize();A.lerp(E.addScaledVector(A,.75).normalize(),ee*.85).normalize();let L=$t(Math.cos(Y),0,-Math.sin(Y)),U=A.clone().cross(L).normalize(),de=n.olho.clone().sub(c).normalize(),we=(be,me,_e)=>c.clone().addScaledVector(L,be*Pe).addScaledVector(U,me*Pe).addScaledVector(A,_e*Pe),ie=be=>Array.from({length:24},(me,_e)=>{let Be=_e/24*Math.PI*2,Ae=Math.cos(Be);return Le(n,we(Math.sin(Be)*(Ae>0?29:23),be-30,22+Ae*51))}),De=n.cor(e.chinelo?e.shoes:e.sole,h),ce=n.cor(e.shoes,h),oe=n.cor(e.skin,h,!0),Je=U.dot(de)<-.1,xe=(be,me,_e)=>{let Be=Mt([kt([...ie(be),...ie(me)])]),Ae=n.g;Ae.save(),Ae.lineJoin="round",Ae.strokeStyle=Fe(_e),Ae.lineWidth=5*n.K,Ae.stroke(Be),Ae.fillStyle=Je?_e:st(_e),Ae.fill(Be),Je||(Ae.fillStyle=_e,Ae.fill(Mt([ie(me)]))),Ae.restore()},Ne=s?-1:1,Me=(be,me,_e,Be)=>[we(be*Ne,me,_e),Be],Se=()=>({d:0,cor:oe,...ot(n,[[Me(0,4,0,13),Me(0,-13,-12,15)],[Me(0,4,0,13),Me(0,-7,20,13.5),Me(7,-15,46,10),Me(9,-20,66,7.5)],[Me(0,-13,-12,15),Me(-8,-19,42,9.5),Me(-11,-22,56,6)],[Me(7,-15,46,10),Me(-8,-19,42,9.5)],[Me(9,-20,66,7.5),Me(-11,-22,56,6)]]),enfeite:()=>{for(let[be,me]of[[3,62],[-3,60],[-8,57]])M(n.p,[Le(n,we(be*Ne,-12,me-6)),Le(n,we(be*Ne*1.1,-20,me+8))],2*n.K,st(oe))}}),We=()=>{if(e.chinelo){let be=e.descalco===s;if(be||xe(0,9,De),Je&&!be||(Ct(n,[Se()],{sombra:!1}),be||A.clone().addScaledVector(U,.5).dot(de)<-.2))return;for(let me of[-25,25])M(n.p,[Le(n,we(me,-18,16)),Le(n,we(me*.5,2,34)),Le(n,we(4*Ne,-8,55))],6.5*n.K,ce);return}xe(0,9,De),!Je&&Ct(n,[{d:0,cor:ce,...ot(n,[[Me(0,5,-2,19),Me(0,-9,-10,20)],[Me(0,5,-2,19),Me(0,-7,26,17),Me(0,-13,48,16),Me(0,-16,59,13)],[Me(0,-9,-10,20),Me(0,-13,48,16)]]),enfeite:()=>{for(let be of[14,25,36])M(n.p,[Le(n,we(-9,15-be*.42,be)),Le(n,we(9,15-be*.42,be))],3*n.K,"#f4f1ea")}}],{sombra:!1})},at=n.pj(we(0,0,30)).d<h-.07&&h<f-.1;return{d:Math.min((d+f)/2,(f+h)/2),frente:$((d-Math.min(f,h))/.3,0,1)*$((a.y-o.y+.24)/.2,0,1),pinta:()=>{if(at||We(),Ct(n,O),at&&We(),e.shorts&&!e.skirt){let be=ot(n,[[[o.clone(),38+4*r],[j(o,a,.3),38+6*r]]]),me=a.clone().sub(o).normalize(),_e=me.clone().cross(Math.abs(me.y)<.9?$t(0,1):$t(1)).normalize(),Be=me.clone().cross(_e),Ae=j(o,a,.72),Ke=n.pj(j(o,a,.3)),nt=39+4*r,vn=Array.from({length:26},(fe,lt)=>Le(n,Ae.clone().addScaledVector(_e,Math.cos(lt/26*Math.PI*2)*nt*Pe).addScaledVector(Be,Math.sin(lt/26*Math.PI*2)*nt*Pe))),he=kt([...Kt(Ke.x,Ke.y,(38+6*r)*Ke.k,(38+6*r)*Ke.k,18),...vn]),ge=Math.cos(n.luz)*11*n.K,Te=Math.sin(n.luz)*5*n.K;Ct(n,[{d:0,cor:n.cor(e.pants,(d+f)/2),pol:[...be.pol,he],claro:[...be.claro,he.map(([fe,lt])=>[fe+ge,lt+Te])],brilho:[]}],{sombra:!1})}}}},Ds=n=>{let e=n.musculo??.4,t=[[14,74,50,0],[40,68+2*e,49,0],[68,65+3*e,47,1],[96,71+7*e,49,3],[126,82+11*e,52,5],[158,92+14*e,55+3*e,6],[190,97+14*e,54+3*e,4],[212,93+11*e,48,0],[230,74+8*e,42,-3],[242,52+8*e,37,-4],[249,38+4*e,31,-4]];return n.fem?t.map(([i,s,r,o])=>[i,s*(i<30?1.06:i<110?.9:.87),r*(i>140&&i<195?1.12:.95),o+(i>140&&i<195?5:0)]):t},Ns=(n,e,t,i,s,r,o,a=!1)=>{let{g:c,K:l}=n,d=e.shirt,f=st(d),h=(a?[]:[0,1]).map(I=>ot(n,[Jr(e,i,I)])),u=e.anat.musculo??.4,p=I=>{let w=0;return I.forEach((O,Y)=>{let ee=I[(Y+1)%I.length];w+=O[0]*ee[1]-ee[0]*O[1]}),w<0?[...I].reverse():I},m=Mt([p(s),...h.flatMap(I=>I.pol.slice(0,1).map(p))]);c.save(),c.lineJoin="round",c.save(),c.shadowColor="rgba(14,10,30,0.34)",c.shadowBlur=12,c.shadowOffsetY=6,c.strokeStyle=Fe(d),c.lineWidth=5.2*l,c.stroke(m),c.restore(),c.fillStyle=f,c.fill(m),c.clip(m),c.save(),c.translate(Math.cos(n.luz)*22*l,Math.sin(n.luz)*13*l),c.fillStyle=d,c.fill(m),c.restore();let b=(I,w)=>{c.save(),c.globalAlpha=w,c.fillStyle=f,c.beginPath(),I.forEach((O,Y)=>{let ee=Le(n,r(...O));Y?c.lineTo(...ee):c.moveTo(...ee)}),c.closePath(),c.fill(),c.restore()},g=(I,w,O,Y)=>{c.save(),c.globalAlpha=Y,M(n.p,I.map(ee=>Le(n,r(...ee))),w*l,O),c.restore()},_=$(o*1.6,0,1),v=$(-o*1.6,0,1);if(_>.05){for(let w of[-1,1])b([[176,w*10,56],[168,w*44,50],[178,w*84,24],[160,w*76,30],[154,w*46,48],[162,w*18,54]],_*(.12+.6*u*u)),b([[78,w*70,14],[62,w*24,48],[54,w*70,14]],_*.5),b([[46,w*72,14],[36,w*36,46],[26,w*76,12]],_*.45);g([[206,0,46],[170,0,56]],2.6,Fe(d),_*.5*u)}if(v>.05){for(let w of[-1,1])b([[204,w*30,-50],[172,w*26,-52],[148,w*56,-42],[166,w*48,-48]],v*.75),b([[78,w*70,-14],[64,w*18,-50],[50,w*70,-14]],v*.7);g([[190,0,-50],[120,0,-50],[50,0,-50]],3,f,v*.7)}let F=$(Math.abs(t.torcao)/45,0,1),R=Math.sign(t.torcao),V=o>0?1:-1;if(F>.1)for(let I of[0,1,2])b([[64+I*24,-R*V*66,24*V],[92+I*28,R*V*10,52*V],[72+I*25,-R*V*60,28*V]],F*.9);c.fillStyle=rn(c),c.fill(m),c.restore()},Os=(n,e,t,i,s,r)=>{let o=e.anat.musculo??.4,a=e.anat.fem?.84:1,c=(b,g,_)=>t.cabeca.o.clone().addScaledVector(t.cabeca.X,b*Pe).addScaledVector(t.cabeca.Y,g*Pe).addScaledVector(t.cabeca.Z,_*Pe),l=e.skin,d=i(240,0,-2),f=c(0,-34,-10),h=[d.clone().lerp(f,.5),(23+5*o)*a],u=ot(n,[[h,[f,(22+4*o)*a]]]),p=n.pj(h[0]),m=kt([...r,...Kt(p.x,p.y,h[1]*p.k,h[1]*p.k,18)]);Ct(n,[{d:0,cor:l,pol:[m,...u.pol],claro:[m,...u.claro],brilho:u.brilho,enfeite:()=>{let b=n.pj(c(0,-36,16));if(n.g.fillStyle=st(l),n.g.beginPath(),n.g.ellipse(b.x,b.y,46*b.k,38*b.k,0,0,7),n.g.fill(),s>.15)for(let g of[-1,1])M(n.p,[Le(n,c(g*24,-44,2)),Le(n,i(250,g*8,28))],2.6*n.K,Fe(l))}}],{sombra:!1})};var It=(n=0,e=0,t=0)=>new Oe(n,e,t),jt=n=>n*n*(3-2*n),Bt=(n,e={})=>{let t={magro:.15,robusto:.45,musculoso:1,gordo:.2},i={crianca:.05,pre:.15,idoso:.2};return{...n,anat:{musculo:Math.min(t[n.corpo??""]??.4,i[n.idade??""]??1),fem:n.corpo==="gestante",...e}}},Lt=(n,e,t)=>It(n[0]/t*Pe,-n[1]/t*Pe,e/t*Pe),ci=(n,e=0,t=0)=>({g:n.p.g,p:n.p,K:1,luz:n.light,olho:It(0,0,1e4),cor:i=>n.cor(i),pj:i=>({x:i.x/Pe*n.lw,y:-i.y/Pe*n.lw+(i.z/Pe*n.lw-t)*e,k:n.lw,d:-i.z})}),li=n=>{let e=Math.cos(n.psi),t=Math.sin(n.psi),i=n.lean;return{o:It(),X:It(e*Math.cos(i),-e*Math.sin(i),-t),Y:It(Math.sin(i),Math.cos(i),0),Z:It(t,0,e)}},On=(n,e={})=>({...n,...e}),xu={relaxed:{lPunho:.34},open:{lPunho:0},fist:{lPunho:1},hold:{lPunho:.92},point:{lPunho:1,lAponta:1}},vu=(n,e,t,i)=>{let s=e.clone().sub(n).normalize(),r=$(-t*s.dot(i.X)*1.6,0,1),o=jt($((s.y+.35)/.8,0,1)),a=ne(z(-52,78,o)-110*r);return It().addScaledVector(i.X,-t*Math.cos(a)).addScaledVector(i.Y,-.45*(1-Math.abs(s.y))).addScaledVector(i.Z,Math.sin(a))},Mu=(n,e,t,i,s,r,o)=>{let a=[[e.clone(),28+7*r],[j(e,t,.25),28+7*r],[j(e,t,.6),25+5*r],[t.clone(),22+3*r]],c=[[t.clone(),22+3*r],[j(t,i,.25),23.5+5*r],[j(t,i,.6),21+3*r],[j(t,i,.86),18.5+r],[j(t,i,.94),16+r]],l=Fe(s),d=n.pj(e),f=n.pj(t),h=n.g.createLinearGradient(d.x,d.y,f.x+.01,f.y),u=n.pj(t);h.addColorStop(0,l+"00"),h.addColorStop(.16,l+"00"),h.addColorStop(.4,l+"ff");let p=[{d:n.pj(t).d/2+d.d/2,cor:s,...mn(n,a,[c[0],c[1]]),fio0:h,some:Rt(n,u,24,50,l)},{d:(f.d+n.pj(i).d)/2-.001,cor:s,...mn(n,c,[a[2],a[3]]),some:Rt(n,u,24,50,l)}];Ct(n,o===1?p.slice(0,1):o===2?p.slice(1):p,{sombra:!1,parte:o===2})},Kr=(n,e)=>{let t=e.s>0?1:0,i=ci(n),s=li(n),r=e.z??[0,0,16],o=n.L.anat,a=Lt(e.S,r[0],n.lw),c=Lt(e.E,r[1],n.lw),l=Lt(e.W,r[2],n.lw),d=g=>[g,g],f={peito:s,ombro:d(a),cotovelo:d(c),punho:d(l)},h=xu[e.mao],u={...ai,lPunho:h.lPunho,rPunho:h.lPunho,lAponta:h.lAponta??0,rAponta:h.lAponta??0,lQuebra:e.quebra??0,rQuebra:e.quebra??0},p=e.segura?It(0,-.12,-1):vu(c,l,e.s,s);e.quebra&&p.lerp(It(0,-1,0),Math.min(1,Math.abs(e.quebra)/45));let m=!!(n.L.tank||n.L.semCamisa),b=m||e.jaqueta||e.metal?void 0:()=>Is(i,On(n.L),f,t);Rs(i,On(n.L),u,f,t,e.metal?"#8e98a8":n.L.skin,!!e.metal,b,{n:p,solto:!!n.L.semCamisa}).pinta(e.parte),e.jaqueta&&Mu(i,a,c,l,e.jaqueta,o.musculo??.4,e.parte)},$r=(n,e="relaxed",t=0,i=1)=>{let s={relaxed:70,open:83,fist:50,hold:52,point:83}[e],r=Math.abs(ne(t)),o=Math.hypot(n.W[0]-n.E[0],n.W[1]-n.E[1]),a=n.b3?n.b3.dW-n.b3.dE:0,c=z(s,14,Math.sin(Math.min(r,Math.PI/2)))*i*(o/(Math.hypot(o,a)||1));return[n.W[0]+(n.W[0]-n.E[0])/(o||1)*c,n.W[1]+(n.W[1]-n.E[1])/(o||1)*c]},yu=["celular","xicara","copo","garrafa","livro","microfone","folha","lupa","controle","moeda","pao"],jr=n=>{let e=n;if(e.prop&&yu.includes(e.prop)){let O=Math.min(1,Math.abs(e.t)),Y=e.t>=0?1:-1,ee=e.meia+34+(e.cx-e.S[0])*Y,A=(e.W[0]-e.S[0])*Y,E=jt($((O-.3)/.25,0,1));e={...e,W:[A<ee?z(e.W[0],e.S[0]+Y*ee,E):e.W[0],Math.min(e.W[1],e.S[1]+e.a*.84)]}}let t=Math.min(1,Math.abs(e.t)),i=e.t>=0?1:-1,s=e.costas?-1:1,r=e.longe?e.longe===e.s?-1:1:0,o=(e.a+e.b)*.985,a=jt($((e.meia+24-Math.abs(e.W[0]-e.cx))/48,0,1))*(e.W[1]>e.shY-30&&e.W[1]<e.hipY+70?1:0),c=jt($((e.R*1.5-Math.hypot(e.W[0]-e.cab[0],e.W[1]-e.cab[1]))/(e.R*.5),0,1)),l=r*34*t,d=Math.hypot(e.W[0]-e.S[0],e.W[1]-e.S[1]),f=d>o?o/d:1,h=[e.S[0]+(e.W[0]-e.S[0])*f,e.S[1]+(e.W[1]-e.S[1])*f],u=z(s*Math.max(14+80*a,80*c),l+r*12+s*30*c,t),p=Math.sqrt(Math.max(0,o*o-(d*f)**2)),m=l+$(u-l,-p,p),b=jt($((e.shY+30-h[1])/150,0,1)),g=z(.6,1,b),_=z(1,.3,b),v=z(-.5,.25,b),F=[e.s*g*(1-t)+i*v*t,_,s*v*(1-t)+r*g*.6*t],R=Cs([e.S[0],e.S[1],l],[h[0],h[1],m],e.a,e.b,F),V=[R.E[0],R.E[1]],I=(O,Y,ee)=>Math.hypot(Y[0]-O[0],Y[1]-O[1])<5?ee:Math.atan2(Y[0]-O[0],Y[1]-O[1]),w=I(e.S,V,0);return{S0:e.S,E:V,W:h,ua:w,fa:I(V,h,w),b3:{S:e.S,E:V,W:h,dS:l,dE:R.E[2],dW:m,S3:[e.S[0],e.S[1],l],E3:R.E,W3:[h[0],h[1],m]}}},Qr=(n,e,t,i,s,r)=>{let o=n.b3.dW,a=Math.hypot(n.W[0]-s[0],n.W[1]-s[1])<r*1.45;return i?e===t?{cima:0,baixo:0}:{cima:1,baixo:o<-30?0:1}:e===t?o>8?{cima:0,baixo:a?2:1}:{cima:0,baixo:0}:{cima:1,baixo:a?2:1}},eo=["celular","xicara","copo","garrafa","livro","sacola","chaves","caneta","microfone","folha","pao","moeda","guardaChuva","controle","lupa","vassoura"],to=(n,e,t,i,s,r,o,a)=>{let c=X(t,27,i),l=["xicara","copo","garrafa","sacola","chaves","guardaChuva","vassoura"].includes(e),d=i-Math.PI/2;for(;d>Math.PI/2;)d-=Math.PI;for(;d<-Math.PI/2;)d+=Math.PI;let f=$(d,-.6,.6)*.7,h=e==="livro"||e==="folha"?[c[0]+Math.sin(i)*16,c[1]-26]:e==="celular"?[c[0],c[1]-18]:e==="pao"?[c[0],c[1]-6]:c;if(e==="celular"){let p=(g,_)=>[h[0]+(g*Math.cos(f)+_*Math.sin(f))*1.45,h[1]+(_*Math.cos(f)-g*Math.sin(f))*1.45],m=(g,_,v)=>D(g,_,6,6,0,5,v,v+90);P(n,[...m(12,-29,270),...m(12,29,0),...m(-12,29,90),...m(-12,-29,180)].map(([g,_])=>p(g,_)),o??"#2b2f3a",r,{rim:3});let b=p(-9,-26);n.poly(D(b[0],b[1],7,7),"#0d1017",0),n.poly(D(b[0],b[1],3,3),"#7fb6e6",0);return}Cn(n,e,X(h,-22,l?0:f),l?0:f,s,r,o,a)},no=(n,e)=>{let t=e.s>0?1:0,i=e.z??[0,0,0],s=n.L.calcado??(n.L.chinelo?"chinelo":"tenis"),r=ci(n,.1,i[2]),o=n.lw,a=[e.A[0],e.chao-34*o],c=f=>[f,f],l={bacia:li(n),quadril:c(Lt(e.H,i[0],o)),joelho:c(Lt(e.K,i[1],o)),torn:c(Lt(a,i[2],o))},d=On(n.L,{skirt:n.L.skirt||n.L.vestido,chinelo:s==="chinelo"||s==="sandalia"||s==="descalco",descalco:s==="descalco"?t:void 0});Ls(r,d,{...ai,peL:e.pe,peR:e.pe,lSobe:e.ar,rSobe:e.ar},l,t).pinta()},io=(n,e)=>n<68?z(e.hw,e.ww,jt($((n-14)/54,0,1))):z(e.ww,e.sw,jt($((n-68)/80,0,1))),so=(n,e)=>(t,i,s)=>{let r=e.hipY-t*e.kT,o=io(t,e),a=Math.cos(n.psi),c=Math.sin(n.psi);return Lt([e.eixo(r)+i*o*a+s*c,r],-i*o*c+s*a,n.lw)},ro=(n,e)=>{let t=Math.cos(n.psi),i=Math.sin(n.psi),s=Ds(n.L.anat).map(([o,a,c,l])=>{let d=e.hipY-o*e.kT,f=e.eixo(d)+l*i,h=Math.hypot(a*io(o,e)*t,c*(n.L.anat.fem&&o>120?.88:1)*z(1,e.ww,.6)*i);return[d,f-h,f+h]}),r=o=>{let a=[];for(let l=0;l<s.length-1;l++){let d=[s[Math.max(0,l-1)],s[l],s[l+1],s[Math.min(s.length-1,l+2)]];for(let f=0;f<5;f++){let h=f/5,u=(p,m,b,g)=>.5*(2*m+(b-p)*h+(2*p-5*m+4*b-g)*h*h+(3*m-p-3*b+g)*h**3);a.push([u(d[0][o],d[1][o],d[2][o],d[3][o]),u(d[0][0],d[1][0],d[2][0],d[3][0])])}}let c=s[s.length-1];return a.push([c[o],c[0]]),a};return[...r(1),...r(2).reverse()]},ui=(n,e,t,i,s,r)=>{let o=c=>Lt(c,0,n.lw),a={peito:li(n),ombro:i.map(o),cotovelo:s.map(o)};Ns(ci(n),On(n.L,{shirt:r}),ai,a,t,so(n,e),Math.cos(n.psi),!0)},oo=(n,e,t,i)=>{let s=li(n),r=so(n,e),o=ci(n),a=o.pj(r(243,0,6)),c=n.L.anat.fem?.88:1,l=37*c*z(1,e.sw,.6)*(1-.16*Math.abs(Math.sin(n.psi))),d=Kt(a.x+Math.sin(n.psi)*5,a.y,l,17,30),f=Lt([t[0],t[1]+i-74*n.lw],0,n.lw);return Os(o,On(n.L),{cabeca:{...s,o:f}},r,Math.cos(n.psi),d),d};var pt="#1b1420",ao="#e9808a",lo=(n,e,t,i,s,r,o)=>{let a=-s,c=t+Math.PI/2*a,l=H(r,[.72,.62,.6]);if(i==="fist"||i==="hold"){let v=Ve([X(e,8,t),X(e,40,t)],[44,48]);P(n,v,r,o,{rim:3.5});for(let R=1;R<4;R++){let V=X(X(e,30,t),(-19+R*10)*a,c);M(n,[V,X(V,12,t)],2.6,l)}let F=X(X(e,14,t),18,c);P(n,Ve([F,X(F,18,t+.9*a)],[15,13]),r,o,{shadow:!1,rim:3});return}let d=i==="open"?.17:.06,f=i==="relaxed"?.3*a:0,h=X(e,42,t),u=[32,36,33,26],p=[Ve([X(e,6,t),h],[38,42])];for(let v=0;v<4;v++){let F=(-13+v*9)*-a,R=X(h,F,c-Math.PI),V=t+(v-1.5)*d*-a,I=i==="point"&&v>0?.42:1,w=X(R,u[v]*.55*I,V),O=X(w,u[v]*.45*I,V+f*(i==="point"&&v===0?0:1));p.push(Ve([R,w,O],[12,11,10]))}let m=n.g;m.save(),m.shadowColor="rgba(14,10,30,0.3)",m.shadowBlur=8,m.shadowOffsetY=4;for(let v of p)n.path(v,!0),m.fillStyle=r,m.fill();m.restore();for(let v of p)n.gradFill(v,r,H(r,[.7,.68,.8]),o,.4);for(let v of p.slice(1))An(n,v,r,o,2.6);An(n,p[0],r,o,3);let b=X(X(e,14,t),16,c),g=X(b,20,t+.7*a),_=X(g,15,t+.25*a);P(n,Ve([b,g,_],[16,13,11]),r,o,{shadow:!1,rim:2.8})},Su=!1;var ks=(n,e,t={})=>{let i=Su&&!e.anat?Bt(e):e;n.g.save(),n.g.translate(300,975),n.g.scale(di,di),n.g.translate(-300,-975);let s=Wt(i.material);try{i.anat&&!i.material?co(n,...wu(i,t)):co(n,i,t)}finally{n.g.restore(),Wt(s)}},zt=n=>[n[1],n[0]],wu=(n,e)=>{let t=$(e.turn??0,-2,2),i=Math.abs(t)>1,s=!e.perfil&&!e.anat&&!e.sentado,r=(i?Math.sign(t)*(2-Math.abs(t)):t)*(s?.62:1);if(!i)return[n,{...e,turn:r,costas:!1}];let o=e.juntas;return[{...n,shirt:n.jacket??n.shirt,print:void 0,tie:void 0,core:void 0,cracha:void 0,corrente:void 0,time:void 0,moletom:void 0,avental:void 0,pochete:void 0,bionic:n.bionic?-n.bionic:void 0},{...e,turn:r,costas:!0,armL:e.armR,armR:e.armL,handL:e.handR,handR:e.handL,legL:e.legR,legR:e.legL,fwdL:e.fwdR,fwdR:e.fwdL,maoL:e.maoR,maoR:e.maoL,maoLk:e.maoRk,maoRk:e.maoLk,pulsoL:e.pulsoR,pulsoR:e.pulsoL,propL:e.propR,propR:e.propL,propCorL:e.propCorR,propCorR:e.propCorL,juntas:o&&(a=>o({...a,ombro:zt(a.ombro),cotovelo:zt(a.cotovelo),punho:zt(a.punho),quadril:zt(a.quadril),joelho:zt(a.joelho),tornozelo:zt(a.tornozelo),ponta:a.ponta&&zt(a.ponta),braco3:a.braco3&&zt(a.braco3)}))}]},Au=n=>{let e={leg:1,torso:1,arm:1,sw:1,ww:1,hw:1,head:1,lw:1,belly:0,preg:!1,lean:0,knee:0},t=i=>{for(let s of Object.keys(i)){let r=i[s];typeof r=="number"?e[s]=s==="belly"||s==="lean"||s==="knee"?e[s]+r:e[s]*r:typeof r=="boolean"&&(e[s]=r)}};switch(n.corpo){case"magro":t({sw:.82,ww:.8,hw:.85,lw:.84});break;case"robusto":t({sw:1.2,ww:1.25,hw:1.15,torso:.93,lw:1.18});break;case"alto":t({leg:1.2,torso:1.06,arm:1.1});break;case"baixo":t({leg:.8,torso:.95,arm:.92});break;case"gordo":t({sw:1.12,ww:1.45,hw:1.3,lw:1.25,belly:1});break;case"musculoso":t({sw:1.35,ww:.95,lw:1.3});break;case"gestante":t({belly:1,preg:!0,lean:-3});break}switch(n.idade){case"crianca":t({leg:.52,torso:.62,arm:.62,sw:.72,ww:.82,hw:.8,head:1.12,lw:.78});break;case"pre":t({leg:.68,torso:.74,arm:.74,sw:.8,ww:.86,hw:.86,head:1.05,lw:.85});break;case"adolescente":t({leg:.92,torso:.9,arm:.93,sw:.86,ww:.9,lw:.86});break;case"idoso":t({leg:.96,torso:.96,lean:9,knee:.12});break}return e},di=.86,Vt=74,co=(n,e,t)=>{let i=$(t.turn??0,-1,1),s=Math.abs(i),r=t.light??ne(-125),o=Au(e),a=o.lw,c=e.anat&&!e.material?e.anat:null;c&&(Wt("anime"),o.head*=c.cabeca??.94,c.fem&&(o.sw*=.9));let l=t.armL??[8,-6],d=t.armR??[8,-6],f=x=>o.knee?[x[0],$(x[1]+o.knee,0,1)]:x,h=f(t.legL??[3,0]),u=f(t.legR??[3,0]),p=Math.sin((t.breathe??0)*Math.PI*2),m=300,b=975+(t.lift??0),g=190*o.leg,_=185*o.leg,v=30,F=x=>(g+_)*(1-.22*x[1])*Math.cos(ne(x[0]))+v,R=$(t.sentado??0,0,1),V=i>=0?1:-1,I=g*(1-s)*.25+4,w=b-v-_*.96,O=z(b-Math.max(F(h),F(u))-12,w-I-12,R),Y=1-.5*s,ee=ne((t.lean??0)+o.lean),A=O-66*o.torso,E=O-240*o.torso+p*2,L=E-34,U=x=>m+Math.sin(ee)*(O-x)+i*10,de=108*o.sw*(1-.42*s),we=64*o.ww*(1-.25*s),ie=80*o.hw*(1-.3*s),De=x=>[U(E)+x*(de-22)*(1-.75*s)+i*8,E+16],ce=x=>[U(O)+x*44*o.hw*Y,O+12],oe=!!t.anat,Je=i>=0?1:-1,xe=!!(c&&t.costas),Ne=xe?-1:1,Me=(xe?i>=0?2-i:-2-i:i)*Math.PI/2,Se=Ne*(oe?i>.15?1:i<-.15?-1:0:i>.15?-1:i<-.15?1:0),We=null,at=(x,T,N)=>Math.hypot(T[0]-x[0],T[1]-x[1])<5?N:Math.atan2(T[0]-x[0],T[1]-x[1]),be=(x,T)=>{if(!oe||!We){let Ee=De(x),J=x*ne(T[0])*(1-.25*s),se=X(Ee,150*o.arm,J),re=J+x*ne(T[1]),qe=X(se,136*o.arm,re);return c?jr({S:Ee,W:qe,s:x,prop:x<0?t.propL:t.propR,t:i,costas:xe,longe:Se,a:150*o.arm,b:136*o.arm,cx:U(qe[1])+i*8,meia:z(we,de,$((A-qe[1])/(A-E),0,1)),shY:E,hipY:O,cab:[U(L)+i*6,L-6-Vt*o.head],R:Vt*o.head}):{S0:Ee,E:se,W:qe,ua:J,fa:re,b3:null}}let N=x<0?t.maoL:t.maoR,W=(x<0?t.maoLk:t.maoRk)??(N?1:0),Z=Yr(x*Ne,T,x<0?t.fwdL:t.fwdR,N,W,We),te=at(Z.S,Z.E,x*ne(T[0])),ae=at(Z.E,Z.W,te+x*ne(T[1]));return{S0:Z.S,E:Z.E,W:Z.W,ua:te,fa:ae,b3:Z}},me=[],_e=(x,T)=>T?Si(x)?wi(x):H(x,[.8,.82,.9]):x,Be=e.jacket??e.shirt,Ae=(x,T,N,W,Z=0)=>{let te=W??be(x,T),{S0:ae,E:Ee,W:J,ua:se,fa:re}=te,qe=x===Se,ut=_e(e.skin,qe),Ce=_e(Be,qe);if(c)return vn(x,N,te,qe,Z);if(e.bionic===x){Z!==1&&Tu(n,ae,Ee,J,se,re,N,x,qe,r,t.blades??0);return}let wt=Xe=>te.b3?[ae[0]+(Ee[0]-ae[0])*Xe/(150*o.arm),ae[1]+(Ee[1]-ae[1])*Xe/(150*o.arm)]:X(ae,Xe,se);if(Z!==1){e.bengala&&x===1&&(M(n,[X(J,20,re),[J[0]+14,b-4]],11,"#6b4a2e"),M(n,[X(J,20,re),[J[0]+14,b-4]],3,"#8a6442"));let Xe=x<0?t.propL:t.propR;if(lo(n,J,re,N,x,ut,r),Xe&&Cn(n,Xe,J,re,x,r,x<0?t.propCorL:t.propCorR,t.fase??0,ut),e.relogio&&x===1&&M(n,[X(X(J,-14,re),19*a,re+Math.PI/2),X(X(J,-14,re),19*a,re-Math.PI/2)],11,e.relogio),e.jacket)P(n,Ve([Ee,X(J,-8,re)],[46*a,40*a]),Ce,r),M(n,[X(X(J,-10,re),20,re+Math.PI/2),X(X(J,-10,re),20,re-Math.PI/2)],5,H(Ce,[.72,.72,.82]));else{let it=Ve([Ee,X(J,-4,re)],[40*a,34*a]);if(P(n,it,ut,r),e.faixasPunho){let le=_e(e.faixasPunho,qe);n.clip(it,()=>{P(n,Ve([X(J,-44,re),X(J,-2,re)],[42*a,38*a]),le,r,{shadow:!1,rim:2});for(let Re of[-14,-26,-38])M(n,[X(X(J,Re,re),22*a,re+Math.PI/2),X(X(J,Re+5,re),22*a,re-Math.PI/2)],2.4,H(le,[.72,.72,.78]))})}if(e.tatuagem&&x===-1){let le=X(Ee,60*o.arm,re);M(n,D(le[0],le[1],9,9,0,5),2.2,"#2b3a5e"),M(n,[X(le,-16,re),X(le,16,re)],1.6,"#2b3a5e")}}}if(Z!==2){if(e.jacket)P(n,Ve([ae,Ee],[54*a,48*a]),Ce,r);else if(P(n,Ve([ae,Ee],[46*a,42*a]),ut,r),!e.tank&&!e.semCamisa){let Xe=Ve([wt(-6),wt(70*o.arm)],[60*a,56*a]);if(P(n,Xe,Ce,r),e.estampa&&n.clip(Xe,()=>gn(n,e.estampa,e.shirt,e.shirt2??"#f8f4ea",ae[1]-60,ae[1]+110)),e.time){let it=wt(62*o.arm);M(n,[X(it,28*a,se+Math.PI/2),X(it,28*a,se-Math.PI/2)],6,e.shirt2??"#ffd400")}}}},Ke=(x=!1)=>({p:n,L:e,light:r,lw:a,psi:Me,lean:ee,cor:T=>_e(T,x)}),nt={hipY:O,kT:o.torso*1.037,eixo:x=>U(x)+i*8,sw:o.sw,ww:o.ww,hw:o.hw},vn=(x,T,N,W,Z)=>{let{E:te,W:ae,ua:Ee,fa:J}=N,se=$((Math.abs(x<0?l[0]:d[0])-40)/110,0,1),re=[N.S0[0]-x*8*se*(1-s),N.S0[1]-14*se],qe=e.bionic===x,ut=qe?Fs:_e(e.skin,W);Z!==1&&e.bengala&&x===1&&(M(n,[X(ae,20,J),[ae[0]+14,b-4]],11,"#6b4a2e"),M(n,[X(ae,20,J),[ae[0]+14,b-4]],3,"#8a6442"));let Ce=x<0?t.propL:t.propR,wt=x<0?t.propCorL:t.propCorR,Xe=Ce&&eo.includes(Ce),it=oe?x*Ne:s>.35?-x*Ne:x*Ne;if(Ce&&Xe&&Z!==1&&to(n,Ce,ae,J,x,r,wt,t.fase??0),Kr(Ke(W),{s:it,S:re,E:te,W:ae,z:N.b3?[N.b3.dS,N.b3.dE,N.b3.dW]:void 0,mao:T,segura:T==="hold",metal:qe,parte:Z,quebra:x<0?t.pulsoL:t.pulsoR,jaqueta:qe?void 0:e.jacket}),Z!==2&&!e.tank&&!e.jacket&&!qe&&!e.semCamisa){let le=Re=>[z(re[0],te[0],Re/(150*o.arm)),z(re[1],te[1],Re/(150*o.arm))];if(e.estampa&&n.clip(Ve([le(2),le(70*o.arm)],[50*a,50*a]),()=>gn(n,e.estampa,e.shirt,e.shirt2??"#f8f4ea",re[1]-60,re[1]+110)),e.time){let Re=le(70*o.arm);M(n,[X(Re,25*a,Ee+Math.PI/2),X(Re,25*a,Ee-Math.PI/2)],6,e.shirt2??"#ffd400")}}if(Z!==1){if(Ce&&!Xe&&Cn(n,Ce,ae,J,x,r,wt,t.fase??0,ut),e.relogio&&x===1&&M(n,[X(X(ae,-10,J),13*a,J+Math.PI/2),X(X(ae,-10,J),13*a,J-Math.PI/2)],10,e.relogio),e.tatuagem&&x===-1&&!e.jacket){let le=X(te,60*o.arm,J);M(n,D(le[0],le[1],9,9,0,5),2.2,"#2b3a5e"),M(n,[X(le,-16,J),X(le,16,J)],1.6,"#2b3a5e")}if(qe&&(t.blades??0)>.02)for(let le of[-1,0,1]){let Re=X(X(ae,-46,J),le*10,J+Math.PI/2),tn=X(Re,50+150*t.blades-Math.abs(le)*24,J);P(n,[X(Re,5,J+Math.PI/2),tn,X(Re,5,J-Math.PI/2)],"#e8eef6",r,{rim:2.5})}}},he=(x,T)=>{let N=ce(x),W=x*ne(T[0]),Z=T[1],te=R===0&&Math.abs(T[0])>44,ae=te?[N[0]+Math.sin(W)*g,N[1]+Math.cos(W)*g]:[N[0]+Math.sin(W)*g*(1-.22*Z)+x*10*Z,N[1]+Math.cos(W)*g*(1-.22*Z)],Ee=W-Math.sign(W||1)*Z*1.85,J=te?[ae[0]+Math.sin(Ee)*_,Math.min(b-v,ae[1]+Math.cos(Ee)*_)]:[ae[0]+Math.sin(W*.4)*_*(1-.22*Z)-x*6*Z,b-v];if(R>0){let le=[N[0]+V*g*.95*s+x*16*(1-s),N[1]+I],Re=[le[0]+V*8*s+x*4*(1-s),b-v];ae[0]=z(ae[0],le[0],R),ae[1]=z(ae[1],le[1],R),J[0]=z(J[0],Re[0],R)}if(!te&&oe&&Z>0&&R<1){let le=(1-R)*s*Z;ae[0]+=Je*g*.42*le-x*10*Z*s,J[0]-=Je*_*.1*le}me[x<0?0:1]={H:N,K:[ae[0],ae[1]],A:[J[0],J[1]]};let se=J[1]+v,re=x===Se,qe=_e(e.pants,re),ut=_e(e.skin,re);if(c){let le=(1-s)*(60*Z*(1-R)+150*R),Re=$(s/.6,0,1),tn=Re*Re*(3-2*Re);no(Ke(re),{s:x*Ne,H:N,K:[ae[0],ae[1]],A:[J[0],J[1]],chao:se,z:[0,le*Ne,R*150*(1-s)*Ne],pe:z(xe?180-x*22:te?x*70:x*22,Je*90,tn),ar:Math.max(0,975-se)});return}let Ce=s>.2?Math.sign(i):x*.35,wt=50+30*s,Xe=e.calcado??(e.chinelo?"chinelo":"tenis");if(Xe==="chinelo"||Xe==="sandalia"){let le=J[0]+(s<.3?x*8:Ce*14),Re=s<.3?30:46;P(n,Ve([[le-Re,se-5],[le+Re,se-5]],[10,10]),_e(e.shoes,re),r,{rim:2.5}),P(n,s<.3?D(le,se-20,24,16):Ve([[J[0]-Ce*8,se-22],[J[0]+Ce*34,se-16]],[28,22]),ut,r,{rim:3}),M(n,s<.3?S([le-22,se-12],[le,se-30],[le+22,se-12],6):[[J[0]+Ce*12,se-30],[J[0]+Ce*22,se-10]],7,_e(e.shoes,re)),Xe==="sandalia"&&M(n,s<.3?[[le-20,se-34],[le+20,se-34]]:[[J[0]-Ce*8,se-34],[J[0]-Ce*4,se-12]],6,_e(e.shoes,re))}else if(Xe==="descalco"){if(P(n,s<.3?D(J[0]+x*8,se-14,30,15):Ve([[J[0]-Ce*12,se-18],[J[0]+Ce*40,se-10]],[30,18]),ut,r,{rim:3}),s<.3)for(let le=0;le<4;le++)M(n,[[J[0]+x*8-16+le*10,se-6],[J[0]+x*8-16+le*10,se-13]],2,H(ut,[.72,.6,.58]))}else{let le=Xe==="botina"?1.5:1,Re=Xe==="sapato"?4:Xe==="tenisMola"?14:8,tn=Xe==="sapato"?H(e.shoes,[.55,.55,.6]):e.sole;if(s<.3){let gt=J[0]+x*8,yn=[...D(gt,se-14*le,34,26*le,0,24,180,360),[gt+34,se-2],[gt-34,se-2]];if(P(n,yn,_e(e.shoes,re),r,{rim:3.5}),Xe==="botina")for(let nn=0;nn<3;nn++)M(n,[[gt-8,se-46+nn*10],[gt+8,se-46+nn*10]],2.5,H(e.shoes,[.6,.6,.6]));M(n,[[gt-32,se-2-Re*.5],[gt+32,se-2-Re*.5]],Re,tn)}else{let gt=[J[0]+Ce*wt,se-8],yn=[J[0]-Ce*(14+10*s),se-6],nn=[[yn[0],se-34*le],...S([J[0]+Ce*10,se-40*le],[J[0]+Ce*wt*.7,se-30],[gt[0],se-14],6),[gt[0]+Ce*4,se-2],[yn[0],se-2]];P(n,nn,_e(e.shoes,re),r,{rim:3.5}),M(n,[[yn[0]+Ce*2,se-3-Re*.5],[gt[0]+Ce*2,se-3-Re*.5]],Re,tn)}}let it=e.shorts||e.skirt||e.vestido;P(n,Ve([ae,[J[0],J[1]-2]],[(it?42:54)*a,(it?34:46)*a]),it?ut:qe,r),P(n,Ve([N,ae],[(it?54:68)*a,(it?44:58)*a]),it?ut:qe,r),e.shorts&&P(n,Ve([X(N,-10,W),X(N,g*.5,W)],[74*a,66*a]),qe,r)},ge=Vt*o.head,Te=[U(L)+i*6+(oe?Je*s*8:0),L-6];oe&&(We={ombroX:108*o.sw-22,ombroY:E+16,ombroZ:-6,braco:150*o.arm,antebraco:136*o.arm,shY:E,waistY:A,hipY:O,HW:80*o.hw,hy:Te[1]-ge,R:ge,eixo:x=>U(x)+i*8,psi:Me});let fe=[be(-1,l),be(1,d)],lt=x=>(x<0?t.handL:t.handR)??"relaxed",vi=fe.map((x,T)=>oe&&x.b3&&We?Zr(x.b3,T?1:-1,Se,We,[Te[0],Te[1]-ge]):c?Qr(x,T?1:-1,Se,xe,[Te[0],Te[1]-ge],ge):null),Qt=x=>{for(let T of Se?[Se,-Se]:[-1,1]){let N=T<0?0:1,W=vi[N],Z=T<0?l:d;c&&oe&&!xe&&T!==Se&&W.cima===1&&W.baixo===0&&(T<0?t.maoL:t.maoR)?.em!=="costas"&&(W.baixo=1),W.baixo===x&&W.cima===x?Ae(T,Z,lt(T),fe[N],0):(W.baixo===x&&Ae(T,Z,lt(T),fe[N],2),W.cima===x&&Ae(T,Z,lt(T),fe[N],1))}},Mn=()=>{for(let[x,T]of[[e.mochila,0],[e.mochilaTermica,34]]){if(!x)continue;let N=U(E+90)-i*(60+T),W=(de+16+T)*(1-.45*s)+T*s,Z=E-6-T*1.4,te=A+16;P(n,[[N-W,Z+14],[N-W+14,Z],[N+W-14,Z],[N+W,Z+14],[N+W,te],[N-W,te]],x,r),M(n,[[N-W+8,Z+40],[N+W-8,Z+40]],3,H(x,[.7,.7,.78]))}};if(xe||Mn(),e.esferasCostas){let x=n.g;for(let T=0;T<5;T++){let N=Math.PI*.92+T/4*Math.PI*1.16+Math.sin((t.fase??0)*3+T)*.06,W=U(E)+Math.cos(N)*168,Z=E+35+Math.sin(N)*168;x.save(),x.shadowColor=e.esferasCostas,x.shadowBlur=22,P(n,D(W,Z,16,16,0,20),"#1e293b",r,{rim:3}),n.poly(D(W,Z,9,9,0,16),e.esferasCostas,0),x.restore()}}if(e.capa){let x=i>=0?-1:1,T=(t.hairSwing??0)*24+Math.sin((t.fase??0)*4.8)*18,N=U(E)-de-8,W=U(E)+de+8,Z=b-52,te=e.capaForro??H(e.capa,[.78,.78,.88]),ae=[[N,E+6],[W,E+6],...S([W+x*24,A],[W+x*68+T*.8,O+90],[W+x*92+T*1.2,Z-8],8),...S([U(Z)+x*65+T,Z+14],[U(Z)+x*10+T*.5,Z-6],[N+x*45+T*.6,Z+10],8),...S([N+x*32+T*.4,O+90],[N+x*12,A],[N,E+6],8)];P(n,ae,te,r,{rim:3.5});for(let Ee of[-.35,.05,.42])M(n,S([U(E)+Ee*de,E+24],[U(O)+Ee*de*1.3+x*38+T*.5,O+60],[U(Z)+Ee*de*1.6+x*64+T,Z-12],8),3,H(te,[.72,.72,.8]))}if(e.cachecol){let x=i>=0?-1:1,T=(t.hairSwing??0)*24+Math.sin((t.fase??0)*5.2)*16,N=U(L)+i*8,W=[[N+x*14,L+10],...S([N+x*72,L+12+T*.4],[N+x*128,L+46+T*.8],[N+x*158,L+96+T],8),[N+x*134,L+124+T],...S([N+x*104,L+80+T*.8],[N+x*56,L+46+T*.4],[N+x*8,L+38],8)];P(n,W,H(e.cachecol,[.85,.85,.92]),r,{rim:3})}if(e.chapeu==="bandana"){let x=i>=0?1:-1,T=Math.sin((t.fase??0)*6)*10,N=e.chapeuCor??"#dc2626",W=Te[0]-x*ge*.88,Z=Te[1]-ge-34;for(let te of[0,16])P(n,[[W,Z+te*.4],...S([W-x*32,Z+te-6+T*.4],[W-x*68,Z+te+8+T],[W-x*96,Z+te+24+T],6),[W-x*88,Z+te+36+T],...S([W-x*60,Z+te+18+T],[W-x*28,Z+te+8+T*.4],[W,Z+te*.4+10],6)],H(N,[.86,.86,.92]),r,{rim:2})}xe||Yn(n,e,Te[0],Te[1]-ge,ge,i,r,t.hairSwing??0),oe||c?(Se&&he(Se,Se<0?h:u),Qt(0)):Se&&(he(Se,Se<0?h:u),Ae(Se,Se<0?l:d,(Se<0?t.handL:t.handR)??"relaxed"));for(let x of[-1,1])x!==Se&&he(x,x<0?h:u);let Mi=[[U(A+26)-ie*.96,A+26],[U(A+26)+ie*.96,A+26],[ce(1)[0]+34*Y,O+26],[U(O),O+34],[ce(-1)[0]-34*Y,O+26]];if(e.skirt||e.vestido){let x=O+g*(e.vestido?.85:.62),T=(ie+(e.vestido?44:34))*(1-.2*s),N=e.vestido?e.shirt:e.pants,W=[[U(A+26)-ie*.92,A+24],[U(A+26)+ie*.92,A+24],[U(x)+T+10,x],...S([U(x)+T,x+4],[U(x),x+16],[U(x)-T,x+4],8),[U(x)-T-10,x]];if(c&&e.skirt&&!e.vestido){let te=O-26,ae=ie*.84;W[0]=[U(te)+i*6-ae,te],W[1]=[U(te)+i*6+ae,te]}let Z=c&&R>.02?kt([...W.slice(0,2),...me.flatMap(te=>[...D(te.H[0],te.H[1],40*a,40*a,0,16),...D(z(te.H[0],te.K[0],.86*R),z(te.H[1]+70*(1-R),te.K[1]+6,R),37*a,37*a,0,16)])]):null;if(P(n,Z??W,N,r),e.vestido&&e.estampa&&n.clip(W,()=>gn(n,e.estampa,N,e.shirt2??"#f8f4ea",A,x+30)),!Z)for(let te of[-.5,0,.5])M(n,[[U(A)+te*ie*.8,A+40],[U(x)+te*T*1.1,x+8]],3,H(N,[.7,.7,.78]))}else if(c){let x=o.hw*Y,T=N=>U(N)+i*4;n.poly([[T(O-26)-66*x,O-30],[T(O-26)+66*x,O-30],[T(O)+58*x,O+16],[T(O)+12*x,O+40],[T(O)-12*x,O+40],[T(O)-58*x,O+16]],e.pants,0),s<.7&&M(n,S([T(O)+3,O-10],[T(O)+4,O+14],[T(O),O+40],6),2.6,H(e.pants,[.62,.54,.6]))}else P(n,Mi,e.pants,r);let Ue=U(L)+i*8;e.moletom&&!e.capuz&&P(n,D(Ue-i*20,L+6,74*(1-.3*s),34),H(e.jacket??e.shirt,[.82,.82,.9]),r),c||P(n,Ve([[Ue,L-34],[Ue,L+26]],[50*a,54*a]),H(e.skin,[.9,.86,.88]),r,{shadow:!1,rim:0});let et=c?ro(Ke(),nt):[[U(L+28)-34*Y,L+26],...S([U(E)-de+20,E+2],[U(E)-de-6,E+40],[U(E+110)-de+18,E+150],6),[U(A)-we-6,A],[U(A+40)-ie,A+40],[U(A+40)+ie,A+40],[U(A)+we+6,A],...S([U(E+110)+de-18,E+150],[U(E)+de+6,E+40],[U(E)+de-20,E+2],6),[U(L+28)+34*Y,L+26]],en=()=>{if(!(o.belly>0))return null;let x=i>=0?1:-1,T=U(A-20)+x*s*(o.preg?110:40),N=o.preg?A-16:A-12;return D(T,N,(o.preg?ie*.9:ie*1.02+10)*(1-.3*s)+s*(o.preg?70:40),o.preg?88:74,0,40)};c&&o.belly>0&&P(n,en(),e.shirt,r);let G=U(E)+i*26;if(e.jacket&&!xe){c?ui(Ke(),nt,et,xe?[fe[1].S0,fe[0].S0]:[fe[0].S0,fe[1].S0],xe?[fe[1].E,fe[0].E]:[fe[0].E,fe[1].E],e.jacket):P(n,et,e.jacket,r,{flat:.45});let x=44*(1-.3*s),T=[[G-x,L+22],...S([G-22,L+24],[G,L+40],[G+22,L+24],5),[G+x,L+22],[G+x*.82,A+40],[G-x*.82,A+40]];n.clip(et,()=>{P(n,T,e.shirt,r,{rim:3}),e.estampa&&n.clip(T,()=>gn(n,e.estampa,e.shirt,e.shirt2??"#f8f4ea",L,A+50))});for(let N of[-1,1]){if(N*i>.6)continue;let W=1-.45*s;P(n,[[G+N*36*W,L+14],[G+N*70*W,L+24],[G+N*50*W,L+76]],H(e.jacket,[.86,.88,.96]),r,{rim:3})}e.print&&s<.6&&Us(n,e.print,G,L+92,x*1.6,e.shirt)}else if(e.semCamisa){c?ui(Ke(),nt,et,xe?[fe[1].S0,fe[0].S0]:[fe[0].S0,fe[1].S0],xe?[fe[1].E,fe[0].E]:[fe[0].E,fe[1].E],e.skin):P(n,et,e.skin,r,{flat:.45});let x=H(e.skin,[.78,.64,.62]),T=H(e.skin,[.62,.44,.44]),N=1-.42*s;n.clip(et,()=>{for(let W of[-1,1])M(n,S([G+W*6*N,E+62],[G+W*34*N,E+74],[G+W*60*N,E+56],6),3.6,x);M(n,[[G,E+74],[G,A+6]],2.8,x);for(let W of[104,134])M(n,[[G-26*N,E+W],[G-6*N,E+W+4]],2.6,x),M(n,[[G+6*N,E+W+4],[G+26*N,E+W]],2.6,x);M(n,[[G+22*N,E+34],[G+48*N,E+52]],3.2,T),M(n,[[G+28*N,E+46],[G+44*N,E+58]],2.4,T),M(n,[[G-44*N,E+92],[G-24*N,E+104]],2.8,T)})}else c?ui(Ke(),nt,et,xe?[fe[1].S0,fe[0].S0]:[fe[0].S0,fe[1].S0],xe?[fe[1].E,fe[0].E]:[fe[0].E,fe[1].E],e.shirt):P(n,et,e.shirt,r,{flat:.45}),e.estampa&&n.clip(et,()=>gn(n,e.estampa,e.shirt,e.shirt2??"#f8f4ea",L,A+50)),e.tank&&n.clip(et,()=>{for(let x of[-1,1]){let T=U(E)+x*(de+10),N=G+x*30;P(n,[[N+x*8,L+10],[T,E-10],[T,E+110],...S([U(E)+x*(de-6),E+100],[U(E)+x*(de-34),E+50],[N+x*18,L+40],6)],e.skin,r,{rim:0,shadow:!1})}P(n,S([G-34,L+20],[G,L+80],[G+34,L+20],10),e.skin,r,{rim:0,shadow:!1})}),e.time?M(n,[[G-30,L+24],[G,L+62],[G+30,L+24]],8,e.shirt2??"#ffd400"):c||M(n,S([G-30,L+26],[G,L+48],[G+30,L+26],6),5,H(e.shirt,[.7,.7,.8])),e.print&&s<.6&&!o.belly&&Us(n,e.print,G,L+110,118*(1-.4*s),e.shirt);if(c){let x=oo(Ke(),nt,[Te[0],Te[1]-ge],ge);if(xe&&!e.semCamisa){let T=Math.floor(x.length/2),N=x[0][1],W=[...x.slice(T),x[0]].map(([Z,te])=>[Z,N+(te-N)*.5]);n.poly([...W,...x.slice(0,T+1).map(([Z,te])=>[Z,te+5])],e.shirt,0),M(n,W,5,H(e.shirt,[.7,.7,.8]))}else!e.semCamisa&&!e.time&&M(n,x.slice(0,Math.floor(x.length/2)+1),5,H(e.shirt,[.7,.7,.8]))}if(o.belly>0){let x=en(),T=(e.vestido||!e.jacket,e.shirt);P(n,x,T,r,c?{rim:0,shadow:!1}:{flat:.4}),e.estampa&&n.clip(x,()=>gn(n,e.estampa,T,e.shirt2??"#f8f4ea",A-96,A+70)),e.print&&s<.6&&Us(n,e.print,G,(o.preg?A-16:A-12)-10,110,e.shirt)}if(e.time&&s<.75){let x=G-34*(1-s),T=E+62;P(n,D(x,T,17,17),e.shirt2??"#ffd400",r,{shadow:!1,rim:2.5}),n.poly(D(x,T,10,10),e.shirt,0),n.dot(x,T,4,e.shirt2??"#ffd400")}if(e.moletom&&s<.8){let x=e.jacket??e.shirt,T=1-.4*s;P(n,[[G-50*T,A-30],[G+50*T,A-30],[G+64*T,A+30],[G-64*T,A+30]],H(x,[.92,.92,.97]),r,{rim:2.5});for(let N of[-1,1])M(n,[[G+N*14*T,L+32],[G+N*16*T,L+96]],4,"#f4f1ea")}if(e.colete){let x=1-.4*s;n.clip(et,()=>{for(let T of[-1,1]){if(T*i>.6)continue;let N=[[G+T*26*x,L+26],[U(E)+T*(de+20),E+10],[U(E)+T*(de+20),A+44],[G+T*22*x,A+44]];P(n,N,e.colete,r,{rim:3});for(let W of[E+70,A-6])M(n,[[G+T*26*x,W],[U(W)+T*(de+12),W]],10,"#e9edf2")}})}if(e.avental&&s<.85){let x=1-.35*s,T=L+64,N=O+g*.55;P(n,[[G-40*x,T],[G+40*x,T],[G+(we+4)*x,A],[G+(ie+6)*x,N],[G-(ie+6)*x,N],[G-(we+4)*x,A]],e.avental,r),M(n,[[G-36*x,T],[G-22*x,L+18]],5,e.avental),M(n,[[G+36*x,T],[G+22*x,L+18]],5,e.avental),M(n,[[U(A)-we-8,A+4],[U(A)+we+8,A+4]],5,H(e.avental,[.75,.75,.82])),P(n,[[G-26*x,A+30],[G+26*x,A+30],[G+26*x,A+64],[G-26*x,A+64]],H(e.avental,[.9,.9,.96]),r,{shadow:!1,rim:2})}if(e.jaleco&&s<.9){let x=e.jacket??"#f4f4f0",T=O+g*.6,N=1-.4*s;for(let W of[-1,1])P(n,[[G+W*8*N,A+30],[U(A)+W*(ie+10),A+30],[U(T)+W*(ie+22),T],[G+W*14*N,T]],x,r,{rim:3})}if(xe)Mn();else if((e.mochila||e.mochilaTermica)&&s<.6)for(let x of[-1,1])M(n,S([U(E)+x*(de-34),E-2],[U(E+60)+x*(de-24),E+70],[U(A)+x*(we-6),A+6],6),12,H(e.mochila??e.mochilaTermica,[.78,.78,.86]));if(e.pochete&&s<.8&&(M(n,[[U(E)+de-30,E+8],[U(A)-we+10,A+10]],9,H(e.pochete,[.6,.6,.66])),P(n,Ve([[G-34,E+110],[G+20,E+96]],[44,40]),e.pochete,r,{rim:3})),e.corrente&&s<.8&&(M(n,S([G-26,L+26],[G,L+74],[G+26,L+26],10),4,Pn),n.dot(G,L+76,6,Pn)),e.cracha&&s<.8&&(M(n,[[G-22,L+26],[G-4,L+112],[G+22,L+26]],3.5,e.cracha),P(n,[[G-20,L+108],[G+14,L+108],[G+14,L+150],[G-20,L+150]],"#f8f4ea",r,{shadow:!1,rim:2}),n.poly([[G-16,L+114],[G+10,L+114],[G+10,L+122],[G-16,L+122]],e.cracha,0)),e.tie&&s<.75){let x=[[G-9,L+30],[G+9,L+30],[G+6,L+46],[G+15,A+10],[G,A+26],[G-15,A+10],[G-6,L+46]];P(n,x,e.tie,r,{rim:2.5})}if(e.capa){let x=U(E)-de+6,T=U(E)+de-6,N=[[x,E+6],...S([Ue-34,L+22],[Ue,L+34],[Ue+34,L+22],8),[T,E+6],[T-10,E+32],...S([Ue+28,L+56],[Ue,L+64],[Ue-28,L+56],8),[x+10,E+32]];P(n,N,e.capa,r,{rim:3}),P(n,D(G,L+48,12,12,0,16),Pn,r,{shadow:!1,rim:2})}if(e.cachecol){let x=46*(1-.28*s),T=[...S([Ue-x,L-2],[Ue,L+6],[Ue+x,L-2],8),...S([Ue+x+5,L+26],[Ue,L+38],[Ue-x-5,L+26],8)];P(n,T,e.cachecol,r,{rim:3}),M(n,S([Ue-x+4,L+12],[Ue,L+22],[Ue+x-4,L+12],8),3.2,H(e.cachecol,[.74,.74,.82])),e.cachecol2&&M(n,S([Ue-x+8,L+22],[Ue,L+31],[Ue+x-8,L+22],8),6,e.cachecol2)}if(e.faixaCintura){let x=e.faixaCintura,T=H(x,[.76,.76,.86]),N=U(A+26)-(ie+6),W=U(A+26)+(ie+6),Z=[...S([N,A+12],[U(A+14),A+22],[W,A+12],6),...S([W+3,A+44],[U(A+44),A+52],[N-3,A+44],6)];P(n,Z,x,r,{rim:2.5}),M(n,S([N+4,A+28],[U(A+28),A+37],[W-4,A+28],6),3,T);let te=i>=0?-1:1,ae=(t.hairSwing??0)*18+Math.sin((t.fase??0)*5.8)*14,Ee=U(A+30)+te*(ie*.42),J=A+38;for(let[se,re]of[[112,0],[88,te*18]])P(n,[[Ee+re-10,J],[Ee+re+10,J],...S([Ee+re+te*18+ae*.4,J+se*.55],[Ee+re+te*28+ae,J+se],[Ee+re+te*10+ae,J+se+6],6),[Ee+re-10+te*12+ae*.7,J+se*.55]],x,r,{rim:2});P(n,D(Ee,J,15,13,0,14),x,r,{shadow:!1,rim:2})}if(e.core&&s<.7){let[x,T]=[G-26*(1-s),E+70],N=n.g;N.save(),N.shadowColor="#ffd35a",N.shadowBlur=26,n.poly(D(x,T,20,20),"#3a3f4a",0),N.restore(),n.poly(D(x,T,12,12),"#ffe28a",0),n.poly(D(x,T,6,6),"#fffbe8",0),M(n,D(x,T,20,20),3,"#9aa3b2")}if(oe||c)Qt(1);else if(Se){let x=-Se;Ae(x,x<0?l:d,(x<0?t.handL:t.handR)??"relaxed")}else for(let x of[-1,1])Ae(x,x<0?l:d,(x<0?t.handL:t.handR)??"relaxed");o.head!==1&&(n.g.save(),n.g.translate(Te[0],Te[1]),n.g.scale(o.head,o.head),n.g.translate(-Te[0],-Te[1]));try{Pu(n,e,t,[Te[0],Te[1]-Vt],i,r,!0)}finally{o.head!==1&&n.g.restore()}(oe||c)&&Qt(2),t.juntas&&me[0]&&me[1]&&t.juntas({ombro:[fe[0].S0,fe[1].S0],cotovelo:[fe[0].E,fe[1].E],punho:[fe[0].W,fe[1].W],quadril:[me[0].H,me[1].H],joelho:[me[0].K,me[1].K],tornozelo:[me[0].A,me[1].A],pescoco:[U(L),L],cabeca:[Te[0],Te[1]-ge],R:ge,chao:b,braco3:[fe[0].b3,fe[1].b3],...c?{ponta:[-1,1].map((x,T)=>$r(fe[T],x<0?t.handL:t.handR,x<0?t.pulsoL:t.pulsoR,a))}:{}}),t.field&&Eu(n,m,(b+L-Vt*2)/2,t.field,t.fieldHit??0)},Fs="#8e98a8",hi="#ffcf4a",Tu=(n,e,t,i,s,r,o,a,c,l,d)=>{let f=c?H(Fs,[.8,.8,.86]):Fs;lo(n,i,r,o,a,f,l),P(n,Ve([t,X(i,-6,r)],[44,40]),f,l),P(n,Ve([e,t],[52,46]),H(f,[.92,.94,1]),l);let h=n.g;if(h.save(),h.shadowColor=hi,h.shadowBlur=12,M(n,[X(t,14,r),X(i,-24,r)],3.5,hi),M(n,[X(e,26,s),X(t,-16,s)],3.5,hi),n.poly(D(t[0],t[1],9,9),hi,0),h.restore(),M(n,[X(X(t,34,r),18,r+Math.PI/2),X(X(t,34,r),18,r-Math.PI/2)],3,H(f,[.6,.6,.66])),d>.02)for(let u of[-1,0,1]){let p=X(X(i,-46,r),u*10,r+Math.PI/2),m=X(p,50+150*d-Math.abs(u)*24,r);P(n,[X(p,5,r+Math.PI/2),m,X(p,5,r-Math.PI/2)],"#e8eef6",l,{rim:2.5})}},Eu=(n,e,t,i,s)=>{let r=n.g,o=290,a=470,c=D(e,t,o,a,0,72);if(r.save(),r.globalAlpha=.18*i,n.poly(c,"#9fe8ff",0),r.globalAlpha=(.55+.45*s)*i,r.shadowColor="#7fe0ff",r.shadowBlur=24,r.beginPath(),n.path(c,!0),r.strokeStyle="#c8f6ff",r.lineWidth=6,r.stroke(),s>0){r.globalAlpha=s*i;for(let l=-3;l<=3;l++)for(let d=-5;d<=5;d++){let f=e+l*70+d%2*35,h=t+d*60;((f-e)/o)**2+((h-t)/a)**2>.95||M(n,D(f,h,32,32,0,6),2.5,"#d8fbff")}}r.restore()},Us=(n,e,t,i,s,r)=>{let o=n.g,[a,c]=n.P(t,i);o.save(),o.font="bold 22px Arial",o.textAlign="center",o.textBaseline="middle";let l=o.measureText(e).width,d=Math.min(1,s/l);o.translate(a,c),o.scale(d,d),o.globalAlpha=.55;let f=parseInt(r.slice(1,3),16)+parseInt(r.slice(3,5),16)+parseInt(r.slice(5,7),16);o.fillStyle=f>450?"#2b2f45":"#fdf8ee",o.fillText(e,0,0),o.restore()},Pu=(n,e,t,i,s,r=ne(-125),o=!1)=>{let a=o?null:Wt(e.material),c=t.face!==void 0?an(t.face,t.faceAmt??1):t.headPitch?an(t.expr??"neutral"):null,l=c&&t.headPitch?{...c,headPitch:c.headPitch+t.headPitch}:c,d=Math.abs(s),f=Vt,[h,u]=i,p=ne((t.headTilt??0)+(l?l.headTilt:0)),m=n.rot;n.rot=p?[p,h,u+f]:null;let b=t.expr??"neutral",g=!!e.anat&&!e.material,_=h+s*f*(g?.37:.5),v=g?s*.29:s,F=e.jacket??e.shirt;!o&&!e.capuz&&Yn(n,e,h,u,f,s,r,t.hairSwing??0),e.capuz?P(n,D(h-s*10,u-12,f+24,f+8,0,48),H(F,[.82,.82,.9]),r):tr(n,e,h,u,f,s,r),e.hairStyle==="coque"&&!t.costas&&P(n,D(h-s*30,u-f-8,34,30),e.hair,r);let R=()=>{let I=s>0?-1:1,w=h+I*f*z(.94,.46,d);Cu.includes(e.hairStyle)&&(P(n,D(w,u+10,17,22),e.skin,r,{rim:3,shadow:!1}),M(n,S([w+I*3,u-1],[w+I*-8,u+8],[w+I*2,u+20],5),3,H(e.skin,[.72,.6,.58])),Zn(n,e.brinco,w,u+10,r))};if(g)for(let I of[-1,1]){if(d>.12&&!t.costas&&I*s<0)continue;let w=h+I*f*(.94-(I*s>0?.5*d:.3*d));P(n,D(w,u+10,18,22),e.skin,r,{rim:3}),t.costas||M(n,S([w+I*4,u+2],[w+I*9,u+10],[w+I*4,u+19],4),3,H(e.skin,[.72,.6,.58])),Zn(n,e.brinco,w,u+10,r)}else for(let I of[-1,1]){if(s*I>.55)continue;let w=h+I*f*.94*(1-.5*Math.max(0,s*I))-s*f*.4*(I*s<0?1:.2);P(n,D(w,u+10,18,22),e.skin,r,{rim:3}),M(n,S([w+I*4,u+2],[w+I*9,u+10],[w+I*4,u+19],4),3,H(e.skin,[.72,.6,.58])),Zn(n,e.brinco,w,u+10,r)}if(P(n,e.anat&&!e.material?D(h,u,f,f,0,56).map(([I,w])=>{let O=$((w-u)/f,0,1);return[h+s*5*O+(I-h)*(1-.13*O*O),w+5*O*O]}):D(h,u,f,f,0,56),e.skin,r,{flat:.5,rim:5}),t.costas){Lu(n,e,h,u,f,s,r),Ru(e.hairStyle)&&Yn(n,e,h,u,f,s,r,t.hairSwing??0),e.capuz||Ci(n,e.chapeu,e.chapeuCor??"#3a6ea5",e.chapeuCor2??"#f2c14e",h,u,f,s,r),e.fone&&Ii(n,e.fone,h,u,f,s,r),n.rot=m,a!==null&&Wt(a);return}if(e.pele&&or(n,e.pele,e.skin,h,u,f,_,v,r),sr(n,e.barba,e.barbaCor??e.hair,h,u,f,_,v,r),e.blush&&!l)for(let I of[-1,1])v*I<-.6||(n.g.save(),n.g.globalAlpha=.32,n.poly(D(_+I*36*(1-.4*d),u+22,13,8),"#ff6f7d",0),n.g.restore());let V=s>=0?1:-1;if(g?M(n,S([_+2*V+s*5,u+1],[_+9*V+s*9,u+14],[_+1*V+s*4,u+20],6),4.5,H(e.skin,[.62,.48,.44])):d>.6?P(n,D(h+V*(f-3),u+12,13,11),e.skin,r,{shadow:!1,rim:3}):M(n,S([_+2*V,u+2],[_+8*V+s*6,u+14],[_+1*V,u+20],5),4.5,H(e.skin,[.62,.48,.44])),nr(n,e,h,u,f,s,r)||(g?Iu:uo)(n,e,h,u,f,s,r),g&&d>.12&&!e.capuz&&R(),e.capuz){let I=n.g,w=D(h-s*8,u-6,f+24,f+22,0,48),O=D(_+s*6,u+24,f*.82*(1-.25*d),f*.98,0,48);I.save(),n.path(w,!0),I.clip(),I.shadowColor="rgba(14,10,30,0.3)",I.shadowBlur=8,I.shadowOffsetY=4,I.beginPath(),I.rect(-5e3,-5e3,1e4,1e4),O.forEach(([Y,ee],A)=>{let[E,L]=n.P(Y,ee);A?I.lineTo(E,L):I.moveTo(E,L)}),I.closePath(),I.fillStyle=F,I.fill("evenodd"),I.shadowColor="transparent",An(n,O,F,r,4),M(n,O,2,H(F,[.6,.6,.7])),I.restore();for(let Y of[-1,1])s*Y>-.5&&M(n,[[_+s*6+Y*f*.5,u+f*.78],[_+s*6+Y*f*.46,u+f*1.25]],4,"#f4f1ea")}if(e.hairStyle==="calvicie"&&ir(n,h,u,f),l){let I={...l,blush:e.blush?Math.max(l.blush,.65):l.blush,fx:t.sweat?{...l.fx,sweat:Math.max(l.fx.sweat??0,1)}:l.fx};if(Qs(n,e,I,h,u,f,_,v,r,t.fase??0,t.blink??0),e.olhosGlow){let w=n.g;for(let O of[-1,1]){if(v*O<-.35&&d>.65)continue;let Y=_+O*26*(1-.35*Math.abs(v)),ee=u-4,[A,E]=n.P(Y,ee);w.save(),w.globalCompositeOperation="lighter";let L=w.createRadialGradient(A,E,2,A,E,28);L.addColorStop(0,"#ffffff"),L.addColorStop(.35,e.olhosGlow),L.addColorStop(1,"rgba(0,0,0,0)"),w.fillStyle=L,w.beginPath(),w.arc(A,E,28,0,Math.PI*2),w.fill(),w.restore()}}e.glasses&&!e.oculos&&Ri(n,"redondo","#2b2733",_,u,v),e.patch&&ho(n,e.patch,t.patchGlow??0,_,u,v,h)}else if(Du(n,e,t,b,_,u,v,h),Nu(n,b,_+s*6,u+40,22*(1-.35*Math.abs(v))),t.sweat||b==="nervous"){let I=h+(s>0?-1:1)*(f-8),w=u-28;P(n,[[I,w-16],...S([I+9,w+2],[I,w+12],[I-9,w+2],6)],"#bfe6ff",r,{shadow:!1,rim:2.5})}rr(n,e.barba,e.barbaCor??e.hair,_,u,v,r),Ri(n,e.oculos,e.oculosCor??"#2b2733",_,u,v),e.capuz||Ci(n,e.chapeu,e.chapeuCor??"#3a6ea5",e.chapeuCor2??"#f2c14e",h,u,f,s,r),t.luzTela&&ar(n,h,u,f,t.luzTela),e.fone&&Ii(n,e.fone,h,u,f,s,r),n.rot=m,a!==null&&Wt(a)},gn=(n,e,t,i,s,r)=>{let o=n.g,a=-200,c=800;switch(e){case"listras":for(let l=s;l<r;l+=28)n.poly([[a,l],[c,l],[c,l+12],[a,l+12]],i,0);break;case"xadrez":o.save(),o.globalAlpha=.5;for(let l=s;l<r;l+=40)n.poly([[a,l],[c,l],[c,l+16],[a,l+16]],i,0);for(let l=a;l<c;l+=40)n.poly([[l,s],[l+16,s],[l+16,r],[l,r]],i,0);o.restore();break;case"poa":for(let l=s,d=0;l<r;l+=30,d++)for(let f=a+d%2*15;f<c;f+=30)n.dot(f,l,5,i);break;case"floral":case"chita":{let l=e==="chita",d=l?74:50,f=l?13:6,h=l?["#c5283d","#f2c14e","#3a6ea5"]:[i];for(let u=s,p=0;u<r+d;u+=d,p++)for(let m=a+p%2*d*.5,b=0;m<c;m+=d,b++){let g=h[(b+p)%h.length];l&&n.poly(D(m+18,u+14,14,7,30),"#2e8b57",0);for(let _=0;_<5;_++){let v=_/5*Math.PI*2;n.dot(m+Math.cos(v)*f,u+Math.sin(v)*f,f*.75,g)}n.dot(m,u,f*.55,l?"#fff3c4":"#f2c14e")}break}case"camuflado":{let l=f=>{let h=Math.sin(f*12.9898)*43758.5453;return h-Math.floor(h)},d=[i,H(t,[.7,.72,.68]),ze(t,i,.5)];for(let f=0;f<70;f++){let h=a+l(f)*(c-a),u=s+l(f+99)*(r-s);n.poly(D(h,u,18+l(f+7)*22,10+l(f+3)*14,l(f+5)*180,14),d[f%3],0)}break}case"degrade":{let[,l]=n.P(0,s),[,d]=n.P(0,r),f=o.createLinearGradient(0,l,0,d);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,i),o.save(),o.fillStyle=f,o.fillRect(-2e3,Math.min(l,d)-10,5e3,Math.abs(d-l)+20),o.restore();break}}},uo=(n,e,t,i,s,r,o)=>{let a=-r*8,c=[],l=(f,h,u,p=t+a,m=i,b=40)=>{for(let g=0;g<=b;g++){let _=ne(f+(h-f)*g/b);c.push([p+Math.cos(_)*u(_),m+Math.sin(_)*u(_)])}},d=(f,h,u,p)=>{let m=t+s*.86+a*.5,b=t-s*.86+a*.5;for(let g=0;g<=u;g++){let _=m+(b-m)*g/u,v=g%2===0;c.push([_+r*10,(v?f:h)+0])}};if(e.hairStyle==="cachos"){l(150,390,f=>s+14+8*Math.abs(Math.sin(f*7)),t+a,i-6,84);for(let f=0;f<=8;f++){let h=t+s*.95-s*1.9*f/8+r*10,u=i-30-(f%2?12:0);c.push([h,u])}}else if(e.hairStyle==="espetado")l(160,380,f=>s+8+(Math.sin(f)<-.2?22*Math.max(0,Math.sin(f*9)):0),t+a,i,90),d(i-30,i-46,7,!0);else if(e.hairStyle==="coque")l(165,375,()=>s+5),c.push([t+s*.7+a,i-22],[t+s*.1+a+r*20,i-58],[t-s*.75+a,i-20]);else if(e.hairStyle==="careca"){for(let f of[-1,1]){let h=[];for(let u=0;u<=12;u++){let p=ne(f<0?150+u*4:30-u*4);h.push([t+a+Math.cos(p)*(s+6),i+Math.sin(p)*(s+6)])}h.push([t+a+f*s*.82,i-30],[t+a+f*s*.7,i-8]),P(n,h,e.hair,o,{rim:3})}return}else l(162,378,()=>s+8),d(i-34,i-46,6,!1);if(P(n,c,e.hair,o,{flat:.5,rim:4}),e.hairShine){let f=n.g;f.save(),f.globalAlpha=.55,M(n,S([t-s*.5+a,i-s*.72],[t+a,i-s-4],[t+s*.45+a,i-s*.78],8),7,"#ffffff"),f.restore()}if(e.hairStyle==="cachos")for(let f=0;f<6;f++){let h=ne(200+f*28),u=s*.7;M(n,D(t+a+Math.cos(h)*u,i-6+Math.sin(h)*u,9,8,0,10,20,250),3,ze(e.hair,"#ffffff",.22))}},Cu=["curto","espetado","coque","careca","calvicie","degrade","raspado","moicano","rabo","coqueAlto","nago","crespoCurto","animeEspetado","animeGoku"],Ru=n=>["lisoLongo","franja","boxBraids","dreads","chanel","cacheado"].includes(n),Iu=(n,e,t,i,s,r,o)=>{let a=e.hairStyle,c=Math.abs(r),l=r>=0?1:-1,d=[];if(c<.02||a==="careca")return uo(n,e,t,i,s,r,o);let f=180-z(18,50,c),h=360+z(18,-33,Math.min(1,c*1.5)),u=90,p=a==="cachos"?i-6:i;for(let v=0;v<=u;v++){let F=ne(f+(h-f)*v/u),R=a==="cachos"?s+13+8*Math.abs(Math.sin(F*7)):a==="espetado"?s+7+(Math.sin(F)<-.2?22*Math.max(0,Math.sin(F*9)):0):s+(a==="coque"?5:7);d.push([Math.cos(F)*R-5*c,p-i+Math.sin(F)*R])}let m=s*z(.86,.8,c),b=-s*z(.86,.16,c),g=6,_=a==="cachos"?-34:-36;if(a==="coque")d.push([m*.9,-30],[z(8,26,c),-58],[b,-24]);else for(let v=0;v<=g;v++)d.push([z(m,b,v/g),v%2?_-12:_]);if(a==="cachos"?d.push([b-4,z(-30,-8,c)],[b-14*c,z(-28,4,c)]):d.push([b-1,z(-30,8,c)],[b-13*c,z(-30,10,c)],[b-15*c,z(-30,2,c)]),d.push([-s*z(.88,.7,c),z(-28,2,c)],[-s*z(.9,.74,c),z(-10,34,c)]),P(n,d.map(([v,F])=>[t+l*v,i+F]),e.hair,o,{flat:.5,rim:4}),a==="cachos")for(let v=0;v<6;v++){let F=ne(195+v*24),R=s*.74;M(n,D(t+l*Math.cos(F)*R,i-6+Math.sin(F)*R,9,8,0,10,20,250),3,ze(e.hair,"#ffffff",.22))}if(e.hairShine){let v=n.g;v.save(),v.globalAlpha=.55,M(n,S([t-l*s*.6,i-s*.68],[t-l*8,i-s-2],[t+l*s*.4,i-s*.8],8),7,"#ffffff"),v.restore()}},Lu=(n,e,t,i,s,r,o)=>{let a=e.hairStyle,c=Math.abs(r),l=r>=0?1:-1,d=[],f=["cachos","blackPower","afroPuff","crespoCurto","cacheado"].includes(a)?8:0;if(a==="raspado")return;let h=a==="careca"||a==="calvicie"?-8:0,u=140,p=360+z(40,-38,c);for(let m=0;m<=80;m++){let b=ne(u+(p-u)*m/80),g=s+7+f*Math.abs(Math.sin(b*7))+(a.includes("spetado")&&Math.sin(b)<-.2?20*Math.max(0,Math.sin(b*9)):0);d.push([Math.cos(b)*g,h?Math.max(h-6,Math.sin(b)*g):Math.sin(b)*g])}d.push(...S([s*z(.78,.5,c),z(50,4,c)],[s*.1,s*z(.86,.7,c)],[-s*.78,50],8)),P(n,d.map(([m,b])=>[t+l*m,i+b]),e.hair,o,{flat:.5,rim:4});for(let m of[-.4,0,.4])M(n,S([t+m*s*.7,i-s*.5],[t+m*s*1.1,i],[t+m*s,i+s*.4],6),2.4,ze(e.hair,"#ffffff",.16));a==="coque"&&P(n,D(t-r*30,i-s*.75,34,30),e.hair,o,{rim:4})},Du=(n,e,t,i,s,r,o,a)=>{let c=Math.abs(o),l=$(t.blink??0,0,1),[d,f]=t.look??[0,0],h=i==="shock"?1.3:i==="surprise"?1.15:1;for(let u of[-1,1]){let p=o*u<-.3;if(p&&c>.7)continue;let m=p?1-.45*c:1,b=s+u*27*(1-.35*c),g=r-4,_=14*h,v=_*m;if(l>.6||i==="laugh"){M(n,S([b-v,g+2],[b,g-10],[b+v,g+2],6),4.5,pt);continue}if(i==="effort"){M(n,[[b-u*v,g-8],[b+u*v*.6,g],[b-u*v,g+8]],4.5,pt);continue}let F=D(b,g,v,_*(1-l*.8));n.poly(F,"#ffffff",0);let R=i==="shock"?4:5.5,V=b+$(d*6+o*5,-v+R+2,v-R-2),I=g+f*5;n.clip(F,()=>{e.iris&&(e.irisGlow?(n.g.save(),n.g.shadowColor=e.iris,n.g.shadowBlur=14,n.dot(V,I,R*2,e.iris),n.g.restore()):n.dot(V,I,R*2,e.iris)),n.dot(V,I,R,pt);let w=i==="sad"||i==="smug"?.45:i==="angry"?.3:0;if(w){let O=g-_+2*_*w,Y=i==="angry"?u*-6:i==="sad"?u*5:0;n.poly([[b-v-2,g-_-2],[b+v+2,g-_-2],[b+v+2,O-Y],[b-v-2,O+Y]],e.skin,0),M(n,[[b-v-2,O+Y],[b+v+2,O-Y]],3.5,pt)}}),n.g.save(),n.path(F,!0),n.g.strokeStyle=pt,n.g.lineWidth=3.2,n.g.stroke(),n.g.restore()}if(e.glasses)for(let u of[-1,1]){if(o*u<-.3&&c>.7)continue;let p=s+u*27*(1-.35*c),m=o*u<-.3?1-.45*c:1;M(n,D(p,r-4,21*m,19,0,28),4,"#2b2733"),u<0&&c<.7&&M(n,[[p+21*m,r-6],[s+27*(1-.35*c)-21,r-6]],4,"#2b2733")}for(let u of[-1,1]){if(o*u<-.3&&c>.7)continue;let p=o*u<-.3?1-.45*c:1,m=s+u*27*(1-.35*c),b=0,g=0,_=0;i==="shock"?_=-12:i==="surprise"?_=-8:i==="angry"||i==="effort"?(b=9,g=-5):i==="sad"||i==="worried"||i==="nervous"?(b=-9,g=4):i==="smug"?(b=u>0?-6:3,g=u>0?-2:3):(i==="grin"||i==="smile"||i==="laugh")&&(_=-4);let v=r-30+_;M(n,[[m-u*4*p,v+b],[m+u*16*p,v+g]],9,H(e.hair,[.8,.8,.8]))}e.patch&&ho(n,e.patch,t.patchGlow??0,s,r,o,a)},ho=(n,e,t,i,s,r,o)=>{let a=Math.abs(r),c=r*e<-.3;if(c&&a>.7)return;let l=c?1-.45*a:1,d=i+e*27*(1-.35*a),f=s-3,h=n.g,u=o??i-r*Vt*.5,p=Vt,m="#151b2c";M(n,S([d-e*12*l,f-15],[u-e*p*.2,s-p*.5],[u-e*p*.78,s-p*.62],8),6,m),M(n,S([d+e*17*l,f-8],[d+e*30*l,f-13],[u+e*p*.88,s-p*.3],8),6,m),t>.01&&(h.save(),h.globalAlpha=.5*t,h.shadowColor="#5ff0e0",h.shadowBlur=24*t,n.poly(D(d,f,24*l,22),"#5ff0e0",0),h.restore()),n.poly(D(d,f,22*l,20),"#1a2238",0),M(n,D(d,f,22*l,20,0,32),3.4,"#0b101c"),t>.01?(h.save(),h.shadowColor="#5ff0e0",h.shadowBlur=14*t,M(n,D(d,f,16*l,14.5,0,32),2,ze("#2b3a5e","#7ffcef",t)),h.restore()):M(n,D(d,f,16*l,14.5,0,32),1.8,"#2b3a5e"),M(n,S([d-8*l,f+5],[d-1*l,f-4],[d+7*l,f+5],6),2.6,"#ffd400")},Nu=(n,e,t,i,s)=>{let r="#3a1620";switch(e){case"neutral":M(n,[[t-s*.55,i],[t+s*.55,i]],4.5,pt);break;case"smile":M(n,S([t-s,i-4],[t,i+8],[t+s,i-4],6),4.5,pt);break;case"smug":M(n,S([t-s*.7,i+2],[t+s*.2,i+4],[t+s,i-7],6),4.5,pt);break;case"sad":case"worried":M(n,S([t-s*.8,i+6],[t,i-4],[t+s*.8,i+6],6),4.5,pt);break;case"angry":M(n,[[t-s*.75,i+3],[t+s*.75,i-1]],5,pt);break;case"surprise":n.poly(D(t,i+3,7,9),r,0);break;case"nervous":{let o=[];for(let a=0;a<=8;a++)o.push([t-s+2*s*a/8,i+(a%2?-3:3)]);M(n,o,4,pt);break}case"effort":{let o=[[t-s,i-6],[t+s,i-6],[t+s*.85,i+8],[t-s*.85,i+8]];n.poly(o,"#ffffff",0),M(n,[[t-s,i+1],[t+s,i+1]],2.5,"#8a8a96"),n.g.save(),n.path(o,!0),n.g.strokeStyle=pt,n.g.lineWidth=3.5,n.g.lineJoin="round",n.g.stroke(),n.g.restore();break}case"grin":case"laugh":{let o=e==="laugh"?30:18,a=[[t-s-2,i-6],...S([t-s,i-4],[t,i+o],[t+s,i-4],10),[t+s+2,i-6]];n.poly(a,r,0),n.clip(a,()=>{n.poly([[t-s-4,i-9],[t+s+4,i-9],[t+s+4,i],[t-s-4,i]],"#ffffff",0),n.poly(D(t+2,i+o*.85,s*.55,o*.42),ao,0)});break}case"shock":{let o=D(t,i+6,13,20);n.poly(o,r,0),n.clip(o,()=>n.poly(D(t+2,i+22,10,9),ao,0));break}}};var Bs={skin:"#f1c7a3",hair:"#6b4226",hairStyle:"curto",iris:"#5a3a22",shirt:"#2f6fd1",pants:"#e8c33a",shoes:"#2a4fa8",sole:"#f4f1ea"},fo={...Bs,patch:1};var po={skin:"#b07045",hair:"#2b1a12",hairStyle:"cachos",iris:"#3a2214",shirt:"#2a9d8f",pants:"#2f3542",shoes:"#f4f1ea",sole:"#c9c3b8",blush:!0},mo={skin:"#efc19a",hair:"#b9bcc4",hairStyle:"curto",shirt:"#f4f1ea",jacket:"#2b2f3a",tie:"#b3262e",pants:"#2b2f3a",shoes:"#1b1b1f",sole:"#0f0f12"};var fi={skin:"#c98a5c",hair:"#3a2418",hairStyle:"cachos",iris:"#6b3f22",shirt:"#3d5a80",pants:"#2f3542",shorts:!0,shoes:"#3fa34d",sole:"#2f7a3a",chinelo:!0,print:"@Rickidiculo"},Uu={...fi,hair:"#d9dde4",hairShine:!0,iris:"#ffc62e",irisGlow:!0},go={...Uu,bionic:1,core:!0},mm={...fi},bo={skin:"#e9b48c",hair:"#f2f2f0",hairStyle:"curto",glasses:!0,shirt:"#f7f6f2",tank:!0,pants:"#1c1c22",shoes:"#2a2622",sole:"#141210"},_o={skin:"#f0c49a",hair:"#e3c46a",hairStyle:"espetado",shirt:"#1f3566",pants:"#18181d",shoes:"#f4f1ea",sole:"#c9c3b8"},xo={skin:"#f3d2b6",hair:"#6b4226",hairStyle:"coque",shirt:"#7a1f35",pants:"#1f2a4a",skirt:!0,shoes:"#f4f1ea",sole:"#c9c3b8",blush:!0};var zs={skin:"#8f5635",hair:"#231815",hairStyle:"cachos",shirt:"#14907f",pants:"#f1ece0",shoes:"#e2453c",sole:"#f4f1ea",chinelo:!0,faixa:"#ffc933",iris:"#4a2c1c",print:"@Rickidiculo",anat:{musculo:.5}},Fu={...zs,corda:"#ffc933"},bm={...Fu,hair:"#dfe6f2",iris:"#8fe8ff",irisGlow:!0},Vs={skin:"#9a5f3c",hair:"#3a2018",hairStyle:"coque",shirt:"#c2417a",pants:"#c2417a",skirt:!0,shoes:"#2f7fd6",sole:"#f4f1ea",chinelo:!0,argola:"#ffcf4a",iris:"#3a2116",anat:{musculo:.35,fem:!0}},_m={...Vs,descalco:1},vo={skin:"#7f4b30",hair:"#d9d6d2",hairStyle:"coque",shirt:"#fbf8f0",pants:"#f4efe2",skirt:!0,shoes:"#b98a4a",sole:"#f4f1ea",chinelo:!0,argola:"#e8dcc0",rugas:!0,corda:"#e8dcc0",iris:"#3a2116",anat:{musculo:.2,fem:!0}};var yo=30,C={linear:n=>n,smooth:n=>n*n*(3-2*n),smoother:n=>n*n*n*(n*(6*n-15)+10),inQuad:n=>n*n,outQuad:n=>1-(1-n)*(1-n),inCubic:n=>n*n*n,outCubic:n=>1-Math.pow(1-n,3),inOut:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,outQuart:n=>1-Math.pow(1-n,4),outBack:n=>1+2.70158*Math.pow(n-1,3)+1.70158*Math.pow(n-1,2),inBack:n=>2.70158*n*n*n-1.70158*n*n,outElastic:n=>n===0||n===1?n:Math.pow(2,-10*n)*Math.sin((n*10-.75)*(2*Math.PI/3))+1,outBounce:n=>n<1/2.75?7.5625*n*n:n<2/2.75?7.5625*(n-=1.5/2.75)*n+.75:n<2.5/2.75?7.5625*(n-=2.25/2.75)*n+.9375:7.5625*(n-=2.625/2.75)*n+.984375},ku=(n,e,t,i=C.smooth)=>i($((n-e)/Math.max(1e-6,t-e),0,1));var Un=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Mo={parado:{armL:[8,-6],armR:[8,-6],handL:"relaxed",handR:"relaxed",legL:[3,0],legR:[3,0],lean:0,headTilt:0,lift:0,anat:!0,maoLk:0,maoRk:0},firme:{armL:[6,-4],armR:[6,-4],legL:[7,0],legR:[7,0]},maosNaCintura:{armL:[34,-92],armR:[34,-92],maoL:{em:"quadril"},maoR:{em:"quadril"},maoLk:1,maoRk:1,handL:"fist",handR:"fist",legL:[6,0],legR:[6,0]},bracosCruzados:{armL:[12,-104],armR:[14,-108],handL:"fist",handR:"fist",headTilt:-3},apontando:{armR:[86,6],handR:"point",lean:2},apontandoCima:{armR:[150,4],handR:"point"},acenando:{armR:[148,22],handR:"open"},pensando:{armR:[18,-152],maoR:{em:"queixo"},maoRk:1,handR:"fist",armL:[14,-96],handL:"fist",headTilt:6},cocandoCabeca:{armR:[142,96],maoR:{em:"cabeca"},maoRk:1,handR:"relaxed",headTilt:9},deOmbros:{armL:[30,78],armR:[30,78],handL:"open",handR:"open",headTilt:6},comemorando:{armL:[165,12],armR:[165,12],handL:"fist",handR:"fist",lift:-8},maosNaCabeca:{armL:[150,102],armR:[150,102],maoL:{em:"cabeca"},maoR:{em:"cabeca"},maoLk:1,maoRk:1,handL:"open",handR:"open"},maoNoPeito:{armR:[14,-138],maoR:{em:"coracao"},maoRk:1,handR:"open"},suplicando:{armL:[40,-60],armR:[40,-60],handL:"open",handR:"open",headTilt:8},celular:{armR:[14,-118],maoR:{em:"frente",dy:-10},maoRk:1,handR:"hold",armL:[12,-96],handL:"relaxed",headTilt:4},digitando:{armL:[22,-82],armR:[22,-82],handL:"relaxed",handR:"relaxed"},contandoDedos:{armL:[26,-112],armR:[30,-96],handL:"open",handR:"point"},explicando:{armL:[24,-58],armR:[36,-42],handL:"open",handR:"open"},segurando:{armL:[20,-70],armR:[20,-70],handL:"hold",handR:"hold"},agachado:{legL:[18,.8],legR:[18,.8],armL:[30,-40],armR:[30,-40],lean:6},sentado:{sentado:1,legL:[4,0],legR:[4,0],armL:[12,-40],armR:[12,-40],handL:"relaxed",handR:"relaxed"},pulando:{legL:[8,.35],legR:[8,.35],armL:[150,20],armR:[150,20],lift:-70,handL:"open",handR:"open"},susto:{armL:[62,62],armR:[62,62],handL:"open",handR:"open",lift:-36,lean:-6,legL:[10,.15],legR:[10,.15]},rindoBarriga:{armL:[16,-118],armR:[18,-112],maoL:{em:"barriga"},maoR:{em:"barriga"},maoLk:1,maoRk:1,handL:"open",handR:"open",lean:5},chorandoRosto:{armL:[30,-150],armR:[30,-150],maoL:{em:"olhos"},maoR:{em:"olhos"},maoLk:1,maoRk:1,handL:"open",handR:"open",headTilt:-4,lean:6},esforco:{armL:[70,-70],armR:[70,-70],handL:"fist",handR:"fist",legL:[12,.3],legR:[12,.3],lean:4},cansado:{armL:[4,-4],armR:[4,-4],lean:7,headTilt:-6,legL:[5,.1],legR:[5,.1]},orgulhoso:{armL:[34,-92],armR:[34,-92],maoL:{em:"quadril"},maoR:{em:"quadril"},maoLk:1,maoRk:1,handL:"fist",handR:"fist",lean:-4,headTilt:-4},sorrateiro:{armL:[40,-86],armR:[44,-80],handL:"relaxed",handR:"relaxed",legL:[10,.45],legR:[10,.45],lean:8},medo:{armL:[26,-126],armR:[28,-122],maoL:{em:"boca",dz:30},maoR:{em:"boca",dz:30},maoLk:1,maoRk:1,handL:"fist",handR:"fist",legL:[4,.2],legR:[4,.2],lean:-4}},pi=n=>Array.isArray(n)&&n.length===2&&typeof n[0]=="number",So=(n,e,t)=>{let i={...n};for(let s of Object.keys(e)){let r=n[s],o=e[s];if(r===void 0){i[s]=t>=.5||typeof o!="number"?o:o*t;continue}typeof r=="number"&&typeof o=="number"?i[s]=z(r,o,t):pi(r)&&pi(o)?i[s]=[z(r[0],o[0],t),z(r[1],o[1],t)]:s==="face"&&r&&o?i[s]=Pi(an(r),an(o),t):i[s]=t>=.5?o:r}return i},wo=(n,e)=>{let t={...n};for(let i of Object.keys(e)){let s=n[i],r=e[i];typeof r=="number"?t[i]=(typeof s=="number"?s:0)+r:pi(r)&&(t[i]=pi(s)?[s[0]+r[0],s[1]+r[1]]:r)}return t},Dt=(n,e={})=>({...Mo.parado,...Mo[n],...e}),k=(n,e,t)=>({f:n,pose:e,e:t}),B=(n,e={})=>Dt(n,e),Sm={acenar:{nome:"acenar",dur:44,chaves:[k(0,B("parado")),k(3,B("parado",{armR:[4,-14]}),C.outQuad),k(10,B("acenando"),C.outBack),k(17,B("acenando",{armR:[148,52]})),k(24,B("acenando",{armR:[148,4]})),k(31,B("acenando",{armR:[148,44]})),k(36,B("acenando")),k(44,B("parado"),C.inOut)]},apontar:{nome:"apontar",dur:30,chaves:[k(0,B("parado")),k(4,B("parado",{armR:[20,-60],handR:"fist"}),C.outQuad),k(8,B("apontando",{armR:[94,6]}),C.outBack),k(12,B("apontando")),k(30,B("apontando"))]},cruzarBracos:{nome:"cruzarBracos",dur:22,chaves:[k(0,B("parado")),k(3,B("parado",{armL:[14,-10],armR:[14,-10],lift:-3})),k(14,B("bracosCruzados"),C.outCubic),k(22,B("bracosCruzados",{headTilt:-2}))]},cocarCabeca:{nome:"cocarCabeca",dur:46,chaves:[k(0,B("parado")),k(2,B("parado",{armR:[4,-6]})),k(11,B("cocandoCabeca"),C.outCubic),k(15,B("cocandoCabeca",{armR:[138,104]})),k(19,B("cocandoCabeca")),k(23,B("cocandoCabeca",{armR:[138,104]})),k(27,B("cocandoCabeca")),k(31,B("cocandoCabeca",{armR:[138,104]})),k(38,B("cocandoCabeca")),k(46,B("parado"),C.inOut)]},darDeOmbros:{nome:"darDeOmbros",dur:40,chaves:[k(0,B("parado")),k(3,B("parado",{lift:2})),k(9,B("deOmbros",{lift:-6}),C.outBack),k(21,B("deOmbros")),k(31,B("parado"),C.inOut),k(40,B("parado"))]},susto:{nome:"susto",dur:40,chaves:[k(0,B("parado")),k(1,B("parado",{lift:4,legL:[3,.1],legR:[3,.1]})),k(4,B("susto",{lift:-48}),C.outCubic),k(8,B("susto"),C.outQuad),k(30,B("susto",{lift:0,legL:[10,0],legR:[10,0]}),C.outBounce),k(40,B("medo"),C.inOut)]},risada:{nome:"risada",dur:60,loop:!1,chaves:Array.from({length:9},(n,e)=>k(e*6+3,B("rindoBarriga",{lean:5+(e%2?4:-1)*(1-e/10),headTilt:(e%2?5:-2)*(1-e/10),lift:e%2?0:-4*(1-e/10)}))).concat([k(0,B("parado")),k(60,B("parado"),C.inOut)]).sort((n,e)=>n.f-e.f)},suspiro:{nome:"suspiro",dur:52,chaves:[k(0,B("parado")),k(13,B("parado",{lift:-4,headTilt:3,lean:-2,armL:[12,-6],armR:[12,-6]}),C.inOut),k(18,B("parado",{lift:-4,headTilt:3,lean:-2,armL:[12,-6],armR:[12,-6]})),k(40,B("cansado",{armL:[2,-2],armR:[2,-2]}),C.outQuad),k(52,B("parado"),C.inOut)]},sim:{nome:"sim",dur:34,chaves:[k(0,B("parado",{headPitch:0})),k(4,B("parado",{headPitch:-12}),C.outQuad),k(12,B("parado",{headPitch:1}),C.inOut),k(16,B("parado",{headPitch:-9}),C.outQuad),k(24,B("parado",{headPitch:0}),C.inOut),k(34,B("parado",{headPitch:0}))]},nao:{nome:"nao",dur:40,chaves:[k(0,B("parado",{turn:0})),k(5,B("parado",{turn:.22}),C.outQuad),k(14,B("parado",{turn:-.2}),C.inOut),k(22,B("parado",{turn:.14}),C.inOut),k(30,B("parado",{turn:-.06}),C.inOut),k(40,B("parado",{turn:0}),C.inOut)]},sentar:{nome:"sentar",dur:34,chaves:[k(0,B("parado",{sentado:0})),k(5,B("parado",{headTilt:-4,lift:-2,sentado:0})),k(12,B("parado",{lean:20,sentado:.3,legL:[6,.2],legR:[6,.2]}),C.inOut),k(26,B("sentado",{lean:6,sentado:1}),C.outCubic),k(28,B("sentado",{lean:4,lift:4})),k(34,B("sentado"),C.outQuad)]},levantar:{nome:"levantar",dur:34,chaves:[k(0,B("sentado")),k(8,B("sentado",{lean:26,armL:[30,-20],armR:[30,-20]}),C.outQuad),k(24,B("parado",{lean:6,sentado:0}),C.inOut),k(34,B("parado",{sentado:0}),C.outQuad)]},pegarDoChao:{nome:"pegarDoChao",dur:50,chaves:[k(0,B("parado")),k(5,B("parado",{headTilt:-6,lean:4})),k(17,B("agachado",{armR:[22,8],handR:"open",lean:22}),C.inOut),k(21,B("agachado",{armR:[22,8],handR:"hold",lean:22})),k(36,B("segurando",{armL:[8,-6],handL:"relaxed",armR:[24,-78]}),C.inOut),k(50,B("segurando",{armL:[8,-6],handL:"relaxed",armR:[24,-78]}),C.outQuad)]},abrirPorta:{nome:"abrirPorta",dur:44,chaves:[k(0,B("parado")),k(4,B("parado",{armR:[10,-20]})),k(12,B("parado",{armR:[60,-36],handR:"hold"}),C.outCubic),k(17,B("parado",{armR:[60,-36],handR:"hold",headTilt:3})),k(36,B("parado",{armR:[34,-12],handR:"hold",lean:-5}),C.outQuart),k(44,B("parado"),C.inOut)]},digitar:{nome:"digitar",dur:24,loop:!0,chaves:[k(0,B("digitando")),k(4,B("digitando",{armL:[24,-88]})),k(8,B("digitando")),k(12,B("digitando",{armR:[24,-88]})),k(16,B("digitando")),k(20,B("digitando",{armL:[24,-86],armR:[23,-86]})),k(24,B("digitando"))]},usarCelular:{nome:"usarCelular",dur:30,loop:!0,chaves:[k(0,B("celular")),k(5,B("celular",{armL:[12,-104]})),k(10,B("celular")),k(20,B("celular",{armL:[12,-102]})),k(30,B("celular"))]},comemorar:{nome:"comemorar",dur:40,chaves:[k(0,B("parado")),k(4,B("parado",{lift:6,legL:[4,.3],legR:[4,.3],armL:[14,-40],armR:[14,-40],handL:"fist",handR:"fist"})),k(10,B("comemorando",{lift:-60}),C.outCubic),k(18,B("comemorando",{lift:-40}),C.inQuad),k(24,B("comemorando",{lift:4,legL:[6,.3],legR:[6,.3]}),C.inQuad),k(32,B("comemorando",{lift:0}),C.outQuad),k(40,B("comemorando"))]},pular:{nome:"pular",dur:36,chaves:[k(0,B("parado")),k(6,B("agachado",{armL:[40,10],armR:[40,10]}),C.inOut),k(12,B("pulando"),C.outCubic),k(20,B("pulando",{lift:-54}),C.inQuad),k(26,B("agachado",{lift:0,armL:[30,-20],armR:[30,-20]}),C.inQuad),k(36,B("parado"),C.outQuad)]}};var Bu=(n,e=1,t=18)=>{let i=60*yo/t,s=Math.floor(n/i);for(let r of[s-1,s]){let o=r*i+Un(r*13.7+e)*i*.8,a=n-o;if(a>=0&&a<6)return a<1?.5:a<3?1:a<4?.6:a<5?.3:.1}return 0},zu=(n,e=1,t=.35)=>{let s=Math.floor(n/38),r=d=>[(Un(d*3.1+e)-.5)*2*t,(Un(d*7.7+e)-.5)*t],o=s*38+Un(s*5.3+e)*20,a=r(s-1),c=r(s),l=ku(n,o,o+2,C.linear);return n<o?a:[z(a[0],c[0],l),z(a[1],c[1],l)]},Ao=(n,e={})=>{let t=e.seed??1,i=e.calma??1,s=n/yo,r=Math.sin(s/5.3*Math.PI*2+t)*.6+Math.sin(s/7.9*Math.PI*2+t*2)*.4,o={breathe:(n/105+Un(t))%1,lean:r*1.4*i,headTilt:Math.sin(s/6.7*Math.PI*2+t*3)*1.6*i,blink:Bu(n,t,e.pisca??18)};return e.olhos!==!1&&(o.look=zu(n,t,.3*i)),o},Vu={passeio:{passoM:.55,perna:13,braco:12,joelho:.22,bob:8,lean:3,cot:-10},normal:{passoM:.7,perna:22,braco:24,joelho:.3,bob:14,lean:3,cot:-16},apressado:{passoM:.75,perna:30,braco:38,joelho:.38,bob:24,lean:7,cot:-30},trote:{passoM:.85,perna:34,braco:46,joelho:.55,bob:30,lean:8,cot:-80},correr:{passoM:1,perna:42,braco:58,joelho:.65,bob:38,lean:12,cot:-90},pontaPes:{passoM:.4,perna:14,braco:6,joelho:.45,bob:4,lean:9,cot:-84}},mi=(n,e="normal",t=1)=>{let i=Vu[e],s=n/i.passoM*Math.PI,r=Math.sin(s),o=Math.cos(s),a=Math.max(0,o)*i.joelho+.04,c=Math.max(0,-o)*i.joelho+.04,l=-Math.abs(Math.sin(s))*i.bob*.5+i.bob*.25;if(t===0)return{turn:0,legL:[4+4*Math.max(0,o),a],legR:[4+4*Math.max(0,-o),c],armL:[6+i.braco*.15*Math.max(0,-r),-8-i.braco*.2*Math.max(0,-r)],armR:[6+i.braco*.15*Math.max(0,r),-8-i.braco*.2*Math.max(0,r)],lift:l,lean:i.lean*.3};let d=t;return{turn:d*.92,legL:[d*i.perna*r,a],legR:[d*i.perna*r,c],armL:[-d*i.braco*r,d*i.cot*.3+(e==="correr"||e==="trote"?-d*70:0)],armR:[-d*i.braco*r,-d*i.cot*.3+(e==="correr"||e==="trote"?d*70:0)],fwdL:[i.braco*r,i.braco*r+i.cot*.3+8],fwdR:[-i.braco*r,-i.braco*r+i.cot*.3+8],lift:l,lean:d*i.lean,headTilt:d*1.5*Math.sin(s*2)}};var Gt=(n,e=0)=>{let t=(Math.imul(n|0,2654435761)^Math.imul(e|0,2246822507))>>>0;return t=t+1831565813>>>0,t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296};var To=(n,e)=>{let t=n;for(let i of e)n>i.f&&(t-=Math.min(n-i.f,i.dur));return t};var No=30,He=975/1.7,Oo=9.81,Gu=n=>Math.max(6,Math.round(2*Math.sqrt(2*n/Oo)*No)),Hu=n=>Math.max(3,Math.round(Math.sqrt(2*n/Oo)*No)),Wu=415,Uo=["x","y","rot","sx","sy","alpha","chao"],Xu={x:0,y:0,rot:0,sx:1,sy:1,alpha:1,chao:0},Fo=["rastro","linhas","linhasAng","aura","brilhoMao","raio","invis","branco","esticar","zzz","nuvem","cinza","punho"],Eo=new WeakMap,qu=n=>{let e=Eo.get(n);if(e)return e;let t=[...n.chaves].sort((a,c)=>a.f-c.f),i=t[0].pose??Dt("parado"),s={...Xu},r={},o=t.map(a=>(i=a.pose??i,s={...s,...a.corpo??{}},r={...r,...a.fx??{}},{f:a.f,pose:i,corpo:s,fx:r,e:a.e}));return Eo.set(n,o),o},Po=(n,e,t,i)=>{let s={...n};for(let r of i){let o=n[r]??0,a=e[r]??0;s[r]=z(o,a,t)}return s},Co=(n,e)=>{let t=qu(n);if(e<=t[0].f)return t[0];for(let i=1;i<t.length;i++)if(e<=t[i].f){let s=t[i-1],r=t[i],o=(r.e??C.smooth)($((e-s.f)/Math.max(1,r.f-s.f),0,1));return{f:e,pose:So(s.pose,r.pose,o),corpo:Po(s.corpo,r.corpo,o,Uo),fx:Po(s.fx,r.fx,o,Fo)}}return t[t.length-1]},Yu=[["armL",1],["armR",1],["fwdL",1],["fwdR",1],["headTilt",2],["headPitch",2],["handL",2],["handR",2]],Zu=(n,e,t)=>{if(t===1)return[n,e];let i={...n};return i.turn!==void 0&&(i.turn=-i.turn),i.lean!==void 0&&(i.lean=-i.lean),i.headTilt!==void 0&&(i.headTilt=-i.headTilt),[i,{...e,x:-e.x,rot:-e.rot}]},ko=(n,e,t=1,i=1)=>{let s=(n.eventos??[]).filter(p=>p.tipo==="hitstop").map(p=>({f:p.f,dur:p.dur??4})),r=To(e,s);i>1&&(r=Math.floor(r/i)*i);let o=n.loop?(r%n.dur+n.dur)%n.dur:$(r,0,n.dur),a=Co(n,o),c={...a.pose};for(let[p,m]of Yu)if(a.pose[p]!==void 0){let b=Co(n,n.loop?((o-m)%n.dur+n.dur)%n.dur:Math.max(0,o-m)).pose[p];b!==void 0&&(c[p]=b)}let l=c,d={...a.corpo},f={...a.fx};if(n.extra){let p=n.extra(o,r);if(p.pose&&(l={...wo(l,p.pose)}),p.corpo)for(let m of Uo)p.corpo[m]!==void 0&&(d[m]=m==="sx"||m==="sy"||m==="alpha"?d[m]*p.corpo[m]:d[m]+p.corpo[m]);if(p.fx)for(let m of Fo)p.fx[m]!==void 0&&(f[m]=Math.max(f[m]??0,p.fx[m]))}let[h,u]=Zu(l,d,t);return{pose:h,corpo:u,fx:f,q:o}};var gi=(n="parado",e={})=>Dt(n,e),q=(n={},e="parado")=>Dt(e,{turn:1,fwdL:[4,4],fwdR:[4,4],...n}),ue=(n={},e="parado")=>Dt(e,{turn:.35,...n}),y=(n,e,t,i,s)=>({f:n,pose:e,corpo:t,fx:i,e:s}),Ju=n=>4*n*(1-n),Gs=(n,e="correr")=>{let t=mi(n,e,1);return{legL:t.legL,legR:t.legR,fwdL:t.fwdL,fwdR:t.fwdR}},Ku=()=>({nome:"abaixar",dur:18,chaves:[y(0,gi()),y(3,gi("parado",{lift:-4})),y(11,gi("agachado"),{sy:.97},void 0,C.inOut),y(15,void 0,{sy:1.01}),y(18,void 0,{sy:1})]}),Ro=(n={})=>{let e=n.h??.5,t=n.dist??0,i=Gu(e),s=Math.round(7+4*Math.min(e,1.5)),r=12,o=s+1,a=q({legL:[-10,.8],legR:[12,.8],lean:16,fwdL:[-45,-15],fwdR:[-50,-20]});return{nome:"pulo",dur:o+i+r,chaves:[y(0,q()),y(Math.round(s*.6),a,{sy:.94}),y(s,q({legL:[-10,.9],legR:[12,.9],lean:18,fwdL:[-55,-20],fwdR:[-60,-25]}),{sy:.92}),y(o+1,q({legL:[12,0],legR:[-6,0],lean:6,fwdL:[155,160],fwdR:[140,150]}),{sy:1.1,sx:.95},void 0,C.outQuad),y(o+Math.round(i/2),q({legL:[-4,.55],legR:[26,.5],lean:4,fwdL:[120,100],fwdR:[105,90]}),{sy:1,sx:1}),y(o+i-1,q({legL:[2,.1],legR:[16,.1],fwdL:[70,60],fwdR:[60,50]})),y(o+i,q({legL:[-8,.8],legR:[12,.8],lean:18,fwdL:[40,20],fwdR:[30,10]}),{sy:.9,sx:1.04},void 0,C.linear),y(o+i+3,void 0,{sy:.96,sx:1}),y(o+i+r,q(),{sy:1},void 0,C.inOut)],eventos:[{f:o,tipo:"poeira",forca:.5},{f:o+i,tipo:"poeira",forca:.4+e*.5},...e>1?[{f:o+i,tipo:"tremor",forca:.2+e*.15}]:[]],extra:c=>{let l=$((c-o)/i,0,1);return{corpo:{y:c>o&&c<o+i?-Ju(l)*e*He:0,x:t*He*C.smooth(l)}}}}},$u=(n={})=>{let e=n.h??1,t=Hu(e),i=16,s=$(.92-e*.04,.8,.92);return{nome:"queda",dur:t+i+6,chaves:[y(0,ue({legL:[8,.35],legR:[12,.25],armL:[150,40],armR:[140,30],handL:"open",handR:"open"})),y(t,ue({legL:[16,.9],legR:[16,.9],lean:10,armL:[50,-20],armR:[50,-20]},"agachado"),{sy:s,sx:1.06},void 0,C.linear),y(t+3,void 0,{sy:.97,sx:1}),y(t+i,ue(),{sy:1},void 0,C.inOut),y(t+i+6,ue())],eventos:[{f:t,tipo:"poeira",forca:.6+e*.3},{f:t,tipo:"tremor",forca:$(.2+e*.15,0,.8)},...e>=2?[{f:t,tipo:"choque",forca:.6}]:[]],extra:r=>({corpo:{y:r<t?-e*He*(1-(r/t)**2):0},pose:r<t?{armL:[Math.sin(r*1.3)*18,0],armR:[Math.cos(r*1.3)*18,0]}:{}})}},ju=(n={})=>{let e=n.dist??6,t=18,i=23;return{nome:"arrancada",dur:i+10,chaves:[y(0,q()),y(5,q({lean:-10,fwdL:[-30,20],fwdR:[-30,20]}),{sx:.96}),y(9,q({lean:26,fwdL:[40,100],fwdR:[-50,40],handL:"fist",handR:"fist"}),{sx:1.04},void 0,C.outBack),y(t,void 0,{x:0},{linhas:.3,linhasAng:0}),y(t+1,void 0,{sx:1.25,sy:.92},{rastro:1,linhas:1}),y(i,void 0,{x:e*He,sx:1},{rastro:.6,linhas:1},C.inQuad),y(i+10,void 0,void 0,{rastro:0,linhas:0})],eventos:[{f:9,tipo:"poeira",forca:.4},{f:13,tipo:"poeira",forca:.5},{f:t,tipo:"poeira",forca:1.1,dir:-1}],extra:s=>s>=8?{pose:{...Gs(s*.42),lift:-6+Math.abs(Math.sin(s*1.5))*-8}}:{}}},Qu=(n={})=>{let e=(n.de??2.5)*He;return{nome:"derrapar",dur:36,chaves:[y(0,q({lean:14}),{x:-e},{linhas:.8,linhasAng:0}),y(6,q({lean:14}),{x:-.7*He},{linhas:.6},C.linear),y(9,q({lean:-18,legR:[38,.05],legL:[28,.65],fwdL:[70,80],fwdR:[-35,-20],handL:"open",handR:"open"}),{x:-.45*He,sy:.95},{linhas:.2}),y(20,void 0,{x:0,sy:1},{linhas:0},C.outCubic),y(25,q({lean:9,legR:[8,.1],legL:[6,.2],fwdL:[60,70],fwdR:[30,40]}),void 0,void 0,C.outQuad),y(36,q(),void 0,void 0,C.inOut)],eventos:[6,9,12,15,18].map(t=>({f:t,tipo:"poeira",forca:.7-(t-6)*.03,dir:-1})),extra:t=>t<7?{pose:Gs(t*.5)}:{}}},eh=(n={})=>{let e=(n.h??.45)*He,t=(n.dx??.55)*He;return{nome:"subir",dur:40,chaves:[y(0,q()),y(4,q({lean:4,headPitch:-6})),y(10,q({legR:[70,.95],lean:12,fwdL:[35,50],fwdR:[-25,-10]}),void 0,void 0,C.outQuad),y(14,q({legR:[62,.92],lean:22,fwdL:[45,60],fwdR:[-30,-10]})),y(26,q({legR:[0,.05],legL:[34,.7],lean:6,fwdL:[10,20],fwdR:[20,30]}),{y:-e,x:t},void 0,C.inOut),y(32,q({legL:[3,.1]}),{y:-e,x:t}),y(40,q(),{y:-e,x:t},void 0,C.outQuad)],eventos:[{f:13,tipo:"poeira",forca:.2}]}},th=(n,e=.3,t=.1)=>{let i=Wu*.98*.67*di,s=c=>{let l=(c%1+1)%1,d,f;if(l<.5)d=e/2-l/.5*e,f=.05;else{let h=(l-.5)/.5,u=.5-.5*Math.cos(h*Math.PI);d=-e/2+u*e,f=.05+.55*Math.sin(h*Math.PI)}return[Math.asin($((d-t)*He/i,-.9,.9))*180/Math.PI,f]},r=n/(2*e),o=s(r),a=s(r+.5);return{legR:o,legL:[-a[0],a[1]]}},nh=(n={})=>{let e=n.passo??.33,t=q({lean:28,fwdL:[78,84],fwdR:[74,80],handL:"open",handR:"open",pulsoL:-86,pulsoR:-86,legR:[0,0],legL:[0,0]});return{nome:"empurrar",dur:30,loop:!0,chaves:[y(0,t),y(30,t)],extra:(i,s)=>{let r=s/30*e,o=th(r);return{corpo:{x:r*He},pose:{...o,lean:Math.sin(r/.3*Math.PI)*1.2}}}}},Io=(n={})=>{let e=$(n.peso??.6,0,1),t=!!n.super,i=t?.6:1+e*.8,s=Math.round(14*i),r=Math.round(s+(t?6:28*i)),o=ue(t?{armL:[52,0],armR:[52,0],fwdL:[172,172],fwdR:[172,172],handL:"open",handR:"open",lean:-2,legL:[10,.05],legR:[10,.05]}:{armL:[39,-42],armR:[39,-42],handL:"hold",handR:"hold",lean:-4-4*e,legL:[9,.12+.1*e],legR:[9,.12+.1*e]});return{nome:t?"superForca":"carregar",dur:r+26,chaves:[y(0,ue()),y(Math.round(s*.6),ue({headPitch:-8,lean:6})),y(s,ue({legL:[16,.85],legR:[16,.85],lean:22,armL:[16,0],armR:[16,0],handL:"open",handR:"open"}),void 0,void 0,C.inOut),y(s+3,ue({legL:[16,.85],legR:[16,.85],lean:22,armL:[16,0],armR:[16,0],handL:"hold",handR:"hold"})),y(r,o,{sy:t?1.04:1},void 0,t?C.outBack:C.inOut),y(r+6,void 0,{sy:1}),y(r+26,o)],eventos:[{f:s+2,tipo:"pega"},...t?[{f:r,tipo:"poeira",forca:.8},{f:r,tipo:"tremor",forca:.35}]:[]],extra:a=>{let c=!t&&a>s+3&&a<r+4?.6+e:0;return{pose:{lean:c*(Gt(3,a)-.5)*3,lift:c*(Gt(5,a)-.5)*3}}}}},ih=()=>({nome:"arremessar",dur:40,chaves:[y(0,q({handL:"hold"})),y(10,q({lean:-12,fwdL:[-80,-10],fwdR:[70,80],handL:"hold",handR:"open",legR:[26,.2],legL:[16,.3]}),void 0,void 0,C.inOut),y(13,q({lean:-4,fwdL:[150,175],fwdR:[40,40],handL:"hold",handR:"open",legR:[24,.25],legL:[18,.1]}),{sx:1.03},{esticar:1},C.inQuad),y(15,q({lean:18,fwdL:[100,100],fwdR:[-20,-10],handL:"open",handR:"fist",legR:[22,.3],legL:[28,.05]}),{sx:1},{esticar:0},C.linear),y(22,q({lean:24,fwdL:[30,10],fwdR:[-30,-20],handL:"open",legR:[22,.35],legL:[30,.05]}),void 0,void 0,C.outQuad),y(40,q(),void 0,void 0,C.inOut)],eventos:[{f:15,tipo:"solta",onde:"mao"}]}),sh=()=>({nome:"chutar",dur:38,chaves:[y(0,q()),y(7,q({legR:[-38,.75],lean:8,fwdL:[45,60],fwdR:[-35,-20],handL:"fist",handR:"fist"}),void 0,void 0,C.inOut),y(9,q({legR:[12,.12],lean:-4,fwdL:[-20,-10],fwdR:[50,50],handL:"fist",handR:"fist"}),{sx:1.03},{esticar:1},C.inQuad),y(12,q({legR:[86,0],lean:-16,fwdL:[-45,-30],fwdR:[70,70],handL:"fist",handR:"fist"}),{sx:1},{esticar:0},C.outQuad),y(19,q({legR:[70,.15],lean:-12,fwdL:[-40,-30],fwdR:[60,60]})),y(28,q({legR:[12,.3],lean:2}),void 0,void 0,C.inOut),y(38,q(),void 0,void 0,C.outQuad)],eventos:[{f:9,tipo:"impacto",forca:.35,onde:"pe"}]}),rh=()=>({nome:"tropecar",dur:44,chaves:[y(0,q({legR:[18,.1],legL:[16,.2],fwdL:[-20,-10],fwdR:[20,20]})),y(4,q({legL:[38,.25],legR:[20,.1],lean:14,fwdL:[40,40],fwdR:[40,40]}),void 0,void 0,C.linear),y(9,q({legL:[40,.1],legR:[-10,.6],lean:10,fwdL:[160,150],fwdR:[130,170],handL:"open",handR:"open"}),{rot:30},void 0,C.inQuad),y(13,q({legL:[10,.1],legR:[0,.3],fwdL:[175,175],fwdR:[165,170],handL:"open",handR:"open"}),{rot:70,chao:.6},void 0,C.inQuad),y(16,q({legL:[4,.05],legR:[2,.15],fwdL:[178,178],fwdR:[172,172],handL:"open",handR:"open",lean:0}),{rot:92,chao:1,sy:.95},void 0,C.inQuad),y(19,void 0,{rot:88,sy:1},void 0,C.outQuad),y(22,void 0,{rot:90}),y(44,void 0,{rot:90})],eventos:[{f:16,tipo:"poeira",forca:.9,onde:"corpo"},{f:16,tipo:"tremor",forca:.4}]}),oh=()=>{let n=q({legL:[4,.05],legR:[2,.15],fwdL:[178,178],fwdR:[172,172],handL:"open",handR:"open"});return{nome:"levantarDoChao",dur:48,chaves:[y(0,n,{rot:90,chao:1}),y(6,n,{rot:90,chao:1}),y(13,q({fwdL:[95,95],fwdR:[92,92],handL:"open",handR:"open",legL:[4,.1],legR:[2,.2]}),{rot:72,chao:1},void 0,C.inOut),y(22,q({fwdL:[70,70],fwdR:[68,68],handL:"open",handR:"open",legL:[-60,1],legR:[-50,1]}),{rot:40,chao:1},void 0,C.inOut),y(31,q({fwdL:[40,40],fwdR:[20,20],legR:[80,.95],legL:[-20,1]}),{rot:14,chao:1},void 0,C.inOut),y(40,q({lean:8,legR:[6,.2],legL:[4,.2]}),{rot:0,chao:1},void 0,C.inOut),y(48,q(),{chao:1},void 0,C.outQuad)]}},ah=()=>({nome:"escorregar",dur:50,chaves:[y(0,q({legR:[18,.1],legL:[16,.2]})),y(3,q({legR:[55,0],legL:[10,.2],lean:-10,fwdL:[80,120],fwdR:[60,100],handL:"open",handR:"open"}),{rot:-25},void 0,C.linear),y(7,q({legR:[40,.1],legL:[30,.3],fwdL:[170,150],fwdR:[150,170],handL:"open",handR:"open"}),{rot:-80,y:-.45*He},void 0,C.outQuad),y(15,void 0,{rot:-84,y:-.48*He}),y(19,q({legR:[20,.2],legL:[10,.3],fwdL:[120,130],fwdR:[110,120],handL:"open",handR:"open"}),{rot:-90,y:0,chao:1,sy:.92},void 0,C.inQuad),y(23,void 0,{sy:1,rot:-88},void 0,C.outQuad),y(26,q({legR:[12,.1],legL:[6,.2],fwdL:[100,100],fwdR:[95,95]}),{rot:-90}),y(50,void 0,{rot:-90})],eventos:[{f:19,tipo:"poeira",forca:.9,onde:"corpo"},{f:19,tipo:"tremor",forca:.5}],extra:n=>n>=7&&n<18?{pose:{fwdL:[Math.sin(n*1.4)*30,Math.sin(n*1.4+1)*30],fwdR:[Math.cos(n*1.4)*30,Math.cos(n*1.4+1)*30],legR:[Math.sin(n*1.1)*14,0],legL:[Math.cos(n*1.1)*14,0]}}:{}}),ch=(n={})=>{let e=1800/(n.bpm??120),t=(i,s)=>ue({lean:7*i,legL:[i<0?16:6,.25],legR:[i>0?16:6,.25],armL:s?[150,30]:[40,-70],armR:s?[40,-70]:[150,30],handL:"point",handR:"point",headTilt:-6*i});return{nome:"dancar",dur:Math.round(4*e),loop:!0,chaves:[y(0,t(1,!0)),y(e,t(-1,!1),void 0,void 0,C.outBack),y(2*e,ue({armL:[160,14],armR:[160,14],handL:"open",handR:"open",legL:[14,.35],legR:[14,.35]}),void 0,void 0,C.outBack),y(3*e,ue({armL:[30,20],armR:[30,20],handL:"point",handR:"point",legL:[8,.5],legR:[8,.5],lean:0}),void 0,void 0,C.outBack),y(4*e,t(1,!0),void 0,void 0,C.outBack)],extra:i=>({corpo:{y:-Math.abs(Math.sin(i/e*Math.PI))*18}})}},lh=()=>({nome:"nadar",dur:30,loop:!0,chaves:[y(0,q({legL:[6,.1],legR:[2,.1]}),{rot:82}),y(30,void 0,{rot:82})],extra:n=>{let e=n/30*Math.PI*2;return{pose:{fwdL:[85+95*Math.cos(e),85+95*Math.cos(e)],fwdR:[85-95*Math.cos(e),85-95*Math.cos(e)],handL:"open",handR:"open",legL:[8*Math.sin(e*3),0],legR:[-8*Math.sin(e*3),0],headTilt:4*Math.sin(e)},corpo:{y:-6*Math.sin(e*2)}}}}),uh=()=>({nome:"cochilar",dur:84,loop:!0,chaves:[y(0,ue({headPitch:0,lean:1}),void 0,{zzz:.6}),y(58,ue({headPitch:-16,headTilt:5,lean:5,armL:[4,-2],armR:[4,-2]}),void 0,{zzz:1},C.inQuad),y(61,ue({headPitch:6,lean:-3,armL:[16,-6],armR:[16,-6]}),{y:-8},{zzz:0},C.outQuad),y(70,ue({headPitch:0,lean:1}),{y:0},void 0,C.outBounce),y(84,void 0,void 0,{zzz:.6})]}),hh=()=>({nome:"dormir",dur:90,loop:!0,chaves:[y(0,q({fwdL:[20,60],fwdR:[16,50],legL:[3,.1],legR:[6,.2]}),{rot:-90,chao:1},{zzz:1}),y(90,void 0,{rot:-90})],extra:n=>({corpo:{sx:1+.02*Math.sin(n/90*Math.PI*2)}})}),dh=()=>({nome:"espreguicar",dur:64,chaves:[y(0,ue()),y(8,ue({lift:4,headPitch:-6})),y(22,ue({armL:[172,18],armR:[172,18],handL:"fist",handR:"fist",lean:-6,headPitch:10,lift:-12,legL:[4,0],legR:[4,0]}),{sy:1.04},void 0,C.inOut),y(44,ue({armL:[176,10],armR:[176,10],handL:"open",handR:"open",lean:-8,headPitch:12,lift:-14}),{sy:1.05}),y(56,ue({armL:[30,-10],armR:[30,-10]}),{sy:.98},void 0,C.inQuad),y(64,ue(),{sy:1},void 0,C.outQuad)]}),fh=()=>({nome:"comer",dur:44,loop:!0,chaves:[y(0,ue({armR:[16,-60],handR:"hold",maoR:{em:"boca",dz:30},maoRk:0})),y(10,ue({handR:"hold",maoR:{em:"boca",dz:30},maoRk:1,headPitch:3}),void 0,void 0,C.inOut),y(24,ue({handR:"hold",maoR:{em:"boca",dz:30},maoRk:1,headPitch:-2})),y(34,ue({armR:[16,-60],handR:"hold",maoR:{em:"boca",dz:30},maoRk:0}),void 0,void 0,C.inOut),y(44,void 0)],extra:n=>n>12&&n<24?{pose:{headPitch:Math.sin(n*1.6)*3}}:{}}),ph=()=>({nome:"abracar",dur:50,chaves:[y(0,q()),y(8,q({fwdL:[70,40],fwdR:[70,40],armL:[40,10],armR:[40,10],handL:"open",handR:"open",lean:-4}),void 0,void 0,C.outBack),y(16,q({fwdL:[72,98],fwdR:[70,96],handL:"open",handR:"open",lean:10}),void 0,void 0,C.inOut),y(24,void 0,{y:-10,sy:1.02}),y(32,void 0,{y:0,sy:1}),y(50,void 0)],extra:n=>n>16?{pose:{lean:Math.sin(n*.25)*3}}:{}}),mh=()=>({nome:"brigaComica",dur:60,loop:!0,chaves:[y(0,gi(),{alpha:0},{nuvem:1}),y(60,void 0)],eventos:[]}),gh=()=>({nome:"decolar",dur:32,chaves:[y(0,ue()),y(8,ue({legL:[14,.8],legR:[14,.8],lean:8,armL:[30,10],armR:[30,10],handL:"fist",handR:"fist"},"agachado"),{sy:.88,sx:1.06},void 0,C.inOut),y(10,ue({legL:[2,0],legR:[2,0],armR:[176,2],armL:[14,-30],handL:"fist",handR:"fist",lean:0}),{sy:1.3,sx:.82},{rastro:.8,linhas:1,linhasAng:-Math.PI/2},C.linear),y(14,void 0,{sy:1.12,sx:.92}),y(24,void 0,{sy:1.05,sx:.96},{rastro:.5}),y(32,void 0,void 0,{rastro:0,linhas:0})],eventos:[{f:10,tipo:"poeira",forca:1.3},{f:10,tipo:"choque",forca:.7},{f:10,tipo:"tremor",forca:.4}],extra:n=>({corpo:{y:n>10?-Math.pow((n-10)/14,2)*3.5*He:0}})}),bh=()=>({nome:"voar",dur:48,loop:!0,chaves:[y(0,q({fwdL:[178,178],fwdR:[-4,-4],handL:"fist",handR:"fist",legL:[6,.05],legR:[-4,.2]}),{rot:78,y:-.6*He},{linhas:.8,linhasAng:0}),y(48,void 0)],extra:n=>({corpo:{y:Math.sin(n/48*Math.PI*2)*14,rot:Math.sin(n/48*Math.PI*2+1)*2},pose:{legR:[-4+Math.sin(n/24*Math.PI*2)*4,0]}})}),_h=(n={})=>({nome:"pairar",dur:60,loop:!0,chaves:[y(0,ue({legL:[5,.2],legR:[3,.35],armL:[26,-12],armR:[26,-12],handL:"open",handR:"open"}),{y:-(n.h??.35)*He},{aura:.45}),y(60,void 0)],extra:e=>{let t=e/60*Math.PI*2;return{corpo:{y:Math.sin(t)*12},pose:{legL:[5+Math.sin(t-.8)*3,0],legR:[3+Math.sin(t-1.2)*3,0],armL:[Math.sin(t-.5)*4,0],armR:[Math.sin(t-.7)*4,0]}}}}),xh=(n={})=>{let e=(n.de??3)*He,t=8,i=q({legR:[66,1],legL:[62,1],lean:42,fwdL:[4,-4],fwdR:[-70,-40],handL:"fist",handR:"open",headPitch:-8});return{nome:"pousoHeroi",dur:72,chaves:[y(0,q({legL:[10,.3],legR:[16,.4],fwdL:[160,160],fwdR:[150,150],handL:"fist",handR:"fist"}),{y:-e},{rastro:.8,linhas:1,linhasAng:Math.PI/2}),y(t,i,{y:0,sy:.9,sx:1.06,chao:1},{rastro:0,linhas:0},C.inQuad),y(t+3,void 0,{sy:1,sx:1},void 0,C.outQuad),y(40,i,{chao:1}),y(50,q({legR:[40,.8],legL:[20,.6],lean:12,fwdL:[20,20],fwdR:[-20,-10],headPitch:4}),{chao:1},void 0,C.inOut),y(60,q({lean:-3,headPitch:6},"orgulhoso"),{chao:1},void 0,C.inOut),y(72,q({},"orgulhoso"),{chao:1})],eventos:[{f:t,tipo:"impacto",forca:.85},{f:t,tipo:"hitstop",dur:4},{f:t,tipo:"choque",forca:1},{f:t,tipo:"rachadura"},{f:t,tipo:"poeira",forca:1.5}]}},vh=(n={})=>{let e=(n.dist??4)*He,t=8,i=12;return{nome:"superVelocidade",dur:40,chaves:[y(0,q()),y(6,q({lean:-6,legL:[6,.3],legR:[6,.3],fwdL:[-20,10],fwdR:[-20,10]})),y(t,q({lean:32,fwdL:[60,120],fwdR:[-50,30],handL:"fist",handR:"fist"}),{x:0,sx:1.2},{rastro:1,linhas:1,linhasAng:0},C.linear),y(i,q({lean:-16,legR:[36,.05],legL:[26,.6],fwdL:[70,70],fwdR:[-40,-20]}),{x:e,sx:1},{rastro:.6,linhas:.4},C.linear),y(17,void 0,{x:e+.22*He},{rastro:0,linhas:0},C.outQuad),y(26,q({lean:2}),{x:e+.18*He},void 0,C.inOut),y(40,q({},"orgulhoso"),void 0,void 0,C.inOut)],eventos:[{f:t,tipo:"poeira",forca:1,dir:-1},{f:i,tipo:"poeira",forca:.9,dir:-1},{f:i+3,tipo:"poeira",forca:.6,dir:-1}],extra:s=>s>=t&&s<i?{pose:Gs(s*.6)}:{}}},Mh=(n={})=>{let e=n.dur??90,t=ue({maoL:{em:"testa"},maoLk:1,armL:[150,120],handL:"point",armR:[84,8],handR:"open",headTilt:-5,headPitch:-4,lean:-2,legL:[8,.1],legR:[8,.1]});return{nome:"telecinese",dur:e,chaves:[y(0,ue()),y(4,ue({headPitch:-3,lift:2})),y(12,t,void 0,{aura:0},C.outBack),y(30,t,void 0,{aura:.8,brilhoMao:.8},C.inOut),y(e-10,t,void 0,{aura:.9,brilhoMao:1}),y(e,t)],extra:i=>{let s=$((i-12)/40,0,1)*1.4;return{pose:{headTilt:(Gt(8,i)-.5)*s*2,armR:[(Gt(9,i)-.5)*s*3,(Gt(10,i)-.5)*s*3]}}}}};var yh=()=>({nome:"soco",dur:38,chaves:[y(0,q({handL:"fist",handR:"fist",fwdL:[30,110],fwdR:[30,110]})),y(6,q({lean:-8,fwdL:[-40,60],fwdR:[50,120],handL:"fist",handR:"fist",legR:[22,.3],legL:[20,.15]}),void 0,void 0,C.inOut),y(8,q({lean:18,fwdL:[90,90],fwdR:[-10,70],handL:"fist",handR:"fist",legR:[24,.35],legL:[28,0]}),{sx:1.08},{esticar:1},C.inQuad),y(9,void 0,{sx:1},{esticar:0}),y(18,void 0),y(30,q({handL:"fist",handR:"fist",fwdL:[30,110],fwdR:[30,110]}),void 0,void 0,C.inOut),y(38,void 0)],eventos:[{f:8,tipo:"impacto",forca:.7,onde:"mao"},{f:8,tipo:"hitstop",dur:5},{f:8,tipo:"faiscas",onde:"mao"},{f:8,tipo:"choque",forca:.4,onde:"mao"}]}),Sh=(n={})=>{let e=(n.dist??2)*He;return{nome:"teleporte",dur:36,chaves:[y(0,ue()),y(4,ue({lift:3}),{sy:.92,sx:1.06}),y(8,void 0,{sx:.05,sy:1.3},{branco:1},C.inCubic),y(9,void 0,{alpha:0}),y(17,void 0,{alpha:0,sx:.05,sy:1.3}),y(18,void 0,{alpha:1,sx:.05,sy:1.3},{branco:1}),y(22,void 0,{sx:1.15,sy:.92},{branco:.3},C.outCubic),y(26,void 0,{sx:1,sy:1},{branco:0},C.inOut),y(36,void 0)],eventos:[{f:9,tipo:"pop",onde:"corpo"},{f:18,tipo:"pop",onde:"corpo"}],extra:t=>({corpo:{x:t>=13?e:0}})}},Lo=(n={})=>{let[e,t]=n.volta?[1,0]:[0,1];return{nome:n.volta?"aparecer":"ficarInvisivel",dur:30,chaves:[y(0,ue(),void 0,{invis:e}),y(4,ue({headPitch:-3}),void 0,{invis:e}),y(24,ue(),void 0,{invis:t},C.inOut),y(30,void 0)]}},wh=(n={})=>{let e=n.carga??42,t=10+e,i=n.disparo??30,s=q({legR:[30,.5],legL:[30,.4],lean:-6,fwdL:[-35,40],fwdR:[-30,45],handL:"open",handR:"open"}),r=q({legR:[32,.45],legL:[34,.15],lean:10,fwdL:[90,90],fwdR:[87,87],handL:"open",handR:"open"});return{nome:"raio",dur:t+i+16,chaves:[y(0,q()),y(10,s,void 0,{aura:0,brilhoMao:.2},C.inOut),y(t-2,s,void 0,{aura:.9,brilhoMao:1},C.inQuad),y(t,r,{x:0},{raio:1,aura:1},C.outBack),y(t+8,void 0,{x:-.15*He},void 0,C.outCubic),y(t+i,void 0,void 0,{raio:1,aura:.6}),y(t+i+6,void 0,void 0,{raio:0,aura:0,brilhoMao:0}),y(t+i+16,q(),{x:-.15*He},void 0,C.inOut)],eventos:[{f:t,tipo:"impacto",forca:.65,onde:"maos"},{f:t,tipo:"tremor",forca:.4},{f:t,tipo:"poeira",forca:.8,dir:-1}],extra:o=>{let a=o>10&&o<t?(o-10)/e*1.5:0;return{pose:{lean:(Gt(14,o)-.5)*a*2,lift:(Gt(15,o)-.5)*a*2}}}}},Do=(n={})=>{let e=n.escala??1.8;return{nome:e>=1?"crescer":"encolher",dur:34,chaves:[y(0,ue()),y(4,ue({lift:2}),{sx:1.04,sy:.95}),y(26,ue({},e>=1?"orgulhoso":"medo"),{sx:e,sy:e},void 0,C.outElastic),y(34,void 0)],eventos:[{f:4,tipo:"faiscas",onde:"corpo"}]}},Ah=()=>({nome:"congelarTempo",dur:40,chaves:[y(0,ue()),y(8,ue({armR:[120,70],handR:"fist",headPitch:-3}),void 0,{cinza:0},C.outBack),y(12,ue({armR:[124,66],handR:"point"}),void 0,{cinza:0}),y(20,void 0,void 0,{cinza:1},C.outCubic),y(40,ue({},"orgulhoso"),void 0,{cinza:1},C.inOut)],eventos:[{f:12,tipo:"estalo",onde:"mao"}]}),Hs={abaixar:Ku,pulo:Ro,pulao:()=>Ro({h:1.1,dist:.6}),queda:$u,arrancada:ju,derrapar:Qu,subir:eh,empurrar:nh,carregar:Io,arremessar:ih,chutar:sh,tropecar:rh,levantarDoChao:oh,escorregar:ah,dancar:ch,nadar:lh,cochilar:uh,dormir:hh,espreguicar:dh,comer:fh,abracar:ph,brigaComica:mh,decolar:gh,voar:bh,pairar:_h,pousoHeroi:xh,superVelocidade:vh,telecinese:Mh,soco:yh,superForca:()=>Io({super:!0}),teleporte:Sh,ficarInvisivel:()=>Lo(),aparecer:()=>Lo({volta:!0}),raio:wh,crescer:()=>Do({escala:1.7}),encolher:()=>Do({escala:.45}),congelarTempo:Ah};var Ws=n=>({...n,anat:void 0}),bi={Ivou:Bs,"Ivou (tapa-olho)":fo,Davi:fi,"Davi ciborgue":go,Ca\u00EDque:Ws(zs),"Dona Lu":Bt(Ws(Vs),{fem:!0}),"V\xF3 Dita":Bt(Ws(vo),{fem:!0}),Nara:Bt(po,{fem:!0}),Vereador:mo,Professor:bo,Amigo:_o,Garota:Bt(xo,{fem:!0})},Th=[["Parado","parado"],["M\xE3os na cintura","maosNaCintura"],["Bra\xE7os cruzados","bracosCruzados"],["Apontando","apontando"],["Acenando","acenando"],["Pensando","pensando"],["Dando de ombros","deOmbros"],["Comemorando","comemorando"],["M\xE3os na cabe\xE7a","maosNaCabeca"],["M\xE3o no peito","maoNoPeito"],["Explicando","explicando"],["Mexendo no celular","celular"],["Agachado","agachado"],["Susto","susto"],["Medo","medo"]],Eh=[["Pulo","pulo"],["Empurrar","empurrar"],["Carregar peso","carregar"],["Arremessar","arremessar"],["Chutar","chutar"],["Dan\xE7ar","dancar"],["Comer","comer"],["Espregui\xE7ar","espreguicar"],["Soco","soco"],["Voar","voar"],["Pouso de her\xF3i","pousoHeroi"],["Telecinese","telecinese"]],Ph=[["Nada",""],["X\xEDcara","xicara"],["Copo","copo"],["Garrafa","garrafa"],["Celular","celular"],["Livro","livro"],["Microfone","microfone"],["Lupa","lupa"],["Sacola","sacola"],["Guarda-chuva","guardaChuva"],["Vassoura","vassoura"]],Ch=[["Neutro","neutral"],["Sorriso","smile"],["Rindo","laugh"],["Surpreso","surprise"],["Bravo","angry"],["Triste","sad"],["Preocupado","worried"],["Convencido","smug"]],Rh=[["Frente",0],["3/4",45],["De lado",90],["3/4 de costas",135],["De costas",180],["3/4 de costas",225],["De lado",270],["3/4",315]],St=n=>document.getElementById(n),Fn=St("quem"),bn=St("pose"),_n=St("objeto"),_i=St("rosto"),yt=St("giro"),zo=St("tocar"),Vo=St("girar"),mt=St("palco"),Ih=St("vistas"),xi=(n,e)=>e.forEach(([t,i])=>{let s=document.createElement("option");s.textContent=t,s.value=i,n.append(s)}),Go=(n,e)=>{let t=document.createElement("optgroup");t.label=n,xi(t,e),bn.append(t)};xi(Fn,Object.keys(bi).map(n=>[n,n]));xi(_n,Ph);xi(_i,Ch);Go("Poses",Th.map(([n,e])=>[n,"p:"+e]));Go("Movimentos",[["Andando","andar:normal"],["Correndo","andar:correr"],...Eh.map(([n,e])=>[n,"a:"+e])]);var qs=0,Bn=!matchMedia("(prefers-reduced-motion: reduce)").matches,Ht=!1,Xs=new Map,Ys=(n,e,t,i,s=!1)=>{let r=n.getContext("2d"),[o,a]=bn.value.split(":"),c=n.width,l=n.height;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,c,l);let d,f=0,h=0,u=0,p=1,m=1;if(o==="a"){let _=Xs.get(a);_||Xs.set(a,_=Hs[a]());let v=ko(_,_.loop?t:t%(_.dur+20));d=v.pose,h=v.corpo.y,u=v.corpo.rot,p=v.corpo.sx,m=v.corpo.sy}else o==="andar"?d={...Dt("parado"),...mi(t/30*(a==="correr"?3:1.3),a,1)}:d=Dt(a,Ao(t,{seed:3}));let b=(e>180?e-360:e)/90;if(d={...d,turn:b,perfil:!0,expr:_i.value},delete d.face,_n.value){d.propR=_n.value,d.handR="hold";let _=d.armR??[8,-6];!["sacola","vassoura"].includes(_n.value)&&!d.maoR&&Math.abs(_[0])<40&&_[1]>-50&&_[1]<60&&(d.armR=[14,-100],d.fwdR=void 0,d.maoRk=0)}let g=Math.min(l/1060,c/560)*i;r.setTransform(g,0,0,g,c/2-300*g+f,l-1040*g),s&&(r.fillStyle="rgba(0,40,44,.28)",r.beginPath(),r.ellipse(300,978,150*Math.max(.55,1+h/900),20,0,0,7),r.fill()),r.translate(300,975+h),r.scale(p,m),r.translate(0,-415),r.rotate(u*(e>180?-1:1)*Math.PI/180),r.translate(-300,-560),ks(new sn(r),bi[Fn.value].anat?bi[Fn.value]:Bt(bi[Fn.value]),d)},Ho=Rh.map(([n,e])=>{let t=document.createElement("button"),i=document.createElement("canvas"),s=document.createElement("span");return i.width=200,i.height=340,s.textContent=n,t.type="button",t.append(i,s),t.onclick=()=>{yt.value=String(e),Ht=!1,Zs()},Ih.append(t),{b:t,c:i,a:e}}),xn=()=>{zo.textContent=Bn?"Pausar":"Tocar",Vo.textContent=Ht?"Parar de girar":"Girar sozinho",St("graus").textContent=yt.value+"\xB0";let n=+yt.value;Ho.forEach(e=>e.b.setAttribute("aria-pressed",String(Math.abs((n-e.a+540)%360-180)<23)))},zn=()=>{let n=mt.getBoundingClientRect(),e=Math.min(2,devicePixelRatio||1),t=Math.round(n.width*e),i=Math.round(n.height*e);(mt.width!==t||mt.height!==i)&&(mt.width=t,mt.height=i),Ys(mt,+yt.value,qs,1.04,!0)},Zs=()=>{Ho.forEach(n=>Ys(n.c,n.a,bn.value[0]==="a"?Math.round((Xs.get(bn.value.slice(2))??Hs[bn.value.slice(2)]()).dur*.45):8,1)),xn(),zn()};[Fn,bn,_n,_i].forEach(n=>n.onchange=()=>{qs=0,Zs()});yt.oninput=()=>{Ht=!1,xn(),zn()};zo.onclick=()=>{Bn=!Bn,xn()};Vo.onclick=()=>{Ht=!Ht,xn()};var kn=null;mt.onpointerdown=n=>{kn=n.clientX,mt.setPointerCapture(n.pointerId),Ht=!1};mt.onpointermove=n=>{kn!==null&&(yt.value=String((Math.round(+yt.value+(n.clientX-kn)*.7)+360)%360),kn=n.clientX,xn(),zn())};mt.onpointerup=mt.onpointercancel=()=>{kn=null};window.desenhar=Ys;var Bo=0,Wo=n=>{n-Bo>32&&(Bo=n,Bn&&qs++,Ht&&(yt.value=String((+yt.value+3)%360),xn()),(Bn||Ht)&&zn()),requestAnimationFrame(Wo)};yt.value="45";_n.value="xicara";_i.value="smile";var Lh=new ResizeObserver(zn);Lh.observe(mt);Zs();requestAnimationFrame(Wo);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
