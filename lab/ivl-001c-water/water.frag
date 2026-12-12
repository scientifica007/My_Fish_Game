#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform float time,aspect,depth,clarity,sun,rays,caustics,surface,particles,palette;
uniform int quality;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .58*noise(p)+.28*noise(p*2.03+4.)+.14*noise(p*4.11-3.);}
float lace(vec2 p,float t){
 p+=.22*vec2(sin(p.y*1.4+t*.37),cos(p.x*1.2-t*.3));
 float a=sin(p.x*1.7+p.y*.86+t*.24),b=sin(p.y*1.9-p.x*.64-t*.19),c=sin(p.x*.93-p.y*1.31+t*.31);
 float d=abs(a+b*.72+c*.55);
 return exp(-d*d*13.)*(.65+.35*sin(p.x+p.y+t*.2));
}
void main(){
 vec2 p=vec2(uv.x,1.-uv.y);float y=p.y,x=(p.x-.5)*aspect;
 float t=time;float d=clamp(y*depth,0.,1.);
 vec3 shallow=mix(vec3(.025,.66,.76),vec3(.025,.61,.49),palette);
 vec3 deep=mix(vec3(.006,.075,.19),vec3(.006,.10,.17),palette);
 vec3 col=mix(shallow,deep,smoothstep(0.,1.,d));
 float haze=fb(vec2(x*2.1,y*3.5)+vec2(t*.025,-t*.016));
 col+=vec3(.015,.095,.11)*haze*(.4+.6*clarity);
 float lightX=.15;float glow=exp(-pow((x-lightX)*1.35,2.)-y*4.3);
 col+=sun*glow*vec3(.18,.29,.24);
 // Underwater view of the surface: perspective, wave-driven warped light cells.
 float surfEdge=.105+.024*sin(x*8.+t*.5)+.012*cos(x*17.-t*.38);
 float band=1.-smoothstep(surfEdge,surfEdge+.085,y);
 vec2 sp=vec2(x*6./(.48+y*3.5),y*44.);float cell=lace(sp,t*.85);
 col=mix(col,col*.68+vec3(.07,.29,.32)*surface+sun*surface*vec3(.65,.79,.70)*pow(cell,2.4),band*surface);
 // Soft ray fan from a common light source, no flash or random temporal jumps.
 float ang=(x-lightX)/(.21+y);float fan=0.;
 for(int i=0;i<7;i++){if(quality==0&&i>=4)break;float f=float(i);float center=-.94+f*.30+.035*sin(t*.24+f);float w=.047+.025*sin(f*2.);fan+=exp(-pow((ang-center)/w,2.))*(.54+.34*sin(f*2.7+1.+t*.19));}
 float rayFade=smoothstep(.025,.16,y)*exp(-y*(2.2+2.1*(1.-clarity)));
 col+=vec3(.22,.48,.49)*fan*rayFade*rays*sun;
 // Sand sample plane only, not a full-screen caustic overlay.
 float horizon=.73;float floorMask=smoothstep(horizon-.015,horizon+.055,y);float z=max(.035,y-horizon+.045);
 vec2 floorP=vec2(x/z*1.5,2.8/z);
 float grain=noise(floorP*4.5);float bed=fb(floorP*.37);
 vec3 sand=mix(vec3(.09,.36,.38),vec3(.63,.60,.39),smoothstep(.04,.28,z));
 sand*=.78+.27*bed+.09*grain;float ca=lace(floorP*.85,t)*smoothstep(.045,.115,z);
 if(quality>0)ca=.72*ca+.28*lace(floorP*1.31+6.,-t*.78)*smoothstep(.045,.115,z);
 sand+=vec3(.66,.74,.42)*ca*ca*caustics*sun*smoothstep(.035,.22,z);
 col=mix(col,sand,floorMask);
 // Sparse deterministic drifting motes: fixed cells, continuous motion with soft edges.
 vec2 q=vec2(x*19.,y*19.)+vec2(-t*.16,t*.24);vec2 id=floor(q),f=fract(q);
 vec2 off=.2+.6*vec2(hash(id+2.),hash(id+9.));float mote=(1.-smoothstep(.018,.049,length(f-off)))*step(.81,hash(id+17.));
 col+=vec3(.5,.73,.69)*mote*particles*(1.-floorMask)*(.45+.55*clarity);
 float vign=1.-.23*pow(abs(p.x-.5)*2.,2.)-.06*y;
 color=vec4(clamp(col*vign,0.,1.),1.);
}
