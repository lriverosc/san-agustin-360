'use strict';
const categories=['Calles y rutas','Intersecciones','Semáforos','Pasos peatonales','Ciclovías','Paraderos','Señalización','Demarcaciones','Infraestructura vial','Áreas de influencia','Siniestros viales','Puntos críticos','Observaciones de terreno'];
const types={point:'Punto',text:'Etiqueta',line:'Línea',polygon:'Polígono'};
const icons=['●','◆','▲','⚠','✚','★','⚑'];
let draft,hidden=new Set();
const cleanColor=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#35e4c3';
function labels(){return doc.categories||categories}
function items(){return [...(doc.items||[]),...(doc.geo||[]),...(data.legacy||[])]}
function validLink(s){try{return ['http:','https:'].includes(new URL(s).protocol)}catch{return false}}
const localImage=s=>/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
function draw(){
 const output=[];
 function add(a,key){
  const color=cleanColor(a.color),points=a.points;
  if(!points?.length||hidden.has(a.layer))return;
  const m={id:key,data:a};
  if(a.type==='point'||a.type==='text'){
   const pin=el('span',a.type==='point'?(icons.includes(a.icon)?a.icon:icons[0]):a.name);
   pin.className='pin';pin.style.borderColor=color;pin.style.color=color;
   Object.assign(m,{html:pin.outerHTML,longitude:points[0][0],latitude:points[0][1],anchor:'center center'});
  }else{
   if(points.length<(a.type==='line'?2:3))return;
   m[a.type==='line'?'polylineRad':'polygonRad']=points.map(p=>p.slice());
   m.svgStyle={stroke:color,strokeWidth:4,fill:a.type==='line'?'none':color,fillOpacity:0.22};
  }
  output.push(m);
 }
 items().forEach((a,i)=>{if(!mode)add(a,'m'+i)});
 if(mode&&draft){
  add(draft,'draft');
  draft.points.forEach((p,i)=>add({type:'text',name:String(i+1),points:[p],color:'#ffdb64'},'v'+i));
 }
 if(!mode&&typeof entornoMarkers==='function')output.push(...entornoMarkers());
 markers.setMarkers(output);
}
function details(a){
 show(a.name);
 panel.append(el('small',a.geo?a.quality:'Anotación visual referencial'),el('p',a.layer),el('p',a.desc));
 if(localImage(a.img)){const img=el('img');img.src=a.img;img.alt=a.name;panel.append(img)}
 if(validLink(a.link)){const link=el('a','Abrir enlace externo ↗');link.rel='noopener noreferrer';link.target='_blank';link.href=a.link;panel.append(link)}
 if(live&&!a.geo&&!a.legacy)panel.append(button('Editar o mover',()=>edit(a)),button('Eliminar',async()=>{
  if(confirm('¿Eliminar esta anotación?')&&await save({...doc,items:doc.items.filter(x=>x.id!==a.id)})){draw();layers()}
 }));
}
function layers(){
 show('Capas y fichas');draft=null;draw();
 if(live)panel.append(button('Nueva anotación',()=>edit()),button('Categorías',manage));
 for(const name of new Set([...labels(),...items().map(i=>i.layer)])){
  const group=items().filter(i=>i.layer===name);
  if(!group.length)continue;
  const label=el('label'),check=el('input');check.type='checkbox';check.checked=!hidden.has(name);
  check.onchange=()=>{if(check.checked)hidden.delete(name);else hidden.add(name);draw()};
  label.append(check,document.createTextNode(' '+name+' · '+group.length));panel.append(label);
  for(const a of group)panel.append(button(a.name,()=>{
   const [longitude,latitude]=a.points[0];v.rotate({longitude,latitude});details(a);
  }));
 }
 if(!items().length)panel.append(el('p','Sin anotaciones en esta esfera.'));
}
function manage(){
 show('Categorías visuales');
 const rename=async(old,name)=>{
  name=name.trim();
  if(!name||labels().includes(name))return message('Usa un nombre nuevo.');
  const list=old?labels().map(x=>x===old?name:x):[...labels(),name];
  if(await save({...doc,categories:list,items:(doc.items||[]).map(x=>x.layer===old?{...x,layer:name}:x)}))layers();
 };
 const text=field('Nueva categoría','');panel.append(button('Añadir',()=>rename(null,text.value)));
 for(const name of labels()){
  const f=field('Nombre',name);
  panel.append(button('Renombrar',()=>rename(name,f.value)));
  if(!items().some(x=>x.layer===name)&&labels().length>1)panel.append(button('Quitar',async()=>{
   if(await save({...doc,categories:labels().filter(x=>x!==name)}))manage();
  }));
 }
}
function edit(original){
 show('Anotación referencial');
 draft=original?structuredClone(original):{id:crypto.randomUUID(),type:'point',layer:labels()[0],points:[],icon:'●',color:'#35e4c3'};
 const a=draft;mode={};
 const kind=choose('Geometría',Object.entries(types),a.type);
 const layer=choose('Categoría',labels().map(n=>[n,n]),a.layer);
 const name=field('Nombre',a.name),desc=field('Descripción',a.desc,'textarea');
 const color=field('Color',a.color,'color'),icon=choose('Icono',icons.map(i=>[i,i]),a.icon);
 const url=field('Enlace HTTP o HTTPS',a.link,'url'),file=field('Imagen · hasta 2 MB','','file');
 file.accept='image/jpeg,image/png,image/webp';
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;
  if(f.size>2000000)return message('Imagen demasiado grande');
  const reader=new FileReader();
  reader.onload=()=>{if(localImage(reader.result))a.img=reader.result;else message('Formato de imagen incompatible')};
  reader.readAsDataURL(f);
 };
 const count=el('p');
 mode.update=()=>{
  Object.assign(a,{type:kind.value,layer:layer.value,name:name.value.trim(),desc:desc.value,color:color.value,icon:icon.value,link:url.value.trim()});
  count.textContent=a.points.length+' vértices. Pulsa la esfera para colocar o añadir. Pulsa un número y luego el nuevo lugar para mover.';
  hidden.delete(a.layer);draw();
 };
 kind.onchange=()=>{a.points=[];delete mode.vertex;mode.update()};
 for(const f of [name,color,icon,layer])f.oninput=mode.update;
 panel.append(count,button('Deshacer vértice',()=>{a.points.pop();delete mode.vertex;mode.update()}),
  button('Quitar imagen',()=>{delete a.img;file.value=''}),
  button('Guardar anotación',async()=>{
   mode.update();
   if(!a.name||a.points.length<({point:1,text:1,line:2,polygon:3})[a.type])return message('Faltan nombre o vértices.');
   if(a.link&&!validLink(a.link))return message('Enlace no válido.');
   if(await save({...doc,items:[...(doc.items||[]).filter(x=>x.id!==a.id),a]}))layers();
  }),button('Cancelar',layers));
 mode.update();
}
function initLayers(){
 document.querySelector('header').append(button('Capas',layers));
 v.on('click',(e,p)=>{
  if(!mode||!draft)return;
  const pt=[p.longitude,p.latitude];
  if(mode.vertex!=null){draft.points[mode.vertex]=pt;delete mode.vertex}
  else if(['text','point'].includes(draft.type))draft.points=[pt];else draft.points.push(pt);
  mode.update();
 });
 markers.on('select-marker',(e,m)=>{
  if(mode){
   if(m.id.startsWith('v')){mode.vertex=Number(m.id.slice(1));message('Pulsa el nuevo lugar del vértice')}
   return;
  }
  if(m.data?.entorno)return entornoDetails(m.data.id);
  if(m.data)details(m.data);
 });
 draw();
}
