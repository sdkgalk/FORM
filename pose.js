/* ================= 幾何工具(AI 動作評分用) ================= */
function angleAt(a,b,c){if(!a||!b||!c)return null;const abx=a.x-b.x,aby=a.y-b.y,cbx=c.x-b.x,cby=c.y-b.y;
  const m1=Math.hypot(abx,aby),m2=Math.hypot(cbx,cby);if(!m1||!m2)return null;
  let cv=(abx*cbx+aby*cby)/(m1*m2);cv=Math.max(-1,Math.min(1,cv));return Math.acos(cv)*180/Math.PI;}
function mid(a,b){return(a&&b)?{x:(a.x+b.x)/2,y:(a.y+b.y)/2}:null;}
function avg(a,b){if(a==null)return b;if(b==null)return a;return(a+b)/2;}
function leanFromVertical(t,b){if(!t||!b)return null;return Math.atan2(Math.abs(t.x-b.x),Math.abs(t.y-b.y))*180/Math.PI;}
function kneeAngle(k){return avg(angleAt(k.leftHip,k.leftKnee,k.leftAnkle),angleAt(k.rightHip,k.rightKnee,k.rightAnkle));}
function elbowAngle(k){return avg(angleAt(k.leftShoulder,k.leftElbow,k.leftWrist),angleAt(k.rightShoulder,k.rightElbow,k.rightWrist));}
function shoulderAbduction(k){return avg(angleAt(k.leftHip,k.leftShoulder,k.leftElbow),angleAt(k.rightHip,k.rightShoulder,k.rightElbow));}
function torsoLean(k){return leanFromVertical(mid(k.leftShoulder,k.rightShoulder),mid(k.leftHip,k.rightHip));}
function bodyLine(k){return angleAt(mid(k.leftShoulder,k.rightShoulder),mid(k.leftHip,k.rightHip),mid(k.leftAnkle,k.rightAnkle));}
function torsoLength(k){const s=mid(k.leftShoulder,k.rightShoulder),h=mid(k.leftHip,k.rightHip);return(s&&h)?Math.hypot(s.x-h.x,s.y-h.y):null;}
function frontKneeAngle(k){const l=angleAt(k.leftHip,k.leftKnee,k.leftAnkle),r=angleAt(k.rightHip,k.rightKnee,k.rightAnkle);
  if(l==null)return r;if(r==null)return l;return Math.min(l,r);}

