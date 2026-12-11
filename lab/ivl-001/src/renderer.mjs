import {current} from './core.mjs';
// Deliberately temporary native WebGL2 diagnostic adapter, not production artwork.
export function createRenderer(canvas){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true});if(!gl)throw Error('WebGL 2 unavailable');
  const shader=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const msg=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error(msg);}return s;};
  const vs=shader(gl.VERTEX_SHADER,'#version 300 es\nin vec2 p; in vec3 c; out vec3 color; uniform vec2 camera; uniform vec2 halfSize; void main(){gl_Position=vec4((p-camera)/halfSize,0.,1.);color=c;}');
  const fs=shader(gl.FRAGMENT_SHADER,'#version 300 es\nprecision mediump float; in vec3 color; out vec4 outColor; void main(){outColor=vec4(color,1.);}');
  const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  const vao=gl.createVertexArray(), buf=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  for(const [name,n,offset] of [['p',2,0],['c',3,8]]){const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,20,offset);}
  const camLoc=gl.getUniformLocation(program,'camera'), sizeLoc=gl.getUniformLocation(program,'halfSize');
  let halfW=15,halfH=8;
  function resize(){const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);canvas.width=w;canvas.height=h;halfW=Math.min(30,Math.max(12,8*w/h));halfH=Math.min(12,halfW*h/w);gl.viewport(0,0,w,h);return {halfW,halfH};}
  function draw(s,cam){
    const a=[], tri=(x1,y1,x2,y2,x3,y3,c)=>a.push(x1,y1,...c,x2,y2,...c,x3,y3,...c);
    const line=(x,y,dx,dy,c)=>{const n=Math.hypot(dx,dy)||1,px=-dy/n*.025,py=dx/n*.025;tri(x+px,y+py,x-px,y-py,x+dx,y+dy,c);};
    for(let x=-28;x<=28;x+=4)for(let y=-10;y<=10;y+=3){const u=current(x,y,s.t);line(x,y,u.x*1.2,u.y*1.2,[.25,.67,.72]);}
    for(let x=-30;x<30;x+=3){const h=1.1+.5*Math.sin(x);tri(x,-12,x+3,-12,x+1.5,-12+h,[.16,.31,.33]);}
    const ca=Math.cos(s.angle),sa=Math.sin(s.angle), p=(x,y)=>[s.x+x*ca-y*sa,s.y+x*sa+y*ca];
    const f=(v,w,z,c)=>tri(...p(...v),...p(...w),...p(...z),c);
    f([1,0],[-.35,.48],[-.65,0],[.96,.68,.23]);f([1,0],[-.65,0],[-.35,-.48],[.83,.48,.16]);
    const tail=.16*Math.sin(s.t*9);f([-.5,0],[-1.2,.48+tail],[-1.2,-.48+tail],[.2,.78,.72]);
    f([.35,.13],[.46,.13],[.4,.23],[.03,.13,.18]);
    gl.clearColor(.025,.18,.24,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(program);gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.DYNAMIC_DRAW);gl.uniform2f(camLoc,cam.x,cam.y);gl.uniform2f(sizeLoc,halfW,halfH);gl.drawArrays(gl.TRIANGLES,0,a.length/5);
    return {drawCalls:1,triangles:a.length/15};
  }
  return {resize,draw,dispose(){gl.deleteBuffer(buf);gl.deleteVertexArray(vao);gl.deleteProgram(program);}};
}
