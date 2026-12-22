// Comprend une ligne tapée ou dictée : « couché 3x10 50kg », « presse 3 séries de 12 à 110 », « curl 12 kg 10 9 8 ».
// Renvoie {texte, reps: [une valeur par série] ou null, kg ou null}. Ce qui n'est pas compris reste dans texte.
(function (root) {
  const MOTS = { une: 1, un: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20 };
  const N = '(\\d+(?:[.,]\\d+)?)';
  function lire(ligne) {
    let t = ' ' + ligne.toLowerCase().replace(/[a-zà-ÿ]+/g, m => MOTS[m] || m) + ' ', reps = null, kg = null;
    const prend = (re, f) => { const m = t.match(re); if (m) { f(m); t = t.replace(m[0], ' '); } return !!m; };
    const num = x => parseFloat(x.replace(',', '.'));
    const poids = () => prend(new RegExp(N + '\\s*(?:kg|kilos?|kilogrammes?)(?![a-zà-ÿ])'), m => kg = num(m[1]));
    poids();
    prend(/(\d+)\s*(?:x|×|\*|fois|s[ée]ries?(?:\s+de)?)\s*(\d+)(?:\s*(?:r[ée]p[ée]titions?|r[ée]ps?)(?![a-zà-ÿ]))?(?:\s*(?:x|×|\*|à|a|@)\s*(\d+(?:[.,]\d+)?))?/, m => {
      if (+m[1] >= 1 && +m[1] <= 12 && +m[2] >= 1 && +m[2] <= 100) reps = Array(+m[1]).fill(+m[2]);
      if (m[3] && kg == null) kg = num(m[3]); });
    const reste = t.match(/\d+(?:[.,]\d+)?/g) || [];
    if (reste.length) {
      const v = reste.map(num);
      if (!reps && kg != null) reps = v.filter(x => x >= 1 && x <= 100 && x % 1 === 0).slice(0, 12);
      else if (reps && kg == null) kg = v[0];
      else if (!reps && v.length === 1) kg = v[0];
      if (reps && !reps.length) reps = null;
      t = t.replace(/\d+(?:[.,]\d+)?/g, ' ');
    }
    const texte = t.replace(/(^|\s)(?:à|a|de|du|des|la|le|les|au|aux|avec|et|x|@|s[ée]ries?|r[ée]p[ée]titions?|r[ée]ps?)(?=\s|$)/g, ' ').replace(/(^|\s)(?:à|a|de|du|des|la|le|les|au|aux|avec|et|x|@|s[ée]ries?|r[ée]p[ée]titions?|r[ée]ps?)(?=\s|$)/g, ' ').replace(/[^a-z0-9à-ÿœ]+/g, ' ').trim();
    return { texte, reps, kg };
  }
  root.Saisie = { lire };
})(typeof window === 'undefined' ? globalThis : window);
