const $=id=>document.getElementById(id),get=k=>JSON.parse(localStorage.getItem('sc2'+k)||'null'),put=(k,v)=>localStorage.setItem('sc2'+k,JSON.stringify(v)),link=(u,t)=>'<a href="'+u+'">'+t+' ↗</a>',maps=t=>link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(t+', Scotland'),t),pic=(k,t)=>'<img loading="lazy" src="s'+k+'.jpg" alt="'+t+'">',note=(k,t)=>' <button class="note" data-key="'+k+'" data-title="'+t+'">+ Note</button>',details=(t,s)=>'<details><summary>'+t+'</summary>'+s+'</details>'
const bases={
E:['Edinburgh','Cobbled closes lead down from the Royal Mile. Stay west of the crowds for quieter evenings and tram access. Walk into Old Town or allow 30 minutes from the West End.','https://www.thebonham.com/','The Bonham · £300–450','West End townhouses and a quiet garden square.','https://www.motel-one.com/en/hotels/edinburgh/hotel-edinburgh-royal/','Motel One Royal · £180–310','Compact rooms by Waverley, handy for early trains.','The Outsider Edinburgh'],
P:['Pitlochry','A small railway town beneath Ben Vrackie. Atholl Road links the station, cafés and distillery. The Hermitage needs a separate journey.','https://www.knockendarroch.co.uk/','Knockendarroch · £225–340','Hill views and a dinner worth staying in for. Check minimum stays and meal inclusions.','https://www.fishershotelpitlochry.com/',"Fisher’s Hotel · £120–200",'Central, steps from the station. Ask for a quiet room and confirm parking.','The Old Mill Inn Pitlochry'],
G:['Glen Coe','Steep volcanic ridges close around the A82. Stay two nights for a full weather window. The trailheads are scattered, so keep the car.','https://www.glencoe-house.com/','Glencoe House · £480+','Private suites for a splurge, outside the baseline budget.','https://www.clachaig.com/','Clachaig Inn · £150–250','Trailside rooms with pub meals. Ask for a room away from live music and confirm dinner service.','Clachaig Inn Glencoe']}
const days={
arr:['E','Edinburgh7','A first look at the castle','Princes Street Gardens',55.951,-3.202,'Fly BER to EDI. Tram to the West End, drop bags and look up at the castle from Princes Street Gardens. No prepaid plans today.','Try Cullen skink, a smoked haddock soup. If the flight runs late, eat near the hotel and skip the walk.'],
fri:['E','Edinburgh_F0','A first night at Fringe','Royal Mile Edinburgh',55.95,-3.19,'Follow the Royal Mile street performers to the festival courtyards. Save the afternoon for coffee at The Milkman and an early supper before the first solo around 20:00.','If it pours, duck into the National Museum of Scotland. Check the room on the ticket before joining a queue.'],
sat:['E','Dean0','Water of Leith to the late set','Dean Village',55.952,-3.216,'Walk from Dean Village towards Stockbridge. Brunch at The Pantry, then a free afternoon. Head to George Square for food stalls and the second named comic around 20:00.','Wet morning? Try the Scottish National Gallery. Skip an afternoon showcase if it crowds the evening.'],
city:['E','Edinburgh_F3','A dram beneath the Crags','Holyrood Distillery',55.944,-3.178,'Sleep in. Walk to St Leonard’s for a one-hour Holyrood tour around 13:00. Compare the new make and mature spirits if offered. Return via the Canongate and the High Street.','Reserve a tasting-inclusive slot. If sold out, try a guided flight at the Scotch Whisky Experience. No driving.'],
drive:['P','Dunkeld4','The waterfall behind the door','Ossian’s Hall The Hermitage Dunkeld',56.557,-3.62,'Collect the car at EDI around 09:00. Walk the short forest path to Ossian’s Hall above Black Linn Falls. Allow an hour, then lunch at Aran Bakery if open or a café on Bridge Street in Dunkeld.','Reach Pitlochry by 14:00. Park at the hotel before walking to Blair Athol for a 15:30 target. If delayed, drop the forest stop.'],
rail:['P','Blair0','A train to malt country','Blair Athol Distillery',56.698,-3.721,'Leave Waverley on a morning train to Pitlochry. Drop bags, take a leisurely lunch on Atholl Road and walk to Blair Athol for a late-afternoon tour.','Choose a train arriving at least two hours before the tour. Engineering works? Check a direct coach or stay in Edinburgh for Holyrood.'],
west:['G','Glencoe0','Across Rannoch Moor','Glencoe village',56.683,-5.102,'Pick up the car at EDI at 09:00. Break at Callander for lunch, then follow the A84 and A82 over Rannoch Moor. Reach the village by late afternoon.','In poor visibility go straight to the inn. Leave the mountain stops for tomorrow and reserve dinner.'],
glen:['G','Glen_C2','A morning under the Three Sisters','Three Sisters Viewpoint Glencoe',56.668,-4.987,'Start at the Three Sisters viewpoint before the car parks fill. If the ground is dry, walk the marked trails around Glencoe Lochan. Keep the afternoon for the visitor centre and a long pub supper.','In low cloud choose the visitor centre and a fireside dram. Leave the car at the inn before drinking.'],
home:['','Forth0','South across the Forth','Edinburgh Airport',55.95,-3.372,'Leave after breakfast. Look out for the red rail bridge on the way south. Return to EDI in time for a late afternoon flight to Berlin.','Skip the morning stroll if traffic or rail disruption threatens the airport buffer.'],
end:['','Edinburgh7','One last castle view','Edinburgh Castle',55.949,-3.2,'Walk the Grassmarket and look up at the castle before taking the tram to EDI. Leave the hotel at least 3½ hours before departure.','If short on time, head straight for the airport.'],
back:['','Glen_C0','Back through the glen','Rannoch Moor',56.65,-4.78,'Leave by 08:00 and retrace the valley in morning light. No fixed sightseeing stops. Aim to return the car by 13:30.','Allow extra time for A82 closures. With an early flight, cut the mountain loop or return the previous day.']}
const routes=[
['Drive & dram','Pitlochry5','Edinburgh → Dunkeld → Pitlochry','Our pick · 1 move','A waterfall and a distillery in one day. The trade-off is a timed Sunday drive on the left.','arr fri sat drive home','Allow 45–75 min for tram and collection, 1½–2 h to The Hermitage, then 25–35 min to Pitlochry. Hotel to hotel 5–6 h with stops. Return via A9/M90 in 1¾–2½ h plus 45 min for fuel and handover. Target EDI departure after 17:00.'],
['City lights','Edinburgh_F3','Edinburgh → Holyrood → Old Town','Easiest · no move','Two shows and a working distillery on foot. No mountains, and Friday needs an early flight.','fri sat city end','Land by 14:00 Friday or move the first show. Tram to Princes Street then walk or take a taxi to the hotel. Holyrood is about 20–30 minutes on foot from the High Street.'],
['Highland rail','Blair0','Edinburgh → Pitlochry by train','Car-free · 1 move','Both can taste without a car. Skip the waterfall and protect the Sunday train connection.','arr fri sat rail home','Allow 20–40 min to Waverley, about 2 h by train and 10–25 min to the hotel. Total 2¾–3½ h. Return via Haymarket and tram, allowing 4 h to EDI plus 2½ h before takeoff. Check Sunday works and leave by 10:00 Monday.'],
['Glen Coe','Glen_C2','Edinburgh → Callander → Glen Coe','Big views · 1 move','A whole day in the mountains. Two long drives and a city tasting instead of Blair Athol.','arr fri sat west glen back','Allow 5–6 h from hotel to inn with lunch and rental collection. Return 3½–4½ h plus handover. Only choose with a flight after 17:00. Glasgow airport saves road time, but check direct Berlin service and the one-way rental fee first.']]
let r=get('route')||0,week=get('week')||13,map
const date=(i,j=r)=>new Date(Date.UTC(2027,7,week-(j===1?0:1)+i)),fmt=d=>d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}),iso=d=>d.toISOString().slice(0,10),seq=j=>routes[j][5].split(' '),leave=j=>seq(j).map((_,i)=>date(i,j)).filter(d=>d.getUTCDay()%6!==0),cash=n=>'£'+Math.round(n).toLocaleString('en-GB'),nights=(j,b)=>seq(j).filter(k=>days[k][0]===b).length
function rows(j){return [['Round trip + cabin bag × 2',2,110,240],['Edinburgh room',nights(j,'E'),190,350],['Pitlochry room',nights(j,'P'),125,245],['Glen Coe room',nights(j,'G'),155,285],['Food per person/day',2*seq(j).length,38,70],['Stand-up per seat × 4',4,18,45],['Tour per person',2,26,45],['Berlin + Scottish local travel per person',2,28,50],j===2?['Return train per person',2,35,85]:['Car incl. cover, fuel & parking',j===1?0:1,j===3?225:145,j===3?380:265]].filter(x=>x[1])}
const range=j=>[2,3].map(i=>cash(rows(j).reduce((n,a)=>n+a[1]*a[i],0)*1.1)).join('–')
$('variant').innerHTML=routes.map(([t],i)=>'<option value="'+i+'">'+t+'</option>').join('')
$('week').value=week
function choose(j){r=+j;put('route',r);render();$('plan').scrollIntoView()}
$('variant').onchange=e=>choose(e.target.value);$('pick').onclick=()=>choose(0);$('week').onchange=e=>{week=+e.target.value;put('week',week);render()}
function render(){
map?.remove();map=null
$('variant').value=r
$('cards').innerHTML=routes.map(([t,img,path,tag,desc],i)=>'<div class="card '+(i===r?'chosen':'')+'">'+pic(img,t)+'<div><small>'+tag+'</small><h3>'+t+'</h3>'+path+'<p>'+desc+'</p><b>'+(seq(i).length-1)+' nights · '+leave(i).length+' days off</b>'+range(i)+' for two<button data-route="'+i+'" class="'+(i===r?'active':'')+'">View itinerary ↓</button></div></div>').join('')
const keys=seq(r),first=date(0),last=date(keys.length-1),tour=r===1||r===3
let html='<section id=plan><small>03　 /　 '+fmt(first)+' – '+fmt(last)+' 2027</small><h2>'+routes[r][0]+note('route','Route')+'</h2>'+keys.length+' days · '+(keys.length-1)+' nights · '+leave(r).length+' full leave days each<br>Request '+leave(r).map(fmt).join(', ')+'. Berlin Mon–Fri calendar, no August public holidays. Travel days included. No overnight travel or full recovery day before work.<p>'+keys.map((k,i)=>'<a href="#day'+i+'">Day '+(i+1)+'</a>').join('　')+'</p>'
keys.forEach((key,i)=>{
let [b,img,title,loc,,,plan,rain]=days[key]
if(b&&(!i||b!==days[keys[i-1]][0])){
const [name,intro,a,h,x,c,l,y,food]=bases[b]
html+='<div class=base><small>'+nights(r,b)+' NIGHTS　 /　 BASE '+(i?2:1)+'</small><h3>'+name+'</h3>'+intro+details('Rooms & tables',link(a,h)+' · '+x+note('stay'+b+'1',name+' hotel 1')+'<p>'+link(c,l)+' · '+y+note('stay'+b+'2',name+' hotel 2')+'</p>Room estimates per night. Check dates and cancellation terms directly. Dinner idea · '+maps(food)+note('food'+b,food))+'</div>'}
if(r===1&&!i)plan='Take an early Berlin flight, tram into town and leave bags at reception. '+plan
if(r===3&&key==='sat')plan='Book Holyrood at 14:00 after the walk. '+plan
if(key==='home'&&r===2)plan='Walk to the station after breakfast. Take the southbound train across the Forth Bridge to Haymarket and change to the airport tram.'
html+='<article class=day id=day'+i+'>'+pic(img,key==='home'?'Forth rail bridge':title)+'<div><small>DAY '+(i+1)+'　 /　 '+fmt(date(i))+' · '+(b?bases[b][0]:'Berlin')+'</small><h3>'+title+'</h3>'+plan+note(key,'Day '+(i+1))+details('Timing & fallback',rain)+'<p>'+maps(loc)+note('pin'+key,loc)+'</p></div></article>'})
html+='</section><section id=travel><small>04　 /　 TIMING</small><h2>Getting there</h2>'+note('transport','Transport')+'<div class=cols><article><h3>Berlin to Edinburgh</h3>Allow 6–8 hours door to door. Berlin centre to BER 35–60 min, airport buffer 2 h, nonstop about 2 h 20, arrivals 30–60 min, then 40–65 min by tram and foot. Scotland is one hour behind Berlin. Aim to land back at BER before 22:00. Check easyJet and Ryanair on the '+link('https://www.flightsfrom.com/BER-EDI','route timetable')+'.<p>'+link('https://www.kayak.co.uk/flights/BER-EDI/'+iso(first)+'/'+iso(last)+'/2adults?sort=bestflight_a','Search both dates · 2 adults')+'</p>Direct flights operate on this route. Exact weekdays, prices and seats remain open. If timings fail, switch weekends before committing.</article><article><h3>On the ground</h3>'+routes[r][6]+'<p>'+link('https://edinburghtrams.com/tickets/ticket-options','Airport tram · £7.90 single')+' · '+link('https://www.scotrail.co.uk/train-times/edinburgh-waverley-to-pitlochry','ScotRail · from £15.20 one way')+'</p>Reference fares only. No ferries. Fringe first avoids a long drive on show day. If returning early, reverse the route only with a free day before Friday.</article></div>'
html+='<h3>Before booking</h3><ol><li>Hold cancellable rooms now. Verify Friday and Saturday shows, then flights and luggage together.</li><li>'+(tour?link('https://holyrooddistillery.co.uk/book-a-tour/','Holyrood · 1 hour from £25 + fee')+' · confirm the tasting and exact slot.':link('https://www.malts.com/en-gb/distilleries/blair-athol','Blair Athol · Sunday afternoon')+' · dates usually released about six months ahead. Check from February 2027. Walk from town, allow 20–30 min. If unavailable, move the tasting to Holyrood on Saturday.')+note('tour','Whisky tour')+'</li><li>Confirm transport, parking and luggage storage. Never drive after tasting, including the next morning if in doubt. Check '+link('https://www.gov.uk/eta','UK entry rules')+'.</li></ol>'+details('Weather, walks & admission','August can bring showers, wind and midges. Check the '+link('https://www.visitscotland.com/travel-planning/weather','weather guide')+' and trail notices at '+link('https://www.nts.org.uk/visit/places/the-hermitage','The Hermitage')+' or '+link('https://www.nts.org.uk/visit/places/glencoe','Glen Coe')+'. The full '+link('https://www.walkhighlands.co.uk/perthshire/hermitage.shtml','Braan circuit')+' takes around two hours. Use the short out-and-back on tasting day. Castle views are free. Optional '+link('https://www.edinburghcastle.scot/plan-your-visit/tickets/','castle entry from £23.50 online')+' is extra. Check opening hours, last entry and seasonal closures for your dates.')+'</section>'
$('body').innerHTML=html+'<section id=map><small>05　 /　 FIELD GUIDE</small><h2>On the map</h2>Approximate stops by day. Select a pin or open the place below for directions.<div id=atlas></div><div id=places></div></section><section id=cost></section><section id=pack></section>'
budget();packing();draw(keys);showNotes()}
function budget(){
let data=rows(r),saved=get('budget'+r)||{}
$('cost').innerHTML='<small>06　 /　 PLANNING RANGE</small><h2>'+range(r)+note('budget','Budget')+'</h2>For two, including 10% contingency. Estimates in GBP, no currency conversion. Edit each unit below. Room estimates include tax and an allowance for the '+link('https://www.edinburgh.gov.uk/visitorlevy','Edinburgh levy')+'. Food assumes room only. Entry authorisation, checked bags, optional visits and premium rooms are extra.'+data.map(([t,n,l,h],i)=>'<label class=line>'+t+' · '+n+' × £'+l+'–'+h+'<input type=number min=0 value="'+(saved[i]??Math.round((l+h)/2))+'"></label>').join('')+'<h3 id=total></h3><button id=reset>Reset units</button>'
function calc(){let n=0;document.querySelectorAll('#cost input').forEach((e,i)=>{saved[i]=Math.max(0,+e.value);n+=data[i][1]*saved[i]});put('budget'+r,saved);$('total').textContent=cash(n*1.1)+' total · '+cash(n*.55)+' each incl. '+cash(n*.1)+' group reserve'}
$('cost').oninput=calc;$('reset').onclick=()=>{put('budget'+r,{});budget()};calc()}
function packing(){
let items=['Passport and ETA if required','Show tickets, tour confirmation and offline maps','Cabin bag measured against airline limits','Waterproof shell and light fleece','Comfortable shoes for cobbles','UK plug adapter and power bank',seq(r).length+' days of layers and socks · no laundry',...(r===1?['Small venue bag']:['Insect repellent and grippy walking shoes']),...(r===2?['Rail tickets and daypack']:r===1?[]:['Driving licence and rental payment card']),...(r===3?['Waterproof trousers and trail snacks']:[])],saved=get('pack'+r)||{}
$('pack').innerHTML='<small>07　 /　 ON THIS DEVICE</small><h2>Ready to go?'+note('pack','Packing')+'</h2><progress id=meter max='+items.length+'></progress><b id=count></b>'+items.map((t,i)=>'<label class=line>'+t+'<input type=checkbox '+(saved[i]?'checked':'')+'></label>').join('')
function tick(){let n=0;document.querySelectorAll('#pack input').forEach((e,i)=>{saved[i]=e.checked;n+=+e.checked});put('pack'+r,saved);$('meter').value=n;$('count').textContent=n+' / '+items.length+' packed'}
$('pack').onchange=tick;tick()}
function draw(keys){
const points=keys.map((k,i)=>[i+1,...days[k].slice(3,6)])
if(r===0)points.push([4,'Blair Athol Distillery',56.698,-3.721])
if(r===3)points.push([3,'Holyrood Distillery',55.944,-3.178])
points.push([r===1?1:2,'Pleasance Courtyard',55.948,-3.181])
points.sort((a,b)=>a[0]-b[0]);$('places').innerHTML=points.map(([i,t])=>'<div class=line><a href="#day'+(i-1)+'">Day '+i+'</a>'+maps(t)+'</div>').join('')
if(!window.L){$('atlas').hidden=true;return}
map=L.map('atlas',{scrollWheelZoom:false});let m=map
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>'}).on('tileerror',()=>{if(m===map)$('atlas').hidden=true}).addTo(m)
m.fitBounds(points.map(a=>a.slice(2)),{padding:[30,30]});points.forEach(([i,t,x,y])=>L.marker([x,y],{title:t,icon:L.divIcon({className:'pin',html:String(i),iconSize:[30,30]})}).addTo(m).bindPopup(maps(t)))}
const invite=new URLSearchParams(location.hash.slice(1)).get('journal')
let room=get('room')
if(invite && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(invite)){
 history.replaceState(null,'',location.pathname+'#review')
 if(!room||room===invite||confirm('Switch journals? Copy your existing invite first to keep access. Local drafts stay in the original journal.'))room=invite
}
room ||= crypto.randomUUID()
put('room',room)
const draftKey='local-'+room
$('invite').onclick=async()=>{
 const url=location.origin+location.pathname+'#journal='+room
 try{await navigator.clipboard.writeText(url);$('invite').textContent='Private link copied'}catch{prompt('Copy your private link',url)}
}
const token=get('token')||crypto.randomUUID();put('token',token)
let local=get(draftKey)||{},shared=[],draft
function persist(){put(draftKey,local);showNotes()}
function edit(n){draft={...n};$('subject').textContent=n.title;$('modal').querySelector('textarea').value=n.text||'';$('modal').returnValue='cancel';$('modal').showModal()}
document.onclick=e=>{let d=e.target.dataset;if(d.route!==undefined)choose(d.route);if(d.key)edit({id:crypto.randomUUID(),route:r,section:d.key,title:d.title,rev:2})}
$('modal').onclose=()=>{let v=$('modal').returnValue,t=$('modal').querySelector('textarea').value.trim();if(!t||v==='cancel')return;local[draft.id]={...draft,text:t,state:v==='send'?'Pending':'Local'};persist();if(v==='send')sync(local[draft.id])}
async function api(method='GET',data){
 const res=await fetch('https://sdtlryaxuabudxathmxf.supabase.co/rest/v1/rpc/scotland_journal',{method:'POST',headers:{apikey:'sb_publishable_1DKh00nvlcusvXhU-QPQmg_Z852R03Y','Content-Type':'application/json'},body:JSON.stringify({room,device:token,action:method,payload:data||null}),signal:AbortSignal.timeout(15000)})
 if(!res.ok)throw Error()
 const result=await res.json()
 if(method==='GET'?!Array.isArray(result):result!==true)throw Error()
 return result
}
async function refresh(){try{shared=await api();$('status').textContent='Shared notes loaded · '+new Date().toLocaleTimeString();showNotes()}catch{$('status').textContent='Shared notes unavailable. Local drafts are on this device.'}}
async function sync(n){try{await api(n.remove?'DELETE':'POST',n);if(local[n.id]===n)delete local[n.id];persist();await refresh()}catch{n.state='Failed · retry';persist()}}
function showNotes(){
$('notes').replaceChildren()
const all=[...Object.values(local),...shared.filter(n=>!local[n.id])]
for(const n of all.filter(n=>n.route===r)){
const a=document.createElement('article'),p=document.createElement('p');a.textContent=n.title+' · '+(n.state||'Shared')+' · '+(n.author||'This device');p.textContent=n.text;a.append(p)
function btn(t,f){let b=document.createElement('button');b.textContent=t;b.onclick=f;a.append(b)}
if(n.state||n.mine){btn('Edit',()=>edit(n));if(n.state)btn(n.remove?'Retry deletion':'Share / retry',()=>sync(n));btn(n.state?'Discard draft':'Delete',()=>{if(n.state){delete local[n.id];persist()}else{local[n.id]={...n,remove:true,state:'Pending'};persist();sync(local[n.id])}})}
$('notes').append(a)}
if(!$('notes').childElementCount)$('notes').textContent='No notes for this trip yet.'}
$('refresh').onclick=refresh;$('download').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({local,shared},null,2)],{type:'application/json'}));a.download='scotland-notes.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
window.ononline=()=>Object.values(local).filter(n=>n.state!=='Local').forEach(sync)
render();refresh();window.ononline()
fetch('credits.json').then(x=>x.json()).then(rows=>$('credits').innerHTML=rows.map(([url,a,l])=>'<p>'+link(url,a)+' · '+(l?link('https://creativecommons.org/licenses/'+l+'/','CC '+l):'Public domain')+'</p>').join(''))
