'use strict';

const spaces = [
  {name:'البداية',short:'البداية',type:'go',symbol:'↗'},
  {name:'شارع المعز',short:'المعز',type:'property',price:60,rents:[2,10,30,90,160,250],group:'brown'},
  {name:'صندوق المجتمع',short:'المجتمع',type:'community',symbol:'✦'},
  {name:'خان الخليلي',short:'خان الخليلي',type:'property',price:60,rents:[4,20,60,180,320,450],group:'brown'},
  {name:'ضريبة الدخل',short:'ضريبة الدخل',type:'tax',amount:200,symbol:'◆'},
  {name:'محطة رمسيس',short:'رمسيس',type:'rail',symbol:'▰'},
  {name:'المعادي',short:'المعادي',type:'property',price:100,rents:[6,30,90,270,400,550],group:'light'},
  {name:'فرصة',short:'فرصة',type:'chance',symbol:'✧'},
  {name:'الزمالك',short:'الزمالك',type:'property',price:100,rents:[6,30,90,270,400,550],group:'light'},
  {name:'مدينة نصر',short:'مدينة نصر',type:'property',price:120,rents:[8,40,100,300,450,600],group:'light'},
  {name:'السجن / زيارة',short:'السجن',type:'jail',symbol:'▦'},
  {name:'وسط البلد',short:'وسط البلد',type:'property',price:140,rents:[10,50,150,450,625,750],group:'pink'},
  {name:'شركة الكهرباء',short:'الكهرباء',type:'utility',symbol:'ϟ'},
  {name:'مصر الجديدة',short:'مصر الجديدة',type:'property',price:140,rents:[10,50,150,450,625,750],group:'pink'},
  {name:'الرحاب',short:'الرحاب',type:'property',price:160,rents:[12,60,180,500,700,900],group:'pink'},
  {name:'محطة الإسكندرية',short:'الإسكندرية',type:'rail',symbol:'▰'},
  {name:'الفيوم',short:'الفيوم',type:'property',price:180,rents:[14,70,200,550,750,950],group:'orange'},
  {name:'صندوق المجتمع',short:'المجتمع',type:'community',symbol:'✦'},
  {name:'بورسعيد',short:'بورسعيد',type:'property',price:180,rents:[14,70,200,550,750,950],group:'orange'},
  {name:'الأقصر',short:'الأقصر',type:'property',price:200,rents:[16,80,220,600,800,1000],group:'orange'},
  {name:'استراحة مجانية',short:'استراحة',type:'free',symbol:'⌂'},
  {name:'الغردقة',short:'الغردقة',type:'property',price:220,rents:[18,90,250,700,875,1050],group:'red'},
  {name:'فرصة',short:'فرصة',type:'chance',symbol:'✧'},
  {name:'العلمين',short:'العلمين',type:'property',price:220,rents:[18,90,250,700,875,1050],group:'red'},
  {name:'شرم الشيخ',short:'شرم الشيخ',type:'property',price:240,rents:[20,100,300,750,925,1100],group:'red'},
  {name:'محطة الصعيد',short:'الصعيد',type:'rail',symbol:'▰'},
  {name:'دهب',short:'دهب',type:'property',price:260,rents:[22,110,330,800,975,1150],group:'yellow'},
  {name:'أسوان',short:'أسوان',type:'property',price:260,rents:[22,110,330,800,975,1150],group:'yellow'},
  {name:'شركة المياه',short:'المياه',type:'utility',symbol:'≈'},
  {name:'الجونة',short:'الجونة',type:'property',price:280,rents:[24,120,360,850,1025,1200],group:'yellow'},
  {name:'اذهب إلى السجن',short:'إلى السجن',type:'gojail',symbol:'↓'},
  {name:'القاهرة الجديدة',short:'القاهرة الجديدة',type:'property',price:300,rents:[26,130,390,900,1100,1275],group:'green'},
  {name:'الشيخ زايد',short:'الشيخ زايد',type:'property',price:300,rents:[26,130,390,900,1100,1275],group:'green'},
  {name:'صندوق المجتمع',short:'المجتمع',type:'community',symbol:'✦'},
  {name:'العاصمة الإدارية',short:'العاصمة',type:'property',price:320,rents:[28,150,450,1000,1200,1400],group:'green'},
  {name:'محطة الساحل',short:'الساحل',type:'rail',symbol:'▰'},
  {name:'فرصة',short:'فرصة',type:'chance',symbol:'✧'},
  {name:'الساحل الشمالي',short:'الساحل الشمالي',type:'property',price:350,rents:[35,175,500,1100,1300,1500],group:'blue'},
  {name:'ضريبة الرفاهية',short:'ضريبة رفاهية',type:'tax',amount:100,symbol:'◆'},
  {name:'العين السخنة',short:'العين السخنة',type:'property',price:400,rents:[50,200,600,1400,1700,2000],group:'blue'}
];

