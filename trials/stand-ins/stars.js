// nswp-sdk/stars, built from NSWP 5a4420525bbc6d3f260c6f2d09bfb3a960fc2169 (PR 2452, not released): for trials/stars-over-loading.mjs only.
(()=>{var f={pace:.5,loop:2048,blue:"#5aa8ff",layers:2,ground:[30,64,100],slack:.05},w=e=>e/1e3*f.pace%f.loop;function v(e=Date.now){let r=NaN;return(o,t)=>{if(!t)return r=NaN,0;let s=w(e()),i=r+Math.max(0,o)*f.pace,c=s-i;return r=Math.abs(c)<f.slack?i+c*.05:s}}var A=`
      float hash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
      vec3 hyperspace(vec3 D, vec2 o, float axial, bool surrounding){
        float into = abs(D.z) + 1e-4;
        vec2 dxy = D.xy;
        vec3 c = uBlue * 0.05;
        float a = dot(dxy, dxy) + 1e-6;
        for (int i = 0; i < 3; i++) {
          if (float(i) >= uLayers) break;
          float fi = float(i);
          float R = 1.5 + fi * 0.75;
          float b = dot(o, dxy);
          float cc = dot(o, o) - R * R;
          float t = (-b + sqrt(max(b * b - a * cc, 0.0))) / a;
          vec2 q = o + dxy * t;
          // Signed distance keeps the same particles continuous through the side view.
          float w = surrounding ? axial + t * D.z : t * into;
          float ang = atan(q.y, q.x) / 6.2831853 + 0.5;
          float N = 70.0 + fi * 40.0;
          float cell = floor(ang * N);
          float h = hash(cell + fi * 101.0);
          float across = abs(fract(ang * N) - 0.5);
          float line = 1.0 - smoothstep(0.0, 0.18, across);
          float seg = fract(w * (0.07 + 0.05 * h) + uTime * (0.55 + 0.6 * h) + h * 9.0);
          float streak = (1.0 - smoothstep(0.0, 0.42, seg)) * smoothstep(0.0, 0.03, seg) * step(0.35, h);
          float fade = exp(-abs(w) * 0.045);
          if (!surrounding) fade *= smoothstep(0.0, 1.2, w);
          vec3 tint = mix(uBlue * 1.25, vec3(0.85, 0.94, 1.0), streak * streak * 0.6 + 0.1 * h);
          c += tint * line * streak * fade * (1.1 - fi * 0.22);
          // Diffuse blue light only. No opaque surface at the particle radii.
          c += uBlue * 0.05 * fade * (1.0 - fi * 0.3);
        }
        // Far away, down the axis: a dark heart with a few still stars.
        float far = 1.0 - smoothstep(0.0, 0.35, length(dxy) / into);
        vec2 sp = D.xy / into * 45.0;
        vec2 sc = floor(sp);
        float star = step(0.9, hash(sc.x + sc.y * 57.0)) * (1.0 - smoothstep(0.0, 0.12, length(fract(sp) - 0.5)));
        c = mix(c, vec3(0.0, 0.005, 0.02) + star * vec3(0.55, 0.7, 1.0) * 0.5, far * 0.85);
        return c;
      }`;var T=`#version 300 es
in vec2 corner;
uniform mat4 proj, view;
out vec3 ray;
void main() {
  ray = (inverse(proj) * vec4(corner, -1.0, 1.0)).xyz * mat3(view);
  gl_Position = vec4(corner, 0.0, 1.0);
}`,F=`#version 300 es
precision highp float;
in vec3 ray;
uniform vec3 front, eye, uBlue;
uniform float uTime, uLayers, opening;
out vec4 colour;
${A}
void main() {
  vec3 v = normalize(ray);
  vec3 right = vec3(-front.z, 0.0, front.x);
  vec3 D = vec3(dot(v, right), v.y, dot(v, front));
  float alpha = 1.0;
  if (opening > 0.0) alpha = smoothstep(-min(0.16, 0.3 * opening), 0.0, 1.0 - D.z - 2.16 * opening * opening);
  vec3 c = hyperspace(D, vec2(dot(eye, right), eye.y), dot(eye, front), true);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  colour = vec4(c * alpha, alpha);
}`,C=["proj","view","front","eye","uBlue","uTime","uLayers","opening"],L=e=>[1,3,5].map(r=>{let o=parseInt(e.slice(r,r+2),16)/255;return o<=.04045?o/12.92:((o+.055)/1.055)**2.4});function R(e,r={}){if(!e||e.isContextLost())return null;let o=e.getExtension("KHR_parallel_shader_compile"),t=e.createProgram(),s=e.createVertexArray(),i=e.createBuffer();for(let[m,b]of[[e.VERTEX_SHADER,T],[e.FRAGMENT_SHADER,F]]){let u=e.createShader(m);e.shaderSource(u,b),e.compileShader(u),e.attachShader(t,u),e.deleteShader(u)}e.bindAttribLocation(t,0,"corner"),e.linkProgram(t),e.bindVertexArray(s),e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null);let c=L(f.blue),[p,d,l]=f.ground.map(m=>m/255),a=null,y=!1;return{draw(m,{time:b,front:u=[0,-1],open:x=0}){if(y||e.isContextLost())return"lost";if(!a&&(!o||e.getProgramParameter(t,o.COMPLETION_STATUS_KHR))){if(!e.getProgramParameter(t,e.LINK_STATUS))return"lost";a=Object.fromEntries(C.map(n=>[n,e.getUniformLocation(t,n)]))}let h=x>0?0:1;if(e.clearColor(p*h,d*h,l*h,h),e.clear(e.COLOR_BUFFER_BIT),!a)return"ground";e.useProgram(t),e.bindVertexArray(s),e.uniform3f(a.front,u[0],0,u[1]),e.uniform3f(a.uBlue,c[0],c[1],c[2]),e.uniform1f(a.uTime,b),e.uniform1f(a.uLayers,r.layers??f.layers),e.uniform1f(a.opening,Math.min(1,Math.max(0,x)));for(let n of m)e.viewport(n.x,n.y,n.width,n.height),e.uniformMatrix4fv(a.proj,!1,n.proj),e.uniformMatrix4fv(a.view,!1,n.view),e.uniform3f(a.eye,n.eye?.[0]??0,n.eye?.[1]??0,n.eye?.[2]??0),e.drawArrays(e.TRIANGLES,0,3);return e.bindVertexArray(null),"stars"},dispose(){y||(y=!0,e.deleteProgram(t),e.deleteBuffer(i),e.deleteVertexArray(s))}}}function S(e,r,o=70){let t=1/Math.tan(o*Math.PI/360);return{x:0,y:0,width:e,height:r,proj:[t*r/e,0,0,0,0,t,0,0,0,0,-1,-1,0,0,-.1,0],view:[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}}var E=(e,r)=>{let o=R(e.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1}),{layers:r}),t=v(),s=[],i={},c=performance.now(),p=!0,d=()=>{if(!p)return;requestAnimationFrame(d);let l=performance.now(),a=o?.draw([S(e.width,e.height)],{time:t((l-c)/1e3,!0)})??"none";i[a]=(i[a]??0)+1,c=l,s.push(performance.timeOrigin+l)};return requestAnimationFrame(d),()=>(p=!1,{at:s,said:i})};if(typeof document>"u"){let e=null;onmessage=r=>{r.data.canvas?e=E(r.data.canvas,r.data.layers):postMessage(e?.()??null)}}else globalThis.__starsHere=E;})();
