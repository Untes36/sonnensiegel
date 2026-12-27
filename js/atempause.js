// Sunseal · Zwei Atempausen im Finale: nach Aurelian und nach Magnus darf die Gruppe rasten und speichern
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach lagerfeuer.js, vor start.js).
/* Früher liefen Aurelian, Magnus und die Mondlose als eine einzige Szene durch. Wer gegen die Mondlose verlor,
   lud einen Spielstand in der leeren Kathedrale und kam nicht mehr weiter. Jetzt merkt sich das Finale seine Stufe:
   1 = Aurelian besiegt: Feuerschale am Altar, Magnus wartet auf dem Weg zum Portal
   2 = Magnus besiegt: noch eine Rast, dann das gesprungene Siegel auf dem Altar anfassen
   3 = Mondlose besiegt: am Altar folgt die letzte Entscheidung (nur für geladene Spielstände) */
function finaleStufe(){
  const f=S&&S.flags;if(!f||!f.aurelBoss||f.lichtWeg||S.tt||S.rb)return 0;
  return f.mondlose?3:f.magnus?2:1;
}
// Wer erholt in den Kampf geht, trifft auf stärkere Gegner, damit die Rast das Finale nicht entschärft: [LP, Angriff und Magie] je Schwierigkeit.
// Gemessen mit tests/balance-test.mjs --nur=finale-kette
const RAST_GRAD=[[1.3,1.25],[1.25,1.2],[1.25,1.2],[1.25,1.2]],RAST_BOSS=new Set(['magnus','mondlose']);
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);
  if(RAST_BOSS.has(id)&&S&&S.map==='dom'){const[l,a]=RAST_GRAD[S.diff??1]||[1,1];e.hp=e.mhp=Math.round(e.mhp*l);e.st.atk=Math.round(e.st.atk*a);e.st.mag=Math.round(e.st.mag*a)}
  return e}}

/* ---------- Die Rast an der Feuerschale ---------- */
async function finalRast(){
  if(await ask('Das Feuer in der Schale brennt ruhig weiter. Kurz rasten?',['Rasten und speichern','Weitergehen'])!==0)return;
  const f=S.flags,n=finaleStufe(),neu=!f['rast'+n];f['rast'+n]=1;
  await fadeTo(1,400);healAll();const ok=save();await sleep(400);await fadeTo(0,400);
  if(ok){sfx('ok');toast('✓ Spielstand gespeichert')}
  await Nar(ok?'Die Gruppe ist erholt. Spielstand gespeichert.':'Die Gruppe ist erholt. Speichern ist in diesem Browser nicht möglich.');
  if(ok&&await ask('Zusätzlich in einen festen Speicherplatz schreiben?',['Nein, weiter','Platz wählen'])===1)await saveMenu();
  if(neu)await(n===1?rastAurelian():rastMagnus());
}
async function rastAurelian(){
  await Nar('Eine Weile sagt niemand etwas. Nur das Feuer knistert.');
  if(has('lyra')){await Ly('Zeig mir deine Hände. ...Sie zittern.');await K('Er hat mir beigebracht, wie man {ein Schwert|eine Sense} hält. Mit diesen Händen.')}
  else await K('Er hat mir beigebracht, wie man {ein Schwert|eine Sense} hält.');
  if(has('brann'))await Br('Setz dich, {Kleiner|Kleine}. Trauern darf man auch um die Falschen.');
  if(has('wolf'))await No('*spitzt die Ohren und sieht zum Portal*');
  await K('Da draußen sind Stiefel. Viele.');
}
async function rastMagnus(){
  await Nar('Das Feuer brennt niedriger als vorhin. Die Luft ist kalt geworden.');
  if(has('tarek'))await Ta('Jahrelang habe ich mir ausgemalt, was ich ihm sage. Und dann waren es Äpfel.');
  if(has('morla'))await say('Morla','Trink das. Frag nicht, was drin ist.');
  if(S.flags.wiegenlied){await K('Hört ihr das? Jemand summt.');if(has('lyra'))await Ly('Kael... das bist du.')}
  else await K('Es ist noch nicht vorbei. Das Siegel da oben. Es atmet.');
}

/* ---------- Weiter im Finale ---------- */
async function finaleMagnus(){
  if(await ask('Hinter dem Portal hallen Stiefel. Wer jetzt weitergeht, trifft auf sie.',['Ihnen entgegengehen','Noch einen Moment'])!==0){await stepBack();return}
  await bossMagnus();
  await Nar('Magnus bleibt auf den Knien. Oben auf dem Altar knackt das große Siegel, ganz leise.');
}
async function finaleAltar(){
  const n=finaleStufe();
  if(n===1)return Nar('Das große Siegel liegt auf dem Altar. Es ist noch warm.');
  if(n===2){
    if(await ask('Das große Siegel zittert auf dem Altar. Durch die Sprünge dringt Kälte.',['Das Siegel berühren','Noch einen Moment'])!==0)return;
    await mondlose();
  }
  if(wandelOk()){ezMerken();const r=await ask('Das große Siegel liegt gesprungen auf dem Altar.',['Das Siegel zerschlagen','Das Siegel neu weihen']);if(r===1)return endingW()}
  else await Nar(riss()<WANDEL_RISSE?'Man könnte das Siegel neu weihen, damit es die Wahrheit zeigt. Aber dafür hat Kael zu oft weggesehen.':'Man könnte das Siegel neu weihen, damit es die Wahrheit zeigt. Aber wer würde Kael dabei vertrauen? Es war nie jemand da, für den {er|sie} etwas riskiert hat.');
  await siegelBruch();
  await endingC();
}
{const alt=trig;trig=async function(x,y){
  const n=S.map==='dom'?finaleStufe():0;
  if(n&&S.dir===2){// nur auf dem Weg nach unten, Richtung Portal
    if(n===1&&y>=7){await finaleMagnus();return true}
    if(n>1&&y>=18){await Nar('Kael bleibt vor dem Portal stehen.');await K('Noch nicht. Erst das Siegel auf dem Altar.');await stepBack();return true}
  }
  return alt(x,y);
}}
// Nach Aurelians Fall kämpft in der Kathedrale niemand mehr für ihn
{const enc=Object.getOwnPropertyDescriptor(MAPS.dom,'enc').get;Object.defineProperty(MAPS.dom,'enc',{configurable:true,get(){return finaleStufe()?null:enc()}})}
{const alt=ents0;ents0=function(){
  const a=alt(),n=S.map==='dom'?finaleStufe():0;if(!n)return a;
  const r=a.filter(e=>!/^df\d$/.test(e.id));
  r.push({id:'domfeuer',x:7,y:3,fire:1,talk:finalRast},{id:'domsiegel',x:10,y:1,spot:1,talk:finaleAltar},{id:'domsiegel2',x:11,y:1,spot:1,talk:finaleAltar});
  if(n>1)r.push({id:'domMagnus',x:13,y:8,look:'magnus',talk:()=>Nar('Magnus hat sein Siegel abgenommen. Er dreht es in den Händen und sieht nicht auf.')});
  return r}}
