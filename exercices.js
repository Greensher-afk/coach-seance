// Bibliothèque : clé | nom | muscle principal | muscles secondaires | matériel | reps min-max | autres noms (recherche)
// Matériel : b barre, h haltères, m machine, p poulie, c poids du corps. Il fixe le pas de charge.
(function (root) {
  const PAS = { b: 2.5, h: 2, m: 5, p: 2.5, c: 2.5 }, MAT = { b: 'barre', h: 'haltères', m: 'machine', p: 'poulie', c: 'poids du corps' };
  const L = `couche|Développé couché|Pectoraux|Triceps,Épaules|b|8-12|bench press dc pecs
dhalt|Développé couché haltères|Pectoraux|Triceps,Épaules|h|8-12|bench dumbbell
incl|Développé incliné haltères|Pectoraux|Triceps,Épaules|h|8-12|incline
inclb|Développé incliné barre|Pectoraux|Triceps,Épaules|b|8-12|incline bench
chest|Presse pectoraux|Pectoraux|Triceps,Épaules|m|8-12|chest press machine convergente
pec|Pec deck|Pectoraux||m|10-15|butterfly fly ecarte machine
ecart|Écarté poulie|Pectoraux||p|10-15|cable fly vis a vis crossover
pompes|Pompes|Pectoraux|Triceps,Épaules|c|8-15|push up
dips|Dips|Pectoraux|Triceps|c|6-12|barres paralleles
rowing|Rowing poulie|Dos|Biceps|p|8-12|tirage horizontal seated row
rowh|Rowing haltère|Dos|Biceps|h|8-12|bucheron row
rowb|Rowing barre|Dos|Biceps|b|8-12|bent over row
rowm|Rowing machine|Dos|Biceps|m|8-12|row
tirage|Tirage vertical|Dos|Biceps|p|8-12|lat pulldown poulie haute
tract|Tractions|Dos|Biceps|c|5-10|pull up chin up
pullo|Pull-over poulie|Dos||p|10-15|pullover
epaules|Développé militaire haltères|Épaules|Triceps|h|8-12|shoulder press
milb|Développé militaire barre|Épaules|Triceps|b|6-10|overhead press ohp
shm|Presse épaules|Épaules|Triceps|m|8-12|shoulder press machine
elev|Élévations latérales|Épaules||h|12-15|lateral raise
elevp|Élévations latérales poulie|Épaules||p|12-15|lateral raise cable
face|Face pull|Épaules|Dos|p|12-15|arriere epaule
ois|Oiseau|Épaules|Dos|h|12-15|reverse fly rear delt
presse|Presse à cuisses|Quadriceps|Fessiers|m|8-12|leg press
squat|Squat|Quadriceps|Fessiers|b|6-10|back squat
hack|Hack squat|Quadriceps|Fessiers|m|8-12|
gobl|Goblet squat|Quadriceps|Fessiers|h|8-12|
fentes|Fentes|Quadriceps|Fessiers|h|8-12|lunges
bulg|Squat bulgare|Quadriceps|Fessiers|h|8-12|split squat
legx|Leg extension|Quadriceps||m|10-15|
leg|Leg curl|Ischios||m|10-15|ischio
rdl|Soulevé de terre roumain|Ischios|Fessiers,Dos|b|8-12|rdl romanian deadlift
sdt|Soulevé de terre|Ischios|Fessiers,Dos|b|4-8|deadlift sdt
hip|Hip thrust|Fessiers|Ischios|b|8-12|
abd|Abducteurs|Fessiers||m|12-15|abduction
mol|Mollets debout|Mollets||m|10-15|calf raise
mola|Mollets assis|Mollets||m|10-15|calf raise
curl|Curl haltères|Biceps||h|8-12|
curlb|Curl barre|Biceps||b|8-12|ez
curlm|Curl marteau|Biceps||h|8-12|hammer
curlp|Curl poulie|Biceps||p|10-15|
trip|Extension triceps poulie|Triceps||p|10-15|pushdown corde
barre|Barre au front|Triceps||b|8-12|skull crusher
overh|Extension triceps nuque|Triceps||h|10-15|overhead
crunch|Crunch poulie|Abdos||p|10-15|
releve|Relevés de jambes|Abdos||c|8-15|leg raise`;
  const cree = (nom, p, s, mat, min, max, mots) => ({ nom, p: [p], s, mat: MAT[mat] || '', series: 3, min, max, rir: 2, pas: PAS[mat] || 2.5, repos: s.length ? 150 : 90, u: mat === 'h' ? 'par haltère' : '', mots });
  const EX = {};
  for (const l of L.split('\n')) { const [k, nom, p, s, mat, r, mots] = l.split('|'), [a, b] = r.split('-').map(Number); EX[k] = cree(nom, p, s ? s.split(',') : [], mat, a, b, mots); }
  const plat = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();
  // Une lettre fausse, en trop ou oubliée (deux pour les mots longs).
  const ecart = (a, b) => { let l = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(l[j] + 1, n[j - 1] + 1, l[j - 1] + (a[i - 1] !== b[j - 1])); l = n; } return l[b.length]; };
  const proche = (m, w) => m.length > 3 && ecart(m, w) <= (m.length > 7 ? 2 : 1);
  // Chaque mot tapé doit débuter un mot du nom, du muscle, du matériel ou des autres noms.
  function chercher(texte, muscle) {
    const mots = plat(texte).split(' ').filter(Boolean);
    const filtre = ok => Object.keys(EX).filter(k => { const x = EX[k]; if (muscle && x.p[0] !== muscle) return false;
      const c = plat([x.nom, x.p[0], x.mat, x.mots].join(' ')).split(' '); return mots.every(m => c.some(w => ok(m, w))); });
    const exact = filtre((m, w) => w.startsWith(m));
    return exact.length ? exact : filtre((m, w) => w.startsWith(m) || proche(m, w));
  }
  // Photos (départ, arrivée) : free-exercise-db, domaine public (Unlicense), version figée.
  const PHOTOS = { couche: 'Barbell_Bench_Press_-_Medium_Grip', dhalt: 'Dumbbell_Bench_Press', incl: 'Incline_Dumbbell_Press', inclb: 'Barbell_Incline_Bench_Press_-_Medium_Grip', chest: 'Leverage_Chest_Press', pec: 'Butterfly', ecart: 'Cable_Crossover', pompes: 'Pushups', dips: 'Dips_-_Chest_Version', rowing: 'Seated_Cable_Rows', rowh: 'One-Arm_Dumbbell_Row', rowb: 'Bent_Over_Barbell_Row', rowm: 'Leverage_Iso_Row', tirage: 'Wide-Grip_Lat_Pulldown', tract: 'Pullups', pullo: 'Straight-Arm_Pulldown', epaules: 'Dumbbell_Shoulder_Press', milb: 'Standing_Military_Press', shm: 'Machine_Shoulder_Military_Press', elev: 'Side_Lateral_Raise', elevp: 'Cable_Seated_Lateral_Raise', face: 'Face_Pull', ois: 'Seated_Bent-Over_Rear_Delt_Raise', presse: 'Leg_Press', squat: 'Barbell_Squat', hack: 'Hack_Squat', gobl: 'Goblet_Squat', fentes: 'Dumbbell_Lunges', bulg: 'Split_Squat_with_Dumbbells', legx: 'Leg_Extensions', leg: 'Seated_Leg_Curl', rdl: 'Romanian_Deadlift', sdt: 'Barbell_Deadlift', hip: 'Barbell_Hip_Thrust', abd: 'Thigh_Abductor', mol: 'Standing_Calf_Raises', mola: 'Seated_Calf_Raise', curl: 'Dumbbell_Bicep_Curl', curlb: 'Barbell_Curl', curlm: 'Hammer_Curls', curlp: 'Standing_Biceps_Cable_Curl', trip: 'Triceps_Pushdown', barre: 'EZ-Bar_Skullcrusher', overh: 'Standing_Dumbbell_Triceps_Extension', crunch: 'Cable_Crunch', releve: 'Hanging_Leg_Raise' };
  const photo = (k, i) => PHOTOS[k] ? `https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@a304abf2afcf2d2e89db658431f2a1ae52b5ebf1/exercises/${PHOTOS[k]}/${i}.jpg` : '';
  root.Exercices = { EX, cree, plat, chercher, photo };
})(typeof window === 'undefined' ? globalThis : window);
