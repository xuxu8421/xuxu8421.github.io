(()=>{
function room(pos,depth){
 const p=(x,y,z)=>[360+(x-y)*.98,167+(x+y)*.50-z]
 const pt=(...a)=>p(...a).join(',')
 const face=(color,...corners)=>'<polygon points="'+corners.map(c=>pt(...c)).join(' ')+'" fill="'+color+'" />'
 function box(x,y,z,w,d,h,...cs){
 const [a,b,c]=cs
 return face(b,[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h])+face(c,[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h])+face(a,[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h])
 }
 function oval(x,y,z,rx,ry,c){let [a,b]=p(x,y,z);return '<ellipse cx="'+a+'" cy="'+b+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/>'}
 let f='<svg class="roomStage" viewBox="0 0 720 460" aria-hidden="true"><rect width="720" height="460" fill="#c3d4d5"/><ellipse cx="360" cy="333" rx="247" ry="83" fill="#536d781a"/>'
 const birch=['#ffda97','#b47647','#865538'],ink=['#39495c','#223043','#162137'],blue=['#648bd3','#355693','#263f78'],warm=['#fcf1d6','#d7bda0','#bda787'],red=['#ff8255','#cf4325','#932f18']
 f+=box(0,0,-12,284,242,12,...birch)
 for(let x=0;x<280;x+=19)f+=box(x,0,0,1,242,0,'#eeb77c')
 f+=box(-5,-5,0,5,247,166,'#fff9e9','#b1aaa0','#ede7d5')+box(0,-5,0,284,5,166,'#fff9e9','#fff5dd','#b2ac9f')
 for(let j=0;j<3;j++)for(let k=0;k<2;k++)f+=box(0,55+44*j,60+41*k,3,39,37,'#fdfaec','#e1dfcc',k?'#90c3da':'#addbcf')
 f+=box(0,48,56,12,148,5,...warm)
 f+=box(118,1,73,68,4,72,...ink)+box(122,5,77,60,1,64,...warm)+box(128,6,84,24,1,51,...red)+box(152,6,84,24,1,25,...blue)
 f+=box(60,55,0,181,166,1,'#fff2dc','#cebfab','#c2b7a3')
 for(let i=0;i<4;i++)f+=box(65+6*i,58,1,2,160,0,'#a6c2c5')
 f+=box(70,17,2,156,68,14,...ink)+box(70,14,14,156,15,39,...blue)
 for(let j=0;j<3;j++)f+=box(80+45*j,29,16,44,57,14,...blue)+box(80+45*j,21,29,44,14,29,...blue)
 for(let x of [69,215])f+=box(x,14,13,12,73,29,...blue)
 f+=box(88,33,29,27,11,26,...red)+box(177,33,29,26,12,26,...warm)
 f+=oval(250,34,2,19,9,'#aa7449')+box(248,32,1,4,4,114,...ink)+oval(250,34,107,22,10,'#ae4b22')+oval(250,34,112,21,14,'#f97235')+oval(250,34,116,17,12,'#ff823c')
 f+=box(15,185,0,31,30,36,...warm)
 for(let i=0;i<10;i++){let [a,b]=p(29,200,42);f+='<ellipse cx="'+a+'" cy="'+(b-20)+'" rx="8" ry="'+(24+i%4*6)+'" fill="'+['#3f7752','#639a58','#295948'][i%3]+'" transform="rotate('+(i*19-86)+' '+a+' '+b+')"/>'}
 let y=87+pos
 f+=box(111,y,1,89,depth,1,'#66584939')
 for(let x of [116,190])for(let a of [y+2,y+depth-8])f+=box(x,a,2,5,5,20,...ink)
 f+=box(108,y,22,94,depth,5,...birch)+box(117,y+9,27,25,17,3,...red)+box(119,y+11,30,24,17,3,...warm)+oval(183,y+17,28,7,4,'#7b583f')+box(179,y+12,28,9,9,8,...ink)
 const color=pos<65?'#bb3915':'#185c4d';let [x1,y1]=p(155,87,8),[x2,y2]=p(155,y,8)
 f+='<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+color+'" stroke-width="4" stroke-dasharray="5 3"/><g fill="'+color+'"><rect x="'+((x1+x2)/2-41)+'" y="'+((y1+y2)/2-13)+'" width="82" height="26" rx="6"/><text x="'+((x1+x2)/2)+'" y="'+((y1+y2)/2+6)+'" fill="white" font-size="17" font-family="monospace" text-anchor="middle">'+pos+' cm</text></g>'
 return f+'</svg>'
}

const $=s=>document.querySelector(s)
let voice=null
const dlg=$('#demo'),main=$('#content'),foot=$('#dfoot')
const svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const btn=(str,act,cls='soft')=>{let e=document.createElement('button');e.className=cls;e.innerHTML=str;e.onclick=act;return e}
function quiet(){
 if(!voice)return
 const {clip,button,label}=voice
 voice=null
 clip.pause()
 button.innerHTML=label
 button.disabled=false
}
function audio(src,button){
 quiet()
 const clip=new Audio('assets/'+src)
 voice={clip,button,label:button.innerHTML}
 button.disabled=true
 button.textContent='Playing…'
 const finish=()=>{if(voice?.clip===clip)quiet()}
 clip.onended=finish
 clip.play().catch(finish)
}
function page(title,body='',tail=true){
 quiet();dlg.classList.remove('game','wide28');$('#demoTitle').textContent=title;main.innerHTML=body;foot.innerHTML=''
 if(tail){foot.append(btn('← Playground',()=>dlg.close(),''),btn('Next prototype →',()=>window.advancePrototype(dlg),''))}
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0;$('#close').focus({preventScroll:true})
}
dlg.addEventListener('close',()=>{if(!dlg.open){quiet();main.replaceChildren()}})
$('#close').onclick=()=>dlg.close()
dlg.addEventListener('click',e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}})
const dialogLines=[
 ["You stayed through the credits. Were you waiting for someone?",[["Honestly? You. I was working up the nerve to say hi.",1],["Not really. I’m still thinking about that last shot.",2]]],
 ["Me? Okay, now I’m curious. What were you going to say?",[["I just wanted to say you did a great job.",3],["You said the ending was hopeful. I thought it was heartbreaking.",4]]],
 ["That last shot got to me, too. What did you see in it?",[["She left the light on. I think she wanted him to come back.",4],["It was beautiful. I really liked it.",3]]],
 ["I was hoping you’d say something a little less polite.",[["Fair enough. I’m just being polite.",7],["Okay, I was hoping I’d get a minute alone with you.",6]]],
 ["I like that. So, what would you ask me off the record?",[["What movie do you secretly love but never put on the program?",6],["How long have you worked here?",7]]],
 [],["There’s a coffee shop across the street. Tell me the rest on the way."],["I should get back to the others. I’m glad you stayed."]]
function voiceButton(src,label){return btn(svg('play')+label,e=>audio(src,e.currentTarget),'playline')}
function offbeat(n=0){
 let [line,opts]=dialogLines[n]
 page('Offbeat','<div class="poster"><img alt="" draggable="false" src="assets/Offbeat.jpg"><div class="dialogtext"><div class="mini">Nora outside the cinema</div><h3>'+line+'</h3></div></div><div class="panel" id="conversation"></div>')
 let box=$('#conversation')
 if(opts){box.innerHTML='<p>What do you say?</p>';opts.forEach(([reply,to],i)=>box.append(btn('<small>'+('AB'[i])+'</small>'+reply,()=>offbeat(to),'choice')))}
 else {box.innerHTML='<h3>'+(n===6?'Coffee after the credits.':'A polite goodbye.')+'</h3><p>'+(n===6?'Nora wants to keep talking. What changes if you take the other opening?':'Try leaving Nora a detail she can ask about.')+'</p>';box.append(btn('Try another line',()=>offbeat()))}
 let hear=voiceButton('r0-'+n+'-96.mp3','Hear Nora');box.prepend(hear);hear.style.float='right';if(!opts)hear.style.marginBottom='10px'
 foot.insertBefore(btn('Office scene',office,''),foot.lastChild)
 foot.insertBefore(btn('Full game ↗',game,''),foot.lastChild)
}
function game(){
 page('Offbeat after hours','',false);dlg.classList.add('game')
 const f=document.createElement('iframe');f.title='Offbeat after hours';f.sandbox='allow-scripts';f.src='assets/Offbeat.html';main.append(f)
 foot.append(btn('← Back to short scene',()=>offbeat(),''),document.createTextNode('Type in English with guidance in Chinese. Best on desktop.'))
}

// The web scenes condense the Mac projects into short, self-contained interactions.
function picker(target,labels,select){
 const controls=labels.map((label,i)=>btn(label,()=>choose(i)))
 function choose(i){
  controls.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  select(i)
 }
 target.append(...controls)
 choose(0)
}

function firstnote(){
 page('Firstnote',`
  <div class="panel lab">
   <h3>Bluetooth is already on.</h3>
   <p>Firstnote helps people turn open issues into product proposals. Take this one from Mentra. The app sent people to the Bluetooth switch when it needed permission to use it.</p>
   <div class="split28">
    <div>
     <h4>Try a different device state</h4>
     <div class="options" id="states" role="group" aria-label="Device state"></div>
     <a class="source28" target="_blank" rel="noopener noreferrer" href="https://github.com/Mentra-Community/MentraOS/issues/4979">Read the original issue ↗</a>
    </div>
    <div class="draft28" aria-live="polite">
     <span>Proposed alert</span><strong id="alertTitle"></strong>
     <p id="alertCopy"></p>
    </div>
   </div>
   <details class="proposal28">
    <summary>Preview the proposal for the team</summary>
    <p>Check the app’s permission before showing a power warning. If the phone is still checking, hold the warning until we know what’s wrong.</p>
    <p>In a pairing test, give people one of the two blocked states and watch their first tap. Do they find the right setting without a hint?</p>
   </details>
  </div>`)
 const states=[
  ['Access denied','Allow Bluetooth access','In Settings, open MentraOS and allow Bluetooth so the app can find your glasses.'],
  ['Bluetooth off','Turn on Bluetooth','Open Bluetooth in Settings and switch it on. Then try pairing your glasses again.'],
  ['Still checking','Checking Bluetooth…','Keep your glasses nearby while we check the connection.']
 ]
 picker($('#states'),states.map(s=>s[0]),i=>{
  $('#alertTitle').textContent=states[i][1]
  $('#alertCopy').textContent=states[i][2]
 })
}

function office(){
 page('Offbeat',`
  <div class="panel lab">
   <h3>Wrong chat.</h3>
   <p>In this English conversation game, your boss remembers your first excuse. You have three replies to get a button size approved.</p>
   <ol class="chat28" aria-live="polite"></ol>
   <div class="replies28"></div>
   <div class="extras28"><span>Try another scene</span></div>
  </div>`)
 const chat=$('.chat28'),choices=$('.replies28')
 function message(who,text){
  const li=document.createElement('li'),label=document.createElement('b')
  label.textContent=who
  li.append(label,text)
  chat.append(li)
 }
 function answer(options){
  choices.replaceChildren()
  for(const [line,next] of options){
   choices.append(btn(line,()=>{
    message('You',line)
    next()
    choices.querySelector('button').focus({preventScroll:true})
    choices.scrollIntoView({block:'nearest'})
   },'choice'))
  }
 }
 function end(reply){
  message('Boss',reply)
  choices.replaceChildren(btn('Play again',office))
 }
 function last(excuse){
  message('Boss',excuse==='dog'?'And what does your dog think?':'Fine. What do you recommend?')
  answer([
   ['48 px. Easier to tap with one thumb.',()=>end(excuse==='dog'?'Smart dog. Go with 48.':'48 it is. Send me the build.')],
   ['Let’s revisit it tomorrow.',()=>end('Another meeting about one button. Wonderful.')]
  ])
 }
 function explain(excuse){
  message('Boss',excuse==='dog'?'Your dog reviews the designs now?':'I’ll give you points for honesty.')
  answer([
   ['We need a call on the button. 40 or 48 pixels?',()=>last(excuse)],
   [excuse==='dog'?'Actually, I meant myself.':'Actually, I meant my dog.',()=>{
    message('Boss',excuse==='dog'?'I thought you said it was your dog.':'Two seconds ago you said it was you.')
    answer([
     ['Sorry. Can we settle on 48 pixels?',()=>end('Let’s talk in person first.')],
     ['I’ll leave the chat now.',()=>end('Take the dog with you.')]
    ])
   }]
  ])
 }
 message('You','That dog changed the requirements again.')
 message('Boss','Woof.')
 answer([['I meant my dog.',()=>explain('dog')],['I meant me. I changed them.',()=>explain('me')]])
 $('.extras28').append(btn('Meet Nora at the cinema →',()=>offbeat(),'text28'))
}

function roomfold(){
 page('Roomfold',`
  <div class="split28 room28">
   <div id="plan"></div>
   <div class="panel lab">
    <h3>Will it fit?</h3>
    <p>Roomfold lets you try furniture before you buy it. Keep a 65 cm path clear as you swap tables. The far edge stays put.</p>
    <div class="options" id="tables" role="group" aria-label="Table depth"></div>
    <label for="distance">Sofa to far edge <output id="edge" for="distance"></output></label>
    <input class="range" type="range" id="distance" min="86" max="150" value="112">
    <div class="roomCode" aria-live="polite"></div>
    <small class="muted">The 65 cm target is for this sample room.</small>
   </div>
  </div>`)
 const range=$('#distance'),depths=[42,62]
 let depth
 function draw(){
  const edge=Number(range.value),gap=edge-depth
  $('#edge').value=edge+' cm'
  $('#plan').innerHTML=room(gap,depth)
  $('.roomCode').textContent=gap===65?'Exactly 65 cm':gap>65?'Path clear by '+(gap-65)+' cm':(65-gap)+' cm short'
  $('.roomCode').style.color=gap>=65?'#185c4d':'#ad3513'
 }
 range.oninput=draw
 picker($('#tables'),depths.map(d=>d+' cm deep'),i=>{depth=depths[i];draw()})
}

// Three rows from Benchline 2.1’s Dec 12, 2026 research snapshot.
function benchline(){
 const products=[
  {name:'ValidateThat',proof:'validatethat',amounts:[463,582,885,751,1115,965],price:'$15 per study',note:'ValidateThat also sells subscriptions and a $99 research service. The total can’t tell us how many buyers chose the $15 option.'},
  {name:'IdeaFast',proof:'ideafast',amounts:[24,0,0,98,136,174],price:'$19 for 40 scans',note:'One basic scan costs about 48 cents if you use the whole pack. A deep scan takes two credits.'},
  {name:'FounderPal',proof:'founderpal',amounts:[695,1844,446,298,99.5,874],price:'$29 one time',note:'The starter plan covers five workspaces and several marketing tools. The total doesn’t tell us how much someone would pay for research alone.'}
 ]
 page('Benchline',`
  <div class="panel lab">
   <h3>How much would you charge for one study?</h3>
   <p>I used Benchline to compare three tools for testing startup ideas. The prices look similar until you see what each payment buys.</p>
   <div class="options" id="rivals" role="group" aria-label="Compare pricing"></div>
   <div class="split28 research28" aria-live="polite">
    <div class="plot28">
     <h4>Monthly revenue in USD</h4>
     <div id="bars"></div>
    </div>
    <div class="draft28"><span id="productName"></span><strong id="planPrice"></strong><p id="caveat"></p></div>
   </div>
   <div class="sources28"><span>June to November 2026. Revenue covers the entire product.</span>
    <a class="source28" target="_blank" rel="noopener noreferrer" id="proof">Source on TrustMRR ↗</a>
   </div>
  </div>`)
 const months=['Jun','Jul','Aug','Sep','Oct','Nov']
 picker($('#rivals'),products.map(p=>p.name),i=>{
  const p=products[i]
  $('#productName').textContent=p.name
  $('#planPrice').textContent=p.price
  $('#caveat').textContent=p.note
  $('#proof').href='https://trustmrr.com/startup/'+p.proof
  $('#bars').innerHTML=p.amounts.map((n,j)=>
   '<div><span>'+months[j]+'</span><i style="width:'+100*n/1844+'%"></i><b>'+n.toLocaleString('en-US')+'</b></div>'
  ).join('')
 })
}

function hush(){
 page('Hushline',`
  <div class="poster"><img alt="" src="assets/Hushline.png">
   <div class="dialogtext"><div class="mini">Room 7</div><h3 id="quote">I only went out with him for the money.</h3></div>
  </div>
  <div class="panel lab">
   <p id="clue">Someone dropped this clip in the group chat. The person speaking is your date.</p>
   <div class="options" id="listen"></div>
   <div id="investigate"></div>
  </div>`)
 const actions=$('#investigate'),listen=$('#listen')
 const clip=()=>voiceButton('jxshort.wav','Play the clip')
 listen.append(clip())
 function reveal(){
  quiet()
  $('#quote').textContent='The dare says, “I only went out with him for the money.” Wow. Who writes this stuff?'
  $('#clue').textContent='She was reading a dare out loud. Now the group is asking what you found.'
  const original=voiceButton('jxfull.wav','Play the original')
  listen.replaceChildren(clip(),original)
  original.focus({preventScroll:true})
  function decide(line){
   actions.replaceChildren()
   const p=document.createElement('p')
   p.textContent=line
   actions.append(p,btn('Start over',hush))
  }
  actions.replaceChildren(
   btn('Tell the group she was reading a dare.',()=>decide('You cleared up the quote and kept her recording private.'),'choice'),
   btn('Share the whole recording with the group.',()=>decide('Everyone heard the missing words. They also got a copy of her voice note.'),'choice')
  )
 }
 actions.append(
  btn('Ask the sound engineer for the original.',reveal,'choice'),
  btn('Ask her what she meant.',()=>{
   $('#clue').textContent='“Did they send you the part where I read the card?”'
   actions.replaceChildren(btn('Get the original recording.',reveal,'choice'))
  },'choice')
 )
}

function suzzallo(){
 page('Suzzallo Nocturne')
 dlg.classList.add('wide28')
 const frame=document.createElement('iframe')
 frame.title='Suzzallo Library, a 3D study'
 frame.sandbox='allow-scripts'
 frame.src='assets/Suzzallo-Nocturne.html'
 main.append(frame)
 const hint=document.createElement('span')
 hint.textContent='Drag to look around. Choose 剖切 in the top menu for a cutaway.'
 foot.insertBefore(hint,foot.lastChild)
}

const demos={offbeat:office,roomfold,firstnote,hushline:hush,benchline,suzzallo}
document.querySelectorAll('#playground [data-demo]').forEach(b=>{
 b.addEventListener('click',()=>demos[b.dataset.demo]())
})
window.addEventListener('pagehide',quiet)
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()})

})()
