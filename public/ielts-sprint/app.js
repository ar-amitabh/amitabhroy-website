// IELTS Sprint page script. Kept in a file because the site CSP allows scripts from this origin only.
{
const labelCells=()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}};
labelCells();
const labelObserver=new MutationObserver(labelCells);labelObserver.observe(document.body,{childList:true,subtree:true});
}
{
const mix=[["Listening",8,""],["Reading",7.5,""],["Writing",6.5,"w"],["Speaking",7,""]];
document.getElementById('mix').innerHTML=mix.map(([n,b,c])=>`<div class="bar"><span>${n}</span><div class="track"><div class="fill ${c}" style="width:${(b/9)*100}%"></div><div class="tick" style="left:${(7.5/9)*100}%"></div></div><b>${b}</b></div>`).join('');

const days=[
 ["Day 1","Find your weak spots","5.5 h",[["M",.5],["L",1],["R",1.5],["W",1.5],["S",1]],["Morning: one full Listening and one full Reading test, timed. Mark them and use the calculator above.","List every mistake by type: trap, spelling, timing, True/False/Not Given, headings.","Afternoon: one Task 2 essay in 40 minutes. Compare it with the band 6 vs 7+ table.","Evening: record 3 Part 1 answers and one Part 2. Note your top 3 speaking errors."]],
 ["Day 2","Listening and Reading method","5.5 h",[["L",1.5],["R",2],["W",1],["S",.5],["M",.5]],["Learn the 5 Listening traps. Do 2 Listening parts, stopping to check each trap.","Reading: practise the 3 TFNG questions on 2 passages. Then one passage of matching headings.","Write 3 essay introductions and 3 body paragraphs using the structure, no full essay.","Speaking recording routine. Learn 10 words."]],
 ["Day 3","Writing structure day","5.5 h",[["W",2.5],["S",1.5],["L",.5],["R",.5],["M",.5]],["Learn the band 7 templates below. Task 1: write 2 overviews for 2 different charts, then one full report in 20 minutes.","Task 2: one full essay in 40 minutes. Use the 5‑minute check.","Speaking: Part 2 practice with 4 cue cards, then 20 minutes of Part 3 questions.","Quick drill: one Listening part and one Reading passage to stay sharp."]],
 ["Day 4","Full mock test","6 h",[["L",.75],["R",1],["W",1.25],["S",.5],["M",2.5]],["Morning: full Listening, Reading and Writing in real order, no breaks, as on test day.","Afternoon: mark everything and spend 2 hours on mistakes. This review is the most important part of the week.","Evening: a mock Speaking test with a friend or by recording all 3 parts."]],
 ["Day 5","Fix the weakest skill","5 h",[["L",1],["R",1],["W",1.5],["S",1],["M",.5]],["Put an extra hour into whichever skill scored lowest on Day 4.","One more timed essay and one Task 1. Check grammar line by line.","Speaking: Part 3 answers using opinion, reason, example, other side.","Re‑read the mistake notebook and learn 10 words."]],
 ["Day 6","Light review and rest","3 h",[["L",.5],["R",.5],["W",.5],["S",.5],["M",1]],["One Listening part and one Reading passage, just to stay warm.","Read your two best essays aloud. Re‑read the word bank.","One relaxed Part 2 recording. Then stop, prepare your things and sleep early."]],
 ["Test day","Show what you know","",[],["Follow the checklist below. Trust your method; you've practised it."]]
];
document.getElementById('days').innerHTML=days.map(([d,t,h,bars,tasks],i)=>{const tot=bars.reduce((a,b)=>a+b[1],0)||1;return `<div class="day${i==6?' test':''}"><h3>${d}: ${t}<span>${h}</span></h3>${bars.length?`<div class="hrs">${bars.map(([k,v])=>`<i class="${k}" style="width:${v/tot*100}%"></i>`).join('')}</div>`:''}<ul>${tasks.map(x=>`<li>${x}</li>`).join('')}</ul></div>`}).join('');


const mc=[["16–24",3.5,6],["25–44",2.5,4.5],["45–64",1.5,3],["65+",.5,1.5]];
document.getElementById('minichart').innerHTML=mc.map(([g,a,b])=>`<div class="mrow"><span>${g}</span><div><div class="a" style="width:${a/6*100}%">${a}</div><div class="b" style="width:${b/6*100}%">${b}</div></div></div>`).join('');
const ideas=[
["Education","Should university be free?","Opens higher education to talented students from poorer families.","Costs taxpayers a great deal and may lower the value people place on a degree."],
["Technology","Has technology made life better?","Faster communication and easy access to services such as online banking.","Screen addiction and less face‑to‑face contact."],
["Environment","Who should protect the environment, governments or individuals?","Only laws and investment can change how industry and energy work.","Everyday choices, like using less plastic, add up and push companies to change."],
["Health","Should junk food be taxed?","Higher prices reduce consumption and can fund health care.","It hits poorer families hardest; education may work better."],
["Work","Is working from home a good thing?","No commute and more flexible time with family.","Isolation and weaker teamwork."],
["Cities","Should cars be banned from city centres?","Cleaner air and safer streets for walking and cycling.","Harder for older or disabled people and for deliveries."],
["Crime","Prison or rehabilitation?","Education and job training reduce reoffending.","Prison protects the public and punishes serious crimes."],
["Globalisation","Is globalisation harming local culture?","The same brands and films everywhere can push out local traditions.","People can now share and promote their own culture worldwide."],
["Tourism","Is mass tourism good for a country?","Creates jobs and brings in foreign income.","Pollution, crowding and higher prices for local people."],
["Government spending","Arts or public services?","Health and transport meet people's basic needs first.","Museums and festivals build identity and attract visitors."]];
document.getElementById('ideas').innerHTML=ideas.map(([t,q,f,a])=>`<div class="box"><h3>${t}</h3><p><i>${q}</i></p><p><b>One side:</b> ${f}</p><p><b>Other side:</b> ${a}</p></div>`).join('');
{
const cues=[
["Describe a skill you learned that took a long time.","what the skill is","when and how you learned it","what was difficult","and explain how you feel about it now."],
["Describe a person who has helped you with your studies or work.","who this person is","how you know them","what they did to help","and explain why their help mattered to you."],
["Describe a time you had to wait for something important.","what you were waiting for","how long you waited","what you did while waiting","and explain how you felt when it finally happened."],
["Describe a useful app on your phone.","what the app is","how you found it","how often you use it","and explain why it is useful to you."],
["Describe a book or film that changed how you think.","what it was","when you read or watched it","what it was about","and explain how it changed your thinking."],
["Describe a time you helped someone.","who you helped","what the situation was","what you did","and explain how you felt afterwards."],
["Describe a goal you hope to achieve in the next five years.","what the goal is","why you chose it","what you are doing to reach it","and explain how your life would change."],
["Describe a traditional festival in your country.","what the festival is","when it happens","what people do","and explain why it is important to people."],
["Describe a time you were very busy.","when it was","why you were busy","what you had to do","and explain how you managed."],
["Describe a piece of advice you received.","who gave it to you","what the advice was","whether you followed it","and explain why it was useful or not."]];
const essays=[
["Agree or disagree","Some people think all young people should do a year of unpaid community work before starting university. To what extent do you agree or disagree?"],
["Discuss both views","Some believe children learn most at school, while others think parents play a more important role. Discuss both views and give your opinion."],
["Advantages and disadvantages","More people are choosing to shop online rather than in stores. Do the advantages of this outweigh the disadvantages?"],
["Problem and solution","Traffic congestion is getting worse in many cities. What are the causes, and what can be done to solve this problem?"],
["Two questions","Many people now work longer hours than in the past. Why is this happening? Is it a positive or negative development?"],
["Agree or disagree","Museums and art galleries should be free for everyone. To what extent do you agree or disagree?"],
["Discuss both views","Some people think longer prison sentences are the best way to reduce crime. Others believe there are better ways. Discuss both views and give your opinion."],
["Advantages and disadvantages","In some countries, young adults are living with their parents for longer. What are the advantages and disadvantages of this?"],
["Problem and solution","More children today are overweight than in the past. What are the main reasons, and what can be done?"],
["Two questions","People are spending less time reading books. Why is this? Is it a problem?"],
["Agree or disagree","Technology has made it unnecessary for students to memorise information. To what extent do you agree or disagree?"],
["Discuss both views","Some say international tourism brings people from different cultures closer together, while others say it damages local cultures. Discuss both views and give your opinion."]];
const t1=["Describe a line graph of how three types of energy were used in one country over 30 years.","Describe a bar chart comparing how much time men and women spend on five daily activities.","Describe two pie charts showing how a family's spending changed between 2000 and 2020.","Describe a process diagram showing how rainwater is collected and cleaned for drinking.","Describe two maps showing how a town centre changed over 20 years."];
const rp=["Use a passage from the British Council free practice tests in the resources list.","Pick one passage from a Cambridge IELTS practice book and time it here."];
const modes={s2:{steps:[["Plan",60],["Talk",120]],type:"Cue card"},w2:{steps:[["Write",2400]],type:""},w1:{steps:[["Write",1200]],type:"Task 1"},rp:{steps:[["Read",1200]],type:"Reading"}};
const $=i=>document.getElementById(i);
const pick=a=>a[Math.floor(Math.random()*a.length)];
let mode='s2',step=0,left=60,tid=null;
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const total=()=>modes[mode].steps[step][1];
const draw=()=>{$('ttime').textContent=fmt(left);$('tphase').textContent=tid?modes[mode].steps[step][0]+(modes[mode].steps.length>1?` (step ${step+1} of ${modes[mode].steps.length})`:''):(left===0?'Time is up':'Ready');$('tfill').style.width=(100-left/total()*100)+'%';$('tgo').textContent=tid?'Pause':'Start'};
const newQ=()=>{let html='',type=modes[mode].type;
 if(mode==='s2'){const c=pick(cues);html=`<p><b>${c[0]}</b></p><p>You should say:</p><ul>${c.slice(1,4).map(x=>`<li>${x}</li>`).join('')}</ul><p>${c[4]}</p>`}
 else if(mode==='w2'){const e=pick(essays);type=e[0];html=`<p>${e[1]}</p><p class="note">Write at least 250 words. Plan for 5 minutes first.</p>`}
 else if(mode==='w1'){html=`<p>${pick(t1)}</p><p class="note">Find a chart like this in a practice test. Write at least 150 words with a clear overview.</p>`}
 else html=`<p>${pick(rp)}</p><p class="note">Aim to finish every question in time with no more than 2 mistakes.</p>`;
 $('ttype').textContent=type;$('tq').innerHTML=html};
const stop=()=>{clearInterval(tid);tid=null};
const reset=()=>{stop();step=0;left=total();draw()};
const tick=()=>{left--;if(left<=0){if(step<modes[mode].steps.length-1){step++;left=total()}else{left=0;stop()}}draw()};
$('tmode').addEventListener('change',e=>{mode=e.target.value;reset();newQ()});
$('tnew').addEventListener('click',()=>{newQ();reset()});
$('treset').addEventListener('click',reset);
$('tgo').addEventListener('click',()=>{if(tid){stop();draw()}else{if(left===0)reset();tid=setInterval(tick,1000);draw()}});
mode=$('tmode').value;reset();newQ();

const tf=[["The first festival was organised to raise money for a library.","True","The text says the walk was to raise money for a new library."],
["More than 100 people joined the first walk.","False","Fewer than a hundred took part: the opposite."],
["The school still runs the festival today.","False","It is now run by a local charity rather than the school."],
["Visitor numbers have risen every year since 1972.","Not Given","The text gives today's number, not the trend for every year."],
["The date changed to avoid traffic problems on weekdays.","True","It moved to Saturday to reduce traffic on working days."],
["Plastic lanterns are cheaper than paper ones.","Not Given","The reason given is fire safety; cost is never mentioned."]];
const done={};
const tfDraw=()=>{$('tfng').innerHTML=tf.map(([q,a,why],i)=>`<div class="tfq"><p>${i+1}. ${q}</p><div class="tfb">${["True","False","Not Given"].map(o=>`<button type="button" data-i="${i}" data-o="${o}" class="${done[i]?(o===a?'right':(done[i]===o?'wrong':'')):''}" ${done[i]?'disabled':''}>${o}</button>`).join('')}</div>${done[i]?`<p class="note">${done[i]===a?'Correct.':'Answer: '+a+'.'} ${why}</p>`:''}</div>`).join('');
 const n=Object.keys(done).length,c=Object.entries(done).filter(([i,o])=>tf[i][1]===o).length;$('tfscore').textContent=n?`${c} of ${n} correct`+(n===tf.length?(c===tf.length?'. Perfect.':'. Read the reasons above and try the method again.'):''):''};
$('tfng').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;done[b.dataset.i]=b.dataset.o;tfDraw()});
tfDraw();