const groups = {
  brown:{color:'#987252',house:50},light:{color:'#79b8cc',house:50},pink:{color:'#b579a4',house:100},
  orange:{color:'#dc965b',house:100},red:{color:'#c86459',house:150},yellow:{color:'#d2b54f',house:150},
  green:{color:'#5f9a74',house:200},blue:{color:'#5b7da2',house:200}
};
const railroadRent = [25,50,100,200];
const money = n => new Intl.NumberFormat('ar-EG',{maximumFractionDigits:0}).format(n);
const cash = n => `${money(n)} م`;
const $ = id => document.getElementById(id);
const STORE_KEY = 'laylat-deals-save-v2';
const dicePatterns = {1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
let toastTimer = null;
let rolling = false;

function initialState(){
  return {
    players:[{name:'اللاعب الأول',cash:1500,pos:0,jailed:false,jailAttempts:0},{name:'اللاعب الثاني',cash:1500,pos:0,jailed:false,jailAttempts:0}],
    owners:{},buildings:{},turn:0,round:1,phase:'roll',dice:[1,1],doubleCount:0,bank:0,events:['بدأت المباراة! اللاعب الأول يبدأ.'],gameOver:false,winner:null
  };
}
function loadState(){
  try{
    const saved=JSON.parse(localStorage.getItem(STORE_KEY));
    if(saved&&Array.isArray(saved.players)&&saved.players.length===2&&saved.players.every(p=>Number.isFinite(p.cash)&&Number.isInteger(p.pos))){
      const fresh=initialState();
      return {...fresh,...saved,players:saved.players.map((p,i)=>({...fresh.players[i],...p})),owners:saved.owners||{},buildings:saved.buildings||{},events:Array.isArray(saved.events)?saved.events.slice(0,10):fresh.events};
    }
  }catch(_e){}
  return initialState();
}
let state=loadState();
function save(){try{localStorage.setItem(STORE_KEY,JSON.stringify(state));$('saveStatus').textContent='الحفظ التلقائي يعمل'}catch(_e){$('saveStatus').textContent='تعذّر الحفظ في هذا المتصفح'}}
function addEvent(text){state.events.unshift(text);state.events=state.events.slice(0,9)}
function showToast(text){const el=$('toast');el.textContent=text;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{el.hidden=true},2500)}
function gridPosition(i){
  if(i===0)return [11,11];
  if(i>=1&&i<=9)return [11,11-i];
  if(i===10)return [11,1];
  if(i>=11&&i<=19)return [21-i,1];
  if(i===20)return [1,1];
  if(i>=21&&i<=29)return [1,i-19];
  if(i===30)return [1,11];
  return [i-29,11];
}
function make(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el}
function setDie(el,value,center=false){
  el.replaceChildren();el.setAttribute('aria-label',`النرد: ${value}`);
  const on=dicePatterns[value]||dicePatterns[1];
  for(let n=0;n<9;n++){const dot=make('span',`${center?'pip':'die-dot'}${on.includes(n)?' on':''}`);el.appendChild(dot)}
}
function tileDescription(s,i){
  const owner=Object.hasOwn(state.owners,i)?`، يملكه ${state.players[state.owners[i]].name}`:'';
  if(s.price)return `${s.name}، السعر ${cash(s.price)}${owner}`;
  if(s.type==='tax')return `${s.name}، ${cash(s.amount)}`;
  return s.name;
}
function renderBoard(){
  const board=$('board');board.replaceChildren();
  const center=make('div','board-center');center.setAttribute('aria-hidden','true');
  const photo=document.createElement('img');photo.className='center-photo';photo.src='./table.jpg';photo.alt='';
  const shade=make('div','center-shade');
  const content=make('div','center-content');
  content.append(make('div','center-overline','THE PROPERTY TRADING GAME'));
  content.append(make('div','center-emblem','م'));
  content.append(make('h2','', 'ليلة الصفقات'));
  content.append(make('div','center-subtitle','نسخة الطاولة العربية'));
  content.append(make('div','center-rule'));
  const current=state.players[state.turn];
  content.append(make('div','center-turn',state.gameOver?'انتهت المباراة':`${current.name} · ${state.phase==='roll'?'ارمِ النرد لتلعب':state.phase==='buy'?'فرصة للشراء':'دورك على اللوحة'}`));
  const dice=make('div','center-dice');setDie(make('div','center-die'),state.dice[0],true);setDie(make('div','center-die'),state.dice[1],true);
  dice.append(make('div','center-die'));dice.append(make('div','center-die'));
  setDie(dice.children[0],state.dice[0],true);setDie(dice.children[1],state.dice[1],true);content.append(dice);
  const badges=make('div','board-center-badges');
  const b1=make('span','center-badge');b1.innerHTML=`المحفظة <b>${cash(current.cash)}</b>`;
  const b2=make('span','center-badge');b2.innerHTML=`الممتلكات <b>${money(Object.values(state.owners).filter(v=>v===state.turn).length)}</b>`;
  badges.append(b1,b2);content.append(badges);
  center.append(photo,shade,content);board.append(center);

  spaces.forEach((s,i)=>{
    const [row,col]=gridPosition(i);const tile=make('div','space');tile.style.gridRow=String(row);tile.style.gridColumn=String(col);tile.setAttribute('role','gridcell');tile.setAttribute('aria-label',tileDescription(s,i));tile.title=tileDescription(s,i);
    const corners=[0,10,20,30].includes(i);if(corners)tile.classList.add('corner');
    const kindClass={go:'go-space',property:'property-space',community:'community-space',tax:'tax-space',rail:'rail-space',jail:'jail-space',chance:'chance-space',free:'free-space',utility:'utility-space',gojail:'gojail-space'}[s.type]||'';
    if(s.type==='property'||s.type==='rail'||s.type==='utility')tile.classList.add('owned-space');else tile.classList.add('special');if(kindClass)tile.classList.add(kindClass);
    if(s.group){tile.style.setProperty('--group-color',groups[s.group].color);const band=make('span','space-colorbar');tile.append(band)}
    if(Object.hasOwn(state.owners,i)){tile.classList.add('property-owned');tile.style.setProperty('--owner-color',state.owners[i]===0?'#d6ad57':'#73b5d7')}
    if(state.players.some(p=>p.pos===i))tile.classList.add('current-landing');
    if(s.symbol)tile.append(make('span','space-symbol',s.symbol));
    tile.append(make('span','space-name',s.short));
    if(s.price)tile.append(make('span','space-price',money(s.price)));
    else if(s.type==='tax')tile.append(make('span','space-price',money(s.amount)));
    const level=state.buildings[i]||0;if(level>0){tile.append(make('span','space-level',level===5?'فندق':`م${money(level)}`))}
    const pieces=make('span','space-tokens');
    state.players.forEach((p,n)=>{if(p.pos===i){const token=make('i',`piece p${n}`,n===0?'١':'٢');token.title=p.name;pieces.append(token)}});
    if(pieces.childElementCount)tile.append(pieces);
    board.append(tile);
  });
}
function renderPlayers(){
  const list=$('players');list.replaceChildren();
  state.players.forEach((p,i)=>{
    const row=make('div',`player-row${state.turn===i&&!state.gameOver?' active':''}${p.jailed?' jailed':''}`);row.style.setProperty('--player-color',i===0?'#d6ad57':'#73b5d7');
    const avatar=make('div',`player-avatar${i===1?' p1':''}`,i===0?'١':'٢');
    const info=make('div','player-info');
    const name=document.createElement('input');name.className='player-name-input';name.type='text';name.maxLength=22;name.value=p.name;name.setAttribute('aria-label',`اسم ${i===0?'اللاعب الأول':'اللاعب الثاني'}`);name.addEventListener('change',()=>{const clean=name.value.trim();p.name=clean|| (i===0?'اللاعب الأول':'اللاعب الثاني');save();render()});
    const assets=Object.values(state.owners).filter(owner=>owner===i).length;
    const meta=make('span','player-meta',`${money(assets)} عقارات${p.jailed?' · محتجز':''}`);
    info.append(name,meta);
    const balance=make('div','player-cash');balance.append(document.createTextNode(cash(p.cash)),make('small','', 'الرصيد'));
    row.append(avatar,info,balance);list.append(row);
  });
}
function canBuildHere(){
  const i=state.players[state.turn].pos;const s=spaces[i];if(!s||s.type!=='property'||state.owners[i]!==state.turn)return false;
  const groupProperties=spaces.map((x,index)=>x.group===s.group?index:null).filter(x=>x!==null);
  if(!groupProperties.every(index=>state.owners[index]===state.turn))return false;
  const levels=groupProperties.map(index=>state.buildings[index]||0);const level=state.buildings[i]||0;
  if(level>=5||level!==Math.min(...levels))return false;
  return state.players[state.turn].cash>=groups[s.group].house;
}
function render(){
  renderBoard();renderPlayers();
  const p=state.players[state.turn];
  $('roundBadge').textContent=`الجولة ${money(state.round)}`;
  $('turnNumber').textContent=`الدور ${money(state.round)}`;
  $('turnLabel').textContent=state.gameOver?'انتهت المباراة':`دور ${p.name}`;
  $('actionTitle').textContent=state.gameOver?'انتهت المباراة':state.actionTitle|| (state.phase==='roll'?'ارمِ النرد لتبدأ':state.phase==='buy'?'العقار متاح للشراء':'أكمل دورك');
  $('actionText').textContent=state.gameOver?`الفائز: ${state.players[state.winner].name}`:state.actionText||'خطوتك الأولى قد تصنع صفقة العمر.';
  $('rollLabel').textContent=p.jailed?'حاول الخروج بالنرد':'ارمِ النرد';
  $('rollBtn').hidden=state.phase!=='roll'||state.gameOver;
  $('rollBtn').disabled=rolling;
  $('buyActions').hidden=state.phase!=='buy'||state.gameOver;
  $('jailActions').hidden=!p.jailed||state.phase!=='roll'||state.gameOver;
  $('endActions').hidden=state.phase!=='end'||state.gameOver;
  $('endTurnLabel').textContent=state.doubleCount>0?'العب مرة إضافية':'إنهاء الدور';
  $('buildBtn').hidden=!canBuildHere()||state.gameOver;
  $('turnFootnote').innerHTML=state.gameOver?'<span>✦</span> ابدأ مباراة جديدة لتلعب مرة أخرى':p.jailed?'<span>◆</span> لديك حتى ثلاث محاولات للخروج أو ادفع ٥٠ م':'<span>◆</span> يمر الدور بالتناوب بين اللاعبين';
  $('diceTotal').textContent=money(state.dice[0]+state.dice[1]);
  setDie($('die1'),state.dice[0]);setDie($('die2'),state.dice[1]);
  const activity=$('activity');activity.replaceChildren();
  state.events.slice(0,7).forEach(message=>{const item=make('div','activity-item');item.append(make('span','activity-dot'),make('span','',message));activity.append(item)});
  save();
}
function checkBankruptcy(){
  const p=state.players[state.turn];if(p.cash<0){p.cash=0;state.gameOver=true;state.winner=1-state.turn;state.phase='end';state.actionTitle='أُغلقت الصفقة الأخيرة';state.actionText=`فاز ${state.players[state.winner].name} بعد إفلاس ${p.name}.`;addEvent(state.actionText);showToast(`الفائز: ${state.players[state.winner].name}`);return true}return false;
}
function goToJail(reason='انتقلت إلى السجن.'){const p=state.players[state.turn];p.pos=10;p.jailed=true;p.jailAttempts=0;state.doubleCount=0;state.phase='end';state.actionTitle='استراحة خلف القضبان';state.actionText=`${reason} حاول الخروج في دورك القادم.`;addEvent(`${p.name}: ${state.actionText}`)}
function moveBy(steps){
  const p=state.players[state.turn];const old=p.pos;const raw=old+steps;const wrapped=Math.floor(raw/spaces.length);p.pos=((raw%spaces.length)+spaces.length)%spaces.length;
  if(wrapped>0){const bonus=200*wrapped;p.cash+=bonus;addEvent(`${p.name} عبر البداية وحصل على ${cash(bonus)}.`)}
}
function propertyGroupComplete(index,owner){const group=spaces[index].group;return spaces.map((s,i)=>s.group===group?i:null).filter(i=>i!==null).every(i=>state.owners[i]===owner)}
function rentFor(index,owner){
  const s=spaces[index];
  if(s.type==='property'){
    const level=state.buildings[index]||0;let rent=s.rents[level]||s.rents[0];
    if(level===0&&propertyGroupComplete(index,owner))rent*=2;
    return rent;
  }
  if(s.type==='rail'){
    const owned=spaces.reduce((count,x,i)=>count+(x.type==='rail'&&state.owners[i]===owner?1:0),0);
    return railroadRent[Math.max(0,owned-1)];
  }
  if(s.type==='utility'){
    const owned=spaces.reduce((count,x,i)=>count+(x.type==='utility'&&state.owners[i]===owner?1:0),0);
    return (state.dice[0]+state.dice[1])*(owned===2?10:4);
  }
  return 0;
}
function collectRent(index){
  const owner=state.owners[index];const amount=rentFor(index,owner);const player=state.players[state.turn];
  player.cash-=amount;state.players[owner].cash+=amount;
  state.actionTitle='إيجار مستحق';state.actionText=`دفعت ${cash(amount)} إلى ${state.players[owner].name} مقابل ${spaces[index].name}.`;
  addEvent(`${player.name} دفع ${cash(amount)} إيجارًا عن ${spaces[index].name}.`);
  checkBankruptcy();
}
function chargeTax(amount,name){const p=state.players[state.turn];p.cash-=amount;state.bank+=amount;state.actionTitle='مستحقات البنك';state.actionText=`دفعت ${cash(amount)} إلى البنك.`;addEvent(`${p.name} دفع ${cash(amount)} — ${name}.`);checkBankruptcy()}
const cards={
  chance:[
    {kind:'money',amount:150,text:'نجحت صفقتك في المزاد؛ مكافأة لك.'},
    {kind:'money',amount:-50,text:'فاتورة صيانة غير متوقعة.'},
    {kind:'money',amount:100,text:'استرداد نقدي من استثمار قديم.'},
    {kind:'money',amount:-100,text:'رسوم خدمات المدينة.'},
    {kind:'move',position:0,text:'توجّه إلى البداية واقبض مكافأتك.'},
    {kind:'jail',text:'إلى السجن مباشرةً؛ لا تمر بالبداية.'}
  ],
  community:[
    {kind:'money',amount:200,text:'مكافأة من صندوق المجتمع.'},
    {kind:'money',amount:-100,text:'مساهمة طارئة لصندوق المجتمع.'},
    {kind:'money',amount:50,text:'هدية من أحد الجيران.'},
    {kind:'collect',amount:50,text:'كل لاعب يمنحك ٥٠ م.'},
    {kind:'money',amount:-50,text:'رسوم إصلاحات منزلية.'},
    {kind:'money',amount:100,text:'جائزة مبادرة أهل الحي.'}
  ]
};
function drawCard(type){
  const p=state.players[state.turn];const card=cards[type][Math.floor(Math.random()*cards[type].length)];state.actionTitle=type==='chance'?'بطاقة فرصة':'بطاقة صندوق المجتمع';
  if(card.kind==='money'){
    p.cash+=card.amount;if(card.amount<0)state.bank+=Math.abs(card.amount);
    state.actionText=`${card.text} ${card.amount>0?'+':'−'}${cash(Math.abs(card.amount))}.`;
  }else if(card.kind==='collect'){
    const other=state.players[1-state.turn];other.cash-=card.amount;p.cash+=card.amount;
    state.actionText=card.text;
    if(other.cash<0){state.turn=1-state.turn;checkBankruptcy();state.turn=1-state.turn}
  }else if(card.kind==='move'){
    p.pos=card.position;p.cash+=200;state.actionText=`${card.text} +${cash(200)}.`;
  }else if(card.kind==='jail'){
    state.actionText=card.text;addEvent(`${p.name}: ${card.text}`);goToJail(card.text);return;
  }
  addEvent(`${p.name}: ${state.actionText}`);checkBankruptcy();
}
function land(){
  const p=state.players[state.turn];const index=p.pos;const s=spaces[index];state.phase='end';
  if(s.type==='property'||s.type==='rail'||s.type==='utility'){
    if(!Object.hasOwn(state.owners,index)){
      state.phase='buy';state.actionTitle=`${s.name} متاح للشراء`;state.actionText=`السعر ${cash(s.price)} · الإيجار الأساسي ${cash(s.type==='property'?s.rents[0]:s.type==='rail'?25:4*(state.dice[0]+state.dice[1]))}.`;
      addEvent(`${p.name} وصل إلى ${s.name} — فرصة للشراء.`);
    }else if(state.owners[index]===state.turn){
      state.actionTitle='وصلت إلى عقارك';state.actionText=`${s.name} ضمن ممتلكاتك. يمكنك تطويره إذا اكتملت مجموعته.`;addEvent(`${p.name} زار ${s.name}، أحد عقاراته.`);
    }else{
      collectRent(index);
    }
  }else if(s.type==='chance'||s.type==='community'){
    drawCard(s.type);
  }else if(s.type==='tax'){
    chargeTax(s.amount,s.name);
  }else if(s.type==='gojail'){
    goToJail('هبطت على خانة «اذهب إلى السجن».');
  }else if(s.type==='jail'){
    state.actionTitle='زيارة هادئة';state.actionText='أنت في منطقة الزيارة؛ لا توجد غرامة.';addEvent(`${p.name} في زيارة للسجن.`);
  }else if(s.type==='free'){
    const prize=state.bank;state.bank=0;p.cash+=prize;state.actionTitle='استراحة مجانية';state.actionText=prize?`حصلت على حصيلة البنك: ${cash(prize)}.`:'استراحة مستحقة — لا توجد غرامات في الصندوق.';addEvent(`${p.name} استراح في الخانة المجانية${prize?` وحصل على ${cash(prize)}`:''}.`);
  }else if(s.type==='go'){
    state.actionTitle='وصلت إلى البداية';state.actionText='تبدأ جولة جديدة من هنا.';addEvent(`${p.name} وصل إلى البداية.`);
  }
  if(!state.gameOver)checkBankruptcy();
}
async function roll(){
  if(rolling||state.phase!=='roll'||state.gameOver)return;
  rolling=true;$('rollBtn').disabled=true;$('die1').classList.add('rolling');$('die2').classList.add('rolling');
  await new Promise(resolve=>setTimeout(resolve,420));
  $('die1').classList.remove('rolling');$('die2').classList.remove('rolling');rolling=false;
  const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);state.dice=[a,b];const sum=a+b;const p=state.players[state.turn];
  if(p.jailed){
    if(a===b){p.jailed=false;p.jailAttempts=0;state.doubleCount=0;state.actionTitle='خرجت برمية مزدوجة!';state.actionText=`تحررت من السجن وتتحرك ${money(sum)} خانات.`;addEvent(`${p.name} خرج من السجن برمية مزدوجة.`);moveBy(sum);land()}
    else{p.jailAttempts=(p.jailAttempts||0)+1;
      if(p.jailAttempts>=3){p.cash-=50;p.jailed=false;p.jailAttempts=0;state.doubleCount=0;state.actionTitle='انتهى وقت الاحتجاز';state.actionText=`دفعت ${cash(50)} بعد المحاولة الثالثة، ثم تحركت ${money(sum)} خانات.`;addEvent(`${p.name} دفع ${cash(50)} وخرج من السجن.`);if(!checkBankruptcy()){moveBy(sum);land()}}
      else{state.phase='end';state.doubleCount=0;state.actionTitle='لم تخرج بعد';state.actionText=`لم تكن رمية مزدوجة. بقيت لك ${money(3-p.jailAttempts)} محاولات.`;addEvent(`${p.name} لم يخرج من السجن في هذه المحاولة.`)}
    }
    render();return;
  }
  if(a===b){state.doubleCount+=1;if(state.doubleCount>=3){goToJail('ثلاث رميات مزدوجة متتالية!');render();return}}
  else{state.doubleCount=0}
  state.actionTitle=`تحركت ${money(sum)} خانات`;state.actionText=`نتيجة النرد ${money(a)} + ${money(b)}. وصلت إلى ${spaces[(p.pos+sum)%spaces.length].name}.`;
  addEvent(`${p.name} رمى ${money(a)} و${money(b)} وتحرك ${money(sum)} خانات.`);
  moveBy(sum);land();render();
}
function buy(){
  if(state.phase!=='buy')return;const p=state.players[state.turn],i=p.pos,s=spaces[i];
  if(p.cash<s.price){showToast('رصيدك لا يكفي لهذه الصفقة.');return}
  p.cash-=s.price;state.owners[i]=state.turn;state.actionTitle='تمت الصفقة بنجاح';state.actionText=`أصبحت ${s.name} ملكًا لك مقابل ${cash(s.price)}.`;state.phase='end';addEvent(`${p.name} اشترى ${s.name} بـ ${cash(s.price)}.`);render();showToast(`أصبحت ${s.name} من ممتلكاتك`);
}
function skipPurchase(){if(state.phase!=='buy')return;const s=spaces[state.players[state.turn].pos];state.phase='end';state.actionTitle='تجاوزت الشراء';state.actionText=`تركت ${s.name} دون شراء.`;addEvent(`${state.players[state.turn].name} تجاوز شراء ${s.name}.`);render()}
function endTurn(){
  if(state.phase!=='end'||state.gameOver)return;
  if(state.doubleCount>0&&!state.players[state.turn].jailed){state.phase='roll';state.actionTitle='رمية إضافية';state.actionText='حصلت على رمية مزدوجة — حان دورك مرة أخرى.';addEvent(`${state.players[state.turn].name} حصل على رمية إضافية.`);render();return}
  state.turn=1-state.turn;state.doubleCount=0;if(state.turn===0)state.round+=1;state.phase='roll';state.actionTitle=state.players[state.turn].jailed?'حاول الخروج من السجن':'ارمِ النرد لتبدأ';state.actionText=state.players[state.turn].jailed?'يمكنك محاولة رمية مزدوجة أو دفع ٥٠ م للخروج.':'خطوتك الأولى قد تصنع صفقة العمر.';addEvent(`بدأ دور ${state.players[state.turn].name}.`);render();
}
function payJail(){
  const p=state.players[state.turn];if(!p.jailed||state.phase!=='roll')return;
  if(p.cash<50){showToast('رصيدك لا يكفي لدفع ٥٠ م. حاول الخروج بالنرد.');return}
  p.cash-=50;p.jailed=false;p.jailAttempts=0;state.actionTitle='دفعت وخرجت';state.actionText=`دفعت ${cash(50)}. ارمِ النرد لتحرك.`;addEvent(`${p.name} دفع ${cash(50)} للخروج من السجن.`);render();
}
function build(){
  if(!canBuildHere())return;const p=state.players[state.turn],i=p.pos,s=spaces[i],cost=groups[s.group].house;
  p.cash-=cost;state.buildings[i]=(state.buildings[i]||0)+1;const level=state.buildings[i];const label=level===5?'فندق':'منزل';state.actionTitle=`أضفت ${label}ًا إلى ${s.name}`;state.actionText=`استثمار بقيمة ${cash(cost)} — الإيجار الآن ${cash(s.rents[level])}.`;addEvent(`${p.name} طوّر ${s.name} إلى ${level===5?'فندق':`منزل ${money(level)}`} مقابل ${cash(cost)}.`);render();showToast(`تطوير جديد في ${s.name}`);
}
function setModal(id,open){$(id).hidden=!open}
$('rollBtn').addEventListener('click',roll);
$('buyBtn').addEventListener('click',buy);
$('skipBtn').addEventListener('click',skipPurchase);
$('endTurnBtn').addEventListener('click',endTurn);
$('payJailBtn').addEventListener('click',payJail);
$('buildBtn').addEventListener('click',build);
$('rulesBtn').addEventListener('click',()=>setModal('rulesModal',true));
$('newGameBtn').addEventListener('click',()=>setModal('newGameModal',true));
$('confirmNewGame').addEventListener('click',()=>{state=initialState();setModal('newGameModal',false);render();showToast('مباراة جديدة — اللاعب الأول يبدأ')});
document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>setModal(button.dataset.close,false)));
document.querySelectorAll('.modal-backdrop').forEach(backdrop=>backdrop.addEventListener('click',event=>{if(event.target===backdrop)backdrop.hidden=true}));
document.addEventListener('keydown',event=>{if(event.key==='Escape')document.querySelectorAll('.modal-backdrop').forEach(modal=>modal.hidden=true)});
render();
