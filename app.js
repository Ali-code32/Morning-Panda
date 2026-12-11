(() => {
const $ = id => document.getElementById(id);
const sections = ["welcomeCard","checkinCard","messageCard","bedtimeCard"].map($);
let currentMood="happy", lastMessage={}, currentStory=0, secretClicks=0, night=false;
const panda=$("mainPanda");
const verseUrl = ref => "https://www.biblegateway.com/passage/?search="+encodeURIComponent(ref)+"&version=KJV";

function show(section){sections.forEach(s=>s.classList.add("hidden"));section.classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"});}
function applyMood(mood){
  document.querySelectorAll(".panda").forEach(p=>{
    p.classList.remove("happy","sad","tired","anxious","overwhelmed","excited","lonely","unsure","hugging","kissing","walking","sitting","waving");
    p.classList.add(mood);
  });
  const captions={happy:"Panda is smiling with you ☀️",sad:"Panda is here to sit beside you 🤍",tired:"Panda is getting sleepy too 🌙",anxious:"Panda is taking a slow breath with you 🌿",overwhelmed:"One little step at a time 🌊",excited:"Panda is celebrating with you! 🦋",lonely:"You have company here 🤍",unsure:"It's okay to take your time 🌱"};
  $("pandaCaption").textContent=captions[mood]||"Your little friend is here ♡";
}
function chooseEntry(mood){
  const arr=window.PANDA_MESSAGES[mood]||window.PANDA_MESSAGES.unsure;
  let n=Math.floor(Math.random()*arr.length);
  if(arr.length>1&&n===lastMessage[mood])n=(n+1)%arr.length;
  lastMessage[mood]=n;return arr[n];
}
function typeLine(line){
  $("pandaMessage").textContent="";$("typingIndicator").classList.add("active");
  setTimeout(()=>{
    $("typingIndicator").classList.remove("active");let i=0;
    const timer=setInterval(()=>{ $("pandaMessage").textContent+=line.charAt(i++);if(i>=line.length)clearInterval(timer);},19);
  },550);
}
function renderMessage(mood){
  currentMood=mood;const d=chooseEntry(mood);applyMood(mood);typeLine(d.line);
  $("verseText").textContent="“"+d.verse+"”";
  $("verseReference").textContent="Read "+d.ref+" in the Bible ↗";
  $("verseReference").href=verseUrl(d.ref);
  $("messageTitle").textContent=d.title;$("encouragementText").textContent=d.body;$("dailyThought").textContent=d.thought;
  $("interactionMessage").textContent="";show($("messageCard"));
}
function dailyExperience(){
  const now=new Date();const start=new Date(now.getFullYear(),0,0);
  const day=Math.floor((now-start)/86400000);
  const d=window.PANDA_DAILY[day%window.PANDA_DAILY.length];
  $("dailyGreeting").textContent=d.greeting;
  $("dailyVerseText").textContent="“"+d.verse+"”";
  $("dailyVerseLink").textContent="Read "+d.ref+" ↗";$("dailyVerseLink").href=verseUrl(d.ref);
  $("welcomeLine").textContent="Hiiii Roy! I'm your Morning Panda. I saved a little encouragement just for you!";
}
function sparkles(){
 const field=document.querySelector(".sparkle-field"),chars=["✦","✧","♡","·"];
 for(let i=0;i<24;i++){const e=document.createElement("span");e.className="sparkle";e.textContent=chars[i%chars.length];e.style.left=Math.random()*100+"%";e.style.top=Math.random()*100+"%";e.style.fontSize=(8+Math.random()*13)+"px";e.style.animationDelay=Math.random()*4+"s";field.appendChild(e);}
}
function hearts(){
 const stage=document.querySelector(".mini-panda-stage");
 for(let i=0;i<8;i++){const h=document.createElement("span");h.textContent=["♥","♡","💕"][i%3];h.className="floating-heart";h.style.left=(40+Math.random()*24)+"%";h.style.bottom="26%";h.style.setProperty("--drift",(Math.random()*110-55)+"px");h.style.animation=`heartFly ${1.1+Math.random()*.6}s ease-out forwards`;stage.appendChild(h);setTimeout(()=>h.remove(),1900);}
}
function animate(action){
  const classes=["hugging","kissing","walking","sitting","waving"];
  document.querySelectorAll(".panda").forEach(p=>{classes.forEach(c=>p.classList.remove(c));void p.offsetWidth;p.classList.add(action);});
  if(action==="hugging"){hearts();$("interactionMessage").textContent="A biiig two-arm panda hug for you, Roy. Hold it for as long as you need. 🫂";}
  if(action==="kissing"){hearts();$("interactionMessage").textContent="Mwah! A little kiss is flying all the way to you. 😘";}
  if(action==="walking"){$("interactionMessage").textContent="Panda is taking a tiny stroll around the garden. 🚶";}
  if(action==="sitting"){$("interactionMessage").textContent="Panda has found a cosy spot. Let's rest for a moment. 🧸";}
  if(action==="waving"){$("interactionMessage").textContent="Hiiii Roy! Panda is waving just for you! 👋";}
  setTimeout(()=>{document.querySelectorAll(".panda").forEach(p=>{p.classList.remove(action);});applyMood(currentMood);},1700);
}
function showNote(){
 const notes=window.PANDA_LOVE_NOTES;const n=Math.floor(Math.random()*notes.length);
 $("surpriseText").textContent=notes[n];$("surpriseModal").classList.remove("hidden");
}
function renderStory(index){
 currentStory=(index+window.PANDA_STORIES.length)%window.PANDA_STORIES.length;
 const s=window.PANDA_STORIES[currentStory];
 $("storySelect").value=String(currentStory);$("storyTitle").textContent=s.title;
 $("storyCategory").textContent=s.category.toUpperCase()+" • A LITTLE BEDTIME STORY";
 $("storyMeta").textContent="A gentle story • "+s.minutes+" min read";
 $("storyText").textContent=s.text;$("storyEnding").textContent="Sleep peacefully, Roy. You are loved. ♡";
 document.querySelectorAll(".story-choice").forEach((b,i)=>b.classList.toggle("active",i===currentStory));
}
function setupStories(){
 const select=$("storySelect"),list=$("storyList");
 window.PANDA_STORIES.forEach((s,i)=>{
   const opt=document.createElement("option");opt.value=i;opt.textContent=(i+1)+". "+s.title;select.appendChild(opt);
   const btn=document.createElement("button");btn.className="story-choice";btn.type="button";btn.textContent=(i+1)+". "+s.title;btn.addEventListener("click",()=>renderStory(i));list.appendChild(btn);
 });
 select.addEventListener("change",()=>renderStory(Number(select.value)));
 renderStory(0);
}
function openBedtime(){show($("bedtimeCard"));renderStory(currentStory);}
$("startButton").addEventListener("click",()=>show($("checkinCard")));
$("bedtimeFromWelcome").addEventListener("click",openBedtime);
$("backToWelcome").addEventListener("click",()=>show($("welcomeCard")));
$("homeLink").addEventListener("click",e=>{e.preventDefault();show($("welcomeCard"));});
$("moodGrid").addEventListener("click",e=>{const b=e.target.closest("[data-mood]");if(b)renderMessage(b.dataset.mood);});
$("chooseAgain").addEventListener("click",()=>show($("checkinCard")));
$("anotherButton").addEventListener("click",()=>renderMessage(currentMood));
$("hugButton").addEventListener("click",()=>animate("hugging"));
$("kissButton").addEventListener("click",()=>animate("kissing"));
$("surpriseButton").addEventListener("click",showNote);
$("bedtimeButton").addEventListener("click",openBedtime);
$("backFromBedtime").addEventListener("click",()=>show($("welcomeCard")));
$("randomStory").addEventListener("click",()=>renderStory(Math.floor(Math.random()*window.PANDA_STORIES.length)));
$("readAgain").addEventListener("click",()=>{renderStory(currentStory);$("storyReader").animate([{opacity:.55,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:350});});
$("closeSurprise").addEventListener("click",()=>$("surpriseModal").classList.add("hidden"));
$("anotherNote").addEventListener("click",showNote);
$("surpriseModal").addEventListener("click",e=>{if(e.target===$("surpriseModal"))$("surpriseModal").classList.add("hidden");});
$("secretHeart").addEventListener("click",showNote);
document.querySelectorAll("[data-secret='flower']").forEach(f=>f.addEventListener("click",()=>{secretClicks++;if(secretClicks>=3){secretClicks=0;showNote();}else $("welcomeLine").textContent="Psst… tap a few flowers to find a little secret. 🌸";}));
document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>animate(b.dataset.action)));
$("nightToggle").addEventListener("click",()=>{night=!night;document.body.classList.toggle("night-mode",night);$("nightToggle").textContent=night?"☀️":"🌙";$("nightToggle").title=night?"Day mode":"Night mode";});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("surpriseModal").classList.add("hidden");});
dailyExperience();setupStories();sparkles();
})();