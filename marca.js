'use strict';
// Marca de agua BRAESS de las entregas. Va dentro del contenedor del visor para seguir visible en pantalla completa.
const NC_MARCA_BASE={escala:1,opacidad:0.7,variante:'auto'};
function ncMarcaNormal(c){
 const m={...NC_MARCA_BASE,...(c||{})};
 return {escala:Math.min(2,Math.max(0.5,+m.escala||1)),opacidad:Math.min(1,Math.max(0.2,Number.isFinite(+m.opacidad)?+m.opacidad:0.7)),
  variante:['auto','claro','oscuro'].includes(m.variante)?m.variante:'auto'};
}
function ncMarca(viewer,config,base){
 const img=document.createElement('img'),probe=document.createElement('canvas');
 img.className='nc-marca';img.alt='BRAESS · Consultoría en Tránsito';img.draggable=false;img.decoding='async';
 probe.width=32;probe.height=10;
 const src=t=>base+'braess-'+t+'.png';
 let conf=ncMarcaNormal(config),timer=0,measured=false;
 new Image().src=src('oscuro');
 function put(t){if(img.dataset.variante!==t){img.dataset.variante=t;img.src=src(t)}}
 // Luminancia media bajo el logotipo. A 0,46 (sRGB) el blanco y el negro dan igual contraste; la histéresis evita parpadeos al girar.
 function measure(){
  if(conf.variante!=='auto'||!img.isConnected||!img.complete)return;
  try{
   viewer.renderer.render();
   const canvas=viewer.renderer.renderer.domElement,cr=canvas.getBoundingClientRect(),r=img.getBoundingClientRect();
   if(!cr.width||!r.width)return;
   const k=canvas.width/cr.width,c=probe.getContext('2d',{willReadFrequently:true});
   c.drawImage(canvas,(r.left-cr.left)*k,(r.top-cr.top)*k,r.width*k,r.height*k,0,0,32,10);
   const d=c.getImageData(0,0,32,10).data;let sum=0;
   for(let i=0;i<d.length;i+=4)sum+=0.2126*d[i]+0.7152*d[i+1]+0.0722*d[i+2];
   const lum=sum/(d.length/4)/255;
   img.dataset.fondo=lum.toFixed(2);
   if(!measured){measured=true;put(lum>=0.46?'oscuro':'claro')}else if(lum>0.52)put('oscuro');else if(lum<0.40)put('claro');
  }catch{/* Sin lectura del lienzo se conserva la variante actual. */}
 }
 // Medidas de la marca (arriba a la derecha) para que la barra y los paneles del visor no la tapen.
 function room(){const r=img.getBoundingClientRect();if(r.height){const st=document.documentElement.style;st.setProperty('--nc-marca-alto',Math.ceil(r.height)+'px');st.setProperty('--nc-marca-ancho',Math.ceil(r.width)+'px')}}
 const later=()=>{room();clearTimeout(timer);timer=setTimeout(measure,350)};
 function apply(c){
  conf=ncMarcaNormal(c);
  img.style.setProperty('--nc-marca-escala',conf.escala);img.style.opacity=conf.opacidad;
  if(conf.variante==='auto'){if(!img.dataset.variante)put('claro');later()}else put(conf.variante);
 }
 img.onload=later;new ResizeObserver(room).observe(img);
 for(const e of ['position-updated','zoom-updated','panorama-loaded'])viewer.on(e,later);
 addEventListener('resize',later);
 viewer.container.append(img);apply(conf);
 return {img,apply,config:()=>({...conf}),
  // Para capturas PNG: dibuja el logotipo en la misma posición y opacidad que en pantalla.
  draw(ctx,scale){
   if(!img.complete||!img.naturalWidth)return;
   const cr=viewer.container.getBoundingClientRect(),r=img.getBoundingClientRect();
   ctx.save();ctx.globalAlpha=conf.opacidad;
   ctx.drawImage(img,(r.left-cr.left)*scale,(r.top-cr.top)*scale,r.width*scale,r.height*scale);ctx.restore();
  }};
}
