/* Original overview interaction, inspired by editorial travel atlases.
   Geographic outlines are simplified, for route comparison only. */
const mapCanvas=document.getElementById('route-map');
const places={
  mel:[144.963,-37.814,'墨尔本'],ocean:[143.10,-38.66,'大洋路'],syd:[151.209,-33.868,'悉尼'],
  blue:[150.31,-33.71,'蓝山'],cairns:[145.77,-16.92,'凯恩斯'],reef:[145.97,-16.76,'绿岛'],
  gold:[153.43,-28.02,'黄金海岸'],chr:[172.63,-43.53,'基督城'],tekapo:[170.48,-44.004,'蒂卡波'],
  cook:[170.10,-43.59,'库克山'],wanaka:[169.14,-44.696,'瓦纳卡'],queen:[168.66,-45.03,'皇后镇'],
  glen:[168.39,-44.85,'格林诺奇'],milford:[167.93,-44.67,'米尔福德'],auck:[174.76,-36.85,'奥克兰'],
  waitomo:[175.105,-38.26,'怀托摩'],rot:[176.25,-38.14,'罗托鲁瓦'],hobbit:[175.68,-37.87,'霍比特村']
};
const geoRoutes=[
 ['mel','ocean','mel','chr','tekapo','cook','wanaka','queen','glen','queen','auck','waitomo','rot','auck','syd','blue','syd'],
 ['mel','ocean','mel','syd','blue','syd','queen','wanaka','queen','cook','tekapo','chr','auck','waitomo','rot','hobbit','auck'],
 ['mel','ocean','mel','syd','blue','syd','cairns','reef','cairns','gold','chr','tekapo','cook','wanaka','queen','milford','queen','auck','waitomo','hobbit','rot','auck']
];
const australia=[[113.2,-26],[113.7,-22.5],[114.2,-21.8],[117.3,-20.7],[120.2,-19.6],[121.8,-18],[122.4,-17],[124.3,-15.5],[125.8,-14.5],[127.8,-14.7],[129.7,-14],[130.4,-12.5],[132.5,-12],[135.4,-12.2],[136.8,-13.3],[135.8,-15.5],[138.4,-17.1],[140.5,-17.8],[141.3,-16.6],[141.7,-12.7],[142.6,-10.8],[143.5,-12.3],[145.6,-16.2],[146.4,-18.8],[149.3,-21],[150.6,-23.6],[152.4,-25.4],[153.4,-28],[153.2,-30.3],[151.5,-33.8],[150,-36.3],[147.6,-38.1],[145.4,-38.6],[143.3,-38.9],[140.5,-38.1],[138.1,-35.2],[137.9,-34.7],[136.5,-35.1],[135.1,-33.6],[133.8,-32.7],[130.1,-31.5],[126.5,-32.1],[123.5,-33.8],[118.7,-35.2],[115.4,-34.3],[114.9,-31.8],[113.1,-28.5]];
const tasmania=[[144.6,-40.7],[146.7,-41.2],[148.3,-40.9],[148.2,-42.5],[146.7,-43.6],[145.6,-42.9],[144.7,-41.5]];
const nzNorth=[[172.7,-34.4],[173.8,-35],[174.5,-36.3],[175.2,-36.5],[176.2,-37.5],[178.3,-37.8],[177.9,-39.1],[176.4,-40.1],[175.4,-41.6],[174.7,-41.3],[174.8,-40.2],[173.8,-39.1],[174.6,-38.5],[174.5,-37.3],[173.3,-35.9]];
const nzSouth=[[173.8,-41],[174.2,-41.5],[173.1,-42.8],[172.7,-43.4],[173.1,-44],[171.7,-44.7],[170.5,-45.5],[170,-46.5],[168.4,-46.8],[166.4,-46],[166.6,-45],[168,-43.8],[169.8,-42.7],[171.2,-41.5],[172.6,-40.55]];
const atlasDescriptions=[
 ['镇江12日 · 南京往返','墨尔本先行，随后进入南岛湖区与北岛，最后前往悉尼和蓝山；10晚酒店，不设整天自由日。'],
 ['上海12日 · 热门项目覆盖最齐','先墨尔本与悉尼，再从皇后镇进入南岛湖区，最后串联北岛。皇后镇第7天为整天自由活动。'],
 ['上海15日 · 澳东海岸延伸','新增凯恩斯绿岛、库兰达雨林与黄金海岸，随后进入新西兰南岛，米尔福德峡湾游船已含。']
];
let activeMap=1;
function drawMap(){
  const rect=mapCanvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
  const dpi=Math.min(devicePixelRatio||1,2),w=rect.width,h=rect.height;
  mapCanvas.width=Math.round(w*dpi);mapCanvas.height=Math.round(h*dpi);
  const ctx=mapCanvas.getContext('2d');ctx.scale(dpi,dpi);
  const small=w<540, margin=small?15:27;
  // Render a latitude/longitude schematic with latitude vertically exaggerated a little.
  const scale=Math.min((w-2*margin)/69,(h-2*margin)/43);
  const xs=(w-69*scale)/2,ys=(h-43*scale)/2;
  const xy=([lon,lat])=>[xs+(lon-111)*scale,ys+(-9-lat)*scale];
  ctx.fillStyle='#202f29';ctx.fillRect(0,0,w,h);
  function line(arr){ctx.beginPath();arr.forEach((p,i)=>{const [x,y]=xy(p);i?ctx.lineTo(x,y):ctx.moveTo(x,y)})}
  ctx.strokeStyle='#35483d';ctx.lineWidth=.6;ctx.setLineDash([2,6]);
  for(let lon=120;lon<=170;lon+=10){line([[lon,-10],[lon,-49]]);ctx.stroke()}
  for(let lat=-10;lat>=-50;lat-=10){line([[111,lat],[179,lat]]);ctx.stroke()}
  ctx.setLineDash([]);
  for(const polygon of [australia,tasmania,nzNorth,nzSouth]){line(polygon);ctx.closePath();ctx.fillStyle='#4e6553';ctx.fill();ctx.lineWidth=1;ctx.strokeStyle='#81917b';ctx.stroke()}
  const label=(txt,p,size,fill,italic=false)=>{const [x,y]=xy(p);ctx.font=(italic?'italic ':'')+size+'px Georgia,serif';ctx.fillStyle=fill;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x,y)};
  label('AUSTRALIA',[133.5,-25.4],small?11:15,'#c7d0bc');
  label('TASMAN SEA',[160,-37],small?9:12,'#7e9785',true);
  label('NEW ZEALAND',[173,-47.9],small?9:12,'#c7d0bc');
  const trip=geoRoutes[activeMap], pts=trip.map(k=>places[k]);ctx.strokeStyle='#ebbd73';ctx.lineWidth=small?1.25:1.7;ctx.lineJoin='round';ctx.globalAlpha=.92;
  // Curved segments across the Tasman Sea, solid segments on nearby routes.
  pts.forEach((p,i)=>{if(i===0)return;const prev=pts[i-1],a=xy(prev),b=xy(p);ctx.beginPath();ctx.moveTo(...a);if(Math.abs(p[0]-prev[0])>12){ctx.setLineDash([4,5]);ctx.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2-16,b[0],b[1])}else{ctx.setLineDash([]);ctx.lineTo(...b)}ctx.stroke()});
  ctx.setLineDash([]);ctx.globalAlpha=1;
  for(const key of new Set(trip)){const [x,y]=xy(places[key]);ctx.beginPath();ctx.arc(x,y,small?2.1:2.9,0,Math.PI*2);ctx.fillStyle='#f1d195';ctx.fill();ctx.strokeStyle='#263529';ctx.lineWidth=.65;ctx.stroke()}
  const labels={mel:[-7,14,'right'],syd:[7,1,'left'],cairns:[-6,-9,'right'],gold:[-6,4,'right'],chr:[-8,-8,'right'],queen:[-7,16,'right'],auck:[-8,-9,'right'],milford:[-7,-11,'right'],tekapo:[-8,3,'right']};
  ctx.font=(small?'11':'13')+'px "PingFang SC","Noto Sans CJK SC", sans-serif';ctx.textBaseline='middle';
  for(const key of new Set(trip)){if(!labels[key]||(small&&key==='tekapo')||(activeMap===2&&key==='tekapo'))continue;const [dx,dy,align]=labels[key],p=places[key],[x,y]=xy(p);ctx.textAlign=align;ctx.strokeStyle='#202f29';ctx.lineWidth=3;ctx.strokeText(p[2],x+dx,y+dy);ctx.fillStyle='#f2f0de';ctx.fillText(p[2],x+dx,y+dy)}
}
function selectMap(i){
  activeMap=i;document.querySelectorAll('[data-map]').forEach(b=>{b.setAttribute('aria-selected',String(Number(b.dataset.map)===i));b.tabIndex=Number(b.dataset.map)===i?0:-1});
  document.getElementById('atlas-heading').textContent=atlasDescriptions[i][0];
  document.getElementById('atlas-description').textContent=atlasDescriptions[i][1];
  document.getElementById('atlas-route').textContent=routes[i].join(' · ');
  mapCanvas.setAttribute('aria-label',atlasDescriptions[i][0]+'。路线示意：'+routes[i].join('、'));
  drawMap();
}
document.querySelector('.atlas-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-map]');if(b)selectMap(Number(b.dataset.map))});
document.querySelector('.atlas-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const i=e.key==='Home'?0:e.key==='End'?2:(activeMap+(e.key==='ArrowRight'?1:2))%3;selectMap(i);document.querySelector('[data-map="'+i+'"]').focus()});
if('ResizeObserver' in window)new ResizeObserver(drawMap).observe(mapCanvas);else window.addEventListener('resize',drawMap);
selectMap(1);
// Responsive native swipe gallery. No scroll hijacking.
const gallery=document.getElementById('scene-gallery'),galleryPrev=document.getElementById('gallery-prev'),galleryNext=document.getElementById('gallery-next');
function galleryState(){
  const items=[...gallery.children],x=gallery.scrollLeft,first=items[0]?.offsetLeft||0;
  let ix=items.reduce((best,el,j)=>Math.abs(el.offsetLeft-first-x)<Math.abs(items[best].offsetLeft-first-x)?j:best,0);
  const max=Math.max(0,gallery.scrollWidth-gallery.clientWidth);
  if(x>=max-6)ix=items.length-1;
  document.getElementById('gallery-count').textContent=(ix+1)+' / '+items.length;
  galleryPrev.disabled=x<5;galleryNext.disabled=x>=max-6;
}
function moveGallery(dir){const x=gallery.scrollLeft,first=gallery.children[0].offsetLeft,positions=[...gallery.children].map(el=>el.offsetLeft-first),max=gallery.scrollWidth-gallery.clientWidth, target=dir>0?(positions.find(p=>p>x+8)??max):([...positions].reverse().find(p=>p<x-8)??0);gallery.scrollTo({left:Math.min(target,max),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
galleryPrev.addEventListener('click',()=>moveGallery(-1));galleryNext.addEventListener('click',()=>moveGallery(1));gallery.addEventListener('scroll',galleryState,{passive:true});window.addEventListener('resize',galleryState);galleryState();
// Gentle editorial reveal only when the content is near the viewport; accessible by default.
if(matchMedia('(min-width:900px) and (prefers-reduced-motion:no-preference)').matches&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('revealed');observer.unobserve(item.target)}}),{rootMargin:'0px 0px 40px 0px',threshold:.06});
 document.querySelectorAll('#overview .tour-card,.atlas-caption,.atlas-visual,#scenes .section-head,.gallery-tools,.scene-gallery').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal-ready');observer.observe(el)}});
}
