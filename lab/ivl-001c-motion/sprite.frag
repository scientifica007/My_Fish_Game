#version 300 es
precision highp float;
in vec2 texUV;in vec2 local;in float tint;in float gleam;uniform sampler2D art;out vec4 color;
void main(){vec4 c=texture(art,texUV);vec3 rgb=mix(vec3(.025,.30,.39)*c.a,c.rgb,tint);float l=exp(-pow((local.x+local.y*.65-.55-gleam*.7)*12.,2.))*gleam*.23;rgb=min(vec3(c.a),rgb+vec3(.85,.95,1.)*l*c.a);color=vec4(rgb,c.a);}
