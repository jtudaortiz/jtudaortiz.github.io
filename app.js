// Project IDs in display order.
const featured = [0, 8, 10, 12];
let es=false,filtered=data,focusId=0;
const $=id=>document.getElementById(id),tr=(a,b)=>es?b:a,txt=a=>a[+es];
const countries=[...new Set(data.map(d=>d.country))],keys=Object.keys(tags),selected=new Set(),q={job:'',country:'',year:''};
$('continents').setAttribute('d',outline);
$('projectTotal').textContent=data.length;
$('countryTotal').textContent=countries.length;
const map=L.map('geo',{center:[15,0],zoom:0,crs:L.CRS.EPSG4326,zoomSnap:.1,minZoom:0,maxZoom:8,scrollWheelZoom:false,attributionControl:false,zoomAnimation:false,preferCanvas:true,maxBounds:[[-90,-185],[90,185]]});
L.geoJSON(land,{interactive:false,style:{weight:.55,color:'#081e31',fillColor:'#20506b',fillOpacity:1}}).addTo(map);
const markers=L.layerGroup().addTo(map),lines=L.layerGroup().addTo(map);
const colors=['#7be3ce','#ffbd63','#bdacf9','#93c8ff'],cats=[['Data','Datos'],['Modelling','Modelización'],['Delivery','Ejecución'],['Strategy','Estrategia']];

function fit(e){map.fitBounds(e?[[34,-11],[65,31]]:[[-33,-92],[65,102]],{padding:[18,18],animate:false})}

function draw(){
 markers.clearLayers();lines.clearLayers();$('picker').replaceChildren()
 const groups=[];
 for(const d of filtered){
 const pt=map.latLngToLayerPoint([d.lat,d.lon]);
 const g=groups.find(g=>g.pt.distanceTo(pt)<32);
 if(g)g.rows.push(d);else groups.push({pt,rows:[d]})}
 for(const {rows} of groups){
 const d=rows[0],n=rows.length,label=n>1?n+tr(' projects',' proyectos'):txt(d.title);
 const parts=[['platform','automation','bi','metrics','spatial'],['forecast','scenario','simulation'],['traffic','coord','field','lead','pm','stakeholder'],['decision','market','funding','climate']].map((set,i)=>set.some(t=>d.tags.includes(t))?colors[i]:null).filter(Boolean);
 const color=n>1?'#fff':parts.length<2?parts[0]:'conic-gradient('+parts.map((c,i)=>c+' '+i*100/parts.length+'% '+(i+1)*100/parts.length+'%').join(',')+')',sz=n>1?30:20;
 const mark=L.marker([d.lat,d.lon],{title:label,icon:L.divIcon({className:'pin',iconSize:[sz,sz],html:n>1?String(n):''})}).addTo(markers);
 mark.getElement().style.setProperty('--color',color);
 mark.getElement().setAttribute('aria-label',label);
 mark.on('click',()=>{if(n===1)return openCard(d.id);
 $('picker').innerHTML=rows.map(r=>'<button onclick="openCard('+r.id+')">'+r.year+' · '+txt(r.title)+'</button>').join('');
 $('picker').firstChild.focus({preventScroll:true})})
 }
 if(map.getZoom()>=3)for(const id of [6,9,16])if(filtered.some(d=>d.id===id))L.geoJSON(rail[data[id].country],{style:{color:'#95d8ec',weight:1.45,opacity:.85},interactive:false}).addTo(lines)
}
map.on('moveend',draw);fit(0);

function openCard(i){if($('d'+i).hidden){expanded=true;limitList()}$('picker').textContent=txt(data[i].title);const el=$('d'+i);el.open=true;el.scrollIntoView({block:'center'});el.querySelector('summary').focus({preventScroll:true});focusId=i}

function locate(i){const d=data[i];focusId=i;map.setView([d.lat,d.lon],[6,9,16].includes(i)?5:3,{animate:false});$('geo').scrollIntoView({block:'center'});$('picker').textContent=txt(d.title)}