/* ================= AI 可偵測動作設定檔 ================= */
const EXERCISES={
  squat:{name:'深蹲',en:'Squat',mode:'flex',desc:'膝關節角度 ・ 深度 ・ 膝蓋內夾 ・ 軀幹前傾',setup:'正面面向鏡頭,全身入鏡',
    angleFn:kneeAngle,angleLabel:'膝關節角度',enter:150,exit:158,target:100,depthFault:{id:'depth',name:'深度不足'},
    need:['leftHip','rightHip','leftKnee','rightKnee','leftAnkle','rightAnkle','leftShoulder','rightShoulder'],
    checks:[{id:'knee',name:'膝蓋內夾',level:'bad',msg:'⚠️ 膝蓋內夾,膝蓋對準腳尖',
        test:k=>{const kw=Math.abs(k.leftKnee.x-k.rightKnee.x),aw=Math.abs(k.leftAnkle.x-k.rightAnkle.x);return aw>10&&(kw/aw)<0.62;}},
      {id:'lean',name:'上半身前傾過度',level:'warn',msg:'⚠️ 上半身過度前傾,挺胸',test:k=>{const t=torsoLean(k);return t!=null&&t>38;}}],
    cue:'下降中…膝蓋外推、挺胸'},
  pushup:{name:'伏地挺身',en:'Push-up',mode:'flex',desc:'手肘角度 ・ 下降深度 ・ 核心是否塌腰',setup:'側面對鏡頭,全身入鏡',
    angleFn:elbowAngle,angleLabel:'手肘角度',enter:150,exit:160,target:95,depthFault:{id:'depth',name:'下降深度不足'},
    need:['leftShoulder','rightShoulder','leftElbow','rightElbow','leftWrist','rightWrist','leftHip','rightHip','leftAnkle','rightAnkle'],
    checks:[{id:'body',name:'身體未成直線',level:'bad',msg:'⚠️ 核心收緊,身體保持一直線',test:k=>{const b=bodyLine(k);return b!=null&&b<162;}}],
    cue:'下降中…手肘約45度,核心收緊'},
  curl:{name:'二頭彎舉',en:'Bicep Curl',mode:'flex',desc:'手肘角度 ・ 收縮幅度 ・ 手肘位移 ・ 身體借力',setup:'正面面向鏡頭,上半身入鏡',
    angleFn:elbowAngle,angleLabel:'手肘角度',enter:150,exit:160,target:55,depthFault:{id:'depth',name:'收縮幅度不足'},
    need:['leftShoulder','rightShoulder','leftElbow','rightElbow','leftWrist','rightWrist','leftHip','rightHip'],
    checks:[{id:'drift',name:'手肘離開身體',level:'warn',msg:'⚠️ 手肘固定在身側',
        test:k=>{const tl=torsoLength(k);if(!tl)return false;return Math.max(Math.abs(k.leftElbow.x-k.leftShoulder.x),Math.abs(k.rightElbow.x-k.rightShoulder.x))/tl>0.42;}},
      {id:'swing',name:'身體搖晃借力',level:'bad',msg:'⚠️ 身體擺動借力,穩住軀幹',test:k=>{const t=torsoLean(k);return t!=null&&t>22;}}],
    cue:'上舉中…手肘固定,避免擺動'},
  press:{name:'肩推',en:'Shoulder Press',mode:'ext',desc:'手肘角度 ・ 是否推直 ・ 身體是否後仰',setup:'正面面向鏡頭,上半身入鏡',
    angleFn:elbowAngle,angleLabel:'手肘角度',enter:120,exit:105,target:160,depthFault:{id:'depth',name:'未完全推直'},
    need:['leftShoulder','rightShoulder','leftElbow','rightElbow','leftWrist','rightWrist','leftHip','rightHip'],
    checks:[{id:'arch',name:'身體後仰借力',level:'bad',msg:'⚠️ 身體後仰,收緊核心站直',test:k=>{const t=torsoLean(k);return t!=null&&t>20;}}],
    cue:'上推中…推到手臂完全伸直'},
  lateral:{name:'側平舉',en:'Lateral Raise',mode:'ext',desc:'肩外展角度 ・ 高度是否到位 ・ 是否聳肩',setup:'正面面向鏡頭,上半身入鏡',
    angleFn:shoulderAbduction,angleLabel:'肩外展角度',enter:40,exit:28,target:78,depthFault:{id:'depth',name:'舉起高度不足'},
    need:['leftShoulder','rightShoulder','leftElbow','rightElbow','leftHip','rightHip'],
    checks:[{id:'high',name:'舉過高/聳肩',level:'warn',msg:'⚠️ 舉太高,到肩膀高度即可',test:(k,a)=>a!=null&&a>112},
      {id:'bent',name:'手肘彎曲過多',level:'warn',msg:'⚠️ 手臂保持微彎即可',test:k=>{const e=elbowAngle(k);return e!=null&&e<135;}}],
    cue:'上舉中…手臂與地面平行'},
  lunge:{name:'弓箭步',en:'Lunge',mode:'flex',desc:'前腳膝角度 ・ 下蹲深度 ・ 軀幹是否直立',setup:'側面對鏡頭,全身入鏡',
    angleFn:frontKneeAngle,angleLabel:'前腳膝角度',enter:150,exit:160,target:100,depthFault:{id:'depth',name:'下蹲深度不足'},
    need:['leftHip','rightHip','leftKnee','rightKnee','leftAnkle','rightAnkle','leftShoulder','rightShoulder'],
    checks:[{id:'lean',name:'上半身前傾',level:'warn',msg:'⚠️ 上半身保持直立',test:k=>{const t=torsoLean(k);return t!=null&&t>30;}}],
    cue:'下蹲中…重心平均,軀幹直立'},
  plank:{name:'棒式',en:'Plank',mode:'hold',desc:'靜態支撐 ・ 身體直線度 ・ 計時標準姿勢',setup:'側面對鏡頭,全身入鏡',
    angleFn:bodyLine,angleLabel:'身體直線度',goodRange:[168,180],
    need:['leftShoulder','rightShoulder','leftHip','rightHip','leftAnkle','rightAnkle'],
    checks:[{id:'sag',name:'身體直線度不足',level:'bad',msg:'請調整身體直線度',test:(k,a)=>a!=null&&a<168}],
    cue:'✅ 姿勢標準,保持住!'}
};

