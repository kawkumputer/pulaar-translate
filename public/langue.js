// Reconnaît si un texte est en français ou en pulaar, dans le navigateur : rien
// n'est envoyé, et le quota de traductions n'est pas touché.
//
// FICHIER GÉNÉRÉ par AI-Pulaar (scripts/nllb/ecrire_detecteur_langue_js.py) :
// ne pas retoucher POIDS à la main.
//
// Pourquoi : quand on tape du pulaar dans le sens français → pulaar, le modèle
// invente (« jam ñali » donnait « Fibre optique »). La page propose donc de
// changer de sens. Elle ne le change jamais toute seule.
//
// Régression logistique sur les suites de 1 à 4 lettres. Les lettres propres au
// pulaar sont repliées (ɓ → b…), car beaucoup de visiteurs écrivent sans elles.

const BIAIS = 1.24;
const POIDS = {" a":-3.98," a ":-5.02," a l":-0.01," ac":0.01," ai":-0.38," ai ":0.04," am":2.21," am ":0.65," ap":-0.01," ar":0.28," au":-1.17," au ":0.04," av":0.02," b":-0.88," ba":-0.05," bo":0.03," bu":-0.04," bur":0.01," c":0.13," ca":0.03," ce":0.08," ch":-1.12," cha":-0.04," co":-0.04," com":0.02," con":0.04," cu":0.01," d":-3.13," d ":-1.14," da":0.74," de":-4.78," de ":-8.8," dee":0.04," den":0.04," des":-0.07," do":0.01," du":-0.05," du ":-4.8," dum":0.05," e":-2.05," e ":10.91," el":0.01," en ":0.01," ene":0.74," es":-1.45," est":-1.46," et":-3.41," et ":-0.7," ex":0.01," f":-1.09," g":0.55," gal":0.56," gi":0.25," go":0.04," gr":-1.11," gra":-0.15," h":3.2," ha":-0.02," he":0.71," he ":-0.01," ho":0.12," hol":-0.01," i":-2.79," il":-0.66," il ":-1.2," in":0.08," ina":1.63," ine":0.01," j":-0.95," j ":-0.7," ja":-0.02," je":-1.82," je ":-2.05," jo":0.38," k":1.63," ka":-0.21," ke":-0.03," ko":1.02," ko ":0.3," ku":-0.03," l":-1.64," l ":-4.53," l a":0.01," l e":-0.01," la":-0.17," la ":-4.53," laa":0.05," le":-0.04," le ":-3.88," les":0.07," ley":0.03," m":0.01," ma":-1.27," maa":-0.02," mal":-0.61," mar":-0.01," mb":2.3," mba":0.2," me":-0.05," mi":0.19," mi ":0.7," mo":-1.3," mu":0.33," mum":-0.01," n":1.94," n ":-1.19," na":0.05," naa":-0.01," nd":1.84," nde":1.4," ng":2.21," nga":0.02," nj":1.29," no":-1.01," nom":-0.33," nou":-0.01," o":0.05," o ":0.11," oo":-0.02," or":-0.01," ou":-0.79," ou ":0.08," p":0.1," pa":-0.07," par":-0.01," pas":0.01," pi":0.91," pl":0.02," po":0.03," pou":0.02," pr":-1.62," pre":0.01," pro":-0.02," q":-1.99," qu":-2.0," que":-0.07," qui":-0.03," r":-1.51," re":-0.43," s":-0.43," sa":0.07," sar":0.13," se ":-0.03," t":-0.12," ta":0.06," te":-0.01," tee":-0.01," ti":0.04," to ":-0.01," tr":0.03," tu ":-0.21," u":-0.03," un":-3.13," un ":-1.24," une":0.01," v":-3.59," va":-0.06," ve":-0.01," vi":-0.01," vo":-0.06," w":1.83," wa":-0.25," we":-0.01," wo":-0.11," won":0.07," wu":0.01," y":1.69," y ":-1.1," ya":0.05," ye":-0.02," yi":0.11," yo":0.07,"a":-1.53,"a ":0.79,"aa":15.56,"aa ":1.71,"aab":0.05,"aad":0.03,"aade":-0.09,"aag":0.01,"aal":-0.04,"aam":0.28,"aan":1.6,"aand":0.01,"aar":-0.09,"aare":-0.01,"aas":-0.02,"aaw":0.06,"ab":-0.06,"abb":0.01,"ac":-0.09,"ad":0.04,"ade":-0.16,"ade ":-0.12,"af":0.3,"ag":-0.8,"age":-2.2,"age ":-1.6,"ago":-0.01,"ah":0.19,"ai":-9.65,"ai ":-0.8,"air":-0.47,"aire":-0.38,"ais":0.04,"ait":0.05,"ait ":-0.06,"ak":-0.04,"akk":0.05,"al":1.86,"al ":3.14,"ali":-1.04,"all":0.23,"alla":0.02,"alle":0.13,"am":1.93,"am ":2.17,"an":-0.68,"an ":0.01,"anc":-0.04,"and":-0.89,"ang":-0.58,"ani ":-0.01,"ann":1.55,"annd":0.03,"ans":-0.02,"ans ":-0.03,"ant":-0.16,"ant ":0.05,"ap":0.02,"ara":0.34,"ard":-0.3,"are ":0.01,"as":0.01,"as ":0.01,"ass":-0.46,"at":0.04,"at ":1.69,"ata":0.07,"ati":-1.38,"atio":-0.63,"au":-6.25,"au ":-2.06,"av":0.06,"aw":1.62,"ay":0.15,"b":1.47,"ba":0.01,"ba ":-0.25,"bb":2.65,"be":3.04,"be ":2.36,"bi":0.93,"bi ":0.05,"bl":-1.11,"ble":0.02,"bou":0.01,"br":-2.15,"bre":-0.27,"bre ":-0.13,"bu":2.14,"bur":0.03,"c":-7.31,"cc":3.71,"cce":0.06,"ce":-0.06,"ce ":-0.03,"ch":-4.23,"cha":0.06,"che":-1.29,"che ":-0.06,"cl":-0.01,"co":-1.0,"com":-0.02,"con":-0.03,"cou":0.02,"cr":-0.21,"ct":-0.22,"cu":0.18,"d":0.51,"d ":-5.38,"da":2.25,"daa":-0.07,"dd":3.65,"dde":0.33,"dde ":-0.03,"de":4.18,"de ":3.98,"de l":0.02,"dee":0.02,"den":0.12,"des":-0.09,"des ":-0.05,"di":1.05,"di ":1.87,"dia":0.01,"dii":0.36,"dir":0.3,"do":2.31,"do ":1.66,"doo":0.05,"dr":-0.91,"dre":0.01,"du":1.34,"du ":-0.32,"dum":-0.02,"dum ":0.05,"duu":0.04,"e":-1.66,"e ":-2.02,"e a":0.05,"e a ":-0.45,"e c":-0.01,"e d":-0.78,"e de":0.03,"e e ":0.23,"e h":-0.01,"e k":0.05,"e l":-0.57,"e l ":0.01,"e la":0.02,"e p":-0.01,"e s":-0.12,"e v":0.01,"e w":-0.01,"ea":-1.67,"eau":-0.49,"eau ":-0.08,"eb":-0.03,"ec":0.09,"ecc":0.5,"ed":-0.05,"edd":0.05,"ede":-0.01,"edi":-0.02,"ee":8.37,"ee ":-2.8,"eed":-0.06,"eej":0.02,"een":1.12,"eer":2.24,"eer ":0.2,"eere":0.02,"eew":-0.02,"ef":0.21,"eg":-1.13,"ega":-0.62,"ei":-0.71,"ej":0.05,"ek":0.01,"el":0.92,"elle":-1.15,"em":-1.17,"emb":-0.03,"eme":-0.51,"emen":-0.02,"en":-0.87,"en ":0.52,"end":-1.68,"ene ":0.72,"enn":0.01,"ent":0.03,"ent ":-0.52,"ep":-0.4,"er":-2.37,"er ":-2.45,"ere":4.35,"ere ":4.48,"es":-0.45,"es ":-3.01,"es d":-0.01,"est":-1.94,"est ":-1.46,"et":-1.37,"et ":0.19,"eta":-0.05,"etr":-0.01,"eu":-6.33,"eu ":0.01,"eur":-0.87,"eur ":-0.02,"eux ":-0.04,"ew":0.91,"ex":-0.07,"ey":1.37,"eyd":0.05,"fai":-0.01,"ff":-0.01,"ft":0.87,"g":-0.01,"ga":1.27,"gal":3.07,"gal ":0.75,"gall":0.34,"ge":-0.55,"ge ":-1.89,"gg":3.18,"gi":0.26,"gn":-0.04,"go":4.03,"go ":0.01,"gol":3.09,"gol ":2.17,"goll":0.01,"gr":-2.33,"gra":-0.86,"gran":-0.04,"gu":1.37,"gu ":1.4,"gue":-0.03,"h":-0.9,"ha":-0.25,"haa":-0.03,"ham":-0.01,"ho":0.01,"hol":0.01,"i":-2.84,"i ":6.23,"i h":0.01,"i n":0.01,"ia":-2.94,"ic":-0.77,"id":-0.25,"ide":-1.31,"ie":-8.99,"ie ":-1.74,"ien":-0.41,"ien ":0.01,"ier":-1.09,"ier ":-0.02,"ig":-0.52,"ii":11.27,"ii ":1.68,"iid":-0.03,"iin":0.04,"ik":0.04,"il":-2.09,"il ":-1.96,"ill":-0.06,"ille":0.02,"im":0.93,"in":1.4,"ina":1.19,"ina ":1.63,"inde":0.01,"inn":0.04,"io":-3.91,"ion":-2.81,"ion ":-1.31,"iq":-0.07,"iqu":-0.06,"ique":-0.06,"ir":3.82,"ir ":0.02,"ira":0.03,"ird":0.82,"irde":-0.04,"ire":-1.17,"ire ":-0.86,"is":-2.05,"is ":0.12,"it":-0.84,"it ":-0.29,"ite":0.02,"ite ":-0.54,"iv":-0.03,"iy":1.99,"j":3.6,"j ":-0.74,"ja":1.24,"je ":-0.01,"ji":2.03,"ji ":-0.12,"jo":0.1,"jou":-0.03,"k":9.5,"ka":0.88,"kaa":0.07,"kal":0.02,"ke":0.92,"ki":-0.13,"kk":2.08,"ko":2.18,"ko ":0.71,"ku":0.4,"l ":0.21,"l a":0.01,"la":0.01,"la ":-0.43,"laa":0.33,"lal":0.04,"lal ":0.04,"ld":0.6,"le":-0.28,"le ":-3.96,"ley":0.01,"leyd":0.01,"ll":0.79,"lla":0.11,"lla ":-0.02,"lle":0.02,"lli":0.02,"ln":0.01,"lo":-0.34,"m":0.02,"m ":1.98,"ma":-1.6,"ma ":1.08,"maa":0.56,"mad":-0.01,"mai":-0.06,"mal":-0.88,"man":-1.33,"mar":-0.01,"mb":0.01,"mbe":0.01,"mbre":-0.03,"md":0.29,"me":-4.42,"me ":-2.36,"men":-0.04,"men ":0.34,"ment":-0.05,"mi ":-0.04,"mmb":0.02,"mme":0.01,"mme ":-0.01,"mo":-0.03,"mo ":-0.01,"moi":-0.05,"mp":0.01,"mu":0.98,"mu ":0.01,"n":-1.05,"n ":-0.68,"n a":-0.02,"n d":0.03,"n n":0.02,"na":2.51,"na ":2.69,"naa":0.72,"nc":-0.99,"nce":-0.19,"nce ":-0.02,"nd":1.43,"nd ":0.02,"nde":1.25,"nde ":0.64,"ndi":0.84,"ndi ":-0.01,"ndir":0.83,"ndu":0.23,"ndu ":0.03,"ne":-1.9,"ne ":-0.01,"nee ":-0.05,"ng":3.17,"nga":0.39,"ngal":0.04,"ngo":-0.12,"ngol":0.01,"ngu":0.04,"ngu ":-0.01,"ni":0.06,"ni ":0.46,"nii":0.03,"nj":0.98,"nk":0.01,"nn":2.39,"nnd":2.15,"nnde":0.01,"nne":-0.45,"nng":0.09,"no":0.01,"no ":0.18,"nom":-0.55,"noo":0.25,"nou":0.01,"ns":-2.81,"ns ":-1.05,"nt":-2.18,"nt ":-3.59,"nte":-0.01,"o":-1.91,"o ":10.79,"o a":-0.01,"o n":0.03,"o w":0.02,"oc":-0.01,"od":0.02,"of":0.15,"oi":-6.41,"oi ":-1.08,"oir":-0.04,"ok":0.08,"okk":-0.01,"ol":4.11,"ol ":5.06,"oll":-0.03,"om":-1.03,"omb":-0.13,"omm":-0.05,"omme":-0.02,"on":-2.93,"on ":0.06,"onde":-0.11,"ondi":0.42,"onn":-0.24,"onne":-0.69,"ons":-0.04,"ons ":0.02,"ont":-0.01,"oo":11.46,"oo ":-0.1,"ood":0.06,"oon":-0.1,"oor":0.98,"oore":0.26,"oow":0.01,"orde":0.03,"ore":1.1,"ore ":0.01,"ort":-0.01,"ou":-12.82,"ou ":-1.46,"our":-1.19,"our ":-0.03,"ous":0.08,"ous ":0.02,"out":0.01,"ow":0.44,"oy":0.05,"p":-4.26,"pa":-0.43,"par":-0.42,"pas":0.01,"pe":-0.01,"ph":-0.01,"pi":0.92,"pl":-1.27,"pou":0.01,"pour":-0.01,"pp":0.89,"pr":-2.4,"pre":-0.05,"pro":-0.05,"pu":-0.01,"q":-4.6,"qu":-4.45,"que":-1.31,"que ":-0.35,"qui":0.06,"qui ":-0.05,"r":-1.81,"r ":-6.38,"r l":-0.01,"ra":-0.46,"ra ":0.01,"raa":-0.02,"rai":-0.03,"ran":-0.07,"rand":-0.01,"rc":0.04,"rd":0.06,"rd ":0.02,"rde":1.27,"rde ":1.98,"re":-1.13,"re ":-0.04,"res":-0.01,"res ":0.01,"ri":-0.03,"ri ":-0.09,"rie":-0.05,"rm":-0.1,"ro":-0.93,"rr":-1.56,"rre":0.01,"rs":0.02,"rs ":-0.03,"ru":1.47,"ru ":1.95,"s":-2.07,"s ":-9.69,"s a":-0.04,"s d":-0.06,"s de":-0.06,"s e":0.02,"s l":-0.01,"s p":0.02,"s s":0.01,"sa":1.06,"sar":0.07,"sd":0.01,"se":-1.14,"se ":-1.17,"si":0.14,"so":-0.01,"so ":-0.03,"son":-0.06,"son ":-0.01,"ss":-3.49,"sse":-0.28,"st":-2.74,"st ":-1.33,"su":0.02,"t":-0.04,"t ":-7.6,"t a":0.02,"t de":0.02,"t l":0.02,"ta":0.29,"taa":0.84,"tai":-0.03,"te":-1.22,"te ":-3.84,"tee":1.94,"tere":0.58,"ti":0.47,"ti ":0.61,"tii":0.31,"tin":0.04,"tio":-2.01,"tion":-2.01,"to":1.88,"to ":0.5,"too":-0.01,"tr":-4.09,"tra":0.01,"tre":-1.66,"tre ":-1.11,"ts ":-0.01,"tt":0.16,"tta":0.01,"tu":0.52,"tud":-0.03,"tude":0.01,"u":-2.01,"u ":0.86,"ua":-0.01,"ub":0.27,"uc":0.01,"ud":3.37,"ude":2.09,"ude ":2.21,"ue":-5.07,"ue ":-2.45,"ui":-5.48,"ui ":-1.37,"uk":0.06,"um":1.52,"um ":0.44,"un":-0.58,"un ":-0.87,"une":-0.05,"une ":-0.27,"ur":0.07,"ur ":-0.9,"ure":-0.92,"ure ":-0.01,"uru":0.02,"us":-0.06,"us ":-0.06,"ut":-0.58,"ut ":-0.06,"uu":7.9,"uur":0.42,"uv":0.02,"ux":-0.6,"ux ":-0.53,"v":-10.08,"va":-0.66,"ve":-2.48,"vi":-0.69,"vo":-0.38,"w":10.95,"wa":-0.24,"wal":-0.02,"we":-0.11,"wi":-0.12,"wo":0.76,"won":0.07,"wr":0.01,"wu":-0.04,"x":-4.45,"x ":-1.26,"y":4.49,"y ":-0.61,"ya":0.77,"yd":0.04,"ye":0.05,"yi":1.24,"yo":0.59,"z":-2.27,"z ":-0.48};

