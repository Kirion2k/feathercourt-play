import{C as e,E as t,F as n,K as r,L as i,S as a,Tt as o,Xt as s,b as c,bt as l,cn as u,in as d,k as f,on as p,t as ee,tn as m,xt as h,z as g}from"./arcRotateCamera-DhiJgyFs.js";import{_,a as v,b as y,i as b,n as x,v as S,y as C}from"./decorators-DI--mtdq.js";import{o as w}from"./prepass.defines-nSvhNNf7.js";import{n as te,t as T}from"./math.color.pure-C_y_Exrn.js";import{t as E}from"./logger-CuBYPcDK.js";import{o as D}from"./math.vector.pure-f5QTKalo.js";import{n as O}from"./typeStore-Cu_sj2zM.js";import{n as k}from"./scene.pure-CbIyuJeV.js";import{i as ne,n as re,o as A,t as ie}from"./babylonApp-DtUElpvo.js";import{n as ae,r as oe}from"./assetLoader-u-AFkvtS.js";var j=`#if defined(DBG_ENABLED)
attribute float dbg_initialPass;
varying vec3 dbg_vBarycentric;
flat varying vec3 dbg_vVertexWorldPos;
flat varying float dbg_vPass;
#endif`,se=`#if defined(DBG_ENABLED)
attribute dbg_initialPass: f32;
varying dbg_vBarycentric: vec3f;
flat varying dbg_vVertexWorldPos: vec3f;
flat varying dbg_vPass: f32;
#endif`,M=`#if defined(DBG_ENABLED)
float dbg_vertexIndex = mod(float(gl_VertexID), 3.);
if (dbg_vertexIndex == 0.0) { 
    dbg_vBarycentric = vec3(1.,0.,0.); 
}
else if (dbg_vertexIndex == 1.0) { 
    dbg_vBarycentric = vec3(0.,1.,0.); 
}
else { 
    dbg_vBarycentric = vec3(0.,0.,1.); 
}

dbg_vVertexWorldPos = vPositionW;
dbg_vPass = dbg_initialPass;
#endif`,N=`#if defined(DBG_ENABLED)
var dbg_vertexIndex = f32(input.vertexIndex) % 3.;
if (dbg_vertexIndex == 0.0) { 
    vertexOutputs.dbg_vBarycentric = vec3f(1.,0.,0.); 
}
else if (dbg_vertexIndex == 1.0) { 
    vertexOutputs.dbg_vBarycentric = vec3f(0.,1.,0.); 
}
else { 
    vertexOutputs.dbg_vBarycentric = vec3f(0.,0.,1.); 
}

vertexOutputs.dbg_vVertexWorldPos = vertexOutputs.vPositionW;
vertexOutputs.dbg_vPass = input.dbg_initialPass;
#endif`,P=`#if defined(DBG_ENABLED)
uniform vec3 dbg_shadedDiffuseColor;
uniform vec4 dbg_shadedSpecularColorPower;
uniform vec3 dbg_thicknessRadiusScale;

#if DBG_MODE == 2 || DBG_MODE == 3
    uniform vec3 dbg_vertexColor;
#endif

#if DBG_MODE == 1
    uniform vec3 dbg_wireframeTrianglesColor;
#elif DBG_MODE == 3
    uniform vec3 dbg_wireframeVerticesColor;
#elif DBG_MODE == 4 || DBG_MODE == 5
    uniform vec3 dbg_uvPrimaryColor;
    uniform vec3 dbg_uvSecondaryColor;
#elif DBG_MODE == 7
    uniform vec3 dbg_materialColor;
#endif
#endif`,ce=`#if defined(DBG_ENABLED)
uniform dbg_shadedDiffuseColor: vec3f;
uniform dbg_shadedSpecularColorPower: vec4f;
uniform dbg_thicknessRadiusScale: vec3f;

#if DBG_MODE == 2 || DBG_MODE == 3
    uniform dbg_vertexColor: vec3f;
#endif

#if DBG_MODE == 1
    uniform dbg_wireframeTrianglesColor: vec3f;
#elif DBG_MODE == 3
    uniform  dbg_wireframeVerticesColor: vec3f;
#elif DBG_MODE == 4 || DBG_MODE == 5
    uniform dbg_uvPrimaryColor: vec3f;
    uniform dbg_uvSecondaryColor: vec3f;
#elif DBG_MODE == 7
    uniform dbg_materialColor: vec3f;
#endif
#endif`,F=`#if defined(DBG_ENABLED)
varying vec3 dbg_vBarycentric;
flat varying vec3 dbg_vVertexWorldPos;
flat varying float dbg_vPass;

#if !defined(DBG_MULTIPLY)
    vec3 dbg_applyShading(vec3 color) {
        vec3 N = vNormalW.xyz;
        vec3 L = normalize(vEyePosition.xyz - vPositionW.xyz);
        vec3 H = normalize(L + L);
        float LdotN = clamp(dot(L,N), 0., 1.);
        float HdotN = clamp(dot(H,N), 0., 1.);
        float specTerm = pow(HdotN, dbg_shadedSpecularColorPower.w);
        color *= (LdotN / PI);
        color += dbg_shadedSpecularColorPower.rgb * (specTerm / PI);
        return color;
    }
#endif

#if DBG_MODE == 1 || DBG_MODE == 3
    float dbg_edgeFactor() {
        vec3 d = fwidth(dbg_vBarycentric);
        vec3 a3 = smoothstep(vec3(0.), d * dbg_thicknessRadiusScale.x, dbg_vBarycentric);
        return min(min(a3.x, a3.y), a3.z);
    }
#endif

#if DBG_MODE == 2 || DBG_MODE == 3
    float dbg_cornerFactor() {
        vec3 worldPos = vPositionW;
        float dist = length(worldPos - dbg_vVertexWorldPos);
        float camDist = length(worldPos - vEyePosition.xyz);
        float d = sqrt(camDist) * .001;
        return smoothstep((dbg_thicknessRadiusScale.y * d), ((dbg_thicknessRadiusScale.y * 1.01) * d), dist);
    }
#endif

#if (DBG_MODE == 4 && defined(UV1)) || (DBG_MODE == 5 && defined(UV2))
    float dbg_checkerboardFactor(vec2 uv) {
        vec2 f = fract(uv * dbg_thicknessRadiusScale.z);
        f -= .5;
        return (f.x * f.y) > 0. ? 1. : 0.;
    }
#endif
#endif`,I=`#if defined(DBG_ENABLED)
varying dbg_vBarycentric: vec3f;
flat varying dbg_vVertexWorldPos: vec3f;
flat varying dbg_vPass: f32;

#if !defined(DBG_MULTIPLY)
    fn dbg_applyShading(color: vec3f) -> vec3f {
        var N = fragmentInputs.vNormalW.xyz;
        var L = normalize(scene.vEyePosition.xyz - fragmentInputs.vPositionW.xyz);
        var H = normalize(L + L);
        var LdotN = clamp(dot(L,N), 0., 1.);
        var HdotN = clamp(dot(H,N), 0., 1.);
        var specTerm = pow(HdotN, uniforms.dbg_shadedSpecularColorPower.w);
        var result = color * (LdotN / PI);
        result += uniforms.dbg_shadedSpecularColorPower.rgb * (specTerm / PI);
        return result;
    }
#endif

#if DBG_MODE == 1 || DBG_MODE == 3
    fn dbg_edgeFactor() -> f32 {
        var d = fwidth(fragmentInputs.dbg_vBarycentric);
        var a3 = smoothstep(vec3f(0.), d * uniforms.dbg_thicknessRadiusScale.x, fragmentInputs.dbg_vBarycentric);
        return min(min(a3.x, a3.y), a3.z);
    }
#endif

#if DBG_MODE == 2 || DBG_MODE == 3
    fn dbg_cornerFactor() -> f32 {
        let worldPos = fragmentInputs.vPositionW;
        let dist = length(worldPos - fragmentInputs.dbg_vVertexWorldPos);
        let camDist = length(worldPos - scene.vEyePosition.xyz);
        let d = sqrt(camDist) * .001;
        return smoothstep((uniforms.dbg_thicknessRadiusScale.y * d), ((uniforms.dbg_thicknessRadiusScale.y * 1.01) * d), dist);
    }
#endif

#if (DBG_MODE == 4 && defined(UV1)) || (DBG_MODE == 5 && defined(UV2))
    fn dbg_checkerboardFactor(uv: vec2f) -> f32 {
        var f = fract(uv * uniforms.dbg_thicknessRadiusScale.z);
        f -= .5;
        return select(0.0, 1.0, (f.x * f.y) > 0.0);
    }
#endif
#endif`,L=`#if defined(DBG_ENABLED)
vec3 dbg_color = vec3(1.);
#if DBG_MODE == 1
    dbg_color = mix(dbg_wireframeTrianglesColor, vec3(1.), dbg_edgeFactor());
#elif DBG_MODE == 2 || DBG_MODE == 3
    float dbg_cornerFactor = dbg_cornerFactor();
    if (dbg_vPass == 0. && dbg_cornerFactor == 1.) discard;
    dbg_color = mix(dbg_vertexColor, vec3(1.), dbg_cornerFactor);
    #if DBG_MODE == 3
        dbg_color *= mix(dbg_wireframeVerticesColor, vec3(1.), dbg_edgeFactor());
    #endif
#elif DBG_MODE == 4 && defined(MAINUV1)
    dbg_color = mix(dbg_uvPrimaryColor, dbg_uvSecondaryColor, dbg_checkerboardFactor(vMainUV1));
#elif DBG_MODE == 5 && defined(MAINUV2)
    dbg_color = mix(dbg_uvPrimaryColor, dbg_uvSecondaryColor, dbg_checkerboardFactor(vMainUV2));
#elif DBG_MODE == 6 && defined(VERTEXCOLOR)
    dbg_color = vColor.rgb;
#elif DBG_MODE == 7
    dbg_color = dbg_materialColor;
#endif

#if defined(DBG_MULTIPLY)
    gl_FragColor *= vec4(dbg_color, 1.);
#else
    #if DBG_MODE != 6
        gl_FragColor = vec4(dbg_applyShading(dbg_shadedDiffuseColor) * dbg_color, 1.);
    #else
        gl_FragColor = vec4(dbg_color, 1.);
    #endif
#endif
#endif`,R=`#if defined(DBG_ENABLED)
var dbg_color = vec3f(1.);
#if DBG_MODE == 1
    dbg_color = mix(uniforms.dbg_wireframeTrianglesColor, vec3f(1.), dbg_edgeFactor());
#elif DBG_MODE == 2 || DBG_MODE == 3
    let dbg_cornerFactor = dbg_cornerFactor();
    if (fragmentInputs.dbg_vPass == 0.0 && dbg_cornerFactor == 1.0) {
        discard;
    }
    dbg_color = mix(uniforms.dbg_vertexColor, vec3f(1.), dbg_cornerFactor);
    #if DBG_MODE == 3
        dbg_color *= mix(uniforms.dbg_wireframeVerticesColor, vec3f(1.), dbg_edgeFactor());
    #endif
#elif DBG_MODE == 4 && defined(MAINUV1)
    dbg_color = mix(uniforms.dbg_uvPrimaryColor, uniforms.dbg_uvSecondaryColor, dbg_checkerboardFactor(fragmentInputs.vMainUV1));
#elif DBG_MODE == 5 && defined(MAINUV2)
    dbg_color = mix(uniforms.dbg_uvPrimaryColor, uniforms.dbg_uvSecondaryColor, dbg_checkerboardFactor(fragmentInputs.vMainUV2));
#elif DBG_MODE == 6 && defined(VERTEXCOLOR)
    dbg_color = fragmentInputs.vColor.rgb;
#elif DBG_MODE == 7
    dbg_color = uniforms.dbg_materialColor;
#endif

#if defined(DBG_MULTIPLY)
    fragmentOutputs.color *= vec4f(dbg_color, 1.);
#else
    #if DBG_MODE != 6
        fragmentOutputs.color = vec4f(dbg_applyShading(uniforms.dbg_shadedDiffuseColor) * dbg_color, 1.);
    #else
        fragmentOutputs.color = vec4f(dbg_color, 1.);
    #endif
#endif
#endif`,z=[new T(.98,.26,.38),new T(.47,.75,.3),new T(0,.26,.77),new T(.97,.6,.76),new T(.19,.63,.78),new T(.98,.8,.6),new T(.65,.43,.15),new T(.15,.47,.22),new T(.67,.71,.86),new T(.09,.46,.56),new T(.8,.98,.02),new T(.39,.29,.13),new T(.53,.63,.06),new T(.95,.96,.41),new T(1,.72,.94),new T(.63,.08,.31),new T(.66,.96,.95),new T(.22,.14,.19),new T(.14,.65,.59),new T(.93,1,.68),new T(.93,.14,.44),new T(.47,.86,.67),new T(.85,.07,.78),new T(.53,.64,.98),new T(.43,.37,.56),new T(.71,.65,.25),new T(.66,.19,.01),new T(.94,.53,.12),new T(.41,.44,.44),new T(.24,.71,.96),new T(.57,.28,.56),new T(.44,.98,.42)],B;(function(e){e[e.NONE=0]=`NONE`,e[e.TRIANGLES=1]=`TRIANGLES`,e[e.VERTICES=2]=`VERTICES`,e[e.TRIANGLES_VERTICES=3]=`TRIANGLES_VERTICES`,e[e.UV0=4]=`UV0`,e[e.UV1=5]=`UV1`,e[e.VERTEXCOLORS=6]=`VERTEXCOLORS`,e[e.MATERIALIDS=7]=`MATERIALIDS`})(B||={});var V=class extends w{constructor(){super(...arguments),this.DBG_MODE=0,this.DBG_MULTIPLY=!0,this.DBG_ENABLED=!0}},H=(()=>{var e,t,n;let r=h,i,a=[],o=[],s,c=[],l=[],u,d=[],f=[],p,ee=[],m=[],g,w=[],te=[],D,O=[],k=[],ne,re=[],A=[],ie,ae=[],oe=[],B,H=[],U=[],W,le=[],G=[],K,q=[],J=[],Y,X=[],Z=[],Q,$=[],ue=[],de,fe=[],pe=[],me,he=[],ge=[];return e=class extends r{get mode(){return _(this,t,`f`)}set mode(e){S(this,t,e,`f`)}get multiply(){return _(this,n,`f`)}set multiply(e){S(this,n,e,`f`)}_markAllDefinesAsDirty(){this._enable(this._isEnabled),this.markAllDefinesAsDirty()}isCompatible(e){switch(e){case 0:case 1:return!0;default:return!1}}constructor(r,i={}){let s=new V;s.DBG_MODE=i.mode??s.DBG_MODE,s.DBG_MULTIPLY=i.multiply??s.DBG_MULTIPLY,super(r,`MeshDebug`,200,s,!0,!0),this._materialColor=y(this,a,void 0),this._isEnabled=(y(this,o),y(this,c,void 0)),this._mode=y(this,l),t.set(this,y(this,d,void 0)),this._multiply=y(this,f),n.set(this,y(this,ee,void 0)),this.shadedDiffuseColor=(y(this,m),y(this,w,void 0)),this.shadedSpecularColor=(y(this,te),y(this,O,void 0)),this.shadedSpecularPower=(y(this,k),y(this,re,void 0)),this.wireframeThickness=(y(this,A),y(this,ae,void 0)),this.wireframeTrianglesColor=(y(this,oe),y(this,H,void 0)),this.wireframeVerticesColor=(y(this,U),y(this,le,void 0)),this.vertexColor=(y(this,G),y(this,q,void 0)),this.vertexRadius=(y(this,J),y(this,X,void 0)),this.uvScale=(y(this,Z),y(this,$,void 0)),this.uvPrimaryColor=(y(this,ue),y(this,fe,void 0)),this.uvSecondaryColor=(y(this,pe),y(this,he,void 0)),y(this,ge),this._mode=s.DBG_MODE,this._multiply=s.DBG_MULTIPLY,this.shadedDiffuseColor=i.shadedDiffuseColor??new T(1,1,1),this.shadedSpecularColor=i.shadedSpecularColor??new T(.8,.8,.8),this.shadedSpecularPower=i.shadedSpecularPower??10,this.wireframeThickness=i.wireframeThickness??.7,this.wireframeTrianglesColor=i.wireframeTrianglesColor??new T(0,0,0),this.wireframeVerticesColor=i.wireframeVerticesColor??new T(.8,.8,.8),this.vertexColor=i.vertexColor??new T(0,0,0),this.vertexRadius=i.vertexRadius??1.2,this.uvScale=i.uvScale??20,this.uvPrimaryColor=i.uvPrimaryColor??new T(1,1,1),this.uvSecondaryColor=i.uvSecondaryColor??new T(.5,.5,.5),this._materialColor=e.MaterialColors[e._PluginCount++%e.MaterialColors.length],this.isEnabled=!0}getClassName(){return`MeshDebugPluginMaterial`}get isEnabled(){return this._isEnabled}set isEnabled(e){this._isEnabled!==e&&(!this._material.getScene().getEngine().isWebGPU&&this._material.getScene().getEngine().version==1?(E.Error(`MeshDebugPluginMaterial is not supported on WebGL 1.0.`),this._isEnabled=!1):(this._isEnabled=e,this._markAllDefinesAsDirty()))}prepareDefines(e,t,n){this._mode!=2&&this._mode!=1&&this._mode!=3||n.isVerticesDataPresent(`dbg_initialPass`)||E.Warn(`For best results with TRIANGLES, TRIANGLES_VERTICES, or VERTICES modes, please use MeshDebugPluginMaterial.PrepareMeshForTrianglesAndVerticesMode() on mesh.`,1),e.DBG_MODE=this._mode,e.DBG_MULTIPLY=this._multiply,e.DBG_ENABLED=this._isEnabled}getAttributes(e){e.push(`dbg_initialPass`)}getUniforms(e=0){return{ubo:[{name:`dbg_shadedDiffuseColor`,size:3,type:`vec3`},{name:`dbg_shadedSpecularColorPower`,size:4,type:`vec4`},{name:`dbg_thicknessRadiusScale`,size:3,type:`vec3`},{name:`dbg_wireframeTrianglesColor`,size:3,type:`vec3`},{name:`dbg_wireframeVerticesColor`,size:3,type:`vec3`},{name:`dbg_vertexColor`,size:3,type:`vec3`},{name:`dbg_uvPrimaryColor`,size:3,type:`vec3`},{name:`dbg_uvSecondaryColor`,size:3,type:`vec3`},{name:`dbg_materialColor`,size:3,type:`vec3`}],fragment:e===0?P:ce}}bindForSubMesh(e){this._isEnabled&&(e.updateFloat3(`dbg_shadedDiffuseColor`,this.shadedDiffuseColor.r,this.shadedDiffuseColor.g,this.shadedDiffuseColor.b),e.updateFloat4(`dbg_shadedSpecularColorPower`,this.shadedSpecularColor.r,this.shadedSpecularColor.g,this.shadedSpecularColor.b,this.shadedSpecularPower),e.updateFloat3(`dbg_thicknessRadiusScale`,this.wireframeThickness,this.vertexRadius,this.uvScale),e.updateColor3(`dbg_wireframeTrianglesColor`,this.wireframeTrianglesColor),e.updateColor3(`dbg_wireframeVerticesColor`,this.wireframeVerticesColor),e.updateColor3(`dbg_vertexColor`,this.vertexColor),e.updateColor3(`dbg_uvPrimaryColor`,this.uvPrimaryColor),e.updateColor3(`dbg_uvSecondaryColor`,this.uvSecondaryColor),e.updateColor3(`dbg_materialColor`,this._materialColor))}getCustomCode(e,t=0){return t===1?e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:se,CUSTOM_VERTEX_MAIN_END:N}:{CUSTOM_FRAGMENT_DEFINITIONS:I,CUSTOM_FRAGMENT_MAIN_END:R}:e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:j,CUSTOM_VERTEX_MAIN_END:M}:{CUSTOM_FRAGMENT_DEFINITIONS:F,CUSTOM_FRAGMENT_MAIN_END:L}}static Reset(){this._PluginCount=0,this.MaterialColors=z}static PrepareMeshForTrianglesAndVerticesMode(e,t=!1){let n=()=>{};if(e.getTotalIndices()==0)return n;if(t){let t=e.getVerticesDataKinds(),r=e.getIndices(),i={};for(let n of t)i[n]=e.getVerticesData(n);n=function(){e.setIndices(r);for(let n of t){let t=e.getVertexBuffer(n).getStrideSize();e.setVerticesData(n,i[n],void 0,t)}e.removeVerticesData(`dbg_initialPass`)}}let r=Array.from(e.getIndices()),i=[];for(let e=0;e<r.length;e+=3)i.push(r[e+1],r[e+2],r[e+0]);e.setIndices(r.concat(i)),e.convertToUnIndexedMesh(),e.isUnIndexed=!1,r=Array.from(e.getIndices());let a=[];for(let e=r.length/2;e<r.length;e+=3)a.push(r[e+1],r[e+2],r[e+0]);e.setIndices(r.concat(a));let o=e.getTotalVertices(),s=o/2,c=Array(o).fill(1,0,s).fill(0,s,o);return e.setVerticesData(`dbg_initialPass`,c,!1,1),n}},t=new WeakMap,n=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;i=[v()],s=[b()],u=[b(),x(`_markAllDefinesAsDirty`)],p=[b(),x(`_markAllDefinesAsDirty`)],g=[v()],D=[v()],ne=[b()],ie=[b()],B=[v()],W=[v()],K=[v()],Y=[b()],Q=[b()],de=[v()],me=[v()],C(e,null,u,{kind:`accessor`,name:`mode`,static:!1,private:!1,access:{has:e=>`mode`in e,get:e=>e.mode,set:(e,t)=>{e.mode=t}},metadata:t},d,f),C(e,null,p,{kind:`accessor`,name:`multiply`,static:!1,private:!1,access:{has:e=>`multiply`in e,get:e=>e.multiply,set:(e,t)=>{e.multiply=t}},metadata:t},ee,m),C(null,null,i,{kind:`field`,name:`_materialColor`,static:!1,private:!1,access:{has:e=>`_materialColor`in e,get:e=>e._materialColor,set:(e,t)=>{e._materialColor=t}},metadata:t},a,o),C(null,null,s,{kind:`field`,name:`_isEnabled`,static:!1,private:!1,access:{has:e=>`_isEnabled`in e,get:e=>e._isEnabled,set:(e,t)=>{e._isEnabled=t}},metadata:t},c,l),C(null,null,g,{kind:`field`,name:`shadedDiffuseColor`,static:!1,private:!1,access:{has:e=>`shadedDiffuseColor`in e,get:e=>e.shadedDiffuseColor,set:(e,t)=>{e.shadedDiffuseColor=t}},metadata:t},w,te),C(null,null,D,{kind:`field`,name:`shadedSpecularColor`,static:!1,private:!1,access:{has:e=>`shadedSpecularColor`in e,get:e=>e.shadedSpecularColor,set:(e,t)=>{e.shadedSpecularColor=t}},metadata:t},O,k),C(null,null,ne,{kind:`field`,name:`shadedSpecularPower`,static:!1,private:!1,access:{has:e=>`shadedSpecularPower`in e,get:e=>e.shadedSpecularPower,set:(e,t)=>{e.shadedSpecularPower=t}},metadata:t},re,A),C(null,null,ie,{kind:`field`,name:`wireframeThickness`,static:!1,private:!1,access:{has:e=>`wireframeThickness`in e,get:e=>e.wireframeThickness,set:(e,t)=>{e.wireframeThickness=t}},metadata:t},ae,oe),C(null,null,B,{kind:`field`,name:`wireframeTrianglesColor`,static:!1,private:!1,access:{has:e=>`wireframeTrianglesColor`in e,get:e=>e.wireframeTrianglesColor,set:(e,t)=>{e.wireframeTrianglesColor=t}},metadata:t},H,U),C(null,null,W,{kind:`field`,name:`wireframeVerticesColor`,static:!1,private:!1,access:{has:e=>`wireframeVerticesColor`in e,get:e=>e.wireframeVerticesColor,set:(e,t)=>{e.wireframeVerticesColor=t}},metadata:t},le,G),C(null,null,K,{kind:`field`,name:`vertexColor`,static:!1,private:!1,access:{has:e=>`vertexColor`in e,get:e=>e.vertexColor,set:(e,t)=>{e.vertexColor=t}},metadata:t},q,J),C(null,null,Y,{kind:`field`,name:`vertexRadius`,static:!1,private:!1,access:{has:e=>`vertexRadius`in e,get:e=>e.vertexRadius,set:(e,t)=>{e.vertexRadius=t}},metadata:t},X,Z),C(null,null,Q,{kind:`field`,name:`uvScale`,static:!1,private:!1,access:{has:e=>`uvScale`in e,get:e=>e.uvScale,set:(e,t)=>{e.uvScale=t}},metadata:t},$,ue),C(null,null,de,{kind:`field`,name:`uvPrimaryColor`,static:!1,private:!1,access:{has:e=>`uvPrimaryColor`in e,get:e=>e.uvPrimaryColor,set:(e,t)=>{e.uvPrimaryColor=t}},metadata:t},fe,pe),C(null,null,me,{kind:`field`,name:`uvSecondaryColor`,static:!1,private:!1,access:{has:e=>`uvSecondaryColor`in e,get:e=>e.uvSecondaryColor,set:(e,t)=>{e.uvSecondaryColor=t}},metadata:t},he,ge),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._PluginCount=0,e.MaterialColors=z,e})(),U=!1;function W(){U||(U=!0,O(`BABYLON.MeshDebugPluginMaterial`,H))}W();function le(e,t,n){let r=new c(e),i=d(n.end??`near`,0,3),o=1/n.fps,s=()=>({athlete:i,position:i.position,dt:o,windupIn:null,windupKind:`SIDE`,serving:!1,heldShuttle:null,lookAt:null,outcome:null}),l=()=>{if(r.update(s()),t?.sync(r.isLying),t){for(let e of new Set(t.meshes.map(e=>e.skeleton)))e?.prepare(!0);for(let e of t.meshes)e.computeWorldMatrix(!0)}};for(let e=0;e<n.fps;e++)l();n.kind===`net`&&r.onContact(`SIDE`,{x:.1,y:1.6,z:i.position.z+(n.end===`far`?-.8:.8)},!1,!1,a(`NET_KILL`,`GOOD`));let u={"dive-forward":{right:0,forward:1},"dive-back":{right:0,forward:-1},"dive-left":{right:-1,forward:0},"dive-right":{right:1,forward:0},ready:void 0,net:void 0}[n.kind];for(let e=0;e<Math.round(n.seconds*n.fps);e++){for(let t=0;t<120/n.fps;t++)i=p(i,{right:0,forward:0},1/120,e===0&&t===0?u:void 0);l()}}var G=new URLSearchParams(location.search),K=document.getElementById(`panel`),q=document.getElementById(`view`),J=[`idle`,`arms`,`overhead`,`smash`,`lunge`,`dive`,`recover`],Y={front:{alpha:Math.PI/2,beta:1.45},back:{alpha:-Math.PI/2,beta:1.45},left:{alpha:Math.PI,beta:1.45},right:{alpha:0,beta:1.45},top:{alpha:Math.PI/2,beta:.35},three:{alpha:Math.PI/3,beta:1.25}};async function X(){if(!G.has(`dev`)){K.textContent=`The character inspector is a development tool. Open with ?dev=1.`;return}let a=new r(q,!0,{preserveDrawingBuffer:!0,stencil:!0},!0),h=new k(a);h.clearColor=new te(.58,.64,.72,1);let _=new g(`hemi`,new D(0,1,0),h);_.intensity=.55,_.groundColor=new T(.35,.3,.28);let v=new i(`key`,new D(-.35,-1,.25),h);v.position=new D(8,20,-6),v.intensity=.75;let y=new n(1024,v);y.usePercentageCloserFiltering=!0;let b=o(`floor`,{width:10,height:10},h),x=new l(`floorMat`,h);x.diffuseColor=new T(.11,.42,.33),b.material=x,b.receiveShadows=!0;let S=new ee(`cam`,Y.front.alpha,Y.front.beta,3.2,new D(0,1.05,0),h);S.attachControl(q,!0),S.minZ=.02,S.wheelPrecision=60;let C=G.get(`side`)===`bot`?`bot`:`player`,w=new e(h,`insp`,C===`bot`?ie:re,C);for(let e of w.meshes)y.addShadowCaster(e);let E=new c(w),O=null,j=[],se=[],M=`idle`,N=`none`,P=`loading…`,ce=null,F=!1,I=null,L=null,R=new Map,z=(e,t={})=>({athlete:e,position:e.position,dt:1/60,windupIn:null,windupKind:`SIDE`,serving:!1,heldShuttle:null,lookAt:null,outcome:null,...t});function V(e){L=null,M=e,E=new c(w);let n={...d(`near`,0,0),position:{x:0,y:0,z:0}},r=(e,t={})=>{for(let r=0;r<e;r++)E.update(z(n,t))};if(r(40),e===`arms`)t(w.shoulderR,0,0,Math.PI/2),t(w.shoulderL,0,0,-Math.PI/2),w.elbowR.rotationQuaternion?.set(0,0,0,1),w.elbowL.rotationQuaternion?.set(0,0,0,1);else if(e===`overhead`)r(14,{prepIn:.15,prepKind:`OVERHEAD`});else if(e===`smash`)E.poseHit(`OVERHEAD`,s(n,`OVERHEAD`),z(n));else if(e===`lunge`)E.onContact(`LOW`,{x:.45,y:.35,z:1.25},!0),r(16);else if(e===`dive`||e===`recover`){n=p(n,{right:0,forward:0},u,{right:1,forward:0});let t=e===`dive`?Math.round(m.diveTicks*.75):m.diveTicks+Math.round(m.recoverTicks*.55);for(let e=0;e<t;e++)n=p(n,{right:0,forward:0},u),e%2&&E.update(z(n));w.root.position.set(0,0,0)}O?.sync(E.isLying)}function U(e){N=e;for(let t of se)t.setEnabled(e===`backface`);for(let t of j){let n=R.get(t)??null;if(!n)continue;let r=n._dbg;r&&(r.isEnabled=e===`wire`||e===`vcol`),r&&(r.mode=e===`vcol`?B.VERTEXCOLORS:B.TRIANGLES)}}let W=(async()=>{let e=f(`racket.feathercourt`);if(e){let t=await oe(h,e,`racket`);t.ok&&w.setRacketModel(t.container.instantiateModelsToScene(e=>`r_${e}`,!1).rootNodes[0])}let t=f(`athlete.${C}`);if(!t){P=`no athlete.${C} in manifest: showing the procedural rig`,V(M);return}let n=await ae(h,t);if(!n.ok){P=`athlete failed (${n.reason}): showing the procedural rig`,V(M);return}let r=n.container.instantiateModelsToScene(e=>`s_${e}`,!1).rootNodes[0];I=r,j=r.getChildMeshes(!1),O=new ne(w,r,j);for(let e of j){if(y.addShadowCaster(e),R.set(e,e.material),e.material){let t=new H(e.material,{mode:B.TRIANGLES,multiply:!0});t.isEnabled=!1,e.material._dbg=t}let t=e.clone(`${e.name}_backfaces`,e.parent,!0);t.skeleton=e.skeleton;let n=new l(`${e.name}_red`,h);n.disableLighting=!0,n.emissiveColor=new T(1,0,0),n.diffuseColor=new T(0,0,0),n.backFaceCulling=!0,n.cullBackFaces=!1,n.zOffset=0,t.material=n,t.useVertexColors=!1,t.alwaysSelectAsActiveMesh=!0,t.setEnabled(!1),se.push(t)}P=`${t.id}@${t.version} skinned, driven by the procedural animator`,V(M)})(),X={ready:W,setPose:e=>V(e),sample(e){I&&(I.position.y=0),O&&A(O.meshes),le(w,O??null,e),L=w.root.position.clone(),S.target.x=L.x,S.target.z=L.z,h.render()},grounding(){return{body:A(j),feet:A(j,!0),proxy:A(w.meshes),racket:A(w.wristR.getChildMeshes(!1).filter(e=>e.isEnabled()&&e.isVisible)),offset:I?.position.y??0}},setView(e,t=3.2,n=1.05){S.alpha=Y[e].alpha,S.beta=Y[e].beta,S.radius=t,S.target.set(L?.x??0,n,L?.z??0)},setDebug:e=>U(e),async redPixels(){await h.whenReadyAsync(),F=!0,h.render();let e=q.toDataURL(`image/png`);window.lastFrameUrl=e,F=!1;let t=new Image;await new Promise((n,r)=>{t.onload=n,t.onerror=r,t.src=e});let n=document.createElement(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`);if(!r)return-1;r.drawImage(t,0,0);let i=r.getImageData(0,0,t.width,t.height).data,a=0,o=[1/0,1/0,-1/0,-1/0];for(let e=0;e<i.length;e+=4)if((i[e]??0)>235&&(i[e+1]??0)<25&&(i[e+2]??0)<25){a++;let n=e/4%t.width,r=Math.floor(e/4/t.width);o[0]=Math.min(o[0]??0,n),o[1]=Math.min(o[1]??0,r),o[2]=Math.max(o[2]??0,n),o[3]=Math.max(o[3]??0,r)}return ce=a?o:null,a},status:()=>P,redBox:()=>ce};window.feathercourtCharacter=X;let Z=G.get(`pose`);Z&&J.includes(Z)&&(M=Z);let Q=G.get(`view`);Q&&Q in Y&&X.setView(Q);let $=G.get(`debug`);await W,$&&U($),window.addEventListener(`keydown`,e=>{let t=J.indexOf(M);if(e.code===`KeyN`&&V(J[(t+1)%J.length]??`idle`),e.code===`KeyP`&&V(J[(t-1+J.length)%J.length]??`idle`),e.code===`KeyD`){let e=[`none`,`wire`,`backface`,`vcol`];U(e[(e.indexOf(N)+1)%e.length]??`none`)}let n={Digit1:`front`,Digit2:`back`,Digit3:`left`,Digit4:`right`,Digit5:`top`,Digit6:`three`}[e.code];n&&X.setView(n,S.radius,S.target.y)}),a.runRenderLoop(()=>{F||(h.render(),K.textContent=[`Feathercourt character inspector (dev) — ${C}`,P,`pose ${M}   debug ${N}`,`keys: N/P pose, D debug (none/wire/backface/vcol), 1-6 views, drag orbit, wheel zoom`,N===`backface`?`backface: any RED pixel is a hole / flipped face`:``].join(`
`))}),window.addEventListener(`resize`,()=>a.resize())}X();