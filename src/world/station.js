const pumpIslands=Array.from({length:4},(s,o)=>{const C=o%2?16.65:9.35,x=o<2?4.7:-4.7;return{x:C,z:x,w:1.65,d:4.98,pumpZ:x+.68,number:o+1,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043E\u0441\u0442\u0440\u043E\u0432\u043A\u043E\u043C \u0410\u0417\u0421"}}),priceTower={x:16.65,z:14.9,w:2.28,d:1.18,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441\u043E \u0441\u0442\u0435\u043B\u043E\u0439 \u0410\u0417\u0421"},shopFront=22.3,stationRoofs=[{width:16.2,length:21},{width:17,length:20},{width:16.7,length:19}];function canopyExposure(){const s=stationPose();if(!s)return 1;const{width:o,length:C}=stationRoofs[winterBlock(distance).chain],x=max(abs(s.x-13)-o*.5,abs(s.z)-C*.5);return smoothSnow((x+2.5)/3)}const stationSolids=[...pumpIslands,priceTower,{x:shopFront+2.25,z:0,w:5.2,d:16,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u043E\u043C \u0410\u0417\u0421"}];function stationPose(){const s=winterBlock(distance).station,o=distance-s;return abs(o)>36?null:{x:offset-vergeShift,z:-o,angle:yaw-heading(s)}}const stationBrands=[{network:"lukoil",name:"\u041B\u0423\u041A\u041E\u0419\u041B",grade:100,quality:100,price:1.8,color:"#cb1025",stripe:"#ff2635",ink:"#ff382f",shop:"\u041C\u0418\u041D\u0418\u041C\u0410\u0420\u041A\u0415\u0422"},{network:"bashneft",name:"\u0411\u0410\u0428\u041D\u0415\u0424\u0422\u042C",grade:95,quality:85,price:1.2,color:"#00874b",stripe:"#c50264",ink:"#6dff9d",shop:"\u043C\u0430\u0440\u043A\u0435\u0442"},{network:"gazprom",name:"\u0413\u0410\u0417\u041F\u0420\u041E\u041C\u041D\u0415\u0424\u0422\u042C",grade:98,quality:95,price:1.5,color:"#0054b5",stripe:"#0083e0",ink:"#eafaff",shop:"\u041A\u0410\u0424\u0415"}];function stationAtlas(s){const o=surface(2048,2048),C={},x=stationBrands[s],{color:v,stripe:M,ink:N}=x,u="#f6f7fa",$="#151921";function r(a,n,t,f,i){o.fillStyle=i,o.fillRect(a,n,t,f)}function y(a,...n){o.fillStyle=a,o.beginPath();for(let t=0;t<n.length;t+=2)o.lineTo(n[t],n[t+1]);o.fill()}function d(a,n,t,f,i,p,V="bold Arial"){const P=V.indexOf(" ");o.font=V.slice(0,P)+" "+f+"px "+V.slice(P+1),o.textAlign="center",o.textBaseline="middle",o.fillStyle=i,o.save(),o.translate(n,t),o.scale(min(1.3,p/o.measureText(a).width),1),o.fillText(a,0,0),o.restore()}function z(a,n,t,f,i,p){o.save(),o.translate(n,t),o.beginPath(),o.rect(0,0,f,i),o.clip(),p(f,i),o.restore(),C[a]=[(n+1)/2048,1-(t+i-1)/2048,(f-2)/2048,(i-2)/2048]}function Q(a,n,t){o.save(),o.translate(a,n),o.scale(t/100,t/100),s===0?(r(-50,-50,100,100,v),o.lineWidth=10,o.lineCap="round",o.lineJoin="round",o.strokeStyle=u,o.stroke(new Path2D("M-37 -34V24Q-37 37 -24 37H38L18 -2L36 -35 M-17 -34V6C-17 21 5 21 5 6V-35"))):s===1?(disk(o,0,0,49,"#00bf61"),o.beginPath(),o.arc(0,0,49,0,tau),o.clip(),y("#ec0082",-50,-50,50,-50,50,-25,0,9,-50,-25),y("#c0e79d",-50,-28,0,2,0,27,-50,-3),y(u,0,2,50,-29,50,-4,0,27)):(o.fillStyle=v,o.fill(new Path2D("M0 -50Q22 -19 0 7Q10 -15 0 -29Q-10 -15 0 7Q-22 -19 0 -50 M-4 9Q-25 43 7 28L-4 16L8 4H36V42H4Q-38 42 -35 10V-3H-4Z"))),o.restore()}function S(a,n,t,f,i){s===0?(d("\u041B\u0423\u041A",a-t*.25,n,f,i,t*.49,"900 Arial"),d("\u0419\u041B",a+t*.335,n,f,i,t*.32,"900 Arial"),o.save(),o.translate(a+t*.08,n),o.scale(t*.00144,f*.009),o.fillStyle=i,o.fill(new Path2D("M0 -49C-13 -21 -50 -7 -50 12C-50 52 50 52 50 12C50 -7 13 -21 0 -49M-7 30Q-45 18 -15 -10Q-27 12 -7 30Z"),"evenodd"),o.restore()):(Q(a-t*.43,n,f*1.08),d(x.name,a+t*.07,n,f*.84,i,t*.84,"900 Arial"))}function A(a){if(s===0){if(r(0,0,2048,144,a?v:"#d2d6d9"),a)r(72,77,1170,5,u);else for(const t of[-1,1])for(let f=0;f<3;f++){const i=1024+t*(958-f*49);y(v,i,24,i-21*t,24,i-52*t,72,i-21*t,120,i,120,i-30*t,72)}S(a?1640:1040,75,a?535:632,113,a?u:"#eb0c1a")}else if(s===1)r(0,0,2048,144,"#30363a"),y(v,816,0,2048,0,2048,144,743,144),y(M,1520,0,2048,0,2048,144,1447,144),y("#54ffa0",744,140,810,1,1522,1,1514,12,818,12,754,140),r(1520,0,528,9,"#ff62b3"),S(378,75,647,102,u);else{r(0,0,2048,144,v),r(0,0,859,144,u);for(let t=0;t<4;t++)for(let f=0;f<5;f++){const i=780+f*58+t*16,p=t*36;y((f+t)%3?"#0071cd":u,i,p,i+44,p,i+66,p+31,i+22,p+31)}S(392,71,694,105,v)}for(let t=0;t<2048;t+=144)r(t,0,1.8,144,"#10172851");r(0,134,2048,10,"#00000042")}z("front",0,0,2048,144,()=>A(!1)),z("side",0,160,2048,144,()=>A(!0));const h=[String(x.grade),"92","\u0414\u0422","\u0413\u0410\u0417"],g=["$"+x.price.toFixed(2),"$1.10","$1.30","$0.80"];z("totem",0,328,448,1680,()=>{r(0,0,448,1680,s===1?"#242c30":u),s===0&&r(0,0,448,422,v),Q(224,207,s===0?398:298),d(x.name,224,484,76,s===1?u:v,406,"900 Arial"),s===1&&y("#00bf63",0,755,448,553,448,1388,0,1388),r(22,570,404,103,s===1?"#1f252b":"#dce4ec"),d("\u0410\u0418-"+x.grade,222,626,78,s===1?u:"#1284c9",372,"italic Arial"),h.forEach((a,n)=>{const t=712+147*n;o.fillStyle="#0c131b",o.beginPath(),o.roundRect(15,t,418,126,s===0?42:9),o.fill(),d(a,84,t+65,62,"#dbe1ec",110),o.shadowColor=N,o.shadowBlur=9,d(g[n],281,t+66,89,N,271,"bold Arial"),o.shadowBlur=0}),r(0,1340,448,146,s===1?M:v),d("24 \u0447   \u2022   \u041A\u0410\u0424\u0415",224,1415,54,u,401),r(0,1494,448,186,"#32383f"),d("\u2192",224,1570,154,u,304)}),z("pump",464,328,640,768,()=>{r(0,0,640,768,"#c7cace"),r(14,14,612,380,$);for(let a=0;a<3;a++)r(207,45+a*110,358,89,"#a5baa2"),d(["\u0421\u0423\u041C\u041C\u0410","\u041B\u0418\u0422\u0420\u042B","\u0426\u0415\u041D\u0410"][a],106,87+a*110,30,u,152),d(a===2?g[0]:a?"0.00":"$0.00",389,92+a*110,67,$,310,"bold Arial");r(15,419,610,101,v),h.forEach((a,n)=>{const t=48+147*n;r(t,555,105,159,"#353844"),r(t+12,570,81,75,[M,"#269448","#2b75b6","#15171b"][n]),d(a,t+52,608,40,u,75),r(t+27,668,52,19,"#9b9e8e")}),d(x.name,320,473,53,u,567)});for(let a=0;a<4;a++)z("number"+a,464+386*a,1112,370,208,()=>{r(0,0,370,208,v),r(0,159,370,49,"#151921"),d(String(a+1),95,80,144,u,138),d("\u0415\u0412\u0420\u041E 5",251,79,40,u,176),d("\u0410\u0418-"+x.grade+"    92    \u0414\u0422    \u0413\u0410\u0417",185,183,31,u,339)});z("shop",464,1340,1536,185,()=>{r(0,0,1536,185,s===1?M:v),d(x.shop,464,95,120,u,821),d("24   |   \u041A\u0410\u0424\u0415",1214,95,68,u,530)}),z("panel",1120,328,896,768,()=>{if(r(0,0,896,768,"#ccd5de"),s===1)y(v,0,574,896,8,896,768,0,768),y(M,361,768,896,442,896,768);else if(s===2)for(let a=0;a<3;a++)y(v,130+a*196,734,289+a*196,734,450+a*196,573,298+a*196,573);Q(452,361,263)}),z("shelves",464,1544,1568,488,()=>{const a=rng(6432+s);r(0,0,1568,488,gradient(o,0,488,"#f3d9a8","#967a51","#3a2a27"));for(let n=0;n<11;n++){const t=n*144,f=n<3||n===8;if(r(t+12,24,121,7,"#fffada"),n===5||n===6){r(t,107,142,87,"#412c20"),d(n===5?"\u041A\u041E\u0424\u0415":"\u0412\u042B\u041F\u0415\u0427\u041A\u0410",t+71,133,18,"#ffecb3",130);for(let p=0;p<3;p++)r(t+15,153+12*p,55+a()*65,3,"#c09876");r(t,282,144,177,"#643c24"),r(t,276,144,12,"#ba9b79"),r(t+18,238,56,38,"#261e20");continue}const i=f?66:175+Math.floor(a()*42);r(t,i,137,455-i,"#292929"),r(t+5,i+5,126,37,f?"#d8fbff":v);for(let p=438;p>i+80;p-=55){const V=~~(a()*360);r(t+4,p,130,6,"#a69b90");for(let P=0;P<8;P++){const D=21+a()*24,l=t+7+15.7*P;r(l,p-D,13,D,"hsl("+(V+a()*32)+",49%,"+(23+a()*39)+"%)"),r(l,p-D*.78,12,6,"#fff7e29a"),r(l+1,p+1,8,4,"#ffe6ae"),f&&r(l+3,p-D-5,6,6,"#aeb4b6")}}f&&r(t+4,i+46,3,382-i,"#efffff")}});const B=tex(o);return B.anisotropy=8,{map:B,areas:C}}function stationMesh(s,o){const C=[],x=[],v=[],M=[],N=[],u=new T.BoxGeometry,$=new T.PlaneGeometry,r=new T.CylinderGeometry(1,1,1,12),y=new T.Object3D,d=new T.Matrix3,z=new T.Vector3,Q=new T.Color,{color:S,stripe:A}=stationBrands[s],h="#8a9197",g="#e1e4e6",B="#11151c",a="#383e48",n=1,t=2,f=3,i=4,p=5,V=6,P=7;function D(e,c,O,Z,w,q,H,j,K=0,b=null,k=0){const L=C.length/3,_=e.attributes;y.position.set(c,O,Z),y.scale.set(w,q,H),y.rotation.set(0,k,0),y.updateMatrix(),d.getNormalMatrix(y.matrix),Q.set(j).convertLinearToSRGB();const X=b&&o[b];for(let I=0;I<_.position.count;I++)z.fromBufferAttribute(_.position,I).applyMatrix4(y.matrix),C.push(z.x,z.y,z.z),z.fromBufferAttribute(_.normal,I).applyMatrix3(d).normalize(),x.push(z.x,z.y,z.z),v.push(Q.r,Q.g,Q.b,K),X?M.push(X[0]+_.uv.getX(I)*X[2],X[1]+_.uv.getY(I)*X[3]):M.push(0,0);if(e.index)for(const I of e.index.array)N.push(L+I);else for(let I=0;I<_.position.count;I++)N.push(L+I)}const l=(...e)=>D(u,...e),E=(e,c,O,Z,w,q,H=0,j=V)=>D($,e,c,O,Z,w,1,g,j,q,H),ee=-Math.PI/2;function te(e,c,O){const Z=new T.CatmullRomCurve3(e.map(q=>new T.Vector3(...q))),w=new T.TubeGeometry(Z,e.length*2,c,6,!1);D(w,0,0,0,1,1,1,O,n)}const{width:F,length:G}=stationRoofs[s],R=13;l(R,4.87,0,F,.19,G,g,f),l(R,5.04,0,F+.07,.11,G+.07,a,n),l(R,5.55,0,F,.96,G,s===1?a:h,n),l(R,6.06,0,F+.06,.07,G+.06,h,n),l(R,6.14,0,F,.11,G,"#98a8b8",p);for(let e=0;e<17;e++){const c=.14+.095*sin(e*1.35+s)+.044*cos(e*2.7);l(R-F/2+.5*F/17+e*F/17,6.13-c*.26,G/2,.99*F/17,c,.42,"#dfeaff",p)}function oe(e,c,O,Z,w){const q=new T.PlaneGeometry(1,1,1,5),H=q.attributes.position;if(s===2)for(let j=0;j<H.count;j++)H.setZ(j,.19*(1-4*H.getY(j)**2));q.computeVertexNormals(),D(q,e,5.55,c,O,1.01,1,g,V,w,Z)}for(const e of[-1,1])oe(R,e*(G/2+.011),F,e===1?0:Math.PI,"front"),oe(R+e*(F/2+.011),0,G,e*Math.PI/2,"side"),l(R,4.935,e*(G/2+.012),F,.051,.035,A,t),l(R+e*(F/2+.012),4.935,0,.035,.051,G,A,t),l(R+e*3.65,4.69,0,.47,.21,G-.44,h,n),l(R+e*3.65,4.586,0,.34,.037,G-.47,a,n);for(const e of[-7.3,-2.5,2.5,7.3])for(const c of[6.9,13,19.1])l(c,4.77,e,.59,.056,.61,a),l(c,4.731,e,.43,.042,.46,"#effaff",t);const{x:U,z:W}=priceTower;l(U,.26,W,priceTower.w,.6,priceTower.d,h),l(U,.59,W,2.3,.09,1.19,g,p),l(U,4.02,W,1.92,7.06,.53,s===1?a:S,n);for(const e of[-1,1])E(U,4.04,W+e*.27,1.84,6.94,"totem",e===1?0:Math.PI),l(U+e*.954,4.04,W,.026,6.96,.07,s===1?"#48f580":A,t);l(U,7.59,W,1.98,.11,.63,g,p);const Y=new T.Shape;Y.moveTo(-.5,-.4);for(const[e,c]of[[-.31,-.5],[.31,-.5],[.5,-.4],[.5,.4],[.31,.5],[-.31,.5],[-.5,.4]])Y.lineTo(e,c);Y.closePath();const ae=new T.ExtrudeGeometry(Y,{depth:1,bevelEnabled:!1}).rotateX(-Math.PI/2).center();function ne({x:e,z:c,w:O,d:Z,pumpZ:w,number:q}){const H=q-1;D(ae,e,.09,c,O,.24,Z,h,n),D(ae,e,.222,c,1.57,.035,4.91,"#575b60");for(const b of[-1,1]){const k=c+b*2.39;te([[e-.7,.22,k-b*.35],[e-.7,.52,k-b*.35],[e-.55,.56,k],[e+.55,.56,k],[e+.7,.52,k-b*.35],[e+.7,.22,k-b*.35]],.044,s===1?A:S)}const j=c-1.08;l(e,2.48,j,.78,4.7,.78,g,n);for(const b of[-1,1])l(e+b*.38,2.5,j,.058,4.49,.81,S,n);l(e,.5,j,.85,.58,.86,a,n),l(e,4.54,j,1.04,.22,1.12,h,n),l(e,4.43,j,.9,.07,.94,a),s===1&&(l(e,3.55,w-.73,.87,2.43,3.02,g),E(e-.44,3.55,w-.73,3.02,2.43,"panel",ee,P),l(e,1.26,w+.66,.86,2.17,.25,A),E(e,2.5,w+.79,.85,4.48,"panel",0,P));const K=s===1?w+.87:j+.44;l(e,3.28,K,1.12,.65,.13,a),E(e,3.28,K+.07,1.08,.61,"number"+H);for(const b of[-1,1])E(e+b*.456,3.19,j,.97,.55,"number"+H,b*Math.PI/2);l(e,1.11,w,.85,1.78,1.22,g,n),l(e,.41,w,.9,.35,1.29,a,n),l(e,2.16,w,.94,.33,1.58,S,n),l(e,2.34,w,.96,.042,1.61,h,n),E(e,1.2,w+.613,.826,1.39,"panel",0,P);for(const b of[-1,1])E(e+b*.43,1.38,w,1.03,1.15,"pump",b*Math.PI/2,P),l(e+b*.44,1.975,w,.058,.035,1.12,a,n);for(let b=0;b<4;b++){const k=e-.309+b*.203,L=w+.66+b*.027;l(k,1.53,L,.17,.74,.13,B),l(k,1.54,L+.074,.087,.33,.083,[A,"#268759","#2454ab","#262527"][b],n),l(k,1.64,L+.117,.115,.126,.092,a),l(k,1.42,L+.115,.062,.17,.061,h,n),te([[k,2.08,L],[k+.045,1.86,L+.094],[k+.055,.52,L+.25],[k,.335,L+.29],[k-.073,.49,L+.32],[k-.069,1.19,L+.26],[k,1.45,L+.14]],.021,B)}D(r,e-.44,.61,c+1.79,.139,.77,.139,"#b31a10",n),D(r,e-.44,.99,c+1.79,.073,.1,.073,h,n),l(e-.44,1.04,c+1.79,.19,.085,.067,B),l(e-.44,.72,c+1.925,.146,.204,.014,g)}pumpIslands.forEach(ne);const m=shopFront;l(m+2.42,1.93,0,4.7,4.05,15.58,h),l(m+2.31,4.08,0,5.31,.28,16.42,a,n),l(m+2.31,4.28,0,5.35,.17,16.47,g,p),l(m-.18,3.54,0,.47,.86,16.26,s===1?a:S),E(m-.421,3.53,0,7.12,.84,"shop",ee),l(m+2.33,3.54,7.88,4.77,.86,.24,S),E(m+2.33,3.53,8.018,4.48,.67,"shop"),l(m+2.46,4.67,-3,2.38,.67,3.84,a,n),l(m+2.46,5.04,-3,2.43,.107,3.9,g,p);for(let e=0;e<5;e++)l(m+1.24,4.46+e*.113,-3,.084,.05,3.75,h,n);for(const e of[-1,1]){l(m-.11,1.59,e*7.68,.67,3.18,.59,a,n),l(m-.46,1.64,e*7.69,.048,2.67,.119,A,t),l(m+2.33,1.52,e*7.81,4.77,3.13,.052,a,n),l(m+2.33,3.09,e*7.87,4.85,.068,.12,"#ffdea7",t);for(let c=0;c<17;c++)l(m+.19+c*.164,1.71,e*7.9,.074,2.63,.18,s===1?"#af835c":h,n);l(m+3.72,1.28,e*7.85,1.24,2.56,.075,h,n),l(m+3.31,1.24,e*7.92,.21,.057,.091,a,n),l(m-.41,1.47,e*.76,.37,2.94,.17,a,n),l(m-.41,1.25,e*.67,.21,.053,1.29,g),l(m-.42,1.25,e*.67,.21,.032,1.28,S)}l(m-.39,2.92,0,.51,.23,1.71,a,n),l(m-.39,2.79,0,.41,.035,1.4,"#ffe2ac",t),l(m-.37,1.5,0,.16,2.71,.055,a,n),l(m-.27,.155,0,.71,.32,14.95,"#706c68");for(let e=-5;e<=5;e++){const c=e*1.35;l(m-.22,1.7,c,.044,2.65,1.33,"#87a0b0",i),l(m-.26,.38,c,.18,.16,1.34,h,n),(e===-3||e===4)&&E(m-.29,1.49,c,.75,.93,"panel",ee,P),l(m-.26,1.71,c-.66,.11,2.74,.073,a,n),l(m-.26,2.47,c,.11,.053,1.33,a,n),l(m-.32,3.04,c,.2,.04,.84,"#ffe9bd",t)}for(const e of[-.19,.19])l(m-.46,1.46,e,.052,.71,.047,h,n);const J=new T.BufferGeometry;for(const[e,c,O]of[["position",C,3],["normal",x,3],["paint",v,4],["uv",M,2]])J.setAttribute(e,new T.Float32BufferAttribute(c,O));return J.setIndex(N),J.computeBoundingSphere(),J}const serviceArea=(()=>{const s=[],o=new T.Mesh,C=new T.Vector4,x=new T.Vector3,v=new T.Vector2;uniforms.stationOrigin={value:C},uniforms.stationAxes={value:v},uniforms.stationTint={value:x};const M=surface(256,128),N=tex(M),u=new T.Vector2;N.generateMipmaps=!1,N.minFilter=T.LinearFilter;let $,r;function y(S){const A=fuel.meter;if(!A||A.station!==S){u.set(0,0);return}const h=pumpIslands[A.number-1];u.set(h.x+.43*A.side,h.pumpZ);const g=fuel.amount,B=A.litres.toFixed(2);$===g&&r===B||($=g,r=B,M.fillStyle="#a5baa2",M.fillRect(0,0,256,128),M.font="bold 43px Arial",M.textAlign="right",M.textBaseline="middle",M.fillStyle="#151921",M.fillText("$"+g,240,32),M.fillText(B,240,96),N.needsUpdate=!0)}const d={...beamUniforms,pumpFace:{value:u},pumpLCD:{value:N},atlas:{value:null},grain:{value:noise},stationOrigin:uniforms.stationOrigin,stationTint:uniforms.stationTint},z=new T.ShaderMaterial({...horizonBlend,uniforms:d,vertexShader:`
   attribute vec4 paint;
   varying vec3 local,world,nor,eye,roadNormal;
   varying vec2 tile;
   varying vec4 pigment;
   void main(){
    local=position;world=(modelMatrix*vec4(position,1.)).xyz;
    nor=normal;eye=(cameraPosition-world)*mat3(modelMatrix);
    roadNormal=mat3(modelMatrix)*normal;
    pigment=paint;tile=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
   }`,fragmentShader:headlightsGLSL+`
   uniform sampler2D atlas,grain,pumpLCD;
   uniform vec2 pumpFace;
   uniform vec4 stationOrigin;
   uniform vec3 stationTint;
   varying vec3 local,world,nor,eye,roadNormal;
   varying vec2 tile;
   varying vec4 pigment;
   float randomAt(vec2 st){return texture2D(grain,st/512.).r;}
   float sq(float t){return t*t;}
   void main(){
    vec3 n=normalize(nor),v=normalize(eye);
    vec2 st=abs(n.y)>.6?local.xz:abs(n.x)>.6?local.zy:local.xy;
    float grit=randomAt(st*162.),streak=randomAt(st*vec2(34.,1.4));
    float grime=.82+.17*streak+.1*grit;
    float kind=pigment.w;
    vec3 base=pigment.rgb;
    vec3 led=vec3(0.),spec=vec3(0.);
    float gloss=.025;
    if(kind>5.5){
     vec3 ink=texture2D(atlas,tile).rgb;
     if(pumpFace.x>0.&&abs(local.x-pumpFace.x)<.01&&abs(local.z-pumpFace.y)<.52){
      vec2 px=vec2(tile.x,1.-tile.y)*2048.-vec2(464.,328.);
      float y=px.y-45.;
      if(px.x>=207.&&px.x<565.&&y>=0.&&y<199.&&mod(y,110.)<89.){
       float row=floor(y/110.)+mod(y,110.)/89.;
       ink=texture2D(pumpLCD,vec2((px.x-207.)/358.,1.-row*.5)).rgb;
      }
     }
     base=ink;
     if(kind<6.5){
      float bright=max(ink.r,max(ink.g,ink.b));
      float sat=bright-min(ink.r,min(ink.g,ink.b));
      float source=smoothstep(.78,.97,bright);
      if(local.y>5.&&local.z<12.)source*=.85+.15*smoothstep(.16,.41,sat);
      led=ink*(.19+.83*source);
      gloss=.11;
     }else if(tile.x<.54&&tile.y>.61&&local.y>1.38){
      led=ink*.51;
     }
    }else if(kind>4.5){
     base*=.59+.36*grit;
     led=vec3(.09,.11,.14);
    }else if(kind>3.5){
     // Parallax through the glass. Recessed rows of packages, cool
     // refrigerators, the dark door opening and reflections of the forecourt.
     vec2 room=local.zy-v.zy*(1.15/max(.21,-v.x));
     vec2 shopUV=clamp(vec2(.5+room.x/21.,room.y/3.35),.003,.997);
     vec3 store=texture2D(atlas,(vec2(464.,16.)+shopUV*vec2(1568.,488.))/2048.).rgb;
     float door=step(abs(local.z),.66);
     float frost=smoothstep(.33,.51,abs(fract(local.z/1.35+.5)-.5)+.07*streak);
     vec3 back=store*mix(1.,.64,door)*(.91+.14*streak);
     vec3 ray=reflect(-v,n);
     // Project the reflected ray onto the nearer row of canopy supports
     // and the ceiling. Reflections follow the car as it passes the glass.
     vec2 hit=local.zy+ray.zy*(16.65-local.x)/min(-.08,ray.x);
     float post=1.-smoothstep(.32,.68,abs(abs(hit.x+1.08)-4.7));
     vec2 ceiling=local.xz+ray.xz*(4.71-local.y)/max(.04,ray.y);
     vec2 bulbs=vec2(ceiling.x-13.-6.1*clamp(round((ceiling.x-13.)/6.1),-1.,1.),
      abs(ceiling.y)-(abs(ceiling.y)>4.9?7.3:2.5));
     float shine=exp(-dot(bulbs,bulbs)*5.)*step(.04,ray.y);
     float fresnel=.09+.46*sq(1.-abs(dot(v,n)));
     vec3 reflection=vec3(.09,.13,.19)+.36*stationTint*post*step(.0,hit.y)*step(hit.y,4.79)+vec3(1.35)*shine;
     led=mix(back*.93,reflection,fresnel)+vec3(.047,.06,.073)*frost;
     base=vec3(.045,.067,.085);gloss=.19;
    }else if(kind>2.5){
     float seam=abs(fract(local.x*4.)-.5);
     base*=.72+.28*smoothstep(.0,.075,seam+fwidth(local.x));
    }else if(kind>1.5){
     led=base*1.35;
    }else if(kind>.5)gloss=.32;
    float occlusion=.48+.52*smoothstep(.13,.74,local.y);
    float belowRoof=1.-smoothstep(4.79,4.96,local.y);
    float under=belowRoof*(1.-smoothstep(9.,13.,abs(local.z)));
    vec3 energy=vec3(.007,.009,.016)+under*vec3(.019,.024,.033);
    if(local.x>21.6){
     float endWall=smoothstep(7.5,7.92,abs(local.z));
     energy+=vec3(.99,.74,.49)*endWall*exp(-1.51*abs(3.08-local.y));
     energy+=vec3(.38,.31,.25)*exp(-1.73*abs(3.-local.y));
    }
    vec3 beam=headlampLight(world)*crestShadow(world);
    vec3 surfaceNormal=normalize(roadNormal);
    vec3 towardLamps=normalize(vec3(0.,.648,-1.91)*signalFrame-world);
    energy+=beam*beam*(.12+.88*max(dot(towardLamps,surfaceNormal),0.));
    energy+=signals(world,surfaceNormal,vec3(0.),0.,1.);
    // Three rows of four fixtures. Keep highlights local to brushed
    // metal, wet paint and the shop windows, not the entire structure.
    if(under>0.){
     for(int i=0;i<3;i++)for(int j=0;j<4;j++){
      vec3 l=vec3(6.9+6.1*float(i),4.7,(float(j)-1.5)*4.88)-local;
      float fall=1./(1.+dot(l,l)*.24);
      vec3 light=normalize(l),halfway=normalize(light+v);
      float diffuse=max(0.,dot(n,light));
      energy+=vec3(.42,.459,.51)*diffuse*fall*under;
      spec+=vec3(.8,.87,1.)*pow(max(0.,dot(n,halfway)),40.)*fall*gloss*under*6.;
     }
     if(kind>2.5&&kind<3.5){
      vec2 d=vec2(mod(local.x-3.85,6.1)-3.05,mod(local.z,4.88)-2.44);
      energy+=vec3(.023,.026,.031)+.35*exp(-dot(d,d)*1.95);
     }
    }
    energy+=stationTint*stationTint*.092*exp(-2.*abs(local.y-5.22));
    if(kind<1.5){
     // Cladding joints, road grime and a narrow grazing reflection.
     float joint=1.-smoothstep(.0,.018+fwidth(local.y),abs(fract(local.y*.78)-.5));
     base*=1.-.24*joint;
     spec+=vec3(.21,.26,.33)*gloss*pow(max(0.,1.-abs(dot(n,v))),3.)*(.72+.35*streak);
    }
    float salt=(1.-smoothstep(.15,1.15,local.y))*(.12+.25*streak)*grit;
    base=mix(base,vec3(.5,.46,.39),salt);
    vec3 result=sqrt(base*base*energy*grime*occlusion+led*led+spec);
    float d=length(eye);
    float fog=exp(-(.0026+.008*snowDensity)*d);
    result=mix(vec3(.159,.216,.297),result,fog);
    gl_FragColor=vec4(result,stationOrigin.w);
   }`});o.material=z,o.visible=!1,o.renderOrder=1,scene.add(o);let Q=-1;return{model:o,place(S,A,h){let g=winterBlock(distance);lampVisibility(g.end-distance)>0&&(g=winterBlock(g.end));const B=g.station,a=B-distance,n=lampVisibility(a);if(C.w=n,o.visible=n>0,!n)return 0;y(B);const t=g.chain;if(Q!==t){if(!s[t]){const{map:V,areas:P}=stationAtlas(t);s[t]={map:V,geo:stationMesh(t,P)}}o.geometry=s[t].geo,d.atlas.value=s[t].map,o.name=stationBrands[t].name,x.fromArray([[1,.07,.045],[.07,1,.34],[.035,.39,1]][t]),Q=t}const f=roadPoint(B,vergeShift),i=f.x-S.x,p=f.z-S.z;o.position.set(i*A-p*h,roadHeight(B)-chassisHeave,-p*A-i*h),o.rotation.y=yaw-heading(B),o.updateMatrix(),C.set(o.position.x,o.position.y,o.position.z,n),v.set(cos(o.rotation.y),sin(o.rotation.y));for(let V=0;V<2;V++){const P=lamps[V].set(6.9,4.71,V?7.3:-7.3).applyMatrix4(o.matrix);lampPower[V]=.21*n,aura(n*.15,P.x,P.y,P.z,5,5)}return 2}}})();
