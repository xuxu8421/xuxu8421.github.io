(()=>{
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const ease='cubic-bezier(.18,.74,.24,1)'
function animate(el,frames,duration=460,delay=0){
 if(!reduced.matches&&el.animate)el.animate(frames,{duration,easing:ease,delay,fill:'backwards'})
}
const nav=all('nav a'),sections=nav.map(el=>one(el.hash)),bead=one('#bead')
let last=-1
function locate(force=false){
 const threshold=Math.min(195,Math.max(80,innerHeight*.235))
 let n=sections.reduce((acc,el,i)=>el.getBoundingClientRect().top<=threshold?i:acc,0)
 if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-4)n=nav.length-1
 if(!force&&n===last)return
 last=n
 nav.forEach((a,i)=>i===n?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
 const a=nav[n],mobile=matchMedia('(max-width:760px)').matches
 bead.style.transform=mobile?'translateX('+(a.offsetLeft+(a.offsetWidth-bead.offsetWidth)/2)+'px)':'translateY('+(a.offsetTop+(a.offsetHeight-bead.offsetHeight)/2)+'px)'
}
let wait=false
addEventListener('scroll',()=>{if(!wait){wait=true;requestAnimationFrame(()=>{locate();wait=false})}},{passive:true})
addEventListener('resize',()=>locate(true))
document.fonts.ready.then(()=>locate(true))
locate(true)
const strap=one('aside nav')
function follow(y){
 const to=nav.reduce((best,a)=>{const mid=x=>{const r=x.getBoundingClientRect();return Math.abs(r.top+r.height/2-y)};return mid(a)<mid(best)?a:best},nav[0])
 const n=nav.indexOf(to)
 if(!n)window.scrollTo({top:0,behavior:'instant'})
 else window.scrollTo({top:sections[n].getBoundingClientRect().top+scrollY-25,behavior:'instant'})
 locate(true)
}
bead.addEventListener('pointerdown',e=>{
 if(e.button!==0||matchMedia('(max-width:760px)').matches)return
 bead.setPointerCapture(e.pointerId);strap.classList.add('scrubbing')
})
bead.addEventListener('pointermove',e=>{if(bead.hasPointerCapture(e.pointerId))follow(e.clientY)})
bead.addEventListener('lostpointercapture',()=>strap.classList.remove('scrubbing'))
const toggles=all('.exp6')
function role(button,open){
 const region=one('#'+button.getAttribute('aria-controls'))
 button.setAttribute('aria-expanded',String(open))
 region.hidden=!open
 if(open)animate(region,[{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],290)
 requestAnimationFrame(()=>locate(true))
}
for(const b of toggles){
 b.addEventListener('click',()=>role(b,b.getAttribute('aria-expanded')!=='true'))
 const a=b.closest('article')
 a.querySelector('.fold6').onclick=()=>{role(b,false);b.focus({preventScroll:true});a.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})}
 a.addEventListener('keydown',e=>{if(e.key==='Escape'){role(b,false);b.focus()}})
}
const book=one('#book6'),sides=all('.pages6 article')
let pageNum=0
function showSide(n){
 const direction=Math.sign(n-pageNum)
 pageNum=n
 sides.forEach((s,i)=>s.hidden=i!==n)
 one('#page6').textContent=(n+1)+' of 3'
 one('#prev6').disabled=n===0
 one('#next6').textContent=n===2?'Finish':'Next →'
 one('.pages6').scrollTop=0
 animate(sides[n],[{opacity:.2,transform:'translateX('+(18*direction)+'px)'},{opacity:1,transform:'none'}],310)
}
for(const btn of all('[data-book]'))btn.onclick=()=>{
 book.showModal();showSide(0)
 animate(book,[{opacity:.65,transform:'scale(.96) translateY(12px)'},{opacity:1,transform:'none'}],360)
}
one('#closeBook').onclick=()=>book.close()
one('#prev6').onclick=()=>showSide(Math.max(0,pageNum-1))
one('#next6').onclick=()=>pageNum===2?book.close():showSide(pageNum+1)
book.onkeydown=e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='ArrowRight'&&pageNum<2)showSide(pageNum+1)
 if(e.key==='ArrowLeft'&&pageNum>0)showSide(pageNum-1)
}
book.onclick=e=>{if(e.target===book){const r=book.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)book.close()}}
one('#page6').setAttribute('aria-live','polite')
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.activeElement?.closest('.role6'))document.activeElement.closest('article').querySelector('.exp6').focus()})