const REPLI = { 'ɓ': 'b', 'ɗ': 'd', 'ŋ': 'n', 'ñ': 'n', 'ƴ': 'y', 'œ': 'oe', 'æ': 'ae' };

function replier(texte) {
  const s = texte.toLowerCase().replace(/[ɓɗŋñƴœæ]/g, (c) => REPLI[c])
    .normalize('NFD').replace(/\p{M}/gu, '');
  return (s.match(/[a-z]+/g) || []).join(' ');
}

// Positif : pulaar. Négatif : français.
export function score(texte) {
  const s = ` ${replier(texte)} `;
  const vus = new Set();
  for (let n = 1; n <= 4; n++) {
    for (let i = 0; i + n <= s.length; i++) vus.add(s.slice(i, i + n));
  }
  vus.delete(' ');
  let somme = 0;
  for (const g of vus) somme += Object.hasOwn(POIDS, g) ? POIDS[g] : 0;
  return BIAIS + somme / Math.sqrt(Math.max(vus.size, 1));
}

// 'pul', 'fr', ou null dans le doute. Les seuils sont hauts exprès : une fausse
// alerte gêne tout le monde, un oubli laisse seulement la page comme avant.
export function detecterLangue(texte) {
  const replie = replier(texte);
  if (replie.replace(/ /g, '').length < 3) return null;
  const mots = replie.split(' ');
  if (mots.every((m) => m.length < 3)) return null; // « ɓ ɗ ŋ ñ ƴ », « A B C »
  // ɓ ɗ ŋ ƴ n'existent pas en français ; un mot pulaar cité dans une phrase
  // française ne suffit pourtant pas à la faire passer pour du pulaar.
  const s = score(texte) + (/[ɓɗŋƴ]/i.test(texte) ? 2 : 0);
  if (s > (mots.length === 1 ? 3 : 2)) return 'pul';
  if (s < -3) return 'fr';
  return null;
}

// Le sens à proposer si le texte n'est pas dans la langue attendue, sinon null.
export function sensPropose(texte, direction) {
  const langue = detecterLangue(texte);
  if (langue === 'pul' && direction === 'fr → pul') return 'pul → fr';
  if (langue === 'fr' && direction === 'pul → fr') return 'fr → pul';
  return null;
}