const spot=[["The number of students have increased.","The number of students <b>has</b> increased. (\"The number\" is singular.)"],
["She is good in mathematics.","She is good <b>at</b> mathematics."],
["I am agree with this view.","I agree with this view."],
["Children should be taught how to managing money.","Children should be taught how to <b>manage</b> money."],
["This problem can be solve by better planning.","This problem can be <b>solved</b> by better planning."],
["Many people prefer to live in city because of jobs.","Many people prefer to live in <b>cities</b> (or <b>the city</b>) because of jobs."],
["The government should spend more money for education.","The government should spend more money <b>on</b> education."],
["Even the internet is useful, it has drawbacks.","<b>Even though</b> the internet is useful, it has drawbacks."]];
$('spot').innerHTML=spot.map(([w,r],i)=>`<div class="box"><p>${i+1}. ${w}</p><button type="button" class="reveal" data-i="${i}">Check</button><p class="ans" id="sp${i}" hidden>${r}</p></div>`).join('');
$('spot').addEventListener('click',e=>{const b=e.target.closest('.reveal');if(!b)return;const p=$('sp'+b.dataset.i);p.hidden=!p.hidden;b.textContent=p.hidden?'Check':'Hide'});

}
{
const $=i=>document.getElementById(i);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const TTS='speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
if(!TTS)$('ttsnote').hidden=false;
let voices=[];
const loadV=()=>{try{const v=speechSynthesis.getVoices();voices=v.filter(x=>/^en[-_]GB/i.test(x.lang)).concat(v.filter(x=>/^en/i.test(x.lang)&&!/^en[-_]GB/i.test(x.lang)))}catch(e){}};
if(TTS){loadV();try{speechSynthesis.onvoiceschanged=loadV}catch(e){}}
const say=(lines,rate)=>{if(!TTS){$('ttsnote').hidden=false;return}
 try{speechSynthesis.cancel();for(const[who,text]of lines){const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=rate;
  const v=voices.length>1?voices[who%voices.length]:voices[0];if(v)u.voice=v;if(voices.length<2)u.pitch=who?0.8:1.15;speechSynthesis.speak(u)}}catch(e){$('ttsnote').hidden=false}};
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const ord=n=>{const w=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth','thirteenth','fourteenth','fifteenth','sixteenth','seventeenth','eighteenth','nineteenth','twentieth'];return n<=20?w[n]:n<30?'twenty-'+w[n-20]:n==30?'thirtieth':'thirty-first'};
const spellOut=w=>{const L=w.toUpperCase().split('');const out=[];for(let i=0;i<L.length;i++){if(L[i]===L[i+1]){out.push('double '+L[i]);i++}else out.push(L[i])}return out.join(', ')};
const digitsOut=d=>{const out=[];for(let i=0;i<d.length;i++){const w=d[i]==='0'?'oh':d[i];if(d[i]===d[i+1]){out.push('double '+w);i++}else out.push(w)}return out.join(' ')};
const NAMES=['Whitfield','Mackenzie','Harrington','Jarvis','Gallagher','Pemberton','Ashworth','Fitzgerald','Okafor','Quayle','Yardley','Hollis','Bayliss','Thornbury','Kettering'];
const PAIRS=[13,30,14,40,15,50,16,60,17,70,18,80,19,90];
const normDate=s=>{s=s.trim().toLowerCase().replace(/(\d+)(st|nd|rd|th)/,'$1');const d=(s.match(/\d+/)||[])[0];const m=MONTHS.find(x=>new RegExp('\\b'+x.toLowerCase()+'\\b').test(s));return d&&m?`${+d} ${m}`:null};
let cur=null,dok=0,dtot=0;
const gen=()=>{const m=$('dmode').value;
 if(m==='tt'){const n=pick(PAIRS);const ctx=pick([["The bus leaves from platform "," this afternoon."],["Please turn to page ",", near the end of the chapter."],["The tour group has "," people in it."],["The room number is ",", on the ground floor."]]);cur={say:ctx[0]+n+ctx[1],ans:String(n),show:String(n),hint:'Type the number'};}
 if(m==='ph'){let d='0'+ri(1,9)+Array.from({length:8},()=>ri(0,9)).join('');if(Math.random()<.6){const i=ri(2,8);d=d.slice(0,i)+d[i]+d.slice(i+1)};d=d.slice(0,10);cur={say:'My phone number is '+digitsOut(d)+'.',ans:d,show:d,hint:'Type the digits only'};}
 if(m==='sp'){const n=pick(NAMES);cur={say:`My surname is ${n}. That's ${spellOut(n)}.`,ans:n.toLowerCase(),show:n,hint:'Type the surname'};}
 if(m==='dt'){const d=ri(1,31),mo=pick(MONTHS);const dd=Math.min(d,28);cur={say:`The course starts on the ${ord(dd)} of ${mo}.`,ans:`${dd} ${mo}`,show:`${dd} ${mo}`,hint:'For example: 5 April'};}
 if(m==='pr'){const p=ri(2,99),c=pick([0,25,50,75,99,30,15]);cur={say:c?`It costs ${p} pounds ${c}.`:`It costs ${p} pounds.`,ans:(p+c/100).toFixed(2),show:'£'+(p+c/100).toFixed(2),hint:'For example: 12.50'};}
 $('dans').value='';$('dres').textContent='';$('dans').placeholder=cur.hint};
const dcheck=()=>{if(!cur)return;const v=$('dans').value.trim();if(!v){$('dres').textContent='Type an answer first.';return}
 const m=$('dmode').value;let ok=false;
 if(m==='ph')ok=v.replace(/[\s-]/g,'')===cur.ans;
 else if(m==='pr')ok=(parseFloat(v.replace(/[£\s,]/g,''))||-1).toFixed(2)===cur.ans;
 else if(m==='dt')ok=normDate(v)===cur.ans;
 else ok=v.toLowerCase()===cur.ans;
 dtot++;if(ok)dok++;$('dscore').textContent=`${dok} of ${dtot}`;
 $('dres').innerHTML=ok?'<b class="good">Correct.</b> Press Next for another.':`<b class="bad">Not quite.</b> The answer was <b>${esc(cur.show)}</b>. You heard: "${esc(cur.say)}"`};
$('dplay').addEventListener('click',()=>{if(!cur)gen();say([[0,cur.say]],+$('drate').value)});
$('dnext').addEventListener('click',()=>{gen();say([[0,cur.say]],+$('drate').value)});
$('dcheck').addEventListener('click',dcheck);
$('dans').addEventListener('keydown',e=>{if(e.key==='Enter')dcheck()});
$('dmode').addEventListener('change',()=>{gen()});
gen();

const conv=[[0,"Good morning, Riverside Community Centre. How can I help?"],[1,"Hi. I'd like to book a place on the beginners' photography course."],[0,"Of course. Can I take your name?"],[1,"Yes, it's Daniel Fairbrook. That's F, A, I, R, B, R, double O, K."],[0,"Thank you. And a contact number?"],[1,"It's oh seven nine double four, two six one, three eight five."],[0,"Lovely. The course runs on Tuesday evenings, from seven to nine."],[1,"Oh, actually, I work late on Tuesdays. Is there another group?"],[0,"Yes, there's also a Thursday group at the same time."],[1,"Thursday is perfect, thanks."],[0,"The fee is forty-five pounds, but students pay thirty-five."],[1,"I'm a student, so that's great."],[0,"Please bring your own camera. We'll give you a notebook on the first night."],[1,"And when does it start?"],[0,"The first class is on the fourteenth of January."]];
$('ftrans').innerHTML=conv.map(([w,t])=>`<p><b>${w?'Caller':'Receptionist'}:</b> ${esc(t)}</p>`).join('');
const fans=[["f1",v=>v.toLowerCase()==='fairbrook',"Fairbrook (double O)"],["f2",v=>v.replace(/[\s-]/g,'')==='07944261385',"07944261385"],["f3",v=>v.toLowerCase()==='thursday',"Thursday (Tuesday was the trap)"],["f4",v=>parseFloat(v.replace(/[£\s]/g,''))===35,"35 (the student price)"],["f5",v=>v.toLowerCase()==='camera',"camera (the notebook is given to you)"],["f6",v=>normDate(v)==='14 January',"14 January"]];
$('fplay').addEventListener('click',()=>say(conv,1));
$('fstop').addEventListener('click',()=>{try{speechSynthesis.cancel()}catch(e){}});
$('fcheck').addEventListener('click',()=>{let c=0;$('fres').innerHTML='<ul class="trap">'+fans.map(([id,f,a],i)=>{const v=$(id).value.trim();const ok=!!v&&f(v);if(ok)c++;return `<li>${i+1}. ${ok?'<b class="good">Correct</b>':'<b class="bad">Answer:</b> '+esc(a)}</li>`}).join('')+`</ul><p class="out">${c} of 6</p>`});

const romans=['i','ii','iii','iv','v','vi'];
$('rhead').innerHTML=['A','B','C','D'].map((p,i)=>`<label for="rh${i}">${i+1}. Paragraph ${p}</label><select id="rh${i}"><option value="">Choose</option>${romans.map(r=>`<option value="${r}">${r}</option>`).join('')}</select>`).join('');
const comp=[["The soil and plants on a roof work as ______, keeping buildings cooler.","insulation"],["Plants take in ______ that might otherwise overload drains.","rainwater"],["Older buildings may need structural ______ before a garden is added.","reinforcement"],["Some cities offer ______ to developers who include green roofs.","tax reductions"]];
$('rcomp').innerHTML=comp.map(([q],i)=>`<label for="rc${i}">${i+5}. ${q}</label><input id="rc${i}" autocomplete="off" spellcheck="false">`).join('');
const mcq=[["9. According to paragraph C, carrying equipment upstairs is especially tiring when",["the garden is very large","there is no lift","the crops are heavy","it has been raining"],1],["10. The writer suggests that in the future rooftop farming will probably",["disappear from most cities","replace supermarkets","become a normal part of city life","remain a fashionable hobby"],2]];
$('rmc').innerHTML=mcq.map(([q,o],i)=>`<fieldset class="mcq"><legend>${q}</legend>${o.map((x,j)=>`<label class="opt"><input type="radio" name="rm${i}" id="rm${i}${j}" value="${j}"> ${'ABCD'[j]}. ${x}</label>`).join('')}</fieldset>`).join('');
const hk=['ii','iii','i','v'],why=["A describes rapid spread to thousands of sites.","B is about insulation, cooling and rainwater.","C explains weight, cost and access problems, and projects being abandoned.","D is about designing new buildings with gardens from the start."];
$('rcheck').addEventListener('click',()=>{let c=0;const rows=[];
 hk.forEach((k,i)=>{const ok=$('rh'+i).value===k;if(ok)c++;rows.push(`${i+1}. ${ok?'<b class="good">Correct</b>':'<b class="bad">Answer: '+k+'</b>'} ${why[i]}`)});
 comp.forEach(([q,a],i)=>{const v=$('rc'+i).value.trim().toLowerCase().replace(/\s+/g,' ');const ok=v===a;if(ok)c++;rows.push(`${i+5}. ${ok?'<b class="good">Correct</b>':'<b class="bad">Answer: '+a+'</b>'}${!ok&&a.endsWith('s')&&v===a.slice(0,-1)?' (the plural s matters)':''}`)});
 mcq.forEach(([q,o,a],i)=>{const s=document.querySelector(`input[name="rm${i}"]:checked`);const ok=s&&+s.value===a;if(ok)c++;rows.push(`${i+9}. ${ok?'<b class="good">Correct</b>':'<b class="bad">Answer: '+'ABCD'[a]+'</b>'}`)});
 const band=c>=9?'Excellent: band 8 territory if you keep this up.':c>=7?'Good: this is band 7 to 7.5 level.':'Read the explanations, then find each answer in the text.';
 $('rres').innerHTML=`<p class="out">${c} of 10</p><p>${band}</p><ul class="trap">${rows.map(r=>`<li>${r}</li>`).join('')}</ul>`});

const PP=[["increase","rise, grow, go up"],["decrease","decline, drop, fall"],["important","significant, crucial, vital"],["cause","lead to, result in, trigger"],["because of","due to, owing to, as a result of"],["problem","issue, difficulty, challenge"],["benefit","advantage, upside, gain"],["difficult","challenging, demanding, tough"],["cheap","inexpensive, affordable, low-cost"],["expensive","costly, pricey, high-cost"],["start","launch, introduce, set up"],["stop","end, abolish, phase out"],["show","reveal, demonstrate, indicate"],["research","study, investigation, survey"],["expert","specialist, researcher, authority"],["worldwide","global, international"],["enough","sufficient, adequate"],["similar","alike, comparable"],["change","alter, modify, shift"],["prevent","avoid, stop, reduce the risk of"],["help","assist, aid, support"],["job","occupation, profession, career"],["fast","rapid, swift, quick"],["rare","uncommon, scarce, unusual"],["build","construct, develop, erect"],["old people","the elderly, senior citizens"],["children","youngsters, young people, minors"],["most","the majority of"],["a few","a small number of, a minority of"],["about","approximately, roughly, around"]];
$('pairs').innerHTML=PP.map(([a,b])=>`<p><b>${a}</b> → ${b}</p>`).join('');

}
{
const X={
xpL:[["Use the time before each part to read the questions; underline key nouns and verbs and predict the kind of answer.","BC"],
["Follow the meaning, not matching words: speakers change their minds and use negatives.","BC"],
["Go over the word limit and the answer is wrong, even if the meaning is right.","BC"],
["Spelling counts but capital letters don't. Write plurals as plurals and add currency signs where needed.","BC"],
["Aim for every question in Parts 1 and 2. Careless slips on the easy parts cost the most.","BC"],
["Matching: read the options first, because they may not follow the recording's order, and hear the whole item before choosing.","BC"],
["Multiple choice: cross out wrong options, and don't choose one just because it repeats words you heard.","BC"],
["Table completion: listen to the whole section; extra details are often there to distract you.","BC"],
["Map questions: quick sketches and notes help you follow the directions.","BC"],
["Train your ear with British, Australian, North American and New Zealand accents: podcasts, radio, lectures.","BC"],
["Practise staying focused for the full 30 minutes, under test conditions.","BC"],
["On paper, use the 10 minutes at the end to copy answers carefully and check each number lines up.","BC"],
["Band 7 is roughly 30–32 correct; aim for 32–34 to reach 7.5.","IDP"]],
xpR:[["Learn every question type before test day.","IDP"],
["Look over the whole test first and start with what you find easiest. Every question is worth one mark.","IDP"],
["Use three speeds: skim for the main idea, scan for names, dates and numbers, and read slowly only where the answer is.","IDP"],
["Underline key words, names and numbers in questions and text, and make tiny margin notes.","BC, IDP"],
["Write answers on the answer sheet as you go: there is no extra transfer time.","BC"],
["Mark a hard question, move on, and come back if time allows.","IDP"],
["Questions usually get harder through the test, so protect your time for the last passage.","BC"],
["You need no special knowledge: every answer is in the text. Use the glossary for technical words.","BC"],
["No means the text says the opposite; Not Given means the text has no information on it.","BC"],
["Answer words come from the passage. Copy them exactly and check the spelling.","BC"],
["Don't overthink or read extra meaning into a question.","BC"],
["Read something in English every day and sum up each paragraph in one sentence. This trains matching headings.","IDP"],
["Band 7 is roughly 30–33 correct; aim for 33–34 to reach 7.5.","IDP"]],
xpW:[["Answer every part of the question. Examiners check each point.","IDP, Examiner"],
["Take one clear position and keep it. Switching sides to sound neutral weakens the essay.","IDP"],
["Give each paragraph one central idea, and make sure it makes sense on its own.","IDP, BC"],
["Answer directly, then expand with specific details: who, where, when and a real example.","IDP"],
["Avoid vague, general statements.","IDP"],
["Use complex structures such as conditionals, relative clauses and cause and effect, but only where they are natural and correct.","IDP"],
["Find your top 5 repeated grammar mistakes and look for them every time you check.","IDP, BC"],
["Linking words help, but examiners notice when they are overused.","Examiner, IDP"],
["Only use words and structures you fully understand.","Examiner"],
["Task 2 at about 260–290 words is enough. Longer essays take more time and usually contain more mistakes.","Examiner"],
["Always plan for a few minutes. One suggested split: 10 planning, 15 Task 1, 30 Task 2, 5 checking.","BC"],
["Don't memorise model answers; they won't fit your question.","BC, IDP"],
["A complete answer beats a perfect half‑finished one.","BC"],
["Avoid informal language, and don't repeat the same idea in different words.","BC"],
["Read band 7, 8 and 9 sample answers with the band descriptors next to them.","IDP"],
["Get feedback from a teacher or strong writer instead of practising alone.","IDP"]],
xpS:[["Part 1: give 2–3 full sentences, never just yes or no.","BC"],
["Extend every answer with why, how or an example, without waiting to be asked.","IDP"],
["Part 2: write key words, not sentences, in time order: who, when, where, what happened, why it mattered.","BC"],
["Part 2: use the tense the card asks for. In any answer, start with the question's tense, then move to others.","IDP"],
["Keep talking until the examiner stops you. An interruption only means time is up.","Examiner, IDP"],
["Part 3: give reasoned arguments with linking phrases, not only personal stories.","BC"],
["Don't memorise answers. Examiners are trained to notice and will change the question.","BC, IDP"],
["Don't repeat the examiner's exact words; say it your way.","IDP"],
["Need time to think? Use a short phrase like \"Let me think about that\", not \"umm\", \"like\" or \"you know\".","IDP, BC"],
["Vary how you give opinions; the phrase bank below helps.","BC"],
["Simple words used correctly beat big words you're unsure of. For 7+, add a few less common words you know well.","IDP"],
["Your accent is fine. Work on clear sounds, word stress and varied intonation so you don't sound flat.","BC, IDP"],
["Speak at a natural pace and say numbers like 13 and 30 clearly.","IDP"],
["Don't know the topic? Say so briefly, then talk about what you do know.","Examiner, IDP"],
["Correct yourself now and then. It shows control.","IDP"],
["Real examples from your life are easiest to talk about.","IDP"],
["Smile and imagine you're chatting with a friend. You're marked on your English, not your opinions.","IDP"],
["Record answers, listen for how clearly you communicate, then record again.","BC, IDP"]]};
for(const k in X){const el=document.getElementById(k);if(el)el.innerHTML=X[k].map(([t,s])=>`<li>${t} <span class="lbl">${s}</span></li>`).join('')}

}
{
const NEWS=[
["3 May 2023","Writing marking criteria reviewed","IELTS published its reviewed Writing band descriptors and key assessment criteria. They are the ones summarised in this guide."],
["Jul 2024","Faster computer results","IELTS said most computer test results are now issued within about two days."],
["31 Jan 2026","Paper test ends in Bangladesh","IDP Bangladesh stopped offering IELTS on paper after this date. Tests there are now taken on computer."],
["5 Mar 2026","Paper IELTS retired worldwide","From mid‑2026 all IELTS tests are delivered on computer, with dates varying by country. In selected countries you can choose to handwrite only the Writing part. What is tested and how it is scored stay the same, and older paper results stay valid for the usual two years."],
["17 Mar 2026","UK immigration test tender","The IELTS partners chose not to bid for the UK Home Office's planned new remote immigration test. This only matters for UK visas; IELTS said it will support any transition."],
["15 Jul 2026","New‑look Test Report Forms","Result forms now carry the Ofqual logo and qualification title. Older forms stay valid, and results from June 2024 to 14 July 2026 can get an updated form for free without changing their validity."],
["Now","One Skill Retake","At centres that offer it, you can retake one skill (Listening, Reading, Writing or Speaking) within 60 days, once per test. You get a new result form and choose which one to use. If you wrote on paper, the Writing retake must also be on paper."]];
document.getElementById('newsList').innerHTML=NEWS.map(([d,t,x])=>`<div class="tli"><div class="tld">${d}</div><div><b>${t}</b><p>${x}</p></div></div>`).join('');

}
const bands=[];for(let b=4;b<=9;b+=.5)bands.push(b);
for(const id of['wb','sb']){const s=document.getElementById(id);s.innerHTML='<option value="">Pick</option>'+bands.map(b=>`<option value="${b}">${b.toFixed(1)}</option>`).join('');}
const L=[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[0,3.5]];
const R=[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[0,3.5]];
const conv=(t,n)=>{for(const[r,b]of t)if(n>=r)return b};
const round=a=>{const f=a-Math.floor(a);return Math.floor(a)+(f<.25?0:f<.75?.5:1)};
const out=document.getElementById('out');
const calc=()=>{const v=id=>document.getElementById(id).value;const parts=[];let bs=[];
 const l=v('lraw'),r=v('rraw'),w=v('wb'),s=v('sb');
 if(l!==''){const b=conv(L,Math.max(0,Math.min(40,+l)));parts.push(`Listening ≈ ${b}`);bs.push(b)}
 if(r!==''){const b=conv(R,Math.max(0,Math.min(40,+r)));parts.push(`Reading ≈ ${b}`);bs.push(b)}
 if(w!==''){bs.push(+w)}if(s!==''){bs.push(+s)}
 if(!parts.length&&bs.length<4){out.textContent='Fill in your numbers to see your bands.';return}
 let html=parts.join(' · ');
 if(bs.length==4){const avg=bs.reduce((a,b)=>a+b,0)/4;html+=`<br>Overall: <b>${round(avg).toFixed(1)}</b> <span class="note">(average ${avg.toFixed(3).replace(/0+$/,'').replace(/\.$/,'')})</span>`}
 else html+=`<br><span class="note">Add Writing and Speaking to see your overall band.</span>`;
 out.innerHTML=html};
for(const id of['lraw','rraw','wb','sb'])document.getElementById(id).addEventListener('input',calc);
calc();

const K='ielts-sprint-tracker-v1';let st={};try{st=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
const cols=[['l','number'],['r','number'],['w','checkbox'],['s','checkbox'],['m','checkbox'],['v','checkbox']];
const tb=document.querySelector('#trk tbody');
tb.innerHTML=[1,2,3,4,5,6].map(d=>`<tr><td>Day ${d}</td>${cols.map(([c,t])=>`<td><input id="t${d}${c}" type="${t}" ${t=='number'?'min="0" max="40" inputmode="numeric"':''} aria-label="Day ${d} ${c}"></td>`).join('')}</tr>`).join('');
for(const e of tb.querySelectorAll('input')){if(e.id in st){if(e.type=='checkbox')e.checked=!!st[e.id];else e.value=st[e.id]}
 e.addEventListener('input',()=>{st[e.id]=e.type=='checkbox'?e.checked:e.value;try{localStorage.setItem(K,JSON.stringify(st))}catch(x){}})}
}