function menu(expand=$('menuToggle').getAttribute('aria-expanded')!=='true'){
 $('menuToggle').setAttribute('aria-expanded',String(expand));$('sections').classList.toggle('visible',expand)
}
document.addEventListener('click',e=>{if(!e.target.closest('#menuToggle'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('sections').classList.contains('visible')){menu(false);$('menuToggle').focus()}})

function toggle(){const active=['about','experience','project-map','projects','tools','education','contact'].map($).filter(el=>el.getBoundingClientRect().top<=110).pop();
 const pos=active?.getBoundingClientRect().top;es=!es;$('toolslang').textContent=$('careerlang').textContent=tr('ES','EN');drawCountries();document.documentElement.lang=es?'es':'en';$('language').textContent=$('locale').textContent=tr('ES','EN');render();if(active)window.scrollBy(0,active.getBoundingClientRect().top-pos)}

function clearAll(){expanded=false;$('advanced').open=false;$('more').open=false;selected.clear();for(const k in q)q[k]='';focusId=0;fit(0);render()}

function show(i){if(i!=null)return byCountry(i);clearAll();if(i!=null){q.country=countries[i];render();fitResults()}$('projects').scrollIntoView()}

function tag(k){selected.has(k)?selected.delete(k):selected.add(k);render();fitResults();if(innerWidth<850 || $('quick').getBoundingClientRect().top<0)$('chosen').scrollIntoView()}

function fitResults(){if(filtered.length)map.fitBounds(filtered.map(d=>[d.lat,d.lon]),{padding:[35,35],maxZoom:3.7,animate:false})}

function pill(k){return '<button aria-pressed="'+selected.has(k)+'" onclick="tag(\''+k+'\')">'+txt(tags[k])+'</button>'}

function controls(){
 $('quick').innerHTML=['pm','stakeholder','lead','coord','forecast','spatial','decision'].map(pill).join('');
 $('expand').textContent=tr('All skills and transport topics','Todas las competencias y ámbitos');
 $('alltags').innerHTML=[[22,24,'Project management','Gestión de proyectos'],[0,4,'Data & analytics','Datos y análisis'],[4,8,'Modelling','Modelización'],[8,13,'Delivery & decisions','Gestión y decisiones'],[13,22,'Transport topics','Ámbitos del transporte']].map(([a,b,en,sp])=>'<b>'+tr(en,sp)+'</b><div class="group">'+keys.slice(a,b).map(pill).join('')+'</div>').join('');
 const names={job:tr('Project role','Rol en el proyecto'),country:tr('Country','País'),year:tr('Year','Año')};
 $('filters').innerHTML=Object.keys(q).map(k=>{
 let pairs=[...new Map(data.map(d=>k==='job'?[d.job[0],txt(d.job)]:[d[k],k==='country'?txt(d.place):d.year]))];
 pairs.sort((a,b)=>k==='year'?b[0]-a[0]:a[1].localeCompare(b[1]));
 return '<label>'+names[k]+'<select id="'+k+'"><option value="">'+tr('All','Todos')+'</option>'+pairs.map(([v,l])=>'<option value="'+v+'" '+(q[k]===v?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'
 }).join('')+'<button id="clear" onclick="clearAll()">'+tr('Reset filters','Limpiar filtros')+'</button>';
 const reset=$('filters').querySelector('#clear');reset.hidden=!selected.size&&!Object.values(q).some(Boolean);
 for(const k in q)$(k).onchange=e=>{q[k]=e.target.value;render();fitResults();$(k).focus({preventScroll:true})};
 $('chosen').innerHTML=[...selected].map(k=>'<button onclick="tag(\''+k+'\')">'+txt(tags[k])+' ×</button>').join('');$('chosen').append(reset);
}
const europeCountries=['Spain','Latvia','Albania','Croatia','Norway','Sweden'];
let regionOnly=false,place='Spain',activeProject=1;

function region(val){
 regionOnly=val;
 if(val&&!europeCountries.includes(place))setPlace('Spain');
 else drawCountries()
}

function setPlace(name,project=null){
 place=name;
 if(!europeCountries.includes(name))regionOnly=false;
 activeProject=project??data.filter(d=>d.country===name).sort((a,b)=>b.year-a.year)[0].id;
 drawCountries();
 if(innerWidth<=850)$('projectpane').scrollIntoView({block:'start'})
}

function byCountry(i){
 regionOnly=false;setPlace(countries[i]);if(innerWidth>850)$('project-map').scrollIntoView()
}

function toSkills(id){
 clearAll();focusId=id;render();openCard(id)
}

function drawCountries(){
 const entries=countries.filter(c=>!regionOnly||europeCountries.includes(c)).map(c=>data.find(d=>d.country===c)).sort((a,b)=>txt(a.place).localeCompare(txt(b.place)));
 const rows=data.filter(d=>d.country===place).sort((a,b)=>b.year-a.year);
 $('maplang').textContent=tr('ES','EN');
 $('whole').textContent=tr('World','Mundo');$('regional').textContent=tr('Europe','Europa');
 $('whole').setAttribute('aria-pressed',!regionOnly);$('regional').setAttribute('aria-pressed',regionOnly);
 $('totals').textContent=data.filter(d=>!regionOnly||europeCountries.includes(d.country)).length+tr(' projects · ',' proyectos · ')+entries.length+tr(' countries',' países');
 $('mapview').setAttribute('viewBox',regionOnly?'-14 -66 52 33':'-121 -78 245 133');
 $('points').innerHTML=entries.map(d=>'<circle tabindex="0" role="button" class="'+(place===d.country?'current':'')+'" aria-label="'+txt(d.place)+'" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();this.onclick()}" cx="'+d.lon+'" cy="'+(-d.lat)+'" r="'+((regionOnly?.74:1.85)*(place===d.country?1.45:1))+'" onclick="setPlace(countries['+countries.indexOf(d.country)+'])"><title>'+txt(d.place)+'</title></circle>').join('');
 $('countrybar').innerHTML=entries.map(d=>'<button aria-pressed="'+(place===d.country)+'" onclick="setPlace(countries['+countries.indexOf(d.country)+'])">'+txt(d.place)+'</button>').join('');
 $('projectpane').innerHTML='<h3>'+txt(rows[0].place)+' · '+rows.length+'</h3>'+rows.map(d=>'<details '+(activeProject===d.id?'open':'')+' ontoggle="if(this.open&&this.isConnected)activeProject='+d.id+'"><summary><small>'+d.year+'　/　'+d.company+'</small><strong>'+txt(d.title)+'</strong></summary><div><b>'+txt(d.job)+'</b><p>'+txt(d.work)+'</p><span>'+txt(d.methods)+'</span><button class="bridge" onclick="toSkills('+d.id+')">'+tr('Explore skills','Ver competencias')+' →</button></div></details>').join('');
 $('projectpane').scrollTop=0
}

drawCountries();
let expanded=false;

function extendList(){expanded=!expanded;limitList();if(!expanded)$('projects').scrollIntoView()}

function limitList(){
 const cards=[...document.querySelectorAll('#list details')];
 const limit=featured.length,unfiltered=filtered.length===data.length;
 cards.forEach((card,i)=>card.hidden=unfiltered&&!expanded&&i>=limit);
 $('allwork').hidden=!unfiltered||cards.length<=limit;
 $('allwork').textContent=expanded?tr('Show fewer projects ↑','Mostrar menos ↑'):tr('View all '+cards.length+' projects ↓','Ver los '+cards.length+' proyectos ↓');
 if(unfiltered&&!expanded)$('results').textContent=tr(limit+' selected · '+cards.length+' in the catalogue',limit+' destacados · '+cards.length+' en el catálogo')
}

function render(){
 controls();
 filtered=data.filter(d=>Object.keys(q).every(k=>!q[k]||q[k]===(k==='job'?d.job[0]:d[k]))&&[...selected].every(t=>d.tags.includes(t)));
 const priority=featured;filtered.sort((a,b)=>(priority.includes(a.id)?priority.indexOf(a.id):priority.length)-(priority.includes(b.id)?priority.indexOf(b.id):priority.length))
 $('pins').innerHTML=countries.map((c,i)=>{const d=data.find(x=>x.country===c);return '<circle tabindex="0" role="button" aria-label="'+txt(d.place)+'" onkeydown="if(event.key===\'Enter\')show('+i+')" cx="'+d.lon+'" cy="'+(-d.lat)+'" r="1.65" onclick="show('+i+')"><title>'+txt(d.place)+'</title></circle>'}).join('');
 $('world').textContent=tr('World','Mundo');$('europe').textContent=tr('Europe','Europa');
 $('key').innerHTML=cats.map((a,i)=>'<span><i style="background:'+colors[i]+'"></i>'+txt(a)+'</span>').join('');
 const n=new Set(filtered.map(d=>d.country)).size;
 $('count').textContent=n+' '+tr(n===1?'country':'countries',n===1?'país':'países');
 $('results').textContent=tr(filtered.length+' of '+data.length+' projects',filtered.length+' de '+data.length+' proyectos');
 if(filtered.length&&!filtered.some(d=>d.id===focusId))focusId=filtered[0].id;
 $('list').innerHTML=filtered.map(d=>'<details id="d'+d.id+'" '+(d.id===focusId?'open':'')+'><summary><small>'+d.year+' · '+txt(d.place)+' · '+txt(d.job)+'</small><strong>'+txt(d.title)+'</strong><em>'+txt(d.ask)+'</em></summary><div><b>'+txt(d.job)+' · '+d.company+'</b><p>'+txt(d.work)+'</p><div class="skilltags">'+d.tags.map(pill).join('')+'</div><span>'+tr('Methods and tools','Métodos y herramientas')+' · '+txt(d.methods)+'</span><br><button class="locate" onclick="locate('+d.id+')">'+tr('Show on map','Ver en el mapa')+' ↗</button>'+(d.url?'<a target="_blank" rel="noopener" href="'+d.url+'">'+tr('Project context','Contexto oficial')+' ↗</a>':'')+'</div></details>').join('')||'<p>'+tr('No project matches all filters. Remove a tag or reset the filters.','Ningún proyecto cumple todos los criterios. Quita una etiqueta o limpia los filtros.')+'</p>';
 document.querySelectorAll('#list details').forEach(el=>el.ontoggle=()=>{if(el.open&&el.isConnected)focusId=Number(el.id.slice(1))});
 limitList();map.invalidateSize();draw()
}
render()
