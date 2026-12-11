import {fieldShader,particleCapacity,particleCount,workgroups} from "./fieldShader";

/**
 * Optional native WebGPU layer. The existing sculpture stays WebGL.
 * @param {HTMLCanvasElement} canvas
 * @param {()=>void} onLost
 */
export async function createGpuField(canvas,onLost) {
  const gpu=Reflect.get(navigator,"gpu");
  if(!gpu)return null;
  let device=null, context=null, particles=null, uniform=null, disposed=false;
  const cleanup=()=>{
    if(disposed)return;
    disposed=true;
    try{particles?.destroy();uniform?.destroy();context?.unconfigure();device?.destroy();}catch{}
    canvas.dataset.fieldReady="false";
  };
  try {
    const adapter=await gpu.requestAdapter({powerPreference:"low-power"});
    if(!adapter)return null;
    device=await adapter.requestDevice();
    context=canvas.getContext("webgpu");
    if(!context){cleanup();return null;}
    const format=gpu.getPreferredCanvasFormat();
    const usage=Reflect.get(globalThis,"GPUBufferUsage");
    particles=device.createBuffer({size:particleCapacity*16,usage:usage.STORAGE});
    uniform=device.createBuffer({size:48,usage:usage.UNIFORM|usage.COPY_DST});
    const shaderModule=device.createShaderModule({code:fieldShader});
    const info=await shaderModule.getCompilationInfo();
    if(info.messages.some(m=>m.type==="error")){cleanup();return null;}
    const compute=await device.createComputePipelineAsync({layout:"auto",compute:{module:shaderModule,entryPoint:"update"}});
    const render=await device.createRenderPipelineAsync({layout:"auto",vertex:{module:shaderModule,entryPoint:"vertex"},fragment:{module:shaderModule,entryPoint:"fragment",targets:[{format,blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}}}]},primitive:{topology:"triangle-list"}});
    const computeGroup=device.createBindGroup({layout:compute.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:uniform}},{binding:1,resource:{buffer:particles}}]});
    const renderGroup=device.createBindGroup({layout:render.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:uniform}},{binding:2,resource:{buffer:particles}}]});
    let last=-Infinity, previous="", w=0,h=0;
    const fail=()=>{if(!disposed){cleanup();onLost();}};
    device.lost.then(fail);
    device.addEventListener("uncapturederror",fail);
    return {
      draw(frame,now){
        if(disposed)return false;
        const width=canvas.clientWidth,height=canvas.clientHeight;
        if(!width||!height)return true;
        const compact=window.matchMedia("(max-width: 900px)").matches;
        const camera=compact?.5:Math.max(.25,Math.min(.75,frame.camera));
        const zoom=compact?Math.min(1.05,frame.zoom):Math.max(.85,Math.min(1.4,frame.zoom));
        const count=particleCount(window.innerWidth);
        const scale=Math.min(1,Math.sqrt(360000/(width*height)));
        const nextW=Math.max(1,Math.round(width*scale)),nextH=Math.max(1,Math.round(height*scale));
        const signature=[nextW,nextH,frame.scene,frame.form,frame.material,frame.x,frame.y,camera,zoom,frame.time].join("/");
        if(signature===previous)return true;
        if(frame.quality<1&&now-last<48)return true;
        try{
          if(w!==nextW||h!==nextH){w=nextW;h=nextH;canvas.width=w;canvas.height=h;context.configure({device,format,alphaMode:"premultiplied"});}
          device.queue.writeBuffer(uniform,0,new Float32Array([frame.time,frame.x,frame.y,count,w,h,camera,zoom,frame.material,frame.form,frame.scene,0]));
          const encoder=device.createCommandEncoder();
          const pass=encoder.beginComputePass();pass.setPipeline(compute);pass.setBindGroup(0,computeGroup);pass.dispatchWorkgroups(workgroups(count));pass.end();
          const draw=encoder.beginRenderPass({colorAttachments:[{view:context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});
          draw.setPipeline(render);draw.setBindGroup(0,renderGroup);draw.draw(6,count);draw.end();
          device.queue.submit([encoder.finish()]);
          last=now;previous=signature;canvas.dataset.fieldReady="true";canvas.dataset.particles=String(count);canvas.dataset.fieldMaterial=frame.material.toFixed(3);return true;
        }catch{fail();return false;}
      },
      dispose:cleanup
    };
  }catch{cleanup();return null;}
}
