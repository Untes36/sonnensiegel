// Sunseal · Das Marktviertel: Fischtisch, Markttage und Figuren auf dem Platz von Aurenhall, dazu Gottfrieds Fass in der Möwenbucht
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach domviertel.js, vor markt.js).
// Hier steht nur, was man sieht. Die Geschichte vom Fisch am Freitag steht in js/markt.js.

/* ---------- Dinge ---------- */
{const K='#1a1020';
const fisch=(R,x,y,c='#8aa4bc',h='#dce8f0',d='#4a6480')=>{R(x-1,y-1,10,5,K);R(x,y,7,3,c);R(x,y,7,1,h);R(x,y+2,7,1,d);R(x+7,y-1,2,2,c);R(x+7,y+2,2,2,d);R(x+1,y+1,1,1,K)};
// Tischplatte mit Beinen und Tuch, b Felder breit
const tisch=(R,x,y,w,t,t2)=>{R(x-1,y+14,w+2,3,'rgba(10,8,24,.3)');R(x-1,y,w+2,15,K);R(x,y+1,w,5,'#c89a62');R(x,y+1,w,1,'#e6c088');R(x,y+6,w,6,t);for(let i=0;i<w;i+=8)R(x+i,y+6,4,6,t2);R(x,y+11,w,1,'rgba(20,10,30,.35)');for(const a of[1,w-3])R(x+a,y+12,2,3,'#7e5434')};
Object.assign(ORT_BILD,{
  // Veronikas Tisch, zwei Felder. e.v: 0 fast leer, 1 voll, 2 geschlossen (Zettel auf dem Tisch)
  mvtisch(R,x,y,e){tisch(R,x,y,32,'#3a6a94','#e8eef4');
    // Stange mit dem hölzernen Fisch
    R(x+1,y-20,3,22,K);R(x+2,y-19,1,20,'#a87a48');R(x-8,y-22,19,9,K);R(x-6,y-20,12,5,'#d8a040');R(x-6,y-20,12,1,'#ffe08a');R(x+6,y-21,3,2,'#d8a040');R(x+6,y-16,3,2,'#a87020');R(x-4,y-19,1,1,K);
    if(e.v===2){R(x+11,y-3,14,8,K);R(x+12,y-2,12,6,'#f6ecd0');R(x+14,y,8,1,'#7a6a5a');R(x+14,y+2,5,1,'#7a6a5a');return}
    R(x+5,y-2,20,5,K);R(x+6,y-1,18,3,'#c4dcec');for(let i=0;i<6;i++)R(x+7+i*3,y-1+(i&1),1,1,'#ffffff');
    if(e.v){fisch(R,x+6,y-4);fisch(R,x+16,y-4,'#a8a0b4','#ece8f4','#645a7c');fisch(R,x+10,y-1,'#c89a5a','#f4d8a0','#8a5c2a')}else fisch(R,x+10,y-3);
    R(x+26,y-1,5,4,K);R(x+27,y,3,2,'#c8d0d8')},
  // Der Platz neben Veronika. e.v: 1 leerer Korb, 2 Glas mit Münzen auf einem Schemel
  mvplatz(R,x,y,e){R(x+1,y+13,15,3,'rgba(0,0,0,.28)');
    if(e.v===2){R(x+2,y+6,13,9,K);R(x+3,y+7,11,2,'#c89a62');R(x+4,y+9,2,5,'#7e5434');R(x+11,y+9,2,5,'#7e5434');R(x+4,y-4,9,11,K);R(x+5,y-3,7,9,'#a8c8d8');R(x+5,y-3,1,9,'#e8f8ff');for(let j=0;j<4;j++)for(let i=0;i<3;i++)R(x+6+i*2,y+4-j*2,1,1,(i+j)%2?'#f0c040':'#c8901c');R(x+4,y-5,9,2,'#8a5c34');return}
    R(x+1,y+4,15,11,K);R(x+2,y+5,13,9,'#b8844a');R(x+3,y+6,11,3,'#3a2418');for(let j=0;j<5;j+=2)R(x+2,y+9+j,13,1,'#7a4c2a');for(let i=0;i<13;i+=3)R(x+2+i,y+9,1,5,'#d8a468');R(x+4,y-1,9,1,K);R(x+3,y,2,5,K);R(x+12,y,2,5,K)},
  // Gottfrieds letzte Lieferung: ein Fass, obenauf das Auftragsbuch.
  mvfass(R,x,y){R(x,y+13,17,3,'rgba(0,0,0,.3)');
    R(x+1,y-1,14,16,K);R(x+2,y,12,14,'#a8743e');R(x+2,y,3,14,'#c89458');R(x+11,y,3,14,'#7a4c2a');for(const j of[2,10])R(x+1,y+j,14,2,'#6a6c7c');R(x+5,y+5,6,4,'#f0e4c4');R(x+6,y+6,4,1,'#5a4634');
    R(x+3,y-5,11,6,K);R(x+4,y-4,9,4,'#8a3a34');R(x+4,y-1,9,1,'#f0e4c4');R(x+4,y-4,9,1,'#b85a4a')},
  // Käsetisch an Markttagen, zwei Felder
  mvkaese(R,x,y){tisch(R,x,y,32,'#c8903a','#f6ecd8');for(const[a,c,h]of[[2,'#e8b840','#fff0a0'],[12,'#d8783a','#ffc080'],[22,'#e8dcb8','#fffaf0']]){R(x+a-1,y-5,10,8,K);R(x+a,y-4,8,6,c);R(x+a,y-4,8,2,h)}R(x+6,y-1,1,1,'#a87a20');R(x+4,y,1,1,'#a87a20')},
  // Eierkorb an Markttagen
  mveier(R,x,y){R(x,y+13,17,3,'rgba(0,0,0,.28)');for(const[a,b]of[[3,3],[7,2],[11,3],[5,1],[9,1]]){R(x+a-1,y+b,5,6,K);R(x+a,y+b+1,3,4,a%2&&a!==7?'#f6ecdc':'#e0b890')}R(x,y+6,16,9,K);R(x+1,y+7,14,7,'#b8844a');for(let i=0;i<14;i+=2)R(x+1+i,y+7+(i&2),1,4,'#7a4c2a')},
  // Der Hut des Fiedlers mit ein paar Münzen; daneben steigen Noten auf
  mvhut(R,x,y){R(x+1,y+13,15,2,'rgba(0,0,0,.28)');R(x+1,y+9,14,5,K);R(x+2,y+10,12,3,'#4a6a4a');R(x+4,y+7,8,4,K);R(x+5,y+8,6,2,'#22301f');R(x+6,y+8,2,1,'#f0c040');R(x+9,y+9,1,1,'#ffe08a');
    for(let i=0;i<3;i++){const k=(now/2200+i/3)%1,a=x+6+Math.sin(k*7+i*2)*5|0,b=y-6-k*20|0;g.globalAlpha=Math.min(1,(1-k)*2);R(a+3,b+1,1,5,K);R(a,b+6,4,1,K);R(a+2,b,1,5,'#ffe8a0');R(a,b+4,3,2,'#ffe8a0');g.globalAlpha=1}}
})}