const enter=new IntersectionObserver(entries=>{let n=0
 for(const e of entries)if(e.isIntersecting){
 enter.unobserve(e.target)
 if(e.boundingClientRect.top>innerHeight*.6)animate(e.target,[{opacity:.25,transform:'translateY(18px)'},{opacity:1,transform:'none'}],610,(n++%3)*55)
 }
},{threshold:.04})
all('.entries article,.lead6,.sheets button,.aboutBody').forEach(el=>enter.observe(el))
animate(one('.camspace'),[{transform:'rotate(1.25deg) translateY(14px)'},{transform:'rotate(-2.5deg)'}],900)
function press(button){for(const el of button.parentNode.children)el.setAttribute('aria-pressed',String(el===button))}
const dlg=one('#viewer2'),viewport=one('#viewport'),pages=one('#pages'),zoom=one('#zoom'),demos=all('.apps button')
let active,folio=[],page=0
function modal(title,content,book=false){
 one('#viewername').textContent=title
 viewport.classList.remove('big');viewport.replaceChildren(content);pages.hidden=!book
 if(!dlg.open)dlg.showModal()
 one('#leave').focus({preventScroll:true})
}
function zoomTo(big){
 viewport.classList.toggle('big',big)
 zoom.textContent=big?'Zoom out':'Zoom in'
 viewport.scrollTo(0,0)
}
const tabs=document.createElement('div')
tabs.id='chapters';tabs.hidden=true;pages.before(tabs)
const chapters=all('.sheets button')
chapters.forEach((b,i)=>{
 const t=document.createElement('button')
 t.textContent=['Femily','YUYUE','Climbmate','Calendar'][i]
 t.onclick=()=>turn(+b.dataset.start-3)
 tabs.append(t)
 b.onclick=()=>{
  active=b;folio=Array.from({length:22},(_,i)=>'assets/design-'+(i+3)+'.jpg')
  const img=new Image()
  img.draggable=false
  img.onclick=()=>zoom.click()
  modal('Industrial design',img,true)
  tabs.hidden=false
  turn(+b.dataset.start-3)
 }
})
function turn(n){
 const dir=n>=page?1:-1
 page=(n+folio.length)%folio.length
 zoomTo(false)
 const key=chapters.findIndex(b=>page+3<=+b.dataset.end)
 const title=chapters[key].dataset.title
 one('#viewername').textContent=title
 Array.from(tabs.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(key===i)))
 const image=one('#viewport img');image.src=folio[page];image.alt=title+', page '+(page+4-chapters[key].dataset.start)
 one('#pages span').textContent=(page+1)+' of '+folio.length
 tabs.style.setProperty('--pos',100*(page+1)/folio.length+'%')
 image.getAnimations().forEach(a=>a.cancel())
 animate(image,[{opacity:.18,transform:'perspective(1000px) translateX('+(dir*8)+'%) rotateY('+(dir*17)+'deg)'},{opacity:1,transform:'none'}],400)
}
one('#pages button:first-child').onclick=()=>turn(page-1)
one('#pages button:last-child').onclick=()=>turn(page+1)
zoom.onclick=()=>zoomTo(!viewport.classList.contains('big'))
let sw=null
viewport.addEventListener('touchstart',e=>sw=e.touches.length===1?e.touches[0]:null,{passive:true})
viewport.addEventListener('touchend',e=>{
 if(!sw||pages.hidden||viewport.classList.contains('big'))return
 const dx=sw.clientX-e.changedTouches[0].clientX,dy=sw.clientY-e.changedTouches[0].clientY;sw=null
 if(Math.abs(dx)>Math.max(Math.abs(dy),38))turn(page+Math.sign(dx))
},{passive:true})
dlg.onkeydown=e=>{
 if(pages.hidden||!folio.length||e.altKey||e.ctrlKey||e.metaKey)return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(page+(e.key==='ArrowRight'?1:-1))}
}
one('#leave').onclick=()=>dlg.close()
dlg.onclose=()=>{tabs.hidden=true;viewport.replaceChildren();folio=[];if(active&&!active.hidden)active.focus({preventScroll:true});active=null}
dlg.onclick=e=>{if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}

