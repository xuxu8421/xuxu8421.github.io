(()=>{
const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const less=matchMedia('(prefers-reduced-motion: reduce)')
function transition(el,frames=[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}]){
 if(!less.matches)el.animate(frames,{duration:450,easing:'cubic-bezier(.19,.76,.26,1)'})
}
function fit(){
 const m=Math.min(1.88,Math.max(1,innerWidth/1540),Math.max(1,innerHeight/705))
 document.documentElement.style.setProperty('--mag',m)
}
fit();addEventListener('resize',fit)
all('[data-open]').forEach(b=>b.onclick=()=>q('#'+b.dataset.open).click())
all('.keys7').forEach(el=>{
 for(const [i,k] of Array.from('ASDFGHJKL').entries()){
 const b=document.createElement('i');b.textContent=k;b.style.setProperty('--ix',i);el.append(b)
 }
})
const dlg=q('#focus7'),start=q('#switch7'),range=q('#time7')
let playing=false,timer=null,wall=null,count=0
const keys=all('.session7 .keys7 i')
function beat(){
 const pattern=[2,4,7,1,3,5,7,6,4,1,0,2,8,5]
 keys.forEach(el=>el.classList.remove('down'))
 keys[pattern[count++%pattern.length]].classList.add('down')
 timer=setTimeout(beat,[165,223,295,172,484,242,141,494,224,720,286][count%11])
}
function light(){
 q('.lab7').style.setProperty('--hue',String(30+range.value*1.57))
 range.setAttribute('aria-valuetext',range.value+' minutes elapsed')
}
function run(value){
 playing=value
 clearTimeout(timer);clearInterval(wall);keys.forEach(el=>el.classList.remove('down'))
 start.setAttribute('aria-pressed',String(value))
 start.textContent=value?'Pause typing':'Start typing'
 if(value){
 if(+range.value>=120)range.value=0
 beat();light()
 wall=setInterval(()=>{range.value=Number(range.value)+1;light();if(+range.value>=120)run(false)},1000)
 }
}
range.oninput=light;start.onclick=()=>run(!playing)
const tabs=all('.tabs7 button'),arts=all('.chap7 article')
const view17=q('#view17'),figs17=all('.photoBox17 figure')
function sketch17(show){
 run(false)
 q('.lab7').hidden=!show
 q('.photoBox17').hidden=show
 view17.setAttribute('aria-pressed',String(show))
 view17.textContent=show?'Back to photos':'Try the typing rhythm'
}
view17.onclick=()=>sketch17(q('.lab7').hidden)
function chapter(j){
 sketch17(false)
 figs17.forEach((f,i)=>f.hidden=j!==i)
 transition(figs17[j])
 tabs.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===j));arts[i].hidden=j!==i})
 transition(arts[j])
}
tabs.forEach((b,i)=>b.onclick=()=>chapter(i))
q('#openPaper').onclick=()=>{
 dlg.showModal();range.value=0;light();chapter(0);q('.paperInside7').scrollTop=0;transition(dlg)
}
q('#close7').onclick=()=>dlg.close()
dlg.onclose=()=>run(false)
dlg.onclick=e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom||e.clientY<r.top)dlg.close()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)run(false)})

})()