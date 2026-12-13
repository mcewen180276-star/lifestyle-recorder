// Collapse presentation only; keep original DOM nodes, handlers and data.
(()=>{
const states=new WeakMap(); let active=null, owner=null, sections=[];
const pages=new Set(['Home','Progress','Progress menu','Toolkit','Health & Fitness Calculators','Health & Fitness Summary','Assessments','Heart rate','Energy','Body composition','Journal','Exercise','Goals','Challenges','Settings','Personalise','Profile','Weekly report','Measurements','Wellbeing trends','Weight log','Sleep log','Water log','Drinks','Smart tools','Smart Tools']);
function store(){if(!owner||!active)return;let p=states.get(owner);if(!p){p=new Map();states.set(owner,p)}p.set(active,new Map(sections.map(x=>[x.key,x.el.open])))}
function fold(p){const m=$('main');if(!pages.has(p))return;const prior=states.get(d)?.get(p),counts=new Map();
for(const s of m.querySelectorAll('section')){
 let h=s.querySelector(':scope > h2'), det=s.querySelector(':scope > details');
 if(!h && (!det||s.children.length!==1))continue;
 let label=(h||det.querySelector(':scope > summary'))?.textContent.trim();if(!label)continue;
 // Keep primary navigation and date/filter controls immediately accessible.
 if(/^(Today|Quick log|Progress|My FitTogether|Daily overview|Daily calorie budget|Daily calorie balance)$/i.test(label)||s.querySelector(':scope > .filters45'))continue;
 let n=counts.get(label)||0;counts.set(label,n+1);let key=label+'#'+n;
 if(h){det=document.createElement('details');let sum=document.createElement('summary');sum.textContent=label;det.append(sum);h.remove();while(s.firstChild)det.append(s.firstChild);s.append(det)}
 det.classList.add('compact491');let sum=det.querySelector(':scope > summary');if(!sum)continue;
 let preview=[...det.children].find(x=>x.tagName==='P'&&!x.querySelector('button,input,select')&&x.textContent.trim().length<=110);
 if(preview){let small=document.createElement('small');small.className='preview491';small.textContent=preview.textContent.trim();sum.append(small)}
 // Keep active data-entry forms open initially, other sections compact.
 det.open=prior?.has(key)?prior.get(key):!!det.querySelector('form')&&/^(Weight log|Sleep log|Water log|Body composition|Assessments|Journal|Profile)$/.test(p)&&!sections.some(x=>x.el.open);
 sections.push({key,el:det});
}
if(sections.length){let bar=document.createElement('div');bar.className='compactbar491';for(let [label,value] of [['Expand all',true],['Collapse all',false]]){let b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{for(let x of sections)x.el.open=value;store()};bar.append(b)}m.prepend(bar)}
}
const base=show;show=function(p){store();sections=[];active=p;owner=d;base(p);owner=d;fold(p)};
// Printing should include closed sections, then restore the screen state.
let printState=[];window.addEventListener('beforeprint',()=>{printState=[...$('main').querySelectorAll('details')].map(el=>[el,el.open]);printState.forEach(([el])=>el.open=true)});window.addEventListener('afterprint',()=>{printState.forEach(([el,v])=>el.open=v);printState=[]});
})();
