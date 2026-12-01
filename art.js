'use strict';

// Each entry pairs two original stick-figure poses. The faded line is the start.
const frames = {
  facePull:[31,18,'M31 25V43L26 54L23 68M31 43L38 56L42 68M31 28L22 29L29 20M32 28L46 30L39 20'],
  onePull:[31,28,'M31 35V51L41 54L40 68M31 51L26 57L25 68M31 36L45 39L52 26M31 36L24 44L28 51'],
  straightPull:[38,20,'M35 27L29 45L32 57L31 68M29 45L25 57L22 68M35 28L47 39L55 51'],
  lyingTriceps:[16,42,'M23 46L44 48L54 56L53 68M24 46L30 29L21 25M29 46L37 29L27 24'],
  bentFly:[50,26,'M44 31L26 45L32 57L30 68M26 45L24 58L19 68M42 36L27 29L15 23M43 33L55 40L64 38'],
  uprightCurl:[34,13,'M34 21V44L28 55L26 68M34 44L40 56L42 68M34 25L43 37L48 23M33 25L24 36L20 26'],
  ropePush:[31,13,'M32 20L27 43L31 56L29 68M27 43L24 54L20 68M32 23L42 34L48 48M31 23L37 36L39 47'],
  seatedLegCurl:[27,25,'M28 32L31 50L48 53L42 65M31 50L42 56L38 66M28 35L37 43L34 50'],
  stand:[35,12,'M35 20L35 42M35 24L25 34L25 44M35 24L45 34L45 44M35 42L29 55L27 68M35 42L41 55L44 68'],
  squat:[39,25,'M36 32L27 49L44 51L41 68M27 49L34 57L31 68M36 33L44 36L56 35'],
  lunge:[35,22,'M35 29V47L53 49L50 68M35 47L23 59L11 66M35 31L25 39L23 48'],
  wide:[35,29,'M35 36L29 49L50 50L57 68M29 49L15 57L10 68M35 37L43 41L51 36'],
  step:[37,14,'M37 21V42L53 42V53M37 42L27 54L23 69M37 23L43 32L53 30M37 24L28 31L25 39'],
  hinge:[51,28,'M45 33L27 45L34 56L34 68M27 45L23 56L24 68M44 35L49 46L48 60'],
  single:[56,31,'M49 36L34 45L37 56L38 68M34 45L18 46L6 40M49 37L51 48L54 57'],
  lean:[50,26,'M44 31L26 45L32 57L30 68M26 45L24 58L19 68M44 32L39 42L50 46'],
  jump:[35,14,'M35 21V43L19 56L13 68M35 43L51 56L58 68M35 23L23 16L17 8M35 23L47 16L53 8'],
  curl:[34,13,'M34 21V44L28 55L26 68M34 44L40 56L42 68M34 24L43 36L47 25'],
  pushdown:[31,13,'M32 20L27 43L31 56L29 68M27 43L24 54L20 68M32 23L42 34L44 48'],
  press:[35,22,'M35 29V46L29 57L27 68M35 46L41 57L44 68M35 31L22 22L21 9M35 31L48 22L49 9'],
  lateral:[35,13,'M35 21V44L28 56L26 68M35 44L42 56L44 68M35 23L21 23L7 26M35 23L49 23L63 26'],
  front:[32,13,'M32 21V44L29 56L26 68M32 44L37 55L41 68M32 24L47 23L62 22'],
  overhead:[31,20,'M31 27V45L26 56L25 68M31 45L39 57L41 68M31 29L36 18L39 7'],
  pull:[35,27,'M35 34V49L41 59L35 68M35 49L30 59L35 68M35 35L20 29L16 14M35 35L50 29L54 14'],
  hang:[35,28,'M35 35V49L47 49L46 64M35 49L42 53L43 65M35 35L23 23L21 9M35 35L47 23L49 9'],
  seated:[30,25,'M30 32L33 49L50 51L48 65M30 34L42 42L55 38M30 34L25 43L43 43'],
  row:[26,29,'M27 36L31 51L49 54L62 62M27 38L22 46L40 43'],
  chest:[28,27,'M28 34L31 50L48 53L48 67M28 35L43 36L60 35'],
  fly:[35,28,'M35 35V53L23 57L20 68M35 53L47 57L50 68M35 36L20 36L11 29M35 36L50 36L59 29'],
  bench:[16,42,'M23 46L44 48L54 56L53 68M23 46L29 35L29 20M26 46L36 35L36 20'],
  incline:[17,31,'M23 36L43 49L56 52L55 68M24 37L27 26L25 13M27 38L34 26L33 13'],
  decline:[15,50,'M22 51L45 44L54 36L58 43M23 51L30 39L30 24M27 50L37 38L37 24'],
  flatFly:[17,44,'M23 47L43 49L55 54L54 68M26 46L15 33L8 28M26 46L43 34L53 30'],
  push:[56,38,'M50 42L33 46L19 53L10 66M50 42L44 53L53 66M48 43L40 55L46 66'],
  kneepush:[57,41,'M50 45L34 49L21 63L10 59M50 45L44 54L55 65'],
  plank:[55,37,'M49 42L31 45L18 52L9 66M49 42L47 63L61 64'],
  side:[54,32,'M48 36L33 45L18 55L9 65M48 36L49 59L59 63M48 37L43 25L39 13'],
  dip:[36,19,'M35 26V46L44 59L35 65M35 46L31 58L24 63M35 28L23 37L29 47M35 28L47 37L43 47'],
  bridge:[13,54,'M20 56L38 44L53 42L60 65M38 44L51 45L55 65M20 56L29 63L38 64'],
  bridgeOne:[13,54,'M20 56L36 44L53 42L59 65M36 44L48 36L61 27M20 56L28 63L37 64'],
  floor:[14,55,'M21 57L40 57L51 47L61 63M22 57L30 61L40 63'],
  reverse:[13,55,'M20 57L37 54L46 38L58 34M37 54L42 39L54 36M21 57L31 62L41 62'],
  raise:[13,55,'M20 57L36 56L46 42L56 28M36 56L43 43L53 29'],
  crunch:[19,44,'M23 50L40 57L53 45L61 63M23 51L34 48L22 44'],
  bug:[13,55,'M20 57H37L48 39L60 40M37 57L51 52L66 46M22 56L26 38L26 23M22 56L12 48L6 38'],
  bird:[58,41,'M51 46H30L22 57L24 68M30 46L17 44L6 39M51 46L49 58L51 68M51 46L60 42L68 39'],
  climb:[57,34,'M51 39L35 46L20 55L10 67M35 46L45 49L33 61M51 39L55 52L56 67'],
  twist:[27,34,'M29 41L37 54L53 48L62 62M29 42L37 46L47 41'],
  sideLying:[13,51,'M20 55L36 59L51 60L65 62M36 59L50 47L63 36M20 55L14 60L9 58'],
  clam:[13,51,'M20 55L36 59L51 60L60 63M36 59L48 44L60 63M20 55L14 60L9 58'],
  abduction:[35,25,'M35 32V48L18 50L13 66M35 48L52 50L57 66M35 34L25 39L22 49M35 34L45 39L48 49'],
  adduction:[35,25,'M35 32V48L31 53L30 66M35 48L39 53L40 66M35 34L24 39L22 49M35 34L46 39L48 49'],
  calf:[34,12,'M34 20V43L31 55L32 65L39 68M34 43L38 56L39 65L46 68M34 23L44 34L47 45'],
  knee:[31,13,'M31 20V43L28 56L28 68M31 43L48 43L47 59M31 24L42 34L39 43M31 24L23 34L19 38'],
  legPress:[17,42,'M22 46L34 55L47 45L60 33M34 55L46 49L62 37M24 47L33 44L37 49'],
  extension:[29,26,'M29 33L31 50L45 51L62 41M31 50L44 54L59 46M29 35L38 43L33 50'],
  legCurl:[14,44,'M20 47L39 48L51 48L54 31M39 48L48 51L51 35M20 48L27 56L35 56'],
  bike:[44,23,'M40 29L29 46L48 51L40 65M29 46L44 56L51 55M40 30L49 39L60 39'],
  stretch:[35,20,'M35 27L29 47L47 54L47 68M29 47L19 55L12 68M35 29L45 34L58 27'],
  pallof:[29,20,'M29 27V45L21 56L18 68M29 45L40 56L44 68M29 29L43 34L57 34']
};
const legacyArt = {
  wide_pulldown:'pull:bar',close_pulldown:'pull:rope+narrow',seated_row_ex:'row:seat+rope',
  single_arm_row:'lean:rope',face_pull:'facePull:rope',machine_chest_press:'chest:seat',
  pec_deck_fly:'fly:seat',smith_bench_press:'bench:bench+bar+smith',pushup_free:'push',
  plank_free:'plank',russian_twist:'twist',crunch_ex:'crunch:bench',cable_curl:'curl:rope',
  tricep_pushdown:'pushdown:rope+machine',dumbbell_curl_free:'curl:dumbbell',shoulder_press_free:'press:dumbbell',
  lateral_raise_free:'lateral:dumbbell',leg_press_ex:'legPress:machine',leg_extension:'extension:seat+roller',
  leg_curl:'legCurl:bench+roller',squat_free:'squat:bar',lunge_free:'lunge',
  hip_thrust_ex:'bridge:bench+machine',hip_abduction_ex:'abduction:seat',ai_press:'press',ai_lateral:'lateral'
};
const catalogArt = {
  chest:'bench:bench+bar|bench:bench+dumbbell|incline:tilt+bar|incline:tilt+dumbbell|decline:decline+bar|flatFly:bench+dumbbell|flatFly:tilt+dumbbell|fly:rope|dip:rails|kneepush|push:narrow|push:wide',
  back:'pull:topbar|pull:topbar+narrow|pull:topbar+seat|lean:bar|lean:dumbbell|lean:tilt+dumbbell|lean:landmine|straightPull:rope|pull:bar+narrow|onePull:rope|flatFly:dumbbell|hinge:tilt',
  shoulder:'press:dumbbell|press:bar|press:seat+dumbbell|press:rotate+dumbbell|front:dumbbell|lateral:rope|fly:seat+machine|bentFly:dumbbell|stand:dumbbell+up|front:rope',
  arms:'curl:bar|uprightCurl:dumbbell|curl:hammer|curl:tilt+bar|seated:dumbbell|curl:tilt+dumbbell|uprightCurl:rope|curl:reverse+bar|pushdown:bar|ropePush:rope|overhead:dumbbell|lyingTriceps:bench+dumbbell|lean:dumbbell+back|seated:bench+dumbbell|seated:bench+reverse+dumbbell',
  legs:'squat:dumbbell|squat:frontbar|squat:seat|squat:bar+rails|squat:machine|lunge:bench|lunge:back|wide|step:box|hinge:bar|hinge:bar+floorbar|wide:floorbar|single:dumbbell|seatedLegCurl:seat+roller|legCurl:bench|extension:seat|calf:box|calf:seat|legPress:machine+single',
  glutes:'bridge|bridgeOne|bridge:bench+bar|bridge:bench+dumbbell|single:rope|clam|sideLying|wide:band|adduction:seat+in|abduction:seat+band',
  core:'crunch|reverse|raise|hang:topbar|bug|bird|side|twist|climb|crunch:rope|pallof:rope|seated:seat+up',
  other:'knee|jump|knee:tread|bike:wheels|step:rails|row:machine|lateral:rotate|wide:rotate|stretch:wall|stretch:wall+wide'
};
const equipmentArt = {
  smith:'M6 15V62M61 15V62M6 15H61',roller:'M49 60a4 4 0 1 1 8 0a4 4 0 1 1 -8 0',
  bench:'M11 51H51M18 51V67M44 51V67',tilt:'M13 35L43 53H56M23 42V66M48 53V66',
  decline:'M12 59L53 44M20 56V68M50 45V68',seat:'M19 49H44M24 49V68M20 48V31',
  bar:'M19 0H51M20 -4V4M50 -4V4',frontbar:'M-13 0H12M-11 -4V4M10 -4V4',
  dumbbell:'M-6 0H6M-6 -3V3M6 -3V3',hammer:'M0 -7V6M-3 -6H3M-3 5H3',
  topbar:'M8 10H62M8 10V23M62 10V23',rope:'M65 16V57M65 24L53 36',
  rails:'M15 43V68M54 43V68M12 43H33M43 43H60',machine:'M9 59L19 69H65M56 26L66 39M59 31L43 66',
  landmine:'M15 67L59 44M54 41L60 49',floorbar:'M15 63H60M19 58V68M56 58V68',
  box:'M44 69V54H63V69',band:'M15 57Q35 64 56 56',tread:'M10 69H62L66 64H14Z',
  wheels:'M22 66a10 10 0 1 1 20 0M44 66a10 10 0 1 1 20 0',wall:'M62 20V69',
  narrow:'M31 62L35 66L39 62',wide:'M16 63L9 66M55 63L63 66',
  rotate:'M46 10q9 1 10 7l-5 -2m5 2 3 -4',up:'M58 43V31m-4 4 4 -4 4 4',
  back:'M24 61H10m4 -4 -4 4 4 4',reverse:'M56 14q-7 -5 -12 3m0 -5v5h6',
  single:'M59 49l6 5',in:'M12 59h10l-4 -4m4 4 -4 4'
};
const startPose = {
  facePull:'front',onePull:'hang',straightPull:'front',lyingTriceps:'bench',bentFly:'hinge',uprightCurl:'stand',ropePush:'curl',seatedLegCurl:'extension',
  squat:'stand',lunge:'stand',wide:'stand',step:'stand',hinge:'stand',single:'hinge',lean:'hinge',
  jump:'stand',curl:'stand',pushdown:'curl',press:'curl',lateral:'stand',front:'stand',
  overhead:'press',pull:'hang',hang:'pull',row:'seated',chest:'seated',fly:'seated',
  flatFly:'bench',push:'plank',kneepush:'push',dip:'stand',bridge:'floor',bridgeOne:'bridge',
  reverse:'floor',raise:'floor',crunch:'floor',bug:'floor',bird:'climb',climb:'push',
  twist:'seated',abduction:'adduction',adduction:'abduction',sideLying:'clam',clam:'sideLying',calf:'stand',knee:'stand',
  legPress:'seated',extension:'seated',legCurl:'plank',bike:'seated',stretch:'lunge',pallof:'seated'
};
function artSpec(id) {
  if (legacyArt[id]) return legacyArt[id];
  const match = /^v7_(\w+)_(\d+)$/.exec(id);
  return match ? catalogArt[match[1]]?.split('|')[Number(match[2])] : undefined;
}
function exerciseArt(id) {
  const spec = artSpec(id);
  if (!spec) return '';
  const [name, props = ''] = spec.split(':');
  const [x,y,path] = frames[name];
  const start = frames[startPose[name]];
  const gear = props.split('+').map(part => {
    if (!equipmentArt[part]) return '';
    const hand = /^(dumbbell|hammer|frontbar|bar)$/.test(part);
    const points = [...path.matchAll(/L(\d+) (\d+)/g)];
    const wrist = points.at(-1);
    const shift = hand && wrist ? ` transform="translate(${wrist[1] - (part === 'bar' ? 35 : 0)} ${wrist[2]})"` : '';
    return `<path d="${equipmentArt[part]}"${shift}/>`;
  }).join('');
  return `<svg class="exercise-art" viewBox="0 0 70 74" aria-hidden="true" focusable="false">
    <path class="art-floor" d="M5 69H65"/>
    ${start ? `<path class="art-start" d="${start[2]}"/>` : ''}
    <g class="art-gear">${gear}</g>
    <path class="art-person" d="${path}"/><circle class="art-head" cx="${x}" cy="${y}" r="5"/>
  </svg>`;
}