// Zielhilfe: goalTgt() in js/start.js fragt zuerst mutterZiel()
{const alt=mutterZiel;mutterZiel=function(){
  const n=finaleStufe();
  if(n===1)return S.map==='dom'?{map:'dom',x:10,y:7,t:'Ziel: Zum Portal. Vorher am Feuer rasten'}:{map:'dom',t:'Ziel: Zurück in die Kathedrale von Aurenhall'};
  if(n)return S.map==='dom'?{map:'dom',id:'domsiegel',t:n===2?'Ziel: Das Siegel auf dem Altar. Vorher am Feuer rasten':'Ziel: Das Siegel auf dem Altar'}:{map:'dom',t:'Ziel: Zurück in die Kathedrale von Aurenhall'};
  return alt()}}

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
 'Das Feuer in der Schale brennt ruhig weiter. Kurz rasten?':'The fire in the bowl burns on, calm and steady. Rest for a moment?',
 'Eine Weile sagt niemand etwas. Nur das Feuer knistert.':'For a while no one says a word. Only the fire crackles.',
 'Zeig mir deine Hände. ...Sie zittern.':"Show me your hands. ...They're shaking.",
 'Er hat mir beigebracht, wie man {ein Schwert|eine Sense} hält. Mit diesen Händen.':'He taught me how to hold a {sword|scythe}. With these hands.',
 'Er hat mir beigebracht, wie man {ein Schwert|eine Sense} hält.':'He taught me how to hold a {sword|scythe}.',
 'Setz dich, {Kleiner|Kleine}. Trauern darf man auch um die Falschen.':"Sit down, kid. You're allowed to grieve for the wrong people, too.",
 '*spitzt die Ohren und sieht zum Portal*':'*pricks up his ears and looks toward the portal*',
 'Da draußen sind Stiefel. Viele.':'There are boots out there. A lot of them.',
 'Das Feuer brennt niedriger als vorhin. Die Luft ist kalt geworden.':'The fire burns lower than before. The air has turned cold.',
 'Jahrelang habe ich mir ausgemalt, was ich ihm sage. Und dann waren es Äpfel.':'All these years I pictured what I would say to him. And then it was apples.',
 'Trink das. Frag nicht, was drin ist.':"Drink this. Don't ask what's in it.",
 'Hört ihr das? Jemand summt.':'Do you hear that? Someone is humming.',
 'Kael... das bist du.':"Kael... that's you.",
 'Es ist noch nicht vorbei. Das Siegel da oben. Es atmet.':"It isn't over yet. The seal up there. It's breathing.",
 'Hinter dem Portal hallen Stiefel. Wer jetzt weitergeht, trifft auf sie.':'Boots echo beyond the portal. Go on now, and you will meet them.',
 'Ihnen entgegengehen':'Go to meet them','Noch einen Moment':'One more moment',
 'Magnus bleibt auf den Knien. Oben auf dem Altar knackt das große Siegel, ganz leise.':'Magnus stays on his knees. Up on the altar the great seal cracks, very softly.',
 'Das große Siegel liegt auf dem Altar. Es ist noch warm.':'The great seal lies on the altar. It is still warm.',
 'Das große Siegel zittert auf dem Altar. Durch die Sprünge dringt Kälte.':'The great seal trembles on the altar. Cold seeps through the cracks.',
 'Das Siegel berühren':'Touch the seal',
 'Kael bleibt vor dem Portal stehen.':'Kael stops in front of the portal.',
 'Noch nicht. Erst das Siegel auf dem Altar.':'Not yet. First the seal on the altar.',
 'Magnus hat sein Siegel abgenommen. Er dreht es in den Händen und sieht nicht auf.':'Magnus has taken off his seal. He turns it over in his hands and does not look up.',
 'Ziel: Zum Portal. Vorher am Feuer rasten':'Goal: To the portal. Rest by the fire first',
 'Ziel: Das Siegel auf dem Altar. Vorher am Feuer rasten':'Goal: The seal on the altar. Rest by the fire first',
 'Ziel: Das Siegel auf dem Altar':'Goal: The seal on the altar',
 'Ziel: Zurück in die Kathedrale von Aurenhall':'Goal: Back to the cathedral of Aurenhall',
 'In einer Feuerschale neben dem Altar brennt noch Licht. Für einen Moment ist es still.':'A light still burns in a fire bowl beside the altar. For a moment, all is quiet.'
});
