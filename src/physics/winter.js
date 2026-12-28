const winterPhysics=(()=>{const{sin:c,cos:G,min:d,max:h,exp:v,abs:k,sqrt:I}=Math,y=t=>d(1,h(0,t));function w(t){return t=y(t),t*t*(3-2*t)}const a=334e3,b=8;function g(t,e=t<0){return 6.112*v(e?22.46*t/(272.62+t):17.62*t/(243.12+t))}function q(t,e,n,o,s,r){const i=c(o*1.7+e*31e-5+n/510-.44),f=y(.38+.55*s+.26*c(73e-5*e-n/126+o)),m=-5.4+6.65*i+1.1*c(.001*e+n/225+o),l=d(100,72+19*f+12*s+3*c(67e-5*e+n/157));t.temp=m,t.cloud=f,t.humidity=l,t.vapour=g(m,!1)*l*.01,t.wind=r,t.rate=s;const u=m-.055*(100-l);return t.wet=w((u+3.6)/4.3),t.pellets=(1-t.wet)*w((s-.51)/.46)*.19,t.rain=w((u-.25)/2.45),t.density=72+34*y(r/12)+92*t.wet+70*t.pellets,t.mmHour=8*s,t.flux=t.mmHour*b/3600,t.fall=t.flux*(1-t.rain)/t.density,t.drift=(1-t.wet*.94)*(1-t.rain),t}function z(t,e,n,o,s){const r=c(.119*e+1.23+.46*c(n)+.0017*t),i=6.15+1.58*c(1.42*e-.108*t+n)+1.16*c(.59*e+.058*t)+.76*c(2.31*e-.28*t+n*3);return(o&1?1:-1)*h(-1,d(1,r*2.7))*i*s}function H(t,e,n,o){return o*(1.15+1.04*c(.34*e+.018*t+n))}function L(t,e,n,o,s){const r=.5+.3*c(t*.021-e*.136+n)+.2*c(t*.057+e*.31+1.6*n),i=w((k(t)-90)/130),f=w((r-.62)/.38)*i,m=(.045+.19*r+.13*f)*(1-.4*o),u=w((c(.046*t-.52*e+n)+.47*c(.083*t-.31*e)-.51)/.89)*(1-.82*o)*i,P=w((c(n+36e-5*t-e/102)-.76)/.23);return y((1-P)*m*(1-s)+(.81+.19*r)*s+u*(.22-.16*s))}function M(t=0,e=0,n=0){return{temp:t,ice:e,water:n,snow:0,depth:0,density:100,runoff:0}}function x(t,e,n){let o=t.temp*n+e;if(o<0&&t.water>0){const s=d(t.water,-o/a);t.water-=s,t.ice+=s,o+=s*a}else if(o>0&&(t.snow||t.ice)){const s=d(t.snow,o/a);t.snow-=s,t.water+=s,o-=s*a;const r=d(t.ice,h(0,o/a));t.ice-=r,t.water+=r,o-=r*a}t.temp=o/n}function p(t,e,n,o,s,r,i){const f=5+3.8*s,m=n*(e.vapour-g(t.temp))*(6e-6+28e-8*s),l=t.temp<0,u=h(l?-t.ice:-t.water,m);l?t.ice+=u:t.water+=u;const P=o*(12+61*(1-e.cloud));x(t,n*((e.temp-t.temp)*f-P+r)+u*(l?2834e3:25e5),i)}function C(t,e,n,o=1,s=1){const r=e.flux*n*s;t.water+=r*e.rain;const i=r*(1-e.rain);i&&(t.density=(t.snow+i)/(t.snow/t.density+i/e.density),t.snow+=i),p(t,e,n,o,e.wind,9*(e.temp+.75-t.temp),15800+2100*t.snow);const f=h(0,t.water-.42-.04*t.snow);t.water-=f,t.runoff+=f,t.density+=(d(365,225+140*e.wet)-t.density)*(1-v(-n*(17e-5+42e-5*e.wet))),t.depth=t.snow/t.density}function D(t,e,n){return y(1-e/(410+100*n))*(1-v(-t/(18+46e-5*e*e)))}return{atmosphere:q,precipitation:L,wind:z,axial:H,layer:M,settle:C,heat:p,exchange:x,compact:D,saturation:g,acceleration:b,fusion:a}})(),fallingCrystalGLSL=`
 uniform vec4 snowPhase;
 vec4 crystal(float f,float grain,vec3 seed,float t){
  // Decouple hydrometeor class from position across the snowfall volume.
  float kind=fract(dot(seed,vec3(139.73,54.29,67.17)));
  float wet=snowPhase.x;
  float drop=step(1.-snowPhase.z,kind);
  float pellet=step(1.-snowPhase.y-snowPhase.z,kind)-drop;
  float dry=.41+.58*f+.31*grain-.17*smoothstep(.35,.91,f);
  float change=1.08+.81*f-dry;
  float speed=dry+1.27*pellet+4.*drop;
  float inertia=.08+.46*f*f+.23*grain;
  // Integrate speed over the history of the air mass. Multiplying the
  // current speed by scene age would reverse the fall at a cold front.
  return vec4(speed+wet*change,min(1.,inertia+.21*wet+.44*pellet+.7*drop),
   (.009+.037*f*f)*(1.+.17*wet-.55*pellet-.73*drop),t*speed+snowPhase.w*change);
 }`;