/* ---------- Figuren ---------- */
Object.assign(LK,{
  veronika:{hair:'#a84a2c',hs:'long',fem:1,skin:'#eebc98',a:{t:'robe',c:'#3a6a94',trim:'#e8eef4',sash:'#c89a62'}},
  gottfried:{hair:'#b8b0a8',hs:'short',beard:'#c8c0b8',skin:'#d09870',a:{t:'tunic',c:'#4a6a7a'},legs:'#4a4034',h:{t:'hut',c:'#c8a83a'}},
  mvludolf:{hair:'#6a4428',hs:'short',beard:'#6a4428',skin:'#eab48c',a:{t:'tunic',c:'#c8903a'},legs:'#5a4634'},
  mvberthild:{hair:'#d8b070',hs:'long',fem:1,skin:'#f4ccac',a:{t:'robe',c:'#7a8a4a',trim:'#f0e4c4'},h:{t:'hut',c:'#c85a4a'}},
  mvfiedler:{hair:'#2a2028',hs:'long',skin:'#d8a478',a:{t:'tunic',c:'#7a3a5a'},legs:'#3a3044',cape:'#c8903a',h:{t:'hut',c:'#4a6a4a'}}});
Object.assign(NF,{
  veronika:{f:'dutt',auge:'schmal',iris:'#4a8a6a',alt:1,breit:1,freck:1,schuerze:'#f0ece4'},
  gottfried:{f:'kurz',bart:'voll',auge:'klein',iris:'#4a7a9a',alt:2,hut:'suedwester'},
  mvludolf:{f:'glatze',bart:'voll',auge:'rund',iris:'#6a4a2a',breit:2,schuerze:'#f6ecd8'},
  mvberthild:{f:'mittel',auge:'rund',iris:'#5a7a4a',hut:'kopftuch',schuerze:'#f0ece4'},
  mvfiedler:{f:'mittel',auge:'weich',iris:'#6a4a7a',stoppel:1,hut:'feder'}});
for(const k of['veronika','gottfried','mvludolf','mvberthild','mvfiedler'])nfAnmelden(k);
Object.assign(PORT,{Veronika:'veronika',Gottfried:'gottfried',Ludolf:'mvludolf',Berthild:'mvberthild',Fiedler:'mvfiedler'});
