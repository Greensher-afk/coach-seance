require('./saisie.js');require('./exercices.js');const a=require('assert'),{lire}=Saisie,{chercher}=Exercices;
const t=(l,texte,reps,kg,cle)=>{const r=lire(l);a.deepEqual([r.texte,r.reps,r.kg],[texte,reps,kg],l);if(cle)a(chercher(r.texte).includes(cle),l+' -> '+cle)};
const R=(n,r)=>Array(n).fill(r);
t('couché 3x10 50kg','couché',R(3,10),50,'couche');t('dc 3x10 50','dc',R(3,10),50,'couche');t('presse 3 séries de 12 à 110','presse',R(3,12),110,'presse');
t('Développé couché trois séries de dix à 52,5 kilos','développé couché',R(3,10),52.5,'couche');t('curl 12 kg 10 9 8','curl',[10,9,8],12,'curl');
t('50 kg couché 4 × 8','couché',R(4,8),50);t('squat 5x5x100','squat',R(5,5),100,'squat');t('tirage vertical 45','tirage vertical',null,45,'tirage');
t('soulevé de terre 3x5 100','soulevé terre',R(3,5),100,'sdt');t('leg curl','leg curl',null,null,'leg');t('tractions 3 fois 8','tractions',R(3,8),null,'tract');
t('rowing 3x10 reps à 47.5kg','rowing',R(3,10),47.5,'rowing');t('extension triceps à la poulie 3x12 20','extension triceps poulie',R(3,12),20,'trip');
a(chercher('develope couche').includes('couche'));a(chercher('tirrage').includes('tirage'));a.equal(chercher('zzzz').length,0);console.log('saisie ok');
