import {makeGrid,turnScale} from './mesh.mjs';
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),status=$('status');
const defaults={rate:1,wave:.55,fin:.65,zoom:.8,light:1,backdrop:'water'},v=k=>Number($(k).value);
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
in vec2 texUV;uniform sampler2D art;uniform float light;out vec4 color;
void main(){vec4 t=texture(art,texUV);color=vec4(clamp(t.rgb*light,0.,1.),t.a);}`;
let phase=0,last=null,paused=false,rest=false,face=1,turn=null,raf=0,frames=0,stamp=null,failed=false;
function set(k,val){$(k).value=val;const o=$(k).parentElement.querySelector('output');if(o)o.value=$(k).value;if(k==='backdrop')canvas.parentElement.dataset.backdrop=val;}
for(const [k,val] of Object.entries(defaults)){set(k,val);$(k).addEventListener('input',()=>set(k,$(k).value));}
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'Resume':'Pause';};
$('turn').onclick=()=>{if(!turn)turn={from:face,t:0};};
$('still').onclick=()=>{rest=!rest;$('still').textContent=rest?'Animated pose':'Rest pose';};
$('reset').onclick=()=>{for(const [k,val] of Object.entries(defaults))set(k,val);phase=0;last=null;paused=false;rest=false;face=1;turn=null;$('pause').textContent='Pause';$('still').textContent='Rest pose';};
function fail(e){failed=true;cancelAnimationFrame(raf);status.textContent='ERROR: '+(e.message||e);console.error(e);}
async function boot(){
 const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:false,antialias:false});if(!gl)throw Error('WebGL2 unavailable');
 const shader=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;};
 const p=gl.createProgram(),a=shader(gl.VERTEX_SHADER,vs),b=shader(gl.FRAGMENT_SHADER,fs);gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.deleteShader(a);gl.deleteShader(b);
 const {vertices,indices,triangles}=makeGrid(),vao=gl.createVertexArray(),vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);const i=gl.getAttribLocation(p,'uv');gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
 const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 async function loadArt(src){const img=new Image();img.src=src;await img.decode();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);if(gl.getError()!==gl.NO_ERROR)throw Error('Texture upload failed');}
 // The bundled texture is optional in repository-only checkouts; local picker never uploads it.
 try{await loadArt('./fish.webp');}catch{status.textContent='SELECT fish.webp from release ZIP';await new Promise((resolve,reject)=>{$('asset').addEventListener('change',async()=>{const file=$('asset').files[0];if(!file)return;const url=URL.createObjectURL(file);try{await loadArt(url);resolve();}catch(e){status.textContent='Invalid texture: '+e.message;}finally{URL.revokeObjectURL(url);}},{once:false});});}
 gl.useProgram(p);gl.uniform1i(gl.getUniformLocation(p,'art'),0);const loc=Object.fromEntries(['phase','amp','fin','turn','widthClip','heightClip','light'].map(k=>[k,gl.getUniformLocation(p,k)]));gl.clearColor(0,0,0,0);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);status.textContent='RUNNING · GPU 2D';
 function frame(now){if(failed)return;try{const dt=last===null?0:Math.min(.05,(now-last)/1000);last=now;if(!paused&&!rest)phase=(phase+dt*v('rate')*6.4)%(Math.PI*2);if(turn&&!paused){turn.t+=dt;if(turn.t>=.46){face=-turn.from;turn=null;}}
 const dpr=Math.min(devicePixelRatio||1,1.5),w=Math.max(1,Math.round(canvas.clientWidth*dpr)),h=Math.max(1,Math.round(canvas.clientHeight*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);const span=Math.min(w,h*2)*v('zoom')*.94;const values={phase,amp:rest?0:v('wave'),fin:rest?0:v('fin'),turn:turn?turn.from*turnScale(turn.t/.46):face,widthClip:2*span/w,heightClip:2*span/h,light:v('light')};gl.clear(gl.COLOR_BUFFER_BIT);for(const [k,value] of Object.entries(values))gl.uniform1f(loc[k],value);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);frames++;if(stamp===null)stamp=now;if(now-stamp>=1000){$('metrics').textContent=`1 draw · ${triangles} triangles · ${Math.round(1000*frames/(now-stamp))} FPS (diagnostic)`;frames=0;stamp=now;}raf=requestAnimationFrame(frame);}catch(e){fail(e);}}
 $('backdrop').onchange=()=>{canvas.parentElement.dataset.backdrop=$('backdrop').value;};canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('WebGL context lost; reload');});window.addEventListener('pagehide',()=>{cancelAnimationFrame(raf);gl.deleteTexture(tex);gl.deleteBuffer(vb);gl.deleteBuffer(ib);gl.deleteVertexArray(vao);gl.deleteProgram(p);},{once:true});raf=requestAnimationFrame(frame);
}
boot().catch(fail);
