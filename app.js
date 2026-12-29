const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const number=n=>Math.round(n).toLocaleString('zh-CN');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const routes=[
['南京','墨尔本','大洋路','基督城','蒂卡波','库克山','瓦纳卡','箭镇','皇后镇','格林诺奇','奥克兰','怀托摩','罗托鲁瓦','奥克兰','悉尼','蓝山','南京'],
['上海','墨尔本','大洋路','悉尼','蓝山','皇后镇','瓦纳卡 / 箭镇 / Skyline','皇后镇自由日','普卡基湖','库克山','特威泽尔','蒂卡波','基督城','奥克兰','怀托摩','罗托鲁瓦','霍比特村','奥克兰','上海'],
['上海','墨尔本','大洋路','悉尼','蓝山','凯恩斯','大堡礁绿岛','库兰达','黄金海岸','基督城','蒂卡波','库克山','瓦纳卡','皇后镇','米尔福德峡湾','奥克兰','怀托摩','霍比特村','罗托鲁瓦','奥克兰','上海']
];
const tourMedia=[
 {file:'great-ocean-road',caption:'澳大利亚 · 大洋路',alt:'大洋路十二门徒岩的海岸与石柱示意'},
 {file:'queenstown',caption:'新西兰 · 皇后镇',alt:'皇后镇秋季湖泊与群山示意'},
 {file:'great-barrier-reef',caption:'澳大利亚 · 大堡礁绿岛',alt:'大堡礁绿岛和珊瑚礁海面示意'}
];
const projectMedia=[
 ['大洋路','great-ocean-road','大洋路十二门徒岩'],
 ['普芬比利','puffing-billy','普芬比利蒸汽小火车'],
 ['悉尼歌剧院','sydney','悉尼歌剧院及港湾'],
 ['大堡礁','great-barrier-reef','大堡礁绿岛'],
 ['蒂卡波','tekapo','蒂卡波湖与好牧羊人教堂'],
 ['米尔福德','milford','米尔福德峡湾'],
 ['库克山','cook-mountain','库克山与胡克谷'],
 ['霍比特村','hobbiton','霍比特村'],
 ['蓝山','blue-mountains','蓝山与三姐妹峰'],
 ['怀托摩','waitomo','怀托摩萤火虫洞'],
 ['皇后镇','queenstown','皇后镇瓦卡蒂普湖']
];
const matchPhoto=name=>projectMedia.find(([k])=>name.includes(k));
$('#tour-cards').innerHTML=tours.map((t,i)=>`<article class="tour-card ${i===1?'recommended':''} ${t.color}">
<div class="tour-image"><img src="photos/${tourMedia[i].file}.webp" alt="${tourMedia[i].alt}" loading="lazy" width="1200" height="675"><span class="image-place">${tourMedia[i].caption}</span><span class="card-label">${t.tag}</span></div>
<div class="tour-card-top"><h3>${t.short}团</h3><p>${t.brand}</p></div><div class="tour-card-body"><div class="price-row"><strong>¥${t.price}</strong><span>${t.priceNote}</span></div><div class="star-row"><span>⭐ 团费已含</span><b>${t.stars}/12${i===1?' · 可补至10/12':''}</b></div><div class="starbar" aria-label="${t.stars}个热门项目已含${i===1?'，可自费补1个':''}">${Array.from({length:12},(_,j)=>`<i class="${j<t.stars?'on':i===1&&j===9?'extra':''}"></i>`).join('')}</div><div class="card-details"><div><span>班期</span><b>${t.dates}</b></div><div><span>出发</span><b>${t.departure}</b></div><div><span>住宿</span><b>${t.hotel}</b></div><div><span>返程</span><b>${t.return}</b></div></div><p class="fit">${t.fit}</p><button class="card-btn" data-tour="${i}">查看完整行程</button></div></article>`).join('');
$('#legend').innerHTML=Object.entries(statusMeta).map(([k,[icon,label]])=>`<span class="status-pill status-${k}">${icon} ${label}</span>`).join('');
let activeFilters=new Set();
const isPaid=p=>p.slice(4).some(s=>s[0]==='paid'||s[0]==='free');
function renderMatrix(){
 const q=$('#search').value.trim().toLowerCase();
 const list=projects.filter(p=>(!activeFilters.has('star')||p[1])&&(!activeFilters.has('diff')||new Set(p.slice(4).map(s=>s[0])).size>1)&&(!activeFilters.has('paid')||isPaid(p))&&(!q||p.flat(Infinity).join(' ').toLowerCase().includes(q)));
 $('#result-count').textContent=`显示 ${list.length}/${projects.length} 项`;
 const cell=([k,n],i)=>`<td data-tour-label="${['镇江12日','上海12日','上海15日'][i]}" class="status-cell ${i===1?'recommended-cell':''}"><span class="status-pill status-${k}">${statusMeta[k][0]} ${statusMeta[k][1]}</span><div class="cell-detail">${esc(n)}</div></td>`;
 $('#matrix-body').innerHTML=['澳大利亚','新西兰南岛','新西兰北岛'].map(region=>{
 let items=list.filter(p=>p[0]===region);if(!items.length)return '';
 return `<tr class="region-row"><th colspan="6" scope="rowgroup">${region} · ${items.length} 项</th></tr>`+items.map(p=>{const photo=matchPhoto(p[2]);return `<tr><td class="name-cell">${photo?`<img class="project-thumb" src="photos/${photo[1]}.webp" alt="${photo[2]}（示意）" width="320" height="180" loading="lazy">`:''}<span>${p[1]?'⭐ ':''}${esc(p[2])}</span></td><td class="intro-cell">${esc(p[3])}</td><td class="star-cell">${p[1]?'⭐':'—'}</td>${p.slice(4).map(cell).join('')}</tr>`}).join('');
 }).join('')||'<tr class="empty-row"><td colspan="6">未找到符合条件的项目，请清除筛选或换一个搜索词。</td></tr>';
}
$('#filters').addEventListener('click',e=>{let button=e.target.closest('button');if(!button)return;let key=button.dataset.filter;if(key==='all'){activeFilters.clear();$('#search').value=''}else if(activeFilters.has(key))activeFilters.delete(key);else activeFilters.add(key);$$('.filter').forEach(el=>{let on=el.dataset.filter==='all'?!activeFilters.size:activeFilters.has(el.dataset.filter);el.classList.toggle('active',on);el.setAttribute('aria-pressed',on)});renderMatrix()});
$('#search').addEventListener('input',renderMatrix);
$('#scenes').addEventListener('click',e=>{const b=e.target.closest('[data-project]');if(!b)return;activeFilters.clear();$$('.filter').forEach(el=>{const on=el.dataset.filter==='all';el.classList.toggle('active',on);el.setAttribute('aria-pressed',on)});$('#search').value=b.dataset.project;renderMatrix();$('#compare').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
$('#compact').addEventListener('change',e=>$('.matrix-scroll').classList.toggle('compact',e.target.checked));
renderMatrix();

let currentTour=1;
function renderDetails(i){
 currentTour=i;const t=tours[i];
 $('#detail-tabs').innerHTML=tours.map((x,j)=>`<button type="button" role="tab" aria-selected="${j===i}" tabindex="${j===i?0:-1}" class="detail-tab ${j===i?'active':''}" data-index="${j}">${x.short}团</button>`).join('');
 const warn=i===0?'团人数、每晚酒店、自费清单、单房差、定金和退改未公布/待确认；报名之前务必书面核实。':i===2?'重要：D4、D7交通方式在页面写汽车，与地理距离不符，待确认；“含全部正餐”与逐日行程矛盾，需书面确认。':'自由日午、晚餐自理（米尔福德自费含船上午餐），行程和自费项目预约须确认；最大团人数、具体酒店名称未公布。';
 $('#detail-panel').innerHTML=`<div role="tabpanel"><div class="detail-title"><div><h3>${esc(t.name)}</h3><p>${esc(t.brand)} · ¥${t.price}${i===1?' 起':''}/人 · ${t.days}天</p></div><a class="source-link" href="${t.source}" target="_blank" rel="noopener">查看来源产品页</a></div><div class="detail-grid"><dl class="fact-list">${t.details.map(([k,v])=>`<div class="fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><div class="proscons"><h3 class="pros-title">优点</h3><ul>${t.pros.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3 class="con-title">缺点</h3><ul>${t.cons.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="warning-inline">${warn}</div></div></div><div class="itinerary-card"><div class="itinerary-title"><h3>${t.days}天逐日行程</h3><button id="expand-days" class="small-btn" type="button">展开全部</button></div><div class="route-strip" aria-label="路线顺序">${routes[i].map(x=>`<span class="route-stop">${esc(x)}</span>`).join('')}</div>${itineraries[i].map(([name,body,stay],j)=>`<details class="day" ${j===0?'open':''}><summary><span class="day-no">DAY ${String(j+1).padStart(2,'0')}</span><span class="day-summary">${esc(name)}</span><span class="day-icon" aria-hidden="true">+</span></summary><p>${esc(body)}</p>${(()=>{const photo=matchPhoto(name);return photo?`<figure class="day-photo"><img src="photos/${photo[1]}.webp" alt="${photo[2]}（AI示意）" width="1000" height="600" loading="lazy"><figcaption>${photo[2]} · AI 景观示意</figcaption></figure>`:''})()}<span class="stay">住宿 / ${esc(stay)}</span></details>`).join('')}</div></div>`;
 $('#expand-days').addEventListener('click',()=>{let days=$$('.day'),open=days.some(d=>!d.open);days.forEach(d=>d.open=open);$('#expand-days').textContent=open?'收起全部':'展开全部'});
}
$('#detail-tabs').addEventListener('click',e=>{let b=e.target.closest('[data-index]');if(b)renderDetails(Number(b.dataset.index))});
$('#detail-tabs').addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?2:(currentTour+(e.key==='ArrowRight'?1:2))%3;renderDetails(n);$$('.detail-tab')[n].focus()}});
$('#tour-cards').addEventListener('click',e=>{let b=e.target.closest('[data-tour]');if(b){renderDetails(Number(b.dataset.tour));$('#details').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}});
renderDetails(1);
const opts=[
 {id:'milford',name:'米尔福德峡湾游船',desc:'D7 · 约12小时 · 含游船午餐 · ⭐ 热门',min:350,max:350,day:7},
 {id:'glen',name:'格林诺奇魔界之旅',desc:'D7 · 约3小时',min:120,max:120,day:7},
 {id:'skydive',name:'皇后镇高空跳伞',desc:'D7 · 9,000–15,000英尺 · 全程约3.5小时',min:450,max:700,day:7},
 {id:'jet',name:'激流悬崖喷射快艇',desc:'D7 · 成人 · 约0.5小时',min:249,max:249,day:7},
 {id:'tss',name:'TSS蒸汽船 + 华特农庄BBQ',desc:'D7 · 成人含农庄BBQ午餐（儿童5–15岁NZD 120）',min:210,max:210,day:7},
 {id:'glacier',name:'库克山冰川直升机',desc:'D8 · 选择飞行时长 · 天气允许时',min:379,max:379,day:8,choices:[[379,'20分钟 · NZD 379'],[565,'30分钟 · NZD 565'],[649,'40分钟 · NZD 649'],[749,'55分钟 · NZD 749']]}
];
let chosen={milford:true}, helicopter=379;
const range=(min,max)=>min===max?number(min):number(min)+'–'+number(max);
function displayOptions(){
 $('#options').innerHTML=opts.map(o=>`<div class="option"><label class="option-label"><input type="checkbox" data-option="${o.id}" ${chosen[o.id]?'checked':''}><span><strong>${o.name}</strong><small>${o.desc}</small></span><span class="option-price">NZD ${o.choices?range(helicopter,helicopter):range(o.min,o.max)}</span></label>${o.choices?`<label class="sr-only" for="duration">选择直升机时长</label><select id="duration" ${chosen.glacier?'':'disabled'}>${o.choices.map(([v,k])=>`<option value="${v}" ${v===helicopter?'selected':''}>${k}</option>`).join('')}</select>`:''}</div>`).join('');
}
function calc(){
 let totalMin=0,totalMax=0,selected=opts.filter(o=>chosen[o.id]);
 const costs=selected.map(o=>{const low=o.choices?helicopter:o.min,high=o.choices?helicopter:o.max;totalMin+=low;totalMax+=high;return `<div class="bill-line"><span>${o.name}</span><b>NZD ${range(low,high)}</b></div>`});
 const rate=1500/350,low=Math.round(totalMin*rate),high=Math.round(totalMax*rate);
 $('#bill-items').innerHTML=costs.join('')||'<div class="bill-line"><span>暂未选择自费</span><b>—</b></div>';
 $('#nzd-total').textContent='NZD '+range(totalMin,totalMax);
 $('#cny-total').textContent='约 ¥'+range(low,high);
 $('#bill-total').textContent=(selected.length?'约 ':'')+'¥'+range(30800+low,30800+high)+(selected.length?'':' 起');
 $('#bill-stars').textContent='⭐ '+(chosen.milford?'10':'9')+'/12 热门项目';
 function diff(base){let a=30800+low-base,b=30800+high-base;if(b<0)return '约少 ¥'+range(-b,-a);if(a>=0)return '约多 ¥'+range(a,b);return '约少 ¥'+number(-a)+' 至多 ¥'+number(b)}
 $('#diff-a').textContent=diff(29800);$('#diff-c').textContent=diff(39500);
 const sameDay=selected.filter(o=>o.day===7);
 const alert=$('#schedule-alert');
 if(chosen.milford&&sameDay.length>1){alert.hidden=false;alert.textContent='时间冲突提醒：米尔福德峡湾约12小时，占用整个D7自由日，不能再默认同时参加当日其他自费项目。本结果仅为预算加总。'}
 else if(sameDay.length>1){alert.hidden=false;alert.textContent='D7勾选了多个活动；是否能在一天内组合须确认具体集合、接送与开放时间。预算加总不代表行程可行。'}
 else{alert.hidden=true;alert.textContent=''}
}
$('#options').addEventListener('change',e=>{const t=e.target;if(t.dataset.option){chosen[t.dataset.option]=t.checked;if(t.dataset.option==='glacier')$('#duration').disabled=!t.checked;}else if(t.id==='duration'){helicopter=Number(t.value);t.closest('.option').querySelector('.option-price').textContent='NZD '+number(helicopter)}calc()});
$('#preset').addEventListener('click',()=>{chosen={milford:true};helicopter=379;displayOptions();calc()});
$('#clear').addEventListener('click',()=>{chosen={};helicopter=379;displayOptions();calc()});
displayOptions();calc();
let checked={};
const key='anz-tour-checklist-v1';
try{checked=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
function renderChecks(){
 $('#check-groups').innerHTML=checks.map(([title,items],g)=>`<section class="check-group ${g===1?'priority':''}"><div class="check-group-title"><h3>${esc(title)}</h3><span data-group-count="${g}">0/${items.length}</span></div>${items.map((q,i)=>`<label class="check-item"><input type="checkbox" data-check="${g}-${i}" ${checked[g+'-'+i]?'checked':''}><span>${esc(q)}</span></label>`).join('')}</section>`).join('');updateChecks()
}
function updateChecks(){
 let total=0,count=0;
 checks.forEach(([,items],g)=>{let n=items.filter((_,i)=>checked[g+'-'+i]).length;total+=items.length;count+=n;$('[data-group-count="'+g+'"]').textContent=n+'/'+items.length});
 $('#check-progress-text').textContent=`已书面确认 ${count}/${total} 项`;
 $('#check-progress-bar').style.width=(count/total*100)+'%';
 try{localStorage.setItem(key,JSON.stringify(checked))}catch{}
}
$('#check-groups').addEventListener('change',e=>{let t=e.target;if(t.dataset.check){checked[t.dataset.check]=t.checked;updateChecks()}});
$('#reset-checks').addEventListener('click',()=>{if(Object.values(checked).some(Boolean)&&!confirm('清除当前浏览器中的全部确认勾选？'))return;checked={};renderChecks()});
$('#copy-checks').addEventListener('click',async()=>{const remaining=checks.map(([title,items],g)=>{let left=items.filter((_,i)=>!checked[g+'-'+i]);return left.length?title+'\n'+left.map((q,i)=>(i+1)+'. '+q).join('\n'):''}).filter(Boolean).join('\n\n');if(!remaining){$('#copy-status').textContent='已全部确认';return}try{await navigator.clipboard.writeText(remaining);$('#copy-status').textContent='已复制未确认问题'}catch{let a=document.createElement('textarea');a.value=remaining;document.body.append(a);a.select();let ok=document.execCommand('copy');a.remove();$('#copy-status').textContent=ok?'已复制未确认问题':'复制失败，请手动选择问题。'}});
renderChecks();
