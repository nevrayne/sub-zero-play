const winterPhysics=(()=>{const{sin:s,cos:I,min:d,max:w,exp:v,abs:P,sqrt:R}=Math,h=t=>d(1,w(0,t));function f(t){return t=h(t),t*t*(3-2*t)}const b=matter.water.fusion;function p(t,e=t<0){return 6.112*v(e?22.46*t/(272.62+t):17.62*t/(243.12+t))}function x(t,e,n,c,o,i){const r=s(c*1.7+e*31e-5+n/510-.44),a=h(.38+.55*o+.26*s(73e-5*e-n/126+c)),l=-5.4+6.65*r+1.1*s(.001*e+n/225+c),m=d(100,72+19*a+12*o+3*s(67e-5*e+n/157));t.temp=l,t.cloud=a,t.humidity=m,t.vapour=p(l,!1)*m*.01,t.wind=i,t.rate=o;const u=l-.055*(100-m);return t.wet=f((u+3.6)/4.3),t.pellets=(1-t.wet)*f((o-.51)/.46)*.19,t.rain=f((u-.25)/2.45),t.density=72+34*h(i/12)+92*t.wet+70*t.pellets,t.mmHour=8*o,t.flux=t.mmHour/3600,t.fall=t.flux*(1-t.rain)/t.density,t.drift=(1-t.wet*.94)*(1-t.rain),t}function k(t,e,n,c,o){const i=s(.119*e+1.23+.46*s(n)+.0017*t),r=6.15+1.58*s(1.42*e-.108*t+n)+1.16*s(.59*e+.058*t)+.76*s(2.31*e-.28*t+n*3);return(c&1?1:-1)*w(-1,d(1,i*2.7))*r*o}function q(t,e,n,c){return c*(1.15+1.04*s(.34*e+.018*t+n))}function C(t,e,n,c,o){const i=.5+.3*s(t*.021-e*.136+n)+.2*s(t*.057+e*.31+1.6*n),r=f((P(t)-90)/130),a=f((i-.62)/.38)*r,l=(.045+.19*i+.13*a)*(1-.4*c),u=f((s(.046*t-.52*e+n)+.47*s(.083*t-.31*e)-.51)/.89)*(1-.82*c)*r,y=f((s(n+36e-5*t-e/102)-.76)/.23);return h((1-y)*l*(1-o)+(.81+.19*i)*o+u*(.22-.16*o))}function L(t=0,e=0,n=0){return{temp:t,ice:e,water:n,snow:0,depth:0,density:100,runoff:0}}function z(t,e,n){thermal.resolve(t,t.snow||0,t.ice,t.water,t.temp*n+e,n,!1,!0)}function g(t,e,n,c,o,i,r,a=0){const l=thermal.convection(o),m=n*(e.vapour-p(t.temp))*thermal.vapourRate(o),u=t.temp<0,y=w(u?-t.ice:-t.water,m);u?t.ice+=y:t.water+=y;const D=c*thermal.skyLoss(e.cloud),G=thermal.capacity(r,t.snow+t.ice,t.water)*t.temp+a+n*((e.temp-t.temp)*l-D+i)+y*thermal.latent(t.temp);thermal.resolve(t,t.snow,t.ice,t.water,G,r)}function H(t,e,n,c=1,o=1){const i=e.flux*n*o;t.water+=i*e.rain;const r=i*(1-e.rain);r&&(t.density=(t.snow+r)/(t.snow/t.density+r/e.density),t.snow+=r);const a=r*matter.ice.heat*(d(0,e.temp)-t.temp)+i*e.rain*matter.water.heat*(w(0,e.temp)-t.temp);g(t,e,n,c,e.wind,9*(e.temp+.75-t.temp),matter.road.capacity,a);const l=w(0,t.water-.42-.04*t.snow);t.water-=l,t.runoff+=l,t.density+=(d(365,225+140*e.wet)-t.density)*(1-v(-n*(17e-5+42e-5*e.wet))),t.depth=t.snow/t.density}function M(t,e,n){return h(1-e/(410+100*n))*(1-v(-t/(18+46e-5*e*e)))}return{atmosphere:x,precipitation:C,wind:k,axial:q,layer:L,settle:H,heat:g,exchange:z,compact:M,saturation:p,fusion:b}})(),fallingCrystalGLSL=`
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
