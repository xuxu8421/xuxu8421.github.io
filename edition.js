(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const less=matchMedia('(prefers-reduced-motion: reduce)')
const pop=el=>{if(!less.matches)el.animate([{opacity:.3,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:265,easing:'ease-out'})}
const chart10=(highlight=false)=>`<div class="test10"><small>Reading a chart</small><b>How much did profit grow from Q1 to Q2?</b><svg viewBox="0 0 410 177" role="img" aria-label="Revenue rises from 80 to 100 thousand dollars. Profit rises from 20 to 24 thousand dollars."><g font-family="DM" font-size="15" fill="#596783"><text x="0" y="17">USD (thousands)</text><text x="271" y="17">Q1</text><text x="353" y="17">Q2</text><path d="M0 30H408M0 95H408M0 160H408" stroke="#ced9ed"/><g fill="${highlight?'#c54c28':'#536888'}"><text x="0" y="69">Revenue</text><path d="M102 72L181 54" stroke="${highlight?'#c54c28':'#536888'}" stroke-width="2"/><circle cx="102" cy="72" r="4"/><circle cx="181" cy="54" r="4"/><text x="274" y="69">80</text><text x="349" y="69">100</text></g><g fill="#254fd7" font-weight="700"><text x="0" y="134">Profit</text><path d="M102 137L181 123" stroke="#254fd7" stroke-width="2"/><circle cx="102" cy="137" r="4"/><circle cx="181" cy="123" r="4"/><text x="274" y="134">20</text><text x="353" y="134">24</text></g></g></svg>${highlight?'<div class="error10">Model &nbsp; (100 − 80) ÷ 80 = 25%</div>':''}<div class="ok10">Reference &nbsp; (24 − 20) ÷ 20 = 20%</div></div>`
const buckets10=[['Wrong series',5,'Pair questions about revenue and profit on the same chart. Keep the arithmetic identical.','Pretraining','Collect tables and chart captions with explicit links between labels and values.'],['Missed units',2,'Ask for the same number in dollars and in thousands of dollars. Include the conversion in the solution.','Supervised fine-tuning','Include examples that read the axis units before converting a value.'],['Arithmetic',1,'Keep the series fixed and vary the denominator. Check the calculation independently.','Reinforcement learning','Use an answer checker that accepts equivalent percentages and rejects the wrong denominator.']]
const steps10=[
 ['Establish a reference','This test supplies a final answer of 20%. The first step is to reconstruct a valid path to it. Now we can compare the two solutions line by line.','Compare the reasoning'],
 ['The first wrong step','The model calculated growth correctly using the revenue row. A generic “math error” label would send the team looking for the wrong examples.','Group the failures'],
 ['One score, three problems','In this sample, 12 of 20 answers passed. Of the eight misses, five came from choosing the wrong series. That pattern is where I’d start.','See training options'],
 ['What should we train on?','Select a failure to see an example of a data recommendation.','Start over']
]
const tracks10=all('.track10 button'),board10=q('#board10'),insight10=q('#insight10'),next10=q('.step10')
let active10=0
function diagnosis10(i){
 active10=i
 tracks10.forEach((t,j)=>t.setAttribute('aria-pressed',String(i===j)))
 const [heading,desc,link]=steps10[i]
 next10.textContent=link+(i===3?' ↺':' →')
 insight10.innerHTML=`<strong>${heading}</strong><p>${desc}</p>`
 if(i<2)board10.innerHTML=chart10(i===1)
 else if(i===2)board10.innerHTML=`<div class="test10"><small>8 incorrect answers out of 20</small><b>Which step failed first?</b><div class="bar10">${buckets10.map(([name,n])=>`<div><span>${name}</span><strong>${n}</strong><i style="width:${n/8*100}%"></i></div>`).join('')}</div></div>`
 else{
 board10.innerHTML=`<div class="test10"><small>Explore a training example</small><div class="errors10">${buckets10.map(([label,n])=>`<button>${label}<span>${n} →</span></button>`).join('')}</div></div>`
 const picks=all('.errors10 button')
 const item=j=>{
 picks.forEach((b,k)=>b.setAttribute('aria-pressed',String(j===k)))
 const [label,count,task,stage,text]=buckets10[j]
 insight10.innerHTML=`<small>${stage}</small><strong>${label}</strong><p>${text}</p><p>${task}</p>`
 pop(insight10)
 }
 picks.forEach((b,k)=>b.onclick=()=>item(k));item(0)
 }
 pop(board10.firstElementChild);pop(insight10)
}
tracks10.forEach((b,i)=>b.onclick=()=>diagnosis10(i))
next10.onclick=()=>diagnosis10((active10+1)%4)
diagnosis10(0)
const drafts10=[
 [['Follow the sun across a table','Look up at the windows','Return at dusk'],'A seat in the sun','By four, the sun has crossed three tables. The student at the fourth has a stripe of gold running right through the middle of her book.'],
 [['Open with a zipper','Listen between the rows','Step back into the hall'],'How loud is a zipper?','The zipper on my backpack has never sounded quite so loud. Halfway down, I stop. Two rows away, someone turns a page.'],
 [['Find the regulars','Notice what they bring','Follow the last person out'],'The regulars','A green thermos gets the window seat every morning. I recognize it from the doorway, long before I can see the face of its owner.']
]
const branches10=all('.tree10 button')
function choose10(i){
 const [points,h,copy]=drafts10[i]
 branches10.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 const ol=q('.outline10'),lead=q('.page10 div')
 ol.innerHTML=points.map(p=>'<li>'+p+'</li>').join('')
 lead.innerHTML='<strong>'+h+'</strong><p>'+copy+'</p>'
 pop(ol);pop(lead)
}
branches10.forEach((b,i)=>b.onclick=()=>choose10(i))
choose10(0)
const cv=q('#mesh8'),ctx=cv.getContext('2d')
function face(){
 const bump=(x,y,s,t)=>Math.exp(-(x*x/s+y*y/t))
 ctx.clearRect(0,0,700,540)
 for(let j=-57;j<57;j++){
 const v=j/58
 for(let i=-53;i<54;i++){
 const a=i*.03,x=Math.sqrt(1-v*v)*Math.sin(a)*(1-.15*Math.max(v,0)),base=Math.cos(a)*Math.sqrt(1-v*v)
 const n=base+.37*bump(x,v-.08,.025,.014)+.18*bump(x,v+.1,.023,.09)-.19*bump(Math.abs(x)-.37,v+.16,.031,.01)+.105*bump(Math.abs(x)-.37,v+.3,.05,.006)+.08*bump(Math.abs(x)-.45,v-.035,.04,.01)+.105*bump(x,v-.35,.09,.002)+.13*bump(x,v-.41,.065,.002)+.11*bump(x,v-.73,.086,.02)
 const X=300+155*x+96*n,Y=268+221*v-15*n+8*x
 ctx.fillStyle='rgba(159,246,226,'+Math.min(.96,.11+(1-x*x)*.29+n*n*.28)+')'
 ctx.beginPath();ctx.arc(X,Y,.85+Math.max(0,n)*.73,0,Math.PI*2);ctx.fill()
 }
 }
 ctx.strokeStyle='#b5f9e4';ctx.lineWidth=2
 for(let i of [-1,1])for(let j of [-1,1]){
 const x=355+i*201,y=264+j*202
 ctx.beginPath();ctx.moveTo(x-i*39,y);ctx.lineTo(x,y);ctx.lineTo(x,y-j*39);ctx.stroke()
 }
}
face()
const slider=q('#pull8'),left=q('#leftPiece8'),right=q('#rightPiece8')
function tear(){
 const t=+slider.value/100
 const curve=q('.response10 path:nth-child(2)'),x=6+504*t
 let lo=0,hi=curve.getTotalLength()
 for(let i=0;i<15;i++){let mid=(lo+hi)/2;if(curve.getPointAtLength(mid).x<x)lo=mid;else hi=mid}
 const pos=curve.getPointAtLength((hi+lo)/2)
 q('#force10').setAttribute('cx',pos.x);q('#force10').setAttribute('cy',pos.y)
 const zig=Array.from({length:65},(_,i)=>[290+Math.sin(i*47)*4+Math.cos(i*11)*3,i*3+39])
 for(let k of [-1,1]){
 const side=k<0?left:right
 const boundary=zig.map(([x,y],i)=>[x+k*Math.max(0,t-i/64*.91)*61,y])
 boundary.unshift([290+k*(158+t*53),39])
 boundary.push([290+k*(158+t*53),231])
 side.setAttribute('d','M'+boundary.map(p=>p.join(',')).join('L')+'Z')
 side.style.filter='drop-shadow(0 4px 3px #2530472e)'
 }
 q('#progress8').textContent=t<.08?'Grip':t>.91?'Release':'Pull'
 slider.setAttribute('aria-valuetext',q('#progress8').textContent)
}
slider.oninput=tear;tear()
all('.exp6').forEach(b=>b.addEventListener('click',()=>{
 if(b.getAttribute('aria-expanded')==='true'){
 const r=b.closest('article').getBoundingClientRect()
 if(r.bottom>innerHeight*.97&&r.top>innerHeight*.14)b.closest('article').scrollIntoView({block:'start',behavior:less.matches?'instant':'smooth'})
 }
}))
})()
