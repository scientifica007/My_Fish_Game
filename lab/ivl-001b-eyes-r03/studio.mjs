import {makeEyes,updateEyes,blink,closure,rigActive} from './eyes.mjs';
import {STATES,SEQUENCE,target,blend,eventState} from './emotion.mjs';
import {makeGrid,turnScale} from './mesh.mjs';
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),status=$('status');
const defaults={rate:1,wave:.55,fin:.65,zoom:.8,light:1,backdrop:'water',intensity:1,tau:.16,emotion:'original',event:'safe',gazeX:0,gazeY:0},v=k=>Number($(k).value);
const vs=`#version 300 es
precision highp float;
precision highp int;
in vec2 uv;out vec2 texUV;
uniform float phase,amp,fin,turn,widthClip,heightClip;
void main(){float q=clamp((.82-uv.x)/.82,0.,1.),q2=q*q,w=sin(phase-4.1*q),c=cos(phase-4.1*q),y=(.5-uv.y)*.5;
float edge=smoothstep(.14,.44,abs(uv.y-.5)),end=(1.-smoothstep(.15,.66,uv.x))*edge;
float x=uv.x-.5+.045*amp*q2*(.5+.5*c)+.009*fin*end*cos(phase-2.6*q);
y=y*(1.-.13*amp*q2*(.5+.5*c))+.045*amp*q2*w+.014*fin*end*sin(phase-2.6*q);
gl_Position=vec4(x*widthClip*turn,y*heightClip,0.,1.);texUV=uv;}`;
const fs=`#version 300 es
precision highp float;
precision highp int;
in vec2 texUV;uniform sampler2D art;uniform highp sampler2DArray faces;uniform float weights[7];uniform highp sampler2DArray eyeArt;uniform float eyeEnabled,gazeX,gazeY,blinkAmount;uniform float light;out vec4 color;
void main(){vec4 t=texture(art,texUV);vec2 p=(texUV*vec2(1400.,700.)-vec2(898.,140.))/vec2(367.,400.);vec2 fp=(texUV*vec2(1400.,700.)-vec2(860.,110.))/460.;vec4 pm=vec4(t.rgb*t.a,t.a);if(all(greaterThanEqual(fp,vec2(0.)))&&all(lessThanEqual(fp,vec2(1.)))){for(int i=1;i<7;i++){if(weights[i]>.0001){vec4 f=texture(faces,vec3(fp,float(i-1)));pm+=weights[i]*(vec4(f.rgb*f.a,f.a)-vec4(t.rgb*t.a,t.a));}}}vec3 rgb=pm.a>0.00001?pm.rgb/pm.a:vec3(0.);
if(eyeEnabled>.5&&all(greaterThanEqual(p,vec2(0.)))&&all(lessThanEqual(p,vec2(1.)))){
 vec4 scl=texture(eyeArt,vec3(p,0.));vec2 px=p*vec2(367.,400.);bool far=px.x>235.;
 if(scl.a>.001){vec2 offset=vec2(gazeX*(far?7.:12.),gazeY*(far?5.:8.))/vec2(367.,400.);vec4 ir=texture(eyeArt,vec3(p-offset,1.));rgb=mix(rgb,mix(scl.rgb,ir.rgb,ir.a),scl.a);}
 if(blinkAmount>.001){vec4 lid=texture(eyeArt,vec3(p,2.));float top=far?76.:93.,bottom=far?211.:242.;float boundary=mix(top-3.,bottom+3.,blinkAmount);float cover=1.-smoothstep(boundary-1.2,boundary+1.2,px.y);rgb=mix(rgb,lid.rgb,lid.a*cover);}}
color=vec4(clamp(rgb*light,0.,1.),clamp(pm.a,0.,1.));}`;
let phase=0,last=null,paused=false,rest=false,face=1,turn=null,raf=0,frames=0,stamp=null,failed=false;
let eyes=makeEyes();$('blink').onclick=()=>blink(eyes);$('look').onclick=()=>{set('gazeX',0);set('gazeY',0);};
let weights=target('original'),demo=-1,elapsed=0;
function applyEvent(e){set('event',e);set('emotion',eventState(e));$('eventstatus').textContent='Event: '+e+' → '+eventState(e);}
function stopDemo(){demo=-1;$('demo').textContent='Play scenario';}
$('emotion').addEventListener('change',()=>{stopDemo();$('eventstatus').textContent='Manual selection';});
$('trigger').onclick=()=>{stopDemo();applyEvent($('event').value);};
$('demo').onclick=()=>{if(demo>=0){stopDemo();return;}demo=0;elapsed=0;applyEvent(SEQUENCE[0]);$('demo').textContent='Stop scenario';};
function set(k,val){$(k).value=val;const o=$(k).parentElement.querySelector('output');if(o)o.value=$(k).value;if(k==='backdrop')canvas.parentElement.dataset.backdrop=val;}
for(const [k,val] of Object.entries(defaults)){set(k,val);$(k).addEventListener('input',()=>set(k,$(k).value));}
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'Resume':'Pause';};
$('turn').onclick=()=>{if(!turn)turn={from:face,t:0};};
$('still').onclick=()=>{rest=!rest;$('still').textContent=rest?'Animated pose':'Rest pose';};
$('reset').onclick=()=>{for(const [k,val] of Object.entries(defaults))set(k,val);phase=0;last=null;paused=false;weights=target('original');eyes=makeEyes();$('eyeRig').checked=false;$('autoBlink').checked=true;stopDemo();$('language').checked=true;$('eventstatus').textContent='Manual selection';rest=false;face=1;turn=null;$('pause').textContent='Pause';$('still').textContent='Rest pose';};
function fail(e){failed=true;cancelAnimationFrame(raf);status.textContent='ERROR: '+(e.message||e);console.error(e);}
async function boot(){
 const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:false,antialias:false});if(!gl)throw Error('WebGL2 unavailable');
 const shader=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;};
 const p=gl.createProgram(),a=shader(gl.VERTEX_SHADER,vs),b=shader(gl.FRAGMENT_SHADER,fs);gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.deleteShader(a);gl.deleteShader(b);
 const {vertices,indices,triangles}=makeGrid(),vao=gl.createVertexArray(),vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);const i=gl.getAttribLocation(p,'uv');gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
 const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 async function loadArt(src){const img=new Image();img.src=src;await img.decode();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);if(gl.getError()!==gl.NO_ERROR)throw Error('Texture upload failed');}
 await loadArt('./fish.webp');
 const faceTex=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D_ARRAY,faceTex);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.RGBA8,460,460,6);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 for(let j=1;j<STATES.length;j++){const im=new Image();im.src='./'+STATES[j]+'-patch.png';await im.decode();if(im.width!==460||im.height!==460)throw Error('Invalid face size');gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,j-1,460,460,1,gl.RGBA,gl.UNSIGNED_BYTE,im);}
 if(gl.getError()!==gl.NO_ERROR)throw Error('Face texture upload failed');
 const eyeTex=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D_ARRAY,eyeTex);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.RGBA8,367,400,3);for(const param of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D_ARRAY,param,gl.LINEAR);for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D_ARRAY,param,gl.CLAMP_TO_EDGE);
 for(const [j,name] of ['sclera','irises','eyelids'].entries()){const im=new Image();im.src='./'+name+'.png';await im.decode();if(im.width!==367||im.height!==400)throw Error('Invalid eye layer');gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,j,367,400,1,gl.RGBA,gl.UNSIGNED_BYTE,im);}
 if(gl.getError()!==gl.NO_ERROR)throw Error('Eye texture upload failed');
 gl.useProgram(p);gl.uniform1i(gl.getUniformLocation(p,'eyeArt'),2);gl.uniform1i(gl.getUniformLocation(p,'art'),0);gl.uniform1i(gl.getUniformLocation(p,'faces'),1);const weightLoc=gl.getUniformLocation(p,'weights[0]');const loc=Object.fromEntries(['phase','amp','fin','turn','widthClip','heightClip','light','eyeEnabled','gazeX','gazeY','blinkAmount'].map(k=>[k,gl.getUniformLocation(p,k)]));gl.clearColor(0,0,0,0);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);status.textContent='RUNNING · EXPRESSIONS';
 function frame(now){if(failed)return;try{const dt=last===null?0:Math.min(.05,(now-last)/1000);last=now;if(!paused){if(demo>=0){elapsed+=dt;if(elapsed>=2.5){elapsed=0;demo++;if(demo>=SEQUENCE.length){stopDemo();}else applyEvent(SEQUENCE[demo]);}}blend(weights,target($('emotion').value,v('intensity')),dt,v('tau'));}const active=rigActive(weights,$('eyeRig').checked);if(!paused&&active)updateEyes(eyes,dt,v('gazeX'),v('gazeY'),$('autoBlink').checked);const msg=active?'Eye layers active':$('eyeRig').checked?'Rig suspended: choose Original / Happy':'Original artwork unchanged';if($('eyeStatus').textContent!==msg)$('eyeStatus').textContent=msg;const body=$('language').checked?1+(.28*weights[1]+.3*weights[2]+.10*weights[3]+.38*weights[4]+.25*weights[5]+.18*weights[6]):1;if(!paused&&!rest)phase=(phase+dt*v('rate')*6.4*body)%(Math.PI*2);if(turn&&!paused){turn.t+=dt;if(turn.t>=.46){face=-turn.from;turn=null;}}
 const dpr=Math.min(devicePixelRatio||1,1.5),w=Math.max(1,Math.round(canvas.clientWidth*dpr)),h=Math.max(1,Math.round(canvas.clientHeight*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);const span=Math.min(w,h*2)*v('zoom')*.94;const values={phase,amp:rest?0:v('wave'),fin:rest?0:v('fin'),turn:turn?turn.from*turnScale(turn.t/.46):face,widthClip:2*span/w,heightClip:2*span/h,light:v('light'),eyeEnabled:active?1:0,gazeX:eyes.x,gazeY:eyes.y,blinkAmount:closure(eyes)};gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1fv(weightLoc,weights);for(const [k,value] of Object.entries(values))gl.uniform1f(loc[k],value);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);frames++;if(stamp===null)stamp=now;if(now-stamp>=1000){$('metrics').textContent=`1 draw · ${triangles} triangles · ${Math.round(1000*frames/(now-stamp))} FPS (diagnostic)`;frames=0;stamp=now;}raf=requestAnimationFrame(frame);}catch(e){fail(e);}}
 $('backdrop').onchange=()=>{canvas.parentElement.dataset.backdrop=$('backdrop').value;};canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('WebGL context lost; reload');});window.addEventListener('pagehide',()=>{cancelAnimationFrame(raf);gl.deleteTexture(tex);gl.deleteTexture(faceTex);gl.deleteTexture(eyeTex);gl.deleteBuffer(vb);gl.deleteBuffer(ib);gl.deleteVertexArray(vao);gl.deleteProgram(p);},{once:true});raf=requestAnimationFrame(frame);
}
boot().catch(fail);
