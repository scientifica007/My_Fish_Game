import {makeGrid} from './mesh.mjs';
import {STATES} from './emotion.mjs';
const vs=`#version 300 es
precision highp float;
precision highp int;
in vec2 uv;out vec2 texUV;
uniform float phase,amp,fin,turn,widthClip,heightClip,centerX,centerY,tilt,aspect;
void main(){float q=clamp((.82-uv.x)/.82,0.,1.),q2=q*q,w=sin(phase-4.1*q),c=cos(phase-4.1*q),y=(.5-uv.y)*.5;
float edge=smoothstep(.14,.44,abs(uv.y-.5)),end=(1.-smoothstep(.15,.66,uv.x))*edge;
float x=uv.x-.5+.045*amp*q2*(.5+.5*c)+.009*fin*end*cos(phase-2.6*q);
y=y*(1.-.13*amp*q2*(.5+.5*c))+.045*amp*q2*w+.014*fin*end*sin(phase-2.6*q);
float px=x*widthClip*turn,py=y*heightClip/aspect;float cT=cos(tilt),sT=sin(tilt);gl_Position=vec4(centerX+px*cT-py*sT,centerY+(px*sT+py*cT)*aspect,0.,1.);texUV=uv;}`;
const fs=`#version 300 es
precision highp float;
precision highp int;
in vec2 texUV;uniform sampler2D art;uniform highp sampler2DArray faces;uniform float weights[7];uniform highp sampler2DArray eyeArt;uniform float eyeEnabled,gazeX,gazeY,blinkAmount;uniform float light;out vec4 color;
void main(){vec4 t=texture(art,texUV);vec2 p=(texUV*vec2(1400.,700.)-vec2(898.,140.))/vec2(367.,400.);vec2 fp=(texUV*vec2(1400.,700.)-vec2(860.,110.))/460.;vec4 pm=vec4(t.rgb*t.a,t.a);if(all(greaterThanEqual(fp,vec2(0.)))&&all(lessThanEqual(fp,vec2(1.)))){for(int i=0;i<6;i++){if(weights[i]>.0001){vec4 f=texture(faces,vec3(fp,float(i==0?6:i-1)));if(i==0)f.a=t.a;pm+=weights[i]*(vec4(f.rgb*f.a,f.a)-vec4(t.rgb*t.a,t.a));}}}vec3 rgb=pm.a>0.00001?pm.rgb/pm.a:vec3(0.);
if(eyeEnabled>.5&&all(greaterThanEqual(p,vec2(0.)))&&all(lessThanEqual(p,vec2(1.)))){
 vec4 scl=texture(eyeArt,vec3(p,0.));vec2 px=p*vec2(367.,400.);bool far=px.x>235.;
 if(scl.a>.001){vec2 offset=vec2(gazeX*(far?7.:12.),gazeY*(far?5.:8.))/vec2(367.,400.);vec4 ir=texture(eyeArt,vec3(p-offset,1.));rgb=mix(rgb,mix(scl.rgb,ir.rgb,ir.a),scl.a);}
 if(blinkAmount>.001){vec4 lid=texture(eyeArt,vec3(p,2.));float top=far?76.:93.,bottom=far?211.:242.;float boundary=mix(top-3.,bottom+3.,blinkAmount);float cover=1.-smoothstep(boundary-1.2,boundary+1.2,px.y);rgb=mix(rgb,lid.rgb,lid.a*cover);}}
color=vec4(clamp(rgb*light,0.,1.),clamp(pm.a,0.,1.));}`;
export async function createRenderer(canvas){
 const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:false,antialias:false});if(!gl)throw Error('WebGL2 unavailable');
 const shader=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;};
 const p=gl.createProgram(),a=shader(gl.VERTEX_SHADER,vs),b=shader(gl.FRAGMENT_SHADER,fs);gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.deleteShader(a);gl.deleteShader(b);
 const {vertices,indices,triangles}=makeGrid(),vao=gl.createVertexArray(),vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);const i=gl.getAttribLocation(p,'uv');gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
 const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 async function loadArt(src){const img=new Image();img.src=src;await img.decode();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);if(gl.getError()!==gl.NO_ERROR)throw Error('Texture upload failed');}
 await loadArt('./fish.webp');
 const faceTex=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D_ARRAY,faceTex);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.RGBA8,460,460,7);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 for(let j=1;j<STATES.length;j++){const im=new Image();im.src='./'+STATES[j]+'-patch.png';await im.decode();if(im.width!==460||im.height!==460)throw Error('Invalid face size');gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,j-1,460,460,1,gl.RGBA,gl.UNSIGNED_BYTE,im);}
 const swim=new Image();swim.src='./swim-patch.png';await swim.decode();if(swim.width!==460||swim.height!==460)throw Error('Invalid swim face size');gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,6,460,460,1,gl.RGBA,gl.UNSIGNED_BYTE,swim);
 if(gl.getError()!==gl.NO_ERROR)throw Error('Face texture upload failed');
 const eyeTex=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D_ARRAY,eyeTex);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.RGBA8,367,400,3);for(const param of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D_ARRAY,param,gl.LINEAR);for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D_ARRAY,param,gl.CLAMP_TO_EDGE);
 for(const [j,name] of ['sclera','irises','eyelids'].entries()){const im=new Image();im.src='./'+name+'.png';await im.decode();if(im.width!==367||im.height!==400)throw Error('Invalid eye layer');gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,j,367,400,1,gl.RGBA,gl.UNSIGNED_BYTE,im);}
 if(gl.getError()!==gl.NO_ERROR)throw Error('Eye texture upload failed');
 gl.useProgram(p);gl.uniform1i(gl.getUniformLocation(p,'eyeArt'),2);gl.uniform1i(gl.getUniformLocation(p,'art'),0);gl.uniform1i(gl.getUniformLocation(p,'faces'),1);const weightLoc=gl.getUniformLocation(p,'weights[0]');const loc=Object.fromEntries(['phase','amp','fin','turn','widthClip','heightClip','light','eyeEnabled','gazeX','gazeY','blinkAmount','centerX','centerY','tilt','aspect'].map(k=>[k,gl.getUniformLocation(p,k)]));gl.clearColor(0,0,0,0);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
 return {draw(values,weights){gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1fv(weightLoc,weights);for(const [k,value] of Object.entries(values))gl.uniform1f(loc[k],value);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);},dispose(){gl.deleteTexture(tex);gl.deleteTexture(faceTex);gl.deleteTexture(eyeTex);gl.deleteBuffer(vb);gl.deleteBuffer(ib);gl.deleteVertexArray(vao);gl.deleteProgram(p);}};
}
