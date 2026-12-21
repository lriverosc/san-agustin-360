'use strict';
// Entorno: calles representativas e hitos cercanos proyectados sobre la esfera nivelada.
// Coordenadas WGS 84 → azimut y distancia locales → longitud/latitud de PSV (misma rotación que geocampo.py).
const ENTORNO_CATS={
 vias:{t:'Calles y rutas',c:'#ffffff'},
 educacion:{t:'Colegios y jardines',c:'#2f3438',i:'<path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3Zm-6 9.2v4L12 20l6-3.8v-4L12 15.5 6 12.2Z"/>'},
 comercio:{t:'Supermercados y comercio',c:'#2f3438',i:'<path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM1 2v2h2l3.6 7.6L5.2 14A2 2 0 0 0 7 17h12v-2H7.4l1.1-2h7.4a2 2 0 0 0 1.8-1L21.3 5H5.2L4.3 2H1Z"/>'},
 combustible:{t:'Estaciones de servicio',c:'#2f3438',i:'<path d="M4 3h9v18H4V3Zm2 2v5h5V5H6Zm9 3 2-2 3 3v9a2 2 0 0 1-4 0v-4h-1v-2h3v6h.5V10L15 8Z"/>'},
 salud:{t:'Centros de salud',c:'#2f3438',i:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z"/>'},
 construccion:{t:'Obras y constructoras',c:'#2f3438',i:'<path d="M12 4a7 7 0 0 0-7 7v3h14v-3a7 7 0 0 0-7-7Zm-1 1.1V10h2V5.1A6 6 0 0 1 14 5.4V10h2V6.3A7 7 0 0 1 19 11v1H5v-1a7 7 0 0 1 3-5.7V10h2V5.4a6 6 0 0 1 1-.3ZM3 15h18v3H3v-3Z"/>'},
 seguridad:{t:'Bomberos y policía',c:'#2f3438',i:'<path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Z"/>'},
 servicios:{t:'Correos y bancos',c:'#2f3438',i:'<path d="M2 5h20v14H2V5Zm2 2v.5l8 5 8-5V7H4Zm0 2.8V17h16V9.8l-8 5-8-5Z"/>'},
 transporte:{t:'Transporte',c:'#2f3438',i:'<path d="M5 3h14a2 2 0 0 1 2 2v11a2 2 0 0 1-1 1.7V20h-3v-2H7v2H4v-2.3A2 2 0 0 1 3 16V5a2 2 0 0 1 2-2Zm0 3v5h14V6H5Zm2 7.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm10 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/>'},
 parques:{t:'Parques y áreas verdes',c:'#2f3438',i:'<path d="M12 2a6 6 0 0 0-4 10.5A5 5 0 0 0 11 21v1h2v-1a5 5 0 0 0 3-8.5A6 6 0 0 0 12 2Z"/>'},
 otros:{t:'Otros hitos',c:'#2f3438',i:'<circle cx="12" cy="12" r="5"/>'},
 // Catálogo de la barra de herramientas (v1.0.2). Mismos glifos en PNG para rotular.php (iconos/<clave>.png).
 hospital:{t:'Hospitales',c:'#2f3438',i:'<path fill-rule="evenodd" d="M4 22V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v17h-6v-4h-4v4H4Zm7-16v2.5H8.5v2H11V13h2v-2.5h2.5v-2H13V6h-2Z"/>'},
 universidad:{t:'Universidades',c:'#2f3438',i:'<path fill-rule="evenodd" d="M12 6.5C10.3 5 7.6 4 4.5 4H2v14h2.5c3 0 5.6 1 7.5 2.5 1.9-1.5 4.5-2.5 7.5-2.5H22V4h-2.5c-3.1 0-5.8 1-7.5 2.5ZM11 8.2v9.4A13 13 0 0 0 4.5 16H4V6h.5c2.6 0 4.8.8 6.5 2.2Zm2 0C14.7 6.8 16.9 6 19.5 6h.5v10h-.5a13 13 0 0 0-6.5 1.6V8.2Z"/>'},
 restaurante:{t:'Restaurantes',c:'#2f3438',i:'<path d="M5 2h1.5v6h1V2H9v6h1V2h1.5v7A2.5 2.5 0 0 1 9.3 11.5V22H7.2V11.5A2.5 2.5 0 0 1 5 9V2Zm11.5 0C18.4 2 20 4.5 20 8c0 2.4-1 4.2-2.5 4.8V22h-2.3V2h1.3Z"/>'},
 supermercado:{t:'Supermercados',c:'#2f3438',i:'<path fill-rule="evenodd" d="M5.5 9 9 3.5l1.7 1L7.8 9h8.4l-2.9-4.5 1.7-1L18.5 9H22v2h-1.2l-1.6 9.1a2 2 0 0 1-2 1.9H6.8a2 2 0 0 1-2-1.9L3.2 11H2V9h3.5ZM8 13v5h2v-5H8Zm6 0v5h2v-5h-2Z"/>'},
 paradero:{t:'Paraderos',c:'#2f3438',i:'<path fill-rule="evenodd" d="M5 2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4v8H9v-8H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm1 3v3h8V5H6Zm1 4.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/>'},
 estacionamiento:{t:'Estacionamientos',c:'#2f3438',i:'<path fill-rule="evenodd" d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm5 4v12h2.5v-4H14a4 4 0 0 0 0-8H9Zm2.5 2.3H14a1.7 1.7 0 0 1 0 3.4h-2.5V8.3Z"/>'},
 semaforo:{t:'Semáforos',c:'#2f3438',i:'<path fill-rule="evenodd" d="M8 1h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2h-3v3h-2v-3H8a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0 5.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0 5.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/>'},
 interseccion:{t:'Intersecciones',c:'#2f3438',i:'<path fill-rule="evenodd" d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7V2Zm2 2v2.5h2V4h-2Zm0 13.5V20h2v-2.5h-2ZM4 11v2h2.5v-2H4Zm13.5 0v2H20v-2h-2.5Z"/>'},
 publico:{t:'Edificios públicos',c:'#2f3438',i:'<path d="M11 1h6l-1.5 2L17 5h-4v2.2l8 3.8v2H3v-2l8-3.8V1ZM5 14h3v6H5v-6Zm5.5 0h3v6h-3v-6Zm5.5 0h3v6h-3v-6ZM3 21h18v2H3v-2Z"/>'},
 iglesia:{t:'Iglesias',c:'#2f3438',i:'<path d="M11 1h2v2h2v2h-2v2.3l5 3.2V22h-4v-5a2 2 0 0 0-4 0v5H6V10.5l5-3.2V5H9V3h2V1Z"/>'},
 obras:{t:'Obras viales',c:'#2f3438',i:'<path d="M10.2 3h3.6l1.2 4H9l1.2-4ZM8.4 9h7.2l1.2 4H7.2l1.2-4Zm-1.8 6h10.8l1.2 4H20v2H4v-2h1.4l1.2-4Z"/>'},
 personalizado:{t:'Hitos personalizados',c:'#2f3438',i:'<path d="m12 2 3 6.3 6.9.9-5 4.8 1.2 6.9L12 17.6l-6.1 3.3L7.1 14l-5-4.8 6.9-.9L12 2Z"/>'},
 proyecto:{t:'Proyecto',c:'#00857d'},
 destacados:{t:'Proyectos destacados',c:'#121517'}
};
// Grupo de la lista y de los filtros: el pin PY y los proyectos destacados van aparte de su categoría.
const entornoGroup=i=>i.kind==='py'?'proyecto':i.destacado?'destacados':i.cat;
let entornoHidden=new Set(),entornoPick=null,entornoOff=false;
const entornoEsc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function entornoData(){return doc.entorno}
function entornoNorth(){
 const E=doc.entorno;
 return (E.north??doc.camera?.north??data.estimate?.heading??0)+(E.dNorth||0);
}
// Devuelve [longitud, latitud] en radianes de PSV.
function entornoProject(it,ignoreOverride){
 const E=doc.entorno;
 if(it.pos&&!ignoreOverride)return it.pos;
 if(it.lat==null)return null;
 const R=6371008.8,c=E.center,rad=Math.PI/180;
 const north=(it.lat-c.lat)*rad*R,east=(it.lon-c.lon)*rad*R*Math.cos(c.lat*rad);
 const d=Math.hypot(north,east);
 if(d<1)return [0,-Math.PI/2];
 const az=Math.atan2(east,north)/rad;
 // Caída por curvatura con refracción estándar (k≈0,13).
 const drop=d*d/(2*R)*0.87;
 // Desnivel real con DEM: cota del punto − (cota bajo el dron + altura de vuelo). Sin DEM, terreno plano.
 const ground=c.ground??0;
 let up=(it.elev??ground)-(ground+(c.h||0))-drop;
 const a=(az-entornoNorth())*rad;
 let right=d*Math.sin(a),forward=d*Math.cos(a);
 const p=(doc.camera?.pitch||0)*rad,r=(doc.camera?.roll||0)*rad;
 [up,forward]=[up*Math.cos(p)-forward*Math.sin(p),up*Math.sin(p)+forward*Math.cos(p)];
 [right,up]=[right*Math.cos(r)+up*Math.sin(r),up*Math.cos(r)-right*Math.sin(r)];
 return [Math.atan2(right,forward),Math.atan2(up,Math.hypot(right,forward))+(E.dTilt||0)*rad];
}
// Inverso de entornoProject: un clic sobre el terreno → latitud/longitud WGS 84.
// Supone el punto a la cota del suelo bajo el dron (sin DEM en el cliente): error pequeño en terreno parejo.
function entornoInverse(pos){
 const E=doc.entorno,c=E?.center;
 if(!c||c.lat==null)return null;
 const R=6371008.8,rad=Math.PI/180,k=0.87/(2*R);
 const lat=pos[1]-(E.dTilt||0)*rad;
 let right=Math.cos(lat)*Math.sin(pos[0]),forward=Math.cos(lat)*Math.cos(pos[0]),up=Math.sin(lat);
 const p=(doc.camera?.pitch||0)*rad,r=(doc.camera?.roll||0)*rad;
 [right,up]=[right*Math.cos(r)-up*Math.sin(r),up*Math.cos(r)+right*Math.sin(r)];
 [up,forward]=[up*Math.cos(p)+forward*Math.sin(p),forward*Math.cos(p)-up*Math.sin(p)];
 const hz=Math.hypot(right,forward),t=up/hz,h=c.h||0;
 // −h − k·d² = t·d  →  k·d² + t·d + h = 0 (raíz menor: el primer punto de corte con el suelo).
 const disc=t*t-4*k*h;
 if(t>=0||disc<0)return null;
 const d=(-t-Math.sqrt(disc))/(2*k);
 if(!(d>1&&d<20000))return null;
 const az=Math.atan2(right,forward)/rad+entornoNorth();
 const la=c.lat+d*Math.cos(az*rad)/R/rad;
 return {lat:Math.round(la*1e7)/1e7,lon:Math.round((c.lon+d*Math.sin(az*rad)/(R*Math.cos(c.lat*rad))/rad)*1e7)/1e7,d:Math.round(d)};
}
// Guarda (o quita) el proyecto en destacados.json para que aparezca solo en futuras tomas de la zona.
async function entornoRemember(it,remove){
 if(!live)return false;
 try{
  await json(api+'&m=destacado',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify(remove?{nombre:it.osmName||it.name,eliminar:true}:{nombre:it.name,lat:it.lat,lon:it.lon})});
  return true;
 }catch(e){message(e.message);return false}
}
function entornoIcon(cat){
 const k=ENTORNO_CATS[cat]?.i?cat:'otros';
 return '<svg viewBox="0 0 24 24" width="18" height="18" fill="#fff" aria-hidden="true">'+ENTORNO_CATS[k].i+'</svg>';
}
// Texto de hito: nombre propio abreviado a 28 caracteres (mismo criterio en rotular.php).
function entornoShort(name){const t=String(name||'').trim();return t.length>28?t.slice(0,27).trimEnd()+'…':t}
// Propiedades editables (v1.0.2): escala 0,5–2,5, color de fondo #rrggbb y giro del rótulo de calle (−90…90°). Iguales en rotular.php.
// Visor público: calles al 75 % e iconos de hitos al 80 % (proyectos y PY sin cambio).
const entornoScale=it=>Math.min(2.5,Math.max(0.5,+it.escala||1))*(it.kind==="via"?.75:it.kind==="py"||it.destacado?1:.8);
const entornoColor=it=>/^#[0-9a-f]{6}$/i.test(it.color||'')?it.color:null;
const entornoTurn=it=>it.kind==='via'?Math.max(-90,Math.min(90,+it.giro||0)):0;
let entornoSel=null;
function entornoHtml(it,stem,label){
 const s=entornoScale(it),c=entornoColor(it),sel=it.id===entornoSel?' nc-sel':'';
 const st=s!==1?'transform:scale('+s+');transform-origin:50% 100%;':'';
 if(it.kind==='via')return '<div class="nc-via'+sel+'" style="--stem:'+stem+'px;'+st+'"><span style="'+(c?'background:'+c+';':'')+(entornoTurn(it)?'transform:rotate('+entornoTurn(it)+'deg)':'')+'">'+entornoEsc(it.name)+'</span><i></i></div>';
 const bg=c?' style="background:'+c+'"':'';
 // El pin del proyecto muestra «PY» y, si tiene nombre propio, un rótulo turquesa encima.
 if(it.kind==='py')return '<div class="nc-poi nc-py'+sel+'" style="'+st+'">'+(it.name&&it.name!=='PY'?'<span'+bg+'>'+entornoEsc(it.name)+'</span>':'')+'<b'+bg+'>PY</b></div>';
 // Proyectos destacados (destacados.json): rótulo negro con borde turquesa siempre visible sobre el icono.
 if(it.destacado)return '<div class="nc-poi nc-dest'+sel+'" style="'+st+'"><span'+bg+'>'+entornoEsc(it.name)+'</span><b'+bg+'>'+entornoIcon(it.cat)+'</b></div>';
 return '<div class="nc-poi nc-c-'+(ENTORNO_CATS[it.cat]?it.cat:'otros')+(label?' nc-hito':'')+sel+'" style="'+st+'">'+(label?'<span>'+entornoEsc(entornoShort(it.name))+'</span>':'')+'<b'+bg+'>'+entornoIcon(it.cat)+'</b></div>';
}
// Rotulación v1.0.1, idéntica en rotular.php (JPEG y capa editable). Jerarquía: PY → proyectos destacados → vías principales →
// hitos → vías locales; a igual nivel, la más cercana. Ningún rótulo se superpone: una vía prueba líneas guía de 34 a 238 px y,
// si no cabe, se omite; un hito sin sitio muestra solo el icono. Lo editado por el usuario (nombre, posición o alta manual) nunca se omite.
const ENTORNO_FONT="'Segoe UI',system-ui,sans-serif";
const ENTORNO_STEMS=[34,68,102,136,170,204,238];
function entornoEdited(it){return !!(it.manual||it.pos||(it.osmName&&it.name!==it.osmName))}
function entornoRank(it){return it.kind==='py'?0:it.destacado?1:it.kind==='via'?((it.rank??3)>=4?2:4):3}
function entornoLayout(list,ppr){
 const gap=(a,b)=>Math.abs(((a-b+3*Math.PI)%(2*Math.PI))-Math.PI),boxes=[],out=[],pad=6/ppr;
 const hit=b=>boxes.some(q=>gap(q.x,b.x)<(q.w+b.w)/2+pad&&b.y0<q.y1+pad&&q.y0<b.y1+pad);
 const box=(p,wpx,bottom,hpx)=>({x:p[0],w:wpx/ppr,y0:p[1]+bottom/ppr,y1:p[1]+(bottom+hpx)/ppr});
 const sorted=list.slice().sort((a,b)=>entornoEdited(b.it)-entornoEdited(a.it)||entornoRank(a.it)-entornoRank(b.it)||(a.it.d??0)-(b.it.d??0));
 for(const x of sorted){
  const {it,p}=x,edited=entornoEdited(it),e=entornoScale(it);
  if(it.kind==='via'){
   // La línea guía también ocupa sitio: no cruza rótulos ya colocados ni los posteriores la cruzan.
   const b=s=>box(p,(it.name.length*11+30)*e,s*e,32*e),line=s=>box(p,4*e,6*e,(s-6)*e);
   // Vías principales (rango ≥ 4) o editadas: si no hay hueco limpio, se acepta que su línea cruce otro rótulo antes que omitirlas.
   let stem=ENTORNO_STEMS.find(s=>!hit(b(s))&&!hit(line(s)));
   if(stem==null&&((it.rank??3)>=4||edited))stem=ENTORNO_STEMS.find(s=>!hit(b(s)));
   if(stem==null){if(!edited)continue;stem=ENTORNO_STEMS.at(-1)}
   boxes.push(b(stem),line(stem));out.push({...x,stem});continue;
  }
  const py=it.kind==='py',big=(py?46:38)*e,icon=box(p,big+4*e,8*e,big);
  // Hitos OSM que se tapan entre sí: gana el de mayor jerarquía o el más cercano.
  if(!py&&!it.destacado&&!edited&&hit(icon))continue;
  // El rótulo del hito se prueba antes de reservar su propio icono (están a 4 px y chocarían entre sí).
  const lb=!py&&!it.destacado?box(p,(entornoShort(it.name).length*7.6+18)*e,big+12*e,24*e):null,free=lb&&!hit(lb);
  boxes.push(icon);
  let label=false;
  if((py&&it.name&&it.name!=='PY')||it.destacado){boxes.push(box(p,(it.name.length*10.5+26)*e,big+13*e,30*e));label=true}
  else if(free){boxes.push(lb);label=true}
  out.push({...x,stem:34,label});
 }
 return out;
}
// Marcadores para capas.js con la escala del zoom actual.
function entornoMarkers(){
 const E=doc.entorno;
 if(!E?.items?.length||entornoOff)return [];
 const list=E.items.map(it=>({it,p:it.visible===false||!it.name||entornoHidden.has(entornoGroup(it))?null:entornoProject(it)})).filter(x=>x.p);
 const ppr=v.prop.size.height/(v.prop.vFov*Math.PI/180);
 return entornoLayout(list,ppr).map(({it,p,stem,label})=>({id:'ent-'+it.id,html:entornoHtml(it,stem,label),longitude:p[0],latitude:p[1],anchor:'bottom center',
  tooltip:it.kind==='via'||it.destacado||label?undefined:{content:entornoEsc(it.name),position:'top center'},data:{entorno:true,id:it.id}}));
}
function entornoAttribution(){
 let a=document.getElementById('osm');
 const on=!!doc.entorno?.items?.some(i=>i.kind!=='py'&&i.lat!=null)&&!entornoOff;
 if(!a){a=el('div','© OpenStreetMap');a.id='osm';(v?.container||document.body).append(a)}
 a.hidden=!on;
}
function entornoRedraw(){draw();entornoAttribution()}
function entornoDistanceText(it){
 if(it.kind==='py'||it.lat==null)return 'Ubicado manualmente sobre la esfera';
 const c=doc.entorno.center,rad=Math.PI/180;
 const d=6371008.8*Math.hypot((it.lat-c.lat)*rad,(it.lon-c.lon)*rad*Math.cos(c.lat*rad));
 return (d<1000?Math.round(d/10)*10+' m':(d/1000).toFixed(1).replace('.',',')+' km')+' del punto de vuelo';
}
// Historial de deshacer/rehacer: cada guardado del entorno es un paso (también los del panel y los ajustes de rumbo).
const entornoHist={undo:[],redo:[],last:null,dirty:false};
const entornoSnap=()=>JSON.stringify(doc.entorno??null);
async function entornoSave(){
 if(!live)return true;
 const now=entornoSnap();
 const ok=await save({...doc});
 if(ok){if(entornoHist.last!=null&&entornoHist.last!==now){entornoHist.undo.push(entornoHist.last);entornoHist.undo.length>60&&entornoHist.undo.shift();entornoHist.redo=[]}entornoHist.last=now}
 entornoHist.dirty=!ok;window.herrEstado?.();
 return ok;
}
async function entornoHistory(back){
 const from=back?entornoHist.undo:entornoHist.redo,to=back?entornoHist.redo:entornoHist.undo;
 if(!from.length)return message(back?'No hay cambios para deshacer.':'No hay cambios para rehacer.');
 const snap=from.pop();to.push(entornoSnap());
 doc.entorno=JSON.parse(snap);entornoHist.last=snap;entornoHist.dirty=true;window.herrEstado?.();
 if(entornoSel&&!doc.entorno?.items?.some(i=>i.id===entornoSel))entornoSel=null;
 entornoRedraw();
 const ok=await save({...doc});entornoHist.dirty=!ok;window.herrEstado?.();
 if(ok)message(back?'Cambio deshecho.':'Cambio rehecho.');
 if(!aside.hidden&&entornoSel)entornoDetails(entornoSel);
}
function entornoDetails(id){
 const it=doc.entorno.items.find(x=>x.id===id);
 if(!it)return;
 show(it.name);
 if(live&&entornoSel!==id){entornoSel=id;entornoRedraw()}
 panel.append(el('small',(ENTORNO_CATS[entornoGroup(it)]?.t||'Hito')+' · '+entornoDistanceText(it)),
  el('small','Origen: '+(it.manual||it.lat==null?'añadido a mano':it.destacado&&!it.osmName?'proyectos de la zona':'OpenStreetMap (automático)')+(it.visible===false?' · oculto':'')),
  el('p',it.pos?'Posición ajustada a mano.':'Posición calculada desde OpenStreetMap con el centro GPS y el rumbo estimado. Es referencial.'));
 if(!live)return;
 const name=field('Texto visible',it.name);
 // Propiedades: cada cambio se ve al instante y se guarda al soltar el control (un paso de deshacer por cambio).
 const props=el('div');props.className='nc-props';panel.append(props);
 const put=(f,ev='change')=>{f.addEventListener('input',()=>{apply();entornoRedraw()});f.addEventListener(ev,async()=>{apply();if(await entornoSave())entornoRedraw()})};
 let apply=()=>{};
 {
  const size=field('Tamaño (50–250 %)',Math.round(entornoScale(it)*100),'range');size.min=50;size.max=250;size.step=5;
  const color=field('Color de fondo',entornoColor(it)||(it.kind==='py'?'#00857d':it.kind==='via'?'#1d2124':it.destacado?'#121517':'#2f3438'),'color');
  const turn=it.kind==='via'?field('Orientación del rótulo (−90…90°)',entornoTurn(it),'range'):null;if(turn){turn.min=-90;turn.max=90;turn.step=1}
  const cat=it.kind==='poi'?choose('Icono del hito',Object.entries(ENTORNO_CATS).filter(([k,v])=>v.i).map(([k,v])=>[k,v.t]),ENTORNO_CATS[it.cat]?.i?it.cat:'otros'):null;
  for(const f of [cat,size,color,turn].filter(Boolean))props.append(f.closest('label'));
  color.addEventListener('input',()=>color.dataset.tocado=1,true);
  apply=()=>{it.escala=+size.value/100;if(it.escala===1)delete it.escala;if(color.dataset.tocado)it.color=color.value;if(turn){it.giro=+turn.value;if(!it.giro)delete it.giro}if(cat)it.cat=cat.value};
  for(const f of [size,turn].filter(Boolean))put(f);
  put(color);if(cat)put(cat);
  props.append(button('Estilo por defecto',async()=>{delete it.escala;delete it.color;delete it.giro;if(await entornoSave()){entornoRedraw();entornoDetails(id)}}));
 }
 panel.append(button('Guardar texto',async()=>{
  if(!name.value.trim())return message('Escribe un nombre.');
  it.name=name.value.trim();if(await entornoSave()){entornoRedraw();entornoDetails(id)}
 }),...(it.kind==='poi'?[button(it.destacado?'Quitar rótulo de proyecto destacado':'Destacar como proyecto (rótulo visible)',async()=>{
  it.destacado=!it.destacado;if(await entornoSave()){entornoRedraw();entornoDetails(id)}
 })]:[]),button('Recolocar con un clic',()=>{entornoPick={type:'move',id};message('Pulsa en la esfera el lugar exacto de «'+it.name+'».')}));
 if(it.destacado)panel.append(button(it.manual?'Recordar para futuras tomas':'Actualizar en proyectos de la zona',async()=>{
  if(it.pos){const g=entornoInverse(it.pos);if(!g)return message('No se pudo calcular la ubicación: coloca el proyecto sobre el terreno.');Object.assign(it,{lat:g.lat,lon:g.lon,d:g.d})}
  if(it.lat==null)return message('Sin ubicación GPS para este proyecto.');
  if(!await entornoRemember(it))return;
  delete it.manual;it.osmName=it.name;
  if(await entornoSave()){message('«'+it.name+'» guardado en destacados.json: aparecerá solo en las tomas de esta zona.');entornoDetails(id)}
 }));
 if(it.lat!=null&&!it.destacado)panel.append(button('Alinear todo con este hito',()=>{
  entornoPick={type:'align',id};message('Pulsa en la esfera dónde se ve realmente «'+it.name+'». Se corregirán rumbo e inclinación de todas las referencias.');
 }));
 if(it.pos&&it.lat!=null)panel.append(button('Volver a posición calculada',async()=>{delete it.pos;if(await entornoSave()){entornoRedraw();entornoDetails(id)}}));
 panel.append(button(it.visible===false?'Mostrar':'Ocultar',async()=>{it.visible=it.visible===false;if(await entornoSave()){entornoRedraw();entornoDetails(id)}}),
  button('Eliminar',async()=>{
   if(!confirm('¿Eliminar «'+it.name+'»?'))return;
   doc.entorno.items=doc.entorno.items.filter(x=>x.id!==id);if(entornoSel===id)entornoSel=null;
   if(it.destacado&&!it.manual&&confirm('¿Quitarlo también de los proyectos de la zona (no aparecerá en futuras tomas)?'))await entornoRemember(it,true);
   if(await entornoSave()){entornoRedraw();entornoPanel()}
  }),button('Volver a la lista',entornoPanel));
}
function entornoCenterDefaults(){
 const E=doc.entorno,est=data.estimate?.center;
 return {lat:E?.center?.lat??doc.camera?.lat??est?.lat??'',lon:E?.center?.lon??doc.camera?.lon??est?.lon??'',
  h:E?.center?.h??est?.relative??60,north:E?.north??doc.camera?.north??data.estimate?.heading??''};
}
async function entornoFetch(form,refresh,auto){
 const lat=Number(form.lat.value),lon=Number(form.lon.value),h=Number(form.h.value),north=Number(form.north.value);
 if(!form.lat.value||!form.lon.value||!Number.isFinite(lat+lon)||Math.abs(lat)>90||Math.abs(lon)>180)return message('Indica latitud y longitud WGS 84 del punto de vuelo.');
 if(!(h>0&&h<1000))return message('La altura sobre el terreno debe estar entre 1 y 999 m.');
 if(form.north.value===''||!Number.isFinite(north))return message('Indica el rumbo del centro de la imagen.');
 if(!auto&&!confirm('Las calles e hitos se buscan primero en la copia guardada y en la cartografía local. Solo si no cubren la toma, se enviarán las coordenadas del punto de vuelo (redondeadas a ~11 m) a OpenStreetMap (Overpass API). Las posiciones se envían a Open-Meteo para leer la cota del terreno. ¿Continuar?'))return;
 form.go.disabled=true;message('Buscando calles e hitos cercanos…');
 // La búsqueda corre en segundo plano en el servidor: mientras responde 202 se consulta cada 2,5 s y se puede cancelar.
 const post=b=>json(api+'&m=entorno',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});
 let stopped=false,cancel=null;
 try{
  let r=await post({lat,lon,poi:+form.poi.value,vias:+form.vias.value,refresh});
  while(!r.items){
   if(!cancel){cancel=button('Cancelar búsqueda',()=>{stopped=true;cancel.disabled=true;post({cancelar:r.trabajo}).catch(()=>{});message('Búsqueda cancelada. Las referencias de la vista no cambiaron.')});document.querySelector('header').append(cancel)}
   message(r.etapa+' El visor se puede usar mientras tanto.');
   await new Promise(ok=>setTimeout(ok,2500));
   if(stopped)return;
   r=await post({lat,lon,poi:+form.poi.value,vias:+form.vias.value,refresh});
   if(stopped)return;
  }
  const old=doc.entorno||{};
  const kept=(old.items||[]).filter(i=>i.manual||i.kind==='py');
  // Conserva nombre, visibilidad y posición editados: empareja por tipo y nombre original de OSM, el más próximo primero.
  const pool=(old.items||[]).filter(i=>!i.manual&&i.kind!=='py');
  const items=r.items.map(i=>{
   const k=pool.findIndex(o=>o.kind===i.kind&&(o.osmName??o.name)===i.name&&Math.abs(o.lat-i.lat)+Math.abs(o.lon-i.lon)<0.003);
   const before=k<0?null:pool.splice(k,1)[0];
   i.osmName=i.name;
   return {...i,id:before?.id||crypto.randomUUID(),name:before?.name||i.name,visible:before?before.visible!==false:true,...(before?.pos?{pos:before.pos}:{})};
  });
  if(r.center.ground==null)message('Sin modelo de terreno: se supone suelo plano. Las referencias lejanas pueden quedar altas.');
  doc.entorno={...old,dem:r.dem,center:{lat:r.center.lat,lon:r.center.lon,h,ground:r.center.ground},north,dNorth:old.north===north?old.dNorth||0:0,
   dTilt:old.dTilt||0,source:r.source,date:r.date,osm:r.timestamp,items:[...items,...kept]};
  // El proyecto está en el eje de la toma: pin PY bajo el dron con el nombre de la ficha.
  if(!doc.entorno.items.some(i=>i.kind==='py'))doc.entorno.items.push({id:crypto.randomUUID(),kind:'py',cat:'proyecto',name:data.nombre||'PY',manual:true,visible:true,lat:r.center.lat,lon:r.center.lon,d:0});
  if(await entornoSave()){entornoRedraw();if(!auto)entornoPanel();message(items.length+' referencias cargadas desde '+(r.origen||'OpenStreetMap')+(r.dem?', con cotas del terreno.':'.'))}
 }catch(e){if(!stopped)message(e.message)}finally{form.go.disabled=false;cancel?.remove()}
}
function entornoPanel(){
 show('Entorno y referencias');entornoPick=null;
 const E=doc.entorno;
 const toggle=el('label'),check=el('input');check.type='checkbox';check.checked=!entornoOff;
 check.onchange=()=>{entornoOff=!check.checked;entornoRedraw()};
 toggle.append(check,document.createTextNode(' Mostrar calles e hitos'));panel.append(toggle);
 if(E?.items?.length){
  const cats=[...new Set(E.items.map(entornoGroup))];
  for(const cat of Object.keys(ENTORNO_CATS).filter(k=>cats.includes(k))){
   const group=E.items.filter(i=>entornoGroup(i)===cat);
   const label=el('label'),c=el('input');c.type='checkbox';c.checked=!entornoHidden.has(cat);
   c.onchange=()=>{if(c.checked)entornoHidden.delete(cat);else entornoHidden.add(cat);entornoRedraw()};
   label.append(c,document.createTextNode(' '+ENTORNO_CATS[cat].t+' · '+group.length));panel.append(label);
   const box=el('div');box.className='nc-list';
   for(const it of group){
    const row=el('div');
    if(live){
     const vis=el('input');vis.type='checkbox';vis.checked=it.visible!==false;vis.title='Visible';
     vis.onchange=async()=>{it.visible=vis.checked;entornoRedraw();await entornoSave()};
     row.append(vis);
    }
    const b=button(it.name+(it.manual?' · manual':''),()=>{
     const p=entornoProject(it);if(p)v.rotate({longitude:p[0],latitude:Math.max(p[1]+0.12,-1.2)});entornoDetails(it.id);
    });
    b.style.opacity=it.visible===false?.5:1;
    row.append(b);box.append(row);
   }
   panel.append(box);
  }
  panel.append(el('small',(E.source||'')+(E.osm?' · datos del '+E.osm.slice(0,10):'')+(E.dem?' · cotas '+E.dem:' · sin cotas de terreno')));
 }else panel.append(el('p',live?'Aún no hay referencias. Busca las calles e hitos cercanos.':'Esta vista no tiene referencias de entorno.'));
 if(!live)return;
 if(E?.items?.length){
  panel.append(el('h3','Ajuste fino'),el('small','Si las etiquetas no coinciden con lo que se ve, usa «Alinear todo con este hito» en una referencia bien identificada o mueve los controles.'));
  const nor=field('Corrección de rumbo (°)',E.dNorth||0,'range');nor.min=-25;nor.max=25;nor.step=0.1;
  const tilt=field('Corrección vertical (°)',E.dTilt||0,'range');tilt.min=-6;tilt.max=6;tilt.step=0.05;
  const out=el('small');
  const upd=()=>{E.dNorth=+nor.value;E.dTilt=+tilt.value;out.textContent='Rumbo '+(+nor.value).toFixed(1)+'° · vertical '+(+tilt.value).toFixed(2)+'°';entornoRedraw()};
  nor.oninput=tilt.oninput=upd;upd();
  panel.append(out,button('Guardar ajuste',async()=>{if(await entornoSave())message('Ajuste guardado.')}),
   button('Restablecer ajuste',async()=>{nor.value=tilt.value=0;upd();await entornoSave()}));
 }
 panel.append(el('h3','Añadir a mano'),el('small','Para proyectos inmobiliarios, constructoras, salas de venta u otros hitos que no estén en OpenStreetMap: escribe el nombre y pulsa en la esfera dónde está.'));
 const cat=choose('Tipo',[['destacado','Proyecto destacado (rótulo con borde turquesa)'],['proyecto','Pin del proyecto (PY)'],['vias','Calle o ruta'],...Object.entries(ENTORNO_CATS).filter(([k])=>!['vias','proyecto','destacados'].includes(k)).map(([k,v])=>[k,v.t])],'destacado');
 entornoAddForm(cat);
 const c=entornoCenterDefaults();
 panel.append(el('h3','Buscar calles e hitos (OpenStreetMap)'),el('small','Centro GPS y rumbo del vuelo DJI (aproximados). La altura es la del dron sobre el terreno del despegue.'));
 const form={lat:field('Latitud',c.lat,'number'),lon:field('Longitud',c.lon,'number'),h:field('Altura sobre el terreno (m)',c.h,'number'),
  north:field('Rumbo del centro de la imagen (°)',c.north,'number'),poi:field('Radio de hitos (m)',E?.poi||2000,'number'),vias:field('Radio de rutas principales (m)',E?.vias||4000,'number')};
 for(const k of ['lat','lon','north'])form[k].step='any';
 const fresh=E?.items?.length?field('Ignorar la copia guardada y volver a consultar','','checkbox'):null;
 form.go=button(E?.items?.length?'Actualizar calles e hitos':'Buscar calles e hitos cercanos',()=>entornoFetch(form,!!fresh?.checked));
 panel.append(form.go,el('small','Las ediciones de nombre, visibilidad y posición se conservan al actualizar.'));
}
// Formulario de alta manual (lo usan el panel Entorno y el botón «+ Proyecto»).
function entornoAddForm(cat){
 const nm=field('Nombre visible','');
 const keep=field('Recordar para futuras tomas de la zona (destacados.json)','','checkbox');keep.checked=!!doc.entorno?.center;
 const sync=()=>{keep.closest('label').hidden=cat&&cat.value!=='destacado'};
 if(cat)cat.onchange=()=>{if(cat.value==='proyecto'&&!nm.value)nm.value='PY';sync()};sync();
 panel.append(button('Colocar con un clic en la esfera',()=>{
  if(!nm.value.trim())return message('Escribe el nombre.');
  const type=cat?cat.value:'destacado';
  entornoPick={type:'new',cat:type,name:nm.value.trim(),remember:type==='destacado'&&keep.checked};
  message('Pulsa en la esfera, sobre el terreno, el lugar de «'+nm.value.trim()+'».');
 }));
 nm.focus();
}
function entornoNewProject(){
 show('Marcar un proyecto');entornoPick=null;
 panel.append(el('p','Para proyectos que no aparecen en los mapas: escribe el nombre, pulsa el botón y haz clic en la esfera donde está. Se muestra con rótulo negro y borde turquesa.'),
  el('small','Para corregir uno ya puesto: tócalo en la esfera y usa «Recolocar con un clic».'));
 entornoAddForm(null);
}
function initEntorno(){
 // Repara identificadores repetidos de versiones anteriores para que PSV no rechace los marcadores.
 const ids=new Set();
 for(const it of doc.entorno?.items||[]){if(!it.id||ids.has(it.id))it.id=crypto.randomUUID();ids.add(it.id)}
 document.querySelector('header').append(button('Entorno',entornoPanel));
 if(live){const add=button('+ Proyecto',entornoNewProject);add.title='Marcar un proyecto cercano escribiendo su nombre y pulsando dónde está';document.querySelector('header').append(add)}
 let zoomTimer;v.on('zoom-updated',()=>{clearTimeout(zoomTimer);zoomTimer=setTimeout(()=>{if(!mode)draw()},150)});
 v.on('click',async(e,p)=>{
  if(!entornoPick)return;
  const pick=entornoPick;entornoPick=null;
  const E=doc.entorno||(doc.entorno={center:null,items:[]});
  const pos=[p.longitude,p.latitude];
  if(pick.type==='new'){
   const it={id:crypto.randomUUID(),kind:pick.cat==='proyecto'?'py':pick.cat==='vias'?'via':'poi',cat:pick.cat==='proyecto'?'proyecto':pick.cat==='destacado'?pick.icono||'construccion':pick.cat,name:pick.name,manual:true,visible:true,pos};
   if(pick.cat==='destacado'){
    it.destacado=true;
    const g=entornoInverse(pos);
    if(g){Object.assign(it,{lat:g.lat,lon:g.lon,d:g.d});if(pick.remember&&await entornoRemember(it)){delete it.manual;it.osmName=it.name}}
   }
   E.items.push(it);
  }else{
   const it=E.items.find(x=>x.id===pick.id);if(!it)return;
   if(pick.type==='move'){
    it.pos=pos;
    // Un proyecto de la zona corregido a mano actualiza su ubicación guardada para futuras tomas.
    const g=it.destacado?entornoInverse(pos):null;
    if(g){Object.assign(it,{lat:g.lat,lon:g.lon,d:g.d});if(!it.manual)await entornoRemember({name:it.osmName||it.name,lat:g.lat,lon:g.lon})}
   }else{
    const q=entornoProject(it,true);
    E.dNorth=Math.round((((E.dNorth||0)+(q[0]-pos[0])*180/Math.PI+540)%360-180)*100)/100;
    E.dTilt=Math.round(((E.dTilt||0)+(pos[1]-q[1])*180/Math.PI)*100)/100;
    delete it.pos;
   }
  }
  entornoRedraw();
  if(await entornoSave())message(pick.type==='new'&&pick.remember&&!E.items.at(-1).manual?'«'+pick.name+'» colocado y guardado para futuras tomas de la zona.':pick.type==='align'?'Referencias alineadas. Rumbo '+E.dNorth.toFixed(2)+'°, vertical '+E.dTilt.toFixed(2)+'°.':'Posición guardada.');
  if(pick.type==='align')entornoPanel();
  else if(pick.type==='new'&&live){entornoDetails(E.items.at(-1).id);window.herrHerramienta?.('sel')}
 });
 entornoAttribution();entornoHist.last=entornoSnap();
 // Automático: la primera vez que se abre una esfera con GPS DJI se rotula el entorno sin pasos manuales.
 const c=entornoCenterDefaults();
 if(live&&!doc.entorno?.items?.length&&data.estimate?.center?.n&&c.north!==''){
  const val=x=>({value:String(x)});
  entornoFetch({lat:val(c.lat),lon:val(c.lon),h:val(c.h),north:val(c.north),poi:val(2000),vias:val(4000),go:{}},false,true);
 }
}
// Dibuja las referencias visibles sobre la captura PNG.
async function entornoCapture(ctx,scale){
 if(entornoOff)return;
 const host=v.container.getBoundingClientRect();
 const jobs=[];
 for(const node of document.querySelectorAll('.psv-marker--visible .nc-via, .psv-marker--visible .nc-poi')){
  const r=node.getBoundingClientRect(),x=(r.left-host.left)*scale,y=(r.top-host.top)*scale,w=r.width*scale,h=r.height*scale;
  if(r.right<host.left||r.left>host.right||r.bottom<host.top||r.top>host.bottom)continue;
  // Escala y giro del rótulo (v1.0.2): se leen de la transformación CSS para que la captura coincida con la vista.
  const k=new DOMMatrix(getComputedStyle(node).transform).a||1;
  if(node.classList.contains('nc-via')){
   const sp=node.querySelector('span'),st=getComputedStyle(sp),sr=sp.getBoundingClientRect(),ir=node.querySelector('i').getBoundingClientRect();
   const m=new DOMMatrix(st.transform),sw=sp.offsetWidth*k*scale,sh=sp.offsetHeight*k*scale;
   ctx.save();ctx.translate((sr.left+sr.width/2-host.left)*scale,(sr.top+sr.height/2-host.top)*scale);ctx.rotate(Math.atan2(m.b,m.a));
   ctx.fillStyle=st.backgroundColor;ctx.fillRect(-sw/2,-sh/2,sw,sh);ctx.strokeStyle='#ffffff70';ctx.lineWidth=scale;ctx.strokeRect(-sw/2,-sh/2,sw,sh);
   ctx.fillStyle='#fff';ctx.font='700 '+16*k*scale+'px '+ENTORNO_FONT;ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(sp.textContent.toUpperCase(),0,scale/2);ctx.restore();
   const ix=(ir.left+ir.width/2-host.left)*scale,iy=(ir.top-host.top)*scale,ih=ir.height*scale;
   ctx.fillStyle='#fff';ctx.fillRect(ix-k*scale,iy,2*k*scale,ih);ctx.beginPath();ctx.arc(ix,iy+ih,3*k*scale,0,7);ctx.fill();
  }else{
   const b=node.querySelector('b');
   const svg=b.querySelector('svg');
   const br=b.getBoundingClientRect(),cx=x+w/2,cy=(br.top-host.top)*scale+br.height*scale/2,rad=br.height*scale/2;
   const tag=node.querySelector('span');
   if(tag){
    const t=tag.getBoundingClientRect(),tx=(t.left-host.left)*scale,ty=(t.top-host.top)*scale;
    const ts=getComputedStyle(tag);ctx.fillStyle=ts.backgroundColor;ctx.fillRect(tx,ty,t.width*scale,t.height*scale);
    const bw=parseFloat(ts.borderTopWidth)*scale;if(bw){ctx.strokeStyle=ts.borderTopColor;ctx.lineWidth=bw;ctx.strokeRect(tx+bw/2,ty+bw/2,t.width*scale-bw,t.height*scale-bw)}
    ctx.fillStyle='#fff';ctx.font=ts.fontWeight+' '+parseFloat(ts.fontSize)*k*scale+'px '+ts.fontFamily;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(ts.textTransform==='uppercase'?tag.textContent.toUpperCase():tag.textContent,tx+t.width*scale/2,ty+t.height*scale/2+scale/2);
   }
   ctx.fillStyle=getComputedStyle(b).backgroundColor;ctx.strokeStyle='#fff';ctx.lineWidth=2*scale;
   ctx.beginPath();ctx.moveTo(cx-6*k*scale,cy+rad-3*k*scale);ctx.lineTo(cx,y+h);ctx.lineTo(cx+6*k*scale,cy+rad-3*k*scale);ctx.fill();
   ctx.beginPath();ctx.arc(cx,cy,rad,0,7);ctx.fill();ctx.stroke();
   if(svg){
    jobs.push(new Promise(done=>{
     const img=new Image(),z=18*k*scale;img.onload=()=>{ctx.drawImage(img,cx-z/2,cy-z/2,z,z);done()};img.onerror=done;
     img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
    }));
   }else{ctx.fillStyle='#fff';ctx.font='bold '+13*scale+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(b.textContent,cx,cy+scale)}
  }
 }
 await Promise.all(jobs);
}
