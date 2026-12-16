const media={"Hushline.png":"assets/Hushline.png","Offbeat.jpg":"assets/Offbeat.jpg","financial-fables-en.jpg":"assets/folio-financial-fables-en.jpg","grain.svg":"assets/grain.svg","jxfull.wav":"assets/jxfull.wav","jxshort.wav":"assets/jxshort.wav","note.svg":"assets/note.svg","osa-replay.jpg":"assets/folio-osa-replay.jpg","r0-0-96.mp3":"assets/r0-0-96.mp3","r0-1-96.mp3":"assets/r0-1-96.mp3","r0-2-96.mp3":"assets/r0-2-96.mp3","r0-3-96.mp3":"assets/r0-3-96.mp3","r0-4-96.mp3":"assets/r0-4-96.mp3","r0-5-96.mp3":"assets/r0-5-96.mp3","r0-6-96.mp3":"assets/r0-6-96.mp3","r0-7-96.mp3":"assets/r0-7-96.mp3"};
function room(pos=66,play=false){
 const p=(x,y,z)=>[360+(x-y)*.98,167+(x+y)*.50-z]
 const pt=(...a)=>p(...a).join(',')
 const face=(color,...corners)=>'<polygon points="'+corners.map(c=>pt(...c)).join(' ')+'" fill="'+color+'" />'
 function box(x,y,z,w,d,h,...cs){
 const [a,b,c]=cs
 return face(b,[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h])+face(c,[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h])+face(a,[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h])
 }
 function oval(x,y,z,rx,ry,c){let [a,b]=p(x,y,z);return '<ellipse cx="'+a+'" cy="'+b+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/>'}
 let f='<svg '+(play?'class="roomStage" ':'preserveAspectRatio="xMidYMid slice" ')+'viewBox="0 0 720 460" aria-hidden="true"><rect width="720" height="460" fill="#c3d4d5"/><ellipse cx="360" cy="333" rx="247" ry="83" fill="#536d781a"/>'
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
 f+=box(111,y,1,89,43,1,'#66584939')
 for(let x of [116,190])for(let a of [y+2,y+35])f+=box(x,a,2,5,5,20,...ink)
 f+=box(108,y,22,94,43,5,...birch)+box(117,y+9,27,25,17,3,...red)+box(119,y+11,30,24,17,3,...warm)+oval(183,y+17,28,7,4,'#7b583f')+box(179,y+12,28,9,9,8,...ink)
 if(play){let color=pos<45?'#bb3915':'#185c4d';let [x1,y1]=p(155,87,8),[x2,y2]=p(155,y,8)
 f+='<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+color+'" stroke-width="4" stroke-dasharray="5 3"/><g fill="'+color+'"><rect x="'+((x1+x2)/2-41)+'" y="'+((y1+y2)/2-13)+'" width="82" height="26" rx="6"/><text x="'+((x1+x2)/2)+'" y="'+((y1+y2)/2+6)+'" fill="white" font-size="17" font-family="monospace" text-anchor="middle">'+pos+' cm</text></g>'}
 return f+'</svg>'
}

const $=s=>document.querySelector(s)
const apps=[
 {name:'Offbeat',kind:'English role-play',src:'Offbeat.jpg',subtitle:'Language game',q:'Can a game make it easier to say the first line?',notes:'I wrote a scene that starts in the few seconds after a film ends. A hesitant reply can still lead somewhere. Nora listens for a detail she can respond to, and you can retry a line without restarting the scene.',how:'The full web version has three locations, branching dialogue, voice or text input, and a WebGL street with a fallback view. This preview uses the original English audio and a selection of replies. Use text input in the embedded game.'},
 {name:'Roomfold',kind:'Spatial design',subtitle:'Room planner',q:'Can I still walk past the table?',notes:'I wanted to know what I would have to move before buying a new piece of furniture. Roomfold checks whether there’s room to walk past a table or pull out a drawer.',how:'The Mac prototype uses Three.js and local geometry checks. I made this smaller, fictional room for the web so you can try the clearance rule without sharing a floor plan.'},
 {name:'Firstnote',kind:'Writing tool',src:'note.svg',subtitle:'First contact',q:'How do you write to someone you admire?',notes:'When I reach out to a new person, I find it easier to start with one thing I noticed in their work. Firstnote helps turn that observation into a small, specific request.',how:'The desktop app matches experience to projects and papers using GitHub and Crossref. This example uses fictional details and three different ways to start a conversation. It never sends mail.'},
 {name:'Hushline',kind:'Audio mystery',src:'Hushline.png',subtitle:'Listening game',q:'Would you share a recording if you only heard the middle?',notes:'In Room 7, a voice note travels around the club. You can question the people who heard it, listen for a missing phrase, and decide what should stay private.',how:'The Mac game accepts speech and keyboard input. The web excerpt pairs two original, synthetic voice clips so you can hear what the edit changes.'}
]
let index=0,rot=0,voice=null,request=0
const dlg=$('#demo'),main=$('#content'),foot=$('#dfoot')
const svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const poster=a=>a.src?'<img alt="" draggable="false" src="'+media[a.src]+'">':room()
const label=n=>String(n+1).padStart(2,'0')
const btn=(str,act,cls='soft')=>{let e=document.createElement('button');e.className=cls;e.innerHTML=str;e.onclick=act;return e}
function select(i){index=(i+apps.length)%apps.length}
function quiet(){request++;if(voice){voice.pause();voice=null}}
function audio(src,b){quiet();let id=request;voice=new Audio(media[src]);let old=b.innerHTML;b.disabled=true;b.innerText='Playing…';voice.onended=()=>{if(id===request){b.innerHTML=old;b.disabled=false}};voice.play().catch(()=>{if(id===request){b.textContent='Play again';b.disabled=false}})}
function page(title,body='',tail=true){
 quiet();dlg.classList.remove('game');$('#demoTitle').textContent=title;main.innerHTML=body;foot.innerHTML=''
 if(tail){foot.append(btn('← Playground',()=>dlg.close(),''),btn('Next prototype →',()=>window.advancePrototype(dlg),''))}
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0;$('#close').focus({preventScroll:true})
}
dlg.addEventListener('close',()=>{quiet();main.replaceChildren()})
$('#close').onclick=()=>dlg.close()
dlg.addEventListener('click',e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}})
function grid(){page('Choose a prototype','<div class="navgrid"></div>',false);apps.forEach((a,i)=>$('.navgrid').append(btn('<span class="poster">'+poster(a)+'</span>'+a.name+' ↗',()=>{select(i);openSample()},'')));foot.append(btn('Close',()=>dlg.close(),''))}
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
 page('Offbeat','<div class="poster">'+poster(apps[0])+'<div class="dialogtext"><div class="mini">Nora outside the cinema</div><h3>'+line+'</h3></div></div><div class="panel" id="conversation"></div>')
 let box=$('#conversation')
 if(opts){box.innerHTML='<p>What do you say?</p>';opts.forEach(([reply,to],i)=>box.append(btn('<small>'+('AB'[i])+'</small>'+reply,()=>offbeat(to),'choice')))}
 else {box.innerHTML='<h3>'+(n===6?'Coffee after the credits.':'A polite goodbye.')+'</h3><p>'+(n===6?'Nora wants to keep talking. What changes if you take the other opening?':'Try leaving Nora a detail she can ask about.')+'</p>';box.append(btn('Try another line',()=>offbeat()))}
 let hear=voiceButton('r0-'+n+'-96.mp3','Hear Nora');box.prepend(hear);hear.style.float='right';if(!opts)hear.style.marginBottom='10px'
 foot.insertBefore(btn('Full game ↗',game,''),foot.lastChild)
}
function game(){
 page('Offbeat after hours','',false);dlg.classList.add('game')
 const f=document.createElement('iframe');f.title='Offbeat after hours';f.sandbox='allow-scripts';f.src='assets/Offbeat.html';main.append(f)
 foot.append(btn('← Back to short scene',()=>offbeat(),''),document.createTextNode('Type in English with guidance in Chinese. Best on desktop.'))
}
function roomfold(){
 page('Roomfold','<div id="plan"></div><div class="panel"><h3>Can you walk between them?</h3><p>Slide the coffee table away from the sofa. Try to leave a 65 cm path in this sample room.</p><label for="distance">Move the table</label><input class="range" type="range" id="distance" min="14" max="103" value="41"><div class="roomCode" aria-live="polite"></div><div class="muted">The 65 cm target is an example for this room.</div></div>')
 const el=$('#distance');el.oninput=()=>{let val=+el.value;$('#plan').innerHTML=room(val,true);$('.roomCode').textContent=val+' cm, '+(val>=65?'Path clear':(65-val)+' cm more needed');$('.roomCode').style.color=val>=65?'#185c4d':'#ad3513'};el.oninput()
}
function firstnote(){
 page('Firstnote','<div class="panel"><h3>Give the first email a reason.</h3><p>You noticed a navigation problem in a smart glasses demo. What could you offer the designer?</p><div class="options"></div><div class="ink" aria-live="polite"></div><p class="muted" style="margin-top:16px">A fictional example. Nothing is sent.</p></div>')
 let options=['A sketch','A usability test','A question']
 let ask=['I drew two alternatives that keep the next turn visible. Could I send you a one-page sketch?','I can walk the same route with your prototype and note where I lose the captions. Would a short recording help?','How did you decide when the captions should take priority over directions? I’m exploring that trade-off in a class project.']
 const set=i=>{$('.ink').textContent='Hi Alex,\n\nI noticed the captions cover the turn arrow in your smart glasses demo. '+ask[i]+'\n\nThanks,\nKelvin';document.querySelectorAll('.options button').forEach((e,j)=>e.setAttribute('aria-pressed',i===j))}
 options.forEach((s,i)=>$('.options').append(btn(s,()=>set(i))));set(0)
}
function hush(full=false){
 let line=full?'The dare says, “I only went out with him for the money.” Wow. Who writes this stuff?':'I only went out with him for the money.'
 page('Hushline','<div class="poster">'+poster(apps[3])+'<div class="dialogtext"><div class="mini">Room 7, '+(full?'original recording':'forwarded clip')+'</div><h3>'+line+'</h3></div></div><div class="panel"><p>'+(full?'She was reading a dare out loud. The edit removed exactly the words that made the sentence a quote.':'A friend forwarded this clip from the club. What did the first few seconds sound like?')+'</p><div class="options"></div></div>')
 $('.options').append(voiceButton(full?'jxfull.wav':'jxshort.wav','Listen'),btn(full?'Back to the cut':'Hear the missing context',()=>{hush(!full);$('.playline').click()}))
}
function openSample(){[offbeat,roomfold,firstnote,hush][index]()}

document.querySelectorAll('[data-demo]').forEach(b=>b.addEventListener('click',()=>{select(Number(b.dataset.demo),false);openSample()}))
window.addEventListener('pagehide',quiet)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&voice){voice.pause();voice.dispatchEvent(new Event('ended'));voice=null}})
