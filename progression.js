// Règles d'entraînement, sans interface ni stockage (réutilisables telles quelles dans l'appli).
// Une série : {kg, reps, rir}. Un historique : liste de séances, de la plus ancienne à la plus récente,
// chaque séance étant la liste des séries de travail (échauffement exclu).
(function (root) {
  const arrondi = (kg, pas) => Math.round(kg / pas) * pas;

  // 1RM estimé (Epley). Au-delà de 12 répétitions, l'estimation n'est plus fiable : null.
  const e1rm = s => s.reps < 1 || s.reps > 12 ? null : s.reps === 1 ? s.kg : s.kg * (1 + s.reps / 30);
  const meilleur1rm = series => Math.max(0, ...series.map(e => e1rm(e) || 0));

  // Après une hausse : répétitions donnant à peu près la même force estimée, au minimum le bas de la fourchette.
  const repsApresHausse = (ex, kg) => Math.min(ex.max, Math.max(ex.min, Math.floor(30 * (kg * (1 + ex.max / 30) / (kg + ex.pas) - 1))));

  // Double progression. ex : {series, min, max, rir, pas}
  function suggestion(ex, historique) {
    const h = historique.filter(s => s.length);
    if (!h.length) return { kg: null, reps: ex.min, sens: 'nouveau', raison: 'Première fois : choisis une charge confortable.' };
    const der = h[h.length - 1], kg = Math.max(...der.map(s => s.kg));
    const lourdes = der.filter(s => s.kg === kg);
    const complet = lourdes.length >= ex.series;
    if (complet && lourdes.every(s => s.reps >= ex.max && s.rir >= ex.rir - 1))
      return { kg: kg + ex.pas, reps: repsApresHausse(ex, kg), sens: 'hausse', raison: `${ex.max} répétitions sur toutes les séries : on monte.` };
    const rate = s => s.some(x => x.reps < ex.min);
    if (h.length > 1 && rate(der) && rate(h[h.length - 2]))
      return { kg: Math.max(ex.pas, Math.min(kg - ex.pas, arrondi(kg * 0.95, ex.pas))), reps: ex.min, sens: 'baisse', raison: `Sous ${ex.min} répétitions deux fois de suite : on allège.` };
    const cible = Math.min(ex.max, Math.max(ex.min, Math.min(...lourdes.map(s => s.reps)) + 1));
    return { kg, reps: cible, sens: 'stable', raison: complet ? 'Même charge, vise une répétition de plus.' : 'Séance incomplète la dernière fois : même charge.' };
  }

  root.Progression = { e1rm, meilleur1rm, suggestion };
})(typeof window === 'undefined' ? globalThis : window);
