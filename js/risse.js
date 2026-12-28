// Sunseal · Risse im Siegel: alte Spielstände umstellen, verdrängte Risse zurückholen, sobald die Geschichte weiter ist
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach allen Teilen, die onStep oder fixState erweitern, vor start.js).
// Wie viele Funde ein Riss braucht und wie weit das Siegel springen darf, steht in js/welt.js (rissFunde, rissCapVon).

{const alt=fixState;fixState=function(st){return rissNeu(alt(st))}}

// S.rissG: so viele Risse hat Kael zuletzt gesehen. Lässt die Geschichte mehr zu, kommt Verdrängtes beim nächsten Schritt zurück.
{const alt=onStep;onStep=async function(){
  const r=await alt();
  if(r||!S||!S.seal||S.tt||S.rb||B||mode!=='walk')return r;
  const n=riss();if(S.rissG==null||S.rissG>n)S.rissG=n;
  if(n<=S.rissG)return r;
  await rissZurueck(S.rissG);return true}}

Object.assign(I18N_D,{
 'Ein Haarriss im Siegel, kaum zu sehen.':'A hair-thin scratch in the seal, barely visible.',
 'Ein Haarriss im Siegel, kaum zu sehen. Noch einer, und es springt weiter.':'A hair-thin scratch in the seal, barely visible. One more, and it will crack further.',
 'Ein Gedanke, den Kael weggeschoben hat, kommt zurück. Das Siegel bekommt einen neuen Riss.':'A thought Kael pushed away comes back. The seal gains a new crack.',
 'Mit vielen Rissen kann Kael das Siegel abnehmen und die Wahrheit sehen. Später braucht ein Riss manchmal zwei Funde. Was Kael noch nicht wahrhaben will, schiebt {er|sie} weg, bis die Geschichte weitergeht.':'With enough cracks, Kael can take the seal off and see the truth. Later on, a crack sometimes takes two discoveries. Whatever Kael isn’t ready to face gets pushed away until the story moves on.'
});
