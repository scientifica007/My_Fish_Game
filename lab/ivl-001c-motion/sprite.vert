#version 300 es
precision highp float;
layout(location=0) in vec2 uv;
layout(location=1) in vec4 box; // x,y,width,height
layout(location=2) in vec4 rect;
layout(location=3) in vec4 deform; // amplitude, flow, phase, x scale
layout(location=4) in vec2 style; // tint, glint
out vec2 texUV;out vec2 local;out float tint;out float gleam;
void main(){float tip=1.-uv.y;float dx=deform.x*tip*tip*(.78*deform.y+.22*sin(deform.z-tip*2.1));vec2 p=box.xy+vec2((uv.x-.5)*box.z*deform.w+dx,uv.y*box.w);gl_Position=vec4(p.x/800.-1.,1.-p.y/450.,0.,1.);texUV=mix(rect.xy,rect.zw,uv);local=uv;tint=style.x;gleam=style.y;}