let human=null,video,canvas,ctx,running=false;
let currentExId='squat',ex=null;           // AI 鏡頭用的動作
let phase='rest',extremeAngle=null,repFaultFlags={};
let reps=0,goodReps=0,faultCounts={};
let timerStart=null,timerInterval=null,holdTotalMs=0,holdGoodMs=0,lastFrameTs=null;
let cameraFacing="user", voiceEnabled=false, lastVoice=0, lastSpoken="";
function flipCamera(){if(!running)return;if(!confirm("切換鏡頭將重新開始本次辨識，是否繼續？"))return;cameraFacing=cameraFacing==="user"?"environment":"user";openExercise(currentExId);}
function toggleVoice(){voiceEnabled=!voiceEnabled;document.getElementById("voiceBtn").textContent="語音："+(voiceEnabled?"開":"關");if(!voiceEnabled)window.speechSynthesis?.cancel();else if(window.speechSynthesis){const u=new SpeechSynthesisUtterance("語音提示已開啟");u.lang="zh-TW";speechSynthesis.speak(u);}}
let countSoundEnabled = true;
let countAudio, countCueTimer;

function prepareCountSound() {
  if (!countSoundEnabled) return;
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    countAudio ??= new Audio();
    if (countAudio.state !== 'running') countAudio.resume().catch(() => {});
  } catch {
    // Visual counting also works when the browser blocks audio.
  }
}

function toggleCountSound() {
  countSoundEnabled = !countSoundEnabled;
  const button = document.getElementById('countSoundBtn');
  button.textContent = '計數音：' + (countSoundEnabled ? '開' : '關');
  button.setAttribute('aria-pressed', String(countSoundEnabled));
  if (countSoundEnabled) prepareCountSound();
}

function playCountSound() {
  if (!countSoundEnabled || countAudio?.state !== 'running') return;
  const now = countAudio.currentTime;
  const tone = countAudio.createOscillator();
  const volume = countAudio.createGain();
  tone.frequency.value = 880;
  volume.gain.setValueAtTime(0.001, now);
  volume.gain.exponentialRampToValueAtTime(0.2, now + 0.012);
  volume.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
  tone.connect(volume).connect(countAudio.destination);
  tone.start(now);
  tone.stop(now + 0.15);
}

function showCountedRep(count) {
  document.getElementById('repCount').textContent = count;
  const box = document.getElementById('repBox');
  box.classList.add('counted');
  clearTimeout(countCueTimer);
  countCueTimer = setTimeout(() => box.classList.remove('counted'), 650);
  playCountSound();
}

function countManually() {
  if (running && ex?.mode === 'manual') showCountedRep(++reps);
}