one('#openReplay').onclick=()=>{
 active=one('#openReplay')
 const b={dataset:{file:'Replay'}}
 const f=document.createElement('iframe')
 f.title='Simulated sleep signals';f.sandbox='allow-scripts'
 f.src='assets/'+b.dataset.file+'.html?v=deepdream'
 modal('DeepDream · Sleep apnea research',f)
}
let current=null
demos.forEach(b=>b.addEventListener('click',()=>{
 current=b
 if(!b.dataset.file)return
 active=b
 const f=document.createElement('iframe');f.title=b.dataset.name;f.sandbox='allow-scripts';f.src='assets/'+b.dataset.file+'.html'
 modal(b.dataset.name,f)
}))
const rack=one('.rack'),toys=one('#playground'),ticks=one('.ticks'),layout=one('#layout'),launch=one('#launchDemo')
let visible=demos.slice(),chosen=0,grid=false,start=null,drift=0,noClick=false
const circle=(p,n)=>(p%n+n)%n
const transform=(b,d,n)=>{
 const dist=Math.abs(d),side=Math.sign(d),few=n<4
 const out=Math.min(dist,1),step=Math.max(0,dist-1)
 const x=n===2?(d===0?(chosen===0?-44:44):side*54):side*((few?103:83)*out+48*step)
 const y=out*(few?6:7)+step*4.7
 const tilt=n===2?(d===0?(chosen===0?-4:4):side*10):side*(out*(few?8:12)+step*3.8)
 const scale=1-.093*out-.059*step
 const show=dist<(few?2:3.55)
 b.style.setProperty('--dx',x+'%')
 b.style.setProperty('--dy',y+'%')
 b.style.setProperty('--tilt',tilt+'deg')
 b.style.setProperty('--lean',(-side*out*14)+'deg')
 b.style.setProperty('--size',scale)
 b.style.zIndex=String(100-Math.round(dist*14))
 b.style.setProperty('--opacity',show?1:0)
 b.style.pointerEvents=show?'':'none'
 if(!start&&n>=5&&Math.abs(d-(b._last??d))>n*.48&&Math.abs(d)>1){
  b.classList.add('cross')
  b.getBoundingClientRect()
  b.classList.remove('cross')
 }
 b._last=d
}
function arrange(delta=0){
 const n=visible.length
 visible.forEach((b,i)=>{
  let d=i-chosen+delta
  if(n>=5){if(d>n/2)d-=n;if(d< -n/2)d+=n}
  else if(n===4){if(d>2)d-=n;if(d< -2)d+=n}
  else if(n===3){if(d>1.5)d-=n;if(d< -1.5)d+=n}
  transform(b,d,n)
 })
}
function focusCard(index,flash=true){
 const n=visible.length
 chosen=circle(index,n)
 const hero=visible[chosen]
 rack.style.removeProperty("--lit")
 visible.forEach((b,i)=>{
  b.classList.toggle('hot',i===chosen)
  b.tabIndex=grid||i===chosen?0:-1
  b.removeAttribute('aria-hidden')
  if(!grid&&i!==chosen)b.setAttribute('aria-hidden','true')
 })
 if(!grid)arrange()
 one('#launchDemo span').textContent=hero.dataset.name
 one('.pick p').textContent=hero.querySelector(':scope>span').textContent
 launch.setAttribute('aria-label','Play '+hero.dataset.name)
 Array.from(ticks.children).forEach((t,i)=>t.setAttribute('aria-pressed',String(i===chosen)))
 if(flash&&!grid)animate(one('.pick'),[{opacity:.28,transform:'translateY(5px)'},{opacity:1,transform:'none'}],310)
}
function marker(){
 rack.classList.toggle("pair",visible.length===2)
 ticks.replaceChildren()
 visible.forEach((b,i)=>{
  const t=document.createElement('button')
  t.setAttribute('aria-label','Select '+b.dataset.name);t.title=b.dataset.name
  t.onclick=()=>focusCard(i)
  ticks.appendChild(t)
 })
}
function browse(step){
 const was=visible.includes(document.activeElement)
 focusCard(chosen+step)
 if(was)visible[chosen].focus({preventScroll:true})
}
one('#deckPrev').onclick=()=>browse(-1)
one('#deckNext').onclick=()=>browse(1)
one('#mix').onclick=()=>{
 const s=one('#mix svg')
 animate(s,[{transform:'rotate(0)'},{transform:'translateY(-4px) rotate(154deg)'},{transform:'rotate(360deg)'}],510)
 browse(1+Math.floor(Math.random()*(visible.length-1)))
}
launch.onclick=()=>{noClick=false;visible[chosen].click()}
toys.addEventListener('keydown',e=>{
 if(grid||e.altKey||e.metaKey||e.ctrlKey||!['ArrowRight','ArrowLeft'].includes(e.key))return
 e.preventDefault();browse(e.key==='ArrowRight'?1:-1)
})
rack.addEventListener('click',e=>{
 const b=e.target.closest('button[data-cat]')
 if(!b||grid)return
 if(noClick&&e.detail){e.preventDefault();e.stopImmediatePropagation();noClick=false;return}
 if(b!==visible[chosen]&&e.detail){
  e.preventDefault();e.stopImmediatePropagation()
  focusCard(visible.indexOf(b));b.focus({preventScroll:true})
 }
},true)
rack.addEventListener('pointerdown',e=>{
 if(grid||start||e.button!==0)return
 noClick=false
 start={x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId,move:false}
})
rack.addEventListener('dragstart',e=>e.preventDefault())
rack.addEventListener('pointerleave',()=>rack.style.removeProperty('--lit'))
rack.addEventListener('pointermove',e=>{
 if(!grid&&!start&&!reduced.matches&&e.pointerType==='mouse'){
  const r=rack.getBoundingClientRect()
  rack.style.setProperty('--lit',Math.round((e.clientX-r.left)/r.width*150-25)+'%')
 }
 if(!start||e.pointerId!==start.id)return
 const dx=e.clientX-start.x,dy=e.clientY-start.y
 if(!start.move){
  if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>6){start=null;return}
  if(Math.abs(dx)<6)return
  start.move=true;rack.setPointerCapture(e.pointerId);rack.classList.add('moving')
 }
 drift=Math.max(-1,Math.min(1,dx/(visible[chosen].offsetWidth*.85)))
 arrange(drift)
})
function release(e,cancel=false){
 if(!start||e.pointerId!==start.id)return
 const dx=e.clientX-start.x,speed=dx/Math.max(1,e.timeStamp-start.t),moved=start.move
 start=null
 if(!moved)return
 noClick=true;rack.classList.remove('moving')
 const step=!cancel&&(Math.abs(drift)>.23||Math.abs(speed)>.42)?-Math.sign(dx):0
 drift=0;browse(step)
}
rack.addEventListener('pointerup',e=>release(e))
rack.addEventListener('pointercancel',e=>release(e,true))
rack.addEventListener('lostpointercapture',e=>release(e,true))
let count=0,lastWheel=0,lock=0
rack.addEventListener('wheel',e=>{
 if(grid||Math.abs(e.deltaY)>=Math.abs(e.deltaX)||e.ctrlKey)return
 e.preventDefault()
 if(e.timeStamp-lastWheel>165)count=0
 lastWheel=e.timeStamp
 if(e.timeStamp<lock)return
 count+=e.deltaX
 if(Math.abs(count)>54){browse(Math.sign(count));count=0;lock=e.timeStamp+460}
},{passive:false})
function opening(){
 if(grid){
 visible.forEach((b,i)=>animate(b,[{opacity:.1,transform:'translateY(13px)'},{opacity:1,transform:'none'}],330,i*32))
 }else{
 visible.forEach(b=>{if(b===visible[chosen])return
 animate(b.querySelector('.cart'),[{transform:'translateX('+(-Math.sign(b._last)*45)+'%) rotate('+(-b._last*6)+'deg)',opacity:.2},{transform:'none',opacity:1}],590,15*Math.abs(b._last))})
 }
}
layout.onclick=()=>{
 grid=!grid;toys.classList.toggle('showGrid',grid)
 layout.setAttribute('aria-label',grid?'Show cartridges':'Show grid')
 layout.title=grid?'Cartridge view':'Grid view'
 focusCard(chosen,false);opening();locate(true)
}
all('.filters button').forEach(button=>button.onclick=()=>{
 if(button.getAttribute('aria-pressed')==='true')return
 const tag=button.dataset.filter,was=visible[chosen]
 press(button)
 demos.forEach(b=>{b.hidden=tag!=='All'&&tag!==b.dataset.cat;b.removeAttribute('aria-hidden')})
 visible=demos.filter(b=>!b.hidden)
 marker();focusCard(Math.max(visible.indexOf(was),0));opening()
 one('#status').textContent=tag+', '+visible.length+(visible.length===1?' prototype':' prototypes')
 locate(true)
})
marker();focusCard(0,false)
const arrive=new IntersectionObserver(([e])=>{if(e.isIntersecting){opening();arrive.disconnect()}},{threshold:.36})
arrive.observe(rack)
window.advancePrototype=d=>{
 const next=visible[circle(visible.indexOf(current)+1,visible.length)]
 d.close()
 requestAnimationFrame(()=>{focusCard(visible.indexOf(next));next.focus({preventScroll:true});next.click()})
}


})()
