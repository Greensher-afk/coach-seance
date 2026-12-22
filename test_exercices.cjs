require('./exercices.js');const a=require('assert'),{EX,chercher:c}=Exercices;
a(c('dev couche').includes('couche'));a(c('ÉLEV lat').includes('elev'));a(c('lat pulldown').includes('tirage'));a(c('leg press').includes('presse'));
a(c('','Dos').every(k=>EX[k].p[0]==='Dos'));a.equal(c('zzz').length,0);a.equal(EX.epaules.pas,2);
for(const k in EX)a(Exercices.photo(k,0)&&EX[k].min<EX[k].max&&EX[k].p[0],k);
a.equal(new Set(Object.values(EX).map(x=>x.nom)).size,Object.keys(EX).length);console.log('exercices ok',Object.keys(EX).length);
