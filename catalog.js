const MACHINES={
  lat_pulldown:{name:'滑輪下拉機',group:'back'},
  seated_row:{name:'坐姿划船機',group:'back'},
  cable_crossover:{name:'龍門架',group:'back'},

  chest_press_machine:{name:'坐姿胸推機',group:'chest'},
  pec_deck:{name:'蝴蝶夾胸機',group:'chest'},
  smith_bench:{name:'史密斯機',group:'chest'},
  bodyweight_chest:{name:'地墊自由重量區',group:'chest'},

  core_mat:{name:'核心訓練墊',group:'core'},
  ab_bench:{name:'仰臥起坐椅',group:'abs'},

  cable_arm_station:{name:'龍門架(手臂區)',group:'arms'},
  dumbbell_arm:{name:'啞鈴區',group:'arms'},

  leg_press:{name:'腿推機',group:'legs'},
  leg_ext_curl:{name:'腿屈伸/腿彎舉機',group:'legs'},
  squat_rack:{name:'深蹲架',group:'legs'},

  hip_thrust_machine:{name:'臀推機',group:'glutes'},
  hip_abduction:{name:'臀外展機',group:'glutes'}
};

const EXLIB={
  wide_pulldown:{name:'寬握下拉',machine:'lat_pulldown',setup:'坐穩後雙手寬於肩寬握住橫桿,大腿固定於墊片下方,上半身微後傾約10-15度。',
    activation:'想像用手肘往下、往後夾的力量把桿子拉到鎖骨前方,而不是單純靠手臂彎曲出力。',aiLink:null},
  close_pulldown:{name:'窄握下拉',machine:'lat_pulldown',setup:'改用窄握把手,雙手距離與肩同寬或略窄,軀幹保持穩定不過度後仰。',
    activation:'下拉時手肘貼近身體兩側,拉到胸口上緣即可,避免用身體擺盪借力。',aiLink:null},
  seated_row_ex:{name:'坐姿划船',machine:'seated_row',setup:'雙腳踩穩踏板,膝蓋微彎,挺胸夾背坐直,雙手握把與胸口同高。',
    activation:'拉的過程中肩胛骨先往後夾,再帶動手肘往後拉,結束時停頓一秒感受收縮。',aiLink:null},
  single_arm_row:{name:'單手划船(龍門架)',machine:'cable_crossover',setup:'側身站立,單手握把,膝蓋微彎,核心收緊,另一手可扶住架子穩定身體。',
    activation:'手肘往後上方拉,拉到底時手肘略高於背部,感受背部外側收縮。',aiLink:null},
  face_pull:{name:'臉拉 Face Pull',machine:'cable_crossover',setup:'繩索調整至臉部高度,雙手握繩索兩端,站姿穩定,核心收緊。',
    activation:'往臉部方向拉,拉到最後手肘比肩膀高,手背朝外做外旋動作。',aiLink:null},

  machine_chest_press:{name:'坐姿胸推',machine:'chest_press_machine',setup:'調整椅子高度使握把與胸口同高,背部緊貼椅背,雙腳踩穩地面。',
    activation:'推出時手肘不要完全鎖死,感受胸肌發力而非肩膀代償。',aiLink:null},
  pec_deck_fly:{name:'坐姿夾胸',machine:'pec_deck',setup:'坐正貼緊椅背,手肘與肩同高,前臂輕靠在握墊上。',
    activation:'用胸肌力量把兩側握把往中間夾緊,過程中手肘角度盡量固定不變。',aiLink:null},
  smith_bench_press:{name:'史密斯臥推',machine:'smith_bench',setup:'躺於臥推椅上,握距略寬於肩,槓鈴下降至胸口中下緣位置。',
    activation:'下降時手肘與身體約呈45度角,避免手肘過度外展造成肩關節壓力。',aiLink:null},
  pushup_free:{name:'伏地挺身',machine:'bodyweight_chest',setup:'雙手略寬於肩,身體從頭到腳踝呈一直線,核心收緊。',
    activation:'下降時手肘約呈45度角貼近身體,胸口輕觸地面再推起。',aiLink:'pushup'},

  plank_free:{name:'棒式',machine:'core_mat',setup:'前臂與腳尖撐地,身體從頭到腳踝呈一直線,肩膀在手肘正上方。',
    activation:'收緊腹部與臀部,避免髖部下沉或抬太高,維持自然呼吸。',aiLink:'plank'},
  russian_twist:{name:'俄羅斯轉體',machine:'core_mat',setup:'坐姿微後傾,雙腳離地或踩地,核心收緊,雙手合十或持輕負重。',
    activation:'左右轉動軀幹,速度放慢、避免只靠手臂甩動,保持核心張力。',aiLink:null},
  crunch_ex:{name:'仰臥捲腹',machine:'ab_bench',setup:'躺於捲腹椅上,雙手輕扶頭側不拉扯頸部,膝蓋彎曲固定。',
    activation:'用腹部力量把上背捲離椅面,下背保持貼緊,避免用脖子發力。',aiLink:null},

  cable_curl:{name:'滑輪二頭彎舉',machine:'cable_arm_station',setup:'站姿面對龍門架,雙手握住下方把手,手肘固定於身體兩側。',
    activation:'手肘不動,只靠前臂彎曲把重量拉起,頂點停頓感受收縮。',aiLink:'curl'},
  tricep_pushdown:{name:'三頭下壓',machine:'cable_arm_station',setup:'站姿面對龍門架,握住上方繩索或直桿,手肘固定於身體兩側。',
    activation:'只靠前臂下壓伸直手肘,避免身體前傾借力,頂點停頓夾緊三頭肌。',aiLink:null},
  dumbbell_curl_free:{name:'啞鈴二頭彎舉',machine:'dumbbell_arm',setup:'站姿雙手持啞鈴,手肘貼近身體兩側,核心收緊站穩。',
    activation:'手肘固定不前後擺動,靠前臂力量彎舉,避免用肩膀或身體甩動借力。',aiLink:'curl'},
  shoulder_press_free:{name:'啞鈴肩推',machine:'dumbbell_arm',setup:'坐姿或站姿皆可,雙手持啞鈴置於肩膀兩側,核心收緊。',
    activation:'往上推直過程中避免身體後仰借力,手臂完全伸直但不鎖死。',aiLink:'press'},
  lateral_raise_free:{name:'啞鈴側平舉',machine:'dumbbell_arm',setup:'站姿雙手持輕啞鈴垂於身體兩側,膝蓋微彎,核心收緊。',
    activation:'手臂微彎,往兩側舉起到與肩同高即可,避免聳肩或用慣性甩起。',aiLink:'lateral'},

  leg_press_ex:{name:'腿推',machine:'leg_press',setup:'坐入機器,雙腳與肩同寬踩在踏板上,背部緊貼椅背。',
    activation:'下降時膝蓋彎曲角度約90度,避免膝蓋完全鎖死伸直,推起時腳跟出力。',aiLink:null},
  leg_extension:{name:'腿屈伸',machine:'leg_ext_curl',setup:'坐姿調整靠墊使膝蓋對齊轉軸,腳踝靠在下方滾墊上。',
    activation:'伸直膝蓋至頂點停頓一秒,感受股四頭肌收縮,緩慢下放避免甩動。',aiLink:null},
  leg_curl:{name:'腿彎舉',machine:'leg_ext_curl',setup:'俯臥或坐姿調整滾墊貼合腳踝後側,骨盆穩定不翹起。',
    activation:'彎曲膝蓋把滾墊往臀部方向拉近,頂點停頓感受大腿後側收縮。',aiLink:null},
  squat_free:{name:'深蹲',machine:'squat_rack',setup:'雙腳與肩同寬站在深蹲架下,槓鈴置於上背部斜方肌位置。',
    activation:'下蹲時膝蓋方向對齊腳尖,臀部往後坐,保持胸口挺起。',aiLink:'squat'},
  lunge_free:{name:'弓箭步',machine:'squat_rack',setup:'站姿一腳向前跨出,後腳腳跟抬起,核心收緊保持軀幹直立。',
    activation:'下蹲時前腳膝蓋對齊腳尖,後膝輕觸地面即可,重心平均分配。',aiLink:'lunge'},

  hip_thrust_ex:{name:'臀推',machine:'hip_thrust_machine',setup:'上背靠在椅墊上,雙腳與肩同寬踩穩地面,膝蓋約呈90度。',
    activation:'用臀部力量把髖部往上推至身體呈一直線,頂點夾緊臀肌停頓。',aiLink:null},
  hip_abduction_ex:{name:'臀外展',machine:'hip_abduction',setup:'坐入機器,雙腿置於滾墊內側,背部緊貼椅背,核心穩定。',
    activation:'雙腿緩慢向外推開滾墊,頂點停頓感受臀中肌收縮,再緩慢回位。',aiLink:null}
};
// Original seven movement estimators are retained; other movements use explicit manual mode.
const catalog7={};
const extra7={
chest:'槓鈴臥推|啞鈴臥推|上斜槓鈴臥推|上斜啞鈴臥推|下斜臥推|啞鈴飛鳥|上斜飛鳥|滑輪夾胸|雙槓撐體|跪姿伏地挺身|窄距伏地挺身|寬距伏地挺身',
back:'引體向上|反手引體向上|輔助引體向上|槓鈴划船|啞鈴划船|胸靠划船|T槓划船|直臂下拉|反手下拉|單臂下拉|反向飛鳥|背部伸展',
shoulder:'啞鈴肩推|槓鈴肩推|坐姿肩推|阿諾肩推|啞鈴前平舉|滑輪側平舉|反向蝴蝶機|俯身側平舉|聳肩|滑輪前平舉',
arms:'槓鈴彎舉|啞鈴彎舉|槌式彎舉|牧師椅彎舉|集中彎舉|上斜彎舉|滑輪彎舉|反手彎舉|三頭下壓|繩索下壓|過頭三頭伸展|仰臥三頭伸展|啞鈴後踢|腕彎舉|反向腕彎舉',
legs:'高腳杯深蹲|前蹲|箱式深蹲|史密斯深蹲|哈克深蹲|保加利亞分腿蹲|反向弓箭步|側弓箭步|登階|羅馬尼亞硬舉|傳統硬舉|相撲硬舉|單腿硬舉|坐姿腿彎舉|俯臥腿彎舉|腿伸展|站姿提踵|坐姿提踵|單腿腿推',
glutes:'臀橋|單腿臀橋|槓鈴臀推|啞鈴臀推|滑輪後踢|蚌殼式|側躺抬腿|彈力帶側走|髖內收|髖外展',
core:'捲腹|反向捲腹|仰臥抬腿|懸垂抬膝|死蟲式|鳥狗式|側棒式|俄羅斯轉體|登山者|滑輪捲腹|抗旋轉推舉|坐姿抬膝',
other:'原地踏步|開合跳|跑步機步行|室內腳踏車|橢圓機|划船機|肩部活動|髖部活動|小腿伸展|胸部伸展'};
function manualConfig7(name){return {name,en:'',mode:'manual',desc:'骨架追蹤與手動紀錄，不評估姿勢',setup:'將手機固定在安全位置，讓相關關節入鏡',need:[],checks:[],cue:'手動紀錄'};}
for(const [id,e] of Object.entries(EXLIB)){if(!e.aiLink){e.aiLink='track_'+id;EXERCISES[e.aiLink]=manualConfig7(e.name);}}
for(const [group,names] of Object.entries(extra7)){names.split('|').forEach((name,i)=>{if(Object.values(EXLIB).some(e=>e.name===name))return;const id='v7_'+group+'_'+i;const ai='track_'+id;EXERCISES[ai]=manualConfig7(name);catalog7[id]={name,group,equipment:/槓鈴|硬舉/.test(name)?'槓鈴':/啞鈴/.test(name)?'啞鈴':/滑輪|繩索/.test(name)?'滑輪':/機|腿推/.test(name)?'器械':'依動作選擇',setup:'先確認器材及動作方式，必要時請教現場教練。',activation:'此項提供紀錄及骨架追蹤，尚無專屬姿勢評估。',aiLink:ai};});}
