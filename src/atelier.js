// Project the photographic environment onto a horizontal floor and a distant dome.
cyclo22.visible=false
showcase.fog=null
let dome26=new T.Mesh(new T.SphereGeometry(52,72,40),new T.ShaderMaterial({
side:T.BackSide,depthWrite:false,
uniforms:{room:{value:hdrGarage}},
vertexShader:`varying vec3 pos26;
void main(){pos26=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`uniform sampler2D room; varying vec3 pos26;
void main(){
vec3 v=normalize(pos26-cameraPosition);
vec3 p=cameraPosition+v*28.;
if(v.y<-.001)p=cameraPosition+v*min(28.,-cameraPosition.y/v.y);
vec3 dir=normalize(p-vec3(0.,1.65,0.));
vec2 uv=vec2(atan(dir.z,dir.x)*.159154943+.5,asin(dir.y)*.318309886+.5);
gl_FragColor=vec4(texture2D(room,uv).rgb*.68,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}))
showcase.add(dome26)
floor9.material.transparent=true
floor9.material.depthWrite=false
floor9.material.opacity=.26
floor9.renderOrder=-4
showcase.children.filter(o=>o.isDirectionalLight).forEach((l,i)=>{l.intensity=[1.47,.87,.54][i];l.color.set([0xfff5e6,0xc2d3ee,0xffe7d1][i])})
for(let light of showcase.children)if(light.isHemisphereLight)light.intensity=.86