let modelPromise=null, cameraGeneration=0, modelStage='模型尚未載入';
function aiStatus(t){modelStage=t;document.getElementById('loadingText').textContent=t;}
function timeout(p,ms,msg){let t;return Promise.race([p,new Promise((_,reject)=>{t=setTimeout(()=>reject(new Error(msg)),ms);})]).finally(()=>clearTimeout(t));}
function loadScript(url){return new Promise((resolve,reject)=>{const el=document.createElement('script');const timer=setTimeout(()=>{el.remove();reject(new Error('AI 程式下載逾時'));},15000);el.src=url;el.onload=()=>{clearTimeout(timer);resolve();};el.onerror=()=>{clearTimeout(timer);el.remove();reject(new Error('AI 程式下載失敗'));};document.head.appendChild(el);});}
function ensureAI(){
 if(human)return Promise.resolve(human);
 if(modelPromise)return modelPromise;
 modelPromise=(async()=>{
  aiStatus('正在下載 AI 程式…');
  if(!window.Human){try{await loadScript('https://cdn.jsdelivr.net/npm/@vladmandic/human@3.3.6/dist/human.js');}catch(e){await loadScript('https://cdnjs.cloudflare.com/ajax/libs/human/3.3.6/human.js');}}
  let last;
  for(const backend of ['webgl','cpu']){try{
   aiStatus('正在載入 MoveNet Lightning（'+backend+'）…');
   const candidate=new Human.Human({backend,modelBasePath:'https://cdn.jsdelivr.net/npm/@vladmandic/human@3.3.6/models/',filter:{enabled:false},face:{enabled:false},hand:{enabled:false},object:{enabled:false},gesture:{enabled:false},segmentation:{enabled:false},body:{enabled:true,modelPath:'movenet-lightning.json'}});
   await candidate.load();aiStatus('正在初始化模型…');await candidate.warmup();human=candidate;aiStatus('AI 模型已就緒');return human;
  }catch(e){last=e;}}
  throw last;
 })().catch(e=>{aiStatus('模型載入失敗，可再次重試');throw e;}).finally(()=>{modelPromise=null;});
 return modelPromise;
}
async function openExercise(id){
 if(!EXERCISES[id])return;
 if(EXERCISES[id].mode !== 'hold') prepareCountSound();
 document.getElementById('countSoundBtn').hidden = EXERCISES[id].mode === 'hold';
 document.getElementById('manualCount').style.display=EXERCISES[id].mode==='manual'?'':'none';
 stopEverything();const token=cameraGeneration;
 currentExId=id;ex=EXERCISES[id];resetSession();poseArmed=false;
 closeOverlay('ovSum');
 document.getElementById('exTitleChip').textContent=ex.name+' '+ex.en;
 document.getElementById('setupHint').textContent=ex.setup;
 document.getElementById('repLabel').textContent=ex.mode==='hold'?'符合參考條件的秒數':'已計入次數';
 openOverlay('camScreen');document.getElementById('loadingVeil').style.display='flex';document.getElementById('permVeil').style.display='none';
 video=document.getElementById('video');canvas=document.getElementById('overlay');ctx=canvas.getContext('2d');
 try{
  if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)throw new Error('請使用 localhost 或 HTTPS 開啟，並確認瀏覽器支援攝影機');
  if(location.protocol==='file:')throw new Error('請依 README 使用本機伺服器開啟');
  document.getElementById('loadingText').textContent=modelStage;
  await timeout(ensureAI(),90000,'模型載入超過 90 秒，可返回或稍後重試');
  if(token!==cameraGeneration)return;
  await startCamera(token);
 }catch(e){if(token===cameraGeneration)showPermError(e.message||'啟動失敗');}
}
async function startCamera(token){
 document.getElementById('loadingText').textContent='正在開啟鏡頭，請允許相機權限…';
 const pending=navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:cameraFacing},width:{ideal:640},height:{ideal:480}},audio:false});
 let expired=false;pending.then(st=>{if(expired||token!==cameraGeneration)st.getTracks().forEach(t=>t.stop());},()=>{});
 let st;try{st=await timeout(pending,30000,'相機權限等待逾時');}catch(e){expired=true;throw e;}
 if(token!==cameraGeneration){st.getTracks().forEach(t=>t.stop());return;}
 document.getElementById("camScreen").classList.toggle("rear",(st.getVideoTracks()[0]?.getSettings().facingMode||cameraFacing)==="environment");video.srcObject=st;
 try{await timeout(video.play(),10000,'相機畫面啟動逾時');}catch(e){st.getTracks().forEach(t=>t.stop());throw e;}
 if(token!==cameraGeneration)return;
 canvas.width=video.videoWidth||640;canvas.height=video.videoHeight||480;
 document.getElementById('loadingVeil').style.display='none';running=true;timerStart=Date.now();lastFrameTs=null;
 timerInterval=setInterval(updateTimer,500);animateSkeleton();detectLoop(token);
}
function showPermError(m){document.getElementById('loadingVeil').style.display='none';
  document.getElementById('permVeil').style.display='flex';document.getElementById('permText').textContent=m;}
function resetSession(){
  reps=0;goodReps=0;faultCounts={};phase='rest';extremeAngle=null;repFaultFlags={};
  holdTotalMs=0;holdGoodMs=0;lastFrameTs=null;
  if(ex){if(ex.depthFault)faultCounts[ex.depthFault.id]=0;ex.checks.forEach(c=>faultCounts[c.id]=0);}
  clearTimeout(countCueTimer);
  document.getElementById('repBox').classList.remove('counted');
  document.getElementById('repCount').textContent='0';
  document.getElementById('timerVal').textContent='00:00';
  setBanner('請站到鏡頭前,確保全身入鏡','neutral');
  document.getElementById('angleReadout').innerHTML='角度: <b>--</b>°';
}
function updateTimer(){if(!timerStart)return;const s=Math.floor((Date.now()-timerStart)/1000);
  document.getElementById('timerVal').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function endWorkout(cancel){
  stopEverything();closeOverlay('camScreen');
  if(cancel)return;
  document.getElementById('sumSub').textContent=ex.name+' '+ex.en;
 if(ex.mode==='manual'){document.getElementById('sumRepsLbl').textContent='手動次數';document.getElementById('sumGoodLbl').textContent='未評估';document.getElementById('sumReps').textContent=reps;document.getElementById('sumGood').textContent='—';document.getElementById('sumRate').textContent='—';document.getElementById('faultList').textContent='僅骨架追蹤，未進行姿勢評分。';openOverlay('ovSum');return;}
  if(ex.mode==='hold'){
    const t=Math.round(holdTotalMs/1000),g=Math.round(holdGoodMs/1000);
    document.getElementById('sumRepsLbl').textContent='總秒數';document.getElementById('sumGoodLbl').textContent='符合條件秒數';
    document.getElementById('sumReps').textContent=t;document.getElementById('sumGood').textContent=g;
    document.getElementById('sumRate').textContent=t>0?Math.round(g/t*100)+'%':'0%';
  }else{
    document.getElementById('sumRepsLbl').textContent='總下數';document.getElementById('sumGoodLbl').textContent='符合參考條件';
    document.getElementById('sumReps').textContent=reps;document.getElementById('sumGood').textContent=goodReps;
    document.getElementById('sumRate').textContent=reps>0?Math.round(goodReps/reps*100)+'%':'0%';
  }
  const fl=document.getElementById('faultList');fl.innerHTML='';
  const rows=[];
  if(ex.depthFault)rows.push({name:ex.depthFault.name,count:faultCounts[ex.depthFault.id]||0});
  ex.checks.forEach(c=>rows.push({name:c.name,count:faultCounts[c.id]||0}));
  rows.forEach(r=>{const v=Math.round(r.count);const d=document.createElement('div');
    d.className='fault-row'+(v===0?' zero':'');
    d.innerHTML=`<div>${r.name}</div><div class="count">${v}${ex.mode==='hold'?'s':''}</div>`;fl.appendChild(d);});
  openOverlay('ovSum');
}
function stopEverything(){resetPoseFilter();window.speechSynthesis?.cancel();cameraGeneration++;running=false;if(timerInterval){clearInterval(timerInterval);timerInterval=null;}
  if(video&&video.srcObject){video.srcObject.getTracks().forEach(t=>t.stop());video.srcObject=null;}}
// V5.1: confidence hysteresis and adaptive smoothing in video coordinates.
let poseTracks={}, displayPose={}, renderFrame=0;
function resetPoseFilter(){poseTracks={};displayPose={};cancelAnimationFrame(renderFrame);renderFrame=0;if(ctx&&canvas)ctx.clearRect(0,0,canvas.width,canvas.height);}
function kpMap(b){
 const now=performance.now(), m={};
 for(const kp of b.keypoints||[]){
  const n=kp.part||kp.name, x=kp.position?.[0]??kp.x, y=kp.position?.[1]??kp.y, score=kp.score??0;
  if(!n||!Number.isFinite(x)||!Number.isFinite(y))continue;
  const old=poseTracks[n];
  if(score<(old?0.30:0.45))continue;
  const dt=old?Math.max(16,now-old.t):0;
  const dist=old?Math.hypot(x-old.x,y-old.y)/Math.max(canvas.width,canvas.height):0;
  const tau=dist>0.055?65:180;
  const alpha=1-Math.exp(-dt/tau);
  const fresh=!old||dt>450;
  const q={x:fresh?x:old.x+(x-old.x)*alpha,y:fresh?y:old.y+(y-old.y)*alpha,score,t:now};
  poseTracks[n]=q;m[n]=q;
 }
 for(const n in poseTracks)if(now-poseTracks[n].t>450)delete poseTracks[n];
 return m;
}
function animateSkeleton(){
 if(!running)return;
 const now=performance.now();
 for(const n in poseTracks){const q=poseTracks[n];if(now-q.t>350)continue;
  const d=displayPose[n];displayPose[n]=d?{x:d.x+(q.x-d.x)*0.35,y:d.y+(q.y-d.y)*0.35,score:q.score,t:q.t}: {...q};
 }
 for(const n in displayPose)if(now-displayPose[n].t>350)delete displayPose[n];
 drawSkeleton(displayPose);renderFrame=requestAnimationFrame(animateSkeleton);
}
function missingPose(message){lastFrameTs=null;poseArmed=false;phase='rest';setBanner(message,'neutral');}
function setBanner(t,l){const e=document.getElementById('statusBanner');e.textContent=t;
  if(running&&voiceEnabled&&window.speechSynthesis&&['warn','bad'].includes(l)&&t!==lastSpoken&&Date.now()-lastVoice>5000){lastVoice=Date.now();lastSpoken=t;const u=new SpeechSynthesisUtterance(t);u.lang='zh-TW';speechSynthesis.cancel();speechSynthesis.speak(u);} e.classList.remove('good','warn','bad');if(l&&l!=='neutral')e.classList.add(l);}
function processPose(b){
  const k=kpMap(b);
  for(const n of ex.need){if(!k[n]||k[n].score<0.30){missingPose('偵測不完整 — '+ex.setup);return;}}
  if(ex.mode==='manual'){setBanner('骨架追蹤中 · 請手動記錄次數','neutral');return;}
  const a=ex.angleFn(k);if(a==null)return;
  document.getElementById('angleReadout').innerHTML=ex.angleLabel+': <b>'+Math.round(a)+'</b>°';
  const act=ex.checks.filter(c=>{try{return c.test(k,a);}catch(e){return false;}});
  ex.mode==='hold'?handleHold(a,act):handleRep(a,act);
}
function handleHold(a,act){
  const now=Date.now(),dt=lastFrameTs?Math.min(now-lastFrameTs,500):0;lastFrameTs=now;holdTotalMs+=dt;
  if(a>=ex.goodRange[0]&&a<=ex.goodRange[1]&&act.length===0){holdGoodMs+=dt;setBanner(ex.cue,'good');}
  else{act.forEach(c=>faultCounts[c.id]=(faultCounts[c.id]||0)+dt/1000);
    const w=act.find(c=>c.level==='bad')||act[0];
    setBanner(w?w.msg:'⚠️ 調整姿勢,身體保持一直線',w?w.level:'warn');}
  document.getElementById('repCount').textContent=Math.round(holdGoodMs/1000);
}
let poseArmed=false;
function handleRep(a,act){
  const fx=ex.mode==='flex';
  const inWork=fx?(a<ex.enter):(a>ex.enter);
  const toRest=fx?(a>ex.exit):(a<ex.exit);
  if(!poseArmed){if(toRest)poseArmed=true;else {setBanner('請先回到起始姿勢','neutral');return;}}
  if(phase==='rest'&&inWork){phase='work';extremeAngle=a;repFaultFlags={};}
  if(phase==='work'){
    extremeAngle=fx?Math.min(extremeAngle,a):Math.max(extremeAngle,a);
    act.forEach(c=>repFaultFlags[c.id]=true);
    if(toRest){
      phase='rest';reps++;
      const ok=fx?(extremeAngle<=ex.target):(extremeAngle>=ex.target);
      const iss=[];
      if(!ok){faultCounts[ex.depthFault.id]++;iss.push(ex.depthFault.name);}
      ex.checks.forEach(c=>{if(repFaultFlags[c.id]){faultCounts[c.id]++;iss.push(c.name);}});
      if(iss.length===0){goodReps++;setBanner('✅ 第 '+reps+' 下 ・ 符合參考條件!','good');}
      else setBanner('第 '+reps+' 下 ・ '+iss.join('、'),'bad');
      showCountedRep(reps);
    }else{const w=act.find(c=>c.level==='bad')||act[0];setBanner(w?w.msg:ex.cue,w?w.level:'neutral');}
  }else setBanner('準備好後開始動作','neutral');
}
const SKELETON=[['leftShoulder','rightShoulder'],['leftHip','rightHip'],['leftShoulder','leftHip'],['rightShoulder','rightHip'],
  ['leftHip','leftKnee'],['leftKnee','leftAnkle'],['rightHip','rightKnee'],['rightKnee','rightAnkle'],
  ['leftShoulder','leftElbow'],['leftElbow','leftWrist'],['rightShoulder','rightElbow'],['rightElbow','rightWrist']];
function drawSkeleton(k){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle='rgba(201,150,46,.85)';ctx.lineWidth=4;ctx.lineCap='round';
  for(const[a,b]of SKELETON){if(k[a]&&k[b]&&k[a].score>.25&&k[b].score>.25){
    ctx.beginPath();ctx.moveTo(k[a].x,k[a].y);ctx.lineTo(k[b].x,k[b].y);ctx.stroke();}}
  ctx.fillStyle='#F4F0E4';
  for(const n in k)if(k[n].score>.25){ctx.beginPath();ctx.arc(k[n].x,k[n].y,5,0,Math.PI*2);ctx.fill();}
}
async function detectLoop(token){
 if(!running||token!==cameraGeneration)return;
 try{const r=await human.detect(video);if(!running||token!==cameraGeneration)return;
 if(r.body?.length)processPose(r.body[0]);else{missingPose('偵測不到人體，請調整距離');}
 }catch(e){if(token!==cameraGeneration)return;stopEverything();showPermError('辨識中斷：'+e.message);return;}
 if(running&&token===cameraGeneration)setTimeout(()=>detectLoop(token),35);
}
window.addEventListener('pagehide',stopEverything);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&document.getElementById('camScreen').classList.contains('active'))endWorkout(true);});