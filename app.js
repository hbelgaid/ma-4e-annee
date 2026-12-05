
(()=>{
/* =====================================================================
   DONNÉES — programme du Québec, 2e cycle du primaire (4e année)
   ===================================================================== */

/* ---------- Français : conjugaison ---------- */
const V={
 avoir:["ai as a avons avez ont","av","av","aur","eu"],
 "être":["suis es est sommes êtes sont","ét","ét","ser","été"],
 aimer:["aime aimes aime aimons aimez aiment","aim","aim","aimer","aimé"],
 jouer:["joue joues joue jouons jouez jouent","jou","jou","jouer","joué"],
 parler:["parle parles parle parlons parlez parlent","parl","parl","parler","parlé"],
 manger:["mange manges mange mangeons mangez mangent","mange","mang","manger","mangé"],
 commencer:["commence commences commence commençons commencez commencent","commenç","commenc","commencer","commencé"],
 aller:["vais vas va allons allez vont","all","all","ir","allé",1],
 arriver:["arrive arrives arrive arrivons arrivez arrivent","arriv","arriv","arriver","arrivé",1],
 dire:["dis dis dit disons dites disent","dis","dis","dir","dit"],
 faire:["fais fais fait faisons faites font","fais","fais","fer","fait"],
 finir:["finis finis finit finissons finissez finissent","finiss","finiss","finir","fini"],
 venir:["viens viens vient venons venez viennent","ven","ven","viendr","venu",1],
 tenir:["tiens tiens tient tenons tenez tiennent","ten","ten","tiendr","tenu"],
 pouvoir:["peux peux peut pouvons pouvez peuvent","pouv","pouv","pourr","pu"],
 devoir:["dois dois doit devons devez doivent","dev","dev","devr","dû"],
 prendre:["prends prends prend prenons prenez prennent","pren","pren","prendr","pris"],
 rendre:["rends rends rend rendons rendez rendent","rend","rend","rendr","rendu"],
 voir:["vois vois voit voyons voyez voient","voy","voy","verr","vu"],
 vouloir:["veux veux veut voulons voulez veulent","voul","voul","voudr","voulu"],
 partir:["pars pars part partons partez partent","part","part","partir","parti",1],
 mettre:["mets mets met mettons mettez mettent","mett","mett","mettr","mis"],
 ouvrir:["ouvre ouvres ouvre ouvrons ouvrez ouvrent","ouvr","ouvr","ouvrir","ouvert"],
 savoir:["sais sais sait savons savez savent","sav","sav","saur","su"]};
const PRON=[["je"],["tu"],["il","elle"],["nous"],["vous"],["ils","elles"]];
const TEMPS={pr:["Indicatif présent","Aujourd'hui,"],im:["Imparfait","Autrefois,"],fu:["Futur simple","Demain,"],cd:["Conditionnel présent","Si j'avais le temps,"],pc:["Passé composé","Hier,"]};
const TRUCS={pr:"Au présent : nous → -ons, vous → -ez, ils/elles → -ent (attention : ils ont, sont, vont, font).",
 im:"À l'imparfait, les terminaisons sont toujours -ais, -ais, -ait, -ions, -iez, -aient.",
 fu:"Au futur simple, les terminaisons sont toujours -ai, -as, -a, -ons, -ez, -ont.",
 cd:"Conditionnel présent = radical du futur + terminaisons de l'imparfait : je chanterais, nous chanterions.",
 pc:"Passé composé = avoir ou être au présent + participe passé (mangé, fini, pris…). Avec être, on accorde : elles sont parties."};
const AVOIR="ai as a avons avez ont".split(" "),ETRE="suis es est sommes êtes sont".split(" ");
const IMP=["ais","ais","ait","ions","iez","aient"];
function forme(v,t,p,pr){const d=V[v];
 if(t==="pr")return d[0].split(" ")[p];
 if(t==="im")return (p===3||p===4?d[2]:d[1])+IMP[p];
 if(t==="fu")return d[3]+["ai","as","a","ons","ez","ont"][p];
 if(t==="cd")return d[3]+IMP[p];
 if(d[5]){const acc=(pr==="elle"?"e":pr==="ils"?"s":pr==="elles"?"es":"");return ETRE[p]+" "+d[4]+acc}
 return AVOIR[p]+" "+d[4]}
function phrase(mk,pr,f){const s=(pr==="je"&&/^[aeéèêiouh]/i.test(f))?"j'"+f:pr+" "+f;return mk+" "+s+"."}

/* Chasse au verbe : [phrase, position du verbe, transformation] */
const CHASSE=[
 ["Mon frère joue au hockey après l'école.",2,"joue → jouait"],
 ["Les enfants construisent un fort de neige.",2,"construisent → construiront"],
 ["Demain, nous irons à la cabane à sucre.",2,"irons → allons"],
 ["Ma grand-mère prépare une délicieuse tourtière.",2,"prépare → préparait"],
 ["Le chat dormait sur le sofa du salon.",2,"dormait → dort"],
 ["Chaque matin, Léo mange des céréales.",3,"mange → mangera"],
 ["Les bernaches traversent le ciel d'automne.",2,"traversent → traversaient"],
 ["Tu finis toujours tes devoirs avant le souper.",1,"finis → finissais"],
 ["Mes amis viendront à ma fête samedi.",2,"viendront → viennent"],
 ["La neige couvre les toits du village.",2,"couvre → couvrait"],
 ["Hier soir, nous regardions un film drôle.",3,"regardions → regardons"],
 ["L'enseignante lit une histoire à la classe.",1,"lit → lisait"],
 ["Les érables deviennent rouges en octobre.",2,"deviennent → devenaient"],
 ["Vous parlez trop fort dans la bibliothèque.",1,"parlez → parliez"],
 ["Mon cousin habite à Gaspé.",2,"habite → habitait"],
 ["Les oiseaux chantent dans le grand arbre.",2,"chantent → chanteront"],
 ["Je mettrai ma tuque et mes mitaines.",1,"mettrai → mets"],
 ["Elle voulait un chiot pour son anniversaire.",1,"voulait → veut"],
 ["Le petit renard court dans la forêt.",3,"court → courait"],
 ["Nous prenons l'autobus jaune tous les jours.",1,"prenons → prendrons"],
 ["Pendant l'hiver, les ours dorment longtemps.",4,"dorment → dormaient"],
 ["Ma sœur fait de la planche à neige.",2,"fait → faisait"],
 ["Le soleil brillait sur le lac gelé.",2,"brillait → brille"],
 ["Les élèves sauront la réponse.",2,"sauront → savent"],
 ["Mon père répare la bicyclette rouge.",2,"répare → réparera"],
 ["Samuel de Champlain fonda Québec en 1608.",3,"fonda → fonde"],
 ["Les castors coupent des arbres près du ruisseau.",2,"coupent → coupaient"],
 ["Cet été, nous camperons au bord du lac.",3,"camperons → campons"]];

/* Classes de mots : phrase + [position, classe] */
const CL=[
 ["Le petit chien aboie fort.",[[0,"d"],[1,"a"],[2,"n"],[3,"v"]]],
 ["Une grande tempête frappe la ville.",[[0,"d"],[1,"a"],[2,"n"],[3,"v"],[4,"d"],[5,"n"]]],
 ["Mes amis mangent des pommes rouges.",[[0,"d"],[1,"n"],[2,"v"],[3,"d"],[4,"n"],[5,"a"]]],
 ["Cette jolie fleur pousse dans le jardin.",[[0,"d"],[1,"a"],[2,"n"],[3,"v"],[5,"d"],[6,"n"]]],
 ["Les enfants joyeux glissent sur la colline.",[[0,"d"],[1,"n"],[2,"a"],[3,"v"],[5,"d"],[6,"n"]]],
 ["Ton vélo bleu brille au soleil.",[[0,"d"],[1,"n"],[2,"a"],[3,"v"],[5,"n"]]],
 ["Notre enseignante raconte une histoire amusante.",[[0,"d"],[1,"n"],[2,"v"],[3,"d"],[4,"n"],[5,"a"]]],
 ["Plusieurs oiseaux migrateurs arrivent au printemps.",[[0,"d"],[1,"n"],[2,"a"],[3,"v"],[5,"n"]]],
 ["Ce gros chat noir dort.",[[0,"d"],[1,"a"],[2,"n"],[3,"a"],[4,"v"]]],
 ["Ma tante prépare une soupe chaude.",[[0,"d"],[1,"n"],[2,"v"],[3,"d"],[4,"n"],[5,"a"]]],
 ["Trois castors bâtissent un solide barrage.",[[0,"d"],[1,"n"],[2,"v"],[3,"d"],[4,"a"],[5,"n"]]],
 ["Leur maison longue abrite plusieurs familles.",[[0,"d"],[1,"n"],[2,"a"],[3,"v"],[4,"d"],[5,"n"]]],
 ["Cet érable magnifique donne une sève sucrée.",[[0,"d"],[1,"n"],[2,"a"],[3,"v"],[4,"d"],[5,"n"],[6,"a"]]],
 ["Les vieux bateaux traversent l'océan.",[[0,"d"],[1,"a"],[2,"n"],[3,"v"]]]];
const CLN={n:"Nom",d:"Déterminant",a:"Adjectif",v:"Verbe"};
const CLT={n:"C'est un nom : on peut mettre « le », « la », « un » ou « une » devant.",
 d:"C'est un déterminant : il se place devant le nom et l'annonce.",
 a:"C'est un adjectif : il décrit le nom (on peut ajouter « très » devant).",
 v:"C'est un verbe : il change quand on dit « hier » ou « demain », et on peut l'encadrer par « ne… pas »."};

/* Homophones : [phrase avec ___, bonne réponse, autre choix] */
const HOMO=[
 ["Julie ___ un nouveau sac.","a","à"],["Nous allons ___ la piscine.","à","a"],["Il ___ froid aux mains.","a","à"],
 ["Je pense ___ mes vacances.","à","a"],["Mon frère ___ perdu sa mitaine.","a","à"],["Elle joue ___ la marelle.","à","a"],
 ["Le ciel ___ gris ce matin.","est","et"],["J'aime les pommes ___ les poires.","et","est"],["Mon chien ___ très gentil.","est","et"],
 ["Paul ___ Sara sont cousins.","et","est"],["La soupe ___ trop chaude.","est","et"],["Il court ___ il saute.","et","est"],
 ["Les biscuits ___ délicieux.","sont","son"],["Léo range ___ pupitre.","son","sont"],["Mes parents ___ au travail.","sont","son"],
 ["Elle cherche ___ crayon.","son","sont"],["Les érables ___ rouges en automne.","sont","son"],
 ["Les élèves ___ fini l'examen.","ont","on"],["___ va au parc après l'école.","on","ont"],["Mes amis ___ une surprise pour moi.","ont","on"],
 ["Ce soir, ___ mange de la pizza.","on","ont"],["Les chats ___ faim.","ont","on"],
 ["Regarde ___ beaux nuages !","ces","ses"],["Léa range ___ crayons dans son étui.","ses","ces"],["___ pommes sont mûres.","ces","ses"],
 ["Mon oncle promène ___ deux chiens.","ses","ces"],
 ["___ est ton manteau ?","où","ou"],["Veux-tu du jus ___ du lait ?","ou","où"],["La ville ___ j'habite est grande.","où","ou"],
 ["Tu viens lundi ___ mardi ?","ou","où"],
 ["Mets ton sac ___-bas.","là","la"],["Ferme ___ porte, s'il te plaît.","la","là"],
 ["Mon chat ___ sauter très haut.","peut","peu"],["Il reste un ___ de lait.","peu","peut"]];
const HT={a:"On peut le remplacer par « avait » : c'est le verbe avoir, « a ».",
 "à":"On ne peut pas le remplacer par « avait » : c'est « à ».",
 est:"On peut le remplacer par « était » : c'est le verbe être, « est ».",
 et:"On peut le remplacer par « et puis » : c'est « et ».",
 sont:"On peut le remplacer par « étaient » : c'est le verbe être, « sont ».",
 son:"On peut le remplacer par « mon » : c'est « son ».",
 ont:"On peut le remplacer par « avaient » : c'est le verbe avoir, « ont ».",
 on:"On peut le remplacer par « il » : c'est « on ».",
 ces:"On peut ajouter « -là » après le nom (ces nuages-là) : on montre quelque chose, c'est « ces ».",
 ses:"On peut dire « les siens » ou « les siennes » : ce qui lui appartient, c'est « ses ».",
 ou:"On peut le remplacer par « ou bien » : c'est « ou » sans accent.",
 "où":"Il indique un lieu : on ne peut pas dire « ou bien », c'est « où » avec un accent.",
 la:"On peut le remplacer par « une » : c'est « la », le déterminant.",
 "là":"Il indique un endroit (ici, là-bas) : c'est « là » avec un accent.",
 peut:"On peut le remplacer par « pouvait » : c'est le verbe pouvoir, « peut ».",
 peu:"On peut le remplacer par « pas beaucoup » : c'est « peu »."};

/* Accords : [phrase, bonne réponse, distracteurs, truc] */
const ACC=[
 ["Les ___ chats dorment.","petits",["petit","petite","petites"],"« chats » est masculin pluriel, donc l'adjectif aussi : petits."],
 ["Ma sœur porte une robe ___.","verte",["vert","verts","vertes"],"« robe » est féminin singulier : on ajoute un e à l'adjectif."],
 ["Les fleurs ___ sentent bon.","blanches",["blanc","blancs","blanche"],"« fleurs » est féminin pluriel : blanche + s."],
 ["Les enfants ___ dans la cour.","jouent",["joue","joues","jouons"],"Le sujet « Les enfants » = ils : le verbe se termine par -ent."],
 ["Nous ___ nos devoirs.","finissons",["finis","finit","finissent"],"Avec « nous », le verbe se termine par -ons."],
 ["Mon ami et moi ___ au soccer.","jouons",["joue","jouent","jouez"],"« Mon ami et moi » = nous : jouons."],
 ["Un cheval, des ___.","chevaux",["chevals","chevauxs","chevales"],"Les noms en -al font souvent leur pluriel en -aux."],
 ["Un bateau, des ___.","bateaux",["bateaus","bateaues","bateau"],"Les noms en -eau prennent un x au pluriel."],
 ["Un jeu, des ___.","jeux",["jeus","jeues","jeu"],"Les noms en -eu prennent un x au pluriel (sauf pneu et bleu)."],
 ["Un travail, des ___.","travaux",["travails","travailx","travaus"],"Quelques noms en -ail font -aux au pluriel : travail, corail, vitrail."],
 ["Un chanteur, une ___.","chanteuse",["chanteure","chantrice","chanteuze"],"Beaucoup de noms en -eur font -euse au féminin."],
 ["Un acteur, une ___.","actrice",["acteuse","acteure","actrise"],"Les noms en -teur font souvent -trice au féminin."],
 ["Un garçon sportif, une fille ___.","sportive",["sportife","sportiffe","sportif"],"Les mots en -f font -ve au féminin."],
 ["Un chien, une ___.","chienne",["chiene","chienn","chiène"],"Les mots en -en doublent le n au féminin : chienne."],
 ["Un lion, une ___.","lionne",["lione","lionn","lionnes"],"Les mots en -on doublent le n au féminin : lionne."],
 ["Ces gâteaux sont ___.","délicieux",["délicieus","délicieuse","délicieuxs"],"Les adjectifs en -eux ne changent pas au masculin pluriel."],
 ["Elles ___ très contentes.","sont",["est","es","son"],"Elles = 3e personne du pluriel : sont."],
 ["Les filles sont ___ tôt ce matin.","parties",["parti","partis","partie"],"Avec l'auxiliaire être, le participe passé s'accorde avec le sujet : les filles → parties."],
 ["Cette tarte est ___.","délicieuse",["délicieux","délicieuses","délicieuze"],"Au féminin, -eux devient -euse."],
 ["Le chat de mes voisins ___ souvent.","miaule",["miaulent","miaules","miaulons"],"Le sujet, c'est « Le chat » (il), pas « mes voisins » : miaule."],
 ["Les feuilles ___ tombent en octobre.","rouges",["rouge","rouget","rougent"],"« feuilles » est au pluriel : l'adjectif prend un s."],
 ["Un oiseau, des ___.","oiseaux",["oiseaus","oiseau","oiseauxs"],"Les noms en -eau prennent un x au pluriel."]];

/* Phrases : mots à remettre en ordre */
const PHR=["Le chat noir dort sur le sofa.","Mes amis jouent au hockey ce soir.","Où as-tu caché ton cadeau ?",
 "Quelle belle journée d'automne !","Range tes bottes dans l'entrée.","Les castors construisent un barrage.",
 "Demain, nous irons au musée.","Est-ce que tu aimes la tire d'érable ?","Ma grand-mère tricote une tuque rouge.",
 "Les élèves écoutent une histoire amusante.","Champlain fonde Québec en 1608."];
const TYPES=[["Le soleil se couche tôt en hiver.","déclarative"],["As-tu vu mon chandail ?","interrogative"],
 ["Quel froid il fait ce matin !","exclamative"],["Ferme la fenêtre, s'il te plaît.","impérative"],
 ["Les outardes partent vers le sud.","déclarative"],["Pourquoi le ciel est-il bleu ?","interrogative"],
 ["Comme ton dessin est beau !","exclamative"],["Lave tes mains avant de manger.","impérative"],
 ["Est-ce que tu viens au parc ?","interrogative"],["Ne cours pas dans le corridor.","impérative"],
 ["Quelle surprise extraordinaire !","exclamative"],["Les Iroquoiens cultivaient le maïs.","déclarative"]];
const TYPT={"déclarative":"Une phrase déclarative donne une information et se termine par un point.",
 interrogative:"Une phrase interrogative pose une question et se termine par un point d'interrogation.",
 exclamative:"Une phrase exclamative exprime une émotion et se termine par un point d'exclamation.",
 "impérative":"Une phrase impérative donne un ordre ou un conseil ; elle n'a pas de sujet écrit."};

/* ---------- Histoire (univers social, 2e cycle) ---------- */
/* QCM : [question, bonne réponse, distracteurs, explication] ; VF : [affirmation, vrai?, explication] */
const IROQ_Q=[
 ["Dans quel type d'habitation vivaient les Iroquoiens vers 1500 ?","Une maison longue",["Un tipi","Un igloo","Une maison de pierre"],"Les Iroquoiens vivaient dans des maisons longues en écorce, où habitaient plusieurs familles apparentées."],
 ["Quelles sont les « Trois Sœurs » cultivées par les Iroquoiens ?","Le maïs, la courge et le haricot",["Le blé, l'avoine et l'orge","La pomme, la poire et la prune","Le riz, le thé et le soya"],"Le maïs, la courge et le haricot poussent ensemble et s'entraident : ce sont les Trois Sœurs."],
 ["Qu'est-ce qui entoure souvent un village iroquoien pour le protéger ?","Une palissade de pieux",["Un mur de pierre","Un fossé rempli d'eau","Une clôture de métal"],"Une palissade, faite de grands pieux de bois, protégeait le village des attaques."],
 ["Les Iroquoiens étaient un peuple…","sédentaire",["nomade","marin","européen"],"Ils restaient plusieurs années au même endroit pour cultiver leurs champs : ils étaient sédentaires."],
 ["Pourquoi les Iroquoiens déplaçaient-ils leur village après plusieurs années ?","Les sols s'épuisaient et le bois devenait rare",["Pour suivre les baleines","Parce que le roi l'ordonnait","Pour fuir la chaleur de l'été"],"Après plusieurs années, la terre donnait moins de maïs et il fallait aller plus loin pour trouver du bois."],
 ["Chez les Iroquoiens, qui avait un grand rôle dans le choix des chefs ?","Les mères de clan",["Le roi de France","Les enfants","Les missionnaires"],"Les femmes âgées, les mères de clan, choisissaient les chefs et pouvaient les remplacer."],
 ["Comment s'appelait le village iroquoien situé sur l'île de Montréal ?","Hochelaga",["Stadaconé","Tadoussac","Louisbourg"],"Jacques Cartier a visité Hochelaga en 1535, sur l'île de Montréal."],
 ["Comment s'appelait le village iroquoien situé là où se trouve aujourd'hui Québec ?","Stadaconé",["Hochelaga","Ville-Marie","Gaspé"],"Stadaconé était le village du chef Donnacona, à l'emplacement de Québec."],
 ["Quel était l'aliment le plus important pour les Iroquoiens ?","Le maïs",["Le blé","La pomme de terre","Le riz"],"Le maïs était à la base de leur alimentation : on en faisait de la sagamité (une sorte de bouillie)."],
 ["Avec quoi les Iroquoiens fabriquaient-ils leurs vases pour cuisiner ?","De l'argile",["Du fer","Du verre","Du plastique"],"Ils fabriquaient des vases en argile cuite : c'est la poterie."],
 ["Qui s'occupait surtout des champs de maïs, de courges et de haricots ?","Les femmes",["Les hommes","Les chefs de guerre","Les Français"],"Les femmes cultivaient les champs. Les hommes défrichaient, chassaient, pêchaient et faisaient du commerce."],
 ["Où vivaient les Iroquoiens vers 1500 ?","Autour des Grands Lacs et le long du Saint-Laurent",["Dans le Grand Nord","En Europe","Dans les montagnes Rocheuses"],"Leur territoire se trouvait dans la région des Grands Lacs et de la vallée du Saint-Laurent, où le sol est fertile."],
 ["Qu'est-ce que le troc ?","Échanger des objets sans utiliser d'argent",["Acheter avec des pièces d'or","Un type de canot","Une fête d'hiver"],"Les Iroquoiens échangeaient du maïs contre des fourrures ou d'autres objets avec les peuples voisins."],
 ["Quel objet permettait de marcher sur la neige profonde ?","Les raquettes",["Les patins à roulettes","Les bottes de pluie","Le traîneau à moteur"],"Les raquettes répartissent le poids et empêchent de s'enfoncer dans la neige."],
 ["Qui vivait ensemble dans une maison longue ?","Plusieurs familles parentes du même clan",["Une seule personne","Les soldats du village","Le chef et ses chevaux"],"Une maison longue pouvait abriter plusieurs familles liées par la mère, autour de plusieurs foyers."]];
const IROQ_VF=[
 ["Les Iroquoiens vivaient dans des tipis qu'ils déplaçaient chaque semaine.",false,"Faux : ils vivaient dans des maisons longues et restaient plusieurs années au même endroit."],
 ["Le maïs était à la base de l'alimentation des Iroquoiens.",true,"Vrai : le maïs était l'aliment principal."],
 ["Chez les Iroquoiens, l'appartenance au clan se transmettait par la mère.",true,"Vrai : les enfants faisaient partie du clan de leur mère."],
 ["Les Iroquoiens utilisaient des chevaux pour labourer leurs champs.",false,"Faux : il n'y avait pas de chevaux en Amérique du Nord à cette époque ; on travaillait la terre à la main."],
 ["Un village iroquoien pouvait compter plusieurs maisons longues.",true,"Vrai : un village regroupait plusieurs maisons longues, souvent entourées d'une palissade."],
 ["Les Iroquoiens croyaient que la nature était habitée par des esprits.",true,"Vrai : dans leur spiritualité, les animaux, les plantes et les éléments avaient un esprit, et on les respectait."]];

const NF_Q=[
 ["Qui a fondé la ville de Québec en 1608 ?","Samuel de Champlain",["Jacques Cartier","Jean Talon","Paul de Chomedey de Maisonneuve"],"Champlain a fondé Québec en 1608, au bord du fleuve Saint-Laurent."],
 ["En quelle année Ville-Marie (Montréal) a-t-elle été fondée ?","1642",["1608","1534","1701"],"Ville-Marie a été fondée en 1642 par Maisonneuve et Jeanne Mance."],
 ["Qui a fondé Ville-Marie, qui deviendra Montréal ?","Paul de Chomedey de Maisonneuve",["Samuel de Champlain","Jacques Cartier","Donnacona"],"Maisonneuve a fondé Ville-Marie en 1642, avec Jeanne Mance."],
 ["Quelle ville a été fondée en 1634 par le sieur de Laviolette ?","Trois-Rivières",["Québec","Montréal","Gaspé"],"Trois-Rivières a été fondée en 1634, entre Québec et Montréal."],
 ["Quelle est la principale activité économique de la Nouvelle-France vers 1645 ?","Le commerce des fourrures",["La pêche à la baleine","La fabrication d'automobiles","La culture du coton"],"Les fourrures étaient échangées avec les Autochtones, puis vendues en France."],
 ["Quelle fourrure était la plus recherchée en Europe ?","Le castor",["Le lapin","Le mouton","L'ours polaire"],"Avec le poil du castor, on fabriquait des chapeaux de feutre très à la mode en Europe."],
 ["Quel était le but des missionnaires, comme les Jésuites ?","Convertir les Autochtones à la religion catholique",["Vendre des fourrures","Construire des routes","Faire la guerre aux Anglais"],"Les missionnaires voulaient faire connaître la religion catholique aux peuples autochtones. Aujourd'hui, on reconnaît que chaque peuple a le droit de garder sa langue, sa culture et ses croyances."],
 ["Quelle religieuse a ouvert une école pour les filles à Québec en 1639 ?","Marie de l'Incarnation",["Jeanne Mance","Marguerite Bourgeoys","Madeleine de Verchères"],"Marie de l'Incarnation est arrivée avec les Ursulines en 1639 pour instruire les filles."],
 ["Qui soignait les malades à l'Hôtel-Dieu de Ville-Marie, le premier hôpital de Montréal ?","Jeanne Mance",["Marie de l'Incarnation","Samuel de Champlain","Jean Talon"],"Jeanne Mance soignait les malades et les blessés de Ville-Marie."],
 ["Vers 1645, avec quelles nations les Français étaient-ils en conflit ?","Les Cinq-Nations iroquoises (Haudenosaunee)",["Les Wendat (Hurons)","Les Anishinabeg (Algonquins)","Les Innus (autrefois appelés Montagnais)"],"Les Wendat, les Anishinabeg et les Innus étaient des alliés commerciaux des Français ; les Cinq-Nations (Haudenosaunee) étaient en conflit avec eux. La Grande Paix de 1701 a mis fin à ces guerres."],
 ["Quelle compagnie devait peupler la colonie vers 1645 ?","La Compagnie des Cent-Associés",["La Compagnie de la Baie d'Hudson","La Compagnie des Indes","La Compagnie du chemin de fer"],"Créée en 1627, la Compagnie des Cent-Associés avait le monopole des fourrures et devait amener des colons."],
 ["Environ combien d'habitants d'origine française vivaient en Nouvelle-France vers 1645 ?","Moins de 1 000",["Environ 55 000","Environ 1 million","Environ 10 000"],"La colonie était encore toute petite : quelques centaines de Français seulement."],
 ["Quel cours d'eau était la grande « route » de la Nouvelle-France ?","Le fleuve Saint-Laurent",["Le Mississippi","La Seine","Le Nil"],"On se déplaçait surtout en bateau et en canot sur le fleuve Saint-Laurent."],
 ["Qui était le roi de France en 1645 ?","Louis XIV",["Napoléon","Henri IV","Louis XVI"],"Louis XIV est devenu roi en 1643, quand il était encore un enfant."],
 ["Comment voyageait-on de France jusqu'en Nouvelle-France ?","En bateau à voile, pendant plusieurs semaines",["En avion, pendant 7 heures","En train, en 3 jours","À cheval, en 1 mois"],"La traversée de l'océan Atlantique durait souvent environ deux mois."],
 ["Quel explorateur a planté une croix à Gaspé en 1534 ?","Jacques Cartier",["Samuel de Champlain","Christophe Colomb","Jean Talon"],"En 1534, Jacques Cartier a revendiqué le territoire au nom du roi de France, alors que des peuples autochtones y vivaient déjà depuis des milliers d'années."]];
const NF_VF=[
 ["Vers 1645, la Nouvelle-France compte déjà des milliers de fermes.",false,"Faux : la colonie était très petite, avec seulement quelques centaines de Français."],
 ["Les Français échangeaient des objets en métal (haches, chaudrons) contre des fourrures.",true,"Vrai : c'est la traite des fourrures."],
 ["Ville-Marie a été fondée surtout pour convertir les Autochtones.",true,"Vrai : Ville-Marie était d'abord une mission religieuse. Aujourd'hui, on reconnaît que chaque peuple a le droit de garder sa langue, sa culture et ses croyances."],
 ["En hiver, le fleuve gèle et les bateaux ne peuvent plus venir d'Europe.",true,"Vrai : de novembre à avril environ, aucun navire ne pouvait remonter le fleuve."],
 ["Les Hurons-Wendats étaient des alliés des Français.",true,"Vrai : ils étaient des partenaires importants dans le commerce des fourrures."],
 ["Québec a été fondée avant Montréal.",true,"Vrai : Québec en 1608, Ville-Marie (Montréal) en 1642."]];

const PLUS_Q=[
 ["Vers 1745, qui s'occupe de la justice, de la police et des finances en Nouvelle-France ?","L'intendant",["Le gouverneur","Le curé","Le coureur des bois"],"Le gouverneur s'occupe de l'armée et des relations avec les Autochtones ; l'intendant, de l'administration."],
 ["Quel était l'aliment de base des Canadiens vers 1745 ?","Le pain de blé",["Le riz","Les pâtes","Le maïs soufflé"],"Le blé était la principale culture des censitaires ; on en faisait du pain."],
 ["Quelle route, construite dans les années 1730, relie Québec et Montréal par la terre ?","Le chemin du Roy",["La route 66","L'autoroute 20","Le chemin de la Reine"],"Le chemin du Roy a permis de voyager par la terre entre Québec et Montréal."],
 ["Que fabriquait-on aux Forges du Saint-Maurice, près de Trois-Rivières ?","Des objets en fer : poêles, marmites, haches",["Du papier","Des vêtements de laine","Du sirop d'érable"],"On y transformait le minerai de fer en objets utiles et en boulets de canon."],
 ["Vers 1745, combien d'habitants environ vivent dans les Treize colonies anglaises ?","Presque 1 million",["Environ 5 000","Environ 55 000","Environ 100 millions"],"Les Treize colonies avaient environ 20 fois plus d'habitants que la Nouvelle-France."],
 ["Pourquoi les terres des seigneuries sont-elles longues et étroites ?","Pour que chacun ait accès au fleuve ou à une rivière",["Pour faire des courses de chevaux","Parce que le roi aimait les rectangles","Pour empêcher la neige de tomber"],"L'eau servait au transport, à la pêche et à boire : chaque terre touchait le cours d'eau."]];
const PLUS_VF=[
 ["Vers le milieu des années 1700, le Canada (en Nouvelle-France) compte environ 55 000 habitants.",true,"Vrai : on estime la population du Canada à environ 55 000 habitants vers 1750."],
 ["Dans les Treize colonies, des assemblées élues votent des lois.",true,"Vrai : chaque colonie avait une assemblée élue. Attention : à l'époque, seuls certains hommes propriétaires pouvaient voter ; les femmes et les personnes réduites en esclavage n'en avaient pas le droit."],
 ["En Nouvelle-France, les habitants votent pour choisir le gouverneur.",false,"Faux : c'est le roi qui décide de tout ; les habitants ne votent pas."],
 ["Louisbourg est un port qui gèle tout l'hiver.",false,"Faux : le port de Louisbourg reste libre de glaces toute l'année, c'est pourquoi il est si important."],
 ["En Nouvelle-France, vers 1745, la plupart des gens vivent en ville.",false,"Faux : environ trois habitants sur quatre vivent à la campagne."],
 ["Le censitaire cultive une terre et paie une rente au seigneur.",true,"Vrai : le censitaire reçoit une terre (une censive) et paie le cens et la rente au seigneur."],
 ["Dans les Treize colonies, les colons sont propriétaires de leurs terres.",true,"Vrai : il n'y a pas de seigneuries dans les Treize colonies."]];

const EVTS=[[1534,"Jacques Cartier plante une croix à Gaspé"],[1535,"Cartier visite le village d'Hochelaga"],
 [1608,"Champlain fonde Québec"],[1627,"Création de la Compagnie des Cent-Associés"],[1634,"Fondation de Trois-Rivières"],
 [1639,"Arrivée de Marie de l'Incarnation et des Ursulines"],[1642,"Fondation de Ville-Marie (Montréal)"],
 [1663,"La Nouvelle-France devient une colonie royale"],[1665,"Arrivée de l'intendant Jean Talon"],
 [1701,"Signature de la Grande Paix de Montréal"],
 [1745,"Les troupes anglaises prennent Louisbourg"]];

const PAIRES=[
 ["Les personnages",[["Samuel de Champlain","Fonde Québec en 1608"],["Maisonneuve","Fonde Ville-Marie en 1642"],["Jeanne Mance","Cofondatrice de Ville-Marie, soigne les malades"],
  ["Marie de l'Incarnation","Ouvre une école pour les filles"],["Jacques Cartier","Explore le Saint-Laurent en 1534-1535"],["Jean Talon","Premier intendant de la Nouvelle-France"],
  ["Donnacona","Chef du village de Stadaconé"],["Laviolette","Fonde Trois-Rivières en 1634"]]],
 ["Les mots de l'histoire",[["Maison longue","Habitation iroquoienne de plusieurs familles"],["Palissade","Clôture de pieux autour du village"],["Troc","Échange sans argent"],
  ["Missionnaire","Religieux venu faire connaître sa religion"],["Censitaire","Habitant qui cultive une terre de la seigneurie"],["Seigneur","Reçoit une terre du roi et la divise"],
  ["Coureur des bois","Va chercher les fourrures chez les Autochtones"],["Mère de clan","Femme qui choisit les chefs"],["Gouverneur","Représente le roi et dirige l'armée"],
  ["Sédentaire","Qui reste au même endroit"],["Nomade","Qui se déplace selon les saisons"]]]];

const COMP=[["Iroquoiens vers 1500",["Maisons longues en écorce","Villages entourés d'une palissade","Culture des Trois Sœurs","Les mères de clan choisissent les chefs","Vases en argile","Spiritualité : la nature est habitée par des esprits","On déménage le village après plusieurs années"]],
 ["Français vers 1645",["Religion catholique","Obéissance au roi de France","Fusils et mousquets","Navires à voile venus d'Europe","Chapelles et églises","Compagnie des Cent-Associés","Maisons en pierre ou en bois équarri"]]];

/* ---------- Mathématiques ---------- */
const SOL=[["un cube",6,8,12],["un prisme à base rectangulaire",6,8,12],["un prisme à base triangulaire",5,6,9],["une pyramide à base carrée",5,5,8],["une pyramide à base triangulaire",4,4,6]];
const POLY=[["un triangle",3],["un quadrilatère",4],["un pentagone",5],["un hexagone",6],["un octogone",8]];
const CONV=[["m","cm",100],["km","m",1000],["cm","mm",10],["m","mm",1000],["L","mL",1000],["kg","g",1000],["dm","cm",10],["m","dm",10]];
const UNITES=[["la longueur d'une gomme à effacer","cm"],["la distance entre Montréal et Québec","km"],["la masse d'un sac de farine","kg"],
 ["le contenu d'une cuillère à thé","mL"],["la longueur d'une fourmi","mm"],["la masse d'une pomme","g"],["le contenu d'une baignoire","L"],["la hauteur d'une porte","m"]];
const DIAG=[["Fruits préférés des élèves",["Pommes","Bananes","Raisins","Fraises"],"élèves"],
 ["Sports d'hiver préférés",["Hockey","Ski","Patin","Glissade"],"élèves"],
 ["Animaux vus en forêt",["Chevreuils","Renards","Lièvres","Castors"],"animaux"],
 ["Livres lus en un mois",["Léa","Omar","Zoé","Noah"],"livres"]];
const BILLES={rouge:"#c8371e",bleue:"#1f6390",verte:"#1f7a4a",jaune:"#e09a12"};

/* ---------- Niveaux et badges ---------- */
const NIV=[[0,"Flocon"],[100,"Raquetteur"],[250,"Explorateur"],[500,"Champion des mots"],[900,"Chef de la cabane"],[1500,"Maître sucrier"],[2500,"Légende de l'érable"]];
const BADGES=[["premier","Premier pas"],["s5","Série de 5"],["s10","Série de 10"],["parfait","Sans faute"],
 ["fr","As du français"],["ma","Génie des maths"],["hi","Historien"],["chrono","Éclair"],
 ["temps","Gardien du temps"],["defi","Grand défi"],["explo","Explorateur"],["cabane","Champion"],
 ["sc","Scientifique"],["blocs","Bâtisseur"],["oreille","Bonne oreille"],["inedit","Curieux"],
 ["en","Bilingue"],["revise","Persévérant"],["labo","Petit chercheur"],["spell","Spelling Bee"]];
const BADGE_AIDE={premier:"Une première bonne réponse",s5:"5 bonnes réponses de suite",s10:"10 bonnes réponses de suite",parfait:"Une partie sans erreur",
 fr:"40 bonnes réponses en français",ma:"40 bonnes réponses en maths",hi:"40 bonnes réponses en histoire",chrono:"15 bonnes réponses en 60 secondes",
 temps:"10 lignes du temps réussies",defi:"Terminer un grand défi",explo:"Jouer à 10 jeux différents",cabane:"Atteindre 500 points",sc:"40 bonnes réponses en sciences",blocs:"10 groupements réussis",oreille:"20 mots de dictée réussis",inedit:"Terminer une partie de questions inédites",en:"40 bonnes réponses en anglais",revise:"10 erreurs corrigées en révision",labo:"5 expériences réussies au laboratoire",spell:"10 mots anglais bien épelés"};
const MAT={fr:["Français","var(--erable)"],ma:["Mathématiques","var(--lac)"],hi:["Histoire","var(--ecorce)"],sc:["Sciences","var(--sapin)"],en:["Anglais","var(--violet)"]};

/* =====================================================================
   OUTILS
   ===================================================================== */
const $=id=>document.getElementById(id);
const typo=s=>String(s).replace(/ ([?!:;»])/g,"\u202f$1").replace(/« /g,"«\u202f");
const esc=s=>typo(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const melange=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const N=n=>{const s=String(Math.abs(n));const t=s.length>=5?s.replace(/\B(?=(\d{3})+(?!\d))/g," "):s;return (n<0?"−":"")+t};
const D=x=>String(Math.round(x*100)/100).replace(".",",");
const pad=m=>String(m).padStart(2,"0");
const heure=(h,m)=>m?`${h} h ${pad(m)}`:`${h} h`;
function quatre(rep,cands,fill){const s=[rep];for(const c of cands){if(s.length>=4)break;if(c!=null&&c!==""&&!s.includes(c))s.push(c)}
 let g=0;while(s.length<4&&g++<80){const c=fill();if(c!=null&&!s.includes(c))s.push(c)}return melange(s)}
const lab=o=>{const m=/^(\d+)\/(\d+)$/.exec(o);return m?`<span class="frac"><span>${m[1]}</span><span>${m[2]}</span></span>`:esc(o)};
const fr=(n,d)=>`<span class="frac"><span>${n}</span><span>${d}</span></span>`;
const vf=(item,tag)=>{const [s,v,t]=item;return {type:"choix",tag,html:esc(s),hint:"Cette affirmation est-elle vraie ou fausse ?",opts:["Vrai","Faux"],keep:1,rep:v?"Vrai":"Faux",ok:t,truc:t,illu:illuPour(s+" "+t)}};
const qcm=(item,tag)=>{const [q,r,a,t]=item;return {type:"choix",tag,html:esc(q),hint:"Choisis la bonne réponse.",opts:melange([r,...a]),rep:r,ok:t,truc:t,petit:1,illu:illuPour(q+" "+r+" "+t)}};
const SVG=(w,h,body,label)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label||"")}">${body}</svg>`;

/* =====================================================================
   GÉNÉRATEURS — FRANÇAIS
   ===================================================================== */
function qConj(){const tps=Object.keys(TEMPS).filter(t=>S.temps[t]);const t=pick(tps.length?tps:["pr"]);
 const v=pick(Object.keys(V));let p,pr;
 if(t==="pc"&&V[v][5]){p=pick([2,5]);pr=pick(PRON[p])}else{p=R(0,5);pr=pick(PRON[p])}
 const rep=forme(v,t,p,pr);let pool=[];
 if(!(t==="pc"&&V[v][5]))for(let q=0;q<6;q++)pool.push(forme(v,t,q,PRON[q][0]));
 for(const u of Object.keys(TEMPS))if(u!==t)pool.push(forme(v,u,p,pr));
 pool=melange([...new Set(pool)].filter(x=>x!==rep)).slice(0,3);
 const mk=TEMPS[t][1];
 return {type:"choix",tag:TEMPS[t][0],html:`${esc(mk)} ${esc(pr)} <span class="blank">?</span> <small>(${esc(v)})</small>`,
  hint:"Choisis la forme qui va avec le sujet et le temps.",opts:melange([rep,...pool]),rep,ok:phrase(mk,pr,rep),truc:TRUCS[t]}}
function qChasse(){const [ph,idx,tr]=tire("CHASSE",CHASSE);const mots=ph.split(" ");
 return {type:"mots",tag:"Verbe conjugué",mots,rep:idx,hint:"Clique sur le verbe conjugué.",say:ph+" Clique sur le verbe conjugué.",
  ok:`Le verbe est « ${mots[idx].replace(/[.,]/g,"")} ».`,truc:`Truc : change le temps de la phrase. Le mot qui change, c'est le verbe : ${tr}.`}}
function qClasses(){const [ph,cibles]=tire("CL",CL);const [idx,c]=pick(cibles);const mots=ph.split(" ");const m=mots[idx].replace(/[.,]/g,"");
 return {type:"choix",tag:"Classe de mots",html:mots.map((w,i)=>i===idx?`<span class="mark">${esc(w)}</span>`:esc(w)).join(" "),
  hint:`Quelle est la classe du mot surligné « ${m} » ?`,opts:["Nom","Déterminant","Adjectif","Verbe"],keep:1,rep:CLN[c],
  ok:`« ${m} » est un ${CLN[c].toLowerCase()}.`,truc:CLT[c]}}
function qBacs(){const [ph,cibles]=tire("CL",CL);const mots=ph.split(" ");
 const items=cibles.map(([i,c])=>({t:mots[i].replace(/[.,]/g,""),b:"ndav".indexOf(c)}));
 return {type:"tri",tag:"Bacs à mots",html:esc(ph),hint:"Place chaque mot dans le bon bac : touche un mot, puis touche son bac (ou glisse-le).",
  items:melange(items),bins:["Nom","Déterminant","Adjectif","Verbe"],
  ok:cibles.map(([i,c])=>`${mots[i].replace(/[.,]/g,"")} : ${CLN[c].toLowerCase()}`).join(" · "),
  truc:"Nom : on peut mettre « un » devant. Déterminant : il annonce le nom. Adjectif : on peut ajouter « très ». Verbe : il change avec « hier » ou « demain ».",lourd:1}}
function qHomo(){const [ph,r,a]=tire("HOMO",HOMO);const debut=ph.startsWith("___");const cap=s=>debut?s[0].toUpperCase()+s.slice(1):s;
 return {type:"choix",tag:"Mots jumeaux",html:esc(ph).replace("___",'<span class="blank">?</span>'),hint:"Lequel des deux mots complète la phrase ?",
  opts:melange([cap(r),cap(a)]),rep:cap(r),ok:ph.replace("___",cap(r)),truc:HT[r]}}
function qAccord(){const [ph,r,a,t]=tire("ACC",ACC);
 return {type:"choix",tag:"Accords",html:esc(ph).replace("___",'<span class="blank">?</span>'),hint:"Choisis le mot bien accordé.",
  opts:melange([r,...a]),rep:r,ok:ph.replace("___",r),truc:t}}
function qPhrase(){
 if(Math.random()<.3)return qEcrirePhrase();
 if(Math.random()<.5){const [ph,ty]=tire("TYPES",TYPES);
  return {type:"choix",tag:"Types de phrases",html:esc(ph),hint:"De quel type est cette phrase ?",opts:["déclarative","interrogative","exclamative","impérative"],keep:1,rep:ty,
   ok:`C'est une phrase ${ty}.`,truc:TYPT[ty]}}
 const ph=tire("PHR",PHR);const mots=ph.replace(/ ([?!])/g," $1").split(" ");let m;do{m=melange(mots)}while(m.join(" ")===mots.join(" "));
 return {type:"ordre",tag:"Phrase mêlée",hint:"Touche les mots dans le bon ordre pour former une phrase. La majuscule et le point t'aident !",
  items:m,rep:mots,ok:ph,truc:"La phrase commence par le mot qui a une majuscule et finit par le mot qui porte le point.",lourd:1}}

/* =====================================================================
   GÉNÉRATEURS — MATHÉMATIQUES
   ===================================================================== */
function qTables(){const a=R(2,10),b=R(2,10);
 if(Math.random()<.6)return {type:"saisie",tag:"Tables de multiplication",html:`${a} × ${b} = <span class="blank">?</span>`,hint:"Tape ta réponse, puis appuie sur Entrée.",
  rep:a*b,ok:`${a} × ${b} = ${a*b}`,truc:`${a} × ${b}, c'est ${a} rangées de ${b}. Astuce : ${a} × ${b} = ${b} × ${a}.`,aide:dispo(a,b)};
 return {type:"saisie",tag:"Division",html:`${a*b} ÷ ${b} = <span class="blank">?</span>`,hint:"Tape ta réponse, puis appuie sur Entrée.",
  rep:a,ok:`${a*b} ÷ ${b} = ${a}`,truc:`Pense à la multiplication : ? × ${b} = ${a*b}. Comme ${a} × ${b} = ${a*b}, la réponse est ${a}.`,aide:partage(a*b,b)}}
function qTablesVite(){const a=R(2,10),b=R(2,10),p=a*b;
 return {type:"choix",tag:"Tables",html:`${a} × ${b} = <span class="blank">?</span>`,hint:"",
  opts:quatre(String(p),[String(a*(b+1)),String((a+1)*b),String(p+2),String(p-1)],()=>String(p+R(-9,9))),rep:String(p),ok:`${a} × ${b} = ${p}`,truc:""}}
function qCalcul(){const k=pick(["add","sub","mul","mul2","div","suite"]);let a,b,r,h,t,aide="";
 if(k==="add"){a=R(1000,6999);b=R(100,2999);r=a+b;h=`${N(a)} + ${N(b)}`;t="Additionne colonne par colonne en commençant par les unités, et n'oublie pas les retenues.";aide=blocsFixes(versCompte(a),{titre:N(a)})+blocsFixes(versCompte(b),{titre:"+ "+N(b)})+tableauNum([a,b])}
 else if(k==="sub"){a=R(2000,9999);b=R(100,a-500);r=a-b;h=`${N(a)} − ${N(b)}`;t="Commence par les unités. Si le chiffre du haut est plus petit, emprunte une dizaine à côté.";aide=blocsFixes(versCompte(a),{titre:N(a)+" (on va enlever "+N(b)+")"})+tableauNum([a,b])}
 else if(k==="mul"){a=R(102,499);b=R(2,9);r=a*b;const c=Math.floor(a/100)*100,d=Math.floor(a%100/10)*10,u=a%10;h=`${a} × ${b}`;
  t=`Décompose : ${c} × ${b} + ${d} × ${b} + ${u} × ${b} = ${c*b} + ${d*b} + ${u*b} = ${r}.`;aide=aire([[String(b),1]],[[String(c),c],[String(d),d],[String(u),u]].filter(x=>x[1]>0))}
 else if(k==="mul2"){a=R(11,35);b=R(11,19);r=a*b;h=`${a} × ${b}`;t=`Décompose : ${a} × 10 + ${a} × ${b-10} = ${a*10} + ${a*(b-10)} = ${r}.`;aide=aire([["10",10],[String(b-10),b-10]],[[String(Math.floor(a/10)*10),Math.floor(a/10)*10],[String(a%10),a%10]].filter(x=>x[1]>0))}
 else if(k==="div"){b=R(2,9);const q=R(12,99);a=b*q;r=q;h=`${a} ÷ ${b}`;t=`Vérifie avec la multiplication : ${q} × ${b} = ${a}.`;aide=a<=60?partage(a,b):aire([[String(b),1]],[["?",1]]).replace("Calcule chaque rectangle, puis additionne.",`Quel nombre multiplié par ${b} donne ${a} ?`)}
 else{const s=R(2,60),p=R(3,25),dec=Math.random()<.3&&s>4*p;const terms=[0,1,2,3,4].map(i=>dec?s+40*p-i*p:s+i*p);
  r=terms[4];return {type:"saisie",tag:"Suite de nombres",html:`${terms.slice(0,4).map(N).join(", ")}, <span class="blank">?</span>`,hint:"Trouve la régularité et tape le nombre suivant.",
   rep:r,ok:`Le nombre suivant est ${N(r)}.`,truc:`On ${dec?"enlève":"ajoute"} ${p} à chaque fois.`,aide:droite(Math.min(...terms),Math.max(...terms),terms.map((v,i)=>i<4?{v,dot:1}:{v,l:"?",dot:1,c:"var(--sapin)"}),[0,1,2,3].map(i=>[terms[i],terms[i+1],dec?"− ?":"+ ?"]))}}
 return {type:"posee",tag:OPNOM[k][0][0].toUpperCase()+OPNOM[k][0].slice(1)+" posée",op:{k,a,b,r},html:`Pose et effectue ${k==="add"?"l'addition":"la "+OPNOM[k][0]} suivante : <b>${h}</b>`,hint:"",rep:r,ok:`${h} = ${N(r)}`,truc:t,aide,lourd:1}}
function qNombres(){const k=pick(["pos","arr","cmp","par","dec"]);
 if(k==="pos"){const n=R(10000,99999),P=["unités","dizaines","centaines","unités de mille","dizaines de mille"],p=R(0,4),dg=String(Math.floor(n/10**p)%10);
  const ch=String(n).split("");const dec=ch.map((c,i)=>`${c} ${P[4-i]}`).join(", ");
  return {type:"choix",tag:"Valeur de position",html:`Dans le nombre <b>${N(n)}</b>, quel chiffre est à la position des <b>${P[p]}</b> ?`,hint:"",
   opts:quatre(dg,melange(ch),()=>String(R(0,9))),rep:dg,ok:`Le chiffre des ${P[p]} est ${dg}.`,truc:`${N(n)} = ${dec}.`,aide:tableauNum([n])+blocsFixes(versCompte(n))}}
 if(k==="arr"){const pl=pick([[10,"à la dizaine près"],[100,"à la centaine près"],[1000,"à l'unité de mille près"]]);let n;do{n=R(1000,99999)}while(n%pl[0]===0);
  const r=Math.round(n/pl[0])*pl[0],lo=Math.floor(n/pl[0])*pl[0],hi=lo+pl[0],autre=r===lo?hi:lo,pl2=pl[0]===1000?100:pl[0]*10;
  return {type:"choix",tag:"Arrondir",html:`Arrondis <b>${N(n)}</b> ${pl[1]}.`,hint:"",
   opts:quatre(N(r),[N(autre),N(Math.round(n/pl2)*pl2),N(r+pl[0]*2)],()=>N(r+pl[0]*R(-3,3))),rep:N(r),ok:`${N(n)} arrondi ${pl[1]} donne ${N(r)}.`,
   truc:"Regarde le chiffre juste à droite de la position : 5 ou plus, on arrondit vers le haut ; 4 ou moins, vers le bas.",aide:droite(lo,hi,[{v:lo},{v:hi},{v:(lo+hi)/2,l:"milieu",c:"var(--soft)"},{v:n,l:N(n),dot:1,c:"var(--erable)",haut:1}])}}
 if(k==="cmp"){const a=R(1000,99999);let b;const m=R(0,3);
  if(m===0)b=a;else if(m===1){const s=String(a).split("");const i=R(0,s.length-2);[s[i],s[i+1]]=[s[i+1],s[i]];b=Number(s.join(""))}else b=a+pick([-1,1])*R(1,900);
  if(b<1000)b=a+R(1,90);const r=a<b?"<":a>b?">":"=";
  return {type:"choix",tag:"Comparer",html:`${N(a)} <span class="blank">?</span> ${N(b)}`,hint:"Choisis le bon symbole.",opts:["<","=",">"],keep:1,rep:r,
   ok:`${N(a)} ${r} ${N(b)}`,truc:"Compare d'abord le nombre de chiffres, puis les chiffres un à un, de gauche à droite. La pointe du symbole montre le plus petit nombre.",aide:tableauNum([a,b])}}
 if(k==="par"){const n=R(100,99999),r=n%2?"impair":"pair";
  return {type:"choix",tag:"Pair ou impair",html:`Le nombre <b>${N(n)}</b> est…`,hint:"",opts:["pair","impair"],keep:1,rep:r,ok:`${N(n)} est ${r}.`,
   truc:"Regarde seulement le chiffre des unités : 0, 2, 4, 6 ou 8, c'est pair ; 1, 3, 5, 7 ou 9, c'est impair."}}
 const n=R(10000,99999),s=String(n);const parts=s.split("").map((c,i)=>Number(c)*10**(4-i)).filter(x=>x>0);
 return {type:"choix",tag:"Décomposer",html:`${parts.map(N).join(" + ")} = <span class="blank">?</span>`,hint:"",
  opts:quatre(N(n),[N(n+9*10**R(0,3)),N(Number(s.split("").reverse().join(""))),N(n-10**R(1,3))],()=>N(n+R(-5,5)*1000)),rep:N(n),ok:`${parts.map(N).join(" + ")} = ${N(n)}`,
  truc:"Chaque nombre de la somme donne un chiffre à sa position : dizaines de mille, unités de mille, centaines, dizaines, unités.",aide:tableauNum([n])}}

function dessinFraction(n,d){
 if(Math.random()<.5){let b="";const cx=90,cy=80,r=66;
  for(let i=0;i<d;i++){const a0=(i/d)*2*Math.PI-Math.PI/2,a1=((i+1)/d)*2*Math.PI-Math.PI/2;
   const x0=cx+r*Math.cos(a0),y0=cy+r*Math.sin(a0),x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);
   b+=`<path d="M${cx} ${cy}L${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 ${1/d>.5?1:0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${i<n?"var(--sirop)":"var(--bg)"}" stroke="var(--ink)" stroke-width="2.5"/>`}
  return SVG(180,160,b,`Un cercle partagé en ${d} parts égales, dont ${n} sont coloriées`)}
 const w=280/d;let b="";for(let i=0;i<d;i++)b+=`<rect x="${10+i*w}" y="30" width="${w}" height="70" fill="${i<n?"var(--sirop)":"var(--bg)"}" stroke="var(--ink)" stroke-width="2.5"/>`;
 return SVG(300,130,b,`Une bande partagée en ${d} parts égales, dont ${n} sont coloriées`)}
function qFractions(){const k=pick(["rep","rep","demi","equiv","grille","dcmp","fd"]);
 if(k==="rep"){const d=pick([2,3,4,5,6,8,10]),n=R(1,d-1);
  return {type:"choix",tag:"Fractions",vis:dessinFraction(n,d),html:"Quelle fraction de la figure est coloriée ?",hint:"Compte les parts coloriées, puis toutes les parts.",
   opts:quatre(`${n}/${d}`,[`${d-n}/${d}`,`${d}/${n}`,`${n}/${d+1}`],()=>`${R(1,9)}/${d}`),rep:`${n}/${d}`,ok:`${n}/${d} : ${n} parts coloriées sur ${d} parts égales.`,
   truc:"Le dénominateur (en bas) dit en combien de parts égales on partage le tout. Le numérateur (en haut) dit combien de parts sont coloriées."}}
 if(k==="demi"){const d=pick([4,6,8,10]),n=R(1,d-1),r=2*n<d?"plus petite que 1/2":2*n===d?"égale à 1/2":"plus grande que 1/2";
  return {type:"choix",tag:"Comparer à un demi",vis:dessinFraction(n,d),html:`La fraction ${fr(n,d)} est…`,say:`La fraction ${n} sur ${d} est…`,hint:"",
   opts:["plus petite que 1/2","égale à 1/2","plus grande que 1/2"],keep:1,rep:r,ok:`${n}/${d} est ${r}.`,
   truc:`La moitié de ${d} parts, c'est ${d/2} parts. On compare ${n} à ${d/2}.`}}
 if(k==="equiv"){const [n,d]=pick([[1,2],[1,3],[1,4],[2,3],[3,4],[2,5],[1,5]]),f=R(2,4);
  return {type:"choix",tag:"Fractions équivalentes",html:`Quelle fraction est équivalente à ${fr(n,d)} ?`,say:`Quelle fraction est équivalente à ${n} sur ${d} ?`,hint:"",
   opts:quatre(`${n*f}/${d*f}`,[`${n*f}/${d*f+1}`,`${n+f}/${d+f}`,`${n*f+1}/${d*f}`],()=>`${R(1,9)}/${R(10,20)}`),rep:`${n*f}/${d*f}`,
   ok:`${n}/${d} = ${n*f}/${d*f}`,truc:`On multiplie le numérateur ET le dénominateur par le même nombre : ${n} × ${f} = ${n*f} et ${d} × ${f} = ${d*f}.`}}
 if(k==="grille"){const c=R(3,97);let b="";for(let i=0;i<100;i++){const x=10+(i%10)*17,y=10+Math.floor(i/10)*17;
   b+=`<rect x="${x}" y="${y}" width="17" height="17" fill="${i<c?"var(--lac)":"var(--bg)"}" stroke="var(--ink)" stroke-width="1"/>`}
  const rv=c>=10?Number(String(c).split("").reverse().join("")):c*10;
  return {type:"choix",tag:"Nombres décimaux",vis:SVG(190,190,b,`Une grille de 100 carrés dont ${c} sont coloriés`),html:"Quel nombre décimal représente la partie coloriée ?",hint:"La grille entière vaut 1. Chaque petit carré vaut un centième.",
   opts:quatre(D(c/100),[D(c/10),String(c),D(rv/100)],()=>D(R(1,99)/100)),rep:D(c/100),ok:`${c} centièmes = ${D(c/100)}`,
   truc:`Il y a ${c} carrés coloriés sur 100, donc ${c} centièmes : ${D(c/100)}.`}}
 if(k==="dcmp"){const s=new Set();while(s.size<4){const v=Math.random()<.5?R(1,9)*10:R(1,99);s.add(v)}const vals=[...s],mx=Math.max(...vals);
  return {type:"choix",tag:"Comparer des décimaux",html:"Quel est le plus grand nombre ?",hint:"",opts:melange(vals.map(v=>D(v/100))),rep:D(mx/100),
   ok:`Le plus grand est ${D(mx/100)}.`,truc:"Écris tous les nombres avec deux chiffres après la virgule (0,5 = 0,50), puis compare-les."}}
 const d=pick([10,100]),n=d===10?R(1,9):R(11,99);
 return {type:"choix",tag:"Fractions et décimaux",html:`${fr(n,d)} = <span class="blank">?</span>`,say:`${n} sur ${d} égale quel nombre décimal ?`,hint:"",
  opts:quatre(D(n/d),[`${n},${d}`,D(n/(d*10)),D(n*10/d)],()=>D(R(1,99)/100)),rep:D(n/d),ok:`${n}/${d} = ${D(n/d)}`,
  truc:d===10?"Un dixième s'écrit au premier rang après la virgule.":"Un centième s'écrit au deuxième rang après la virgule."}}

function poly(pts){return pts.map(p=>p.map(v=>v.toFixed(1)).join(",")).join(" ")}
function regulier(k,cx,cy,r){return Array.from({length:k},(_,i)=>[cx+r*Math.cos(2*Math.PI*i/k-Math.PI/2),cy+r*Math.sin(2*Math.PI*i/k-Math.PI/2)])}
const FIG={
 "carré":[[60,15],[170,15],[170,125],[60,125]].map(([x,y])=>[x-15,y]),
 rectangle:[[25,35],[205,35],[205,110],[25,110]],
 losange:[[115,10],[175,70],[115,130],[55,70]],
 "parallélogramme":[[60,30],[200,30],[170,110],[30,110]],
 "trapèze":[[80,30],[150,30],[200,110],[30,110]],
 "triangle équilatéral":[[115,15],[180,128],[50,128]],
 "triangle rectangle":[[55,20],[55,125],[185,125]],
 pentagone:regulier(5,115,72,62),hexagone:regulier(6,115,72,62)};
function qGeo(){const k=pick(["fig","fig","angle","lignes","solide","cotes"]);
 if(k==="fig"){const noms=[...Object.keys(FIG),"cercle"],n=pick(noms);
  const b=n==="cercle"?`<circle cx="115" cy="72" r="60" fill="color-mix(in srgb,var(--sirop) 55%,var(--bg))" stroke="var(--ink)" stroke-width="3"/>`:
   `<polygon points="${poly(FIG[n])}" fill="color-mix(in srgb,var(--sirop) 55%,var(--bg))" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`+(n==="triangle rectangle"?`<path d="M55 108h17v17" fill="none" stroke="var(--ink)" stroke-width="2"/>`:"")+(n==="carré"||n==="rectangle"?"":"");
  const proches={"carré":["rectangle","losange","parallélogramme"],rectangle:["carré","parallélogramme","trapèze"],losange:["carré","parallélogramme","rectangle"],
   "parallélogramme":["rectangle","losange","trapèze"],"trapèze":["parallélogramme","rectangle","triangle rectangle"],"triangle équilatéral":["triangle rectangle","pentagone","losange"],
   "triangle rectangle":["triangle équilatéral","trapèze","carré"],pentagone:["hexagone","losange","cercle"],hexagone:["pentagone","cercle","losange"],cercle:["hexagone","pentagone","carré"]};
  const T={"carré":"Un carré a 4 côtés de même longueur et 4 angles droits. C'est aussi un rectangle et un losange, mais « carré » est son nom le plus précis.",
   rectangle:"Un rectangle a 4 angles droits et ses côtés opposés ont la même longueur.",losange:"Un losange a 4 côtés de même longueur, mais pas d'angles droits.",
   "parallélogramme":"Un parallélogramme a deux paires de côtés parallèles.","trapèze":"Un trapèze a une seule paire de côtés parallèles.",
   "triangle équilatéral":"Un triangle équilatéral a 3 côtés de même longueur.","triangle rectangle":"Un triangle rectangle a un angle droit (le petit carré le montre).",
   pentagone:"Un pentagone a 5 côtés.",hexagone:"Un hexagone a 6 côtés.",cercle:"Un cercle est une ligne courbe fermée : tous ses points sont à la même distance du centre."};
  return {type:"choix",tag:"Figures planes",vis:SVG(230,145,b,"Une figure géométrique"),html:"Quel est le nom le plus précis de cette figure ?",hint:"",
   opts:melange([n,...proches[n]]),geo:"fig:"+n,rep:n,ok:`C'est un ${n==="triangle équilatéral"||n==="triangle rectangle"?n:n}.`.replace("un pentagone","un pentagone"),truc:T[n]}}
 if(k==="angle"){const t=pick(["aigu","droit","obtus"]),deg=t==="droit"?90:t==="aigu"?R(25,70):R(110,160),cx=110,cy=120,L=95,a=deg*Math.PI/180;
  const x=cx+L*Math.cos(a),y=cy-L*Math.sin(a);
  const mark=t==="droit"?`<path d="M${cx+18} ${cy}V${cy-18}H${cx}" fill="none" stroke="var(--erable)" stroke-width="3"/>`:
   `<path d="M${cx+26} ${cy}A26 26 0 0 0 ${(cx+26*Math.cos(a)).toFixed(1)} ${(cy-26*Math.sin(a)).toFixed(1)}" fill="none" stroke="var(--erable)" stroke-width="3"/>`;
  return {type:"choix",tag:"Angles",vis:SVG(220,135,`<path d="M${cx+L} ${cy}L${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${mark}`,"Un angle"),
   html:"Quelle sorte d'angle vois-tu ?",hint:"Compare avec le coin d'une feuille, qui est un angle droit.",opts:["aigu","droit","obtus"],keep:1,geo:"angle",rep:t,ok:`C'est un angle ${t}.`,
   truc:"Angle aigu : plus petit qu'un angle droit. Angle droit : comme le coin d'une feuille. Angle obtus : plus grand qu'un angle droit."}}
 if(k==="lignes"){const t=pick(["parallèles","perpendiculaires","sécantes"]),rot=R(-30,30);
  const l2=t==="parallèles"?`<line x1="20" y1="95" x2="200" y2="95"/>`:t==="perpendiculaires"?`<line x1="110" y1="0" x2="110" y2="130"/>`:`<line x1="40" y1="125" x2="180" y2="5"/>`;
  const sq=t==="perpendiculaires"?`<path d="M110 50h14v15" fill="none" stroke="var(--erable)" stroke-width="2.5"/>`:"";
  return {type:"choix",tag:"Droites",vis:SVG(220,130,`<g transform="rotate(${rot} 110 65)" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"><line x1="20" y1="65" x2="200" y2="65"/>${l2}</g><g transform="rotate(${rot} 110 65)">${sq}</g>`,"Deux droites"),
   html:"Comment sont ces deux droites ?",hint:"",opts:["parallèles","perpendiculaires","sécantes"],keep:1,geo:"droites",rep:t,ok:`Ces droites sont ${t}.`,
   truc:"Parallèles : elles ne se croisent jamais. Perpendiculaires : elles se croisent en formant un angle droit. Sécantes : elles se croisent sans angle droit."}}
 if(k==="solide"){const [n,f,s,a]=tire("SOL",SOL),q=R(0,2),w=["faces","sommets","arêtes"][q],r=String([f,s,a][q]);
  return {type:"choix",tag:"Solides",html:`Combien de <b>${w}</b> a ${n} ?`,hint:"Imagine le solide ou prends un objet de la maison pour compter.",
   geo:"sol:"+SOL_CLE[n],opts:quatre(r,["4","5","6","8","9","12"].filter(x=>x!==r).sort(()=>Math.random()-.5),()=>String(R(3,12))),rep:r,ok:`${n[0].toUpperCase()+n.slice(1)} a ${f} faces, ${s} sommets et ${a} arêtes.`,
   truc:"Face : une surface plate. Arête : la ligne où deux faces se rencontrent. Sommet : le coin où les arêtes se rencontrent."}}
 const [n,c]=tire("POLY",POLY),r=String(c);
 return {type:"choix",tag:"Polygones",html:`Combien de côtés a ${n} ?`,hint:"",geo:"poly:"+POLY_CLE[n],opts:quatre(r,["3","4","5","6","8","10"],()=>String(R(3,10))),rep:r,ok:`${n[0].toUpperCase()+n.slice(1)} a ${c} côtés.`,
  truc:"Tri = 3, quadri = 4, penta = 5, hexa = 6, octo = 8."}}

function horloge(h,m){let b=`<circle cx="90" cy="90" r="82" fill="var(--bg)" stroke="var(--ink)" stroke-width="4"/>`;
 for(let i=0;i<60;i++){const a=i*6*Math.PI/180,r1=i%5?76:70;b+=`<line x1="${(90+r1*Math.sin(a)).toFixed(1)}" y1="${(90-r1*Math.cos(a)).toFixed(1)}" x2="${(90+80*Math.sin(a)).toFixed(1)}" y2="${(90-80*Math.cos(a)).toFixed(1)}" stroke="var(--ink)" stroke-width="${i%5?1:2.5}"/>`}
 for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;b+=`<text x="${(90+58*Math.sin(a)).toFixed(1)}" y="${(90-58*Math.cos(a)+6).toFixed(1)}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="17" fill="var(--ink)">${i}</text>`}
 const ah=((h%12)+m/60)*30*Math.PI/180,am=m*6*Math.PI/180;
 b+=`<line x1="90" y1="90" x2="${(90+40*Math.sin(ah)).toFixed(1)}" y2="${(90-40*Math.cos(ah)).toFixed(1)}" stroke="var(--erable)" stroke-width="7" stroke-linecap="round"/>`;
 b+=`<line x1="90" y1="90" x2="${(90+64*Math.sin(am)).toFixed(1)}" y2="${(90-64*Math.cos(am)).toFixed(1)}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><circle cx="90" cy="90" r="5" fill="var(--ink)"/>`;
 return SVG(180,180,b,"Une horloge à aiguilles")}
function qMesure(){const k=pick(["heure","heure","duree","conv","conv","peri","unite"]);
 if(k==="heure"){const h=R(1,12),m=R(0,11)*5,r=heure(h,m),h2=m?m/5:12;
  return {type:"choix",tag:"Lire l'heure",vis:horloge(h,m),html:"Quelle heure est-il ?",hint:"La petite aiguille (rouge) montre les heures, la grande montre les minutes.",
   opts:quatre(r,[heure(h2,(h%12)*5),heure(h%12+1,m),heure(h,(m+30)%60)],()=>heure(R(1,12),R(0,11)*5)),rep:r,ok:`Il est ${r}.`,
   truc:"Chaque chiffre de l'horloge vaut 5 minutes pour la grande aiguille : sur le 3, c'est 15 minutes ; sur le 6, 30 minutes."}}
 if(k==="duree"){const sh=R(8,15),sm=pick([0,15,30,45]),dh=R(0,2),dm=pick([15,30,45]),t=sh*60+sm+dh*60+dm,eh=Math.floor(t/60),em=t%60,r=heure(eh,em);
  const act=pick(["Le film","Le match de hockey","La visite au musée","La fête"]);const dur=dh?`${dh} h ${pad(dm)}`:`${dm} minutes`;
  return {type:"choix",tag:"Durée",html:`${act} commence à ${heure(sh,sm)} et dure ${dur}. À quelle heure finit-${act.startsWith("La")?"elle":"il"} ?`,hint:"",
   opts:quatre(r,[heure(eh,(em+15)%60),heure(eh+1,em),heure(eh-1,em)],()=>heure(R(9,18),pick([0,15,30,45]))),rep:r,ok:`Ça finit à ${r}.`,
   truc:"Ajoute d'abord les heures, puis les minutes. Si tu dépasses 60 minutes, ajoute une heure de plus."}}
 if(k==="conv"){const [a,b,f]=tire("CONV",CONV),x=R(2,9);
  if(Math.random()<.5){const r=N(x*f);return {type:"choix",tag:"Mesures",html:`${x} ${a} = <span class="blank">?</span> ${b}`,hint:"",
   opts:quatre(r,[N(x*10),N(x*100),N(x*1000),N(x)],()=>N(x*R(2,50))),rep:r,ok:`${x} ${a} = ${r} ${b}`,truc:`1 ${a} = ${N(f)} ${b}.`}}
  const r=String(x);return {type:"choix",tag:"Mesures",html:`${N(x*f)} ${b} = <span class="blank">?</span> ${a}`,hint:"",
   opts:quatre(r,[N(x*10),D(x*f/100),N(x*100),String(x+1)],()=>String(R(1,20))),rep:r,ok:`${N(x*f)} ${b} = ${x} ${a}`,truc:`1 ${a} = ${N(f)} ${b}, donc on divise par ${N(f)}.`}}
 if(k==="peri"){const w=R(2,7),h=R(2,5),s=28,aire=Math.random()<.5;let b="";
  for(let i=0;i<w;i++)for(let j=0;j<h;j++)b+=`<rect x="${10+i*s}" y="${10+j*s}" width="${s}" height="${s}" fill="color-mix(in srgb,var(--sirop) 45%,var(--bg))" stroke="var(--soft)" stroke-width="1"/>`;
  b+=`<rect x="10" y="10" width="${w*s}" height="${h*s}" fill="none" stroke="var(--ink)" stroke-width="3"/>`;
  const P=2*(w+h),A=w*h,r=aire?`${A} cm²`:`${P} cm`;
  return {type:"choix",tag:aire?"Aire":"Périmètre",vis:SVG(w*s+20,h*s+20,b,`Un rectangle de ${w} carrés sur ${h} carrés`),html:aire?"Quelle est l'aire de ce rectangle ?":"Quel est le périmètre de ce rectangle ?",
   hint:"Chaque petit carré mesure 1 cm de côté.",opts:quatre(r,aire?[`${P} cm²`,`${w+h} cm²`,`${A+w} cm²`]:[`${A} cm`,`${w+h} cm`,`${P+2} cm`],()=>aire?`${R(4,40)} cm²`:`${R(8,30)} cm`),rep:r,
   ok:aire?`Aire = ${w} × ${h} = ${A} cm²`:`Périmètre = ${w} + ${h} + ${w} + ${h} = ${P} cm`,
   truc:aire?"L'aire, c'est la surface : on compte tous les petits carrés à l'intérieur.":"Le périmètre, c'est le tour de la figure : on additionne la longueur de tous les côtés."}}
 const [ch,u]=tire("UNITES",UNITES);
 return {type:"choix",tag:"Unités de mesure",html:`Quelle unité choisirais-tu pour mesurer ${ch} ?`,hint:"",
  opts:quatre(u,melange(UNITES.map(x=>x[1]).filter(x=>x!==u)),()=>pick(["mm","cm","m","km"])),rep:u,ok:`On mesure ${ch} en ${u}.`,
  truc:"Longueur : mm, cm, m, km. Masse : g, kg. Capacité (liquide) : mL, L. Choisis l'unité qui donne un nombre facile à imaginer."}}

function diagramme(cats,vals){const x0=34,y0=170,top=14,mx=14,sc=(y0-top)/mx,slot=(316-x0)/4;let b="";
 for(let v=0;v<=mx;v++){const y=y0-v*sc;b+=`<line x1="${x0}" y1="${y}" x2="316" y2="${y}" stroke="var(--line)" stroke-width="${v%2?1:1.5}"/>`;
  if(v%2===0)b+=`<text x="${x0-6}" y="${y+4}" text-anchor="end" font-size="11" fill="var(--soft)" font-family="Nunito,sans-serif">${v}</text>`}
 const col=["var(--erable)","var(--lac)","var(--sapin)","var(--sirop)"];
 vals.forEach((v,i)=>{const x=x0+slot*i+(slot-38)/2;b+=`<rect x="${x}" y="${y0-v*sc}" width="38" height="${v*sc}" rx="3" fill="${col[i]}"/>`;
  b+=`<text x="${x+19}" y="${y0+16}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)" font-family="Nunito,sans-serif">${esc(cats[i])}</text>`});
 b+=`<line x1="${x0}" y1="${y0}" x2="316" y2="${y0}" stroke="var(--ink)" stroke-width="2"/>`;
 return SVG(322,190,b,"Un diagramme à bandes")}
function qStats(){
 if(Math.random()<.6){const [titre,cats,u]=tire("DIAG",DIAG);const s=new Set();while(s.size<4)s.add(R(1,13));const vals=[...s];
  const mx=Math.max(...vals),i=R(0,3),j=(i+R(1,3))%4,tot=vals.reduce((a,b)=>a+b,0),k=pick(["max","val","diff","tot"]);
  const base={type:"choix",tag:"Diagramme à bandes",vis:diagramme(cats,vals),truc:"Suis le haut de la bande jusqu'à l'axe des nombres, à gauche. Les lignes fines sont les nombres impairs."};
  if(k==="max")return {...base,html:`${esc(titre)} : quelle catégorie est la plus grande ?`,hint:"",opts:melange(cats),rep:cats[vals.indexOf(mx)],ok:`${cats[vals.indexOf(mx)]}, avec ${mx}.`};
  if(k==="val")return {...base,html:`${esc(titre)} : combien pour « ${esc(cats[i])} » ?`,hint:"",opts:quatre(String(vals[i]),[String(vals[i]+1),String(vals[i]-1),String(vals[j])],()=>String(R(1,14))),rep:String(vals[i]),ok:`${cats[i]} : ${vals[i]} ${u}.`};
  if(k==="diff"){const a=Math.max(vals[i],vals[j]),b2=Math.min(vals[i],vals[j]),A=cats[vals.indexOf(a)],B=cats[vals.indexOf(b2)];
   return {...base,html:`${esc(titre)} : combien de plus pour « ${esc(A)} » que pour « ${esc(B)} » ?`,hint:"",opts:quatre(String(a-b2),[String(a+b2),String(a-b2+1),String(a)],()=>String(R(1,12))),rep:String(a-b2),ok:`${a} − ${b2} = ${a-b2}`}}
  return {...base,html:`${esc(titre)} : combien en tout ?`,hint:"Additionne les quatre bandes.",opts:quatre(String(tot),[String(tot+2),String(tot-1),String(mx)],()=>String(tot+R(-6,6))),rep:String(tot),ok:`${vals.join(" + ")} = ${tot}`}}
 const coul=Object.keys(BILLES);const sc=pick(["imp","cert","poss","plus"]);let cnt={};
 if(sc==="cert"){const c=pick(coul);cnt[c]=R(4,8)}else{const cs=melange(coul).slice(0,sc==="plus"?3:2);const ns=melange([2,3,5,6,7]);cs.forEach((c,i)=>cnt[c]=ns[i])}
 let b="",n=0;const list=[];for(const c in cnt)for(let i=0;i<cnt[c];i++)list.push(c);melange(list).forEach(c=>{const x=40+(n%6)*32,y=48+Math.floor(n/6)*32;b+=`<circle cx="${x}" cy="${y}" r="13" fill="${BILLES[c]}" stroke="var(--ink)" stroke-width="1.5"/>`;n++});
 const vis=SVG(240,140,`<path d="M14 26Q14 14 26 14H214Q226 14 226 26V122Q226 134 214 134H26Q14 134 14 122Z" fill="none" stroke="var(--soft)" stroke-width="3" stroke-dasharray="6 5"/>${b}`,"Un sac de billes");
 const nom=c=>`une bille ${c}`;
 if(sc==="plus"){const mx=Math.max(...Object.values(cnt)),c=Object.keys(cnt).find(x=>cnt[x]===mx);
  return {type:"choix",tag:"Probabilité",vis,html:"Sans regarder, tu pioches une bille. Quelle couleur a le plus de chances de sortir ?",hint:"",opts:Object.keys(cnt).map(x=>x[0].toUpperCase()+x.slice(1)),rep:c[0].toUpperCase()+c.slice(1),
   ok:`La couleur ${c}, parce qu'il y en a ${mx}.`,truc:"La couleur qui a le plus de billes dans le sac a le plus de chances de sortir."}}
 const pres=Object.keys(cnt),c=sc==="imp"?pick(coul.filter(x=>!pres.includes(x))):pick(pres),r=sc==="imp"?"impossible":sc==="cert"?"certain":"possible";
 return {type:"choix",tag:"Probabilité",vis,html:`Sans regarder, tu pioches une bille. Tirer ${nom(c)}, c'est…`,hint:"",opts:["impossible","possible","certain"],keep:1,rep:r,
  ok:`C'est ${r}.`,truc:"Certain : ça arrive à coup sûr (toutes les billes sont de cette couleur). Impossible : il n'y en a aucune. Possible : il y en a, mais pas seulement."}}

/* =====================================================================
   GÉNÉRATEURS — HISTOIRE
   ===================================================================== */
const qIroq=()=>Math.random()<.75?qHistIndice(tire("IROQ_Q",IROQ_Q),"Iroquoiens vers 1500"):vf(tire("IROQ_VF",IROQ_VF),"Vrai ou faux");
const qNF=()=>Math.random()<.75?qHistIndice(tire("NF_Q",NF_Q),"Nouvelle-France vers 1645"):vf(tire("NF_VF",NF_VF),"Vrai ou faux");
const qPlus=()=>Math.random()<.6?qHistIndice(tire("PLUS_Q",PLUS_Q),"Vers 1745"):vf(tire("PLUS_VF",PLUS_VF),"Vrai ou faux");
const qVFvite=()=>vf(pick([...IROQ_VF,...NF_VF,...PLUS_VF]),"Vrai ou faux");
function qTemps(){const ev=melange(EVTS).slice(0,R(4,5)),ord=ev.slice().sort((a,b)=>a[0]-b[0]);
 return {type:"ordre",num:1,tag:"Ligne du temps",hint:"Touche les événements du plus ancien au plus récent.",items:ev.map(e=>e[1]),rep:ord.map(e=>e[1]),
  ok:ord.map(e=>`${e[0]} : ${e[1]}`).join(" → "),truc:"Les explorations (Cartier) viennent avant la fondation des villes, puis la colonie se développe.",lourd:1}}
function qPaires(){const [titre,set]=tire("PAIRES",PAIRES),ps=melange(set).slice(0,4);
 return {type:"paires",tag:titre,hint:"Touche un élément à gauche, puis sa définition à droite.",pairs:ps,ok:ps.map(p=>`${p[0]} : ${p[1]}`).join(" · "),
  truc:"Relis chaque définition et cherche le mot clé (fonde, école, hôpital, chef…).",lourd:1}}
function qCompare(){const a=melange(COMP[0][1]).slice(0,3),b=melange(COMP[1][1]).slice(0,3);
 return {type:"tri",tag:"Comparer deux sociétés",hint:"Touche une caractéristique, puis touche la société qui lui correspond.",
  items:melange([...a.map(t=>({t,b:0})),...b.map(t=>({t,b:1}))]),bins:[COMP[0][0],COMP[1][0]],
  ok:`Iroquoiens : ${a.join(", ")}. Français : ${b.join(", ")}.`,truc:"Les Iroquoiens vivaient ici bien avant l'arrivée des Français, qui ont apporté leur religion, leur roi et leurs navires.",lourd:1}}


/* =====================================================================
   PRONONCIATION — accent du Québec ou de France
   ===================================================================== */
const U20=["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize","dix-sept","dix-huit","dix-neuf"];
const DIZ=["","","vingt","trente","quarante","cinquante","soixante"];
function l99(n){if(n<20)return U20[n];const d=Math.floor(n/10),u=n%10;
 if(d===7)return "soixante-"+(u===1?"et-onze":U20[10+u]);
 if(d===8)return "quatre-vingt"+(u?"-"+U20[u]:"s");
 if(d===9)return "quatre-vingt-"+U20[10+u];
 return DIZ[d]+(u===1?"-et-un":u?"-"+U20[u]:"")}
function l999(n){const c=Math.floor(n/100),r=n%100;if(!c)return l99(r);return (c===1?"cent":U20[c]+" cent"+(r?"":"s"))+(r?" "+l99(r):"")}
function lettres(n){n=Math.round(n);if(n===0)return "zéro";if(n<0)return "moins "+lettres(-n);
 const m=Math.floor(n/1e6),k=Math.floor(n/1000)%1000,r=n%1000,p=[];
 if(m)p.push(m===1?"un million":l999(m)+" millions");
 if(k)p.push(k===1?"mille":l999(k).replace(/cents$/,"cent").replace(/vingts$/,"vingt")+" mille");
 if(r)p.push(l999(r));return p.join(" ")}
/* Au Québec, on dit volontiers « seize cent huit » ; en France, « mille six cent huit ». */
function annee(n,qc){if(qc&&n>=1100&&n<2000){const c=Math.floor(n/100),r=n%100;return l99(c)+" cent"+(r?" "+l99(r):"")}return lettres(n)}
function denom(d,pl){const sp={2:["demi","demis"],3:["tiers","tiers"],4:["quart","quarts"]};if(sp[d])return sp[d][pl?1:0];
 let w=lettres(d);if(w.endsWith("e"))w=w.slice(0,-1);if(w.endsWith("cinq"))w+="u";if(w.endsWith("neuf"))w=w.slice(0,-1)+"v";return w+"ième"+(pl?"s":"")}
const fracL=(n,d)=>(n===1?"un ":lettres(n)+" ")+denom(d,n>1);
const UNIT={"cm²":"centimètres carrés",km:"kilomètres",cm:"centimètres",mm:"millimètres",dm:"décimètres",mL:"millilitres",kg:"kilogrammes",m:"mètres",L:"litres",g:"grammes"};
function prononcer(t,o={}){let s=" "+String(t)+" ";
 s=s.replace(/(\d)[\u00a0\u202f](?=\d{3}\b)/g,"$1");
 s=s.replace(/<[^>]+>/g," ").replace(/[«»"“”]/g," ").replace(/[\u00a0\u202f]/g," ").replace(/’/g,"'").replace(/(\d)-(\d)/g,"$1 à $2");
 s=s.replace(/\bLouis XIV\b/g,"Louis quatorze").replace(/\bLouis XVI\b/g,"Louis seize").replace(/\bHenri IV\b/g,"Henri quatre");
 if(o.annees)s=s.replace(/\b(1[0-9]{3})\b/g,(m,y)=>annee(+y,o.qc));
 const hr=h=>h==="1"?"une heure":lettres(+h)+" heures";
 s=s.replace(/\b(\d{1,2}) h (\d{2})\b/g,(m,h,mi)=>`${hr(h)} ${lettres(+mi)}`).replace(/\b(\d{1,2}) h\b/g,(m,h)=>hr(h));
 s=s.replace(/\b(\d+)\/(\d+)\b/g,(m,a,b)=>fracL(+a,+b));
 s=s.replace(/\b(\d+),(\d+)\b/g,(m,a,b)=>{const z=b.match(/^0*/)[0].length;return lettres(+a)+" virgule "+"zéro ".repeat(z)+(b.length>z?lettres(+b.slice(z)):"")});
 s=s.replace(/(\d) ?(cm²|km|cm|mm|dm|mL|kg|m|L|g)(?![A-Za-zÀ-ÿ²])/g,(m,d,u)=>d+" "+UNIT[u]);
 s=s.replace(/\d+/g,m=>lettres(+m));
 s=s.replace(/×/g," fois ").replace(/÷/g," divisé par ").replace(/ [−-] /g," moins ").replace(/ \+ /g," plus ").replace(/ = /g," égale ")
  .replace(/ < /g," est plus petit que ").replace(/ > /g," est plus grand que ").replace(/[→·…]/g,", ").replace(/_{2,}/g," blanc ");
 return s.replace(/\s+/g," ").trim()}

let VX=[];
function majVoix(){try{VX=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang))}catch(e){VX=[]}}
const estQc=v=>/[-_]ca$/i.test(v.lang)||/canad|qu[ée]bec/i.test(v.name);
const qualite=v=>(/natural|naturel|online|neural|premium|enhanced|amélior/i.test(v.name)?3:0)+(/google|microsoft|amélie|amelie|sylvie|jean|antoine|thierry|chantal/i.test(v.name)?1:0);
function voixGroupes(){const qc=VX.filter(estQc),fr=VX.filter(v=>!estQc(v));return {qc,fr}}
function choisirVoix(){const {qc,fr}=voixGroupes(),acc=S.accent||"qc",L=acc==="qc"?(qc.length?qc:fr):(fr.length?fr:qc);
 const nom=S.voixNom&&S.voixNom[acc],v=L.find(x=>x.name===nom);if(v)return v;return L.slice().sort((a,b)=>qualite(b)-qualite(a))[0]||null}
const scoreEn=v=>(/en[-_]US/i.test(v.lang)?4:0)+(/natural|neural|online|premium|enhanced/i.test(v.name)?8:0)+(/google us english|samantha|aria|jenny|guy|ava|allison|emma|andrew|brian|michelle/i.test(v.name)?3:0)-(/compact|eloquence|espeak|novelty|zarvox|whisper|bad news|bells|bubbles|cellos|jester|organ|trinoids|albert|fred/i.test(v.name)?20:0);
const voixAnglaises=()=>{try{return speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)).sort((a,b)=>scoreEn(b)-scoreEn(a))}catch(e){return []}};
function voixEn(){const L=voixAnglaises();return L.find(v=>v.name===S.voixEnNom)||L[0]||null}
function aideVoixEn(){const ua=navigator.userAgent;
 if(/iPhone|iPad/i.test(ua))return "Réglages › Accessibilité › Contenu énoncé › Voix › Anglais › choisissez une voix américaine (ex. Samantha) et téléchargez-la.";
 if(/Android/i.test(ua))return "Paramètres › Système › Langues › Synthèse vocale › Google › Installer les données vocales › English (United States).";
 if(/CrOS/i.test(ua))return "Paramètres › Accessibilité › Synthèse vocale › Voix › ajoutez English (United States).";
 if(/Mac/i.test(ua))return "Réglages Système › Accessibilité › Contenu énoncé › Voix du système › Gérer les voix › English (US) › cochez Samantha.";
 return "Windows : Paramètres › Heure et langue › Voix (Speech) › « Ajouter des voix » › English (United States). Fermez ensuite complètement Chrome, puis rouvrez le jeu. Autre solution : ouvrez le jeu avec Microsoft Edge, qui a déjà des voix américaines naturelles (Aria, Jenny).";}
let avisEnVu=false;
function avisVoixEn(){if(avisEnVu||document.getElementById("avisEn"))return;avisEnVu=true;const d=document.createElement("div");d.id="avisEn";d.setAttribute("role","alert");
 d.innerHTML=`<strong>Pas de voix anglaise sur cet appareil</strong><p>Pour entendre l'anglais, installez une voix américaine :</p><p>${esc(aideVoixEn())}</p><div><button type="button" id="avisEnRe">J'ai installé la voix, vérifier</button><button type="button" class="ghost" id="avisEnX">Fermer</button></div>`;
 document.body.appendChild(d);$("avisEnX").onclick=()=>d.remove();$("avisEnRe").onclick=()=>{majVoix();if(voixAnglaises().length){d.remove();direEn("Great! I can speak English now.")}else d.querySelector("p").textContent="Toujours aucune voix anglaise. Après l'installation, fermez complètement le navigateur et rouvrez le jeu."}}
function direEn(t,o={},garde){if(claudeVoix()||(TTSC&&!voixAnglaises().length))return parleClaude(String(t).replace(/_{2,}/g," "),"en-US",{...o,garde});if(PARLE&&!voixAnglaises().length){setTimeout(()=>{if(!voixAnglaises().length)avisVoixEn()},600)}if(claudeVoix())return parleClaude(String(t).replace(/_{2,}/g," "),"en-US",{...o,garde});if(!PARLE)return;
 try{const v=voixEn(),u=new SpeechSynthesisUtterance(String(t).replace(/_{2,}/g," "));if(v)u.voice=v;u.lang=v?v.lang:"en-US";u.rate=o.lent?.7:.92;u.pitch=1;
  if(garde)speechSynthesis.speak(u);else{speechSynthesis.cancel();setTimeout(()=>speechSynthesis.speak(u),80)}}catch(e){}}
function dire(t,o={}){if(claudeVoix()){const acc=S.accent||"qc",lang=o.lang==="en"?"en-US":(acc==="qc"?"fr-CA":"fr");parleClaude(o.lang==="en"||o.brut?String(t).replace(/_{2,}/g," "):prononcer(t,{...o,qc:acc==="qc"}),lang,o);return}
 if(!PARLE)return;if(o.lang==="en")return direEn(t,o,o.garde);try{if(!o.garde)speechSynthesis.cancel();const v=choisirVoix(),acc=S.accent||"qc";
 const txt=o.brut?String(t):prononcer(t,{...o,qc:acc==="qc"});const morceaux=txt.match(/[^.!?;:]+[.!?;:]*/g)||[txt];
 morceaux.forEach(m=>{const u=new SpeechSynthesisUtterance(m.trim());if(v)u.voice=v;u.lang=v?v.lang:(acc==="qc"?"fr-CA":"fr-FR");
  u.rate=(S.debit||.95)*(o.lent?.72:1);u.pitch=1;speechSynthesis.speak(u)})}catch(e){}}

/* =====================================================================
   FRANÇAIS — vocabulaire, dictée, écriture de phrases
   ===================================================================== */
/* [catégorie, question, bonne réponse, distracteurs, explication] */
const VOC=[
 ["Synonymes","Quel mot a presque le même sens que « content » ?","joyeux",["fâché","fatigué","timide"],"« Content » et « joyeux » sont des synonymes : ils ont un sens très proche."],
 ["Synonymes","Quel mot a presque le même sens que « commencer » ?","débuter",["terminer","oublier","attendre"],"Commencer et débuter : les deux veulent dire « faire le début de quelque chose »."],
 ["Synonymes","Quel mot a presque le même sens que « regarder » ?","observer",["écouter","toucher","ignorer"],"Observer, c'est regarder avec attention."],
 ["Synonymes","Quel mot a presque le même sens que « calme » ?","paisible",["bruyant","pressé","agité"],"Un lac paisible est un lac calme, sans vagues ni bruit."],
 ["Synonymes","Quel mot a presque le même sens que « courageux » ?","brave",["peureux","paresseux","maladroit"],"Une personne brave n'a pas peur du danger."],
 ["Synonymes","Quel mot a presque le même sens que « très petit » ?","minuscule",["immense","énorme","gigantesque"],"Minuscule veut dire « extrêmement petit »."],
 ["Synonymes","Quel mot a presque le même sens que « habile » ?","adroit",["maladroit","lent","distrait"],"Une personne adroite fait les choses avec habileté."],
 ["Synonymes","Quel mot a presque le même sens que « effrayé » ?","apeuré",["rassuré","amusé","étonné"],"Apeuré et effrayé : on a peur."],
 ["Contraires","Quel est le contraire de « ancien » ?","moderne",["vieux","usé","antique"],"Ancien veut dire « qui date d'autrefois » ; moderne, « d'aujourd'hui »."],
 ["Contraires","Quel est le contraire de « généreux » ?","avare",["gentil","riche","poli"],"Une personne avare n'aime pas partager ; une personne généreuse donne volontiers."],
 ["Contraires","Quel est le contraire de « silencieux » ?","bruyant",["tranquille","muet","discret"],"Silencieux : sans bruit. Bruyant : qui fait beaucoup de bruit."],
 ["Contraires","Quel est le contraire de « fragile » ?","solide",["délicat","cassant","mince"],"Un objet fragile se brise facilement ; un objet solide résiste."],
 ["Contraires","Quel est le contraire de « accepter » ?","refuser",["recevoir","prendre","approuver"],"Accepter, c'est dire oui ; refuser, c'est dire non."],
 ["Contraires","Quel est le contraire de « sédentaire » ?","nomade",["paisible","agriculteur","villageois"],"Un peuple sédentaire reste au même endroit ; un peuple nomade se déplace selon les saisons."],
 ["Contraires","Quel est le contraire de « augmenter » ?","diminuer",["grandir","ajouter","multiplier"],"Augmenter : devenir plus grand. Diminuer : devenir plus petit."],
 ["Familles de mots","Quel mot est de la même famille que « terre » ?","terrain",["tirer","terrible","tête"],"Terre, terrain, terrasse, enterrer : ces mots partagent le même radical « terr- »."],
 ["Familles de mots","Quel mot est de la même famille que « dent » ?","dentiste",["dense","danse","dinde"],"Dent, dentiste, dentition, dentifrice forment une famille de mots."],
 ["Familles de mots","Quel mot est de la même famille que « jardin » ?","jardinier",["jaune","jaloux","janvier"],"Jardin, jardinier, jardinage, jardiner : même famille."],
 ["Familles de mots","Quel mot est de la même famille que « neige » ?","enneigé",["nager","neuf","nez"],"Neige, enneigé, neiger, déneigement : même famille."],
 ["Familles de mots","Quel mot est de la même famille que « mer » ?","marin",["mère","maire","merci"],"Mer, marin, marée, maritime : ils viennent tous du mot latin qui veut dire « mer »."],
 ["Familles de mots","Quel mot est de la même famille que « explorer » ?","explorateur",["exploser","expliquer","exprimer"],"Explorer, explorateur, exploration : même famille."],
 ["Intrus","Trouve l'intrus : pomme, poire, carotte, prune.","carotte",["pomme","poire","prune"],"La carotte est un légume ; les autres sont des fruits."],
 ["Intrus","Trouve l'intrus : castor, orignal, sapin, renard.","sapin",["castor","orignal","renard"],"Le sapin est un arbre ; les autres sont des animaux."],
 ["Intrus","Trouve l'intrus : rapidement, doucement, gentiment, lentille.","lentille",["rapidement","doucement","gentiment"],"Lentille est un nom ; les autres sont des adverbes en -ment."],
 ["Intrus","Trouve l'intrus : tuque, mitaine, foulard, sandale.","sandale",["tuque","mitaine","foulard"],"La sandale se porte l'été ; les autres vêtements protègent du froid."],
 ["Expressions","Que veut dire « avoir la tête dans les nuages » ?","Être distrait, rêver",["Avoir mal à la tête","Voyager en avion","Avoir très froid"],"Quand on a la tête dans les nuages, on pense à autre chose."],
 ["Expressions","Que veut dire « il pleut à boire debout » ?","Il pleut très fort",["Il faut boire de l'eau","Il ne pleut presque pas","Il neige"],"C'est une expression bien québécoise pour dire qu'il pleut à verse."],
 ["Expressions","Que veut dire « donner sa langue au chat » ?","Renoncer à trouver la réponse",["Nourrir son chat","Parler très vite","Garder un secret"],"On donne sa langue au chat quand on abandonne une devinette."],
 ["Expressions","Que veut dire « avoir du pain sur la planche » ?","Avoir beaucoup de travail à faire",["Préparer un pique-nique","Être boulanger","Avoir très faim"],"Cette expression signifie qu'il reste beaucoup à faire."],
 ["Expressions","Que veut dire « être dans la lune » ?","Être distrait",["Être astronaute","Avoir sommeil","Être très heureux"],"Être dans la lune, c'est rêvasser et ne pas écouter."],
 ["Expressions","Que veut dire « tomber dans les pommes » ?","S'évanouir",["Cueillir des pommes","Glisser sur la glace","Avoir faim"],"Tomber dans les pommes, c'est perdre connaissance quelques instants."],
 ["Sens des mots","Dans « Le castor ronge une branche », que veut dire « ronge » ?","Coupe avec ses dents, petit à petit",["Peint en rouge","Mange très vite","Lance au loin"],"Ronger, c'est user avec les dents, comme le fait le castor."],
 ["Sens des mots","Que veut dire le mot « défricher » ?","Enlever les arbres pour cultiver la terre",["Faire un dessin","Ranger sa chambre","Pêcher en hiver"],"Les colons et les Iroquoiens défrichaient la forêt pour faire des champs."]];

/* Dictée : [mot, phrase, dessin] */
const DICT=[["aujourd'hui","Aujourd'hui, il neige sur tout le village.","flocon"],["beaucoup","Mon frère a beaucoup de cartes de hockey."],["toujours","Je me brosse toujours les dents avant de dormir."],
 ["longtemps","Les ours dorment longtemps pendant l'hiver."],["quelquefois","Quelquefois, nous allons à la cabane à sucre."],["maintenant","Range ta chambre maintenant, s'il te plaît."],
 ["ensemble","Nous construisons un fort ensemble."],["pendant","Il a plu pendant toute la journée."],["fenêtre","Le chat regarde par la fenêtre."],
 ["forêt","Les chevreuils se cachent dans la forêt.","sapin"],["hiver","L'hiver, le fleuve se couvre de glace.","flocon"],["printemps","Au printemps, la sève monte dans les érables.","feuille"],
 ["automne","En automne, les feuilles deviennent rouges.","feuille"],["oiseau","Un oiseau chante dans le grand arbre.","oiseau"],["bateau","Le bateau traverse l'océan Atlantique.","navire"],
 ["château","Le château Frontenac domine la ville de Québec."],["cheveux","Elle attache ses longs cheveux."],["genou","Je me suis fait mal au genou en patinant."],
 ["feuille","Une feuille d'érable tombe doucement.","feuille"],["soleil","Le soleil se lève derrière la montagne.","soleil"],["abeille","L'abeille butine une fleur jaune."],
 ["montagne","Nous grimpons jusqu'au sommet de la montagne."],["rivière","Le canot glisse sur la rivière.","canot"],["fleuve","Le fleuve Saint-Laurent est immense."],
 ["castor","Le castor construit un barrage.","castor"],["érable","On récolte la sève de l'érable au printemps.","feuille"],["histoire","Grand-papa raconte une histoire amusante."],
 ["explorateur","Jacques Cartier était un explorateur."],["territoire","Ce territoire était habité par les Iroquoiens."],["heureux","Le chien est heureux de nous voir."],
 ["famille","Toute la famille se réunit pour souper."],["village","Le village est entouré d'une palissade.","village"],["mitaine","J'ai perdu une mitaine dans la neige."],
 ["neige","La neige recouvre la cour d'école.","flocon"],["poisson","Mon oncle a pêché un gros poisson."],["canot","Les voyageurs transportaient les fourrures en canot.","canot"]];

/* Écrire une phrase : consigne, ponctuation finale attendue, mot obligatoire, exemple */
const ECR_PH=[["Écris une phrase interrogative sur l'hiver.","?",null,"Est-ce que tu aimes glisser sur la neige l'hiver ?"],
 ["Écris une phrase exclamative pour exprimer ta joie.","!",null,"Quelle magnifique journée de congé !"],
 ["Écris une phrase déclarative qui contient le mot « érable ».",".","érable","Au printemps, on récolte la sève de l'érable."],
 ["Écris une phrase déclarative qui contient le mot « castor ».",".","castor","Le castor construit un barrage sur la rivière."],
 ["Écris une phrase impérative pour donner un conseil à un ami.",".!",null,"Mets ta tuque, il fait froid dehors !"],
 ["Écris une phrase interrogative à propos de Jacques Cartier.","?","cartier","Pourquoi Jacques Cartier est-il venu en Amérique ?"],
 ["Écris une phrase déclarative qui contient le mot « canot ».",".","canot","Les voyageurs transportaient les fourrures en canot."]];

/* Histoire — réponses écrites : question, groupes de mots-clés, nombre de groupes exigés, réponse modèle, illustration */
const ECRIT=[
 ["Nomme les trois plantes que les Iroquoiens appelaient les « Trois Sœurs ».",[["mais"],["courge"],["haricot","feve"]],3,"Le maïs, la courge et le haricot.","troisSoeurs"],
 ["Décris une maison longue en une ou deux phrases.",[["long","grand"],["ecorce","bois","perche"],["famille","clan"]],2,"C'est une grande maison faite de perches de bois recouvertes d'écorce, où vivaient plusieurs familles d'un même clan.","maisonLongue"],
 ["Pourquoi les Européens voulaient-ils tant de fourrures de castor ?",[["chapeau","feutre"]],1,"Avec le poil du castor, on fabriquait des chapeaux de feutre très à la mode en Europe.","castor"],
 ["Qui a fondé Québec, et en quelle année ?",[["champlain"],["1608"]],2,"Samuel de Champlain a fondé Québec en 1608.","habitation"],
 ["Explique la différence entre un peuple sédentaire et un peuple nomade.",[["reste","meme endroit","village","installe"],["deplace","bouge","voyage","saison","demenage"]],2,"Un peuple sédentaire reste au même endroit (dans un village) ; un peuple nomade se déplace selon les saisons pour chasser et pêcher.",null],
 ["Nomme deux villes fondées en Nouvelle-France avant 1645.",[["quebec"],["trois-rivieres","trois rivieres"],["ville-marie","ville marie","montreal"]],2,"Québec (1608), Trois-Rivières (1634) et Ville-Marie, aujourd'hui Montréal (1642).",null],
 ["Comment les Iroquoiens protégeaient-ils leur village ?",[["palissade","pieux","cloture","mur"]],1,"Ils entouraient leur village d'une palissade, une haute clôture de pieux de bois.","village"],
 ["Quel rôle jouaient les mères de clan chez les Iroquoiens ?",[["chef"]],1,"Les mères de clan choisissaient les chefs et pouvaient les remplacer.",null],
 ["Pourquoi les terres des seigneuries touchent-elles le fleuve ou une rivière ?",[["fleuve","riviere","eau"]],1,"Pour que chaque famille ait accès à l'eau : pour boire, pêcher et se déplacer en bateau.","seigneurie"],
 ["Nomme une différence entre les Treize colonies et la Nouvelle-France vers 1745.",[["habitant","population","nombreux","vote","assemblee","elu","proprietaire","seigneur","million"]],1,"Les Treize colonies étaient beaucoup plus peuplées (près d'un million d'habitants) et les colons élisaient des assemblées, alors qu'en Nouvelle-France le roi décidait de tout.",null],
 ["Que donnaient les Français aux Autochtones en échange des fourrures ?",[["hache","chaudron","couteau","metal","fer","aiguille","perle","tissu","couverture"]],1,"Des objets en métal (haches, chaudrons, couteaux), des tissus et des perles de verre.","traite"]];

/* =====================================================================
   ILLUSTRATIONS — dessins vectoriels (fond propre, lisibles en mode clair et sombre)
   ===================================================================== */
let UID=0;
const TXT=(x,y,t,a="middle",s=13)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Nunito,sans-serif" font-weight="800" font-size="${s}" fill="#2a1c10" stroke="#fffaf0" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const CADRE=(body,label,bg="#e3f0f4")=>`<svg viewBox="0 0 240 150" role="img" aria-label="${label}"><rect width="240" height="150" rx="14" fill="${bg}"/>${body}</svg>`;
const ILL={
 maisonLongue:()=>CADRE(`<rect y="112" width="240" height="38" fill="#a9c97f"/>
  <path d="M28 113V72Q28 42 60 40H180Q212 42 212 72V113Z" fill="#a8794a" stroke="#5a3a1a" stroke-width="2.5"/>
  <path d="M28 66H212M28 84H212M28 100H212" stroke="#7d5431" stroke-width="2"/>
  <path d="M60 41V113M90 40V113M120 40V113M150 40V113M180 41V113" stroke="#7d5431" stroke-width="1.2" opacity=".6"/>
  <path d="M34 113V88Q34 80 42 80Q50 80 50 88V113Z" fill="#3d2614"/>
  <ellipse cx="90" cy="41" rx="7" ry="3" fill="#3d2614"/><ellipse cx="150" cy="41" rx="7" ry="3" fill="#3d2614"/>
  <path d="M90 36q-6-8 0-14t0-14M150 36q6-8 0-14t0-14" fill="none" stroke="#8f9ca3" stroke-width="3" stroke-linecap="round"/>
  <path d="M224 113V84" stroke="#6b4a2a" stroke-width="4"/><circle cx="224" cy="74" r="13" fill="#4f8a4a"/>${TXT(120,140,"Une maison longue")}`,"Une maison longue iroquoienne en écorce"),
 village:()=>{let s="";for(let x=2;x<236;x+=12)s+=`<path d="M${x} 140V90L${x+6} 79L${x+12} 90V140Z" fill="#9b6b3c" stroke="#5a3a1a" stroke-width="1.5"/>`;
  return CADRE(`<path d="M30 94Q30 58 70 58H120Q150 58 150 94Z" fill="#a8794a" stroke="#5a3a1a" stroke-width="2"/>
  <path d="M120 94Q120 66 150 66H190Q215 66 215 94Z" fill="#b9875a" stroke="#5a3a1a" stroke-width="2"/>
  <path d="M85 56q-5-7 0-12t0-12M170 64q5-7 0-12t0-12" fill="none" stroke="#8f9ca3" stroke-width="3" stroke-linecap="round"/>${s}
  <rect y="138" width="240" height="12" fill="#a9c97f"/>${TXT(120,24,"Un village entouré d'une palissade")}`,"Un village iroquoien entouré d'une palissade de pieux")},
 troisSoeurs:()=>CADRE(`<rect y="118" width="240" height="32" fill="#8b6a45"/><ellipse cx="120" cy="120" rx="72" ry="11" fill="#7a5a38"/>
  <path d="M120 120V22" stroke="#5c8f3a" stroke-width="6" stroke-linecap="round"/>
  <path d="M120 95Q92 80 72 92M120 75Q150 58 172 68M120 52Q98 38 86 44" stroke="#6fa544" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="132" cy="62" rx="7" ry="17" fill="#f2c94c" stroke="#c99a1e" stroke-width="2"/><path d="M126 77Q132 86 138 77" stroke="#6fa544" stroke-width="3" fill="none"/>
  <path d="M120 118C106 108 134 100 120 90S106 72 120 64S134 46 120 36" fill="none" stroke="#2f6b2a" stroke-width="2.5"/>
  <ellipse cx="111" cy="101" rx="6" ry="3.5" fill="#2f6b2a"/><ellipse cx="130" cy="82" rx="6" ry="3.5" fill="#2f6b2a"/><ellipse cx="110" cy="66" rx="6" ry="3.5" fill="#2f6b2a"/>
  <path d="M128 92q7 9 3 19M108 74q-6 9-2 18" stroke="#3f7d2e" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <circle cx="98" cy="129" r="11" fill="#4f8a3a"/><circle cx="26" cy="128" r="10" fill="#4f8a3a"/>
  <ellipse cx="60" cy="122" rx="26" ry="15" fill="#e07b24" stroke="#a5501a" stroke-width="2"/><path d="M48 109Q44 122 48 135M60 107V137M72 109Q76 122 72 135" stroke="#a5501a" stroke-width="1.5" fill="none"/>
  ${TXT(166,30,"maïs","start")}${TXT(150,112,"haricot","start")}${TXT(36,98,"courge","start")}`,"Les Trois Sœurs : le maïs, le haricot et la courge"),
 canot:()=>CADRE(`<rect y="90" width="240" height="60" fill="#5c9fc0"/>
  <path d="M0 90l14-14 10 8 12-16 14 14 12-10 16 18 14-12 12 12 18-16 14 14 12-10 16 12 14-14 14 12 12-10 16 14 10-8v8z" fill="#3f7a4a"/>
  <path d="M20 132q10-4 20 0t20 0M150 140q10-4 20 0t20 0M190 120q10-4 20 0" stroke="#d7ecf4" stroke-width="2" fill="none"/>
  <path d="M82 58L102 120M158 58L138 120" stroke="#7a4a22" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="104" cy="124" rx="5" ry="11" transform="rotate(-20 104 124)" fill="#a8794a"/><ellipse cx="136" cy="124" rx="5" ry="11" transform="rotate(20 136 124)" fill="#a8794a"/>
  <path d="M22 96Q120 132 218 96Q214 84 204 82Q120 108 36 82Q26 84 22 96Z" fill="#efe2c2" stroke="#5a3a1a" stroke-width="2.5"/>
  <path d="M60 99h10M90 105h12M130 107h10M165 102h12M190 95h8" stroke="#3a2a1a" stroke-width="2"/>${TXT(120,24,"Un canot d'écorce")}`,"Un canot d'écorce sur une rivière"),
 castor:()=>CADRE(`<rect y="114" width="240" height="36" fill="#5c9fc0"/><rect x="16" y="102" width="208" height="16" rx="8" fill="#8a5a2b"/>
  <ellipse cx="58" cy="94" rx="30" ry="11" transform="rotate(-14 58 94)" fill="#4a3020"/>
  <path d="M40 92l30-8M44 100l30-8M48 86l10 14M60 83l10 14" stroke="#2e1d12" stroke-width="1.5"/>
  <ellipse cx="120" cy="82" rx="46" ry="26" fill="#7a4a22"/><ellipse cx="104" cy="104" rx="11" ry="5" fill="#5a3418"/><ellipse cx="140" cy="104" rx="11" ry="5" fill="#5a3418"/>
  <circle cx="166" cy="70" r="19" fill="#8a5428"/><circle cx="157" cy="53" r="5" fill="#6a3e1c"/><circle cx="172" cy="65" r="3" fill="#111"/>
  <circle cx="184" cy="72" r="4" fill="#2a1a10"/><rect x="175" y="79" width="8" height="9" rx="1" fill="#fff8e8" stroke="#b9a07a"/>
  ${TXT(120,24,"Le castor")}`,"Un castor sur une bûche"),
 navire:()=>CADRE(`<rect y="108" width="240" height="42" fill="#3f7fa6"/>
  <path d="M84 100V30M124 100V18M164 100V38" stroke="#3a2210" stroke-width="3"/>
  <path d="M70 40Q84 50 98 40V72Q84 82 70 72Z M106 28Q124 40 142 28V70Q124 82 106 70Z M152 46Q164 54 176 46V76Q164 84 152 76Z" fill="#f7f1e3" stroke="#8a7a5a" stroke-width="1.5"/>
  <path d="M124 18H144L139 23L144 28H124Z" fill="#fff" stroke="#8a7a5a"/><circle cx="132" cy="23" r="2.5" fill="#d4a017"/>
  <path d="M36 100H204L186 126H56Z" fill="#6b3f1f" stroke="#3a2210" stroke-width="2"/><path d="M36 100V86H70V100Z" fill="#7a4a26" stroke="#3a2210" stroke-width="2"/>
  <path d="M60 112h120" stroke="#d9b36a" stroke-width="2"/>
  <path d="M0 128q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0" stroke="#d7ecf4" stroke-width="3" fill="none"/>${TXT(120,144,"Un navire à voile","middle",12)}`,"Un navire à voile qui traverse l'océan"),
 raquettes:()=>{const id="rq"+(++UID),f="M0 -55C28 -55 30 -10 22 20C16 40 6 55 0 62C-6 55 -16 40 -22 20C-30 -10 -28 -55 0 -55Z";let l="";
  for(let i=-60;i<=60;i+=9)l+=`<path d="M${i} -60L${i+40} 70M${i} 70L${i+40} -60" stroke="#c9a46a" stroke-width="1.6"/>`;
  return CADRE(`<rect y="110" width="240" height="40" fill="#f4f8fb"/><defs><clipPath id="${id}"><path d="${f}"/></clipPath></defs>
  ${[[85,74,-18],[155,74,18]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><g clip-path="url(#${id})"><rect x="-40" y="-60" width="80" height="130" fill="#f6ead2"/><g transform="translate(-20 0)">${l}</g></g><path d="${f}" fill="none" stroke="#7a4a22" stroke-width="5"/><path d="M-20 -8H20" stroke="#7a4a22" stroke-width="3"/></g>`).join("")}
  ${TXT(120,144,"Des raquettes","middle",12)}`,"Une paire de raquettes pour marcher sur la neige")},
 poterie:()=>CADRE(`<ellipse cx="120" cy="134" rx="58" ry="7" fill="#c9b79a"/>
  <path d="M88 34H152L147 50Q180 68 172 102Q162 132 120 134Q78 132 68 102Q60 68 93 50Z" fill="#b5653a" stroke="#6e3a1e" stroke-width="2.5"/>
  <path d="M92 38L98 48L104 38L110 48L116 38L122 48L128 38L134 48L140 38L146 48" stroke="#6e3a1e" stroke-width="2" fill="none"/>
  <path d="M90 62Q120 70 150 62" stroke="#8a4a26" stroke-width="2" fill="none"/>${TXT(120,22,"Un vase en argile")}`,"Un vase iroquoien en argile décoré","#efe4d0"),
 chapelle:()=>CADRE(`<rect y="122" width="240" height="28" fill="#a9c97f"/>
  <rect x="80" y="70" width="80" height="54" fill="#efe6d2" stroke="#5a3a1a" stroke-width="2"/><path d="M72 72L120 38L168 72Z" fill="#6b3f1f"/>
  <rect x="112" y="22" width="16" height="24" fill="#efe6d2" stroke="#5a3a1a" stroke-width="2"/><path d="M108 24L120 12L132 24Z" fill="#6b3f1f"/>
  <path d="M120 2V12M115 6H125" stroke="#3a2210" stroke-width="2.5"/><path d="M110 124V102Q110 92 120 92Q130 92 130 102V124Z" fill="#6b3f1f"/>
  <circle cx="120" cy="78" r="6" fill="#9fc6dd" stroke="#5a3a1a"/>${TXT(196,96,"Une chapelle")}`,"Une petite chapelle en bois"),
 habitation:()=>CADRE(`<rect y="118" width="240" height="32" fill="#5c9fc0"/><rect y="108" width="240" height="12" fill="#a9c97f"/>
  <rect x="50" y="70" width="140" height="40" fill="#e9dcc0" stroke="#5a3a1a" stroke-width="2"/>
  <path d="M46 72L70 46L94 72ZM94 72L120 44L146 72ZM146 72L170 46L194 72Z" fill="#7a4a26" stroke="#5a3a1a" stroke-width="1.5"/>
  <rect x="114" y="26" width="12" height="22" fill="#e9dcc0" stroke="#5a3a1a" stroke-width="1.5"/><path d="M111 28L120 18L129 28Z" fill="#7a4a26"/>
  <path d="M50 88H190" stroke="#5a3a1a" stroke-width="1.5"/>${[62,82,104,136,158,178].map(x=>`<rect x="${x}" y="94" width="8" height="10" fill="#6b4a2a"/>`).join("")}
  ${TXT(120,140,"L'Habitation de Québec (1608)","middle",12)}`,"L'Habitation de Champlain à Québec"),
 traite:()=>CADRE(`<path d="M36 34Q58 24 80 34Q94 66 80 98Q58 110 36 98Q22 66 36 34Z" fill="#7a4a22" stroke="#4a2a12" stroke-width="2"/>
  <path d="M42 40Q58 34 74 40M40 92Q58 100 76 92" stroke="#5a3418" stroke-width="2" fill="none"/>
  <path d="M100 58H138M130 50L138 58L130 66M138 84H100M108 76L100 84L108 92" stroke="#3a2a1a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M190 118L214 40" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><path d="M206 36L228 30L230 56L212 52Z" fill="#9aa4ab" stroke="#4a545b" stroke-width="1.5"/>
  <path d="M150 88H188L184 112Q169 120 154 112Z" fill="#c8733a" stroke="#7a3a14" stroke-width="2"/><path d="M152 88Q169 66 186 88" stroke="#4a545b" stroke-width="2.5" fill="none"/>
  ${TXT(58,128,"fourrures")}${TXT(186,138,"objets en métal")}`,"Le troc : des fourrures échangées contre des objets en métal","#efe4d0"),
 seigneurie:()=>{let s="";const c=["#c9d98f","#e6d48a","#a9c97f"];for(let i=0;i<8;i++){const x=6+i*29;s+=`<rect x="${x}" y="8" width="27" height="110" fill="${c[i%3]}" stroke="#7a6a3a" stroke-width="1"/><rect x="${x+8}" y="100" width="11" height="9" fill="#efe6d2" stroke="#5a3a1a"/><path d="M${x+6} 101L${x+13.5} 94L${x+21} 101Z" fill="#7a4a26"/>`}
  return CADRE(`${s}<rect x="94" y="84" width="22" height="16" fill="#efe6d2" stroke="#5a3a1a" stroke-width="1.5"/><path d="M91 85L105 74L119 85Z" fill="#6b3f1f"/>
  <rect y="118" width="240" height="32" fill="#5c9fc0"/>${TXT(120,30,"Terres longues et étroites (censives)")}${TXT(105,70,"manoir")}${TXT(200,141,"fleuve")}`,"Une seigneurie : des terres longues et étroites qui touchent le fleuve")}};
const PICTO={
 soleil:`<circle cx="50" cy="50" r="18" fill="#f2b84b"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M50 22V10" transform="rotate(${a} 50 50)" stroke="#f2b84b" stroke-width="5" stroke-linecap="round"/>`).join("")}`,
 flocon:[0,60,120].map(a=>`<g transform="rotate(${a} 50 50)" stroke="#4c8fc8" stroke-width="5" stroke-linecap="round" fill="none"><path d="M50 14V86M50 26l-9-9M50 26l9-9M50 74l-9 9M50 74l9 9"/></g>`).join(""),
 sapin:`<path d="M50 10L74 46H62L80 72H20L38 46H26Z" fill="#2f7a46"/><rect x="45" y="72" width="10" height="16" fill="#7a4a22"/>`,
 oiseau:`<ellipse cx="48" cy="58" rx="24" ry="17" fill="#c8371e"/><circle cx="68" cy="42" r="12" fill="#c8371e"/><path d="M64 31L70 20L74 33Z" fill="#c8371e"/><path d="M79 42L90 46L79 49Z" fill="#f2b84b"/><circle cx="71" cy="40" r="2.5" fill="#111"/><path d="M26 56L10 48L16 64Z" fill="#9a2a16"/><path d="M42 74V86M54 74V86" stroke="#5a3a1a" stroke-width="3"/>`,
 feuille:`<path d="${"M50 2 57 22 68 16 64 40 80 30 84 38 96 36 90 52 98 58 74 72 78 82 54 78 54 98 46 98 46 78 22 82 26 72 2 58 10 52 4 36 16 38 20 30 36 40 32 16 43 22Z"}" fill="#c8371e"/>`};
const picto=k=>PICTO[k]?`<svg viewBox="0 0 100 100" role="img" aria-label="Dessin"><rect width="100" height="100" rx="14" fill="#e3f0f4"/>${PICTO[k]}</svg>`:(ILL[k]?ILL[k]():"");
/* Quelle illustration montrer après une question d'histoire */
const ILL_REGLES=[[/maison longue|maisons longues/i,"maisonLongue"],[/palissade/i,"village"],[/Trois Sœurs|maïs|courge|haricot/i,"troisSoeurs"],[/argile|vases|poterie/i,"poterie"],
 [/raquettes/i,"raquettes"],[/canot/i,"canot"],[/castor|fourrure/i,"castor"],[/troc|échang|métal/i,"traite"],[/bateau|navire|traversée|voyageait|océan/i,"navire"],
 [/missionnaire|religi|chapelle|catholique/i,"chapelle"],[/fondé la ville de Québec|Habitation|1608/i,"habitation"],[/seigneur|censitaire|censive|terres/i,"seigneurie"]];
const illuPour=t=>{for(const [r,k] of ILL_REGLES)if(r.test(t))return k;return null};

/* =====================================================================
   CARTES HISTORIQUES — tracé simplifié (longitude, latitude)
   ===================================================================== */
const COTE_N=[[-55.8,53],[-55.7,52.3],[-55.75,52.1],[-56.5,51.75],[-57.13,51.42],[-58.5,51.2],[-59.5,50.55],[-60.5,50.25],[-61.8,50.15],[-63.6,50.23],[-65.2,50.28],[-66.4,50.2],[-67.4,49.32],[-68.15,49.22],[-69.1,48.74],[-69.72,48.14],[-70.4,47.45],[-70.9,47.05],[-71.2,46.86],
 [-71.15,46.8],[-70.55,46.98],[-69.87,47.57],[-69.53,47.84],[-69.17,48.12],[-68.52,48.45],[-67.53,48.85],[-66.5,49.13],[-65.4,49.25],[-64.2,48.86],[-64.21,48.52],[-64.67,48.35],[-65.25,48.03],[-66.13,48.1],[-66.67,48.0],[-66.35,47.95],[-65.65,47.62],[-64.95,47.79],[-64.5,47.9],[-64.85,47.4],[-64.85,46.95],[-64.85,46.68],[-64.53,46.22],[-63.77,46.13],[-63.0,45.85],[-62.7,45.68],[-61.9,45.88],[-61.45,45.65],[-61.53,46.02],[-61.3,46.23],[-61.02,46.64],[-60.4,47.03],[-60.38,46.69],[-60.55,46.4],[-60.18,46.14],[-59.97,45.92],[-60.4,45.68],[-60.9,45.6],[-61.0,45.33],[-62.5,44.9],[-63.57,44.65],[-64.3,44.37],[-64.7,44.03],[-65.3,43.75],[-66.12,43.83],[-66.0,44.3],[-65.76,44.62],[-65.0,45.05],[-64.4,45.3],[-64.25,45.8],[-64.9,45.55],[-65.6,45.4],[-66.06,45.27],[-67.05,45.07]];
const COTE_S=[[-66.98,44.9],[-67.45,44.65],[-68.2,44.38],[-68.8,44.45],[-69.8,43.82],[-70.25,43.66],[-70.75,43.07],[-70.6,42.65],[-71.03,42.35],[-70.6,41.95],[-70.2,42.05],[-69.95,41.68],[-70.65,41.53],[-71.4,41.45],[-71.85,41.07],[-72.8,40.75],[-73.6,40.6],[-74.0,40.45],[-74.05,40.0],[-74.42,39.36],[-74.96,38.93],[-75.1,38.78],[-75.08,38.33],[-75.4,37.9],[-75.97,37.12],[-75.97,36.85],[-75.75,36.2],[-75.7,35]];
const OCEAN=[[-50,54],...COTE_N,...COTE_S,[-50,35]];
const ILES=[
 [[-55.6,51.6],[-56.1,51.45],[-57.35,50.7],[-57.75,49.95],[-57.9,49.5],[-58.4,49.05],[-59.2,48.5],[-59.4,47.9],[-59.15,47.58],[-58.2,47.62],[-57.0,47.6],[-56.0,47.55],[-55.4,47.05],[-55.9,46.88],[-55.2,46.95],[-54.0,47.25],[-53.6,46.75],[-53.1,46.65],[-52.7,47.0],[-52.65,47.55],[-53.0,47.85],[-53.1,48.5],[-53.1,48.7],[-53.6,49.0],[-54.0,49.4],[-54.75,49.65],[-55.4,49.6],[-55.8,49.9],[-56.0,50.1],[-55.6,50.6],[-55.9,51.0]],
 [[-64.55,49.85],[-63.5,49.85],[-62.6,49.6],[-61.7,49.15],[-62.5,49.1],[-63.6,49.3],[-64.4,49.65]],
 [[-64.0,47.06],[-63.0,46.5],[-62.0,46.45],[-62.5,46.0],[-63.1,46.2],[-63.8,46.4],[-64.2,46.65]]];
const ell=(lo,la,rx,ry,n=14)=>Array.from({length:n},(_,i)=>[lo+rx*Math.cos(i/n*2*Math.PI),la+ry*Math.sin(i/n*2*Math.PI)]);
const LACS=[
 [[-92.1,46.75],[-90.8,46.95],[-90.4,46.6],[-89.0,46.85],[-88.4,47.0],[-87.9,47.45],[-87.6,47.1],[-86.5,46.45],[-85.0,46.75],[-84.6,46.5],[-84.6,46.95],[-84.8,47.95],[-86.4,48.7],[-88.3,48.95],[-89.2,48.4],[-89.7,47.95],[-90.9,47.3]],
 [[-84.8,45.85],[-85.6,45.15],[-86.0,44.8],[-86.3,44.2],[-86.5,43.0],[-86.3,42.2],[-86.9,41.65],[-87.55,41.75],[-87.85,42.5],[-87.9,43.05],[-87.7,44.1],[-88.0,44.55],[-87.6,45.1],[-86.9,45.75],[-86.0,45.95],[-85.4,46.0]],
 [[-84.7,45.85],[-84.0,46.0],[-83.0,46.2],[-81.5,46.1],[-80.6,45.95],[-80.0,45.3],[-79.85,44.75],[-80.6,44.55],[-81.3,44.95],[-81.65,45.25],[-81.75,44.65],[-81.72,43.75],[-82.4,43.0],[-82.55,43.6],[-83.9,43.6],[-83.4,44.0],[-83.3,44.5],[-83.4,45.05],[-84.1,45.45]],
 [[-83.45,41.75],[-82.7,41.45],[-81.7,41.5],[-80.1,42.15],[-78.9,42.85],[-79.25,42.88],[-80.2,42.55],[-81.5,42.65],[-82.5,41.95],[-83.1,42.05]],
 [[-79.05,43.25],[-79.85,43.3],[-79.4,43.63],[-78.2,43.95],[-77.2,43.95],[-76.5,44.2],[-76.2,43.95],[-76.5,43.45],[-77.6,43.25]],
 [[-80.3,46.2],[-79.9,46.35],[-79.35,46.3],[-79.6,46.15],[-80.1,46.12]],
 ell(-72.05,48.58,.32,.17)];
const RIV={
 stl:[[-76.35,44.2],[-75.9,44.35],[-75.68,44.6],[-74.73,45.0],[-74.2,45.25],[-73.55,45.5],[-73.25,45.8],[-73.1,46.05],[-72.8,46.2],[-72.55,46.33],[-72.0,46.55],[-71.6,46.68],[-71.2,46.84]],
 out:[[-73.9,45.5],[-74.6,45.55],[-75.7,45.42],[-76.6,45.5],[-77.1,45.83],[-78.0,46.1],[-78.7,46.3],[-79.3,46.8],[-79.45,47.4]],
 sag:[[-69.72,48.14],[-70.3,48.3],[-71.07,48.43],[-71.75,48.55]],
 rich:[[-73.12,46.05],[-73.25,45.6],[-73.3,45.3],[-73.35,45.05]],
 hud:[[-73.55,43.4],[-73.7,42.75],[-73.95,42.0],[-73.95,41.3],[-74.0,40.7]],
 stm:[[-72.55,46.35],[-72.7,46.6],[-72.75,47.0],[-73.0,47.4]],
 fra:[[-80.7,45.95],[-80.1,46.1],[-79.85,46.2]],
 mat:[[-79.35,46.3],[-78.7,46.32]],
 clair:[[-82.4,43.0],[-82.5,42.6],[-83.1,42.05]],nia:[[-79.05,43.25],[-78.9,42.85]],
 ohio:[[-80.0,40.44],[-80.7,39.9],[-81.6,39.3],[-82.4,38.5],[-83.0,38.7],[-84.5,39.1],[-85.0,38.75],[-85.75,38.25],[-86.8,37.9],[-87.6,37.95],[-88.2,37.4],[-89.15,37.0]],
 miss:[[-89.15,37.0],[-89.5,37.4],[-90.2,38.6],[-90.7,39.4],[-91.4,40.4],[-91.0,41.4],[-90.6,42.5],[-91.2,43.5],[-92.0,44.4],[-92.9,44.8],[-93.5,45.2]]};
const CHAMPLAIN_LAC=[[-73.35,45.05],[-73.35,44.5],[-73.4,43.95],[-73.45,43.55]];
const APP=[[-84,35.8],[-82,37],[-80,38.4],[-78.3,39.8],[-77,41],[-75.5,42.3],[-74,43.5],[-72.5,44.6],[-71,45.4],[-69.5,46.3],[-67.8,47.4],[-66.2,48.5]];
const Z_IROQ=[[-70.9,47.0],[-71.6,46.98],[-72.6,46.62],[-73.8,45.8],[-75.5,45.2],[-77.5,44.9],[-79.0,45.0],[-80.4,45.0],[-81.3,44.6],[-81.8,43.4],[-82.6,42.5],[-81.0,42.0],[-79.5,41.8],[-77.0,42.0],[-75.0,42.3],[-73.9,42.8],[-73.6,44.2],[-73.4,45.3],[-72.6,46.1],[-71.4,46.6]];
const Z_13=[[-67.8,45.7],[-70.3,45.3],[-72.3,44.8],[-73.4,44.0],[-74.3,42.9],[-75.5,42.0],[-77.0,41.3],[-78.8,40.3],[-79.6,39.2],[-80.6,37.6],[-81.3,35],...COTE_S.slice().reverse()];
const LIEUX={hochelaga:["Hochelaga",-73.6,45.5],stadacone:["Stadaconé",-71.22,46.82],tadoussac:["Tadoussac",-69.72,48.14],gaspe:["Gaspé",-64.48,48.83],
 quebec:["Québec",-71.21,46.81],troisrivieres:["Trois-Rivières",-72.55,46.35],villemarie:["Ville-Marie",-73.55,45.5],montreal:["Montréal",-73.55,45.5],
 portroyal:["Port-Royal",-65.6,44.73],huronie:["Sainte-Marie (Huronie)",-79.87,44.73],louisbourg:["Louisbourg",-59.97,45.92],boston:["Boston",-71.06,42.36],
 newyork:["New York",-74.0,40.71],philadelphie:["Philadelphie",-75.16,39.95],albany:["Albany",-73.75,42.65],detroit:["Détroit",-83.05,42.33]};
const GAUCHE=new Set(["hochelaga","villemarie","montreal","troisrivieres","newyork","philadelphie","detroit"]);
const CARTES={
 "1500":{bbox:[-84.5,41.2,-60,50.6],titre:"Vers 1500",zones:[{pts:Z_IROQ,nom:"Iroquoiens",at:[-76.6,45.35],col:"erable"}],textes:[["Peuples algonquiens (nomades)",-74.2,48.7]],lieux:["hochelaga","stadacone"]},
 "1645":{bbox:[-81.6,43.2,-62.5,49.6],titre:"La Nouvelle-France vers 1645",rivNoms:1,lieux:["quebec","troisrivieres","villemarie","huronie"]},
 "1745":{bbox:[-86,38.6,-57.5,49.6],titre:"Vers 1745",zones:[{pts:Z_13,nom:"Treize colonies",at:[-77.6,39.9],col:"lac"}],textes:[["Nouvelle-France",-72,48.6]],lieux:["quebec","montreal","louisbourg","boston","newyork","philadelphie"]},
 vallee:{fsDiv:28,bbox:[-74.7,45.15,-70.5,47.35],titre:"La vallée du Saint-Laurent",rivNoms:1,lieux:["quebec","troisrivieres","montreal"]}};
const LON0=-95,LAT1=55,KX=30*Math.cos(Math.PI/4),KY=30;
const px=([lo,la])=>[(lo-LON0)*KX,(LAT1-la)*KY];
const chemin=(pts,z)=>pts.map((p,i)=>{const [x,y]=px(p);return (i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)}).join("")+(z?"Z":"");
function carteSVG(o){const C=CARTES[o.cid]||CARTES["1645"],bb=C.bbox,[a,b]=px([bb[0],bb[3]]),[c,d]=px([bb[2],bb[1]]),W=c-a,H=d-b,fs=W/(C.fsDiv||31),id="c"+(++UID);
 const ins=(lo,la)=>lo>=bb[0]&&lo<=bb[2]&&la>=bb[1]&&la<=bb[3];
 const txt=(lo,la,t,{s=1,anc="middle",it=0,col="var(--encre)",w=800,rot=0}={})=>{const [x,y]=px([lo,la]);return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anc}" font-family="Nunito,sans-serif" font-size="${(fs*s).toFixed(1)}" font-weight="${w}"${it?' font-style="italic"':""} fill="${col}" stroke="var(--terre)" stroke-width="${(fs*.28).toFixed(1)}" paint-order="stroke" stroke-linejoin="round"${rot?` transform="rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})"`:""}>${esc(t)}</text>`};
 let g=`<rect x="${a}" y="${b}" width="${W}" height="${H}" fill="var(--terre)"/>`;
 let m="";const st=APP.map(px);for(let i=0;i<st.length-1;i++)for(let k=0;k<3;k++){const t=k/3,x=st[i][0]+(st[i+1][0]-st[i][0])*t,y=st[i][1]+(st[i+1][1]-st[i][1])*t,r=fs*.45;m+=`M${(x-r).toFixed(1)} ${(y+r*.6).toFixed(1)}L${x.toFixed(1)} ${(y-r*.6).toFixed(1)}L${(x+r).toFixed(1)} ${(y+r*.6).toFixed(1)}`}
 g+=`<path d="${m}" fill="none" stroke="var(--relief)" stroke-width="${(fs*.13).toFixed(1)}" stroke-linejoin="round"/>`;
 (o.zones||C.zones||[]).forEach(z=>{if(o.sansZone)return;g+=`<path d="${chemin(z.pts,1)}" fill="var(--${z.col})" fill-opacity=".2" stroke="var(--${z.col})" stroke-width="${(fs*.14).toFixed(1)}" stroke-dasharray="${fs*.5} ${fs*.3}"/>`});
 const eau=`fill="var(--eau)" stroke="var(--rive)" stroke-width="${(fs*.1).toFixed(1)}"`;
 g+=`<path d="${chemin(OCEAN,1)}" ${eau}/>`+ILES.map(p=>`<path d="${chemin(p,1)}" fill="var(--terre)" stroke="var(--rive)" stroke-width="${(fs*.1).toFixed(1)}"/>`).join("");
 g+=LACS.map(p=>`<path d="${chemin(p,1)}" ${eau}/>`).join("");
 g+=Object.entries(RIV).map(([k,p])=>`<path d="${chemin(p)}" fill="none" stroke="var(--eau)" stroke-width="${(fs*(k==="stl"?.42:.2)).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
 g+=`<path d="${chemin(CHAMPLAIN_LAC)}" fill="none" stroke="var(--eau)" stroke-width="${(fs*.3).toFixed(1)}" stroke-linecap="round"/>`;
 const eaux=[["lac Supérieur",-87.6,47.7],["lac Michigan",-86.95,43.9,{rot:-80}],["lac Huron",-82.4,44.9,{rot:-60}],["lac Érié",-81.1,42.2,{rot:-25}],["lac Ontario",-77.9,43.62,{rot:-12}],
  ["Océan Atlantique",-64,41.6,{s:1.15}],["Golfe du Saint-Laurent",-61.6,47.75],["Fleuve Saint-Laurent",-66.4,49.27,{rot:-12}],["Terre-Neuve",-56.6,48.8,{col:"var(--encre)",it:0}],["Appalaches",-78.6,40.75,{rot:-38,col:"var(--relief)",it:0}]];
 if(o.rivNoms??C.rivNoms)eaux.push(["rivière des Outaouais",-76.6,45.95,{s:.8,rot:-15}],["Richelieu",-72.75,45.55,{s:.75,rot:-80}],["Saguenay",-70.6,48.62,{s:.8,rot:-12}],["lac Champlain",-73.75,44.3,{s:.75,rot:-85}],["Saint-Maurice",-72.25,47.05,{s:.75,rot:-75}]);
 g+=eaux.filter(e=>ins(e[1],e[2])).map(([t,lo,la,op={}])=>txt(lo,la,t,{s:.8,it:1,col:"var(--rive)",w:700,...op})).join("");
 (o.textes||C.textes||[]).forEach(([t,lo,la])=>{if(ins(lo,la))g+=txt(lo,la,t,{s:.95})});
 (o.zones||C.zones||[]).forEach(z=>{if(!o.sansZone)g+=txt(z.at[0],z.at[1],z.nom,{s:1.05,col:`var(--${z.col})`})});
 if(o.modele){const M=o.modele;g+=`<g class="modele">${M.z?`<path d="${chemin(M.z,1)}" fill="var(--sapin)" fill-opacity=".25" stroke="var(--sapin)" stroke-width="${(fs*.3).toFixed(1)}"/>`:""}${M.l?`<path d="${chemin(M.l)}" fill="none" stroke="var(--sapin)" stroke-width="${(fs*.34).toFixed(1)}" stroke-dasharray="${fs*.7} ${fs*.45}" stroke-linecap="round"/><circle cx="${px(M.l[M.l.length-1])[0]}" cy="${px(M.l[M.l.length-1])[1]}" r="${fs*.5}" fill="var(--sapin)"/>`:""}</g>`}
 (o.lieux||C.lieux||[]).forEach(k=>{const [n,lo,la]=LIEUX[k],[x,y]=px([lo,la]),gch=GAUCHE.has(k);g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(fs*.32).toFixed(1)}" fill="var(--encre)"/>`+txt(lo+(gch?-.25:.25),la-.05,n,{s:.85,anc:gch?"end":"start"}).replace(/y="([\d.]+)"/,(m,v)=>`y="${(+v+fs*.3).toFixed(1)}"`)});
 (o.marqueurs||[]).forEach(({id:k,l})=>{const [n,lo,la]=LIEUX[k],[x,y]=px([lo,la]);
  g+=`<g class="mk" data-k="${k}" role="button" tabindex="0" aria-label="Lettre ${l}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(fs*1.5).toFixed(1)}" fill="transparent"/><circle class="fond" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(fs*.9).toFixed(1)}" fill="var(--erable)" stroke="#fff" stroke-width="${(fs*.14).toFixed(1)}"/><text x="${x.toFixed(1)}" y="${(y+fs*.36).toFixed(1)}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="${(fs*1.05).toFixed(1)}" fill="#fff">${l}</text>${txt(lo,la-fs*.075,n,{s:.85}).replace("<text",'<text class="nom"')}</g>`});
 const rx=c-fs*2.6,ry=d-fs*2.8,r=fs*1.7;
 g+=`<g stroke="var(--encre)" stroke-width="${(fs*.06).toFixed(2)}"><circle cx="${rx}" cy="${ry}" r="${r*.62}" fill="none"/><path d="M${rx} ${ry-r}L${rx+r*.22} ${ry}L${rx} ${ry+r}L${rx-r*.22} ${ry}ZM${rx-r} ${ry}L${rx} ${ry-r*.22}L${rx+r} ${ry}L${rx} ${ry+r*.22}Z" fill="var(--terre)"/><path d="M${rx} ${ry-r}L${rx+r*.22} ${ry}L${rx-r*.22} ${ry}Z" fill="var(--encre)"/></g><text x="${rx}" y="${ry-r-fs*.25}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="${fs}" fill="var(--encre)">N</text>`;
 const tw=(o.titre||C.titre).length*fs*.56+fs*1.4;
 g+=`<rect x="${a+fs*.7}" y="${b+fs*.7}" width="${tw}" height="${fs*2}" rx="${fs*.3}" fill="var(--panel)" stroke="var(--encre)" stroke-width="${(fs*.08).toFixed(2)}"/><text x="${a+fs*1.4}" y="${b+fs*2.05}" font-family="Baloo 2,sans-serif" font-weight="800" font-size="${(fs*1.1).toFixed(1)}" fill="var(--encre)">${esc(o.titre||C.titre)}</text>`;
 g+=`<rect x="${a+fs*.15}" y="${b+fs*.15}" width="${W-fs*.3}" height="${H-fs*.3}" fill="none" stroke="var(--encre)" stroke-width="${(fs*.2).toFixed(1)}"/>`;
 return `<svg class="carte" data-cid="${esc(o.cid||"")}" viewBox="${a.toFixed(1)} ${b.toFixed(1)} ${W.toFixed(1)} ${H.toFixed(1)}" role="img" aria-label="${esc("Carte : "+(o.titre||C.titre))}"><defs><clipPath id="${id}"><rect x="${a}" y="${b}" width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#${id})">${g}</g></svg>`}

/* Questions sur les cartes */
const CARTE_MK=[
 ["1500","Touche le village d'Hochelaga.","hochelaga",["hochelaga","stadacone","tadoussac","gaspe"],"Hochelaga se trouvait sur l'île de Montréal, près de l'endroit où la rivière des Outaouais rejoint le Saint-Laurent."],
 ["1500","Touche le village de Stadaconé.","stadacone",["hochelaga","stadacone","tadoussac","gaspe"],"Stadaconé, le village du chef Donnacona, se trouvait à l'emplacement de la ville de Québec."],
 ["1500","Touche Gaspé, où Jacques Cartier a planté une croix en 1534.","gaspe",["hochelaga","stadacone","tadoussac","gaspe"],"Gaspé se trouve au bout de la péninsule gaspésienne, à l'entrée du golfe."],
 ["1645","Touche Québec, fondée par Champlain en 1608.","quebec",["quebec","troisrivieres","villemarie","tadoussac"],"Québec est située là où le fleuve se rétrécit : c'est un excellent endroit pour surveiller le passage des navires."],
 ["1645","Touche Trois-Rivières, fondée en 1634.","troisrivieres",["quebec","troisrivieres","villemarie","tadoussac"],"Trois-Rivières est à mi-chemin entre Québec et Ville-Marie, à l'embouchure de la rivière Saint-Maurice."],
 ["1645","Touche Ville-Marie, fondée en 1642.","villemarie",["quebec","troisrivieres","villemarie","huronie"],"Ville-Marie, aujourd'hui Montréal, est sur une île, au confluent du Saint-Laurent et de la rivière des Outaouais."],
 ["1645","Touche Tadoussac, un ancien poste de traite des fourrures.","tadoussac",["quebec","troisrivieres","tadoussac","portroyal"],"Tadoussac est à l'embouchure de la rivière Saguenay : Autochtones et Européens y échangeaient des fourrures."],
 ["1645","Touche la mission Sainte-Marie, au pays des Hurons-Wendats.","huronie",["huronie","villemarie","quebec","portroyal"],"Les Jésuites ont fondé Sainte-Marie en 1639, près de la baie Georgienne, au pays des Hurons-Wendats."],
 ["1645","Touche Port-Royal, en Acadie.","portroyal",["portroyal","quebec","tadoussac","huronie"],"Port-Royal, fondée en 1605, se trouve en Acadie, au bord de la baie de Fundy."],
 ["1745","Touche la forteresse de Louisbourg.","louisbourg",["louisbourg","quebec","boston","newyork"],"Louisbourg est sur l'île Royale (le Cap-Breton) ; son port ne gèle pas en hiver."],
 ["1745","Touche Boston, un grand port des Treize colonies.","boston",["boston","louisbourg","montreal","philadelphie"],"Boston est un grand port de la Nouvelle-Angleterre, au Massachusetts."],
 ["1745","Touche Philadelphie, la plus grande ville des Treize colonies.","philadelphie",["philadelphie","boston","montreal","detroit"],"Philadelphie, en Pennsylvanie, était la plus grande ville des Treize colonies."],
 ["1745","Touche Montréal.","montreal",["montreal","detroit","boston","quebec"],"Montréal est sur une île du fleuve Saint-Laurent."]];
const CARTE_QCM=[
 ["1500","Selon la carte, où vivaient surtout les Iroquoiens vers 1500 ?","Autour des lacs Ontario, Érié et Huron, et le long du Saint-Laurent",["Le long de la côte de l'océan Atlantique","Tout au nord, près de la baie d'Hudson","Sur l'île de Terre-Neuve"],"La zone rouge montre le territoire des Iroquoiens : des terres fertiles, propices à l'agriculture."],
 ["1500","Selon la carte, quels peuples vivaient au nord du territoire iroquoien ?","Des peuples algonquiens, nomades",["Des colons français","Des Anglais","Personne"],"Au nord, le sol et le climat se prêtent mal à l'agriculture : les peuples algonquiens vivaient de chasse, de pêche et de cueillette."],
 ["1645","Selon la carte, quelle ville est la plus à l'est, donc la plus proche de l'océan ?","Québec",["Trois-Rivières","Ville-Marie","Sainte-Marie (Huronie)"],"Plus on descend le fleuve vers l'est, plus on se rapproche de l'océan : Québec est la première ville rencontrée."],
 ["1645","Selon la carte, quel cours d'eau relie les Grands Lacs à l'océan Atlantique ?","Le fleuve Saint-Laurent",["La rivière Richelieu","Le Mississippi","La rivière Saguenay"],"Le Saint-Laurent coule du lac Ontario jusqu'au golfe, puis à l'océan."],
 ["1645","En 1609, Champlain remonte une rivière vers le sud, jusqu'au lac qui porte aujourd'hui son nom. Selon la carte, quelle est cette rivière ?","La rivière Richelieu",["La rivière des Outaouais","La rivière Saint-Maurice","La rivière Saguenay"],"La rivière Richelieu relie le Saint-Laurent au lac Champlain."],
 ["1745","Selon la carte, où se trouvent les Treize colonies ?","Le long de la côte de l'océan Atlantique",["Au bord du fleuve Saint-Laurent","Autour du lac Supérieur","Sur l'île de Terre-Neuve"],"Les Treize colonies occupent une bande de terre entre l'océan Atlantique et les Appalaches."],
 ["1745","Selon la carte, quelle chaîne de montagnes sépare les Treize colonies de l'intérieur du continent ?","Les Appalaches",["Les Rocheuses","Les Laurentides","Les Alpes"],"Les Appalaches forment une barrière naturelle à l'ouest des Treize colonies."],
 ["1745","Pourquoi Louisbourg, sur l'île Royale, est-elle si importante ?","Son port ne gèle pas et elle protège l'entrée du golfe",["C'est la capitale de la Nouvelle-France","On y cultive le tabac","C'est la plus grande ville d'Amérique"],"Louisbourg surveille l'entrée du golfe du Saint-Laurent, et son port reste ouvert toute l'année."]];
const TRACES=[
 ["1500","Avec ton crayon, trace le voyage de Jacques Cartier en 1535 : de Gaspé jusqu'à Hochelaga, en remontant le fleuve.",["gaspe","stadacone","hochelaga"],{l:[[-64.48,48.83],[-65.5,49.3],[-67.5,48.95],[-69.4,48.25],[-70.6,47.3],[-71.22,46.82],[-72.0,46.55],[-72.8,46.2],[-73.25,45.8],[-73.6,45.5]]},"Cartier a remonté le fleuve Saint-Laurent jusqu'à Stadaconé, puis jusqu'à Hochelaga."],
 ["1500","Avec ton crayon, entoure le territoire où vivaient les Iroquoiens vers 1500.",["hochelaga","stadacone"],{z:Z_IROQ},"Les Iroquoiens vivaient dans la vallée du Saint-Laurent et autour des lacs Ontario, Érié et Huron.",1],
 ["vallee","Trace le chemin du Roy, la route construite dans les années 1730 entre Québec et Montréal.",["quebec","troisrivieres","montreal"],{l:[[-71.21,46.81],[-71.6,46.72],[-72.0,46.6],[-72.55,46.37],[-72.95,46.15],[-73.4,45.78],[-73.55,45.52]]},"Le chemin du Roy longe la rive nord du fleuve et passe par Trois-Rivières."],
 ["1645","Trace le trajet d'un canot chargé de fourrures, de la Huronie jusqu'à Québec, en passant par la rivière des Outaouais.",["huronie","villemarie","quebec"],{l:[[-79.87,44.73],[-80.3,45.2],[-80.65,45.9],[-80.0,46.15],[-79.4,46.25],[-78.7,46.3],[-77.1,45.83],[-75.7,45.42],[-74.6,45.55],[-73.55,45.5],[-72.55,46.33],[-71.21,46.81]]},"Les canots passaient par le lac Nipissing et la rivière des Outaouais, loin du territoire iroquois, puis descendaient le Saint-Laurent."],
 ["1745","Avec ton crayon, entoure la région des Treize colonies anglaises.",["boston","newyork","philadelphie"],{z:Z_13},"Les Treize colonies s'étendaient le long de la côte atlantique, entre l'océan et les Appalaches.",1],
 ["1745","Trace la route d'un navire qui part de Louisbourg pour aller à Québec.",["quebec","louisbourg"],{l:[[-59.97,45.92],[-59.6,46.4],[-59.9,47.1],[-61.5,47.95],[-64.0,49.05],[-65.5,49.35],[-67.5,48.95],[-69.4,48.25],[-70.6,47.35],[-71.21,46.81]]},"Le navire contourne l'île du Cap-Breton, traverse le golfe du Saint-Laurent, puis remonte le fleuve jusqu'à Québec."]];

/* =====================================================================
   ÉCRITURE — ardoise tactile, clavier d'accents, autoévaluation
   ===================================================================== */
function ardoise(host,{h=230,fond=""}={}){
 host.innerHTML=`<div class="ardoise"><div class="outils" role="toolbar" aria-label="Outils d'écriture">
 ${[["ink","Crayon foncé"],["erable","Crayon rouge"],["lac","Crayon bleu"]].map(([c,n],i)=>`<button type="button" class="pen${i?"":" on"}" data-c="${c}" aria-label="${n}" title="${n}"><i style="background:var(--${c})"></i></button>`).join("")}
 <button type="button" class="pen" data-c="gomme">Gomme</button><span class="sp"></span>
 <button type="button" class="ghost small" data-a="u">Annuler</button><button type="button" class="ghost small" data-a="x">Tout effacer</button></div>
 <div class="feuille${fond?"":" lignee"}"${fond?"":` style="height:${h}px"`}>${fond}<canvas aria-label="Zone où écrire avec le doigt, le stylet ou la souris"></canvas></div></div>`;
 const cv=host.querySelector("canvas"),fe=host.querySelector(".feuille"),ctx=cv.getContext("2d");let traits=[],cur=null,outil="ink";
 const coul=c=>getComputedStyle(document.documentElement).getPropertyValue("--"+c).trim()||"#222";
 const dim=()=>fe.getBoundingClientRect();
 function dessine(t){const r=dim();ctx.globalCompositeOperation=t.c==="gomme"?"destination-out":"source-over";ctx.strokeStyle=t.c==="gomme"?"#000":coul(t.c);
  ctx.lineWidth=t.c==="gomme"?24:3.4;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();
  t.p.forEach(([x,y],i)=>{const X=x*r.width,Y=y*r.height;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});if(t.p.length===1)ctx.lineTo(t.p[0][0]*r.width+.1,t.p[0][1]*r.height+.1);ctx.stroke()}
 function tout(){const d=window.devicePixelRatio||1,r=dim();cv.width=Math.max(1,Math.round(r.width*d));cv.height=Math.max(1,Math.round(r.height*d));ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,r.width,r.height);traits.forEach(dessine)}
 const pt=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 cv.addEventListener("pointerdown",e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}cur={c:outil,p:[pt(e)]};traits.push(cur);dessine(cur)});
 cv.addEventListener("pointermove",e=>{if(!cur)return;e.preventDefault();const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];evs.forEach(v=>cur.p.push(pt(v)));const r=dim();const p=cur.p;
  ctx.globalCompositeOperation=cur.c==="gomme"?"destination-out":"source-over";ctx.strokeStyle=cur.c==="gomme"?"#000":coul(cur.c);ctx.lineWidth=cur.c==="gomme"?24:3.4;ctx.lineCap="round";ctx.lineJoin="round";
  ctx.beginPath();const k=Math.max(0,p.length-evs.length-1);ctx.moveTo(p[k][0]*r.width,p[k][1]*r.height);for(let i=k+1;i<p.length;i++)ctx.lineTo(p[i][0]*r.width,p[i][1]*r.height);ctx.stroke()});
 const fin=()=>{cur=null};cv.addEventListener("pointerup",fin);cv.addEventListener("pointercancel",fin);
 host.querySelectorAll(".pen").forEach(b=>b.onclick=()=>{outil=b.dataset.c;host.querySelectorAll(".pen").forEach(x=>x.classList.toggle("on",x===b))});
 host.querySelector('[data-a="u"]').onclick=()=>{traits.pop();tout()};host.querySelector('[data-a="x"]').onclick=()=>{traits=[];tout()};
 try{new ResizeObserver(tout).observe(fe)}catch(_){window.addEventListener("resize",tout)}setTimeout(tout,30);
 return {vide:()=>!traits.some(t=>t.c!=="gomme"),fe}}
const TOUCHES="é è ê à â ç î ï ô û ù ë œ É À".split(" ");
const accents=id=>`<div class="accents" data-for="${id}" aria-label="Lettres accentuées">${TOUCHES.map(c=>`<button type="button" tabindex="-1" data-c="${c}">${c}</button>`).join("")}</div>`;
function brancheAccents(z){z.querySelectorAll(".accents button").forEach(b=>{b.onmousedown=e=>e.preventDefault();
 b.onclick=()=>{const t=$(b.parentNode.dataset.for);if(!t||t.disabled)return;const s=t.selectionStart??t.value.length,e=t.selectionEnd??s;t.setRangeText(b.dataset.c,s,e,"end");t.focus();t.dispatchEvent(new Event("input"))}})}
const sansAcc=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’`]/g,"'");
function motsOK(txt,q){const n=sansAcc(txt);const ok=q.mots.filter(g=>g.some(k=>n.includes(sansAcc(k)))).length;return ok>=(q.min||q.mots.length)}
function autoEval(host,cb,texte){const d=document.createElement("div");d.className="auto";
 d.innerHTML=`<p>${esc(texte||"Compare ton travail avec la réponse. As-tu réussi ?")}</p><div class="row left"><button type="button" class="go" data-v="1">Oui, j'ai réussi</button><button type="button" class="ghost" data-v="0">Pas encore</button></div>`;
 host.appendChild(d);d.querySelectorAll("button").forEach(b=>b.onclick=()=>{d.querySelectorAll("button").forEach(x=>x.disabled=true);cb(b.dataset.v==="1")});d.scrollIntoView({block:"nearest",behavior:"smooth"})}
function choixMode(z,rendu){const m=S.ecriture||"clavier";
 z.insertAdjacentHTML("afterbegin",`<div class="modes" role="group" aria-label="Façon de répondre"><button type="button" data-m="clavier" aria-pressed="${m==="clavier"}">Au clavier</button><button type="button" data-m="main" aria-pressed="${m==="main"}">À la main</button></div><div class="ezone"></div>`);
 const ez=z.querySelector(".ezone");const go=m=>{z.querySelectorAll(".modes button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===m));S.ecriture=m;save();rendu(ez,m)};
 z.querySelectorAll(".modes button").forEach(b=>b.onclick=()=>{if(!verrou)go(b.dataset.m)});go(m)}

/* ---------- nouveaux types de questions ---------- */
const CORPS2={
 ecrit(q,z){choixMode(z,(ez,m)=>{
  if(m==="clavier"){ez.innerHTML=`<textarea id="etxt" rows="3" lang="fr" spellcheck="false" placeholder="Écris ta réponse ici…" aria-label="Ta réponse"></textarea>${accents("etxt")}<div class="row left"><button type="button" class="go" id="eok">Valider</button></div>`;
   brancheAccents(ez);const t=$("etxt");setTimeout(()=>t.focus(),50);
   $("eok").onclick=()=>{if(verrou)return;const v=t.value.trim();if(!v){t.focus();return}t.disabled=true;$("eok").remove();z.querySelectorAll(".modes button").forEach(b=>b.disabled=true);
    if(q.verifie){const r=q.verifie(v);termine(r.ok,r.msg)}else if(q.mots)termine(motsOK(v,q),motsOK(v,q)?"":"Ta réponse ne contient pas encore tous les éléments importants.");
    else{montreModele(ez,q);autoEval(ez,j=>termine(j))}}}
  else{const a=ardoise(ez);ez.insertAdjacentHTML("beforeend",`<div class="row left"><button type="button" class="go" id="eok">J'ai terminé</button></div>`);
   $("eok").onclick=()=>{if(verrou)return;if(a.vide()){dire("Écris d'abord ta réponse avec ton doigt, ton stylet ou ta souris.",{brut:1});return}$("eok").remove();z.querySelectorAll(".modes button").forEach(b=>b.disabled=true);montreModele(ez,q);autoEval(ez,j=>termine(j,"",1),q.check)}}})},
 dictee(q,z){const parle=()=>dire(q.say,{brut:0});const lent=()=>dire(q.say,{lent:1});
  const parle2=()=>dire(q.say,{lang:q.lang}),lent2=()=>dire(q.say,{lent:1,lang:q.lang});
  z.insertAdjacentHTML("beforeend",`<div class="row left" style="margin:0 0 12px">${PARLE?`<button type="button" class="go" id="dl">${HP} Écouter le mot</button><button type="button" class="ghost" id="dl2">Plus lentement</button>`:`<p class="hint">La lecture à voix haute n'est pas offerte sur cet appareil : demande à un adulte de lire le mot.</p>`}</div><div class="dz"></div>`);
  if(PARLE){$("dl").onclick=parle2;$("dl2").onclick=lent2;setTimeout(parle2,250)}
  choixMode(z.querySelector(".dz"),(ez,m)=>{
   if(m==="clavier"){ez.innerHTML=`<input id="dtxt" class="dict" autocomplete="off" autocapitalize="off" spellcheck="false" lang="fr" aria-label="Le mot que tu entends">${accents("dtxt")}<div class="row left"><button type="button" class="go" id="dok">Valider</button></div>`;
    brancheAccents(ez);const t=$("dtxt");setTimeout(()=>t.focus(),300);
    const val=()=>{if(verrou)return;const v=t.value.trim();if(!v)return;t.disabled=true;$("dok").remove();const j=v.toLowerCase().replace(/[’`]/g,"'")===q.mot.toLowerCase();t.classList.add(j?"good":"bad");
     const presque=!j&&sansAcc(v)===sansAcc(q.mot);termine(j,presque?"Attention aux accents !":"")};
    $("dok").onclick=val;t.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();val()}}}
   else{const a=ardoise(ez,{h:170});ez.insertAdjacentHTML("beforeend",`<div class="row left"><button type="button" class="go" id="dok">J'ai terminé</button></div>`);
    $("dok").onclick=()=>{if(verrou)return;if(a.vide())return;$("dok").remove();ez.insertAdjacentHTML("beforeend",`<p class="motbig">${esc(q.mot)}</p>`);autoEval(ez,j=>termine(j,"",1),"Compare lettre par lettre, sans oublier les accents. As-tu bien écrit le mot ?")}}})},
 carte(q){const s=document.querySelector("#stage .visual svg");if(!s)return;
  s.querySelectorAll(".mk").forEach(g=>{const go=()=>{if(verrou)return;const j=g.dataset.k===q.rep;g.classList.add(j?"good":"bad");s.querySelector(`.mk[data-k="${q.rep}"]`).classList.add("good");s.classList.add("revele");termine(j)};
   g.onclick=go;g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}}})},
 trace(q,z){const a=ardoise(z,{fond:q.fond});z.insertAdjacentHTML("beforeend",`<div class="row left"><button type="button" class="go" id="tok">J'ai terminé</button></div>`);
  $("tok").onclick=()=>{if(verrou)return;if(a.vide()){dire("Utilise ton crayon pour tracer sur la carte.",{brut:1});return}$("tok").remove();a.fe.querySelector("svg").classList.add("vu");
   autoEval(z,j=>termine(j,"",1),"La réponse est tracée en vert sur la carte. Ton tracé ressemble-t-il à la réponse ?")}}};
function montreModele(host,q){host.insertAdjacentHTML("beforeend",`<div class="modele-rep"><p class="zonelab">Réponse modèle</p><p>${esc(q.ok)}</p></div>`)}

/* ---------- générateurs ---------- */
function qVocab(){const [cat,qq,r,a,t]=tire("VOC",VOC);return {type:"choix",tag:cat,html:esc(qq),hint:"",opts:melange([r,...a]),rep:r,ok:t,truc:t}}
function qDictee(){const [mot,ph,ill]=tire("DICT",DICT);
 return {type:"dictee",tag:"Dictée",html:"Écoute bien, puis écris le mot.",hint:"Tu peux réécouter le mot autant de fois que tu veux.",vis:ill?`<div class="pic">${picto(ill)}</div>`:"",
  mot,say:`${mot}. ${ph} ${mot}.`,ok:`${mot} — ${ph}`,truc:"Pense aux lettres muettes et aux accents. Relis ton mot lettre par lettre.",lourd:1}}
function qEcrirePhrase(){const [c,fin,mot,ex]=tire("ECR_PH",ECR_PH);
 return {type:"ecrit",tag:"J'écris une phrase",html:esc(c),hint:"N'oublie pas la majuscule au début et le bon signe de ponctuation à la fin.",ok:"Exemple : "+ex,lourd:1,
  check:`Vérifie : une majuscule au début, ${fin==="?"?"un point d'interrogation":fin==="!"?"un point d'exclamation":"un point"} à la fin${mot?`, et le mot « ${mot} »`:""}. As-tu réussi ?`,
  verifie:v=>{const pb=[];if(!/^[A-ZÀÂÉÈÊÎÔÛÇ«"]/.test(v))pb.push("Ta phrase doit commencer par une majuscule.");
   const der=v.replace(/[\s»"]+$/,"").slice(-1);if(!fin.includes(der))pb.push(`Ta phrase doit se terminer par ${fin==="?"?"un point d'interrogation":fin==="!"?"un point d'exclamation":fin===".!"?"un point ou un point d'exclamation":"un point"}.`);
   if(mot&&!sansAcc(v).includes(sansAcc(mot)))pb.push(`Il manque le mot « ${mot} ».`);if(v.split(/\s+/).length<3)pb.push("Ta phrase est un peu courte : ajoute des mots.");
   return {ok:!pb.length,msg:pb.join(" ")}}}}
function qEcrit(){const [qq,mots,min,mod,ill]=tire("ECRIT",ECRIT);
 return {type:"ecrit",tag:"Réponds en tes mots",html:esc(qq),hint:"Écris une ou deux phrases complètes.",mots,min,ok:mod,truc:"",illu:ill,lourd:1}}
function qCartes(){const r=Math.random();
 if(r<.45){const [cid,ask,rep,ids,ex]=tire("CARTE_MK",CARTE_MK);const L="ABCD";const mk=melange(ids).map((id,i)=>({id,l:L[i]}));
  return {type:"carte",tag:"Lis la carte",html:esc(ask),hint:"Touche la bonne lettre sur la carte.",vis:carteSVG({cid,lieux:[],marqueurs:mk,rivNoms:0}),large:1,rep,ok:ex,truc:ex}}
 if(r<.75){const [cid,qq,rep,a,ex]=tire("CARTE_QCM",CARTE_QCM);
  return {type:"choix",tag:"Lis la carte",html:esc(qq),hint:"Observe bien la carte avant de répondre.",vis:carteSVG({cid}),large:1,opts:melange([rep,...a]),rep,ok:ex,truc:ex,petit:1}}
 const [cid,cons,lieux,mod,ex,sz]=tire("TRACES",TRACES);
 return {type:"trace",tag:"Trace sur la carte",html:esc(cons),hint:"Utilise ton doigt, un stylet ou la souris pour dessiner sur la carte.",fond:carteSVG({cid,lieux,modele:mod,sansZone:sz}),ok:ex,truc:ex,lourd:1}}


/* =====================================================================
   ANTI-RÉPÉTITION — on évite de reposer les mêmes questions
   ===================================================================== */
function tire(cle,arr){const n=arr.length;if(n<2)return arr[0];S.vus=S.vus||{};let v=(S.vus[cle]||[]).filter(i=>i<n);const garde=Math.max(1,Math.floor(n*.7));
 const tous=[...Array(n).keys()],libres=tous.filter(i=>!v.includes(i)),i=pick(libres.length?libres:tous);v.push(i);if(v.length>garde)v=v.slice(-garde);S.vus[cle]=v;return arr[i]}

/* =====================================================================
   MATHÉMATIQUES — blocs de base dix et aides en dessin
   ===================================================================== */
const ORD=[{k:"dm",nom:"dizaines de mille",un:"dizaine de mille",court:"DM",val:10000,col:"var(--ecorce)"},{k:"um",nom:"unités de mille",un:"unité de mille",court:"UM",val:1000,col:"var(--sapin)"},
 {k:"c",nom:"centaines",un:"centaine",court:"C",val:100,col:"var(--lac)"},{k:"d",nom:"dizaines",un:"dizaine",court:"D",val:10,col:"var(--sirop)"},{k:"u",nom:"unités",un:"unité",court:"U",val:1,col:"var(--erable)"}];
const TR=`stroke="var(--ink)" stroke-opacity=".55" stroke-width="1"`;
function blocSVG(i){const c=ORD[i].col;
 if(i===4)return `<svg class="bk bk-u" viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="1" width="12" height="12" rx="1.5" fill="${c}" ${TR}/></svg>`;
 if(i===3){let r="";for(let k=0;k<10;k++)r+=`<rect x="1" y="${1+k*10}" width="10" height="10" fill="${c}" ${TR}/>`;return `<svg class="bk bk-d" viewBox="0 0 12 102" aria-hidden="true">${r}</svg>`}
 if(i===2){let r=`<rect x="1" y="1" width="80" height="80" fill="${c}" ${TR}/>`;for(let k=1;k<10;k++)r+=`<path d="M${1+k*8} 1V81M1 ${1+k*8}H81" ${TR}/>`;return `<svg class="bk bk-c" viewBox="0 0 82 82" aria-hidden="true">${r}</svg>`}
 if(i===1){let r=`<path d="M2 18L18 2H68L52 18Z" fill="${c}" ${TR}/><path d="M52 18L68 2V52L52 68Z" fill="${c}" ${TR}/><path d="M52 18L68 2V52L52 68Z" fill="#000" fill-opacity=".22"/><rect x="2" y="18" width="50" height="50" fill="${c}" ${TR}/><path d="M2 18L18 2H68L52 18Z" fill="#fff" fill-opacity=".25"/>`;
  for(let k=1;k<10;k++)r+=`<path d="M${2+k*5} 18V68M2 ${18+k*5}H52" ${TR} stroke-opacity=".35"/>`;return `<svg class="bk bk-um" viewBox="0 0 70 70" aria-hidden="true">${r}</svg>`}
 let r="";for(let k=0;k<10;k++){const y=12+k*10;r+=`<rect x="2" y="${y}" width="26" height="10" fill="${c}" ${TR}/>`}
 r=`<path d="M2 12L12 2H38L28 12Z" fill="${c}" ${TR}/><path d="M2 12L12 2H38L28 12Z" fill="#fff" fill-opacity=".25"/><path d="M28 12L38 2V102L28 112Z" fill="${c}" ${TR}/><path d="M28 12L38 2V102L28 112Z" fill="#000" fill-opacity=".22"/>`+r;
 return `<svg class="bk bk-dm" viewBox="0 0 40 114" aria-hidden="true">${r}</svg>`}
const versCompte=n=>{const c=[0,0,0,0,0];let r=n;ORD.forEach((o,i)=>{c[i]=Math.floor(r/o.val);r-=c[i]*o.val});return c};
const valeur=c=>c.reduce((s,n,i)=>s+n*ORD[i].val,0);
function blocsFixes(c,{titre=""}={}){return `<div class="blocsfix" role="img" aria-label="${esc(c.map((n,i)=>n?`${n} ${n>1?ORD[i].nom:ORD[i].un}`:"").filter(Boolean).join(", ")||"aucun bloc")}">${titre?`<p class="zonelab">${esc(titre)}</p>`:""}<div class="bfl">${c.map((n,i)=>n?`<div class="bfg">${Array.from({length:n},()=>blocSVG(i)).join("")}</div>`:"").join("")}</div></div>`}
function tableauNum(nums){const L=["DM","UM","C","D","U"];return `<table class="tnum"><thead><tr>${L.map((l,i)=>`<th style="--c:${ORD[i].col}">${l}</th>`).join("")}</tr></thead><tbody>${nums.map(n=>{const s=String(n).padStart(5," ");return `<tr>${s.split("").map(ch=>`<td>${ch.trim()}</td>`).join("")}</tr>`}).join("")}</tbody></table>`}
function dispo(a,b){const r=9,g=22,W=b*g+20,H=a*g+20;let s="";for(let i=0;i<a;i++)for(let j=0;j<b;j++)s+=`<circle cx="${20+j*g}" cy="${20+i*g}" r="${r}" fill="var(--erable)"/>`;
 return `<svg viewBox="0 0 ${W+10} ${H+10}" role="img" aria-label="${a} rangées de ${b} points" style="max-width:${Math.min(340,(W+10)*1.4)}px">${s}</svg><p class="cap">${a} rangées de ${b}</p>`}
function partage(total,g){const per=total/g;const cols=Math.min(g,5),rows=Math.ceil(g/cols),R=Math.ceil(Math.sqrt(per)),cw=R*12+26;let s="";
 for(let k=0;k<g;k++){const cx=k%cols*(cw+10),cy=Math.floor(k/cols)*(cw+10);s+=`<rect x="${cx+2}" y="${cy+2}" width="${cw}" height="${cw}" rx="${cw/2}" fill="var(--panel)" stroke="var(--soft)" stroke-width="2"/>`;
  for(let d=0;d<per;d++)s+=`<circle cx="${cx+15+(d%R)*12}" cy="${cy+15+Math.floor(d/R)*12}" r="4.5" fill="var(--lac)"/>`}
 return `<svg viewBox="0 0 ${cols*(cw+10)+4} ${rows*(cw+10)+4}" role="img" aria-label="${total} objets partagés également dans ${g} assiettes" style="max-width:420px">${s}</svg><p class="cap">${total} partagés également en ${g} groupes</p>`}
function droite(min,max,pts,arcs=[]){const W=620,x=v=>30+(v-min)/(max-min)*(W-60);let s=`<line x1="20" y1="70" x2="${W-20}" y2="70" stroke="var(--ink)" stroke-width="2"/>`;
 pts.forEach(p=>{s+=`<line x1="${x(p.v)}" y1="62" x2="${x(p.v)}" y2="78" stroke="var(--ink)" stroke-width="2"/><text x="${x(p.v)}" y="${p.haut?46:98}" text-anchor="middle" font-size="15" font-weight="800" font-family="Nunito,sans-serif" fill="${p.c||"var(--ink)"}">${esc(p.l??N(p.v))}</text>`;if(p.dot)s+=`<circle cx="${x(p.v)}" cy="70" r="7" fill="${p.c||"var(--erable)"}"/>`});
 arcs.forEach(([a,b,l])=>{const xa=x(a),xb=x(b),m=(xa+xb)/2;s+=`<path d="M${xa} 62Q${m} 18 ${xb} 62" fill="none" stroke="var(--sapin)" stroke-width="2.5"/><path d="M${xb-7} 54L${xb} 62L${xb-9} 63" fill="none" stroke="var(--sapin)" stroke-width="2.5"/><text x="${m}" y="30" text-anchor="middle" font-size="14" font-weight="800" font-family="Nunito,sans-serif" fill="var(--sapin)">${esc(l)}</text>`});
 return `<svg viewBox="0 0 ${W} 110" role="img" aria-label="Droite numérique">${s}</svg>`}
function aire(lignes,cols){/* lignes, cols : [[étiquette, taille]] */const W=420,H=200,tc=cols.reduce((s,c)=>s+c[1],0),tl=lignes.reduce((s,l)=>s+l[1],0);let s="",y=30;
 const pal=["var(--lac)","var(--sirop)","var(--sapin)","var(--erable)"];let k=0;
 lignes.forEach(([ll,lh])=>{const h=Math.max(36,lh/tl*H);let x=70;cols.forEach(([cl,cw])=>{const w=Math.max(60,cw/tc*W);s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${pal[k++%4]}" fill-opacity=".28" stroke="var(--ink)" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" font-size="14" font-weight="800" font-family="Nunito,sans-serif" fill="var(--ink)">${esc(ll)} × ${esc(cl)}</text>`;x+=w});
  s+=`<text x="62" y="${y+h/2+5}" text-anchor="end" font-size="15" font-weight="800" font-family="Nunito,sans-serif" fill="var(--ink)">${esc(ll)}</text>`;y+=h});
 let x=70;cols.forEach(([cl,cw])=>{const w=Math.max(60,cw/tc*W);s+=`<text x="${x+w/2}" y="22" text-anchor="middle" font-size="15" font-weight="800" font-family="Nunito,sans-serif" fill="var(--ink)">${esc(cl)}</text>`;x+=w});
 return `<svg viewBox="0 0 ${x+10} ${y+10}" role="img" aria-label="Modèle d'aire pour décomposer la multiplication">${s}</svg><p class="cap">Calcule chaque rectangle, puis additionne.</p>`}

/* ---------- Atelier des groupements (blocs à déplacer) ---------- */
function qBlocs(){const k=pick(["construis","construis","echange","ajoute","enleve","lis","lis"]);
 const grand=Math.random()<.3,n=grand?R(10000,39999):R(1000,9999);
 if(k==="construis")return {type:"blocs",tag:"Construis le nombre",html:`Représente le nombre <b>${N(n)}</b> avec les blocs.`,hint:"Touche un bloc (ou glisse-le) pour l'ajouter. Touche un bloc placé pour l'enlever.",
  depart:[0,0,0,0,0],cible:n,ok:`${N(n)} = ${versCompte(n).map((c,i)=>c?`${c} ${c>1?ORD[i].nom:ORD[i].un}`:"").filter(Boolean).join(", ")}.`,truc:"Commence par la plus grande position : combien de blocs de mille ? de cent ? de dix ? d'unités ?",lourd:1};
 if(k==="echange"){const c=versCompte(R(100,999));c[4]+=10;if(Math.random()<.5&&c[2]<9){c[3]+=10;}const v=valeur(c);
  return {type:"blocs",tag:"Échange les blocs",html:`Fais des échanges pour qu'aucune colonne n'ait plus de 9 blocs.`,hint:"10 blocs ou plus dans une colonne ? Touche « Échanger ».",
   depart:c,canon:1,cible:v,ok:`10 unités = 1 dizaine et 10 dizaines = 1 centaine. Le nombre est ${N(v)}.`,truc:"Dix blocs d'une colonne valent toujours un bloc de la colonne à sa gauche.",lourd:1}}
 if(k==="ajoute"){const base=R(1000,8000),i=pick([1,2,3]),j=pick([2,3,4].filter(x=>x!==i)),a=R(1,4),b=R(1,5),v=base+a*ORD[i].val+b*ORD[j].val;
  return {type:"blocs",tag:"Ajoute des blocs",html:`Voici ${N(base)}. Ajoute <b>${a} ${a>1?ORD[i].nom:ORD[i].un}</b> et <b>${b} ${b>1?ORD[j].nom:ORD[j].un}</b>.`,hint:"Ajoute les blocs demandés, puis vérifie. Fais un échange si une colonne dépasse 9.",
   depart:versCompte(base),cible:v,ok:`${N(base)} + ${N(a*ORD[i].val)} + ${N(b*ORD[j].val)} = ${N(v)}`,truc:"Ajouter 1 centaine, c'est ajouter 100.",lourd:1}}
 if(k==="enleve"){const c=[0,R(1,6),R(1,5),0,R(0,9)],base=valeur(c),x=R(1,4)*10,v=base-x;
  return {type:"blocs",tag:"Enlève des blocs",html:`Voici ${N(base)}. Enlève <b>${x/10} dizaines</b>.`,hint:"Pas assez de dizaines ? Touche « Défaire » sur une centaine : 1 centaine = 10 dizaines.",
   depart:c,cible:v,ok:`${N(base)} − ${x} = ${N(v)}`,truc:"Une centaine se défait en 10 dizaines : c'est l'emprunt de la soustraction.",lourd:1}}
 const c=versCompte(n),s=String(n),v=[...s];const m1=s.replace(/0/g,"")||s;const swap=v.slice();const p=R(0,v.length-2);[swap[p],swap[p+1]]=[swap[p+1],swap[p]];
 const cands=[N(Number(swap.join(""))),N(n+pick([1000,100,10])),N(n-pick([100,10])),N(Number(m1))];
 return {type:"choix",tag:"Lis les blocs",vis:blocsFixes(c),html:"Quel nombre représentent ces blocs ?",hint:"Compte les blocs de chaque sorte, de la plus grande à la plus petite.",
  opts:quatre(N(n),cands,()=>N(n+R(-9,9)*10)),rep:N(n),ok:`${c.map((x,i)=>x?`${x} ${x>1?ORD[i].nom:ORD[i].un}`:"").filter(Boolean).join(", ")} = ${N(n)}`,
  truc:"Si une sorte de bloc est absente, écris un 0 à sa position.",aide:tableauNum([n])}}

const CORPS3={
 blocs(q,z){const c=q.depart.slice();let fini=false;const MAXC=19;
  const rend=()=>{const v=valeur(c);
   z.innerHTML=`<div class="bzc">Taille des blocs <button type="button" data-bz="-1" aria-label="Blocs plus petits">−</button><button type="button" data-bz="1" aria-label="Blocs plus gros">+</button></div><div class="palette" aria-label="Boîte de blocs">${ORD.map((o,i)=>`<button type="button" class="pal" data-i="${i}" aria-label="Ajouter une ${o.un}" style="--c:${o.col}">${blocSVG(i)}<span>${N(o.val)}</span></button>`).join("")}</div>
   <div class="tapis">${ORD.map((o,i)=>`<div class="colb${c[i]>9?" trop":""}" data-i="${i}" style="--c:${o.col}"><h5 title="${esc(o.nom)}">${o.court}</h5><div class="pile">${Array.from({length:c[i]},()=>`<button type="button" class="pb" data-i="${i}" aria-label="Enlever une ${o.un}">${blocSVG(i)}</button>`).join("")}</div><b class="cnt">${c[i]}</b>
    <div class="outb">${i>0&&c[i]>=10&&c[i-1]<MAXC?`<button type="button" class="mini-b" data-ech="${i}">Échanger 10 → 1</button>`:""}${i<4&&c[i]>0&&c[i+1]<=MAXC-10?`<button type="button" class="mini-b" data-def="${i}">Défaire 1 → 10</button>`:""}</div></div>`).join("")}</div>
   <div class="basb"><p class="total">Ton nombre : <b>${N(v)}</b></p><p class="hint" id="bmsg" aria-live="polite"></p><button type="button" class="go" id="bok">Vérifier</button></div>`;
   const msg=t=>{$("bmsg").textContent=t};
   z.querySelectorAll("[data-bz]").forEach(b=>b.onclick=()=>{S.bz=Math.min(1.6,Math.max(.3,Math.round(((S.bz||.7)+.1*b.dataset.bz)*10)/10));document.documentElement.style.setProperty("--bz",S.bz);save()});
   z.querySelectorAll(".pal").forEach(b=>{const i=+b.dataset.i;let sx=0,sy=0,gh=null,drag=false;
    b.onpointerdown=e=>{if(fini)return;sx=e.clientX;sy=e.clientY;drag=false;try{b.setPointerCapture(e.pointerId)}catch(_){}};
    b.onpointermove=e=>{if(fini||!b.hasPointerCapture?.(e.pointerId))return;if(!drag&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){drag=true;gh=document.createElement("div");gh.className="fantome";gh.innerHTML=blocSVG(i);document.body.appendChild(gh)}
     if(gh){gh.style.left=e.clientX+"px";gh.style.top=e.clientY+"px";z.querySelectorAll(".colb").forEach(x=>x.classList.remove("over"));const t=document.elementFromPoint(e.clientX,e.clientY)?.closest(".colb");if(t)t.classList.add("over")}};
    b.onpointerup=e=>{if(fini)return;if(gh){gh.remove();gh=null;const t=document.elementFromPoint(e.clientX,e.clientY)?.closest(".colb");z.querySelectorAll(".colb").forEach(x=>x.classList.remove("over"));
      if(!t)return;if(+t.dataset.i!==i){bip([[300,.12]]);msg(`Ce bloc va dans la colonne des ${ORD[i].nom}.`);return}}
     if(!drag||gh===null){if(c[i]>=MAXC){msg("Cette colonne est pleine : fais un échange !");return}c[i]++;bip([[620,.05]]);rend()}};
    b.onpointercancel=()=>{if(gh){gh.remove();gh=null}};
    b.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();if(c[i]<MAXC){c[i]++;rend();z.querySelector(`.pal[data-i="${i}"]`).focus()}}}});
   z.querySelectorAll(".pb").forEach(b=>b.onclick=()=>{if(fini)return;c[+b.dataset.i]--;bip([[420,.05]]);rend()});
   z.querySelectorAll("[data-ech]").forEach(b=>b.onclick=()=>{if(fini)return;const i=+b.dataset.ech;c[i]-=10;c[i-1]++;bip([[523,.08],[784,.12]]);rend();$("bmsg").textContent=`10 ${ORD[i].nom} = 1 ${ORD[i-1].un}`});
   z.querySelectorAll("[data-def]").forEach(b=>b.onclick=()=>{if(fini)return;const i=+b.dataset.def;c[i]--;c[i+1]+=10;bip([[784,.08],[523,.12]]);rend();$("bmsg").textContent=`1 ${ORD[i].un} = 10 ${ORD[i+1].nom}`});
   $("bok").onclick=()=>{if(fini)return;const v=valeur(c),canon=c.every(x=>x<=9);
    if(q.canon){if(!canon){msg("Il reste une colonne avec 10 blocs ou plus : fais un échange.");return}fini=true;$("bok").remove();S.blocsOK=(S.blocsOK||0)+1;return termine(true,`Bravo ! Le nombre représenté est ${N(v)}.`)}
    fini=true;$("bok").remove();const j=v===q.cible;if(j)S.blocsOK=(S.blocsOK||0)+1;
    termine(j,j?(canon?"":"C'est le bon nombre ! Tu pourrais aussi faire des échanges pour utiliser moins de blocs."):`Tes blocs représentent ${N(v)}.`)}};
  rend()}};

/* =====================================================================
   SCIENCES — schémas, illustrations, données (PFEQ, 2e cycle)
   ===================================================================== */
const mkD=(x,y,id,l,nom)=>`<g class="mk" data-k="${id}" role="button" tabindex="0" aria-label="Lettre ${l}"><circle cx="${x}" cy="${y}" r="17" fill="transparent"/><circle class="fond" cx="${x}" cy="${y}" r="11" fill="var(--erable)" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+4.5}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="13" fill="#fff">${l}</text><text class="nom" x="${x}" y="${y+25}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="12" fill="#2a1c10" stroke="#fffaf0" stroke-width="3.5" paint-order="stroke">${esc(nom)}</text></g>`;
const SCHEMAS={
 plante:{nom:"Les parties d'une plante",pts:{fleur:[150,40,"la fleur"],feuille:[172,92,"la feuille"],tige:[120,118,"la tige"],racine:[120,172,"les racines"]},
  dessin:()=>`<rect width="240" height="200" rx="14" fill="#e3f0f4"/><rect y="140" width="240" height="60" fill="#8b6a45"/>
  <path d="M120 140C112 155 98 165 84 186M120 140C121 160 118 175 122 194M120 140C130 156 144 166 158 184M108 160l-12 6M134 162l12 4" stroke="#e9d6b0" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M120 140V52" stroke="#4f8a3a" stroke-width="6" stroke-linecap="round"/>
  <path d="M120 112Q92 92 70 104Q92 122 120 112Z M120 92Q150 70 182 82Q154 104 120 92Z" fill="#5c9f45" stroke="#2f6b2a" stroke-width="2"/>
  ${[0,72,144,216,288].map(a=>`<ellipse cx="120" cy="34" rx="8" ry="15" transform="rotate(${a} 120 47)" fill="#f2b84b" stroke="#c98a1e" stroke-width="1.5"/>`).join("")}<circle cx="120" cy="47" r="8" fill="#c8371e"/>`,vb:"0 0 240 200"},
 eau:{nom:"Le cycle de l'eau",pts:{evaporation:[78,92,"l'évaporation"],condensation:[184,34,"la condensation"],precipitation:[196,82,"les précipitations"],ruissellement:[160,148,"le ruissellement"]},
  dessin:()=>`<rect width="260" height="190" rx="14" fill="#e3f0f4"/><circle cx="34" cy="32" r="18" fill="#f2b84b"/>
  <path d="M150 190L210 92L260 150V190Z" fill="#8fae6f" stroke="#5c7a42" stroke-width="2"/><path d="M200 108L210 92L222 107Z" fill="#fff"/>
  <path d="M0 150Q60 140 150 160L150 190H0Z" fill="#5c9fc0"/>
  <g fill="#fff" stroke="#9fb7c4" stroke-width="2"><circle cx="170" cy="40" r="16"/><circle cx="192" cy="30" r="20"/><circle cx="214" cy="42" r="15"/><rect x="168" y="40" width="48" height="16" rx="8" stroke="none"/></g>
  <path d="M60 140q-6-10 0-20t0-20M80 138q-6-10 0-20t0-20M100 142q-6-10 0-20t0-20" stroke="#5c7f93" stroke-width="2.5" fill="none" stroke-dasharray="4 4"/>
  <path d="M178 64l-6 18M196 64l-6 18M214 64l-6 18M187 84l-6 16M205 84l-6 16" stroke="#3f7fa6" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M214 120Q180 140 150 158" stroke="#3f7fa6" stroke-width="3" fill="none"/><path d="M152 151l-4 8 9 0" fill="none" stroke="#3f7fa6" stroke-width="3"/>`,vb:"0 0 260 190"},
 circuit:{nom:"Un circuit électrique simple",pts:{pile:[48,96,"la pile"],ampoule:[150,30,"l'ampoule"],interrupteur:[150,150,"l'interrupteur"],fil:[236,96,"le fil"]},
  dessin:(on=true,objet="")=>`<rect width="260" height="180" rx="14" fill="#e3f0f4"/>
  <path d="M48 70V30H128M172 30H236V150H${objet?197:172}M${objet?103:128} 150H48V122" fill="none" stroke="#3a2a1a" stroke-width="4" stroke-linejoin="round"/>
  <rect x="30" y="70" width="36" height="52" rx="5" fill="#2f6b4a" stroke="#1d3d2c" stroke-width="2"/><rect x="42" y="64" width="12" height="6" fill="#9aa4ab"/><text x="48" y="101" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">+</text>
  ${on?`<g stroke="#f2b84b" stroke-width="3" stroke-linecap="round"><path d="M150 4V-2M128 10l-5-5M172 10l5-5M120 30h-8M180 30h8"/></g><circle cx="150" cy="26" r="18" fill="#ffe27a"/>`:`<circle cx="150" cy="26" r="18" fill="#f4f1e6" stroke="#b9b3a0" stroke-width="2"/>`}
  <path d="M143 34q7-12 14 0" fill="none" stroke="#7a6a3a" stroke-width="2"/><rect x="140" y="42" width="20" height="10" fill="#9aa4ab" stroke="#4a545b"/>
  ${objet?`<rect x="103" y="136" width="94" height="28" rx="8" fill="#fffaf0" stroke="#7a4a22" stroke-width="2"/><text x="150" y="155" text-anchor="middle" font-size="${objet.length>14?9:11}" font-weight="800" fill="#2a1c10" font-family="Nunito,sans-serif">${esc(objet)}</text>`:`<path d="M128 150L168 136" stroke="#3a2a1a" stroke-width="4" stroke-linecap="round"/><circle cx="128" cy="150" r="4" fill="#3a2a1a"/><circle cx="172" cy="150" r="4" fill="#3a2a1a"/>`}`,vb:"0 0 260 180"},
 espace:{nom:"Le Soleil, la Terre et la Lune",pts:{soleil:[46,78,"le Soleil"],terre:[168,78,"la Terre"],lune:[230,40,"la Lune"]},
  dessin:()=>`<rect width="260" height="150" rx="14" fill="#16213a"/>${[[20,20],[90,130],[120,18],[210,120],[240,90],[100,60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.5" fill="#fff"/>`).join("")}
  <circle cx="46" cy="78" r="34" fill="#f2b84b"/><circle cx="46" cy="78" r="42" fill="#f2b84b" fill-opacity=".25"/>
  <circle cx="168" cy="78" r="24" fill="#3f7fa6"/><path d="M158 64q8 6 2 14t8 14" fill="none" stroke="#5c9f45" stroke-width="6" stroke-linecap="round"/><path d="M168 54A24 24 0 0 1 168 102Z" fill="#000" fill-opacity=".45"/>
  <circle cx="230" cy="40" r="9" fill="#d9d9d9"/><path d="M230 31A9 9 0 0 1 230 49Z" fill="#000" fill-opacity=".45"/>`,vb:"0 0 260 150"}};
function schemaSVG(id,{mk=null,labels=false,on=true,objet=""}={}){const S0=SCHEMAS[id];let s=S0.dessin(on,objet);
 if(mk)s+=mk.map(({id:k,l})=>{const [x,y,n]=S0.pts[k];return mkD(x,y,k,l,n)}).join("");
 if(labels)s+=Object.values(S0.pts).map(([x,y,n])=>TXT(x,y+5,esc(n),"middle",12)).join("");
 return `<svg class="carte schema" viewBox="${S0.vb}" role="img" aria-label="${esc(S0.nom)}">${s}</svg>`}
Object.assign(ILL,{plante:()=>schemaSVG("plante",{labels:1}),eau:()=>schemaSVG("eau",{labels:1}),circuit:()=>schemaSVG("circuit",{labels:1}),espace:()=>schemaSVG("espace",{labels:1})});
ILL_REGLES.push([/racine|tige|pétale|photosynth|plante|graine/i,"plante"],[/évapor|condens|précipit|nuage|cycle de l'eau|pluie/i,"eau"],[/circuit|ampoule|pile|conduct|isolant|électri/i,"circuit"],[/Lune|jour et la nuit|tourne sur elle|saisons|planète|Soleil/i,"espace"]);

const SC_VIV=[
 ["De quoi une plante a-t-elle besoin pour vivre ?","De lumière, d'eau, d'air et de minéraux du sol",["Seulement d'eau sucrée","De lait et de pain","De musique et d'obscurité"],"Les plantes ont besoin de lumière, d'eau, d'air et des minéraux contenus dans le sol."],
 ["Par quelle partie la plante puise-t-elle l'eau du sol ?","Les racines",["Les feuilles","Les pétales","La tige"],"Les racines absorbent l'eau et les minéraux du sol, puis la tige les transporte."],
 ["Quelle partie de la plante fabrique sa nourriture grâce à la lumière du Soleil ?","La feuille",["La racine","La graine","La fleur fanée"],"Les feuilles captent la lumière pour fabriquer la nourriture de la plante : c'est la photosynthèse."],
 ["Où se forment les graines d'une plante ?","Dans la fleur, qui devient un fruit",["Dans les racines","Dans la terre, toutes seules","Dans les feuilles mortes"],"Après la pollinisation, la fleur se transforme en fruit qui contient les graines."],
 ["Le castor mange de l'écorce, des feuilles et des branches. C'est un animal…","herbivore",["carnivore","insectivore","omnivore"],"Un herbivore se nourrit seulement de végétaux."],
 ["Le loup se nourrit d'autres animaux. C'est un animal…","carnivore",["herbivore","omnivore","granivore"],"Un carnivore mange de la viande, donc d'autres animaux."],
 ["L'ours noir mange des petits fruits, des insectes et du poisson. C'est un animal…","omnivore",["herbivore","carnivore","insectivore"],"Un omnivore mange à la fois des végétaux et des animaux."],
 ["Lequel de ces animaux est un mammifère ?","La baleine",["Le saumon","La grenouille","Le huard"],"La baleine respire de l'air et allaite ses petits : c'est un mammifère, pas un poisson."],
 ["Lequel de ces animaux est un amphibien ?","La grenouille",["La tortue","La truite","Le castor"],"Les amphibiens, comme la grenouille, vivent d'abord dans l'eau (têtard), puis sur terre."],
 ["Comment s'appelle la transformation de la chenille en papillon ?","La métamorphose",["La migration","L'hibernation","La germination"],"La métamorphose est un grand changement de forme pendant la vie de l'animal."],
 ["Combien de pattes un insecte possède-t-il ?","Six",["Quatre","Huit","Dix"],"Tous les insectes ont six pattes. L'araignée, avec ses huit pattes, n'est pas un insecte."],
 ["Pourquoi le lièvre d'Amérique devient-il blanc en hiver ?","Pour se camoufler dans la neige",["Parce qu'il a froid","Parce qu'il vieillit","Pour attirer les renards"],"Son pelage blanc le rend difficile à voir pour ses prédateurs : c'est le camouflage."],
 ["Pourquoi les outardes (bernaches) partent-elles vers le sud à l'automne ?","Pour trouver de la nourriture et un climat plus doux",["Pour aller à l'école","Parce qu'elles n'aiment pas les arbres","Pour pondre dans la neige"],"C'est la migration : en hiver, la nourriture devient rare ici."],
 ["Que fait la marmotte pendant l'hiver ?","Elle hiberne dans son terrier",["Elle migre vers la mer","Elle construit un barrage","Elle change de couleur"],"La marmotte hiberne : elle dort profondément et vit de ses réserves de graisse."],
 ["Comment respirent les poissons ?","Grâce à leurs branchies",["Grâce à leurs nageoires","Par leur bouche seulement, à la surface","Ils ne respirent pas"],"Les branchies captent l'oxygène dissous dans l'eau."],
 ["Un animal qui possède une colonne vertébrale est un…","vertébré",["invertébré","insecte","mollusque"],"Les poissons, amphibiens, reptiles, oiseaux et mammifères sont des vertébrés."],
 ["Dans une chaîne alimentaire, quel être vivant trouve-t-on presque toujours au début ?","Une plante",["Un loup","Un aigle","Un champignon vénéneux"],"Les plantes fabriquent leur propre nourriture : ce sont les producteurs."],
 ["Comment appelle-t-on le petit de la grenouille ?","Le têtard",["La chenille","L'alevin","Le poussin"],"Le têtard vit dans l'eau et respire avec des branchies avant de devenir grenouille."],
 ["Avec quel organe sentons-nous les odeurs ?","Le nez",["Les oreilles","La langue","La peau"],"Le nez est l'organe de l'odorat, l'un de nos cinq sens."],
 ["Que deviennent les restes de fruits et de légumes dans un bac à compost ?","Une terre riche qui nourrit les plantes",["Du plastique","Du sable","De l'eau potable"],"Le compost transforme les déchets organiques en terreau fertile."]];
const SC_VIV_VF=[["La baleine est un poisson.",false,"Faux : la baleine est un mammifère, elle respire de l'air."],["Les plantes ont besoin de lumière pour vivre.",true,"Vrai : sans lumière, la plante ne peut pas fabriquer sa nourriture."],
 ["L'araignée est un insecte.",false,"Faux : elle a huit pattes ; c'est un arachnide."],["La chauve-souris est un oiseau.",false,"Faux : c'est un mammifère qui vole."],
 ["Tous les êtres vivants naissent, grandissent, se reproduisent et meurent.",true,"Vrai : c'est le cycle de vie."],["Le champignon est un être vivant.",true,"Vrai : il naît, grandit et se reproduit."]];
const SC_MAT=[
 ["Quels sont les trois états de la matière ?","Solide, liquide et gazeux",["Chaud, tiède et froid","Lourd, léger et moyen","Dur, mou et collant"],"La matière peut être solide (glace), liquide (eau) ou gazeuse (vapeur)."],
 ["Que se passe-t-il quand on chauffe un glaçon ?","Il fond et devient liquide",["Il devient plus dur","Il disparaît pour toujours","Il devient du sel"],"La chaleur fait passer l'eau de l'état solide à l'état liquide : c'est la fusion."],
 ["Comment s'appelle le passage de l'eau liquide à l'état de vapeur ?","L'évaporation",["La congélation","La fusion","La condensation"],"Quand l'eau chauffe, elle s'évapore et devient de la vapeur d'eau, un gaz."],
 ["À quelle température l'eau pure gèle-t-elle ?","0 °C",["10 °C","100 °C","−50 °C"],"L'eau gèle à 0 degré Celsius."],
 ["À quelle température l'eau bout-elle ?","100 °C",["0 °C","37 °C","1000 °C"],"Au niveau de la mer, l'eau bout à 100 degrés Celsius."],
 ["Lequel de ces objets est attiré par un aimant ?","Un trombone en acier",["Une gomme à effacer","Un crayon de bois","Une canette d'aluminium"],"Les aimants attirent le fer et l'acier, mais pas l'aluminium, le bois ou le caoutchouc."],
 ["Lequel de ces objets conduit bien l'électricité ?","Un fil de cuivre",["Une règle en plastique","Un bouchon de liège","Un élastique"],"Les métaux, comme le cuivre, sont de bons conducteurs d'électricité."],
 ["Pour qu'une ampoule s'allume, le circuit doit être…","fermé, avec une source d'énergie",["ouvert, sans pile","fait de plastique","plongé dans l'eau"],"Le courant circule seulement si le circuit forme une boucle fermée avec une pile."],
 ["Que se passe-t-il quand on brasse du sucre dans de l'eau chaude ?","Il se dissout",["Il flotte à la surface","Il devient du sable","Il explose"],"Le sucre est soluble : il se mélange à l'eau au point de ne plus se voir."],
 ["Que se passe-t-il quand on verse de l'huile dans de l'eau ?","L'huile flotte et ne se mélange pas",["L'huile disparaît","L'eau devient de l'huile","Les deux gèlent"],"L'huile et l'eau ne sont pas miscibles ; l'huile, moins dense, reste au-dessus."],
 ["Une balançoire à bascule est une machine simple. Laquelle ?","Un levier",["Une poulie","Une vis","Un engrenage"],"La bascule pivote autour d'un point d'appui : c'est un levier."],
 ["Une rampe qui aide à monter un fauteuil roulant est…","un plan incliné",["un levier","une poulie","un ressort"],"Le plan incliné permet de monter une charge avec moins d'effort."],
 ["Pour hisser un drapeau en haut d'un mât, on utilise…","une poulie",["un plan incliné","une loupe","un aimant"],"La poulie change la direction de la force : on tire vers le bas pour monter le drapeau."],
 ["Laquelle de ces sources d'énergie est renouvelable ?","Le vent",["Le pétrole","Le charbon","Le gaz naturel"],"Le vent ne s'épuise pas ; le pétrole, le charbon et le gaz finiront par manquer."],
 ["Au Québec, comment produit-on la plus grande partie de l'électricité ?","Avec des barrages hydroélectriques",["Avec du charbon","Avec des piles","Avec des moulins à vent seulement"],"La force de l'eau des rivières fait tourner des turbines dans les centrales hydroélectriques."],
 ["Quelle force fait tomber les objets vers le sol ?","La gravité",["Le magnétisme","Le frottement","L'électricité"],"La Terre attire les objets vers son centre : c'est la gravité."],
 ["Pourquoi glisse-t-on plus facilement sur la glace que sur l'asphalte ?","Il y a moins de frottement sur la glace",["La glace est plus chaude","L'asphalte est un aimant","La glace est plus lourde"],"Une surface lisse produit moins de frottement."],
 ["Une vitre laisse passer la lumière : on dit qu'elle est…","transparente",["opaque","magnétique","soluble"],"Un objet transparent laisse passer la lumière ; un objet opaque la bloque."],
 ["Lequel de ces changements est une transformation chimique ?","Faire cuire un gâteau",["Couper une feuille de papier","Faire fondre un glaçon","Plier un carton"],"La cuisson crée de nouvelles substances : on ne peut pas revenir en arrière."],
 ["Quel instrument mesure la masse d'un objet ?","La balance",["Le thermomètre","La règle","Le chronomètre"],"On mesure la masse avec une balance, en grammes ou en kilogrammes."]];
const SC_MAT_VF=[["La vapeur d'eau est de l'eau à l'état gazeux.",true,"Vrai : c'est le même corps, l'eau, sous forme de gaz."],["Un aimant attire tous les métaux.",false,"Faux : il attire le fer et l'acier, mais pas l'aluminium ni le cuivre."],
 ["Le bois est un bon conducteur d'électricité.",false,"Faux : le bois sec est un isolant."],["Quand l'eau gèle, elle devient solide.",true,"Vrai : la glace est de l'eau solide."],["Le pétrole est une énergie renouvelable.",false,"Faux : il a mis des millions d'années à se former et s'épuise."]];
const SC_TER=[
 ["Pourquoi y a-t-il le jour et la nuit ?","Parce que la Terre tourne sur elle-même",["Parce que le Soleil s'éteint la nuit","Parce que la Lune cache le Soleil","Parce que la Terre tourne autour de la Lune"],"En tournant sur elle-même, la Terre présente tour à tour chaque côté au Soleil."],
 ["Combien de temps la Terre met-elle à faire un tour sur elle-même ?","Environ 24 heures",["Environ 1 heure","Environ 1 semaine","Environ 1 an"],"Un tour complet sur elle-même dure environ 24 heures : c'est une journée."],
 ["Combien de temps la Terre met-elle à faire le tour du Soleil ?","Environ un an",["Environ un jour","Environ un mois","Environ dix ans"],"La Terre fait le tour du Soleil en environ 365 jours."],
 ["Pourquoi y a-t-il des saisons ?","Parce que l'axe de la Terre est incliné",["Parce que la Terre s'approche du Soleil en été","Parce que la Lune change de couleur","Parce que les nuages bougent"],"Grâce à l'inclinaison de la Terre, les rayons du Soleil nous arrivent plus ou moins directement selon la période de l'année."],
 ["Le Soleil est…","une étoile",["une planète","un satellite","une comète"],"Le Soleil est une étoile : une énorme boule de gaz très chaude qui produit sa propre lumière."],
 ["La Lune est…","le satellite naturel de la Terre",["une étoile","une planète","un morceau du Soleil"],"La Lune tourne autour de la Terre."],
 ["Quelle est la planète la plus proche du Soleil ?","Mercure",["Mars","Neptune","Jupiter"],"Dans l'ordre : Mercure, Vénus, la Terre, Mars, Jupiter, Saturne, Uranus et Neptune."],
 ["Quelle est la plus grande planète du système solaire ?","Jupiter",["La Terre","Mars","Mercure"],"Jupiter est si grosse qu'elle pourrait contenir plus de 1 000 Terres."],
 ["Combien y a-t-il de planètes dans le système solaire ?","8",["5","9","12"],"Il y a huit planètes qui tournent autour du Soleil."],
 ["Dans le cycle de l'eau, comment s'appelle la formation des nuages ?","La condensation",["L'évaporation","La fusion","L'érosion"],"En montant, la vapeur d'eau refroidit et forme de minuscules gouttelettes : les nuages."],
 ["La pluie, la neige et la grêle sont des…","précipitations",["évaporations","volcans","fossiles"],"L'eau qui tombe du ciel, sous toutes ses formes, s'appelle des précipitations."],
 ["L'eau des océans est…","salée",["douce","sucrée","gazeuse"],"La plus grande partie de l'eau sur Terre est salée ; l'eau douce est beaucoup plus rare."],
 ["Quel instrument indique la direction du vent ?","La girouette",["Le thermomètre","La balance","La loupe"],"La girouette pointe dans la direction d'où vient le vent."],
 ["Quel instrument mesure la température de l'air ?","Le thermomètre",["Le baromètre","La girouette","Le pluviomètre"],"Le thermomètre mesure la température en degrés Celsius."],
 ["Qu'est-ce qu'un fossile ?","La trace d'un être vivant très ancien conservée dans la roche",["Une roche qui brille","Un insecte vivant","Un morceau de météorite"],"Les fossiles nous renseignent sur les plantes et les animaux d'autrefois."],
 ["À midi, quand le Soleil est haut dans le ciel, ton ombre est…","courte",["très longue","invisible pour toujours","de toutes les couleurs"],"Plus le Soleil est haut, plus l'ombre est courte."],
 ["Qu'est-ce que l'érosion ?","L'usure des roches et du sol par l'eau, le vent ou la glace",["La fonte des volcans","La croissance des montagnes","La formation des nuages"],"Peu à peu, l'eau et le vent arrachent et transportent des particules de sol."],
 ["Pourquoi voit-on la Lune briller la nuit ?","Elle renvoie la lumière du Soleil",["Elle produit sa propre lumière","Elle est en feu","Elle contient des lampes"],"La Lune n'a pas de lumière propre : elle réfléchit celle du Soleil."],
 ["Quelle est la principale source d'énergie de la Terre ?","Le Soleil",["La Lune","Le vent du nord","Les volcans"],"Le Soleil nous donne la lumière et la chaleur dont les êtres vivants ont besoin."],
 ["Une roche formée par la lave d'un volcan qui refroidit s'appelle…","une roche volcanique",["un fossile","un cristal de glace","une pierre précieuse en plastique"],"Quand la lave refroidit, elle durcit et forme de nouvelles roches."]];
const SC_TER_VF=[["La Terre tourne autour du Soleil.",true,"Vrai : elle en fait le tour en un an environ."],["La Lune produit sa propre lumière.",false,"Faux : elle renvoie la lumière du Soleil."],
 ["Il fait plus chaud en été parce que la Terre est plus proche du Soleil.",false,"Faux : c'est l'inclinaison de la Terre qui explique les saisons."],["Il y a beaucoup plus d'eau salée que d'eau douce sur Terre.",true,"Vrai : l'eau des océans est salée."],["Un volcan peut créer de nouvelles roches.",true,"Vrai : la lave refroidie devient de la roche."]];
const SC_TRI=[["Vivant ou non vivant ?",["Vivant","Non vivant"],[["Un érable",0],["Un champignon",0],["Une abeille",0],["Un ver de terre",0],["La mousse",0],["Une roche",1],["Un nuage",1],["Une bicyclette",1],["Un verre d'eau",1],["Un crayon",1]]],
 ["Solide, liquide ou gazeux ?",["Solide","Liquide","Gazeux"],[["Un glaçon",0],["Une roche",0],["Une cuillère",0],["Le lait",1],["Le jus de pomme",1],["L'huile",1],["La vapeur d'eau",2],["L'air",2],["L'hélium d'un ballon",2]]],
 ["Attiré par un aimant ?",["Attiré","Pas attiré"],[["Un trombone en acier",0],["Un clou en fer",0],["Une aiguille",0],["Une vis en acier",0],["Une gomme à effacer",1],["Une cuillère en bois",1],["Une canette d'aluminium",1],["Un bouchon de liège",1]]],
 ["Conducteur ou isolant électrique ?",["Conducteur","Isolant"],[["Un fil de cuivre",0],["Une clé en métal",0],["Du papier d'aluminium",0],["Une cuillère en acier",0],["Une règle en plastique",1],["Une gomme à effacer",1],["Un élastique",1],["Un bâton de bois",1]]],
 ["Énergie renouvelable ou non renouvelable ?",["Renouvelable","Non renouvelable"],[["Le Soleil",0],["Le vent",0],["L'eau des rivières",0],["Le pétrole",1],["Le charbon",1],["Le gaz naturel",1]]],
 ["Herbivore, carnivore ou omnivore ?",["Herbivore","Carnivore","Omnivore"],[["Le castor",0],["L'orignal",0],["Le lièvre",0],["Le loup",1],["Le lynx",1],["Le harfang des neiges",1],["L'ours noir",2],["Le raton laveur",2],["La mouffette",2]]]];
const SC_CYC=[["Le cycle de vie du papillon",["L'œuf","La chenille","La chrysalide","Le papillon"]],["Le cycle de vie de la grenouille",["Les œufs","Le têtard","Le têtard avec des pattes","La grenouille adulte"]],
 ["La vie d'une plante",["La graine","La germination","La jeune pousse","La plante en fleurs","Le fruit et ses graines"]],["Une chaîne alimentaire (de qui est mangé à qui mange)",["L'herbe","La sauterelle","La grenouille","Le héron"]],
 ["Une chaîne alimentaire de la forêt",["Les feuilles et les bourgeons","Le lièvre","Le lynx"]],["Le cycle de l'eau",["L'eau du lac s'évapore","La vapeur se condense en nuages","La pluie tombe","L'eau ruisselle jusqu'au lac"]],
 ["Quand on chauffe de l'eau",["La glace","L'eau liquide","La vapeur d'eau"]]];
const SC_SCH=[["plante","fleur","Touche la partie de la plante où se forment les graines."],["plante","racine","Touche la partie qui puise l'eau dans le sol."],["plante","feuille","Touche la partie qui capte la lumière du Soleil."],["plante","tige","Touche la partie qui transporte l'eau vers les feuilles."],
 ["eau","evaporation","Touche l'endroit où l'eau se transforme en vapeur."],["eau","condensation","Touche l'endroit où la vapeur forme des nuages."],["eau","precipitation","Touche les précipitations."],["eau","ruissellement","Touche l'eau qui ruisselle vers le lac."],
 ["circuit","pile","Touche la source d'énergie du circuit."],["circuit","ampoule","Touche l'ampoule."],["circuit","interrupteur","Touche la pièce qui ouvre et ferme le circuit."],
 ["espace","lune","Touche le satellite naturel de la Terre."],["espace","soleil","Touche l'étoile qui nous éclaire."],["espace","terre","Touche la planète où nous vivons."]];
const LABO=[["Un clou en fer",1],["Un trombone",1],["Une cuillère en métal",1],["Du papier d'aluminium",1],["Une clé",1],["Une gomme",0],["Une règle en plastique",0],["Un bouchon de liège",0],["Un élastique",0],["Un bâton de bois",0],["Un verre",0]];

function qSciViv(){return Math.random()<.75?qcm(tire("SC_VIV",SC_VIV),"L'univers vivant"):vf(tire("SC_VIV_VF",SC_VIV_VF),"Vrai ou faux")}
function qSciMat(){return Math.random()<.75?qcm(tire("SC_MAT",SC_MAT),"La matière et l'énergie"):vf(tire("SC_MAT_VF",SC_MAT_VF),"Vrai ou faux")}
function qSciTer(){return Math.random()<.75?qcm(tire("SC_TER",SC_TER),"La Terre et l'espace"):vf(tire("SC_TER_VF",SC_TER_VF),"Vrai ou faux")}
const qSciVF=()=>vf(pick([...SC_VIV_VF,...SC_MAT_VF,...SC_TER_VF]),"Vrai ou faux");
function qSciTri(){const [t,bins,items]=tire("SC_TRI",SC_TRI);const parBac=bins.map((b,k)=>melange(items.filter(x=>x[1]===k)).slice(0,bins.length>2?2:3)).flat();
 return {type:"tri",tag:"Trie en sciences",html:esc(t),hint:"Touche un élément, puis touche le bon bac (ou glisse-le).",items:melange(parBac.map(([x,b])=>({t:x,b}))),bins,
  ok:bins.map((b,k)=>`${b} : ${parBac.filter(x=>x[1]===k).map(x=>x[0]).join(", ")}`).join(". "),truc:"Pense à ce que tu as observé en classe ou à la maison.",lourd:1}}
function qSciCyc(){const [t,et]=tire("SC_CYC",SC_CYC);let m;do{m=melange(et)}while(m.join()===et.join());
 return {type:"ordre",num:1,tag:"Cycles et chaînes",html:esc(t),hint:"Touche les étapes dans le bon ordre.",items:m,rep:et,ok:et.join(" → "),truc:"Demande-toi : qu'est-ce qui vient en premier ? Et ensuite ?",lourd:1}}
function qSciSch(){const [id,rep,ask]=tire("SC_SCH",SC_SCH);const L="ABCD";const mk=melange(Object.keys(SCHEMAS[id].pts)).map((k,i)=>({id:k,l:L[i]}));const nm=SCHEMAS[id].pts[rep][2];
 return {type:"carte",tag:SCHEMAS[id].nom,html:esc(ask),hint:"Touche la bonne lettre sur le schéma.",vis:schemaSVG(id,{mk}),rep,ok:`C'est ${nm}.`,truc:`C'est ${nm}.`}}
function qLabo(){const objs=melange(LABO).slice(0,5);if(!objs.some(o=>o[1]))objs[0]=pick(LABO.filter(o=>o[1]));if(!objs.some(o=>!o[1]))objs[1]=pick(LABO.filter(o=>!o[1]));
 const cherche=Math.random()<.5?1:0,bons=objs.filter(o=>o[1]===cherche),r=pick(bons)[0],autres=objs.filter(o=>o[1]!==cherche).map(o=>o[0]).slice(0,3);
 return {type:"labo",tag:"Le laboratoire",html:`Teste chaque objet dans le circuit. Lequel est ${cherche?"un conducteur (il laisse passer le courant)":"un isolant (il bloque le courant)"} ?`,hint:"Touche un objet pour le placer dans le circuit et observe l'ampoule.",
  objets:objs,opts:melange([r,...autres]),rep:r,ok:`${r} est ${cherche?"un conducteur : l'ampoule s'allume":"un isolant : l'ampoule reste éteinte"}.`,truc:"Les métaux conduisent l'électricité ; le plastique, le bois, le caoutchouc, le liège et le verre sont des isolants.",illu:"circuit"}}
CORPS3.labo=(q,z)=>{z.innerHTML=`<div class="labo"><div class="circ" id="circ">${schemaSVG("circuit",{on:false,objet:"?"})}</div><div class="objets">${q.objets.map((o,i)=>`<button type="button" class="chipw" data-o="${i}">${esc(o[0])}</button>`).join("")}</div><p class="hint" id="lmsg" aria-live="polite">Aucun objet testé pour l'instant.</p></div><div id="labq"></div>`;
 z.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const [n,c]=q.objets[+b.dataset.o];$("circ").innerHTML=schemaSVG("circuit",{on:!!c,objet:n.replace(/^(Un|Une|Du) /,"")});$("lmsg").textContent=c?`L'ampoule s'allume : ${n.toLowerCase()} laisse passer le courant.`:`L'ampoule reste éteinte : ${n.toLowerCase()} bloque le courant.`;bip(c?[[880,.08]]:[[260,.1]])});
 CORPS.choix(q,$("labq"))};

/* =====================================================================
   QUESTIONS INÉDITES — créées par Claude à la demande (capacité « sample »)
   ===================================================================== */
let SAMPLE=null;
const THEMES={fr:["Conjugaison","Accords dans le groupe du nom","Homophones","Vocabulaire et expressions","Orthographe","Types de phrases et ponctuation"],
 ma:["Problèmes écrits","Fractions et nombres décimaux","Géométrie","Mesure et temps","Nombres jusqu'à 100 000","Statistique et probabilité"],
 hi:["Les Iroquoiens vers 1500","La Nouvelle-France vers 1645","Personnages de la Nouvelle-France","La Nouvelle-France vers 1745","Les Treize colonies vers 1745"],
 sc:["Les animaux du Québec","Les plantes","La matière et ses états","L'électricité et les aimants","La Terre, le Soleil et la Lune","La météo et le cycle de l'eau"]};
function prompteur(m,th,deja){return `Tu crées des questions pour un jeu éducatif destiné à un enfant de 4e année du primaire (9-10 ans) au Québec, en suivant le Programme de formation de l'école québécoise.
Matière : ${MAT[m][0]}. Thème : ${th}.
Écris 10 questions NOUVELLES et variées, en bon français (vocabulaire riche mais accessible, contexte québécois bienvenu : hiver, érable, fleuve Saint-Laurent, etc.).
Règles :
- Une seule bonne réponse, exacte et sans ambiguïté. Vérifie chaque fait et chaque calcul deux fois.
- Trois mauvaises réponses plausibles, toutes différentes de la bonne.
- Réponses courtes (moins de 70 caractères), question de moins de 200 caractères.
- Varie les formes : situations concrètes, petits problèmes, définitions, comparaisons.
- Contenu adapté et bienveillant pour un enfant.
${deja.length?`- N'écris aucune de ces questions déjà posées :\n${deja.map(x=>"  • "+x).join("\n")}\n`:""}Variante n° ${R(1,99999)}.
Réponds uniquement avec un tableau JSON de 10 objets, sur ce modèle :
[{"question":"…","bonne":"…","autres":["…","…","…"],"explication":"Une phrase claire qui explique la bonne réponse."}]`}
function valideLot(arr,m,th){if(!Array.isArray(arr))return [];const vus=new Set((S.extra[m]||[]).map(x=>x.q)),out=[];
 for(const o of arr){if(!o||typeof o!=="object")continue;const q=String(o.question||"").trim().slice(0,240),b=String(o.bonne||"").trim().slice(0,100),
  a=Array.isArray(o.autres)?o.autres.map(x=>String(x).trim().slice(0,100)).filter(Boolean):[],e=String(o.explication||"").trim().slice(0,300);
  const opts=[...new Set([b,...a])];if(!q||!b||opts.length<4||vus.has(q))continue;vus.add(q);out.push({q,b,a:opts.slice(1,4),e,t:th})}return out}
function qInedit(m){const it=partie&&partie.lot?partie.lot[partie.i%partie.lot.length]:tire("X_"+m,S.extra[m]||[]);if(!it)return qVocab();
 return {type:"choix",tag:"Question inédite · "+it.t,html:esc(it.q),hint:"",opts:melange([it.b,...it.a]),rep:it.b,ok:it.e||it.b,truc:"",illu:illuPour(it.q+" "+it.b)}}
let genCtl=null;
function ecranInedit(m){partie=null;stopTick();S.extraTheme=S.extraTheme||{};let th=S.extraTheme[m]||THEMES[m][0];const n=(S.extra[m]||[]).length;
 $("stage").innerHTML=`<h2>Questions inédites</h2><p class="intro">Claude invente de nouvelles questions de ${esc(MAT[m][0].toLowerCase())}, adaptées à la 4e année et différentes à chaque fois. Choisis un thème.</p>
 <div class="tabs" role="group" aria-label="Thème">${THEMES[m].map(t=>`<button type="button" data-t="${esc(t)}" style="--c:${MAT[m][1]}" aria-pressed="${t===th}">${esc(t)}</button>`).join("")}</div>
 <div class="row left"><button type="button" class="go" id="gen" ${SAMPLE?"":"disabled"}>Créer 10 nouvelles questions</button><button type="button" class="ghost" id="stopg" hidden>Arrêter</button>
 ${n>=4?`<button type="button" class="ghost" id="rejoue">Rejouer mes ${n} questions inédites</button>`:""}<button type="button" class="ghost" id="menu">Menu</button></div>
 <p class="hint" id="genmsg" aria-live="polite">${SAMPLE?"La première fois, Claude te demandera la permission. La création prend habituellement de 20 à 60 secondes.":"La création de questions par Claude n'est pas offerte dans cet affichage. Les questions déjà créées restent jouables."}</p>`;
 $("stage").querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{th=b.dataset.t;S.extraTheme[m]=th;save();$("stage").querySelectorAll("[data-t]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
 $("menu").onclick=()=>{genCtl?.abort();accueil()};
 if($("rejoue"))$("rejoue").onclick=()=>{partie={jeu:"inedit_"+m,n:Math.min(10,n),i:0,bons:0,gain:0};question()};
 $("stopg").onclick=()=>genCtl?.abort();
 $("gen").onclick=async()=>{if(!SAMPLE)return;const msg=$("genmsg");$("gen").disabled=true;$("stopg").hidden=false;msg.textContent="Claude prépare tes questions…";
  genCtl=new AbortController();const deja=(S.extra[m]||[]).filter(x=>x.t===th).slice(-30).map(x=>x.q);
  try{const arr=await SAMPLE.json(prompteur(m,th,deja),{signal:genCtl.signal,cache:false,modelTier:"default"});const lot=valideLot(arr,m,th);
   if(lot.length<4){msg.textContent="Les questions reçues n'étaient pas complètes. Touche le bouton pour réessayer.";$("gen").disabled=false;$("stopg").hidden=true;return}
   S.extra[m]=[...(S.extra[m]||[]),...lot].slice(-150);S.lastGen=S.lastGen||{};S.lastGen[m]=Date.now();save();
   partie={jeu:"inedit_"+m,n:lot.length,i:0,bons:0,gain:0,lot};question()}
  catch(e){if(!$("genmsg"))return;$("stopg").hidden=true;const c=e&&e.code;
   if(c==="cancelled"){msg.textContent="Création arrêtée.";$("gen").disabled=false}
   else if(["not_granted","sampling_disabled","not_declared","capability_disabled","capability_removed"].includes(c)){msg.textContent="Claude n'a pas la permission de créer des questions ici. Les autres jeux restent disponibles.";SAMPLE=null}
   else if(c==="rate_limited"){msg.textContent="Trop de demandes pour le moment. Réessaie un peu plus tard.";$("gen").disabled=false}
   else{msg.textContent="Les questions n'ont pas pu être créées. Touche le bouton pour réessayer.";$("gen").disabled=false}}}}


/* =====================================================================
   OPÉRATIONS POSÉES — comme dans le cahier, au clavier ou à la main
   ===================================================================== */
const OPNOM={add:["addition","+"],sub:["soustraction","−"],mul:["multiplication","×"],mul2:["multiplication","×"],div:["division","÷"]};
function poseeHTML(q,main){const {k,a,b,r}=q.op;if(k==="div")return potenceHTML(q,main);
 const sa=String(a),sb=String(b),sr=String(r),parts=k==="mul2"?[String(a*(b%10)),String(a*Math.floor(b/10)*10)]:[];
 const W=Math.max(sa.length,sb.length,sr.length,...parts.map(p=>p.length)),C=W+1,st=`style="--C:${C}"`;
 const cell=(t,c="")=>`<div class="pc ${c}">${t}</div>`;
 const fixe=(s,op="")=>`<div class="prow" ${st}>${cell(op,"pop")}${Array.from({length:W},(_,c)=>{const i=c-(W-s.length);return cell(i>=0?s[i]:"")}).join("")}</div>`;
 const saisie=(nom,sol,{ph=null}={})=>`<div class="prow" ${st}>${cell(nom==="res"&&parts.length?"+":"","pop")}${Array.from({length:W},(_,c)=>{const i=c-(W-sol.length),d=i>=0?sol[i]:"";
   return cell(main?`<span class="sol">${d}</span>`:`<input class="pin" data-r="${nom}" data-c="${c}" maxlength="1" inputmode="numeric" autocomplete="off" aria-label="Chiffre ${W-c===1?"des unités":"de la colonne "+(W-c)}"${ph!==null&&c===W-1?` placeholder="${ph}"`:""}>`)}).join("")}</div>`;
 const ret=`<div class="prow car" ${st}>${cell("","pop")}${Array.from({length:W},(_,c)=>cell(main||c===W-1?"":`<input class="pcar ${c%2?"cy":"vt"}" maxlength="2" inputmode="numeric" autocomplete="off" aria-label="${k==="sub"?"Emprunt":"Retenue"}">`)).join("")}</div>`;
 const trait=`<div class="ptrait" ${st}></div>`;
 return `${ret}${fixe(sa)}${fixe(sb,OPNOM[k][1])}${trait}${parts.length?saisie("p1",parts[0])+saisie("p2",parts[1],{ph:"0"})+trait:""}${saisie("res",sr)}`}
function potenceHTML(q,main){const {a,b,r}=q.op,sa=String(a),sb=String(b),sq=String(r),L=sa.length,Rr=Math.max(sb.length,sq.length)+1,st=`style="--C:${L+Rr}"`;
 const D=(t,c="")=>`<div class="pc ${c}">${t}</div>`;
 let h=`<div class="prow" ${st}>${[...sa].map(d=>D(d)).join("")}${Array.from({length:Rr},(_,i)=>D(sb[i]||"",i===0?"pv":"")).join("")}</div>`;
 h+=`<div class="prow" ${st}>${Array.from({length:L},(_,c)=>D(main?"":`<input class="pin pw" data-r="w0" data-c="${c}" maxlength="1" inputmode="numeric" autocomplete="off" aria-label="Brouillon">`)).join("")}${Array.from({length:Rr},(_,i)=>D(i<sq.length?(main?`<span class="sol">${sq[i]}</span>`:`<input class="pin" data-r="res" data-c="${i}" maxlength="1" inputmode="numeric" autocomplete="off" aria-label="Chiffre ${i+1} du quotient">`):"",(i===0?"pv ":"")+"pq")).join("")}</div>`;
 for(let w=1;w<sq.length*2;w++)h+=`<div class="prow" ${st}>${Array.from({length:L},(_,c)=>D(main?"":`<input class="pin pw" data-r="w${w}" data-c="${c}" maxlength="1" inputmode="numeric" autocomplete="off" aria-label="Brouillon">`)).join("")}${Array.from({length:Rr},(_,i)=>D("",i===0?"pv":"")).join("")}</div>`;
 return h}
function cahier(q,main){const [nom]=OPNOM[q.op.k];return `<div class="cahier${main?" main":""}"><p class="cah-t"><mark>Exercice</mark> : ${nom} posée</p><div class="posee">${poseeHTML(q,main)}</div></div>`}
CORPS3.posee=(q,z)=>{choixMode(z,(ez,m)=>{
 if(m==="clavier"){ez.innerHTML=cahier(q,false)+`<p class="hint" style="margin-top:8px">${q.op.k==="div"?"Écris le quotient sous le diviseur. Les cases de gauche te servent de brouillon.":`Commence par la colonne des unités et avance vers la gauche. Les petites cases de couleur servent aux ${q.op.k==="sub"?"emprunts":"retenues"}.`}</p><div class="row left"><button type="button" class="go" id="pok">Vérifier</button></div>`;
  const ins=[...ez.querySelectorAll(".pin")],res=ins.filter(i=>i.dataset.r==="res");
  ins.forEach(inp=>{inp.addEventListener("input",()=>{inp.value=inp.value.replace(/\D/g,"").slice(-1);if(!inp.value)return;const c=+inp.dataset.c,rw=inp.dataset.r,dir=q.op.k==="div"&&rw==="res"?1:-1;
    const nx=ez.querySelector(`.pin[data-r="${rw}"][data-c="${c+dir}"]`);if(nx)nx.focus()});
   inp.addEventListener("keydown",e=>{const c=+inp.dataset.c,rw=inp.dataset.r;if(e.key==="Enter"){e.preventDefault();$("pok")?.click()}
    else if(e.key==="Backspace"&&!inp.value){const p=ez.querySelector(`.pin[data-r="${rw}"][data-c="${c+(q.op.k==="div"&&rw==="res"?-1:1)}"]`);if(p){p.focus();e.preventDefault()}}
    else if(e.key==="ArrowLeft"||e.key==="ArrowRight"){const p=ez.querySelector(`.pin[data-r="${rw}"][data-c="${c+(e.key==="ArrowLeft"?-1:1)}"]`);if(p){p.focus();e.preventDefault()}}})});
  ez.querySelectorAll(".pcar").forEach(i=>i.addEventListener("input",()=>{i.value=i.value.replace(/\D/g,"").slice(0,2)}));
  setTimeout(()=>(q.op.k==="div"?res[0]:res[res.length-1])?.focus({preventScroll:true}),80);
  $("pok").onclick=()=>{if(verrou)return;const v=res.map(i=>i.value).join("");if(!v){(q.op.k==="div"?res[0]:res[res.length-1]).focus();return}
   const sr=String(q.op.r),W=res.length;let trou=false,vu=false;res.forEach((i,c)=>{if(i.value)vu=true;else if(vu&&(q.op.k!=="div"||c<sr.length))trou=true});
   const j=!trou&&v===sr;
   res.forEach((i,c)=>{const exp=q.op.k==="div"?(sr[c]||""):(c>=W-sr.length?sr[c-(W-sr.length)]:"");if(i.value||exp)i.classList.add(i.value===exp?"good":"bad");i.disabled=true});
   ez.querySelectorAll(".pin,.pcar").forEach(i=>i.disabled=true);$("pok").remove();z.querySelectorAll(".modes button").forEach(b=>b.disabled=true);
   termine(j,j?"":"Les cases en rouge contiennent une erreur : vérifie ces colonnes.")}}
 else{const a=ardoise(ez,{fond:cahier(q,true)});ez.insertAdjacentHTML("beforeend",`<div class="row left"><button type="button" class="go" id="pok">J'ai terminé</button></div>`);
  $("pok").onclick=()=>{if(verrou)return;if(a.vide()){dire("Écris d'abord ton calcul avec ton doigt, ton stylet ou ta souris.",{brut:1});return}$("pok").remove();z.querySelectorAll(".modes button").forEach(b=>b.disabled=true);
   a.fe.querySelector(".cahier").classList.add("vu");autoEval(ez,j=>termine(j,"",1),"La bonne réponse apparaît en vert sous ton calcul. As-tu trouvé la même ?")}}})};


/* =====================================================================
   ANGLAIS, LANGUE SECONDE — PFEQ, 2e cycle : interagir oralement,
   réinvestir sa compréhension de textes, écrire des textes
   ===================================================================== */
const EN_VOC={
 "Les couleurs":[["rouge","red"],["bleu","blue"],["vert","green"],["jaune","yellow"],["orange","orange"],["violet","purple"],["rose","pink"],["noir","black"],["blanc","white"],["brun","brown"],["gris","grey"]],
 "Les animaux":[["chien","dog"],["chat","cat"],["oiseau","bird"],["castor","beaver"],["ours","bear"],["orignal","moose"],["loup","wolf"],["renard","fox"],["cheval","horse"],["vache","cow"],["poisson","fish"],["lapin","rabbit"],["souris","mouse"],["grenouille","frog"]],
 "La famille":[["mère","mother"],["père","father"],["sœur","sister"],["frère","brother"],["grand-mère","grandmother"],["grand-père","grandfather"],["tante","aunt"],["oncle","uncle"],["bébé","baby"]],
 "L'école":[["crayon","pencil"],["gomme à effacer","eraser"],["règle","ruler"],["livre","book"],["cahier","notebook"],["sac à dos","backpack"],["ciseaux","scissors"],["colle","glue"],["pupitre","desk"],["enseignante","teacher"],["bibliothèque","library"]],
 "La nourriture":[["pomme","apple"],["pain","bread"],["lait","milk"],["fromage","cheese"],["œuf","egg"],["eau","water"],["jus","juice"],["poulet","chicken"],["carotte","carrot"],["banane","banana"],["biscuit","cookie"],["sirop d'érable","maple syrup"]],
 "Les vêtements":[["chandail","sweater"],["pantalon","pants"],["manteau","coat"],["bottes","boots"],["mitaines","mittens"],["chaussures","shoes"],["chapeau","hat"],["robe","dress"],["bas (chaussettes)","socks"]],
 "Le temps et les saisons":[["soleil","sun"],["pluie","rain"],["neige","snow"],["vent","wind"],["nuage","cloud"],["hiver","winter"],["printemps","spring"],["été","summer"],["automne","fall"],["arbre","tree"],["feuille","leaf"]],
 "Les jours et les mois":[["lundi","Monday"],["mardi","Tuesday"],["mercredi","Wednesday"],["jeudi","Thursday"],["vendredi","Friday"],["samedi","Saturday"],["dimanche","Sunday"],["janvier","January"],["février","February"],["mars","March"],["avril","April"],["mai","May"],["juin","June"],["juillet","July"],["août","August"],["septembre","September"],["octobre","October"],["novembre","November"],["décembre","December"]],
 "Le corps":[["tête","head"],["main","hand"],["pied","foot"],["œil","eye"],["oreille","ear"],["nez","nose"],["bouche","mouth"],["bras","arm"],["jambe","leg"],["dents","teeth"]],
 "Les émotions":[["content","happy"],["triste","sad"],["fâché","angry"],["fatigué","tired"],["effrayé","scared"],["surpris","surprised"]],
 "La maison":[["maison","house"],["chambre","bedroom"],["cuisine","kitchen"],["porte","door"],["fenêtre","window"],["lit","bed"],["chaise","chair"],["salle de bain","bathroom"]]};
const EN_PICT={sun:"soleil",snow:"flocon",tree:"sapin",bird:"oiseau",leaf:"feuille",beaver:"castor"};
const EN_COUL={red:"#d32f2f",blue:"#1f63c0",green:"#2e8b3e",yellow:"#f6d32d",orange:"#f08a24",purple:"#7b3fb0",pink:"#f48fb1",black:"#1b1b1b",white:"#ffffff",brown:"#7a4a22",grey:"#9e9e9e"};
const UNITS=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],TENS=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
const enNum=n=>n<20?UNITS[n]:n===100?"one hundred":TENS[Math.floor(n/10)]+(n%10?"-"+UNITS[n%10]:"");
const EN_PH=[
 ["Tu veux demander d'aller aux toilettes.","May I go to the bathroom, please?",["I am the bathroom.","Where you go bathroom?","Give me the bathroom now."]],
 ["Quelqu'un te demande « How are you? ». Que réponds-tu ?","I'm fine, thank you.",["I'm nine years old.","My name is fine.","It's Monday."]],
 ["Comment dis-tu ton âge en anglais ?","I am nine years old.",["I have nine years.","I nine old.","My age are nine."]],
 ["Tu n'as pas compris la consigne.","Can you repeat, please?",["Can you eat, please?","I understand everything.","Repeat you me."]],
 ["Tu veux emprunter un crayon.","Can I borrow a pencil, please?",["I am a pencil.","Give pencil.","Where is my pencils are?"]],
 ["Comment demandes-tu quel temps il fait ?","What's the weather like?",["What time is it?","How old are you?","Where is the weather?"]],
 ["Comment dis-tu « J'aime le hockey » ?","I like hockey.",["I likes hockey.","I am hockey.","Me like the hockey."]],
 ["Comment te présentes-tu ?","Hi! My name is Sam.",["Hi! I name Sam.","Hi! My name are Sam.","Hi! Sam is name."]],
 ["Ton ami éternue. Que lui dis-tu ?","Bless you!",["Good night!","Happy birthday!","See you!"]],
 ["Quelqu'un te dit « Thank you! ». Que réponds-tu ?","You're welcome.",["Thank you too much.","Yes, please.","Good morning."]],
 ["Comment demandes-tu l'heure ?","What time is it?",["How much time you?","Where is the clock?","What is your hour?"]],
 ["Comment dis-tu « J'ai faim » ?","I'm hungry.",["I have hungry.","I'm hunger.","I want hungry."]],
 ["Comment dis-tu « J'ai froid » ?","I'm cold.",["I have cold.","I'm a cold.","It's cold me."]],
 ["Comment demandes-tu où est la bibliothèque ?","Where is the library?",["Who is the library?","When is the library?","What library is?"]],
 ["Comment souhaites-tu bonne fête à un ami ?","Happy birthday!",["Merry birthday!","Good party!","Happy cake!"]],
 ["C'est le matin. Comment salues-tu ton enseignante ?","Good morning!",["Good night!","Goodbye!","Good evening, sleep well!"]]];
const EN_GR=[
 ["She ___ my sister.","is",["am","are","be"],"Avec he, she ou it, le verbe to be devient « is »."],
 ["They ___ happy.","are",["is","am","be"],"Avec we, you ou they : « are »."],
 ["I ___ a dog.","have",["has","haves","am"],"I have, you have, we have, they have."],
 ["He ___ a red bike.","has",["have","haves","is"],"Avec he, she ou it : « has »."],
 ["One child, two ___.","children",["childs","childrens","child"],"Child est irrégulier : children."],
 ["One mouse, two ___.","mice",["mouses","mices","mousies"],"Mouse est irrégulier : mice."],
 ["One box, two ___.","boxes",["boxs","box","boxies"],"Après x, s, sh ou ch, on ajoute -es."],
 ["One foot, two ___.","feet",["foots","feets","footes"],"Foot est irrégulier : feet."],
 ["There ___ three apples on the table.","are",["is","am","be"],"There are + un nom au pluriel."],
 ["There ___ a cat on the bed.","is",["are","am","have"],"There is + un nom au singulier."],
 ["This is Tom. ___ backpack is blue.","His",["Her","Its","He"],"Pour un garçon : his."],
 ["This is Mia. ___ coat is red.","Her",["His","She","Hers"],"Pour une fille : her."],
 ["My brother ___ hockey every Saturday.","plays",["play","playing","to play"],"Au présent, avec he ou she, on ajoute un -s au verbe."],
 ["I ___ swim very well.","can",["cans","can to","am can"],"Can ne change jamais et n'est pas suivi de « to »."],
 ["Which English word means “sous”?","under",["on","in","over the"],"In = dans, on = sur, under = sous."],
 ["Which English word means “où”?","Where",["Who","When","What"],"Who = qui, when = quand, what = quoi, where = où."],
 ["Which English word means “pourquoi”?","Why",["What","Which","How"],"Why = pourquoi, how = comment."],
 ["Choose the correct question.","Do you like pizza?",["You like pizza do?","Like you pizza?","Does you like pizza?"],"Pour poser une question au présent : Do you… ?"]];
const EN_TXT=[
 ["Hi! My name is Leo. I am nine years old. I have a dog. His name is Max. Max is brown and very funny. I like hockey and pizza.",[["Quel âge a Leo ?","9 ans",["7 ans","10 ans","11 ans"]],["De quelle couleur est Max ?","Brun",["Noir","Blanc","Gris"]],["Qu'est-ce que Leo aime ?","Le hockey et la pizza",["Le soccer et les pommes","La natation et le gâteau","Les chats et la soupe"]]]],
 ["Today is Saturday. It is snowing! Emma puts on her coat, her boots and her red mittens. She goes outside with her brother. They make a big snowman.",[["Quel jour sommes-nous ?","Samedi",["Lundi","Dimanche","Vendredi"]],["De quelle couleur sont les mitaines d'Emma ?","Rouges",["Bleues","Vertes","Jaunes"]],["Qu'est-ce qu'Emma et son frère fabriquent ?","Un bonhomme de neige",["Un château de sable","Un gâteau","Un cerf-volant"]]]],
 ["In spring, Noah visits a sugar shack with his family. He eats pancakes with maple syrup. He drinks apple juice. After lunch, he plays in the forest.",[["Quand Noah va-t-il à la cabane à sucre ?","Au printemps",["En hiver","En été","En automne"]],["Que boit Noah ?","Du jus de pomme",["Du lait","De l'eau","Du chocolat chaud"]],["Que fait Noah après le dîner ?","Il joue dans la forêt",["Il dort","Il lit un livre","Il nage"]]]],
 ["My best friend is Sara. She has long black hair and green eyes. She is tall. Sara loves cats. She has two cats and a fish.",[["De quelle couleur sont les yeux de Sara ?","Verts",["Bleus","Bruns","Noirs"]],["Combien de chats Sara a-t-elle ?","Deux",["Un","Trois","Aucun"]],["Quel autre animal Sara a-t-elle ?","Un poisson",["Un chien","Un oiseau","Un lapin"]]]]];
const EN_ORD=["I like to play outside.","My cat is very small.","Can I go to the park?","We eat pancakes with maple syrup.","It is snowing today.","What is your name?","She has a blue backpack.","My brother is ten years old."];
const EN_SPELL=["cat","dog","red","blue","house","apple","school","friend","snow","happy","green","seven","water","book","sister","yellow","mother","father","winter","pencil","orange","bird","tree","eleven"];
const tousMots=()=>Object.values(EN_VOC).flat();
const swatch=en=>`<span class="sw" style="background:${EN_COUL[en]}"></span>`;
function qEnVocab(){const cat=pick(Object.keys(EN_VOC)),L=EN_VOC[cat],[fr,en]=tire("ENV_"+cat,L),dir=Math.random()<.6;
 const autres=melange(L.filter(x=>x[1]!==en)).slice(0,3);
 if(dir)return {type:"choix",tag:"Vocabulary · "+cat,html:`Comment dit-on « ${esc(fr)} » en anglais ?`,hint:"",opts:melange([en,...autres.map(x=>x[1])]),rep:en,langOpts:"en",
  ok:`${fr} = ${en}`,truc:`Répète à voix haute : ${en}.`,vis:EN_PICT[en]?`<div class="pic">${picto(EN_PICT[en])}</div>`:EN_COUL[en]?`<div class="pic sw-big">${swatch(en)}</div>`:""};
 return {type:"choix",tag:"Vocabulary · "+cat,html:`Que veut dire « <span lang="en">${esc(en)}</span> » ?`,hint:"",opts:melange([fr,...autres.map(x=>x[0])]),rep:fr,sayEn:en,ok:`${en} = ${fr}`,truc:`Répète à voix haute : ${en}.`}}
function qEnEcoute(){const k=pick(["coul","nb","nb","mot"]);
 if(k==="coul"){const c=Object.keys(EN_COUL),en=pick(c),o=melange([en,...melange(c.filter(x=>x!==en)).slice(0,3)]);
  return {type:"choix",tag:"Listen and choose",html:"Écoute et touche la bonne couleur.",hint:"Touche « Écouter » pour réentendre.",opts:o,optHtml:o.map(x=>swatch(x)+`<span class="sr">${x}</span>`),rep:en,sayEn:en,autoEn:1,ok:`C'était « ${en} ».`,truc:""}}
 if(k==="nb"){const n=R(11,99),o=quatre(String(n),[String(n%10*10+Math.floor(n/10)),String(n+10>99?n-10:n+10),String(n+1)],()=>String(R(11,99)));
  return {type:"choix",tag:"Listen and choose",html:"Écoute le nombre et touche le bon.",hint:"Attention : thirteen (13) et thirty (30) se ressemblent !",opts:o,rep:String(n),sayEn:enNum(n),autoEn:1,ok:`${n} = ${enNum(n)}`,truc:"Dans « thir-teen », on entend bien le « teen » à la fin."}}
 const [fr,en]=pick(tousMots()),o=melange([fr,...melange(tousMots().filter(x=>x[1]!==en)).slice(0,3).map(x=>x[0])]);
 return {type:"choix",tag:"Listen and choose",html:"Écoute le mot anglais et choisis ce qu'il veut dire.",hint:"Touche « Écouter » pour réentendre.",opts:o,rep:fr,sayEn:en,autoEn:1,ok:`« ${en} » veut dire « ${fr} ».`,truc:""}}
function qEnLire(){const [t,qs]=tire("EN_TXT",EN_TXT),[qq,r,a]=pick(qs);
 return {type:"choix",tag:"Reading",html:`<span class="entxt" lang="en">${esc(t)}</span><br><small>${esc(qq)}</small>`,hint:"Lis le petit texte (ou écoute-le), puis réponds.",opts:melange([r,...a]),rep:r,sayEn:t,ok:r,truc:"Cherche dans le texte les mots qui ressemblent à la question."}}
function qEnParler(){const [s,r,a]=tire("EN_PH",EN_PH);return {type:"choix",tag:"Useful sentences",html:esc(s),hint:"Choisis la phrase correcte, puis répète-la à voix haute.",opts:melange([r,...a]),rep:r,langOpts:"en",ok:r,truc:"Écoute la réponse et répète-la pour bien la retenir."}}
function qEnGram(){const [s,r,a,t]=tire("EN_GR",EN_GR);return {type:"choix",tag:"Grammar",html:`<span lang="en">${esc(s).replace("___",'<span class="blank">?</span>')}</span>`,hint:"",opts:melange([r,...a]),rep:r,langOpts:"en",ok:s.replace("___",r),truc:t}}
function qEnOrdre(){const ph=pick(EN_ORD),mots=ph.replace(/ ([?!])/g," $1").split(" ");let m;do{m=melange(mots)}while(m.join(" ")===mots.join(" "));
 return {type:"ordre",tag:"Sentence scramble",html:"Remets les mots dans l'ordre pour former une phrase en anglais.",hint:"La majuscule montre le premier mot ; le point, le dernier.",items:m,rep:mots,ok:ph,sayEn:ph,truc:"En anglais, l'ordre est souvent : sujet + verbe + complément.",lourd:1}}
function qEnEpel(){const w=tire("EN_SPELL",EN_SPELL);return {type:"dictee",lang:"en",tag:"Spelling",html:"Écoute le mot anglais et écris-le.",hint:"Tu peux réécouter autant de fois que tu veux.",mot:w,say:`${w}. ${w}.`,ok:w,truc:"Épelle le mot lettre par lettre dans ta tête.",lourd:1}}
function qEnPaires(){const cat=pick(Object.keys(EN_VOC)),ps=melange(EN_VOC[cat]).slice(0,4).map(([f,e])=>[f,e]);
 return {type:"paires",tag:"Match it! · "+cat,hint:"Touche un mot français, puis sa traduction anglaise.",pairs:ps,ok:ps.map(p=>`${p[0]} = ${p[1]}`).join(" · "),truc:"Dis chaque paire à voix haute.",lourd:1}}
THEMES.en=["Vocabulaire de la vie quotidienne","Phrases utiles en classe","Petites lectures","Grammaire simple","Les nombres et l'heure"];

/* =====================================================================
   SCIENCES — technologie et démarche (PFEQ : compétences 1 et 2)
   ===================================================================== */
const SC_TECH=[
 ["Quel instrument sert à mesurer le volume d'un liquide ?","Le cylindre gradué",["Le thermomètre","La loupe","Le chronomètre"],"Le cylindre gradué permet de lire un volume en millilitres."],
 ["Quel instrument permet d'observer un petit insecte en détail ?","La loupe",["La balance","La règle","La girouette"],"La loupe grossit ce qu'on observe."],
 ["Quel instrument mesure le temps d'une course ?","Le chronomètre",["Le thermomètre","Le baromètre","La balance"],"Le chronomètre mesure des durées en secondes."],
 ["Quel outil sert à visser une vis ?","Un tournevis",["Une pince","Un marteau","Une scie"],"Le tournevis fait tourner la vis."],
 ["Quel matériau choisirais-tu pour fabriquer une fenêtre ?","Le verre",["Le carton","Le bois","Le métal"],"Le verre est transparent : il laisse passer la lumière."],
 ["Pourquoi les poignées de casseroles sont-elles souvent en plastique ou en bois ?","Ce sont des isolants thermiques : on ne se brûle pas",["Elles sont plus jolies","Elles attirent les aimants","Elles conduisent mieux la chaleur"],"Le bois et le plastique conduisent mal la chaleur."],
 ["Que signifie ce pictogramme de danger : une flamme ?","Le produit est inflammable",["Le produit est comestible","Le produit est froid","Le produit est recyclable"],"La flamme veut dire que le produit peut prendre feu facilement."],
 ["Que signifie le pictogramme d'une tête de mort sur un produit ?","Le produit est toxique (poison)",["Le produit est pour l'Halloween","Le produit est léger","Le produit est magnétique"],"Ce symbole avertit que le produit est dangereux s'il est avalé ou respiré."],
 ["Qu'est-ce qu'un objet technique ?","Un objet fabriqué par l'humain pour répondre à un besoin",["Un objet trouvé dans la nature","Un animal","Une roche"],"Une bicyclette, un ouvre-boîte ou une chaise sont des objets techniques."],
 ["Dans une bicyclette, quelle pièce transmet le mouvement des pédales à la roue ?","La chaîne",["Le guidon","La selle","La sonnette"],"La chaîne relie le pédalier à la roue arrière."],
 ["Pour assembler deux morceaux de bois de façon solide, on peut utiliser…","des clous ou des vis",["de l'eau","du papier","de la neige"],"Clous, vis et colle sont des modes d'assemblage."],
 ["Pourquoi recycle-t-on le papier et le carton ?","Pour fabriquer de nouveaux objets et protéger les forêts",["Pour qu'ils deviennent plus lourds","Pour les manger","Pour les rendre magnétiques"],"Le recyclage diminue les déchets et les ressources utilisées."]];
const SC_DEM=[
 ["Dans une démarche scientifique, que fait-on en premier ?","On se pose une question",["On écrit la conclusion","On range le matériel","On donne la réponse au hasard"],"Tout commence par une question ou un problème à résoudre."],
 ["Qu'est-ce qu'une hypothèse ?","Une réponse possible qu'on va vérifier",["Une réponse certaine","Un instrument de mesure","Un résultat final"],"L'hypothèse est une prédiction qu'on teste par une expérience."],
 ["Pourquoi refait-on une expérience plusieurs fois ?","Pour vérifier que les résultats sont fiables",["Pour perdre du temps","Pour changer la question","Parce qu'on a oublié le matériel"],"Des résultats semblables à chaque essai sont plus fiables."],
 ["Dans une expérience juste, combien de choses fait-on varier à la fois ?","Une seule",["Toutes","Aucune","Trois"],"On change une seule chose pour savoir ce qui cause le résultat."],
 ["Où note-t-on ses observations et ses mesures ?","Dans un tableau ou un carnet scientifique",["Nulle part","Sur ses mains","Dans sa tête seulement"],"Noter les résultats permet de les comparer et de communiquer."]];
const SC_DEM_ORD=["Je me pose une question","Je formule une hypothèse","Je prépare mon expérience","Je fais l'expérience et j'observe","Je note mes résultats","Je tire une conclusion"];
function qSciTech(){return qcm(tire("SC_TECH",SC_TECH),"La technologie")}
function qSciDem(){if(Math.random()<.35){let m;do{m=melange(SC_DEM_ORD)}while(m.join()===SC_DEM_ORD.join());
  return {type:"ordre",num:1,tag:"La démarche scientifique",html:"Remets les étapes de la démarche scientifique dans l'ordre.",hint:"Touche les étapes de la première à la dernière.",items:m,rep:SC_DEM_ORD,ok:SC_DEM_ORD.join(" → "),truc:"Question, hypothèse, expérience, résultats, conclusion.",lourd:1}}
 return qcm(tire("SC_DEM",SC_DEM),"La démarche scientifique")}

/* =====================================================================
   RÉVISION — les questions manquées reviennent jusqu'à ce qu'elles soient réussies
   ===================================================================== */
const REV_TYPES=["choix","saisie","posee"];
function lireEn(q){if(q.type==="dictee")return dire(q.say,{lang:q.lang});if(q.type==="prononce")return dire(q.mot,{lang:"en"});
 if(q.autoEn){dire(q.sayEn,{lang:"en"});return}
 const pr=$("pr"),en=q.enSay||(pr?pr.textContent.trim():"");if(en)dire(en,{lang:"en"});
 if(q.sayEn&&q.sayEn!==en)dire(q.sayEn,{lang:"en",garde:1});
 if(q.type==="choix"&&q.langOpts==="en")dire(q.opts.join(". "),{lang:"en",garde:1})}
function noteErreur(q){if(!REV_TYPES.includes(q.type)||partie?.jeu==="revision")return;S.erreurs=S.erreurs||[];const cle=q.html+"|"+q.rep;if(S.erreurs.some(e=>e.cle===cle))return;
 const o={cle,jeu:q.jeu,pays:PROG_QC.includes(q.jeu)?"qc":PROG_FR.includes(q.jeu)?"fr":paysDe([q.html,q.rep]),type:q.type,tag:q.tag,html:q.html,hint:q.hint,opts:q.opts,keep:q.keep,optHtml:q.optHtml,rep:q.rep,ok:q.ok,truc:q.truc,mat:q.mat,op:q.op,illu:q.illu,sayEn:q.sayEn,langOpts:q.langOpts,autoEn:q.autoEn};
 if(q.vis&&q.vis.length<20000)o.vis=q.vis;if(q.aide&&q.aide.length<12000)o.aide=q.aide;S.erreurs.push(o);if(S.erreurs.length>40)S.erreurs.shift()}
function qRevision(){const it=partie.lot[partie.i%partie.lot.length],q=JSON.parse(JSON.stringify(it));
 if(q.type==="choix"&&!q.keep){const idx=melange(q.opts.map((_,i)=>i));q.opts=idx.map(i=>it.opts[i]);if(it.optHtml)q.optHtml=idx.map(i=>it.optHtml[i])}
 q.tag="À revoir · "+q.tag;return q}


/* =====================================================================
   VOIX NATURELLE (voix de Claude quand elle est offerte) ET DICTÉE
   ===================================================================== */
let TTSC=null,DICTA=null;
const claudeVoix=()=>!!TTSC&&(S.moteur||"claude")==="claude";
function parleClaude(text,lang,o={}){const rate=Math.min(1.4,Math.max(.7,(S.debit||.95)*(o.lent?.8:1)));
 const p=o.garde?TTSC.add([{text,language:lang,rate}]):TTSC.speak(text,{language:lang,rate});
 Promise.resolve(p).catch(e=>{if(e&&["not_granted","unavailable"].includes(e.code)){TTSC=null}})}

/* ---------- Traduction au survol (anglais) ---------- */
const tr=(en,fr)=>`<span class="tr" tabindex="0" lang="en" data-fr="${esc(fr)}">${esc(en)}</span>`;
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".tr");document.querySelectorAll(".tr.vu").forEach(x=>{if(x!==t)x.classList.remove("vu")});if(t)t.classList.toggle("vu")});

/* =====================================================================
   ANGLAIS — consignes en anglais, traduction en français au survol
   ===================================================================== */
const EN_TXT2=[
 ["Hi! My name is Leo. I am nine years old. I have a dog. His name is Max. Max is brown and very funny. I like hockey and pizza.",[["How old is Leo?","Quel âge a Leo ?","Nine years old",["Seven years old","Ten years old","Eleven years old"]],["What colour is Max?","De quelle couleur est Max ?","Brown",["Black","White","Grey"]],["What does Leo like?","Qu'est-ce que Leo aime ?","Hockey and pizza",["Soccer and apples","Swimming and cake","Cats and soup"]]]],
 ["Today is Saturday. It is snowing! Emma puts on her coat, her boots and her red mittens. She goes outside with her brother. They make a big snowman.",[["What day is it?","Quel jour sommes-nous ?","Saturday",["Monday","Sunday","Friday"]],["What colour are Emma's mittens?","De quelle couleur sont les mitaines d'Emma ?","Red",["Blue","Green","Yellow"]],["What do Emma and her brother make?","Que fabriquent Emma et son frère ?","A snowman",["A sandcastle","A cake","A kite"]]]],
 ["In spring, Noah visits a sugar shack with his family. He eats pancakes with maple syrup. He drinks apple juice. After lunch, he plays in the forest.",[["When does Noah visit the sugar shack?","Quand Noah va-t-il à la cabane à sucre ?","In spring",["In winter","In summer","In fall"]],["What does Noah drink?","Que boit Noah ?","Apple juice",["Milk","Water","Hot chocolate"]],["What does Noah do after lunch?","Que fait Noah après le dîner ?","He plays in the forest",["He sleeps","He reads a book","He swims"]]]],
 ["My best friend is Sara. She has long black hair and green eyes. She is tall. Sara loves cats. She has two cats and a fish.",[["What colour are Sara's eyes?","De quelle couleur sont les yeux de Sara ?","Green",["Blue","Brown","Black"]],["How many cats does Sara have?","Combien de chats Sara a-t-elle ?","Two",["One","Three","Zero"]],["What other pet does Sara have?","Quel autre animal Sara a-t-elle ?","A fish",["A dog","A bird","A rabbit"]]]],
 ["Mr. Brown is a firefighter. He works at the fire station. He has a big red truck. He helps people and he is very brave.",[["What is Mr. Brown's job?","Quel est le métier de M. Brown ?","Firefighter",["Teacher","Doctor","Baker"]],["What colour is his truck?","De quelle couleur est son camion ?","Red",["Yellow","Blue","Green"]],["What is Mr. Brown like?","Comment est M. Brown ?","Brave",["Lazy","Scared","Angry"]]]]];
const EN_PH2=[
 ["You want to go to the bathroom. What do you say?","Tu veux aller aux toilettes. Que dis-tu ?","May I go to the bathroom, please?",["I am the bathroom.","Where you go bathroom?","Give me the bathroom now."]],
 ["Someone asks: “How are you?” What do you answer?","Quelqu'un te demande comment tu vas. Que réponds-tu ?","I'm fine, thank you.",["I'm nine years old.","My name is fine.","It's Monday."]],
 ["How do you say your age?","Comment dis-tu ton âge ?","I am nine years old.",["I have nine years.","I nine old.","My age are nine."]],
 ["You don't understand the teacher. What do you say?","Tu ne comprends pas l'enseignante. Que dis-tu ?","Can you repeat, please?",["Can you eat, please?","I understand everything.","Repeat you me."]],
 ["You need a pencil. What do you say?","Tu as besoin d'un crayon. Que dis-tu ?","Can I borrow a pencil, please?",["I am a pencil.","Give pencil.","Where is my pencils are?"]],
 ["How do you ask about the weather?","Comment demandes-tu quel temps il fait ?","What's the weather like?",["What time is it?","How old are you?","Where is the weather?"]],
 ["How do you say that you like hockey?","Comment dis-tu que tu aimes le hockey ?","I like hockey.",["I likes hockey.","I am hockey.","Me like the hockey."]],
 ["Your friend sneezes. What do you say?","Ton ami éternue. Que lui dis-tu ?","Bless you!",["Good night!","Happy birthday!","See you!"]],
 ["Someone says: “Thank you!” What do you answer?","Quelqu'un te dit merci. Que réponds-tu ?","You're welcome.",["Thank you too much.","Yes, please.","Good morning."]],
 ["How do you ask the time?","Comment demandes-tu l'heure ?","What time is it?",["How much time you?","Where is the clock?","What is your hour?"]],
 ["How do you say that you are hungry?","Comment dis-tu que tu as faim ?","I'm hungry.",["I have hungry.","I'm hunger.","I want hungry."]],
 ["How do you say that you are cold?","Comment dis-tu que tu as froid ?","I'm cold.",["I have cold.","I'm a cold.","It's cold me."]],
 ["It is the morning. How do you greet your teacher?","C'est le matin. Comment salues-tu ton enseignante ?","Good morning!",["Good night!","Goodbye!","Good evening, sleep well!"]],
 ["It's your friend's birthday. What do you say?","C'est la fête de ton ami. Que dis-tu ?","Happy birthday!",["Merry birthday!","Good party!","Happy cake!"]]];
/* Mots à prononcer : [mot, conseil de prononciation, dessin] */
const EN_DIRE=[["three","Le son « th » : mets le bout de ta langue entre tes dents et souffle doucement. Pas « tri » !",""],["thank you","« th » : la langue entre les dents, puis « ank you ».",""],
 ["house","Le « h » se prononce : souffle comme sur une vitre pour faire de la buée. « H-ouse ».",""],["happy","Souffle le « h » au début : « H-appy ».",""],["hello","Le « h » est soufflé : « H-ello ».",""],
 ["water","Le « t » est doux, presque un « d » : « wa-der ».",""],["bird","Le « ir » ressemble à « eur », sans rouler le « r ».","oiseau"],["teeth","Un long « ii », puis « th » avec la langue entre les dents.",""],
 ["mother","« th » doux avec la langue entre les dents : « mo-ther ».",""],["weather","Commence par « w » (comme « oui ») et finis avec « th ».",""],["yellow","Commence comme « yé », puis « lo ».",""],
 ["purple","« Peur-pol », sans rouler le « r ».",""],["eight","Comme « eït » : on ne prononce pas le « gh ».",""],["twelve","« Tw » comme dans « toi », puis « elv ».",""],
 ["juice","« Djous » : le « j » anglais se dit « dj ».",""],["chair","« Tch-ère », sans rouler le « r ».",""],["school","« Skoul » : le « ch » se dit « k ».",""],["snow","« Snô » : le « ow » se dit « ô ».","flocon"],
 ["horse","Souffle le « h » : « H-orse ».",""],["green","Un long « ii » : « griin ».",""],["tree","« tr » puis un long « ii » : « trii ».","sapin"],["sun","« Sonne » très court.","soleil"],["leaf","Un long « ii » : « liif ».","feuille"],["beaver","« Bii-ver ».","castor"]];
function qEnVocab(){const cat=pick(Object.keys(EN_VOC)),L=EN_VOC[cat],[fr,en]=tire("ENV_"+cat,L),dir=Math.random()<.6,autres=melange(L.filter(x=>x[1]!==en)).slice(0,3);
 if(dir)return {type:"choix",tag:"Vocabulary",html:`${tr("How do you say this word in English?","Comment dit-on ce mot en anglais ?")}<br><b class="motfr">${esc(fr)}</b>`,hint:"",opts:melange([en,...autres.map(x=>x[1])]),rep:en,langOpts:"en",enSay:"How do you say this word in English?",
  ok:`${fr} = ${en}`,truc:`Écoute le mot et répète-le : ${en}.`,sayAnswer:en,vis:EN_PICT[en]?`<div class="pic">${picto(EN_PICT[en])}</div>`:EN_COUL[en]?`<div class="pic sw-big">${swatch(en)}</div>`:""};
 return {type:"choix",tag:"Vocabulary",html:`${tr("What does this word mean?","Que veut dire ce mot ?")}<br><b class="moten" lang="en">${esc(en)}</b>`,hint:"",opts:melange([fr,...autres.map(x=>x[0])]),rep:fr,enSay:`What does this word mean? ${en}.`,ok:`${en} = ${fr}`,truc:"Écoute le mot et répète-le.",sayAnswer:en}}
function qEnEcoute(){const k=pick(["coul","nb","nb","mot"]);
 if(k==="coul"){const c=Object.keys(EN_COUL),en=pick(c),o=melange([en,...melange(c.filter(x=>x!==en)).slice(0,3)]);
  return {type:"choix",tag:"Listen and choose",html:tr("Listen and touch the right colour.","Écoute et touche la bonne couleur."),hint:"",opts:o,optHtml:o.map(x=>swatch(x)+`<span class="sr">${x}</span>`),rep:en,sayEn:en,autoEn:1,ok:`It was “${en}”.`,truc:"",sayAnswer:en}}
 if(k==="nb"){const n=R(11,99),o=quatre(String(n),[String(n%10*10+Math.floor(n/10)),String(n+10>99?n-10:n+10),String(n+1)],()=>String(R(11,99)));
  return {type:"choix",tag:"Listen and choose",html:tr("Listen and touch the right number.","Écoute et touche le bon nombre."),hint:"Attention : thirteen (13) et thirty (30) se ressemblent !",opts:o,rep:String(n),sayEn:enNum(n),autoEn:1,ok:`${n} = ${enNum(n)}`,truc:"Dans « thir-TEEN », on entend bien « teen » à la fin.",sayAnswer:enNum(n)}}
 const [fr,en]=pick(tousMots()),o=melange([fr,...melange(tousMots().filter(x=>x[1]!==en)).slice(0,3).map(x=>x[0])]);
 return {type:"choix",tag:"Listen and choose",html:tr("Listen. What does this word mean?","Écoute. Que veut dire ce mot ?"),hint:"",opts:o,rep:fr,sayEn:en,autoEn:1,ok:`“${en}” = ${fr}`,truc:"",sayAnswer:en}}
function qEnLire(){const [t,qs]=tire("EN_TXT2",EN_TXT2),[qe,qf,r,a]=pick(qs);
 return {type:"choix",tag:"Reading",html:`<span class="entxt" lang="en">${esc(t)}</span>${tr(qe,qf)}`,hint:"",opts:melange([r,...a]),rep:r,langOpts:"en",enSay:qe,sayEn:t,ok:`${qe} ${r}.`,truc:"Find the words of the question in the text. / Cherche les mots de la question dans le texte.",sayAnswer:r}}
function qEnParler(){const [s,f,r,a]=tire("EN_PH2",EN_PH2);return {type:"choix",tag:"Useful sentences",html:tr(s,f),hint:"",opts:melange([r,...a]),rep:r,langOpts:"en",enSay:s,ok:r,truc:"Écoute la bonne réponse et répète-la à voix haute.",sayAnswer:r}}
const GR_FR={"Which English word means “sous”?":"Quel mot anglais veut dire « sous » ?","Which English word means “où”?":"Quel mot anglais veut dire « où » ?","Which English word means “pourquoi”?":"Quel mot anglais veut dire « pourquoi » ?","Choose the correct question.":"Choisis la bonne question."};
function qEnGram(){const [s,r,a,t]=tire("EN_GR",EN_GR);const fr=false;if(!s.includes("___"))return {type:"choix",tag:"Grammar",html:tr(s,GR_FR[s]||""),hint:"",opts:melange([r,...a]),rep:r,langOpts:"en",enSay:s,ok:r,truc:t,sayAnswer:r};
 return {type:"choix",tag:"Grammar",html:fr?esc(s):`${tr("Choose the right word.","Choisis le bon mot.")}<br><span lang="en" class="moten">${esc(s).replace("___",'<span class="blank">?</span>')}</span>`,hint:"",opts:melange([r,...a]),rep:r,langOpts:"en",enSay:fr?"":"Choose the right word. "+s.replace("___","blank"),ok:s.includes("___")?s.replace("___",r):r,truc:t,sayAnswer:s.includes("___")?s.replace("___",r):r}}
function qEnOrdre(){const ph=pick(EN_ORD),mots=ph.replace(/ ([?!])/g," $1").split(" ");let m;do{m=melange(mots)}while(m.join(" ")===mots.join(" "));
 return {type:"ordre",tag:"Sentence scramble",html:tr("Put the words in the right order.","Remets les mots dans le bon ordre."),hint:"",items:m,rep:mots,ok:ph,sayEn:ph,enSay:"Put the words in the right order.",truc:"Subject + verb + the rest. / Sujet + verbe + complément.",lourd:1,sayAnswer:ph}}
function qEnEpel(){const w=tire("EN_SPELL",EN_SPELL);return {type:"dictee",lang:"en",tag:"Spelling",html:tr("Listen and write the word.","Écoute et écris le mot."),hint:"",mot:w,say:`${w}. ${w}.`,ok:w,truc:"Spell the word in your head. / Épelle le mot dans ta tête.",lourd:1}}
function qEnPaires(){const cat=pick(Object.keys(EN_VOC)),ps=melange(EN_VOC[cat]).slice(0,4);
 return {type:"paires",tag:"Match it!",html:tr("Match each French word with its English word.","Associe chaque mot français à son mot anglais."),hint:"",pairs:ps,ok:ps.map(p=>`${p[0]} = ${p[1]}`).join(" · "),truc:"Say each pair out loud. / Dis chaque paire à voix haute.",lourd:1}}
function qEnDire(){const [w,conseil,ill]=tire("EN_DIRE",EN_DIRE);
 return {type:"prononce",tag:"Say it!",html:tr("Listen, then say the word out loud.","Écoute, puis dis le mot à voix haute."),hint:"",mot:w,conseil,ill,ok:w,truc:conseil,sayAnswer:w,lourd:1}}
const MIC=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
const normEn=s=>String(s).toLowerCase().replace(/[^a-z ]/g," ").replace(/\s+/g," ").trim();
CORPS3.prononce=(q,z)=>{let essais=0,fini=false;
 z.innerHTML=`<div class="motcarte">${q.ill?`<div class="pic">${picto(q.ill)}</div>`:""}<p class="motgros" lang="en">${esc(q.mot)}</p><p class="conseil"><b>Astuce :</b> ${esc(q.conseil)}</p>
 <div class="row"><button type="button" class="go" id="pl1">${HP} Listen</button><button type="button" class="ghost" id="pl2">Slowly</button></div></div>
 <div id="prz" class="prz"></div><p class="hint" id="prm" aria-live="polite"></p>`;
 const ecoute=()=>dire(q.mot,{lang:"en"}),lent=()=>dire(q.mot,{lang:"en",lent:1});$("pl1").onclick=ecoute;$("pl2").onclick=lent;setTimeout(ecoute,300);
 const prz=$("prz"),msg=t=>{$("prm").textContent=t};
 const fin=(j,extra)=>{if(fini)return;fini=true;termine(j,extra)};
 if(DICTA){prz.innerHTML=`<button type="button" class="go micb" id="mic">${MIC} Say it!</button><p class="entendu" id="ent"></p>`;let texte="";
  DICTA.onFinal(({text})=>{texte+=" "+text});DICTA.onPartial(({text})=>{const e=$("ent");if(e)e.textContent="« "+text+" »"});
  $("mic").onclick=()=>{if(fini)return;texte="";$("ent").textContent="";$("mic").classList.add("ecoute");msg("Je t'écoute… dis le mot, puis attends un instant.");
   DICTA.start({language:"en-US"}).catch(e=>{$("mic").classList.remove("ecoute");msg("Le micro n'est pas disponible : répète le mot à voix haute, puis touche le bouton ci-dessous.");DICTA=null;
    prz.innerHTML="";autoEval(prz,j=>fin(j,""),"As-tu répété le mot comme dans l'exemple ?")});
   setTimeout(async()=>{try{await DICTA?.stop()}catch(e){}$("mic")?.classList.remove("ecoute");const h=normEn(texte),cible=normEn(q.mot);if(!h){msg("Je n'ai rien entendu. Réessaie, un peu plus fort !");return}
    $("ent").textContent=`J'ai entendu : « ${texte.trim()} »`;if(h.includes(cible)){bip([[660,.1],[880,.15]]);fin(true,`Excellent ! Ta prononciation de « ${q.mot} » est claire.`)}
    else{essais++;if(essais>=3)fin(false,`Continue de t'entraîner : écoute le modèle lentement et répète-le.`);else msg(`Presque ! Écoute encore le modèle et réessaie (essai ${essais+1} sur 3).`)}},3200)}}
 else if(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder&&!window.claude){prz.innerHTML=`<button type="button" class="go micb" id="rec">${MIC} Record me</button><audio id="aud" controls hidden></audio>`;
  $("rec").onclick=async()=>{try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),mr=new MediaRecorder(st),morceaux=[];mr.ondataavailable=e=>morceaux.push(e.data);
   mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());const a=$("aud");a.src=URL.createObjectURL(new Blob(morceaux));a.hidden=false;$("rec").classList.remove("ecoute");msg("Écoute ta voix, puis le modèle. Est-ce pareil ?");
    if(!prz.querySelector(".auto"))autoEval(prz,j=>fin(j,""),"Ta prononciation ressemble-t-elle au modèle ?")};
   mr.start();$("rec").classList.add("ecoute");msg("J'enregistre pendant 3 secondes… dis le mot !");setTimeout(()=>mr.state!=="inactive"&&mr.stop(),3000)}
   catch(e){msg("Le micro n'est pas autorisé : répète le mot à voix haute.");if(!prz.querySelector(".auto"))autoEval(prz,j=>fin(j,""),"As-tu répété le mot comme dans l'exemple ?")}}}
 else autoEval(prz,j=>fin(j,""),"Répète le mot à voix haute trois fois. L'as-tu bien prononcé ?")};

/* =====================================================================
   PERSONNAGES — Pistache le castor et Lumi la chouette
   ===================================================================== */
const PERSO={
 pistache:()=>`<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="114" rx="34" ry="5" fill="#000" opacity=".12"/>
  <g class="queue"><ellipse cx="88" cy="96" rx="22" ry="10" transform="rotate(-25 88 96)" fill="#5a3418"/><path d="M76 92l20-8M80 100l20-8M84 86l6 14M94 82l6 14" stroke="#3b2210" stroke-width="1.5"/></g>
  <ellipse cx="58" cy="84" rx="30" ry="28" fill="#9a5b2a"/><ellipse cx="58" cy="90" rx="19" ry="18" fill="#e9c08f"/>
  <circle cx="58" cy="46" r="27" fill="#a8652f"/><circle cx="37" cy="26" r="8" fill="#7a4520"/><circle cx="79" cy="26" r="8" fill="#7a4520"/><circle cx="37" cy="26" r="4" fill="#e9a77a"/><circle cx="79" cy="26" r="4" fill="#e9a77a"/>
  <ellipse cx="58" cy="56" rx="15" ry="11" fill="#e9c08f"/>
  <g class="yeux"><circle cx="47" cy="42" r="6" fill="#fff"/><circle cx="69" cy="42" r="6" fill="#fff"/><circle cx="48" cy="43" r="3.5" fill="#1d140c"/><circle cx="70" cy="43" r="3.5" fill="#1d140c"/><circle cx="49" cy="41.5" r="1.2" fill="#fff"/><circle cx="71" cy="41.5" r="1.2" fill="#fff"/></g>
  <circle cx="40" cy="53" r="4" fill="#f28b82" opacity=".7"/><circle cx="76" cy="53" r="4" fill="#f28b82" opacity=".7"/>
  <ellipse cx="58" cy="51" rx="5" ry="3.5" fill="#3b2210"/><path d="M52 58q6 5 12 0" stroke="#3b2210" stroke-width="2" fill="none" stroke-linecap="round"/>
  <rect x="54" y="60" width="4" height="6" rx="1" fill="#fff"/><rect x="58.5" y="60" width="4" height="6" rx="1" fill="#fff"/>
  <path d="M34 68q24 10 48 0v8q-24 10-48 0z" fill="#2e8b57"/><path d="M70 72l6 16 6-4-4-14z" fill="#2e8b57"/><path d="M36 71q22 8 44 0" stroke="#fff" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
  <ellipse cx="34" cy="96" rx="7" ry="9" fill="#9a5b2a"/><ellipse cx="82" cy="96" rx="7" ry="9" fill="#9a5b2a"/></svg>`,
 lumi:()=>`<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="114" rx="30" ry="5" fill="#000" opacity=".12"/>
  <ellipse cx="60" cy="76" rx="34" ry="36" fill="#fbfbf8" stroke="#d9d9d0" stroke-width="2"/>
  <g class="aile"><path d="M27 72q-10 18 4 32 6-14 4-30z" fill="#ecece4" stroke="#d0d0c6" stroke-width="1.5"/></g><path d="M93 72q10 18-4 32-6-14-4-30z" fill="#ecece4" stroke="#d0d0c6" stroke-width="1.5"/>
  ${[[48,92],[64,98],[72,86],[52,104],[40,84],[78,100]].map(([x,y])=>`<path d="M${x-3} ${y}l3 2 3-2" stroke="#9a9a8e" stroke-width="1.5" fill="none"/>`).join("")}
  <g class="yeux"><circle cx="46" cy="56" r="12" fill="#fff" stroke="#e2e2d8"/><circle cx="74" cy="56" r="12" fill="#fff" stroke="#e2e2d8"/><circle cx="46" cy="56" r="8" fill="#f5c518"/><circle cx="74" cy="56" r="8" fill="#f5c518"/><circle cx="46" cy="57" r="4.5" fill="#1d140c"/><circle cx="74" cy="57" r="4.5" fill="#1d140c"/><circle cx="48" cy="54" r="1.6" fill="#fff"/><circle cx="76" cy="54" r="1.6" fill="#fff"/></g>
  <path d="M56 66l4 7 4-7z" fill="#3b3b3b"/><circle cx="36" cy="70" r="4" fill="#f9a8c0" opacity=".7"/><circle cx="84" cy="70" r="4" fill="#f9a8c0" opacity=".7"/>
  <path d="M40 30q20-14 40 0" stroke="#d9d9d0" stroke-width="3" fill="none"/><path d="M42 98q18 10 36 0" stroke="#e05f8a" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M50 112l4-6M60 113v-7M70 112l-4-6" stroke="#f0a030" stroke-width="3" stroke-linecap="round"/></svg>`};
const BULLES={bravo:["Super ! Tu progresses vite !","Bravo, c'est exact !","Wow, tu es en feu !","Magnifique, continue comme ça !","Excellent travail !"],
 oups:["Pas grave ! On apprend en se trompant.","Presque ! Regarde l'explication, tu vas l'avoir.","Courage, tu y es presque !","Une erreur, c'est une occasion d'apprendre !"],
 accueil:["Bonjour {n} ! Que veux-tu explorer aujourd'hui ?","Salut {n} ! Envie d'une nouvelle aventure ?","Coucou {n} ! On joue ensemble ?","Bienvenue {n} ! Ton parcours t'attend."]};
const persoHTML=(nom,humeur,txt,taille="")=>`<div class="perso ${humeur} ${taille}"><div class="persoimg">${PERSO[nom]()}</div>${txt?`<div class="bulle">${esc(txt)}</div>`:""}</div>`;
const quelPerso=()=>((S.parties||0)%2?"lumi":"pistache");
function anime(){const s=$("stage");if(!s)return;s.classList.remove("entre");void s.offsetWidth;s.classList.add("entre")}

/* =====================================================================
   MON PARCOURS — un sentier qui montre les progrès
   ===================================================================== */
const jour=(d=new Date())=>d.toISOString().slice(0,10);
function noteJour(n=1){S.hist=S.hist||{};const k=jour();S.hist[k]=(S.hist[k]||0)+n;const ks=Object.keys(S.hist).sort();if(ks.length>120)delete S.hist[ks[0]]}
function statsHist(){const h=S.hist||{},auj=new Date();let sem=0,avant=0,serieJ=0;const jours=[];
 for(let i=0;i<14;i++){const d=new Date(auj);d.setDate(auj.getDate()-i);const v=h[jour(d)]||0;jours.unshift([d,v]);if(i<7)sem+=v;else avant+=v}
 for(let i=0;i<120;i++){const d=new Date(auj);d.setDate(auj.getDate()-i);if(h[jour(d)])serieJ++;else if(i>0)break}
 return {sem,avant,serieJ,jours}}
function parcours(){partie=null;stopTick();const i=niveau(S.points),max=NIV.length-1;
 const bas=NIV[i][0],haut=NIV[i+1]?NIV[i+1][0]:bas+1000,pctNiv=Math.min(1,(S.points-bas)/(haut-bas)),pos=Math.min(1,(i+pctNiv)/max);
 const W=340,H=760,pts=NIV.map((n,k)=>{const t=k/max;return [k%2?250:90,H-60-t*(H-130)]});
 let d=`M${pts[0][0]} ${pts[0][1]}`;for(let k=1;k<pts.length;k++){const [x0,y0]=pts[k-1],[x1,y1]=pts[k],my=(y0+y1)/2;d+=` C${x0} ${my} ${x1} ${my} ${x1} ${y1}`}
 const {sem,avant,serieJ,jours}=statsHist(),diff=sem-avant,mxj=Math.max(1,...jours.map(j=>j[1]));
 const msgP=sem===0?"Joue quelques questions aujourd'hui pour faire avancer ton parcours !":diff>0?`Bravo ! Cette semaine, tu as réussi ${diff} question${diff>1?"s":""} de plus que la semaine dernière.`:`Cette semaine : ${sem} bonnes réponses. Continue, chaque question te fait avancer !`;
 const deco=[[30,120,"sapin"],[300,250,"sapin"],[40,420,"sapin"],[305,560,"feuille"],[28,640,"flocon"],[300,90,"soleil"]];
 $("stage").innerHTML=`<div class="phead"><h2>Mon parcours</h2><button class="ghost small" id="menu">Menu</button></div>
 ${persoHTML(quelPerso(),"joie",msgP)}
 <div class="pgrid"><div class="sentier"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Sentier des niveaux : niveau ${i+1} sur ${NIV.length}">
  <defs><linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe8f7"/><stop offset="1" stop-color="#eaf5df"/></linearGradient></defs>
  <rect width="${W}" height="${H}" rx="22" fill="url(#ciel)"/>
  ${deco.map(([x,y,k])=>`<g transform="translate(${x-18} ${y-18}) scale(.36)" opacity=".85">${PICTO[k]}</g>`).join("")}
  <path d="${d}" fill="none" stroke="#d9c7a3" stroke-width="22" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round" opacity=".8"/>
  <path class="trace" d="${d}" pathLength="100" fill="none" stroke="var(--sirop)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(pos*100).toFixed(1)} 200"/>
  ${pts.map(([x,y],k)=>{const fait=k<=i;return `<g><circle cx="${x}" cy="${y}" r="20" fill="${fait?"#e09a12":"#fff"}" stroke="${fait?"#a96b00":"#c9b38a"}" stroke-width="4"/>
   ${fait?`<path d="M${x} ${y-9}l2.6 5.6 6.1.7-4.5 4.2 1.2 6L${x} ${y+5.5}l-5.4 3 1.2-6-4.5-4.2 6.1-.7z" fill="#fff"/>`:`<text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="800" fill="#a08a60" font-family="Nunito,sans-serif">${k+1}</text>`}
   <text x="${k%2?x-30:x+30}" y="${y+4}" text-anchor="${k%2?"end":"start"}" font-size="14" font-weight="800" fill="#2a1c10" stroke="#fffaf0" stroke-width="4" paint-order="stroke" font-family="Nunito,sans-serif">${esc(NIV[k][1])}</text>
   <text x="${k%2?x-30:x+30}" y="${y+20}" text-anchor="${k%2?"end":"start"}" font-size="11" fill="#5a4a38" stroke="#fffaf0" stroke-width="3" paint-order="stroke" font-family="Nunito,sans-serif">${N(NIV[k][0])} pts</text></g>`}).join("")}
  <g class="marqueur" id="marq"><g transform="translate(-26 -52) scale(.44)">${PERSO[quelPerso()]()}</g></g>
 </svg></div>
 <div class="pstats">
  <div class="pcard pgros"><b>${N(S.points)}</b><span>points de sirop</span><i class="pbar"><span style="width:${(pctNiv*100).toFixed(0)}%"></span></i><small>${NIV[i+1]?`Encore ${N(haut-S.points)} points pour « ${esc(NIV[i+1][1])} »`:"Niveau maximum !"}</small></div>
  <div class="pcard"><b>${sem}</b><span>bonnes réponses cette semaine</span><small class="${diff>0?"up":""}">${diff>0?"▲ +"+diff:diff<0?"▼ "+diff:"="} par rapport à la semaine dernière</small></div>
  <div class="pcard"><b>${serieJ}</b><span>jour${serieJ>1?"s":""} de jeu d'affilée</span></div>
  <div class="pcard"><b>${S.badges.length}/${BADGES.length}</b><span>badges gagnés</span></div>
  <div class="pcard"><b>${S.record||0}</b><span>meilleure série de bonnes réponses</span></div>
  <div class="pcard wide"><span>Les 14 derniers jours</span><div class="histo">${jours.map(([dd,v])=>`<i title="${dd.toLocaleDateString("fr-CA")} : ${v}" style="height:${Math.max(4,v/mxj*100)}%"></i>`).join("")}</div></div>
  <div class="pcard wide"><span>Par matière</span>${Object.keys(MAT).map(m=>`<div class="pmat" style="--c:${MAT[m][1]}"><em>${MAT[m][0]}</em><i class="pbar"><span style="width:${Math.min(100,(S.bons2[m]||0)/40*100)}%"></span></i><b>${S.bons2[m]||0}</b></div>`).join("")}</div>
 </div></div>`;
 $("menu").onclick=accueil;anime();
 requestAnimationFrame(()=>{const p=$("stage").querySelector(".trace");const m=$("marq");if(!p||!m)return;const L=p.getTotalLength(),pt=p.getPointAtLength(L*pos);m.setAttribute("transform",`translate(${pt.x} ${pt.y})`);
  const s=$("stage").querySelector(".sentier");if(s)s.scrollTop=Math.max(0,pt.y-200)})}

/* =====================================================================
   INTERNET SÉCURISÉ — sites éducatifs approuvés, vérifiés avant l'ouverture
   ===================================================================== */
const SITES=[
 {d:"fr.vikidia.org",n:"Vikidia",t:"Encyclopédie écrite pour les 8 à 13 ans, sans publicité.",m:["fr","hi","sc"],u:"https://fr.vikidia.org"},
 {d:"alloprof.qc.ca",n:"Alloprof",t:"Aide aux devoirs gratuite du Québec, conforme au programme, sans publicité.",m:["fr","ma","sc","hi","en"],u:"https://www.alloprof.qc.ca"},
 {d:"khanacademy.org",n:"Khan Academy",t:"Organisme sans but lucratif : exercices de mathématiques, sans publicité.",m:["ma"],u:"https://fr.khanacademy.org"},
 {d:"vitrinelinguistique.oqlf.gouv.qc.ca",n:"Vitrine linguistique (OQLF)",t:"Office québécois de la langue française : grammaire et orthographe.",m:["fr"],u:"https://vitrinelinguistique.oqlf.gouv.qc.ca"},
 {d:"thecanadianencyclopedia.ca",n:"L'Encyclopédie canadienne",t:"Histoire du Canada et du Québec.",m:["hi"],u:"https://www.thecanadianencyclopedia.ca/fr"},
 {d:"museedelhistoire.ca",n:"Musée canadien de l'histoire",t:"Musée national : histoire et peuples autochtones.",m:["hi"],u:"https://www.museedelhistoire.ca"},
 {d:"banq.qc.ca",n:"BAnQ",t:"Bibliothèque et Archives nationales du Québec.",m:["hi","fr"],u:"https://www.banq.qc.ca"},
 {d:"espacepourlavie.ca",n:"Espace pour la vie",t:"Biodôme, Insectarium, Jardin botanique et Planétarium de Montréal.",m:["sc"],u:"https://espacepourlavie.ca"},
 {d:"asc-csa.gc.ca",n:"Agence spatiale canadienne",t:"L'espace, les planètes et les astronautes, pour les jeunes.",m:["sc"],u:"https://www.asc-csa.gc.ca/fra/"},
 {d:"spaceplace.nasa.gov",n:"NASA Space Place",t:"L'espace expliqué aux enfants (en anglais), sans publicité.",m:["sc","en"],u:"https://spaceplace.nasa.gov"},
 {d:"learnenglishkids.britishcouncil.org",n:"LearnEnglish Kids (British Council)",t:"Chansons, histoires et jeux pour apprendre l'anglais.",m:["en"],u:"https://learnenglishkids.britishcouncil.org"},
 {d:"simple.wikipedia.org",n:"Simple English Wikipedia",t:"Encyclopédie en anglais simple, sans publicité.",m:["en"],u:"https://simple.wikipedia.org"},
 {d:"fr.wikipedia.org",n:"Wikipédia",t:"Encyclopédie libre, sans publicité (pour les grands).",m:[],u:"https://fr.wikipedia.org"},
 {d:"quebec.ca",n:"Québec.ca — Programme de formation",t:"Programme officiel de l'école québécoise.",m:[],u:"https://www.quebec.ca/education/prescolaire-primaire-et-secondaire/programmes-formations-evaluation/programme-formation-ecole-quebecoise"}];
function verifieURL(u){let x;try{x=new URL(u)}catch(e){return {ok:false,checks:[["Adresse valide",false]]}}
 const s=SITES.find(s=>x.hostname===s.d||x.hostname.endsWith("."+s.d));
 const checks=[["Connexion chiffrée et sécurisée (HTTPS)",x.protocol==="https:"],[s?`Site éducatif approuvé : ${s.n}`:`Site absent de la liste approuvée (${x.hostname})`,!!s],
  ["Adresse sans identifiant ni port caché",!x.username&&!x.password&&!x.port],["Aucune donnée personnelle envoyée (pas de prénom, pas de résultats)",!/lynda|nom=|name=/i.test(x.search)]];
 return {ok:checks.every(c=>c[1]),checks,site:s,url:x.href}}
function ouvreSur(u){const v=verifieURL(u),dl=$("dsite");if(!dl)return;if(!v.ok){let h=u;try{h=new URL(u).hostname}catch(e){}journal("Site refusé",`tentative d'ouverture d'une adresse non approuvée (${h})`)}
 $("dsite-c").innerHTML=`<h2 style="font-size:26px">${v.ok?"Site vérifié":"Site bloqué"}</h2>
 <ul class="checks">${v.checks.map(([t,ok],k)=>`<li class="${ok?"ok":"no"}" style="animation-delay:${k*.18}s"><span>${ok?"✓":"✕"}</span>${esc(t)}</li>`).join("")}</ul>
 ${v.site?`<p class="hint">${esc(v.site.t)}</p>`:""}
 ${v.ok?`<p class="hint">Le site s'ouvrira dans un nouvel onglet. Demande à un adulte si tu as un doute.</p><div class="row left"><a class="go lienok" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Ouvrir le site</a><button type="button" class="ghost" id="dsite-x">Annuler</button></div>`:`<p class="hint">Par sécurité, le jeu ouvre seulement les sites de sa liste approuvée.</p><div class="row left"><button type="button" class="go" id="dsite-x">Fermer</button></div>`}`;
 $("dsite-x").onclick=()=>dl.close();dl.querySelector(".lienok")?.addEventListener("click",()=>setTimeout(()=>dl.close(),100));dl.showModal()}
const SAVOIR={maisonLongue:"Maison longue",village:"Iroquoiens",troisSoeurs:"Trois Sœurs",canot:"Canot",castor:"Castor",navire:"Navire",raquettes:"Raquette à neige",poterie:"Poterie",chapelle:"Nouvelle-France",habitation:"Samuel de Champlain",traite:"Traite des fourrures",seigneurie:"Régime seigneurial",plante:"Plante",eau:"Cycle de l'eau",circuit:"Circuit électrique",espace:"Système solaire"};
const lienSavoir=q=>{const t=q.illu&&SAVOIR[q.illu];if(t)return `https://fr.vikidia.org/w/index.php?search=${encodeURIComponent(t)}`;
 const s=SITES.find(x=>x.m.includes(q.mat));return s?s.u:null};
async function cherche(terme,lang){const t=String(terme).trim().slice(0,60);if(!t)return null;const tt=encodeURIComponent(t.replace(/ /g,"_"));
 const essais=lang==="en"?[`https://simple.wikipedia.org/api/rest_v1/page/summary/${tt}`]:
  [`https://fr.vikidia.org/w/api.php?action=query&format=json&origin=*&prop=extracts&exintro=1&explaintext=1&redirects=1&titles=${encodeURIComponent(t)}`,`https://fr.wikipedia.org/api/rest_v1/page/summary/${tt}`];
 for(const u of essais){if(!verifieURL(u).ok)continue;try{const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),8000);
  const r=await fetch(u,{signal:ctl.signal,credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",mode:"cors"});clearTimeout(tm);if(!r.ok)continue;const j=await r.json();let texte="",titre=t,lien="";
  if(j&&j.query&&j.query.pages){const p=Object.values(j.query.pages)[0];if(p&&p.extract){texte=p.extract;titre=p.title;lien="https://fr.vikidia.org/wiki/"+encodeURIComponent(String(p.title).replace(/ /g,"_"))}}
  else if(j&&j.extract&&j.type!=="disambiguation"){texte=j.extract;titre=j.title;lien=j.content_urls?.desktop?.page||""}
  if(texte)return {texte:String(texte).slice(0,1400),titre:String(titre),lien:verifieURL(lien).ok?lien:"",source:new URL(u).hostname}}catch(e){}}
 return null}
/* Mention de licence obligatoire pour les extraits (CC BY-SA) */
SITES.push({d:"creativecommons.org",n:"Creative Commons",t:"Textes des licences libres.",m:[],u:"https://creativecommons.org"});
function licTexte(r){const vik=/vikidia/.test(r.source),ver=vik?"3.0":"4.0",nom=vik?"Vikidia":r.source.startsWith("simple")?"Simple English Wikipedia":"Wikipédia",
 url=`https://creativecommons.org/licenses/by-sa/${ver}/deed.fr`;
 return `Extrait de l'article « ${esc(r.titre)} » de ${nom}, écrit par ses contributeurs bénévoles (la liste des auteurs se trouve dans l'historique de l'article). Texte sous licence <button type="button" class="lienlic" data-lic="${url}">CC BY-SA ${ver}</button>, affiché sans modification sauf qu'il peut être raccourci.`}
function biblio(){partie=null;stopTick();const tab=MAT[S.tab]?S.tab:"fr";
 $("stage").innerHTML=`<div class="phead"><h2>Ma bibliothèque</h2><button class="ghost small" id="menu">Menu</button></div>
 ${persoHTML("lumi","idle","Ici, tu peux chercher des informations. Je vérifie chaque site avant de l'ouvrir !")}
 <form class="cherche" id="fch"><label for="qch" class="zonelab">Cherche un mot dans l'encyclopédie</label><div class="row left" style="margin:0"><input id="qch" maxlength="60" autocomplete="off" placeholder="Ex. : castor, Jacques Cartier, volcan"><select id="lch" aria-label="Langue"><option value="fr">Français</option><option value="en"${tab==="en"?" selected":""}>English</option></select><button class="go" type="submit">Chercher</button></div></form>
 <div id="rch" aria-live="polite"></div>
 <h3 style="margin:18px 0 8px">Sites éducatifs approuvés</h3><div class="sites">${SITES.filter(s=>s.m.length).map((s,k)=>`<button type="button" class="site" data-s="${k}"><b>${esc(s.n)}</b><span>${esc(s.t)}</span><em>${s.m.map(m=>MAT[m]?.[0]).filter(Boolean).join(" · ")}</em></button>`).join("")}</div>`;
 $("menu").onclick=accueil;anime();
 $("stage").querySelectorAll(".site").forEach(b=>b.onclick=()=>ouvreSur(SITES.filter(s=>s.m.length)[+b.dataset.s].u));
 $("fch").onsubmit=async e=>{e.preventDefault();if(!S.enLigne){$("rch").innerHTML=`<p class="hint">La recherche en ligne est désactivée pour protéger ta vie privée. Un adulte peut l'activer dans les Réglages.</p>`;return}const t=$("qch").value.trim(),lang=$("lch").value;if(!t)return;const z=$("rch");z.innerHTML=`<p class="hint">Recherche sécurisée en cours…</p>`;
  const r=await cherche(t,lang);
  if(r){z.innerHTML=`<article class="fiche"><h3>${esc(r.titre)}</h3><p></p><p class="hint lic">${licTexte(r)}</p>${r.lien?`<button type="button" class="ghost small" id="fsrc">Lire l'article complet</button>`:""}</article>`;z.querySelector(".fiche p").textContent=r.texte;if(r.lien)$("fsrc").onclick=()=>ouvreSur(r.lien);z.querySelectorAll("[data-lic]").forEach(b=>b.onclick=()=>ouvreSur(b.dataset.lic))}
  else{const u=lang==="en"?`https://simple.wikipedia.org/w/index.php?search=${encodeURIComponent(t)}`:`https://fr.vikidia.org/w/index.php?search=${encodeURIComponent(t)}`;
   z.innerHTML=`<p class="hint">Je ne peux pas afficher le résultat directement ici. Tu peux ouvrir la recherche sur ${lang==="en"?"Simple English Wikipedia":"Vikidia"}, un site vérifié.</p><button type="button" class="go" id="fouv">Ouvrir la recherche</button>`;$("fouv").onclick=()=>ouvreSur(u)}}}

/* ---------- Questions de la semaine (renouvellement périodique) ---------- */
const SEMAINE=7*864e5;
const aRenouveler=m=>!!SAMPLE&&(Date.now()-((S.lastGen||{})[m]||0)>SEMAINE);


/* =====================================================================
   CONJUGAISON — tableau complet à remplir (tous les pronoms)
   ===================================================================== */
const voyelle=f=>/^[aeéèêiouhy]/i.test(f);
function qConjTable(){const tps=Object.keys(TEMPS).filter(t=>S.temps[t]),t=pick(tps.length?tps:["pr"]),v=tire("CONJV",Object.keys(V)),etre=t==="pc"&&V[v][5];
 const lignes=[0,1,2,3,4,5].map(p=>{let f=[forme(v,t,p,PRON[p][0])];
  if(etre){const base=ETRE[p]+" "+V[v][4];f=p===2?[base,base+"e"]:p===5?[base+"s",base+"es"]:p===3?[base+"s",base+"es"]:p===4?[base+"s",base+"es",base,base+"e"]:[base,base+"e"]}
  const lbl=p===0?(voyelle(f[0])?"j'":"je"):p===2?"il / elle / on":p===5?"ils / elles":PRON[p][0];return {lbl,f}});
 return {type:"conjtab",tag:TEMPS[t][0],t,v,html:`Conjugue le verbe <b>${esc(v)}</b> ${({pr:"à l'",im:"à l'",fu:"au ",cd:"au ",pc:"au "})[t]}<b>${esc(TEMPS[t][0].toLowerCase())}</b>.`,
  hint:"Écris le verbe conjugué au complet à côté de chaque pronom.",lignes,ok:lignes.map(l=>`${l.lbl} ${l.f[0]}`).join(" · "),truc:TRUCS[t]+(etre?" Avec être, le participe s'accorde : elle est allée, ils sont allés.":""),lourd:1}}
const normC=s=>String(s).toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g," ").trim().replace(/^(je |j'|tu |il\/elle\/on |il\/elle |il |elle |on |nous |vous |ils\/elles |ils |elles )/,"").trim();
CORPS3.conjtab=(q,z)=>{let dernier=null;
 z.innerHTML=`<table class="ctab"><thead><tr><th>Personne</th><th>${esc(q.v)} — ${esc(q.tag.toLowerCase())}</th></tr></thead><tbody>${q.lignes.map((l,i)=>`<tr><th scope="row">${esc(l.lbl)}</th><td><input class="cin" id="cin${i}" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" lang="fr" aria-label="${esc(l.lbl)} ${esc(q.v)}"><span class="ccor"></span></td></tr>`).join("")}</tbody></table>
 <div class="accents" id="cacc" aria-label="Lettres accentuées">${TOUCHES.map(c=>`<button type="button" tabindex="-1" data-c="${c}">${c}</button>`).join("")}</div>
 <div class="row left"><button type="button" class="go" id="cok">Vérifier</button><button type="button" class="ghost" id="cind">Un indice</button></div><p class="hint" id="cmsg" aria-live="polite"></p>`;
 const ins=[...z.querySelectorAll(".cin")];ins.forEach((inp,i)=>{inp.onfocus=()=>dernier=inp;inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();if(ins[i+1])ins[i+1].focus();else $("cok").click()}}});
 setTimeout(()=>ins[0].focus({preventScroll:true}),60);
 z.querySelectorAll("#cacc button").forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const t=dernier||ins[0];if(t.disabled)return;const s=t.selectionStart??t.value.length,e=t.selectionEnd??s;t.setRangeText(b.dataset.c,s,e,"end");t.focus()}});
 $("cind").onclick=()=>{$("cmsg").textContent="Indice : "+q.truc};
 $("cok").onclick=()=>{if(verrou)return;if(ins.some(i=>!i.value.trim())){$("cmsg").textContent="Remplis toutes les lignes du tableau avant de vérifier.";(ins.find(i=>!i.value.trim())).focus();return}
  let bons=0,accents=0;ins.forEach((inp,i)=>{const v=normC(inp.value),L=q.lignes[i],ok=L.f.includes(v);if(ok)bons++;else if(L.f.some(f=>sansAcc(f)===sansAcc(v)))accents++;
   inp.classList.add(ok?"good":"bad");inp.disabled=true;if(!ok)inp.parentNode.querySelector(".ccor").textContent="→ "+L.f[0]});
  $("cok").remove();$("cind").remove();termine(bons===6,bons===6?"Tout le tableau est juste !":`${bons} ligne${bons>1?"s":""} sur 6 réussie${bons>1?"s":""}.${accents?" Attention aux accents !":""}`)}};

/* =====================================================================
   CONJUGUE ! — choix du verbe (1er groupe ou libre) et du temps
   ===================================================================== */
const VERBES1=[["aimer","chanter","danser","jouer","parler","regarder","écouter","marcher","dessiner","travailler","sauter","crier","oublier","étudier","arriver","entrer","tomber","rester"],
 ["manger","nager","ranger","commencer","avancer","lancer","appeler","jeter","acheter","lever","promener","préférer","répéter","payer","nettoyer","essuyer","envoyer"]];
const ETRE1=["arriver","entrer","rentrer","rester","tomber","retomber","retourner","monter","remonter"];
const DOUBLE1=["épeler","renouveler","ficeler","étiqueter","feuilleter","cacheter","chanceler","étinceler","ruisseler","niveler","projeter"];
const CONS1="[bcdfghjklmnpqrstvwxz]";
/* Analyse un verbe du 1er groupe : radicaux, particularités, formes acceptées */
function conj1(brut){let inf=String(brut||"").toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g," ").trim();
 if(!inf)return {err:"Choisis un verbe ou écris-en un."};
 if(/^(se |s')/.test(inf))return {err:"Écris le verbe sans « se » (exemple : laver au lieu de se laver)."};
 if(inf.length>25||!/^[a-zàâäçéèêëîïôöûùüÿœæ-]+$/.test(inf))return {err:"Écris un seul verbe, avec des lettres seulement."};
 if(inf==="aller")return {err:"« Aller » se termine par -er, mais c'est un verbe irrégulier (3e groupe). Tu le trouveras dans « Au hasard (tous les verbes) »."};
 if(!/er$/.test(inf)||inf.length<4)return {err:"Un verbe du 1er groupe se termine par -er (exemple : chanter)."};
 const r=inf.slice(0,-2),fam=/(^|[^a-z])(re)?(appel|jet)$/.test(r)||/^(r?appel|r?ejet|jet|appel|projet|interpel)$/.test(r);
 let muet=[r],fut=[inf],part=[],mE=r.match(new RegExp("e("+CONS1+")$")),mEacc=r.match(new RegExp("é("+CONS1+"|ch|gn|gl|gr|tr|br|cr|vr|pl|bl|gu|qu|cl|dr|fl|fr|pr)$"));
 if(/(o|u)y$/.test(r)){muet=[r.slice(0,-1)+"i"];fut=[inf==="envoyer"||inf==="renvoyer"?r.slice(0,-2)+"err":r.slice(0,-1)+"ier"];part.push("Avec -oyer et -uyer, le y devient i devant un e muet : je nettoie, j'essuierai.")}
 else if(/ay$/.test(r)){muet=[r.slice(0,-1)+"i",r];fut=[r.slice(0,-1)+"ier",inf];part.push("Avec -ayer, on peut écrire i ou y devant un e muet : je paie ou je paye.")}
 else if(mE){const c=mE[1],av=r.slice(0,-2),dbl=av+"e"+c+c,acc=av+"è"+c;
  if(c==="l"||c==="t"){if(fam){muet=[dbl];fut=[dbl+"er"];part.push("On double la consonne devant un e muet : j'appelle, je jette.")}
   else if(DOUBLE1.includes(inf)){muet=[dbl,acc];fut=[dbl+"er",acc+"er"];part.push("On double la consonne devant un e muet (on accepte aussi l'accent grave).")}
   else{muet=[acc];fut=[acc+"er"];part.push(`Le e devient è devant un e muet : ${acc}e.`)}}
  else{muet=[acc];fut=[acc+"er"];part.push(`Le e devient è devant un e muet : ${acc}e.`)}}
 else if(mEacc){const i=r.lastIndexOf("é"),acc=r.slice(0,i)+"è"+r.slice(i+1);muet=[acc];fut=[inf,acc+"er"];part.push(`Le é devient è devant un e muet au présent : ${acc}e.`)}
 const g=/g$/.test(r),c=/c$/.test(r),dur=g?r+"e":c?r.slice(0,-1)+"ç":r;
 if(g)part.push("Avec -ger, on garde le e devant a et o : nous mangeons, je mangeais.");
 if(c)part.push("Avec -cer, le c devient ç devant a et o : nous commençons, je commençais.");
 const pp=r+"é",etre=ETRE1.includes(inf),u=a=>[...new Set(a)];
 const f=(t,p)=>{const mute=[0,1,2,5].includes(p);
  if(t==="pr")return u(p===3?[dur+"ons"]:p===4?[r+"ez"]:muet.map(m=>m+["e","es","e","","","ent"][p]));
  if(t==="im")return [(p===3||p===4?r:dur)+IMP[p]];
  if(t==="fu")return u(fut.map(s=>s+["ai","as","a","ons","ez","ont"][p]));
  if(t==="cd")return u(fut.map(s=>s+IMP[p]));
  if(!etre)return [AVOIR[p]+" "+pp];
  const b=ETRE[p]+" "+pp;return p===3||p===5?[b+"s",b+"es"]:p===4?[b+"s",b+"es",b,b+"e"]:[b,b+"e"]};
 return {inf,r,f,etre,part,connu:VERBES1.flat().includes(inf)||!!V[inf]}}
/* Écran de choix */
function conjChoix(){partie=null;stopTick();const d=S.conjDernier||{},tpsDef=d.tps&&d.tps.length?d.tps:Object.keys(TEMPS).filter(t=>S.temps[t]);
 const chip=(v,l,cls="")=>`<button type="button" class="cvchip ${cls}" data-v="${esc(v)}" aria-pressed="false">${esc(l)}</button>`;
 $("stage").innerHTML=`<div class="qhead"><span class="tag" style="--c:${MAT.fr[1]}">Conjugue !</span><strong>Prépare ton tableau</strong><span class="qbtns"><button class="ghost small" id="menu">Menu</button></span></div>
 <div class="cchoix"><h3><span class="cnum">1</span> Choisis ton verbe</h3>
 <div class="cvgroupe">${chip("*","Au hasard : tous les verbes","alea")}${chip("*1","Au hasard : 1er groupe","alea")}</div>
 <p class="cvlbl">Verbes réguliers en -er</p><div class="cvgroupe">${VERBES1[0].map(v=>chip(v,v)).join("")}</div>
 <p class="cvlbl">Verbes en -er avec une particularité</p><div class="cvgroupe">${VERBES1[1].map(v=>chip(v,v,"part")).join("")}</div>
 <label class="cvlibre" for="cvlibre">Ou écris toi-même un verbe en -er :</label>
 <div class="row left"><input id="cvlibre" maxlength="25" autocomplete="off" autocapitalize="off" spellcheck="false" lang="fr" placeholder="exemple : sauter"></div>
 <div class="accents" id="cvacc" aria-label="Lettres accentuées">${TOUCHES.slice(0,6).map(c=>`<button type="button" tabindex="-1" data-c="${c}">${c}</button>`).join("")}</div>
 <p class="cvinfo" id="cvinfo" aria-live="polite"></p>
 <h3><span class="cnum">2</span> Choisis le ou les temps</h3>
 <div class="cvgroupe" id="ctps">${Object.keys(TEMPS).map(t=>`<button type="button" class="cvchip tps" data-t="${t}" aria-pressed="${tpsDef.includes(t)}">${esc(TEMPS[t][0])}</button>`).join("")}</div>
 <p class="hint" id="cmsg2" aria-live="polite"></p>
 <div class="row left"><button type="button" class="go" id="cgo">C'est parti !</button></div></div>`;
 let choix=d.v||"*";const inp=$("cvlibre"),info=$("cvinfo");
 const montre=()=>{$("stage").querySelectorAll(".cvchip[data-v]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===choix&&!inp.value.trim()));
  const v=inp.value.trim()||choix;if(v==="*"){info.innerHTML="Je choisirai des verbes de tous les groupes (aimer, finir, faire, être…).";return}
  if(v==="*1"){info.innerHTML="Je choisirai des verbes en -er du 1er groupe.";return}
  if(V[v]&&!/er$/.test(v)){info.innerHTML=`<b>${esc(v)}</b> n'est pas du 1er groupe, mais je le connais : on peut le conjuguer !`;return}
  const a=conj1(v);if(a.err){info.innerHTML=`<span class="cverr">${esc(a.err)}</span>`;return}
  info.innerHTML=`<b>${esc(a.inf)}</b> → radical <b>${esc(a.r)}-</b>${a.etre?" · passé composé avec <b>être</b>":""}${a.part.length?`<br>Particularité : ${esc(a.part[0])}`:""}${a.connu?"":`<br><span class="cvnote">Je ne connais pas ce verbe : vérifie qu'il est bien écrit. Je le conjuguerai avec les règles du 1er groupe.</span>`}`};
 if(d.libre){inp.value=d.v}montre();
 $("stage").querySelectorAll(".cvchip[data-v]").forEach(b=>b.onclick=()=>{choix=b.dataset.v;inp.value="";montre();bip([[660,.04]])});
 $("stage").querySelectorAll(".cvchip[data-t]").forEach(b=>b.onclick=()=>{b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");$("cmsg2").textContent=""});
 inp.oninput=montre;inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();$("cgo").click()}};
 $("cvacc").querySelectorAll("button").forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const s=inp.selectionStart??inp.value.length,e=inp.selectionEnd??s;inp.setRangeText(b.dataset.c,s,e,"end");inp.focus();montre()}});
 $("menu").onclick=accueil;
 $("cgo").onclick=()=>{const tps=[...$("stage").querySelectorAll(".cvchip[data-t][aria-pressed=true]")].map(b=>b.dataset.t);
  if(!tps.length){$("cmsg2").textContent="Choisis au moins un temps.";return}
  const libre=!!inp.value.trim();let v=libre?inp.value.trim().toLowerCase():choix;
  if(v!=="*"&&v!=="*1"&&!(V[v]&&!/er$/.test(v))){const a=conj1(v);if(a.err){info.innerHTML=`<span class="cverr">${esc(a.err)}</span>`;inp.focus();return}v=a.inf}
  S.conjDernier={v,tps,libre};if(!S.joues.includes("conj"))S.joues.push("conj");save();
  const seul=v!=="*"&&v!=="*1";partie={jeu:"conj",n:seul?tps.length:10,i:0,bons:0,gain:0,conjCfg:{v:seul?v:null,pool:v==="*1"?VERBES1.flat():null,tps}};question()};
 anime()}
/* Tableau à remplir (remplace la version précédente) */
function qConjTable(){const cfg=partie&&partie.jeu==="conj"&&partie.conjCfg,
 tpsR=Object.keys(TEMPS).filter(t=>S.temps[t]),t=cfg?(cfg.v?cfg.tps[partie.i%cfg.tps.length]:pick(cfg.tps)):pick(tpsR.length?tpsR:["pr"]);
 let v=cfg&&cfg.v?cfg.v:cfg&&cfg.pool?tire("CONJ1",cfg.pool):tire("CONJV",Object.keys(V));
 const viaV=!!V[v]&&!(cfg&&(cfg.v||cfg.pool)&&/er$/.test(v)&&v!=="aller"),a=viaV?null:conj1(v),etre=viaV?(t==="pc"&&V[v][5]):(t==="pc"&&a.etre);
 const lignes=[0,1,2,3,4,5].map(p=>{let f;
  if(viaV){f=[forme(v,t,p,PRON[p][0])];if(etre){const base=ETRE[p]+" "+V[v][4];f=p===2?[base,base+"e"]:p===4?[base+"s",base+"es",base,base+"e"]:p===3||p===5?[base+"s",base+"es"]:[base,base+"e"]}}
  else f=a.f(t,p);
  const lbl=p===0?(voyelle(f[0])?"j'":"je"):p===2?"il / elle / on":p===5?"ils / elles":PRON[p][0];return {lbl,f}});
 const extra=a&&a.part.length?" "+a.part.join(" "):"";
 return {type:"conjtab",tag:TEMPS[t][0],t,v,html:`Conjugue le verbe <b>${esc(v)}</b> ${({pr:"à l'",im:"à l'",fu:"au ",cd:"au ",pc:"au "})[t]}<b>${esc(TEMPS[t][0].toLowerCase())}</b>.`,
  hint:"Écris le verbe conjugué au complet à côté de chaque pronom.",lignes,ok:lignes.map(l=>`${l.lbl} ${l.f[0]}`).join(" · "),
  truc:(a?`Radical : ${a.r}-. `:"")+TRUCS[t]+extra+(etre?" Avec être, le participe s'accorde : elle est arrivée, ils sont arrivés.":""),lourd:1}}

/* =====================================================================
   GÉOMÉTRIE EN 3D — forme qui tourne + objets du quotidien
   ===================================================================== */
let GU=0;const gu=()=>"g3x"+(++GU)+"_";
const lg=(id,a,b,x2=1,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b)=>`<radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const ombre=(cx=50,cy=74,rx=34)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="4" fill="#000" opacity=".14"/>`;
/* ---- Objets du quotidien (viewBox 0 0 100 80) ---- */
const OBJ={
 tuile:u=>`<defs>${lg(u+"a","#d4eefb","#3f8fc4")}</defs>${ombre()}<path d="M24 12h50v50H24z" fill="url(#${u}a)"/><path d="M74 12l6 6v50l-6-6z" fill="#2a6a90"/><path d="M24 62l6 6h50l-6-6z" fill="#1f5576"/><circle cx="49" cy="37" r="13" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/><path d="M49 24v26M36 37h26" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M27 15h22L27 37z" fill="#fff" opacity=".35"/>`,
 postit:u=>`<defs>${lg(u+"a","#fff59a","#f5c518")}</defs>${ombre()}<g transform="rotate(-6 50 40)"><path d="M26 12h48v38l-10 10H26z" fill="url(#${u}a)"/><path d="M74 50l-10 10V50z" fill="#d9a80a"/><path d="M32 24h30M32 32h34M32 40h24" stroke="#a37c00" stroke-width="2" stroke-linecap="round" opacity=".55"/></g>`,
 porte:u=>`<defs>${lg(u+"a","#c98a4e","#7a4a22",1,0)}</defs>${ombre(50,76,28)}<rect x="30" y="4" width="40" height="70" rx="2" fill="url(#${u}a)" stroke="#5a3418" stroke-width="2"/><rect x="35" y="10" width="30" height="24" rx="2" fill="none" stroke="#5a3418" stroke-width="2" opacity=".6"/><rect x="35" y="40" width="30" height="28" rx="2" fill="none" stroke="#5a3418" stroke-width="2" opacity=".6"/><circle cx="63" cy="40" r="3" fill="#ffd34d" stroke="#b7820a"/>`,
 livre:u=>`<defs>${lg(u+"a","#ff8a7a","#c42232")}</defs>${ombre()}<path d="M28 10h42v56H28z" fill="url(#${u}a)"/><path d="M70 10l5 4v56l-5-4z" fill="#f4efe4"/><path d="M28 66l5 4h42l-5-4z" fill="#e8dfcc"/><rect x="28" y="10" width="6" height="56" fill="#8f1520"/><rect x="40" y="22" width="24" height="12" rx="2" fill="#fff" opacity=".85"/><path d="M44 28h16" stroke="#c42232" stroke-width="2"/>`,
 cerf:u=>`<defs>${lg(u+"a","#ff6b6b","#c42232")}${lg(u+"b","#62bdff","#1f5fd0")}</defs><path d="M50 4L74 32 50 66 26 32z" fill="url(#${u}a)"/><path d="M50 4L74 32H50z" fill="url(#${u}b)"/><path d="M50 66L26 32H50z" fill="url(#${u}b)"/><path d="M50 4v62M26 32h48" stroke="#5a3418" stroke-width="1.5"/><path d="M50 66q-6 6 0 10t-2 10" stroke="#5a3418" stroke-width="1.5" fill="none"/><path d="M46 72l4 2-4 2zM54 70l-4 2 4 2z" fill="#ffd34d"/>`,
 travaux:u=>`<defs>${lg(u+"a","#ffb347","#ff7a00")}</defs><rect x="47" y="44" width="6" height="34" fill="#9aa1ab"/><path d="M50 4L82 36 50 68 18 36z" fill="url(#${u}a)" stroke="#1a1a1a" stroke-width="3"/><path d="M50 10L76 36 50 62 24 36z" fill="none" stroke="#1a1a1a" stroke-width="1.5"/><circle cx="47" cy="26" r="4" fill="#1a1a1a"/><path d="M47 30l-3 12-5 8M46 36l8 4M44 42l6 8" stroke="#1a1a1a" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M54 40l6 8h-8z" fill="#1a1a1a"/>`,
 gomme:u=>`<defs>${lg(u+"a","#ffc2d1","#ff7f9a")}${lg(u+"b","#7fd6ff","#2a7fb8")}</defs>${ombre()}<path d="M20 52L36 24h48L68 52z" fill="url(#${u}a)"/><path d="M42 52L58 24h16L58 52z" fill="url(#${u}b)"/><path d="M68 52l16-28v8L72 58H20v-6z" fill="#d95f7a" opacity=".7"/>`,
 seau:u=>`<defs>${lg(u+"a","#9fe0ff","#2a7fb8",1,0)}</defs>${ombre(50,74,26)}<path d="M26 20h48l-8 52H34z" fill="url(#${u}a)"/><ellipse cx="50" cy="20" rx="24" ry="5" fill="#1f5f8c"/><path d="M26 20q24-30 48 0" stroke="#5a6470" stroke-width="2.5" fill="none"/><path d="M32 30l4 36" stroke="#fff" stroke-width="3" opacity=".5"/>`,
 abatjour:u=>`<defs>${lg(u+"a","#fff1c4","#f0b44c",1,0)}</defs>${ombre(50,76,20)}<path d="M36 8h28l12 34H24z" fill="url(#${u}a)" stroke="#c98a2a" stroke-width="1.5"/><rect x="48" y="42" width="4" height="26" fill="#7a4a22"/><ellipse cx="50" cy="70" rx="14" ry="4" fill="#5a3418"/><path d="M30 38l6-26" stroke="#fff" stroke-width="3" opacity=".5"/>`,
 cedez:u=>`<rect x="47" y="40" width="6" height="38" fill="#9aa1ab"/><path d="M14 8h72L50 66z" fill="#d62828" stroke="#a01818" stroke-width="2" stroke-linejoin="round"/><path d="M28 16h44L50 52z" fill="#fff"/>`,
 billard:u=>`<defs>${rg(u+"r","#ff9a9a","#c42232")}${rg(u+"j","#fff3a0","#e0a400")}${rg(u+"b","#9fd0ff","#1f5fd0")}${rg(u+"n","#777","#111")}</defs><path d="M50 6L88 70H12z" fill="#7a4a22"/><path d="M50 16L79 64H21z" fill="#3c8f4a"/>${[[50,26,"j"],[44,37,"r"],[56,37,"b"],[38,48,"b"],[50,48,"n"],[62,48,"r"],[32,59,"j"],[44,59,"r"],[56,59,"j"],[68,59,"b"]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="5.6" fill="url(#${u}${c})"/>`).join("")}`,
 equerre:u=>`<defs>${lg(u+"a","#b8f0ff","#55b8e0")}</defs>${ombre()}<path d="M20 70V8l64 62z" fill="url(#${u}a)" opacity=".9" stroke="#2a7fb8" stroke-width="2" stroke-linejoin="round"/><path d="M30 60V36l24 24z" fill="#fff" opacity=".85"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M20 ${14+i*7}h${i%2?4:7}" stroke="#1f5f8c" stroke-width="1.2"/>`).join("")}<path d="M20 62h8v8" fill="none" stroke="#e0303a" stroke-width="2"/>`,
 sandwich:u=>`<defs>${lg(u+"a","#f6d8a0","#d49a4c")}</defs>${ombre()}<path d="M18 66V14l60 52z" fill="#c9862f"/><path d="M22 62V20l50 42z" fill="url(#${u}a)"/><path d="M18 66l60 0v4H18z" fill="#66c25a"/><path d="M18 70h60v3H18z" fill="#e0453a"/><path d="M22 62h8v-8" fill="none" stroke="#e0303a" stroke-width="2"/>`,
 ecole:u=>`<defs>${lg(u+"a","#e6ff4d","#b5d400")}</defs><rect x="47" y="52" width="6" height="26" fill="#9aa1ab"/><path d="M50 4L80 26V62H20V26z" fill="url(#${u}a)" stroke="#1a1a1a" stroke-width="3" stroke-linejoin="round"/>${[[40,0],[60,1]].map(([x])=>`<circle cx="${x}" cy="28" r="4.5" fill="#1a1a1a"/><path d="M${x} 33v13M${x} 46l-5 10M${x} 46l5 10M${x-7} 38h14" stroke="#1a1a1a" stroke-width="3.5" stroke-linecap="round"/>`).join("")}`,
 maison:u=>`<defs>${lg(u+"a","#ffe0b0","#f0a860")}</defs>${ombre(50,74,32)}<path d="M50 6L82 32V72H18V32z" fill="url(#${u}a)" stroke="#a0652a" stroke-width="2" stroke-linejoin="round"/><path d="M50 6L82 32H18z" fill="#c8371e"/><rect x="42" y="48" width="16" height="24" fill="#7a4a22"/><rect x="24" y="40" width="12" height="12" fill="#9fd8ff" stroke="#fff" stroke-width="2"/><rect x="64" y="40" width="12" height="12" fill="#9fd8ff" stroke="#fff" stroke-width="2"/>`,
 ruche:u=>{const h=(x,y)=>`<path d="M${x-9} ${y}l4.5-8h9l4.5 8-4.5 8h-9z" fill="url(#${u}a)" stroke="#b0700a" stroke-width="1.5"/>`;return `<defs>${lg(u+"a","#ffe27a","#f0a020")}</defs>${[[32,24],[50,24],[68,24],[41,40],[59,40],[23,40],[77,40],[32,56],[50,56],[68,56]].map(([x,y])=>h(x,y)).join("")}<g transform="translate(74 12)"><ellipse rx="7" ry="5" fill="#ffd34d"/><path d="M-2-5v10M2-5v10" stroke="#1a1a1a" stroke-width="2"/><ellipse cx="-2" cy="-6" rx="4" ry="3" fill="#dff4ff" opacity=".9"/></g>`},
 ecrou:u=>`<defs>${lg(u+"a","#e9eef3","#7d8692")}</defs>${ombre()}<path d="M28 40l11-19h22l11 19-11 19H39z" fill="#5f6873" transform="translate(3 4)"/><path d="M28 40l11-19h22l11 19-11 19H39z" fill="url(#${u}a)" stroke="#59626d" stroke-width="1.5"/><circle cx="50" cy="40" r="9" fill="#3f4650"/><circle cx="50" cy="40" r="9" fill="none" stroke="#c8d0d8" stroke-width="1.5" stroke-dasharray="2 2"/>`,
 horloge:u=>`<defs>${rg(u+"a","#ffffff","#dfe6ee")}</defs>${ombre()}<circle cx="50" cy="38" r="32" fill="#c8371e"/><circle cx="50" cy="38" r="27" fill="url(#${u}a)"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6;return `<circle cx="${(50+22*Math.sin(a)).toFixed(1)}" cy="${(38-22*Math.cos(a)).toFixed(1)}" r="${i%3?1.3:2.4}" fill="#333"/>`}).join("")}<path d="M50 38V22M50 38l11 6" stroke="#222" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="38" r="2.5" fill="#c8371e"/>`,
 piece:u=>`<defs>${rg(u+"a","#fff0a8","#c99a1a")}</defs>${ombre()}<circle cx="52" cy="42" r="28" fill="#9a7410"/><circle cx="50" cy="38" r="28" fill="url(#${u}a)"/><circle cx="50" cy="38" r="22" fill="none" stroke="#b08414" stroke-width="2"/><text x="50" y="47" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="24" fill="#8a6408">1¢</text>`,
 arret:u=>`<defs>${lg(u+"a","#ff5a5a","#b81414")}</defs><rect x="47" y="58" width="6" height="20" fill="#9aa1ab"/><path d="M38 6h24l17 17v24L62 64H38L21 47V23z" fill="url(#${u}a)" stroke="#fff" stroke-width="3"/><text x="50" y="41" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="12" fill="#fff">ARRÊT</text>`,
 de:u=>`${ombre()}<path d="M28 26l22-12 22 12-22 12z" fill="#fff" stroke="#c9ced6"/><path d="M28 26v28l22 12V38z" fill="#e9edf2" stroke="#c9ced6"/><path d="M72 26v28L50 66V38z" fill="#d4dae2" stroke="#c9ced6"/><circle cx="50" cy="26" r="3" fill="#e0303a"/>${[[34,36],[44,52],[39,44]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#1a1a1a"/>`).join("")}${[[56,42],[66,36],[56,56],[66,50]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#1a1a1a"/>`).join("")}`,
 glacon:u=>`<defs>${lg(u+"a","#f2fbff","#9fd8f0")}</defs>${ombre()}<path d="M28 28l22-12 22 12-22 12z" fill="#fff" opacity=".9" stroke="#7fc4e0"/><path d="M28 28v26l22 12V40z" fill="url(#${u}a)" opacity=".85" stroke="#7fc4e0"/><path d="M72 28v26L50 66V40z" fill="#8fcfea" opacity=".8" stroke="#7fc4e0"/><path d="M33 34l6 4M56 46l8-4" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><path d="M50 66q2 6 0 8" stroke="#9fd8f0" stroke-width="2" fill="none"/>`,
 cereales:u=>`<defs>${lg(u+"a","#ffd34d","#f08a24")}</defs>${ombre()}<path d="M30 10l20-6v62l-20 6z" fill="#c9700f"/><path d="M50 4l24 6v62l-24-6z" fill="url(#${u}a)"/><path d="M30 10l20-6 24 6-20 5z" fill="#ffe7a0"/><ellipse cx="62" cy="46" rx="9" ry="5" fill="#fff"/><path d="M53 46q9 12 18 0" fill="#3f8fc4"/>${[[58,44],[63,43],[66,46],[60,47]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#c98a2a"/>`).join("")}<text x="62" y="28" text-anchor="middle" font-family="Arial Rounded MT Bold,Arial" font-weight="800" font-size="8" fill="#c42232">CROC</text>`,
 chaussures:u=>`<defs>${lg(u+"a","#9fd0ff","#3f6fb0")}</defs>${ombre(50,74,38)}<path d="M14 36l20-10h52L66 36z" fill="#c6dcf5"/><path d="M14 36h52v32H14z" fill="url(#${u}a)"/><path d="M66 36l20-10v32L66 68z" fill="#2f5a94"/><path d="M14 36h52" stroke="#fff" stroke-width="2"/><rect x="30" y="46" width="20" height="10" rx="2" fill="#fff" opacity=".8"/>`,
 tente:u=>`<defs>${lg(u+"a","#ff9a5a","#d2541a")}</defs>${ombre(50,72,40)}<path d="M10 68L32 18 54 68z" fill="url(#${u}a)"/><path d="M32 18l52 4 6 46H54z" fill="#b8481a"/><path d="M32 68L32 40 40 68z" fill="#5a2a0e"/><path d="M32 18v-6M84 22v-6" stroke="#5a3418" stroke-width="2"/>`,
 choco:u=>`<defs>${lg(u+"a","#ffe27a","#d49a1a")}</defs>${ombre(50,70,40)}<path d="M12 64l14-26 14 26z" fill="#c98a1a"/><path d="M26 38l56-6 10 26-52 6z" fill="url(#${u}a)"/><path d="M40 64l52-6-10-26" fill="none" stroke="#a37400" stroke-width="1"/><path d="M26 38l56-6" stroke="#fff6c4" stroke-width="2"/><text x="58" y="52" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="9" fill="#7a4a10" transform="rotate(-6 58 52)">chocolat</text>`,
 pyramides:u=>`<defs>${lg(u+"a","#fff0c0","#ffd27a",0,1)}${lg(u+"b","#f4d08a","#c99a4a")}</defs><rect width="100" height="80" fill="url(#${u}a)"/><circle cx="82" cy="14" r="7" fill="#ffb400"/><path d="M0 66h100v14H0z" fill="#e9c27a"/><path d="M14 66l26-40 26 40z" fill="url(#${u}b)"/><path d="M40 26l26 40h-8z" fill="#a8783a"/><path d="M56 66l18-26 18 26z" fill="url(#${u}b)"/><path d="M74 40l18 26h-6z" fill="#a8783a"/>`,
 toit:u=>`<defs>${lg(u+"a","#7fb0e0","#2f5a94")}</defs>${ombre(50,76,26)}<rect x="28" y="40" width="44" height="34" fill="#f4efe4" stroke="#c9bfae"/><path d="M24 40L50 8l26 32z" fill="url(#${u}a)"/><path d="M50 8l26 32H58z" fill="#244a7a"/><rect x="44" y="52" width="12" height="22" fill="#7a4a22"/><path d="M50 8V2" stroke="#5a3418" stroke-width="2"/>`,
 de4:u=>`${ombre()}<path d="M50 10L24 62l26 8z" fill="#ff8a7a"/><path d="M50 10l26 52-26 8z" fill="#c42232"/><text x="40" y="54" text-anchor="middle" font-family="Arial" font-weight="800" font-size="11" fill="#fff">4</text><text x="60" y="54" text-anchor="middle" font-family="Arial" font-weight="800" font-size="11" fill="#fff">2</text>`,
 berlingot:u=>`${ombre()}<path d="M50 12L26 62l24 8z" fill="#fff" stroke="#c9d6e2"/><path d="M50 12l24 50-24 8z" fill="#cfe6fb" stroke="#c9d6e2"/><path d="M34 46l14 6M58 50l12-6" stroke="#3f8fc4" stroke-width="3"/><path d="M50 12l8-10" stroke="#e0303a" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="40" r="4" fill="#3f8fc4" opacity=".6"/>`,
 pizza:u=>`<defs>${lg(u+"a","#ffd27a","#f0a24c")}</defs>${ombre()}<path d="M18 64L82 46 76 62z" fill="#c98a2a"/><path d="M18 64L80 48 72 26z" fill="url(#${u}a)"/>${[[52,44],[64,36],[42,52],[66,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#d62828"/>`).join("")}<path d="M72 26q8 10 8 22" stroke="#b8701a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M36 59A20 20 0 0 0 35 51" stroke="#6a3fd0" stroke-width="3" fill="none"/>`,
 feuille:u=>`${ombre()}<path d="M20 10h56v58H20z" fill="#fff" stroke="#c9d6e2" stroke-width="1.5"/>${[22,30,38,46,54,62].map(y=>`<path d="M24 ${y}h48" stroke="#9fcbe8" stroke-width="1"/>`).join("")}<path d="M30 10v58" stroke="#ff8a8a" stroke-width="1.2"/><path d="M20 58h10v10" fill="none" stroke="#6a3fd0" stroke-width="3"/>`,
 portable:u=>`<defs>${lg(u+"a","#3f4a5c","#1c2230")}</defs>${ombre(50,74,36)}<path d="M16 66h52l-6 6H10z" fill="#9aa1ab"/><path d="M16 66h52" stroke="#c9ced6" stroke-width="2"/><path d="M68 66L92 22l6 2-24 44z" fill="#59626d"/><path d="M70 64L92 24" stroke="url(#${u}a)" stroke-width="8"/><path d="M62 66A12 12 0 0 1 75 56" stroke="#6a3fd0" stroke-width="3" fill="none"/>`,
 rails:u=>`<rect width="100" height="80" fill="#cfe8c0"/><path d="M30 80L46 0h8L70 80z" fill="#b9a68a"/>${[0,1,2,3,4,5,6].map(i=>{const y=6+i*11.5,w=10+i*4.2;return `<rect x="${50-w}" y="${y}" width="${w*2}" height="4" fill="#6b4a2a"/>`}).join("")}<path d="M38 80L48 0M62 80L52 0" stroke="#5f6873" stroke-width="3"/>`,
 fenetre:u=>`<defs>${lg(u+"a","#bfe6ff","#6fb6e8")}</defs>${ombre(50,76,32)}<rect x="20" y="6" width="60" height="66" fill="#f4efe4" stroke="#c9bfae" stroke-width="2"/><rect x="26" y="12" width="48" height="54" fill="url(#${u}a)"/><path d="M50 12v54M26 39h48" stroke="#f4efe4" stroke-width="5"/><path d="M50 39h7v-7" fill="none" stroke="#6a3fd0" stroke-width="2.5"/><path d="M30 16l12 0-12 12z" fill="#fff" opacity=".5"/>`,
 ciseaux:u=>`<path d="M30 10L58 52M70 10L42 52" stroke="#9aa1ab" stroke-width="6" stroke-linecap="round"/><path d="M30 10L58 52M70 10L42 52" stroke="#e9eef3" stroke-width="2" stroke-linecap="round"/><circle cx="50" cy="40" r="3" fill="#59626d"/><circle cx="62" cy="62" r="9" fill="none" stroke="#e0303a" stroke-width="5"/><circle cx="38" cy="62" r="9" fill="none" stroke="#e0303a" stroke-width="5"/>`};
const OBJN={tuile:"un carreau de céramique",postit:"une note autocollante",porte:"une porte",livre:"un livre",cerf:"un cerf-volant",travaux:"un panneau de travaux",gomme:"une gomme à effacer",seau:"un seau vu de côté",abatjour:"un abat-jour",cedez:"le panneau « Cédez le passage »",billard:"le triangle du billard",equerre:"une équerre",sandwich:"un sandwich coupé en deux",ecole:"le panneau de zone scolaire",maison:"le dessin d'une maison",ruche:"les alvéoles d'une ruche",ecrou:"un écrou",horloge:"une horloge",piece:"une pièce de monnaie",arret:"le panneau d'arrêt",de:"un dé à jouer",glacon:"un glaçon",cereales:"une boîte de céréales",chaussures:"une boîte à chaussures",tente:"une tente",choco:"une boîte de chocolat",pyramides:"les pyramides d'Égypte",toit:"un toit pointu",de4:"un dé à 4 faces",berlingot:"un berlingot de lait",pizza:"une pointe de pizza",feuille:"le coin d'une feuille",portable:"un ordinateur portable grand ouvert",rails:"les rails du train",fenetre:"les montants d'une fenêtre",ciseaux:"une paire de ciseaux ouverte"};
/* ---- Formes 3D (maillages) ---- */
const PG=(n,r=1,rot=-Math.PI/2)=>Array.from({length:n},(_,i)=>[r*Math.cos(rot+i*2*Math.PI/n),-r*Math.sin(rot+i*2*Math.PI/n)]);
const PLAN={"carré":[[-1,-1],[1,-1],[1,1],[-1,1]],rectangle:[[-1.4,-.8],[1.4,-.8],[1.4,.8],[-1.4,.8]],losange:[[0,-1.2],[.8,0],[0,1.2],[-.8,0]],
 "parallélogramme":[[-1.4,-.8],[.7,-.8],[1.4,.8],[-.7,.8]],"trapèze":[[-1.4,-.8],[1.4,-.8],[.7,.8],[-.7,.8]],"triangle équilatéral":PG(3,1.25,-Math.PI/2),
 "triangle rectangle":[[-1.1,-.9],[1.1,-.9],[-1.1,.9]],pentagone:PG(5,1.2,-Math.PI/2),hexagone:PG(6,1.2,0),octogone:PG(8,1.2,Math.PI/8),cercle:PG(36,1.15,0),
 "quadrilatère":[[-1.2,-.8],[1.1,-1],[.8,.9],[-.9,.6]]};
function maillagePlan(pts,ep=.28){const n=pts.length,v=[...pts.map(([x,y])=>[x,y,ep]),...pts.map(([x,y])=>[x,y,-ep])];
 return {v,f:[[...Array(n).keys()],[...Array(n).keys()].map(i=>n+i).reverse(),...Array.from({length:n},(_,i)=>[i,(i+1)%n,n+(i+1)%n,n+i])],plan:1,cotes:n<=8}}
function maillageSolide(k){if(k==="cube"||k==="prisme rect"){const a=k==="cube"?1:1.45,b=1,c=k==="cube"?1:.75;
  return {v:[[-a,-b,-c],[a,-b,-c],[a,b,-c],[-a,b,-c],[-a,-b,c],[a,-b,c],[a,b,c],[-a,b,c]],f:[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]}}
 if(k==="prisme tri")return {v:[[-1.4,-.9,-.9],[-1.4,-.9,.9],[-1.4,.9,0],[1.4,-.9,-.9],[1.4,-.9,.9],[1.4,.9,0]],f:[[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]]};
 if(k==="pyr carrée")return {v:[[-1.1,-.9,-1.1],[1.1,-.9,-1.1],[1.1,-.9,1.1],[-1.1,-.9,1.1],[0,1.2,0]],f:[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]]};
 return {v:[[-1.2,-.8,-.7],[1.2,-.8,-.7],[0,-.8,1.3],[0,1.25,0]],f:[[0,1,2],[0,1,3],[1,2,3],[2,0,3]]}}
function dessine3d(svg,m,ay,ax,teinte){const W=200,H=150,s=40,ca=Math.cos(ay),sa=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax);
 const P=m.v.map(([x,y,z])=>{const x1=x*ca+z*sa,z1=-x*sa+z*ca,y2=y*cx-z1*sx,z2=y*sx+z1*cx;return [x1,y2,z2]});
 const ctr=P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length,a[2]+p[2]/P.length],[0,0,0]);
 const faces=m.f.map(f=>{const [a,b,c]=f.map(i=>P[i]);let n=[(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])];
  const fc=f.reduce((q,i)=>[q[0]+P[i][0]/f.length,q[1]+P[i][1]/f.length,q[2]+P[i][2]/f.length],[0,0,0]);if(n[0]*(fc[0]-ctr[0])+n[1]*(fc[1]-ctr[1])+n[2]*(fc[2]-ctr[2])<0)n=n.map(x=>-x);
  const L=Math.hypot(...n)||1;n=n.map(x=>x/L);return {f,vis:n[2]>1e-3,lum:Math.max(0,n[0]*-.4+n[1]*.6+n[2]*.7),z:fc[2]}});
 const pt=i=>`${(W/2+P[i][0]*s).toFixed(1)},${(H/2-P[i][1]*s).toFixed(1)}`;
 const vis=faces.filter(F=>F.vis).sort((a,b)=>a.z-b.z);let h="";
 let hc="";if(!m.plan){const arVis=new Set(),toutes=new Map();faces.forEach(F=>F.f.forEach((i,k)=>{const j=F.f[(k+1)%F.f.length],cle=i<j?i+"-"+j:j+"-"+i;toutes.set(cle,[i,j]);if(F.vis)arVis.add(cle)}));
  toutes.forEach(([i,j],cle)=>{if(!arVis.has(cle))hc+=`<line x1="${pt(i).split(",")[0]}" y1="${pt(i).split(",")[1]}" x2="${pt(j).split(",")[0]}" y2="${pt(j).split(",")[1]}" stroke="#4a5a70" stroke-width="1.6" stroke-dasharray="4 4" opacity=".55"/>`})}
 vis.forEach(F=>{const l=Math.round(38+F.lum*34);h+=`<polygon points="${F.f.map(pt).join(" ")}" fill="hsl(${teinte} 80% ${l}%)" fill-opacity="${m.plan?1:.92}" stroke="${m.plan&&!m.cotes&&F.f.length===4?"none":"#1d2b3a"}" stroke-width="${m.plan?1.5:2.2}" stroke-linejoin="round"/>`});
 h+=hc; if(!m.plan){const vu=new Set();vis.forEach(F=>F.f.forEach(i=>vu.add(i)));vu.forEach(i=>{h+=`<circle cx="${pt(i).split(",")[0]}" cy="${pt(i).split(",")[1]}" r="3.2" fill="#ffd34d" stroke="#1d2b3a" stroke-width="1.2"/>`})}
 svg.querySelector(".g3m").innerHTML=h}
/* ---- Correspondances question → forme et objets ---- */
const GEO_OBJ={"carré":["tuile","postit"],rectangle:["porte","livre"],losange:["cerf","travaux"],"parallélogramme":["gomme"],"trapèze":["seau","abatjour"],
 "triangle équilatéral":["cedez","billard"],"triangle rectangle":["equerre","sandwich"],pentagone:["ecole","maison"],hexagone:["ruche","ecrou"],cercle:["horloge","piece"],
 octogone:["arret"],"quadrilatère":["porte","cerf"],triangle:["cedez","sandwich"],cube:["de","glacon"],"prisme rect":["cereales","chaussures"],"prisme tri":["tente","choco"],
 "pyr carrée":["pyramides","toit"],"pyr tri":["de4","berlingot"]};
const SOL_CLE={"un cube":"cube","un prisme à base rectangulaire":"prisme rect","un prisme à base triangulaire":"prisme tri","une pyramide à base carrée":"pyr carrée","une pyramide à base triangulaire":"pyr tri"};
const POLY_CLE={"un triangle":"triangle","un quadrilatère":"quadrilatère","un pentagone":"pentagone","un hexagone":"hexagone","un octogone":"octogone"};
const objFig=(k,leg=OBJN[k])=>{const u=gu();return `<figure class="g3o"><svg viewBox="0 0 100 80" aria-hidden="true">${OBJ[k](u)}</svg><figcaption>${esc(leg)}</figcaption></figure>`};
function geoPanneau(g){if(!g)return "";const [type,cle]=g.split(":");
 if(type==="angle")return `<div class="g3d ref"><p class="g3t">Des angles autour de toi</p><div class="g3objs">${objFig("pizza","angle aigu : une pointe de pizza")}${objFig("feuille","angle droit : le coin d'une feuille")}${objFig("portable","angle obtus : un portable grand ouvert")}</div></div>`;
 if(type==="droites")return `<div class="g3d ref"><p class="g3t">Des droites autour de toi</p><div class="g3objs">${objFig("rails","parallèles : les rails du train")}${objFig("fenetre","perpendiculaires : une fenêtre")}${objFig("ciseaux","sécantes : des ciseaux ouverts")}</div></div>`;
 const objs=GEO_OBJ[cle]||[];const plan=type==="fig"||type==="poly";
 return `<div class="g3d"><div class="g3forme" data-g3="${esc(g)}" role="img" aria-label="${plan?"La figure en relief qui tourne":"Le solide en 3D qui tourne : les points jaunes sont des sommets, les pointillés sont les arêtes cachées"}"><svg viewBox="0 0 200 150"><ellipse cx="100" cy="138" rx="56" ry="7" fill="#000" opacity=".12"/><g class="g3m"></g></svg>
 <span class="g3aide">${plan?"Elle tourne : observe ses côtés.":"Points jaunes = sommets · pointillés = arêtes cachées"}</span><button type="button" class="ghost small g3pause" aria-pressed="false">Pause</button></div>
 <div class="g3objs"><p class="g3t">Dans la vie de tous les jours</p>${objs.map(k=>objFig(k)).join("")}</div></div>`}
function geoAnime(){const el=$("stage").querySelector(".g3forme");if(!el)return;const [type,cle]=el.dataset.g3.split(":"),svg=el.querySelector("svg");
 const pl=type==="fig"||type==="poly",m=pl?maillagePlan(PLAN[cle]||PLAN["carré"]):maillageSolide(cle),teinte=pl?34:212,reduit=matchMedia("(prefers-reduced-motion: reduce)").matches;
 let t=0,last=null,pause=false;const ang=t=>pl?[Math.sin(t/1400)*.75,.35+Math.sin(t/2100)*.15]:[t/2200+.6,.42];
 const b=el.querySelector(".g3pause");if(reduit){b.hidden=true;dessine3d(svg,m,...ang(2000),teinte);return}
 const pas=n=>{if(!el.isConnected)return;if(last!==null&&!pause)t+=n-last;last=n;const [ay,ax]=ang(t);dessine3d(svg,m,ay,ax,teinte);requestAnimationFrame(pas)};
 b.onclick=()=>{pause=!pause;b.textContent=pause?"Faire tourner":"Pause";b.setAttribute("aria-pressed",pause)};
 requestAnimationFrame(pas)}

/* =====================================================================
   HISTOIRE — réponse à chercher, avec indices progressifs
   ===================================================================== */
const ACC_H={"Une maison longue":["maison longue","maisons longues"],"Le maïs, la courge et le haricot":"*mais|courge|haricot","Une palissade de pieux":["palissade"],
 "Les sols s'épuisaient et le bois devenait rare":["sol","terre","bois","epuis"],"Les mères de clan":["mere","meres","clan"],"Le maïs":["mais"],"De l'argile":["argile","terre cuite"],
 "Les femmes":["femme"],"Autour des Grands Lacs et le long du Saint-Laurent":["grands lacs","saint-laurent","saint laurent"],"Échanger des objets sans utiliser d'argent":["echang","sans argent","troqu"],
 "Les raquettes":["raquette"],"Plusieurs familles parentes du même clan":["famille","clan"],"Samuel de Champlain":["champlain"],"Paul de Chomedey de Maisonneuve":["maisonneuve","chomedey"],
 "Trois-Rivières":["trois-rivieres","trois rivieres"],"Le commerce des fourrures":["fourrure","traite"],"Le castor":["castor"],"Convertir les Autochtones à la religion catholique":["convert","religion","catholi","evangel","foi"],
 "Marie de l'Incarnation":["incarnation"],"Jeanne Mance":["mance"],"Les Iroquois des Cinq-Nations":["iroquois","cinq-nations","cinq nations"],"La Compagnie des Cent-Associés":["cent-associes","cent associes"],
 "Moins de 1 000":"§","Le fleuve Saint-Laurent":["saint-laurent","saint laurent","st-laurent"],"Louis XIV":["louis xiv","louis 14","louis quatorze"],"En bateau à voile, pendant plusieurs semaines":["bateau","navire","voilier","voile"],
 "Jacques Cartier":["cartier"],"L'intendant":["intendant"],"Le pain de blé":["ble","pain"],"Le chemin du Roy":["chemin du roy","chemin du roi"],"Des objets en fer : poêles, marmites, haches":["fer","poele","marmite","hache","fonte"],
 "Presque 1 million":"§","Pour que chacun ait accès au fleuve ou à une rivière":["fleuve","riviere","eau"],"sédentaire":["sedentaire"],"Hochelaga":["hochelaga"],"Stadaconé":["stadacone"],"1642":["1642"]};
const STOPH=new Set(["les","des","une","pour","avec","dans","sans","leur","leurs","plus","tous","sont","était"]);
function lev(a,b){const m=a.length,n=b.length;if(Math.abs(m-n)>3)return 9;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const normA=s=>sansAcc(s).replace(/['’-]/g," ").replace(/[^a-z0-9 ]/g,"").replace(/\s+/g," ").trim();
function accepteH(saisie,rep){const n=normA(saisie);if(!n)return false;const ov=ACC_H[rep];
 if(typeof ov==="string"&&ov.startsWith("*")){return ov.slice(1).split("|").every(k=>n.includes(k))}
 if(Array.isArray(ov)){if(ov.some(k=>n.includes(normA(k))))return true;return n.split(" ").some(w=>w.length>=5&&ov.some(k=>normA(k).length>=5&&lev(w,normA(k))<=1))}
 const r=normA(rep);if(n===r||lev(n,r)<=Math.max(1,Math.floor(r.length/7)))return true;
 const mots=r.split(" ").filter(w=>w.length>=4&&!STOPH.has(w));return mots.length>0&&mots.every(w=>n.split(" ").some(x=>x===w||(w.length>=5&&lev(x,w)<=1)))}
const LIEUX_H=[[/Hochelaga|Stadaconé|Grands Lacs|Iroquoiens/i,"1500",["hochelaga","stadacone"]],[/Ville-Marie|Montréal|Trois-Rivières|Québec|fleuve|Saint-Laurent|Champlain|Cartier|Gaspé/i,"1645",["quebec","troisrivieres","villemarie"]],
 [/chemin du Roy/i,"vallee",["quebec","troisrivieres","montreal"]],[/Louisbourg|Treize colonies|Boston/i,"1745",["louisbourg","quebec","boston"]]];
function indiceVisuel(texte){const il=illuPour(texte);if(il&&!/chapelle|navire/.test(il))return {type:"illu",html:ILL[il]()};for(const [re,cid,lx] of LIEUX_H)if(re.test(texte))return {type:"carte",html:carteSVG({cid,lieux:lx})};return il?{type:"illu",html:ILL[il]()}:null}
function qHistIndice(item,tag){const [qq,r,a,t]=item;if(ACC_H[r]==="§")return qcm(item,tag);
 const vis=indiceVisuel(qq+" "+r+" "+t),premier=(r.replace(/^(Le |La |Les |L'|Une |Un |De l'|Des |En |Pour |Autour des |Presque )/,"")).trim();
 const ind=[`La réponse commence par « ${premier[0].toUpperCase()} »${premier.split(" ").length===1?` et compte ${premier.length} lettres`:""}.`,
  vis?(vis.type==="carte"?"Observe la carte ci-dessous.":"Observe l'illustration ci-dessous."):`Relis bien la question : ${t.replace(new RegExp(r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),"___").split(".")[0]}.`,
  "Dernier indice : choisis parmi ces réponses."];
 return {type:"indice",tag,html:esc(qq),hint:"Écris ta réponse. Tu peux demander des indices si tu bloques.",rep:r,ind,visInd:vis?vis.html:"",opts:melange([r,...a]),ok:t,truc:"",illu:illuPour(qq+" "+r+" "+t),petit:1}}
CORPS3.indice=(q,z)=>{let n=0,essais=0;
 z.innerHTML=`<div class="saisie"><input id="hin" class="hin" autocomplete="off" spellcheck="false" lang="fr" aria-label="Ta réponse" placeholder="Ta réponse…"><button type="button" class="go" id="hok">Valider</button><button type="button" class="ghost" id="hind">Un indice (3)</button></div>${accents("hin")}
 <div id="hzone" class="hzone" aria-live="polite"></div><p class="hint" id="hmsg" aria-live="polite"></p>`;brancheAccents(z);const inp=$("hin");setTimeout(()=>inp.focus({preventScroll:true}),60);
 const fin=(j)=>{inp.disabled=true;$("hok")?.remove();$("hind")?.remove();termine(j,j?(n?`Trouvé avec ${n} indice${n>1?"s":""}.`:"Trouvé sans indice : bravo, quel détective !"):"")};
 $("hok").onclick=()=>{if(verrou)return;const v=inp.value.trim();if(!v){inp.focus();return}
  if(accepteH(v,q.rep)){inp.classList.add("good");return fin(true)}essais++;inp.classList.add("bad");setTimeout(()=>inp.classList.remove("bad"),600);
  if(essais>=3)return fin(false);$("hmsg").textContent=`Ce n'est pas encore ça (essai ${essais} sur 3). Essaie encore ou demande un indice.`};
 inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();$("hok").click()}};
 $("hind").onclick=()=>{if(verrou||n>=3)return;const k=n++;$("hind").textContent=n<3?`Un indice (${3-n})`:"Plus d'indice";if(n>=3)$("hind").disabled=true;
  const d=document.createElement("div");d.className="indbloc";d.innerHTML=`<p><b>Indice ${k+1} :</b> ${esc(q.ind[k])}</p>`;$("hzone").appendChild(d);
  if(k===1&&q.visInd){const w=document.createElement("div");w.className="visual large";w.innerHTML=q.visInd;d.appendChild(w);zoomCarte(w)}
  if(k===2){const c=document.createElement("div");d.appendChild(c);CORPS.choix(q,c);z.querySelector(".saisie").style.display="none";z.querySelector(".accents").style.display="none"}}};

/* =====================================================================
   CARTES — zoom, déplacement et lien vers une vraie carte (OpenStreetMap)
   ===================================================================== */
SITES.push({d:"openstreetmap.org",n:"OpenStreetMap",t:"Carte du monde libre et collaborative, sans publicité ni pistage publicitaire.",m:["hi","sc"],u:"https://www.openstreetmap.org/#map=6/46.8/-71.2"});
const CENTRES={"1500":[45.6,-73.5,6],"1645":[46.3,-72.5,6],"1745":[44.2,-71.5,5],vallee:[46.2,-72.6,8]};
function zoomCarte(host){const svg=host.querySelector("svg.carte:not(.schema)");if(!svg||host.querySelector(".zbar"))return;const vb0=svg.getAttribute("viewBox").split(" ").map(Number);let vb=vb0.slice();
 const cid=svg.dataset.cid,c=CENTRES[cid];
 const bar=document.createElement("div");bar.className="zbar";bar.innerHTML=`<button type="button" data-z="1" aria-label="Agrandir la carte">＋</button><button type="button" data-z="-1" aria-label="Réduire la carte">－</button><button type="button" data-z="0">Recentrer</button>${c?`<button type="button" class="vraie">Voir une vraie carte</button>`:""}`;
 host.style.flexDirection="column";host.style.alignItems="center";host.insertBefore(bar,svg);
 const app=()=>svg.setAttribute("viewBox",vb.map(x=>x.toFixed(1)).join(" "));
 const zoom=f=>{const cx=vb[0]+vb[2]/2,cy=vb[1]+vb[3]/2,w=Math.min(vb0[2],Math.max(vb0[2]/6,vb[2]/f)),h=w*vb0[3]/vb0[2];vb=[cx-w/2,cy-h/2,w,h];app()};
 bar.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{const z=+b.dataset.z;if(z===0){vb=vb0.slice();app()}else zoom(z>0?1.6:1/1.6)});
 if(c)bar.querySelector(".vraie").onclick=()=>ouvreSur(`https://www.openstreetmap.org/#map=${c[2]}/${c[0]}/${c[1]}`);
 let drag=null;svg.addEventListener("pointerdown",e=>{if(e.target.closest(".mk")||vb[2]>=vb0[2]-1)return;drag={x:e.clientX,y:e.clientY,vb:vb.slice()};try{svg.setPointerCapture(e.pointerId)}catch(_){}});
 svg.addEventListener("pointermove",e=>{if(!drag)return;const r=svg.getBoundingClientRect(),k=vb[2]/r.width;vb[0]=drag.vb[0]-(e.clientX-drag.x)*k;vb[1]=drag.vb[1]-(e.clientY-drag.y)*k;app()});
 svg.addEventListener("pointerup",()=>drag=null);svg.addEventListener("wheel",e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(e.deltaY<0?1.25:.8)},{passive:false})}

/* =====================================================================
   PERSONNAGES — portraits illustrés (et portraits importés par l'adulte)
   ===================================================================== */
const PERS=[
 {k:"champlain",n:"Samuel de Champlain",dates:"vers 1574 – 1635",bio:"Explorateur et cartographe français. Il fonde Québec en 1608 et dessine des cartes très précises de la Nouvelle-France.",
  p:{peau:"#f1c9a5",chev:"#5a3a22",barbe:"pointe",chap:"plume",col:"fraise",habit:"#2f4f7a"}},
 {k:"cartier",n:"Jacques Cartier",dates:"1491 – 1557",bio:"Navigateur de Saint-Malo. Il explore le golfe et le fleuve Saint-Laurent en 1534 et 1535 et visite Stadaconé et Hochelaga.",
  p:{peau:"#efc4a0",chev:"#6b4a2a",barbe:"pleine",chap:"beret",col:"simple",habit:"#5a2a2a"}},
 {k:"maisonneuve",n:"Paul de Chomedey de Maisonneuve",dates:"1612 – 1676",bio:"Officier français. Il fonde Ville-Marie, aujourd'hui Montréal, en 1642, et la défend pendant de longues années.",
  p:{peau:"#f2cbab",chev:"#3b2a1a",barbe:"moustache",chap:"aucun",col:"rabat",habit:"#3a3a3a",longs:1}},
 {k:"mance",n:"Jeanne Mance",dates:"1606 – 1673",bio:"Infirmière et cofondatrice de Montréal. Elle soigne les malades à l'Hôtel-Dieu, le premier hôpital de Ville-Marie.",
  p:{peau:"#f4d0b2",chev:"#4a3320",barbe:"",chap:"coiffe",col:"rabat",habit:"#4a4a5a"}},
 {k:"incarnation",n:"Marie de l'Incarnation",dates:"1599 – 1672",bio:"Religieuse ursuline. Arrivée à Québec en 1639, elle fonde une école pour les filles françaises et autochtones.",
  p:{peau:"#f2cdb0",chev:"",barbe:"",chap:"voile",col:"guimpe",habit:"#1d1d1d"}},
 {k:"talon",n:"Jean Talon",dates:"1626 – 1694",bio:"Premier intendant de la Nouvelle-France (1665). Il encourage l'agriculture, les métiers et la venue des Filles du roi.",
  p:{peau:"#f1c8a8",chev:"#2b2018",barbe:"",chap:"perruque",col:"cravate",habit:"#6a2a3a"}},
 {k:"donnacona",n:"Donnacona",dates:"? – vers 1539",bio:"Chef iroquoien du village de Stadaconé, là où se trouve aujourd'hui Québec. Il rencontre Jacques Cartier en 1534 ; en 1536, Cartier l'emmène en France contre son gré, où il meurt vers 1539.",
  p:{peau:"#c98f62",chev:"#141010",barbe:"",chap:"",col:"wampum",habit:"#8a5a32",longs:1}},
 {k:"laviolette",n:"Sieur de Laviolette",dates:"XVIIe siècle",bio:"Commandant français qui fait construire, à la demande de Champlain, le poste de Trois-Rivières en 1634, à l'embouchure de la rivière Saint-Maurice.",
  p:{peau:"#f0c7a4",chev:"#6a4a2a",barbe:"moustache",chap:"feutre",col:"rabat",habit:"#2f5a3a",longs:1}}];
function portraitSVG(p){const o=p.p;let s=`<rect width="100" height="120" rx="12" fill="#f3e6c8"/><ellipse cx="50" cy="60" rx="44" ry="54" fill="#e7d3a8" stroke="#b08a3c" stroke-width="4"/>`;
 s+=`<path d="M14 120q4-34 36-38 32 4 36 38z" fill="${o.habit}"/>`;
 if(o.col==="fraise")s+=`<ellipse cx="50" cy="84" rx="24" ry="8" fill="#fff" stroke="#ccc"/><path d="M28 84q22 8 44 0" stroke="#ddd" fill="none"/>`;
 if(o.col==="rabat")s+=`<path d="M38 82h24l-4 14h-16z" fill="#fff" stroke="#ccc"/>`;if(o.col==="cravate")s+=`<path d="M44 82h12l-2 16h-8z" fill="#fff" stroke="#ddd"/>`;
 if(o.col==="guimpe")s+=`<path d="M30 80q20 14 40 0v12q-20 10-40 0z" fill="#fff" stroke="#ddd"/>`;if(o.col==="wampum")s+=`<path d="M32 86q18 10 36 0" stroke="#5b2a86" stroke-width="5" stroke-dasharray="3 3" fill="none"/><path d="M34 90q16 8 32 0" stroke="#fff" stroke-width="3" stroke-dasharray="3 3" fill="none"/>`;
 if(o.chap==="voile")s+=`<path d="M22 70q0-46 28-48 28 2 28 48v40H22z" fill="#1d1d1d"/><path d="M32 46q18-12 36 0v8H32z" fill="#fff"/>`;
 if(o.chap==="perruque")s+=`<path d="M24 56q-2-34 26-36 28 2 26 36v26q-6 4-10 0V58H34v24q-4 4-10 0z" fill="${o.chev}"/>`;
 if(o.longs&&o.chap!=="perruque")s+=`<path d="M28 50q-4 30 2 38h8V52zM72 50q4 30-2 38h-8V52z" fill="${o.chev}"/>`;
 s+=`<rect x="44" y="70" width="12" height="12" fill="${o.peau}"/><ellipse cx="50" cy="54" rx="18" ry="21" fill="${o.peau}"/>`;
 if(o.chap!=="voile"&&o.chap!=="perruque"&&o.chap!=="coiffe")s+=`<path d="M32 50q2-20 18-20 16 0 18 20q-6-10-18-10t-18 10z" fill="${o.chev||"#333"}"/>`;
 s+=`<circle cx="43" cy="53" r="2.2" fill="#2a1c10"/><circle cx="57" cy="53" r="2.2" fill="#2a1c10"/><path d="M40 47q3-2 6 0M54 47q3-2 6 0" stroke="#3a2a1a" stroke-width="1.6" fill="none"/><path d="M50 56v6h-2" stroke="#b07a5a" stroke-width="1.5" fill="none"/>`;
 s+=`<path d="M45 66q5 3 10 0" stroke="#a0584a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
 if(o.barbe==="pointe")s+=`<path d="M42 63q8-4 16 0" stroke="${o.chev}" stroke-width="3" fill="none"/><path d="M46 68q4 10 8 0z" fill="${o.chev}"/>`;
 if(o.barbe==="pleine")s+=`<path d="M33 56q2 22 17 24 15-2 17-24-4 10-17 12-13-2-17-12z" fill="${o.chev}"/><path d="M45 66q5 3 10 0" stroke="#f0c0a0" stroke-width="1.5" fill="none"/>`;
 if(o.barbe==="moustache")s+=`<path d="M42 63q8-4 16 0" stroke="${o.chev}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 if(o.chap==="plume")s+=`<ellipse cx="50" cy="34" rx="30" ry="7" fill="#2a2a2a"/><path d="M36 34q2-16 14-16t14 16z" fill="#2a2a2a"/><path d="M60 22q16-12 24 2-12-4-22 2z" fill="#f4f4f4" stroke="#ccc"/>`;
 if(o.chap==="beret")s+=`<ellipse cx="48" cy="33" rx="22" ry="8" fill="#2a2a2a"/><path d="M30 34q4-12 20-12t18 10z" fill="#333"/>`;
 if(o.chap==="feutre")s+=`<ellipse cx="50" cy="35" rx="27" ry="6" fill="#4a3a2a"/><path d="M38 35q2-14 12-14t12 14z" fill="#4a3a2a"/>`;
 if(o.chap==="coiffe")s+=`<path d="M30 54q0-28 20-28t20 28q-4-14-20-14t-20 14z" fill="#fff" stroke="#ddd"/><path d="M30 54q-2 10 4 18M70 54q2 10-4 18" stroke="#fff" stroke-width="5" fill="none"/>`;
 if(o.chap==="plumeChef")s+=`<path d="M64 30l10-22 3 2-9 22z" fill="#f2f2f2" stroke="#999"/><path d="M68 18l6-2" stroke="#333" stroke-width="2"/>`;
 return `<svg viewBox="0 0 100 120" role="img" aria-label="Portrait illustré">${s}</svg>`}
const portraitImporte=k=>{try{return localStorage.getItem("portrait_"+k)}catch(e){return null}};
function portraitHTML(per,mini){const im=portraitImporte(per.k);return `<span class="portrait${mini?" mini":""}">${im?`<img src="${im}" alt="Portrait de ${esc(per.n)}">`:portraitSVG(per)}</span>`}
function galerie(){partie=null;stopTick();
 $("stage").innerHTML=`<div class="phead"><h2>Les personnages</h2><button class="ghost small" id="menu">Menu</button></div>
 ${persoHTML("pistache","idle","Voici les personnages de notre histoire ! Les dessins sont des illustrations : pour la plupart d'entre eux, on ne connaît aucun vrai portrait d'époque.")}
 <div class="galerie">${PERS.map((p,i)=>`<article class="pcarte">${portraitHTML(p)}<div><h3>${esc(p.n)}</h3><p class="dates">${esc(p.dates)}</p><p>${esc(p.bio)}</p>
  <div class="row left"><button type="button" class="ghost small" data-v="${i}">Voir sur Vikidia</button><label class="ghost small imp">Importer un portrait<input type="file" accept="image/*" data-i="${i}" hidden></label>${portraitImporte(p.k)?`<button type="button" class="ghost small" data-x="${i}">Retirer</button>`:""}</div></div></article>`).join("")}</div>
 <p class="hint">« Importer un portrait » : un adulte peut ajouter une image trouvée sur un site de confiance (par exemple Vikidia ou BAnQ). Elle reste sur cet appareil seulement.</p>`;
 $("menu").onclick=accueil;anime();
 $("stage").querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>ouvreSur(`https://fr.vikidia.org/w/index.php?search=${encodeURIComponent(PERS[+b.dataset.v].n)}`));
 $("stage").querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{try{localStorage.removeItem("portrait_"+PERS[+b.dataset.x].k)}catch(e){}galerie()});
 $("stage").querySelectorAll("input[type=file]").forEach(inp=>inp.onchange=()=>{const f=inp.files[0];if(!f||!/^image\/(png|jpeg|webp|gif)$/.test(f.type)||f.size>8e6){alert2("Choisis une image PNG, JPEG ou WebP de moins de 8 Mo.");return}
  const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{const c=document.createElement("canvas"),k=Math.min(1,240/img.width);c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
   c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);try{localStorage.setItem("portrait_"+PERS[+inp.dataset.i].k,c.toDataURL("image/jpeg",.82))}catch(e){alert2("Mémoire pleine : retire un autre portrait.")}galerie()};img.onerror=()=>{URL.revokeObjectURL(url);alert2("Cette image n'a pas pu être lue.")};img.src=url})}
const alert2=t=>{const m=$("stage").querySelector(".hint:last-of-type");if(m)m.textContent=t};
function qPairesP(){const [titre,set]=tire("PAIRES",PAIRES);const ps=melange(set).slice(0,4);
 return {type:"paires",tag:titre,hint:"Touche un élément à gauche, puis sa définition à droite.",pairs:ps,portraits:titre==="Les personnages",ok:ps.map(p=>`${p[0]} : ${p[1]}`).join(" · "),truc:"Relis chaque définition et cherche le mot clé (fonde, école, hôpital, chef…).",lourd:1}}
const persPour=nom=>PERS.find(p=>p.n===nom||p.n.includes(nom)||nom.includes(p.n.split(" ").pop()));

/* ---------- Illustrations supplémentaires (1745) ---------- */
Object.assign(ILL,{
 louisbourg:()=>CADRE(`<rect y="110" width="240" height="40" fill="#3f7fa6"/><path d="M0 116q15-6 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0" stroke="#d7ecf4" stroke-width="2" fill="none"/>
  <path d="M20 110V78l20-8 20 8h60l20-8 20 8h40l20-8 0 40z" fill="#c9bfa8" stroke="#6b5a3a" stroke-width="2"/>
  <rect x="96" y="44" width="48" height="40" fill="#e9e1cf" stroke="#6b5a3a" stroke-width="2"/><path d="M92 46l28-18 28 18z" fill="#4a5a6a"/><rect x="116" y="14" width="8" height="16" fill="#e9e1cf" stroke="#6b5a3a"/>
  ${[102,114,126,138].map(x=>`<rect x="${x}" y="56" width="6" height="10" fill="#5a6a7a"/>`).join("")}<path d="M120 4v10" stroke="#3a2a1a" stroke-width="2"/><path d="M120 4h14l-3 4 3 4h-14" fill="#fff" stroke="#999"/>
  ${TXT(120,138,"La forteresse de Louisbourg","middle",12)}`,"La forteresse de Louisbourg au bord de la mer"),
 forges:()=>CADRE(`<rect y="118" width="240" height="32" fill="#8b6a45"/><path d="M60 118V60l30-20 30 20v58z" fill="#9a8a7a" stroke="#4a3a2a" stroke-width="2"/>
  <rect x="80" y="86" width="20" height="32" fill="#2a1a10"/><path d="M84 112q6-18 12 0" fill="#f08a24"/><path d="M86 112q4-10 8 0" fill="#ffd34d"/>
  <rect x="84" y="20" width="12" height="28" fill="#6a5a4a"/><path d="M90 18q-8-8 0-14t0-10" stroke="#9aa4ab" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M150 118h50v-10h-50z" fill="#4a545b"/><path d="M160 108v-14h30v14" fill="#5a646b"/><circle cx="215" cy="104" r="12" fill="none" stroke="#2a2a2a" stroke-width="4"/>
  ${TXT(120,142,"Les Forges du Saint-Maurice","middle",12)}`,"Un haut fourneau des Forges du Saint-Maurice","#efe4d0"),
 cheminRoy:()=>CADRE(`<rect y="70" width="240" height="80" fill="#a9c97f"/><path d="M0 120Q80 90 140 104T240 84v18Q200 112 140 122T0 140z" fill="#d9c7a3"/>
  <path d="M120 96h40v10h-40z" fill="#7a4a22"/><circle cx="128" cy="110" r="7" fill="none" stroke="#3a2a1a" stroke-width="3"/><circle cx="152" cy="110" r="7" fill="none" stroke="#3a2a1a" stroke-width="3"/>
  <path d="M160 100h20" stroke="#3a2a1a" stroke-width="2"/><ellipse cx="190" cy="98" rx="14" ry="7" fill="#6b4a2a"/><path d="M200 94l8-10 3 2-5 12" fill="#6b4a2a"/><path d="M182 104v10M196 104v10" stroke="#6b4a2a" stroke-width="3"/>
  ${[20,60,100].map(x=>`<path d="M${x} 70l10-22 10 22z" fill="#2f7a46"/>`).join("")}<rect x="200" y="54" width="22" height="16" fill="#efe6d2" stroke="#5a3a1a"/><path d="M197 56l14-10 14 10z" fill="#7a4a26"/>
  ${TXT(120,30,"Le chemin du Roy (années 1730)")}`,"Une carriole sur le chemin du Roy")});
ILL_REGLES.unshift([/Louisbourg/i,"louisbourg"],[/Forges|minerai|fer/i,"forges"],[/chemin du Roy/i,"cheminRoy"]);

/* =====================================================================
   GRAND BASSIN DE QUESTIONS — données (Québec + France, diversité)
   ===================================================================== */
/* Prénoms : Québec, France et familles venues de partout dans le monde */
const PRENOMS=[["Amina","f"],["Fatou","f"],["Aïcha","f"],["Inès","f"],["Yasmine","f"],["Nour","u"],["Leïla","f"],["Mei","f"],["Linh","u"],["Priya","f"],["Ananya","f"],["Sofia","f"],["Camila","f"],["Valentina","f"],["Rosalie","f"],["Chloé","f"],["Léa","f"],["Zoé","f"],["Naomie","f"],["Mariam","f"],["Rania","f"],["Ayumi","f"],["Ji-woo","u"],["Fatima","f"],["Darya","f"],["Olena","f"],["Ama","f"],["Nadia","f"],["Salma","f"],["Esther","f"],["Djeneba","f"],["Thi Lan","f"],["Gabriela","f"],["Marie-Ève","f"],["Awa","f"],
 ["Mamadou","m"],["Youssef","m"],["Karim","m"],["Omar","m"],["Ibrahim","m"],["Moussa","m"],["Wei","u"],["Minh","u"],["Arjun","m"],["Ravi","m"],["Mateo","m"],["Diego","m"],["Santiago","m"],["Félix","m"],["Samuel","m"],["Nathan","m"],["Noah","m"],["Adam","m"],["Rayan","m"],["Kofi","m"],["Wilson","m"],["Hamza","m"],["Ilyes","m"],["Tariq","m"],["Dmitri","m"],["Haruto","m"],["Joon-ho","m"],["Thiago","m"],["Kwame","m"],["Jean-Philippe","m"],["Malik","m"],["Emeka","m"],["Lucas","m"],["Anh","u"],["Raphaël","m"]];
/* Lexique pour les accords : [singulier, pluriel, genre, catégorie] a=animal o=objet v=vêtement l=lieu al=aliment */
const LEX_N=[["chien","chiens","m","a"],["chatte","chattes","f","a"],["cheval","chevaux","m","a"],["jument","juments","f","a"],["oiseau","oiseaux","m","a"],["tortue","tortues","f","a"],["lapin","lapins","m","a"],["souris","souris","f","a"],["renard","renards","m","a"],["vache","vaches","f","a"],["cochon","cochons","m","a"],["poule","poules","f","a"],["ours","ours","m","a"],["baleine","baleines","f","a"],["papillon","papillons","m","a"],["abeille","abeilles","f","a"],["castor","castors","m","a"],["chèvre","chèvres","f","a"],
 ["livre","livres","m","o"],["crayon","crayons","m","o"],["gomme","gommes","f","o"],["table","tables","f","o"],["chaise","chaises","f","o"],["bateau","bateaux","m","o"],["voiture","voitures","f","o"],["vélo","vélos","m","o"],["ballon","ballons","m","o"],["lampe","lampes","f","o"],["sac","sacs","m","o"],["boîte","boîtes","f","o"],["jeu","jeux","m","o"],["bijou","bijoux","m","o"],["cadeau","cadeaux","m","o"],["tableau","tableaux","m","o"],["journal","journaux","m","o"],["valise","valises","f","o"],
 ["robe","robes","f","v"],["chandail","chandails","m","v"],["manteau","manteaux","m","v"],["tuque","tuques","f","v"],["chemise","chemises","f","v"],["pantalon","pantalons","m","v"],["jupe","jupes","f","v"],["casquette","casquettes","f","v"],["botte","bottes","f","v"],["mitaine","mitaines","f","v"],["foulard","foulards","m","v"],["chapeau","chapeaux","m","v"],["écharpe","écharpes","f","v"],
 ["rue","rues","f","l"],["ville","villes","f","l"],["parc","parcs","m","l"],["jardin","jardins","m","l"],["forêt","forêts","f","l"],["rivière","rivières","f","l"],["lac","lacs","m","l"],["montagne","montagnes","f","l"],["plage","plages","f","l"],["village","villages","m","l"],["maison","maisons","f","l"],
 ["pomme","pommes","f","al"],["gâteau","gâteaux","m","al"],["tarte","tartes","f","al"],["soupe","soupes","f","al"],["fraise","fraises","f","al"],["banane","banane s","f","al"],["biscuit","biscuits","m","al"],["crêpe","crêpes","f","al"],["mangue","mangues","f","al"],["galette","galettes","f","al"],["pain","pains","m","al"]].map(x=>x[1]==="banane s"?["banane","bananes","f","al"]:x);
/* Adjectifs : [ms, fs, mp, fp, place (b = avant le nom, a = après), catégories] */
const LEX_A=[["petit","petite","petits","petites","b","a o v l al"],["grand","grande","grands","grandes","b","a o v l"],["gros","grosse","gros","grosses","b","a o al"],["joli","jolie","jolis","jolies","b","a o v l"],["long","longue","longs","longues","b","v l"],
 ["noir","noire","noirs","noires","a","a o v"],["vert","verte","verts","vertes","a","o v al"],["bleu","bleue","bleus","bleues","a","o v"],["gris","grise","gris","grises","a","a o v"],["blanc","blanche","blancs","blanches","a","a o v"],["brun","brune","bruns","brunes","a","a o v"],["rond","ronde","ronds","rondes","a","o al"],["lourd","lourde","lourds","lourdes","a","o a"],["léger","légère","légers","légères","a","o v"],["chaud","chaude","chauds","chaudes","a","v al"],["froid","froide","froids","froides","a","al l"],["délicieux","délicieuse","délicieux","délicieuses","a","al"],["sucré","sucrée","sucrés","sucrées","a","al"],["curieux","curieuse","curieux","curieuses","a","a"],["gentil","gentille","gentils","gentilles","a","a"],["peureux","peureuse","peureux","peureuses","a","a"],["neuf","neuve","neufs","neuves","a","o v"],["ancien","ancienne","anciens","anciennes","a","o l"],["doux","douce","doux","douces","a","a v"],["tranquille","tranquille","tranquilles","tranquilles","a","l"],["coloré","colorée","colorés","colorées","a","o v"]];
/* Adjectifs attributs pour « Amina est ___ » */
const LEX_ATTR=[["content","contente","contents","contentes"],["fatigué","fatiguée","fatigués","fatiguées"],["prêt","prête","prêts","prêtes"],["fier","fière","fiers","fières"],["heureux","heureuse","heureux","heureuses"],["courageux","courageuse","courageux","courageuses"],["surpris","surprise","surpris","surprises"],["sportif","sportive","sportifs","sportives"],["patient","patiente","patients","patientes"],["assis","assise","assis","assises"],["joyeux","joyeuse","joyeux","joyeuses"],["attentif","attentive","attentifs","attentives"],["inquiet","inquiète","inquiets","inquiètes"],["curieux","curieuse","curieux","curieuses"]];
const LIEU_ATTR=["aujourd'hui","ce matin","à la récréation","après le match","avant l'examen","pendant la fête","au retour des vacances","à la bibliothèque"];
/* Verbes du 1er groupe avec un complément (pour la chasse au verbe) */
const VP=[["jouer","au soccer dans le parc"],["regarder","un film en famille"],["chanter","une chanson en espagnol"],["danser","au festival du quartier"],["écouter","de la musique créole"],["cuisiner","des samoussas pour la fête"],["préparer","des tamales avec la famille"],["dessiner","un dragon pour le Nouvel An lunaire"],["visiter","le musée avec la classe"],["raconter","une histoire du Sénégal"],["apporter","du thé à la menthe"],["manger","du riz au jasmin"],["nager","dans le lac en été"],["patiner","sur la glace du parc"],["marcher","jusqu'à la bibliothèque"],["étudier","les fractions avec soin"],["travailler","au jardin communautaire"],["décorer","la classe pour Diwali"],["fêter","l'Aïd avec les cousins"],["parler","trois langues à la maison"],["inviter","les voisins pour Hanoukka"],["arroser","les tomates du balcon"],["ramasser","les feuilles mortes"],["lancer","la balle très haut"],["aimer","les mangues bien mûres"],["goûter","des pupusas salvadoriennes"],["tricoter","une tuque bien chaude"],["observer","les étoiles au chalet"],["compter","les oiseaux de la mangeoire"],["envoyer","une lettre aux grands-parents"],["payer","les billets du cinéma"],["acheter","des fruits au marché"],["commencer","le projet de sciences"],["partager","le dîner avec les amis"],["nettoyer","le tableau de la classe"],["essuyer","la vaisselle du souper"],["grimper","dans le grand érable"],["skier","sur la petite pente"],["photographier","les oies dans le ciel"],["réparer","un vieux vélo"],["gagner","la course de relais"],["chercher","un livre sur les volcans"]];
const SUJ_GR=[["Mes cousins",5],["Les élèves",5],["Nos voisines",5],["Ma grand-mère",2],["Le professeur",2],["La directrice",2],["Nous",3],["Vous",4],["Tu",1],["Je",0],["Ils",5],["Elle",2]];
/* Synonymes et contraires */
const SYN=[["content","joyeux"],["rapide","vite"],["commencer","débuter"],["finir","terminer"],["maison","demeure"],["peur","crainte"],["beau","joli"],["grand","immense"],["petit","minuscule"],["parler","discuter"],["regarder","observer"],["calme","tranquille"],["ami","copain"],["fatigué","épuisé"],["triste","malheureux"],["crier","hurler"],["aider","secourir"],["bizarre","étrange"],["drôle","amusant"],["gentil","aimable"],["froid","glacial"],["savoir","connaître"],["mince","fin"],["route","chemin"],["cadeau","présent"],["erreur","faute"],["vieux","âgé"],["réparer","arranger"],["solide","robuste"],["sale","malpropre"],["courageux","brave"],["voiture","automobile"],["bâtir","construire"],["donner","offrir"],["habiter","demeurer"],["grimper","escalader"],["énorme","gigantesque"],["timide","réservé"],["lancer","jeter"],["briller","scintiller"]];
const CONTR=[["chaud","froid"],["grand","petit"],["jour","nuit"],["entrer","sortir"],["monter","descendre"],["lourd","léger"],["vide","plein"],["ouvrir","fermer"],["gagner","perdre"],["propre","sale"],["rapide","lent"],["haut","bas"],["facile","difficile"],["jeune","vieux"],["sec","mouillé"],["allumer","éteindre"],["commencer","finir"],["devant","derrière"],["toujours","jamais"],["dur","mou"],["épais","mince"],["clair","sombre"],["joyeux","triste"],["dedans","dehors"],["avant","après"],["acheter","vendre"],["rire","pleurer"],["vrai","faux"],["poli","impoli"],["possible","impossible"],["proche","loin"],["large","étroit"],["doux","rugueux"],["calme","agité"],["premier","dernier"],["remplir","vider"],["oublier","se souvenir"],["attacher","détacher"],["souvent","rarement"],["court","long"]];
const FAMILLES=[["terre","terrain","enterrer","souterrain"],["dent","dentiste","dentifrice","dentaire"],["fleur","fleuriste","fleurir","floraison"],["lait","laitier","laiterie","allaiter"],["mer","marin","maritime","amerrir"],["jardin","jardinier","jardiner","jardinage"],["neige","neiger","enneigé","déneiger"],["chant","chanter","chanteur","chanson"],["glace","glacier","glacial","glaçon"],["lune","lunaire","alunir","lunette"],["main","manier","manette","menotte"],["roi","royal","royaume","royauté"],["école","écolier","écolière"],["froid","froideur","refroidir","froidement"],["dessin","dessiner","dessinateur","dessinatrice"],["sel","salé","saler","salière"],["nuit","nuitée","minuit"],["or","doré","dorer","dorure"],["jour","journée","journal","aujourd'hui"],["bois","boisé","boiserie"],["peur","peureux","apeuré"],["nom","nommer","surnom","prénom"],["voyage","voyager","voyageur","voyageuse"],["sport","sportif","sportive"],["plume","plumage","plumer","déplumé"],["fruit","fruitier","fruité"],["poisson","poissonnier","poissonnerie"],["laver","lavage","lavabo","lavoir"],["bain","baignoire","baigner","baignade"],["feuille","feuillage","feuillu","effeuiller"]];
/* Pluriels particuliers */
const PLUR=[["cheval","chevaux"],["journal","journaux"],["animal","animaux"],["hôpital","hôpitaux"],["bateau","bateaux"],["cadeau","cadeaux"],["oiseau","oiseaux"],["jeu","jeux"],["cheveu","cheveux"],["chou","choux"],["genou","genoux"],["hibou","hiboux"],["caillou","cailloux"],["bijou","bijoux"],["pou","poux"],["joujou","joujoux"],["travail","travaux"],["vitrail","vitraux"],["œil","yeux"],["clou","clous"],["trou","trous"],["festival","festivals"],["carnaval","carnavals"],["pneu","pneus"],["château","châteaux"],["feu","feux"],["nez","nez"],["souris","souris"],["prix","prix"],["bal","bals"]];
/* Mots jumeaux supplémentaires : [phrase, bonne réponse, autre] */
const HOMO2=[["Mamadou ___ un chat tigré.","a","à"],["Nous partons ___ Gaspé cet été.","à","a"],["Mei ___ peur des orages.","a","à"],["Le bus arrive ___ huit heures.","à","a"],["Ravi range ___ sac dans le casier.","son","sont"],["Les fraises ___ bien mûres.","sont","son"],["Aïcha et Nour ___ en quatrième année.","sont","son"],["Diego cherche ___ crayon rouge.","son","sont"],["___ souliers sont à Kofi.","Ces","Ses"],["Amina prête ___ livres à sa sœur.","ses","ces"],["Regarde ___ belles étoiles !","ces","ses"],["Wei a perdu ___ mitaines.","ses","ces"],["Veux-tu du jus ___ du lait ?","ou","où"],["___ as-tu caché le cadeau ?","Où","Ou"],["Je ne sais pas ___ est mon chandail.","où","ou"],["Arjun prend une pomme ___ une poire.","ou","où"],["Pose ton sac ___, près de la porte.","là","la"],["Inès ouvre ___ fenêtre.","la","là"],["Le chien est ___-bas, dans le jardin.","là","la"],["Sofia arrose ___ plante verte.","la","là"],["Youssef ___ Léa jouent aux échecs.","et","est"],["Le ciel ___ tout bleu ce matin.","est","et"],["Le gâteau ___ prêt.","est","et"],["Linh dessine un chat ___ un chien.","et","est"],["___ enfants chantent dans la chorale.","Les","Leur"].slice(0,0),["Ils ___ préparé une surprise.","ont","on"],["___ va au parc après l'école ?","On","Ont"],["Mes amis ___ une nouvelle balle.","ont","on"],["___ entend la pluie sur le toit.","On","Ont"],["Elle ___ appelle sa grand-mère au Maroc.","s'","c'"].slice(0,0),["Malik a mal ___ la tête.","à","a"],["Camila ___ deux frères.","a","à"],["Ce ___ mes bottes d'hiver.","sont","son"],["Hamza range ___ jouets.","ses","ces"],["Tu viens ___ tu restes ?","ou","où"],["Le chat dort ___ sur le tapis.","là","la"],["Olena ___ Fatou sont voisines.","et","est"],["Le lac ___ gelé en janvier.","est","et"],["Les élèves ___ fini leur projet.","ont","on"],["Ce soir, ___ mange des crêpes.","on","ont"]].filter(x=>x.length===3);
/* Dictée : [mot, phrase] */
const DICT2=[["toujours","Rayan arrive toujours à l'heure."],["parce que","Nadia sourit parce que le soleil brille."],["maintenant","Maintenant, Félix range ses crayons."],["pendant","Amina lit pendant le trajet en autobus."],["quelquefois","Quelquefois, Wei mange des raviolis chinois."],["beaucoup","Inès a beaucoup d'amis dans sa classe."],["ensemble","Mateo et Leïla chantent ensemble."],["hiver","L'hiver, Kofi fait de la raquette."],["printemps","Au printemps, Priya plante des fleurs."],["automne","En automne, les feuilles tombent."],["semaine","Cette semaine, Omar visite le musée."],["histoire","Mamie raconte une histoire du Viêt Nam."],["famille","La famille de Diego vient du Mexique."],["fenêtre","Thi Lan ouvre la fenêtre."],["bibliothèque","Ibrahim emprunte un livre à la bibliothèque."],["anniversaire","C'est l'anniversaire de Camila."],["chocolat","Haruto boit un chocolat chaud."],["oiseau","Un oiseau chante dans l'érable."],["vraiment","Ce gâteau est vraiment délicieux."],["aujourd'hui","Aujourd'hui, Ama porte sa robe jaune."],["demain","Demain, Ravi jouera au cricket."],["hier","Hier, Darya a vu une aurore boréale."],["longtemps","Moussa attend l'autobus depuis longtemps."],["voisin","Notre voisin parle portugais."],["drapeau","Le drapeau du Québec est bleu et blanc."],["pays","Fatou nous parle de son pays natal."],["langue","Joon-ho apprend une nouvelle langue."],["ami","Noah est un ami fidèle."],["école","L'école ouvre ses portes à huit heures."],["neige","La neige couvre la cour d'école."],["poisson","Santiago a pêché un poisson."],["merci","Dis merci à la bibliothécaire."],["voyage","Mariam prépare un long voyage."],["dimanche","Le dimanche, Karim joue au soccer."],["cousine","Ma cousine habite à Lyon."],["montagne","La montagne est couverte de sapins."],["chanson","Salma chante une chanson en arabe."],["cadeau","Lucas offre un cadeau à sa sœur."],["heureux","Adam est heureux de te voir."],["soleil","Le soleil se couche tôt en décembre."]];
/* Types de phrases (nouvelles) */
const TYPES2=[["Amina adore les mathématiques.","déclarative"],["Est-ce que Wei vient au parc ?","interrogative"],["Quelle belle surprise !","exclamative"],["Range ta chambre, Mateo.","impérative"],["Les élèves de Nadia visitent une ferme.","déclarative"],["Où habite la famille de Kofi ?","interrogative"],["Comme ce gâteau sent bon !","exclamative"],["Ferme la porte, s'il te plaît.","impérative"],["Priya parle hindi et français.","déclarative"],["As-tu vu le match de hockey ?","interrogative"],["Quel froid il fait ce matin !","exclamative"],["Écoutez bien la consigne.","impérative"],["Le ramadan dure environ un mois.","déclarative"],["Pourquoi le ciel est-il bleu ?","interrogative"],["Bravo pour ton dessin !","exclamative"],["Mettez vos bottes avant de sortir.","impérative"]];
/* Phrases à remettre en ordre */
const PHR2=["Amina joue du piano après l'école.","Wei aide sa grand-mère au marché.","Les amis de Kofi patinent sur le lac.","Inès écrit une lettre à sa cousine.","Mateo prépare une piñata pour la fête.","Le chat de Linh dort au soleil.","Ravi range ses livres dans son sac.","Fatou chante dans la chorale de l'école.","Nous visitons le Jardin botanique.","Haruto fabrique un cerf-volant rouge.","Leïla lit une bande dessinée.","Les élèves plantent des tournesols.","Youssef partage ses dattes avec ses amis.","Camila dessine une carte du Mexique.","Le hibou chasse pendant la nuit.","Mon voisin parle créole et français.","Darya observe la Lune avec une lunette.","Les feuilles tombent en automne.","Noah construit un fort de neige.","Ama porte un foulard très coloré."];

/* ---------- Sciences : fiches de faits ---------- */
/* [nom avec article, groupe, régime (null = on ne demande pas), couverture (null), naît d'un œuf ?] */
const ANIM=[["le castor","mammifère","herbivore","des poils",0],["l'ours noir","mammifère","omnivore","des poils",0],["le loup","mammifère","carnivore","des poils",0],["le cerf de Virginie","mammifère","herbivore","des poils",0],["l'orignal","mammifère","herbivore","des poils",0],["le raton laveur","mammifère","omnivore","des poils",0],["le dauphin","mammifère","carnivore",null,0],["la baleine bleue","mammifère",null,null,0],["la chauve-souris","mammifère",null,"des poils",0],["le phoque","mammifère","carnivore","des poils",0],["la vache","mammifère","herbivore","des poils",0],["le cheval","mammifère","herbivore","des poils",0],["le lapin","mammifère","herbivore","des poils",0],["le chameau","mammifère","herbivore","des poils",0],["le lion","mammifère","carnivore","des poils",0],["la girafe","mammifère","herbivore","des poils",0],["le zèbre","mammifère","herbivore","des poils",0],["le kangourou","mammifère","herbivore","des poils",0],["le panda géant","mammifère","herbivore","des poils",0],["le chimpanzé","mammifère","omnivore","des poils",0],["le cochon","mammifère","omnivore","des poils",0],["la chèvre","mammifère","herbivore","des poils",0],
 ["le harfang des neiges","oiseau","carnivore","des plumes",1],["le geai bleu","oiseau","omnivore","des plumes",1],["l'aigle","oiseau","carnivore","des plumes",1],["le canard","oiseau","omnivore","des plumes",1],["le manchot","oiseau","carnivore","des plumes",1],["l'autruche","oiseau","omnivore","des plumes",1],["la poule","oiseau","omnivore","des plumes",1],["le hibou","oiseau","carnivore","des plumes",1],["le colibri","oiseau",null,"des plumes",1],["le pic","oiseau",null,"des plumes",1],
 ["le saumon","poisson","carnivore","des écailles",1],["la truite","poisson","carnivore","des écailles",1],["le poisson rouge","poisson","omnivore","des écailles",1],["le requin","poisson","carnivore",null,null],["la perchaude","poisson","carnivore","des écailles",1],
 ["la couleuvre","reptile","carnivore","des écailles",null],["le crocodile","reptile","carnivore","des écailles",1],["la tortue","reptile",null,"des écailles",1],["l'iguane","reptile","herbivore","des écailles",1],
 ["la grenouille","amphibien",null,"une peau nue et humide",1],["la salamandre","amphibien",null,"une peau nue et humide",null],["le crapaud","amphibien",null,"une peau nue et humide",1],
 ["l'abeille","insecte","herbivore",null,1],["la fourmi","insecte","omnivore",null,1],["le papillon monarque","insecte","herbivore",null,1],["la coccinelle","insecte","carnivore",null,1],["la libellule","insecte","carnivore",null,1],["la sauterelle","insecte","herbivore",null,1],
 ["l'araignée","arachnide","carnivore",null,1],["l'escargot","mollusque","herbivore",null,1],["la pieuvre","mollusque","carnivore",null,1],["le homard","crustacé",null,null,1]];
const GROUPE_DEF={mammifère:"Un mammifère a des poils (ou très peu), respire de l'air et nourrit ses petits avec le lait de la mère.",oiseau:"Un oiseau a des plumes, un bec et deux ailes ; il pond des œufs.",poisson:"Un poisson vit dans l'eau, respire avec des branchies et a des nageoires.",reptile:"Un reptile a une peau couverte d'écailles sèches ; la plupart pondent des œufs.",amphibien:"Un amphibien vit dans l'eau quand il est jeune, puis souvent sur terre ; sa peau est nue et humide.",insecte:"Un insecte a 6 pattes et un corps en 3 parties : tête, thorax et abdomen.",arachnide:"Un arachnide, comme l'araignée, a 8 pattes : ce n'est pas un insecte.",mollusque:"Un mollusque a un corps mou, souvent protégé par une coquille.",crustacé:"Un crustacé, comme le homard ou le crabe, a une carapace et vit souvent dans l'eau."};
const REGIME_DEF={herbivore:"Un herbivore mange des plantes.",carnivore:"Un carnivore mange d'autres animaux.",omnivore:"Un omnivore mange des plantes et des animaux."};
/* [objet, conduit l'électricité, attiré par un aimant, flotte, laisse passer la lumière] (null = on ne demande pas) */
const OBJS=[["un clou en fer",1,1,0,0],["un trombone",1,1,0,0],["une épingle de sûreté",1,1,0,0],["des ciseaux en acier",1,null,0,0],["une vis en fer",1,1,0,0],["un fil de cuivre",1,0,0,0],["une canette d'aluminium",1,0,null,0],["du papier d'aluminium",1,0,null,0],["une bague en or",1,0,0,0],["une clé en métal",1,null,0,0],["un bouchon de liège",0,0,1,0],["une règle en plastique",0,0,null,0],["une feuille de papier",0,0,null,0],["une bille de verre",0,0,0,1],["une vitre",0,0,null,1],["une bouteille d'eau en plastique transparent",0,0,null,1],["une éponge",0,0,1,0],["une pomme",0,0,1,0],["une planche de bois",0,0,1,0],["un ballon de plage",0,0,1,0],["une plume",0,0,1,0],["une feuille d'arbre",0,0,1,0],["du carton",0,0,null,0],["un mouchoir en tissu",0,0,null,0],["une roche",0,null,0,0],["un élastique",0,0,null,0],["une gomme à effacer",0,0,null,0],["une tasse en céramique",0,0,null,0],["un verre",0,0,null,1],["une cuillère en bois",0,0,1,0]];
const CHG=[["Un glaçon fond au soleil.","la fusion"],["La neige fond au printemps.","la fusion"],["Le chocolat fond dans la main.","la fusion"],["La crème glacée coule sur le cornet.","la fusion"],["L'eau du lac gèle en hiver.","la solidification"],["On fabrique des glaçons au congélateur.","la solidification"],["La cire de la bougie durcit en refroidissant.","la solidification"],["La flaque d'eau disparaît au soleil.","l'évaporation"],["Le linge sèche sur la corde.","l'évaporation"],["De la buée se forme sur le miroir de la salle de bain.","la condensation"],["Des gouttes apparaissent sur un verre de limonade froide.","la condensation"],["La rosée se forme sur l'herbe le matin.","la condensation"],["Des nuages se forment dans le ciel.","la condensation"]];
const ETATS=[["le lait","liquide"],["l'air","gazeux"],["la vapeur d'eau","gazeux"],["une roche","solide"],["l'huile","liquide"],["le jus d'orange","liquide"],["le bois","solide"],["le sel","solide"],["l'hélium d'un ballon","gazeux"],["le miel","liquide"],["le beurre froid","solide"],["le vinaigre","liquide"],["la glace","solide"],["l'oxygène","gazeux"],["une pièce de monnaie","solide"],["l'eau du robinet","liquide"],["les bulles d'une boisson gazeuse","gazeux"],["le sable (chaque grain)","solide"]];
const PLANETES=[["Mercure","rocheuse","la plus proche du Soleil"],["Vénus","rocheuse","la plus chaude"],["la Terre","rocheuse","la seule où l'on connaît de la vie"],["Mars","rocheuse","surnommée la planète rouge"],["Jupiter","gazeuse","la plus grosse"],["Saturne","gazeuse","célèbre pour ses grands anneaux brillants"],["Uranus","gazeuse","qui tourne comme couchée sur le côté"],["Neptune","gazeuse","la plus éloignée du Soleil"]];
const SC_PLUS=[["Combien de temps la Terre met-elle pour faire un tour sur elle-même ?","Environ 24 heures",["Environ 1 heure","Environ 7 jours","Environ 365 jours"],"Une rotation complète dure environ 24 heures : c'est ce qui crée le jour et la nuit."],["Combien de temps la Terre met-elle pour faire le tour du Soleil ?","Environ 365 jours",["Environ 24 heures","Environ 30 jours","Environ 10 ans"],"Un tour complet autour du Soleil dure environ 365 jours et un quart : une année."],["Qu'est-ce que le Soleil ?","Une étoile",["Une planète","Une lune","Une comète"],"Le Soleil est une étoile : une énorme boule de gaz très chaude qui produit sa propre lumière."],["Pourquoi voit-on la Lune briller ?","Elle renvoie la lumière du Soleil",["Elle produit sa propre lumière","Elle est en feu","Elle est couverte de lampes"],"La Lune n'a pas de lumière propre : elle est éclairée par le Soleil."],["Qu'est-ce qui cause les saisons ?","L'inclinaison de l'axe de la Terre",["La distance de la Lune","Les nuages","Le vent"],"La Terre est penchée : selon sa position autour du Soleil, notre hémisphère reçoit plus ou moins de lumière."],["Environ combien de temps dure un cycle des phases de la Lune ?","Environ un mois",["Environ un jour","Environ une semaine","Environ un an"],"De la nouvelle lune à la nouvelle lune suivante, il faut environ 29 jours et demi."],["Quel organe pompe le sang dans tout le corps ?","Le cœur",["Les poumons","L'estomac","Le cerveau"],"Le cœur est un muscle qui pompe le sang jour et nuit."],["À quoi servent les poumons ?","À respirer",["À digérer","À penser","À voir"],"Les poumons font entrer l'oxygène de l'air dans le corps."],["Quel organe commande nos mouvements et nos pensées ?","Le cerveau",["Le foie","Le cœur","L'estomac"],"Le cerveau reçoit les messages des sens et commande le corps."],["Avec quel organe des sens sent-on les odeurs ?","Le nez",["Les oreilles","La langue","La peau"],"L'odorat est le sens du nez."],["Avec quel organe des sens goûte-t-on ?","La langue",["Le nez","Les yeux","La peau"],"Le goût est le sens de la langue."],["Combien d'os a environ le corps d'un adulte ?","206",["12","50","1000"],"Le squelette d'un adulte compte environ 206 os."],["Selon le Guide alimentaire canadien, quelle part de l'assiette devraient occuper les légumes et les fruits ?","La moitié",["Le quart","Rien du tout","Toute l'assiette"],"Le Guide alimentaire canadien conseille une demi-assiette de légumes et de fruits."],["Quelle boisson le Guide alimentaire canadien recommande-t-il en premier ?","L'eau",["La boisson gazeuse","Le jus sucré","La boisson énergisante"],"L'eau est la boisson à privilégier pour bien s'hydrater."],["Combien d'heures de sommeil conseille-t-on aux enfants de 6 à 12 ans ?","Entre 9 et 11 heures",["Entre 4 et 5 heures","Exactement 6 heures","Plus de 15 heures"],"Les Directives canadiennes recommandent de 9 à 11 heures de sommeil par nuit pour les 5 à 13 ans."],["On met du sel dans de l'eau et on mélange. Que se passe-t-il ?","Le sel se dissout",["Le sel flotte","Le sel devient du sucre","Rien ne change"],"Le sel se dissout : on ne le voit plus, mais l'eau devient salée."],["On met du sable dans de l'eau et on mélange. Que se passe-t-il ?","Le sable se dépose au fond",["Le sable se dissout","Le sable devient liquide","Le sable s'évapore"],"Le sable ne se dissout pas : il tombe au fond, on peut le séparer en filtrant."],["Comment séparer du sable mélangé à de l'eau ?","En filtrant",["En chauffant le sable","En ajoutant du sel","En secouant"],"Le filtre retient le sable et laisse passer l'eau."],["Quelle unité sert à mesurer une masse ?","Le kilogramme",["Le litre","Le mètre","La seconde"],"La masse se mesure en grammes et en kilogrammes, avec une balance."],["Quelle unité sert à mesurer un volume de liquide ?","Le litre",["Le kilogramme","Le centimètre","Le degré"],"Le volume se mesure en litres et en millilitres."],["Quand se forme une ombre ?","Quand un objet opaque bloque la lumière",["Quand il fait nuit","Quand un objet est transparent","Quand il pleut"],"L'ombre est la zone où la lumière ne passe pas, derrière un objet opaque."],["Une lampe de poche éclaire un ballon. Où est l'ombre ?","Derrière le ballon, du côté opposé à la lampe",["Entre la lampe et le ballon","Sur la lampe","Il n'y a jamais d'ombre"],"L'ombre se forme toujours du côté opposé à la source de lumière."],["Laquelle est une source de lumière ?","Une chandelle allumée",["Un miroir","La Lune","Un livre"],"Une source de lumière produit sa propre lumière ; le miroir et la Lune la renvoient seulement."],["Dans un circuit électrique, à quoi sert l'interrupteur ?","À ouvrir ou fermer le circuit",["À produire l'électricité","À rendre la pile plus lourde","À changer la couleur de l'ampoule"],"Interrupteur fermé : le courant passe. Ouvert : il ne passe plus."],["Pourquoi l'ampoule ne s'allume-t-elle pas si le circuit est ouvert ?","Le courant ne peut pas circuler",["La pile est trop petite","L'ampoule a peur","Il fait trop clair"],"Le courant électrique a besoin d'un chemin fermé (une boucle) pour circuler."],["Qu'est-ce qu'une espèce ?","Des êtres vivants qui peuvent se reproduire entre eux",["Tous les animaux qui ont la même couleur","Les animaux d'un même pays","Les plantes d'un jardin"],"Les individus d'une même espèce peuvent avoir des petits qui, à leur tour, pourront se reproduire."],["Dans un écosystème, qu'est-ce qu'un producteur ?","Une plante qui fabrique sa nourriture avec la lumière",["Un animal qui chasse","Un champignon qui pourrit","Un humain qui cuisine"],"Les plantes vertes produisent leur nourriture grâce à la lumière du Soleil."],["Quel est le rôle des vers de terre dans le sol ?","Ils décomposent les feuilles mortes et aèrent la terre",["Ils mangent les oiseaux","Ils produisent de la lumière","Ils font fondre la neige"],"Les vers de terre recyclent la matière morte et rendent le sol fertile."],["Laquelle est une énergie renouvelable ?","L'énergie du vent",["Le pétrole","Le charbon","Le gaz naturel"],"Le vent, le soleil et l'eau qui coule ne s'épuisent pas : ce sont des énergies renouvelables."],["D'où vient surtout l'électricité au Québec ?","De l'eau des barrages (hydroélectricité)",["Du charbon","Du pétrole","Des bougies"],"Au Québec, la très grande majorité de l'électricité vient des centrales hydroélectriques."]];
const SC_TRI2=[["Conducteur ou isolant ?",["Conducteur","Isolant"],[["Un clou en fer",0],["Un fil de cuivre",0],["Une clé en métal",0],["Du papier d'aluminium",0],["Une gomme à effacer",1],["Une règle en plastique",1],["Un bouchon de liège",1],["Une cuillère en bois",1],["Un élastique",1]]],["Flotte ou coule ?",["Flotte","Coule"],[["Un bouchon de liège",0],["Une pomme",0],["Une planche de bois",0],["Une plume",0],["Un clou en fer",1],["Une bille de verre",1],["Une roche",1],["Une bague en or",1]]],["Herbivore ou carnivore ?",["Herbivore","Carnivore"],[["La vache",0],["Le castor",0],["Le lapin",0],["La girafe",0],["Le loup",1],["Le lion",1],["Le harfang des neiges",1],["Le requin",1]]],["Source de lumière ou objet éclairé ?",["Source de lumière","Objet éclairé"],[["Le Soleil",0],["Une lampe allumée",0],["Une chandelle allumée",0],["Un écran allumé",0],["La Lune",1],["Un miroir",1],["Un livre",1],["Un mur blanc",1]]],["Énergie renouvelable ou non ?",["Renouvelable","Non renouvelable"],[["Le soleil",0],["Le vent",0],["L'eau des rivières",0],["Le bois des forêts replantées",0],["Le pétrole",1],["Le charbon",1],["Le gaz naturel",1]]],["Mammifère, oiseau ou poisson ?",["Mammifère","Oiseau","Poisson"],[["Le dauphin",0],["La chauve-souris",0],["Le phoque",0],["Le manchot",1],["L'autruche",1],["Le colibri",1],["Le saumon",2],["La truite",2],["Le requin",2]]]];
const SC_CYC2=[["Le cycle de vie d'une plante",["La graine","La germination","La jeune pousse","La plante adulte avec des fleurs","Le fruit avec de nouvelles graines"]],["Le cycle de vie de la poule",["L'œuf","Le poussin","La jeune poule","La poule adulte"]],["Les étapes de la vie humaine",["Le bébé","L'enfant","L'adolescent","L'adulte","La personne âgée"]],["Le cycle de l'eau",["L'eau s'évapore","La vapeur se condense en nuages","La pluie ou la neige tombe","L'eau ruisselle vers les rivières et la mer"]],["Une chaîne alimentaire de la forêt",["L'herbe","Le lièvre","Le renard"]],["Une chaîne alimentaire de l'Arctique",["Les algues","Le poisson","Le phoque","L'ours polaire"]],["Une chaîne alimentaire du champ",["Les graines","La souris","Le hibou"]],["Une chaîne alimentaire du jardin",["Les feuilles","La chenille","La mésange","L'épervier"]],["Le cycle de vie de la grenouille (détaillé)",["Les œufs","Le têtard sans pattes","Le têtard avec pattes arrière","Le têtard avec quatre pattes","La grenouille adulte"]]];
const SC_DEM2=[["Après avoir fait une expérience, que doit-on faire ?","Noter les résultats et les comparer à l'hypothèse",["Oublier les résultats","Changer les résultats","Recommencer sans réfléchir"],"On compare ce qu'on observe avec ce qu'on avait prédit."],["Pourquoi refait-on souvent une expérience plusieurs fois ?","Pour vérifier que les résultats sont fiables",["Pour perdre du temps","Parce que c'est obligatoire","Pour changer d'hypothèse"],"Si on obtient le même résultat plusieurs fois, on peut lui faire confiance."],["Dans une expérience juste, combien de choses change-t-on à la fois ?","Une seule",["Toutes","Aucune","Trois"],"On ne change qu'une chose à la fois pour savoir ce qui cause le résultat."],["Amina veut savoir si les plantes ont besoin de lumière. Que doit-elle faire ?","Placer une plante à la lumière et une autre dans le noir",["Arroser une seule plante","Peindre les plantes","Mettre les deux plantes au soleil"],"On compare deux plantes identiques : seule la lumière change."],["Que veut dire « observer » en sciences ?","Regarder attentivement avec ses sens et noter ce qu'on voit",["Deviner la réponse","Copier sur un ami","Faire du bruit"],"Observer, c'est utiliser ses sens et noter avec précision."],["Quel outil aide à présenter des résultats de mesures ?","Un tableau ou un diagramme",["Une gomme","Un ballon","Une chanson"],"Un tableau ou un diagramme rend les résultats faciles à lire et à comparer."],["Wei mesure la température de l'eau. Quel instrument utilise-t-il ?","Un thermomètre",["Une règle","Une balance","Une boussole"],"Le thermomètre mesure la température en degrés Celsius."],["Pourquoi porte-t-on des lunettes de protection dans certaines expériences ?","Pour protéger ses yeux",["Pour mieux paraître","Pour voir dans le noir","Pour aller plus vite"],"La sécurité d'abord : on protège ses yeux des éclaboussures."],["Qu'est-ce qu'une conclusion ?","La réponse à la question de départ, appuyée sur les résultats",["La première idée qu'on a eue","Le matériel utilisé","Le titre de l'expérience"],"La conclusion dit si l'hypothèse était vraie ou fausse, d'après les résultats."],["Une hypothèse s'est révélée fausse. Est-ce grave ?","Non, on apprend quelque chose et on peut en tester une autre",["Oui, il faut tout cacher","Oui, l'expérience est ratée pour toujours","Il faut changer les résultats"],"En sciences, une hypothèse fausse fait aussi avancer les connaissances."]];
const SC_TECH2=[["Quel instrument sert à mesurer une masse ?","La balance",["Le thermomètre","La règle","Le chronomètre"],"La balance mesure la masse en grammes ou en kilogrammes."],["Quel instrument indique le nord ?","La boussole",["La loupe","Le thermomètre","La balance"],"L'aiguille aimantée de la boussole pointe vers le nord."],["Quel instrument mesure la durée d'une course ?","Le chronomètre",["La règle","La balance","Le pluviomètre"],"Le chronomètre mesure le temps en secondes."],["Quel instrument mesure la quantité de pluie tombée ?","Le pluviomètre",["L'anémomètre","La boussole","La loupe"],"Le pluviomètre recueille la pluie pour la mesurer en millimètres."],["Quel instrument indique d'où vient le vent ?","La girouette",["Le thermomètre","Le pluviomètre","La balance"],"La girouette tourne et montre la direction du vent."],["Quelle machine simple est une rampe pour monter une charge ?","Le plan incliné",["La poulie","La roue","Le levier"],"Une rampe est un plan incliné : il faut moins de force pour monter la charge."],["Une balançoire à bascule est un exemple de…","Levier",["Plan incliné","Poulie","Vis"],"La bascule pivote autour d'un point d'appui : c'est un levier."],["Pour hisser un drapeau au mât, on utilise…","Une poulie",["Un plan incliné","Une vis","Un coin"],"La poulie change la direction de la force : on tire vers le bas pour monter le drapeau."],["Une hache qui fend le bois utilise quelle machine simple ?","Le coin",["La poulie","La roue","Le levier"],"Le coin est un objet en pointe qui sépare les matières."],["Pourquoi les poignées de casserole sont-elles souvent en plastique ou en bois ?","Parce que ces matériaux conduisent mal la chaleur",["Parce qu'ils sont plus lourds","Pour faire joli seulement","Parce qu'ils conduisent l'électricité"],"Le bois et le plastique sont de bons isolants thermiques : on ne se brûle pas."],["Quel matériau est le meilleur pour fabriquer une fenêtre ?","Le verre",["Le bois","Le carton","Le métal"],"Le verre est transparent : il laisse passer la lumière."],["Que faut-il faire avant de brancher un appareil électrique ?","Avoir les mains sèches",["Avoir les mains mouillées","Toucher les fils","Tirer sur le fil"],"L'eau conduit l'électricité : les mains mouillées sont dangereuses."],["Qu'est-ce que programmer un robot ?","Lui donner une suite d'instructions dans le bon ordre",["Le peindre","Le laver","Le démonter"],"Un programme est une liste d'instructions que la machine exécute une à une."],["Dans un programme, que fait une boucle « répéter 4 fois » ?","Elle refait les mêmes instructions 4 fois",["Elle arrête le programme","Elle efface tout","Elle fait une seule action"],"Une boucle évite d'écrire plusieurs fois la même instruction."]];
/* ---------- Histoire du Québec et du Canada ---------- */
const EVTS_QC=[...EVTS.filter(e=>e[0]!==1737),[1497,"Jean Cabot atteint l'île de Terre-Neuve"],[1670,"Fondation de la Compagnie de la Baie d'Hudson"],[1713,"Traité d'Utrecht : la France cède Terre-Neuve, la péninsule acadienne et la baie d'Hudson"]].sort((a,b)=>a[0]-b[0]);
const PERS_QC=[["Jean Cabot","Explorateur au service de l'Angleterre qui atteint Terre-Neuve en 1497"],["Jacques Cartier","Plante une croix à Gaspé en 1534 et visite Hochelaga en 1535"],["Donnacona","Chef iroquoien du village de Stadaconé, rencontré par Jacques Cartier"],["Samuel de Champlain","Fonde Québec en 1608"],["Laviolette","Fait construire le poste de Trois-Rivières en 1634, à la demande de Champlain"],["Maisonneuve","Fonde Ville-Marie (Montréal) en 1642 avec Jeanne Mance"],["Jeanne Mance","Cofondatrice de Ville-Marie, elle soigne les malades à l'Hôtel-Dieu"],["Marie de l'Incarnation","Religieuse ursuline qui enseigne aux filles à Québec"],["Jean Talon","Premier intendant de la Nouvelle-France, à partir de 1665"]];
const VOC_QC=[["seigneurie","Terre que le roi confie à un seigneur, qui la divise en lots pour les censitaires"],["censitaire","Habitant qui cultive une terre dans une seigneurie et paie le cens"],["corvée","Journées de travail gratuit dues au seigneur"],["coureur des bois","Homme qui part en forêt faire la traite des fourrures avec les Autochtones"],["intendant","Responsable de la justice, de la police et des finances en Nouvelle-France"],["gouverneur","Représentant du roi, chargé de l'armée et des relations avec les nations autochtones"],["Filles du Roy","Jeunes femmes envoyées par le roi pour fonder des familles en Nouvelle-France"],["engagé","Travailleur venu de France avec un contrat de quelques années"],["traite des fourrures","Échange de peaux de castor contre des objets européens"],["palissade","Clôture de pieux qui protège un village"],["canot d'écorce","Embarcation légère faite d'écorce de bouleau"],["portage","Transport du canot à pied pour contourner des rapides"],["wampum","Ceinture de perles de coquillage qui rappelle une entente ou un événement"],["habitant","Colon qui cultive sa terre en Nouvelle-France"],["missionnaire","Religieux venu faire connaître sa religion aux peuples autochtones"]];
const SOCIETES=["les Iroquoiens vers 1500","les Algonquiens vers 1500","les Français en Nouvelle-France vers 1645","les Canadiens en Nouvelle-France vers 1745","les Treize colonies vers 1745"];
const TRAITS=[[0,"Ils habitent des maisons longues"],[0,"Ils cultivent le maïs, la courge et le haricot (les Trois Sœurs)"],[0,"Les mères de clan choisissent les chefs"],[0,"Leurs villages sédentaires sont entourés d'une palissade"],[1,"Ils sont nomades et se déplacent selon les saisons"],[1,"Ils vivent surtout de la chasse, de la pêche et de la cueillette"],[1,"Ils habitent des wigwams faciles à transporter"],[2,"La colonie compte seulement quelques centaines d'habitants"],[2,"La traite des fourrures est la principale activité économique"],[2,"Une compagnie, les Cent-Associés, est chargée de peupler la colonie"],[3,"Environ 55 000 habitants vivent surtout le long du Saint-Laurent"],[3,"Le territoire est divisé en seigneuries"],[3,"Un gouverneur et un intendant représentent le roi de France"],[4,"Plus d'un million de colons y habitent"],[4,"Des assemblées élues (par certains hommes propriétaires) votent des lois"],[4,"De grands ports comme Boston commercent avec l'Angleterre"]];
/* ---------- Histoire de France (programme de CM1) ---------- */
const EVTS_FR=[[-600,"Des Grecs fondent la ville de Marseille (Massalia)"],[-52,"Vercingétorix se rend à Jules César après la bataille d'Alésia"],[800,"Charlemagne est couronné empereur"],[1226,"Louis IX (Saint Louis) devient roi"],[1515,"François Ier devient roi"],[1598,"Henri IV signe l'édit de Nantes"],[1643,"Louis XIV devient roi, à l'âge de quatre ans"],[1682,"Louis XIV installe la cour et le gouvernement à Versailles"],[1715,"Mort de Louis XIV"],[1789,"Prise de la Bastille, le 14 juillet"],[1792,"Proclamation de la République"],[1793,"Exécution de Louis XVI"],[1804,"Napoléon Bonaparte est sacré empereur"]];
const PERS_FR=[["Vercingétorix","Chef gaulois qui résiste à Jules César"],["Jules César","Général romain qui conquiert la Gaule"],["Clovis","Roi des Francs, il se fait baptiser"],["Charlemagne","Roi des Francs couronné empereur à Rome en l'an 800"],["Louis IX (Saint Louis)","Roi chrétien du XIIIe siècle"],["François Ier","Roi de la Renaissance, protecteur des arts et des lettres"],["Henri IV","Roi qui signe l'édit de Nantes en 1598"],["Louis XIV","Le « Roi-Soleil », qui installe la cour à Versailles en 1682"],["Louis XVI","Roi au moment de la Révolution, exécuté en 1793"],["Napoléon Bonaparte","Général devenu empereur des Français en 1804"]];
const VOC_FR=[["monarchie","Régime où le pouvoir est détenu par un roi ou une reine"],["république","Régime où les dirigeants sont choisis par les citoyens"],["empire","Régime dirigé par un empereur, souvent sur de vastes territoires"],["révolution","Changement brusque et profond de la façon de gouverner"],["noblesse","Groupe de familles qui ont des privilèges sous l'Ancien Régime"],["clergé","Ensemble des religieux"],["tiers état","Tous ceux qui ne sont ni nobles ni religieux : la grande majorité du peuple"],["château fort","Construction protégée par des murailles et des tours, au Moyen Âge"],["seigneur","Noble qui possède une terre et protège ceux qui y vivent"],["Renaissance","Époque de renouveau des arts et des sciences, au XVIe siècle"],["édit","Décision écrite du roi qui a force de loi"],["sacre","Cérémonie religieuse qui fait d'un homme le roi"],["Gaulois","Peuples celtes qui vivaient sur le territoire de la France actuelle"],["romanisation","Adoption de la langue et des coutumes des Romains"],["citoyen","Personne qui a des droits et des devoirs dans un pays"]];
const HIST_FR_Q=[["Où Louis XIV installe-t-il la cour et le gouvernement en 1682 ?","À Versailles",["À Chambord","À Québec","À Marseille"],"Le 6 mai 1682, Versailles devient le siège du gouvernement (source : Château de Versailles)."],["Quel peuple vivait en Gaule avant la conquête romaine ?","Les Gaulois",["Les Vikings","Les Incas","Les Aztèques"],"Les Gaulois étaient des peuples celtes."],["Quelle langue les Romains ont-ils apportée en Gaule ?","Le latin",["L'anglais","L'arabe","L'allemand"],"Le français vient en grande partie du latin."],["Pourquoi célèbre-t-on le 14 juillet en France ?","En souvenir de la prise de la Bastille en 1789",["Pour la naissance de Napoléon","Pour la fin de l'hiver","Pour l'élection du président"],"La prise de la Bastille est devenue le symbole de la Révolution française."],["Quelle déclaration est adoptée en août 1789 ?","La Déclaration des droits de l'homme et du citoyen",["Le traité de Paris","L'édit de Nantes","La Grande Paix"],"Elle affirme que les hommes naissent libres et égaux en droits."],["Que fait l'édit de Nantes signé par Henri IV en 1598 ?","Il définit les droits des protestants en France",["Il ferme les écoles","Il fonde le Canada","Il abolit la royauté"],"L'édit de Nantes définit les droits des protestants, avec une liberté de culte limitée à certains lieux (source : Larousse)."],["Quel est le surnom de Louis XIV ?","Le Roi-Soleil",["Le Bon Roi","Le Roi-Lune","Le Petit Caporal"],"Louis XIV avait choisi le Soleil comme emblème."],["Quelle devise la République française adopte-t-elle ?","Liberté, Égalité, Fraternité",["Je me souviens","Paix, Ordre et Bon gouvernement","Un pour tous"],"« Liberté, Égalité, Fraternité » est la devise de la République française."],["Qui dirige l'armée gauloise à Alésia ?","Vercingétorix",["Clovis","Charlemagne","Napoléon"],"Vercingétorix se rend à Jules César en 52 av. J.-C."]];
/* ---------- Géographie du Canada et de la France ---------- */
const PROV=[["Terre-Neuve-et-Labrador","St. John's"],["l'Île-du-Prince-Édouard","Charlottetown"],["la Nouvelle-Écosse","Halifax"],["le Nouveau-Brunswick","Fredericton"],["le Québec","Québec"],["l'Ontario","Toronto"],["le Manitoba","Winnipeg"],["la Saskatchewan","Regina"],["l'Alberta","Edmonton"],["la Colombie-Britannique","Victoria"],["le Yukon","Whitehorse"],["les Territoires du Nord-Ouest","Yellowknife"],["le Nunavut","Iqaluit"]];
const VILLES_CA=[["Montréal","le Québec"],["Vancouver","la Colombie-Britannique"],["Calgary","l'Alberta"],["Saskatoon","la Saskatchewan"],["Moncton","le Nouveau-Brunswick"],["Sherbrooke","le Québec"],["Gatineau","le Québec"],["Hamilton","l'Ontario"],["Ottawa","l'Ontario"],["Saguenay","le Québec"]];
const REG_FR=[["l'Île-de-France","Paris"],["l'Auvergne-Rhône-Alpes","Lyon"],["la Bourgogne-Franche-Comté","Dijon"],["la Bretagne","Rennes"],["le Centre-Val de Loire","Orléans"],["la Corse","Ajaccio"],["le Grand Est","Strasbourg"],["les Hauts-de-France","Lille"],["la Normandie","Rouen"],["la Nouvelle-Aquitaine","Bordeaux"],["l'Occitanie","Toulouse"],["les Pays de la Loire","Nantes"],["la Provence-Alpes-Côte d'Azur","Marseille"]];
const GEO_Q=[["Quelle est la capitale du Canada ?","Ottawa",["Montréal","Toronto","Québec"],"Ottawa, en Ontario, est la capitale du Canada."],["Quelle est la capitale de la France ?","Paris",["Lyon","Marseille","Bordeaux"],"Paris est la capitale de la France."],["Quels océans bordent le Canada ?","L'Atlantique, le Pacifique et l'Arctique",["Seulement l'Atlantique","L'océan Indien et le Pacifique","Aucun océan"],"Le Canada touche trois océans : Atlantique, Pacifique et Arctique."],["Quelle est la plus grande province du Canada par sa superficie ?","Le Québec",["L'Ontario","L'Île-du-Prince-Édouard","Le Manitoba"],"Le Québec est la plus grande province ; le Nunavut est le plus grand territoire."],["Quelle province compte le plus d'habitants ?","L'Ontario",["Le Yukon","La Nouvelle-Écosse","La Saskatchewan"],"L'Ontario est la province la plus peuplée du Canada."],["Quelles sont les langues officielles du Canada ?","Le français et l'anglais",["L'anglais seulement","L'espagnol et l'anglais","Le français seulement"],"Le Canada a deux langues officielles : le français et l'anglais."],["Quel grand fleuve traverse le Québec ?","Le Saint-Laurent",["La Loire","Le Mississippi","Le Nil"],"Le Saint-Laurent relie les Grands Lacs à l'océan Atlantique."],["Quel est le plus long fleuve de France ?","La Loire",["La Seine","Le Saint-Laurent","Le Rhône"],"La Loire est le plus long fleuve entièrement français ; elle se jette dans l'Atlantique."],["Quel fleuve traverse Paris ?","La Seine",["La Loire","La Garonne","Le Rhin"],"La Seine traverse Paris et se jette dans la Manche."],["Dans quelle mer se jette le Rhône ?","La mer Méditerranée",["La Manche","La mer du Nord","L'océan Arctique"],"Le Rhône passe à Lyon et se jette dans la Méditerranée."],["Quel fleuve forme une partie de la frontière entre la France et l'Allemagne ?","Le Rhin",["La Seine","La Loire","La Garonne"],"Le Rhin longe l'est de la France, près de Strasbourg."],["Dans quelle chaîne de montagnes se trouve le mont Blanc ?","Les Alpes",["Les Pyrénées","Les Vosges","Les Rocheuses"],"Le mont Blanc, dans les Alpes, est le plus haut sommet de France."],["Quelles montagnes séparent la France et l'Espagne ?","Les Pyrénées",["Les Alpes","Le Jura","Les Appalaches"],"Les Pyrénées forment la frontière avec l'Espagne."],["Où se trouve la Guyane, région française ?","En Amérique du Sud",["En Europe","En Asie","En Océanie"],"La Guyane est une région française d'Amérique du Sud, voisine du Brésil."],["Dans quel océan se trouve l'île de La Réunion ?","L'océan Indien",["L'océan Atlantique","L'océan Arctique","L'océan Pacifique"],"La Réunion est une région française de l'océan Indien."],["Dans quelle mer se trouvent la Guadeloupe et la Martinique ?","La mer des Caraïbes (les Antilles)",["La mer du Nord","La mer Baltique","La mer Méditerranée"],"La Guadeloupe et la Martinique sont des îles françaises des Antilles."],["Quelle est la capitale du Nunavut ?","Iqaluit",["Yellowknife","Whitehorse","Québec"],"Iqaluit est la capitale du Nunavut, créé en 1999."],["Quelle chaîne de montagnes se trouve dans l'ouest du Canada ?","Les Rocheuses",["Les Alpes","Les Pyrénées","Les Vosges"],"Les montagnes Rocheuses traversent l'Alberta et la Colombie-Britannique."]];
const FRONT_FR=[["la Belgique",1],["le Luxembourg",1],["l'Allemagne",1],["la Suisse",1],["l'Italie",1],["l'Espagne",1],["l'Andorre",1],["Monaco",1],["le Portugal",0],["les Pays-Bas",0],["l'Autriche",0],["le Danemark",0]];
/* ---------- Vivre ensemble : cultures du Canada et de la France ---------- */
const CULT_Q=[["Combien de nations autochtones y a-t-il au Québec ?","11",["2","5","25"],"Le Québec compte 11 nations autochtones : 10 Premières Nations et la nation inuite."],["Quelle nation vit surtout au Nunavik, dans le Grand Nord québécois ?","Les Inuit",["Les Wendat","Les Abénakis","Les Mohawks"],"Les Inuit habitent les villages du Nunavik."],["Wendake, près de Québec, est une communauté de quelle nation ?","Les Wendat (Hurons-Wendat)",["Les Cris","Les Inuit","Les Naskapis"],"Wendake est la communauté des Hurons-Wendat."],["Kahnawake, près de Montréal, est une communauté de quelle nation ?","Les Mohawks (Kanien'kehá:ka)",["Les Innus","Les Mi'gmaq","Les Atikamekw"],"Kahnawake, Kanesatake et Akwesasne sont des communautés mohawks."],["Dans quelle région habitent surtout les Cris (Eeyou Istchee) ?","Près de la baie James",["En Gaspésie","Sur l'île de Montréal","En Estrie"],"Les communautés cries sont situées dans la région de la baie James."],["Dans quelle région trouve-t-on les communautés mi'gmaq du Québec ?","En Gaspésie",["Au Nunavik","À Laval","En Abitibi seulement"],"Listuguj et Gesgapegiag sont des communautés mi'gmaq de la Gaspésie."],["Manawan, Wemotaci et Opitciwan sont des communautés de quelle nation ?","Les Atikamekw",["Les Inuit","Les Mohawks","Les Wendat"],"Ces communautés atikamekw se trouvent en Haute-Mauricie et dans Lanaudière."],["Odanak et Wôlinak sont des communautés de quelle nation ?","Les Abénakis",["Les Cris","Les Naskapis","Les Inuit"],"Odanak et Wôlinak sont situées près de la rivière Saint-François et de Bécancour."],["Qu'est-ce qu'un inukshuk ?","Un empilement de pierres construit par les Inuit",["Un bateau de pêche","Une danse","Un instrument de musique"],"L'inukshuk sert de repère dans le paysage du Nord."],["Quel jour est la Journée nationale des peuples autochtones au Canada ?","Le 21 juin",["Le 1er janvier","Le 14 juillet","Le 31 octobre"],"Le 21 juin, jour du solstice d'été, on célèbre les cultures des Premières Nations, des Inuit et des Métis."],["Quelle fête des lumières est célébrée notamment par des familles hindoues, sikhes et jaïnes ?","Diwali",["Hanoukka","Pâques","L'Halloween"],"Diwali, la fête des lumières, se célèbre avec des lampes, des feux d'artifice et des sucreries."],["Quelle fête marque la fin du mois de ramadan ?","L'Aïd el-Fitr",["Diwali","Noël","Le Nouvel An lunaire"],"Après un mois de jeûne pendant la journée, de nombreuses familles musulmanes célèbrent l'Aïd el-Fitr."],["Quelle fête juive dure huit jours et se célèbre en allumant les bougies d'un chandelier ?","Hanoukka",["Diwali","Kwanzaa","Holi"],"Chaque soir de Hanoukka, on allume une bougie de plus."],["Pendant quelle fête offre-t-on souvent des enveloppes rouges aux enfants ?","Le Nouvel An lunaire",["L'Aïd el-Fitr","La Saint-Jean-Baptiste","Noël"],"Au Nouvel An lunaire, fêté notamment dans les familles d'origine chinoise, vietnamienne et coréenne, les enveloppes rouges portent bonheur."],["Quelle fête du printemps se célèbre en lançant des poudres de couleur ?","Holi",["Hanoukka","Noël","L'Halloween"],"Holi, venue de l'Inde, est la fête des couleurs."],["Quelle fête marque le Nouvel An perse au premier jour du printemps ?","Norouz",["Kwanzaa","Diwali","Hanoukka"],"Norouz est célébré notamment par des familles iraniennes, afghanes et kurdes."],["Quand célèbre-t-on la Fête nationale du Québec ?","Le 24 juin",["Le 1er juillet","Le 14 juillet","Le 25 décembre"],"Le 24 juin, c'est la Fête nationale du Québec."],["Quand célèbre-t-on la fête du Canada ?","Le 1er juillet",["Le 24 juin","Le 11 novembre","Le 14 février"],"Le 1er juillet rappelle la Confédération de 1867."],["Quand célèbre-t-on la Fête nationale en France ?","Le 14 juillet",["Le 1er juillet","Le 24 juin","Le 1er mai"],"Le 14 juillet rappelle la prise de la Bastille et la fête de la Fédération."],["Au Canada, quel mois est le Mois de l'histoire des Noirs ?","Février",["Juillet","Octobre","Décembre"],"En février, on souligne l'apport des Canadiens noirs à l'histoire du pays."],["Quel jour célèbre-t-on la Journée internationale de la Francophonie ?","Le 20 mars",["Le 1er avril","Le 31 décembre","Le 4 juillet"],"Le 20 mars, on fête la langue française partout dans le monde."],["Dans quel pays le français est-il une langue officielle ?","Le Sénégal",["Le Brésil","Le Japon","Le Mexique"],"Le français est la langue officielle du Sénégal."],["Dans quel pays le français est-il une langue officielle avec le créole ?","Haïti",["L'Argentine","La Chine","L'Inde"],"En Haïti, le créole haïtien et le français sont les deux langues officielles."],["Dans quel pays parle-t-on français, néerlandais et allemand ?","La Belgique",["Le Portugal","Le Pérou","Le Kenya"],"La Belgique a trois langues officielles."],["Dans lequel de ces pays le français est-il une langue officielle ?","Madagascar",["La Russie","La Corée du Sud","L'Australie"],"À Madagascar, le malgache et le français sont des langues officielles."],["Que veut dire « Kwe » dans plusieurs langues autochtones du Québec ?","Bonjour",["Merci","Au revoir","Bonne nuit"],"« Kwe » est une salutation utilisée notamment en wendat, en innu et en atikamekw."]];
const SALUT=[["Hola","l'espagnol"],["Ni hao","le mandarin"],["Bonjou","le créole haïtien"],["Salam","l'arabe"],["Namasté","l'hindi"],["Xin chào","le vietnamien"],["Jambo","le swahili"],["Olá","le portugais"],["Ciao","l'italien"],["Merhaba","le turc"],["Annyeong","le coréen"],["Konnichiwa","le japonais"],["Dzień dobry","le polonais"],["Hello","l'anglais"]];
/* ---------- Histoire : questions supplémentaires ---------- */
const IROQ_Q2=[["Quelle nation iroquoienne habitait Stadaconé et Hochelaga au temps de Cartier ?","Les Iroquoiens du Saint-Laurent",["Les Inuit","Les Cris","Les Vikings"],"Les villages de Stadaconé (Québec) et d'Hochelaga (Montréal) étaient habités par les Iroquoiens du Saint-Laurent."],["Avec quoi les Iroquoiens fabriquaient-ils leurs pots ?","De l'argile",["Du métal","Du plastique","Du verre"],"Les femmes façonnaient des vases en argile, cuits au feu."],["Pourquoi les Iroquoiens déménageaient-ils leur village environ tous les 10 à 15 ans ?","Le sol s'épuisait et le bois devenait rare",["Pour suivre les touristes","À cause des tremblements de terre","Parce qu'ils s'ennuyaient"],"Après plusieurs années, la terre était moins fertile et il fallait aller plus loin pour le bois."],["Qu'est-ce qu'un clan chez les Iroquoiens ?","Un groupe de familles qui ont une ancêtre commune",["Une équipe de sport","Un bateau","Un type de maïs"],"Le clan regroupe des familles liées par la mère."],["Quel moyen de transport les Iroquoiens utilisaient-ils l'hiver ?","Les raquettes",["Le cheval","La voiture","Le train"],"Les raquettes permettaient de marcher sur la neige sans s'enfoncer."]];
const NF_Q2=[["Quel animal était recherché pour sa fourrure en Nouvelle-France ?","Le castor",["Le lion","Le chameau","Le kangourou"],"Les peaux de castor servaient à fabriquer des chapeaux de feutre en Europe."],["Avec qui les Français échangeaient-ils les fourrures ?","Les nations autochtones",["Les Japonais","Les Romains","Les Vikings"],"Les nations autochtones, expertes de la chasse et des routes de canot, étaient des partenaires essentiels de ce commerce."],["Quel objet européen était souvent échangé contre des fourrures ?","Des chaudrons de cuivre",["Des téléphones","Des bicyclettes","Des ordinateurs"],"Les chaudrons, haches, couteaux et tissus étaient très recherchés."],["Qui fonde Ville-Marie (Montréal) avec Maisonneuve en 1642 ?","Jeanne Mance",["Jacques Cartier","Louis XIV","Jean Talon"],"Paul de Chomedey de Maisonneuve et Jeanne Mance fondent Ville-Marie en 1642."],["Comment voyageait-on surtout en Nouvelle-France vers 1645 ?","En canot sur les rivières",["En train","En avion","En autobus"],"Les cours d'eau étaient les routes de l'époque."]];
const PLUS_Q2=[["Vers 1745, où vit la majorité des Canadiens ?","Le long du fleuve Saint-Laurent",["Dans les Rocheuses","Sur la côte du Pacifique","Au Nunavik"],"Les seigneuries s'alignent le long du fleuve, la principale route."],["Vers 1745, quelle est la principale activité des censitaires ?","L'agriculture",["L'exploitation du pétrole","La fabrication d'automobiles","Le tourisme"],"La plupart des Canadiens sont agriculteurs."],["Quelle forteresse française protège l'entrée du golfe du Saint-Laurent vers 1745 ?","Louisbourg",["Versailles","Le château Frontenac","La Bastille"],"La forteresse de Louisbourg, sur l'île Royale (Cap-Breton), défend la colonie."],["Quel chemin, construit dans les années 1730, relie Québec et Montréal par la terre ?","Le chemin du Roy",["La route 66","Le chemin de fer","L'autoroute 20"],"Le chemin du Roy est la première route terrestre entre les deux villes."],["Vers 1745, quelle colonie compte le plus d'habitants ?","Les Treize colonies",["La Nouvelle-France","Elles en ont autant","Aucune des deux"],"Les Treize colonies comptent plus d'un million d'habitants, contre environ 55 000 en Nouvelle-France."],["Que paie le censitaire à son seigneur chaque année ?","Le cens et les rentes",["L'impôt sur le revenu","Un loyer en dollars","Rien du tout"],"Le censitaire paie le cens et les rentes, en argent ou en produits de la ferme."],["Aux Forges du Saint-Maurice, que fabrique-t-on ?","Des objets en fer",["Des vêtements de laine","Des bateaux à vapeur","Du papier"],"Les Forges du Saint-Maurice produisent des poêles, des chaudrons et d'autres objets en fer."]];
const ECRIT2=[["Nomme deux activités des Algonquiens vers 1500.",[["chasse","chass"],["peche","pech"],["cueill"]],2,"Ils chassaient, pêchaient et faisaient la cueillette.",""],["Pourquoi les Iroquoiens entouraient-ils leur village d'une palissade ?",[["proteg","defend","securit"],["ennemi","attaque","animaux"]],1,"Pour protéger le village contre les attaques et les animaux.","village"],["Nomme deux objets que les Français échangeaient contre des fourrures.",[["chaudron"],["hache"],["couteau"],["tissu","couverture"],["perle"],["aiguille"]],2,"Des chaudrons, des haches, des couteaux, des tissus, des perles…","traite"],["Explique ce qu'est une seigneurie.",[["terre","territoire"],["seigneur"],["censitaire","habitant","lot"]],2,"C'est une terre que le roi confie à un seigneur, qui la divise en lots pour des censitaires.","seigneurie"],["Qui était le chef des Gaulois à Alésia ?",[["vercingetorix"]],1,"Vercingétorix.",""],["Quel roi a fait construire le château de Versailles ?",[["louis xiv","louis 14","roi soleil","roi-soleil"]],1,"Louis XIV, le Roi-Soleil.",""],["Que s'est-il passé le 14 juillet 1789 ?",[["bastille"],["prise","attaque","pris"]],1,"La prise de la Bastille par le peuple de Paris.",""],["Nomme deux fêtes célébrées par des familles de cultures différentes au Canada.",[["diwali"],["aid","aïd"],["hanoukka","hanouka"],["noel"],["nouvel an"],["holi"],["norouz","nowruz"],["kwanzaa"]],2,"Par exemple : Diwali, l'Aïd, Hanoukka, Noël, le Nouvel An lunaire…",""],["Pourquoi la traite des fourrures était-elle importante pour la Nouvelle-France ?",[["argent","riche","profit","commerce"],["castor","fourrure","chapeau"]],1,"Elle rapportait beaucoup d'argent : les peaux de castor étaient vendues en Europe.","castor"]];
/* ---------- Anglais : nouveaux thèmes ---------- */
const EN_VOC2={"Les transports":[["voiture","car"],["autobus","bus"],["vélo","bike"],["train","train"],["avion","plane"],["bateau","boat"],["camion","truck"],["métro","subway"],["moto","motorcycle"],["hélicoptère","helicopter"],["fusée","rocket"],["traversier","ferry"]],"Les sports":[["natation","swimming"],["patinage","skating"],["ski","skiing"],["course","running"],["soccer","soccer"],["basketball","basketball"],["baseball","baseball"],["tennis","tennis"],["danse","dancing"],["hockey","hockey"],["cricket","cricket"],["judo","judo"]],"La ville":[["bibliothèque","library"],["parc","park"],["hôpital","hospital"],["magasin","store"],["épicerie","grocery store"],["rue","street"],["pont","bridge"],["musée","museum"],["gare","train station"],["boulangerie","bakery"],["piscine","swimming pool"],["caserne de pompiers","fire station"]],"La nature":[["arbre","tree"],["fleur","flower"],["rivière","river"],["lac","lake"],["montagne","mountain"],["forêt","forest"],["étoile","star"],["nuage","cloud"],["vent","wind"],["mer","sea"],["plage","beach"],["île","island"]],"Les métiers":[["enseignant ou enseignante","teacher"],["médecin","doctor"],["infirmier ou infirmière","nurse"],["pompier ou pompière","firefighter"],["policier ou policière","police officer"],["cuisinier ou cuisinière","cook"],["agriculteur ou agricultrice","farmer"],["dentiste","dentist"],["pilote","pilot"],["vétérinaire","vet"],["scientifique","scientist"],["chauffeur ou chauffeuse d'autobus","bus driver"]],"Les actions":[["courir","run"],["sauter","jump"],["manger","eat"],["boire","drink"],["dormir","sleep"],["lire","read"],["écrire","write"],["chanter","sing"],["nager","swim"],["parler","speak"],["écouter","listen"],["marcher","walk"],["cuisiner","cook"],["dessiner","draw"]],"Le monde":[["drapeau","flag"],["pays","country"],["ville","city"],["langue","language"],["voisin ou voisine","neighbour"],["fête","party"],["cadeau","gift"],["carte","map"],["monde","world"],["ami ou amie","friend"],["voyage","trip"],["passeport","passport"]]};
const EN_ADJ=["happy","tired","hungry","ready","busy","sad","brave","kind","funny","cold","sick","excited","shy","strong","late"];
const EN_HAS=["a red bike","a big dog","two sisters","a new backpack","a pet fish","three cousins","a blue pencil case","a soccer ball","a funny cat","a library card"];
const EN_PLUR=[["child","children"],["man","men"],["woman","women"],["foot","feet"],["tooth","teeth"],["mouse","mice"],["sheep","sheep"],["fish","fish"],["box","boxes"],["bus","buses"],["baby","babies"],["knife","knives"],["leaf","leaves"],["person","people"],["dress","dresses"],["city","cities"]];
const EN_AN=["apple","egg","orange","elephant","umbrella","owl","igloo","ice cream","octopus","eagle","banana","dog","pencil","house","kite","lemon","rabbit","tiger","yo-yo","bike"];
/* ---------- Mathématiques : problèmes de la vie ---------- */
const PROB_T=[
 (n,g,cur)=>{const a=R(3,9),b=R(4,9);return [`${n} prépare ${a} plateaux de ${b} samoussas pour une fête. Combien de samoussas en tout ?`,a*b,"Multiplication : "+a+" × "+b+"."]},
 (n,g,cur)=>{const a=R(24,96),b=R(2,6),t=a-a%b;return [`${n} partage ${t} cartes de hockey également entre ${b} amis. Combien de cartes chaque ami reçoit-il ?`,t/b,"Division : "+t+" ÷ "+b+"."]},
 (n,g,cur)=>{const a=R(120,480),b=R(35,110);return [`${n} a ${a} perles pour faire des bracelets. ${g==="f"?"Elle":"Il"} en utilise ${b}. Combien lui en reste-t-il ?`,a-b,"Soustraction : "+a+" − "+b+"."]},
 (n,g,cur)=>{const a=R(125,450),b=R(130,450);return [`La bibliothèque du quartier de ${n} prête ${a} livres en janvier et ${b} en février. Combien de livres en tout ?`,a+b,"Addition : "+a+" + "+b+"."]},
 (n,g,cur)=>{const p=R(2,9),q=R(2,6);return [`${n} achète ${q} mangues à ${p} ${cur} chacune. Combien paie-t-${g==="f"?"elle":"il"} ?`,p*q,"Multiplication : "+q+" × "+p+" "+cur+"."]},
 (n,g,cur)=>{const b=R(10,50),c=R(3,9)*1;return [`${n} a ${b} ${cur}. ${g==="f"?"Elle":"Il"} achète un livre de ${c} ${cur}. Combien lui reste-t-il ?`,b-c,"Soustraction : "+b+" − "+c+"."]},
 (n,g,cur)=>{const r=R(3,8),c=R(4,9);return [`Dans la classe de ${n}, les pupitres sont placés en ${r} rangées de ${c}. Combien y a-t-il de pupitres ?`,r*c,"Multiplication : "+r+" × "+c+"."]},
 (n,g,cur)=>{const d=R(2,5)*10,h=R(1,3);return [`${n} lit ${d} minutes chaque jour pendant ${h*7} jours. Combien de minutes en tout ?`,d*h*7,"Multiplication : "+d+" × "+(h*7)+"."]},
 (n,g,cur)=>{const l=R(4,15),w=R(2,9);return [`${n} dessine un rectangle de ${l} cm sur ${w} cm. Quel est son périmètre ?`,2*(l+w),"Périmètre = 2 × ("+l+" + "+w+") cm."]},
 (n,g,cur)=>{const l=R(3,9),w=R(2,8);return [`Le potager de ${n} mesure ${l} m sur ${w} m. Quelle est son aire en mètres carrés ?`,l*w,"Aire = "+l+" × "+w+" m²."]},
 (n,g,cur)=>{const t=R(2,9)*4;return [`${n} a ${t} raviolis. ${g==="f"?"Elle":"Il"} en mange le quart. Combien en mange-t-${g==="f"?"elle":"il"} ?`,t/4,"Le quart, c'est diviser par 4 : "+t+" ÷ 4."]},
 (n,g,cur)=>{const t=R(3,20)*2;return [`${n} cueille ${t} fraises et en donne la moitié à son voisin. Combien en donne-t-${g==="f"?"elle":"il"} ?`,t/2,"La moitié, c'est diviser par 2 : "+t+" ÷ 2."]},
 (n,g,cur)=>{const a=R(1100,4800),b=R(1200,4800);return [`L'école de ${n} recueille ${a} canettes en mai et ${b} en juin. Combien de canettes en tout ?`,a+b,"Addition : "+a+" + "+b+"."]},
 (n,g,cur)=>{const c=R(3,9),b=R(6,12);return [`${n} range ${c*b} dattes dans des boîtes de ${b}. Combien de boîtes remplit-${g==="f"?"elle":"il"} ?`,c,"Division : "+(c*b)+" ÷ "+b+"."]},
 (n,g,cur)=>{const a=R(250,900),b=R(100,a-50);return [`La famille de ${n} roule ${a} km pour visiter des cousins. Après ${b} km, combien de kilomètres reste-t-il ?`,a-b,"Soustraction : "+a+" − "+b+"."]},
 (n,g,cur)=>{const p=R(3,8),k=R(3,7);return [`Un billet d'autobus coûte ${p} ${cur}. ${n} achète ${k} billets pour sa famille. Combien paie-t-${g==="f"?"elle":"il"} ?`,p*k,"Multiplication : "+k+" × "+p+" "+cur+"."]},
 (n,g,cur)=>{const a=R(15,45),b=R(15,45),c=R(10,40);return [`${n} marche ${a} minutes lundi, ${b} minutes mardi et ${c} minutes mercredi. Combien de minutes en tout ?`,a+b+c,"Addition : "+a+" + "+b+" + "+c+"."]}];
const MONNAIES=["$","€"];

/* ---------- Moteur : fabrique des questions à partir des fiches ----------
   Tout est déterministe (même ordre à chaque lancement) pour que la mémoire
   anti-répétition reste valable d'une partie à l'autre. */
function alea(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
const ech=(arr,k,seed)=>{const r=alea(seed),a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,k)};
const autres=(liste,exclus,k,seed)=>ech(liste.filter(x=>!exclus.includes(x)),k,seed);
const Cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const deArt=n=>/^le /.test(n)?"du "+n.slice(3):/^les /.test(n)?"des "+n.slice(4):"de "+n;
const fmtAn=y=>y<0?`${-y} av. J.-C.`:String(y);const fin_=s=>s.replace(/\.$/,"");
const RX_QC=/Québec|québécois|canadien|Canada|Saint-Laurent|Nouvelle-France|Ville-Marie|Iroquoien|Algonquien|seigneurie|censitaire|Terre-Neuve|Acadie|acadienne|Baie d'Hudson|Hochelaga|Cartier|Champlain|Treize colonies/i,RX_FR=/\bFrance\b|Versailles|Gaulois|Gaule|Louis XIV|Napoléon|Révolution française|€/;
const ECRIT_FR=[],HIST_QC=[],HIST_QC_VF=[],HIST_FR=[],HIST_FR_VF=[],GEO_CF=[],GEO_CF_VF=[],CULT=[],PROB_SEEDS=[];
(function elargirBassins(){
 /* ===== Français ===== */
 const genreTxt=(g,p)=>(g==="m"?"masculin":"féminin")+" "+(p?"pluriel":"singulier");
 const acc=[];
 LEX_N.forEach(([s,p,g,c],ni)=>LEX_A.forEach((A,ai)=>{if(!A[5].split(" ").includes(c))return;
  for(const pl of [0,1]){if(A[4]==="a"&&!pl&&/^[aeéèêiouhy]/i.test(s)&&false)continue;
   const k=(pl?2:0)+(g==="f"?1:0),f=A[k],det=pl?(A[4]==="b"?"les":"des"):(g==="m"?"un":"une"),nom=pl?p:s;
   const ph=A[4]==="b"?`${A[0]} → ${det} ___ ${nom}`:`${A[0]} → ${det} ${nom} ___`;
   const opts=[...new Set(A.slice(0,4))].filter(x=>x!==f);
   acc.push([ph,f,opts,`« ${nom} » est ${genreTxt(g,pl)} : l'adjectif s'accorde et s'écrit « ${f} ».`])}}));
 ACC.push(...ech(acc,800,11));
 const attr=[];
 PRENOMS.forEach(([n,g],ni)=>LEX_ATTR.forEach((A,ai)=>{if(g==="u")return;const f=A[g==="f"?1:0],lieu=LIEU_ATTR[(ni+ai)%LIEU_ATTR.length];
  attr.push([`${A[0]} → ${n} est ___ ${lieu}.`,f,[...new Set(A)].filter(x=>x!==f),`« ${n} » est un prénom ${g==="f"?"féminin":"masculin"} singulier : on écrit « ${f} ».`])}));
 const paires=[];for(let i=0;i<PRENOMS.length;i++){const j=(i*7+3)%PRENOMS.length;if(j===i||PRENOMS[i][1]==="u"||PRENOMS[j][1]==="u")continue;const [n1,g1]=PRENOMS[i],[n2,g2]=PRENOMS[j],A=LEX_ATTR[i%LEX_ATTR.length],ff=g1==="f"&&g2==="f",f=A[ff?3:2];
  paires.push([`${A[0]} → ${n1} et ${n2} sont ___.`,f,[...new Set(A)].filter(x=>x!==f),ff?`Deux prénoms féminins : féminin pluriel, « ${f} ».`:`Dès qu'il y a un masculin dans le groupe, on accorde au masculin pluriel : « ${f} ».`])}
 ACC.push(...ech(attr,450,12),...paires);
 /* Chasse au verbe */
 const ch=[],TEMPS3=[["pr","im"],["im","pr"],["fu","pr"]];
 const sujets=[...PRENOMS.map(([n])=>[n,2]),...SUJ_GR];
 sujets.forEach(([sj,p],si)=>VP.forEach(([inf,comp],vi)=>TEMPS3.forEach(([t,t2],ti)=>{const a=conj1(inf);if(a.err)return;const f=a.f(t,p)[0],f2=a.f(t2,p)[0];
  if(sj==="Je"&&/^[aeéèêiouhy]/i.test(f))return;
  const ph=`${sj} ${f} ${comp}.`;ch.push([ph,sj.split(" ").length,`${f} → ${f2}`])})));
 CHASSE.push(...ech(ch,1000,21));
 /* Classes de mots */
 const ACT={jouer:"dans la cour",sauter:"dans l'herbe",marcher:"dans la neige",grimper:"sur la clôture",chanter:"dans l'arbre",voler:"au-dessus du jardin",nager:"dans la rivière",brouter:"dans le pré",trotter:"dans le pré",butiner:"dans le jardin"};
 const AV={chien:["jouer","sauter","marcher"],chatte:["jouer","sauter","grimper"],cheval:["trotter","brouter"],jument:["trotter","brouter"],oiseau:["chanter","voler"],tortue:["marcher","nager"],lapin:["sauter","jouer"],souris:["grimper","trotter"],renard:["marcher","sauter"],vache:["brouter","marcher"],poule:["marcher"],ours:["marcher","grimper","nager"],baleine:["nager"],papillon:["voler"],abeille:["voler","butiner"],castor:["nager"],chèvre:["grimper","brouter"],cochon:["jouer","marcher"]};
 const ADJ_OK=["petit","grand","gros","joli","noir","blanc","brun","gris"];
 const cl=[];
 LEX_N.filter(x=>x[3]==="a"&&AV[x[0]]).forEach(([s,p,g])=>LEX_A.filter(A=>ADJ_OK.includes(A[0])).forEach(A=>AV[s].forEach(inf=>{const comp=ACT[inf];for(const pl of [0,1]){
  const a=conj1(inf),v=a.f("pr",pl?5:2)[0],adj=A[(pl?2:0)+(g==="f"?1:0)],nom=pl?p:s;
  if(A[4]==="a"&&!pl&&/^[aeéèêiouhy]/i.test(s))continue;
  const det=pl?"Les":(g==="m"?"Le":"La");
  if(A[4]==="b")cl.push([`${det} ${adj} ${nom} ${v} ${comp}.`,[[0,"d"],[1,"a"],[2,"n"],[3,"v"]]]);
  else cl.push([`${det} ${nom} ${adj} ${v} ${comp}.`,[[0,"d"],[1,"n"],[2,"a"],[3,"v"]]])}})));
 CL.push(...ech(cl,500,31));
 /* Vocabulaire */
 const synMots=SYN.flat(),conMots=CONTR.flat();
 SYN.forEach(([a,b],i)=>{VOC.push(["Synonymes",`Quel mot a presque le même sens que « ${a} » ?`,b,autres(synMots,[a,b],3,100+i),`« ${a} » et « ${b} » sont des synonymes : ils ont un sens très proche.`]);
  VOC.push(["Synonymes",`Quel mot a presque le même sens que « ${b} » ?`,a,autres(synMots,[a,b],3,200+i),`« ${b} » et « ${a} » sont des synonymes.`])});
 CONTR.forEach(([a,b],i)=>{VOC.push(["Contraires",`Quel est le contraire de « ${a} » ?`,b,autres(conMots,[a,b],3,300+i),`« ${a} » et « ${b} » sont des contraires.`]);
  VOC.push(["Contraires",`Quel est le contraire de « ${b} » ?`,a,autres(conMots,[a,b],3,400+i),`« ${b} » et « ${a} » sont des contraires.`])});
 FAMILLES.forEach((F,i)=>F.forEach((cue,k)=>{const r=F[(k+1)%F.length],aut=FAMILLES.filter((_,j)=>j!==i).flat();
  VOC.push(["Familles de mots",`Quel mot est de la même famille que « ${cue} » ?`,r,autres(aut,[],3,500+i*10+k),`${F.join(", ")} : ces mots ont la même racine.`])}));
 PLUR.forEach(([s,p],i)=>{const faux=[...new Set([s.replace(/s$|x$|z$/,"")+"s",s+"x",s.replace(/al$/,"aux").replace(/ail$/,"aux"),s+"es"])].filter(x=>x!==p&&x!==s).slice(0,3);
  VOC.push(["Le pluriel des noms",`Quel est le pluriel de « ${s} » ?`,p,faux,`Un ${s}, des ${p}.`])});
 LEX_N.forEach(([s,p,g],i)=>VOC.push(["Le genre des noms",`Quel déterminant va avec le nom « ${s} » ?`,g==="m"?"un":"une",[g==="m"?"une":"un"],`On dit « ${g==="m"?"un":"une"} ${s} » : ce nom est ${g==="m"?"masculin":"féminin"}.`]));
 HOMO.push(...HOMO2);DICT.push(...DICT2);TYPES.push(...TYPES2);PHR.push(...PHR2);
 /* ===== Sciences ===== */
 const groupes=Object.keys(GROUPE_DEF);
 ANIM.forEach(([nom,gr,reg,couv,oeuf],i)=>{const N=Cap(nom);
  SC_VIV.push([`À quel groupe d'animaux appartient ${nom} ?`,Cap(gr),autres(groupes,[gr],3,600+i).map(Cap),GROUPE_DEF[gr]]);
  if(reg)SC_VIV.push([`Selon son alimentation, ${nom} est…`,reg,["herbivore","carnivore","omnivore"].filter(x=>x!==reg),REGIME_DEF[reg]]);
  if(couv)SC_VIV.push([`Qu'est-ce qui couvre le corps ${deArt(nom)} ?`,Cap(couv),["des poils","des plumes","des écailles","une peau nue et humide"].filter(x=>x!==couv).map(Cap),GROUPE_DEF[gr]]);
  if(oeuf!==null)SC_VIV_VF.push([`${N} naît d'un œuf.`,!!oeuf,oeuf?`Vrai : ${nom} pond des œufs.`:`Faux : ${nom} est un mammifère ; le petit se développe dans le ventre de sa mère.`]);
  const piege=gr==="mammifère"?(/dauphin|baleine|phoque/.test(nom)?"poisson":/chauve/.test(nom)?"oiseau":"reptile"):gr==="arachnide"?"insecte":autres(groupes,[gr],1,700+i)[0];
  SC_VIV_VF.push([`${N} est un ${piege}.`,false,`Faux : ${nom} est un ${gr}. ${GROUPE_DEF[gr]}`]);
  const aut=autres(ANIM.filter(a=>a[1]!==gr).map(a=>Cap(a[0])),[],3,800+i);
  SC_VIV.push([`Lequel de ces animaux est un ${gr} ?`,N,aut,GROUPE_DEF[gr]])});
 const TCOND="Les métaux (fer, cuivre, aluminium, or…) conduisent l'électricité ; le bois, le plastique, le verre, le papier et le caoutchouc sont des isolants.",
  TAIM="Un aimant attire les objets en fer, en acier ou en nickel ; il n'attire pas l'aluminium, le cuivre, l'or, le bois, le verre ni le plastique.",
  TFLOT="Un objet flotte s'il est plus léger que la même quantité d'eau : le bois, le liège et les objets remplis d'air flottent souvent.",
  TLUM="Un objet transparent laisse passer la lumière (on voit à travers) ; un objet opaque la bloque et fait une ombre.";
 OBJS.forEach(([o,c,m,f,t],i)=>{
  if(c!==null)SC_MAT.push([`Est-ce ${/^[aeiouéh]/.test(o)?"qu'":"que "}${o} conduit l'électricité ?`,c?"Oui, c'est un conducteur":"Non, c'est un isolant",[c?"Non, c'est un isolant":"Oui, c'est un conducteur"],TCOND]);
  if(m!==null)SC_MAT.push([`Est-ce qu'un aimant attire ${o} ?`,m?"Oui, l'aimant l'attire":"Non, l'aimant ne l'attire pas",[m?"Non, l'aimant ne l'attire pas":"Oui, l'aimant l'attire"],TAIM]);
  if(f!==null)SC_MAT.push([`On dépose ${o} dans un bac d'eau. Que se passe-t-il ?`,f?"Ça flotte":"Ça coule",[f?"Ça coule":"Ça flotte"],TFLOT]);
  if(t!==null)SC_MAT_VF.push([`La lumière traverse ${o}.`,!!t,TLUM])});
 const chgs=["la fusion","la solidification","l'évaporation","la condensation"],TCHG="Fusion : solide → liquide. Solidification : liquide → solide. Évaporation : liquide → gaz. Condensation : gaz → liquide.";
 CHG.forEach(([ph,r],i)=>SC_MAT.push([`« ${ph} » Quel changement d'état est-ce ?`,Cap(r),chgs.filter(x=>x!==r).map(Cap),TCHG]));
 ETATS.forEach(([x,e])=>SC_MAT.push([`À la température de la pièce, ${x}, c'est…`,e,["solide","liquide","gazeux"].filter(y=>y!==e),"La matière existe sous trois états : solide (forme propre), liquide (prend la forme du contenant) et gazeux (occupe tout l'espace)."]));
 const noms=PLANETES.map(p=>Cap(p[0])),TPL="Mercure, Vénus, la Terre, Mars, Jupiter, Saturne, Uranus, Neptune : « Me Voici Tout Mouillé, J'ai Suivi Un Nuage ».";
 PLANETES.forEach(([p,ty,fait],i)=>{const rg=i+1+(i?"e":"re");
  SC_TER.push([`Quelle est la position de ${p} à partir du Soleil ?`,rg,autres(PLANETES.map((_,k)=>k+1+(k?"e":"re")),[rg],3,900+i),TPL]);
  SC_TER_VF.push([`${Cap(p)} est une planète ${ty==="rocheuse"?"gazeuse":"rocheuse"}.`,false,`Faux : ${p} est une planète ${ty}. Les quatre premières sont rocheuses, les quatre dernières sont des géantes gazeuses.`]);
  SC_TER.push([`Quelle planète est ${fait} ?`,Cap(p),autres(noms,[Cap(p)],3,950+i),TPL]);
  if(i<7)SC_TER.push([`Quelle planète vient juste après ${p} en s'éloignant du Soleil ?`,Cap(PLANETES[i+1][0]),autres(noms,[Cap(PLANETES[i+1][0]),Cap(p)],3,990+i),TPL])});
 SC_PLUS.forEach((q,i)=>(i<6?SC_TER:(i<15||i===25||i===26||i===27)?SC_VIV:SC_MAT).push(q));
 SC_TRI.push(...SC_TRI2);SC_CYC.push(...SC_CYC2);SC_DEM.push(...SC_DEM2);SC_TECH.push(...SC_TECH2);
 /* ===== Histoire ===== */
 IROQ_Q.push(...IROQ_Q2);NF_Q.push(...NF_Q2);PLUS_Q.push(...PLUS_Q2);ECRIT.push(...ECRIT2.filter(x=>!RX_FR.test(x[0])&&!/fêtes/.test(x[0])));ECRIT_FR.push(...ECRIT2.filter(x=>RX_FR.test(x[0])||/14 juillet/.test(x[0])));
 const ans=new Set(EVTS.map(e=>e[0]));EVTS.push(...EVTS_QC.filter(e=>!ans.has(e[0])));
 const evQ=(E,Q,VF,seed)=>{E.forEach(([y,t],i)=>{const ys=autres(E.map(e=>fmtAn(e[0])),[fmtAn(y)],3,seed+i);
   Q.push([`En quelle année : ${t} ?`,fmtAn(y),ys,`${t} : ${fin_(fmtAn(y))}.`]);
   const plusTard=E.filter(e=>e[0]>y);if(plusTard.length>=3){const a=ech(plusTard,3,seed+50+i);Q.push(["Lequel de ces événements s'est produit en premier ?",t,a.map(e=>e[1]),`${t} (${fmtAn(y)}) vient avant ${a.map(e=>`${e[1].toLowerCase()} (${fmtAn(e[0])})`).join(", ")}.`])}});
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){if(E[i][0]===E[j][0])continue;const sw=(i+j)%2,[A,B]=sw?[E[j],E[i]]:[E[i],E[j]];
   VF.push([`« ${A[1]} » a eu lieu avant « ${B[1]} ».`,A[0]<B[0],`${A[1]} : ${fin_(fmtAn(A[0]))}. ${B[1]} : ${fin_(fmtAn(B[0]))}.`])}};
 const persQ=(P,Q,seed)=>P.forEach(([n,d],i)=>{Q.push([`Qui était ${n} ?`,d,autres(P.map(p=>p[1]),[d],3,seed+i),`${n} : ${d}.`]);Q.push([`De qui s'agit-il ? ${d}.`,n,autres(P.map(p=>p[0]),[n],3,seed+40+i),`${n} : ${d}.`])});
 const vocQ=(Vv,Q,seed)=>Vv.forEach(([m,d],i)=>{Q.push([`Que veut dire « ${m} » ?`,d,autres(Vv.map(v=>v[1]),[d],3,seed+i),`${Cap(m)} : ${d}.`]);Q.push([`Quel mot correspond à cette définition : ${d} ?`,Cap(m),autres(Vv.map(v=>Cap(v[0])),[Cap(m)],3,seed+40+i),`${Cap(m)} : ${d}.`])});
 evQ(EVTS_QC,HIST_QC,HIST_QC_VF,1100);persQ(PERS_QC,HIST_QC,1300);vocQ(VOC_QC,HIST_QC,1400);
 TRAITS.forEach(([s,t],i)=>{HIST_QC.push([`À quelle société correspond cette description : « ${t} » ?`,Cap(SOCIETES[s]),autres(SOCIETES.map(Cap),[Cap(SOCIETES[s])],3,1500+i),`${t} : ${SOCIETES[s]}.`]);
  SOCIETES.forEach((so,k)=>HIST_QC_VF.push([`Cette description convient ${so.replace(/^les /,"aux ")} : « ${t} ».`,k===s,k===s?`Vrai : cela décrit bien ${so}.`:`Faux : cette description correspond ${SOCIETES[s].replace(/^les /,"aux ")}.`]))});
 evQ(EVTS_FR,HIST_FR,HIST_FR_VF,2100);persQ(PERS_FR,HIST_FR,2300);vocQ(VOC_FR,HIST_FR,2400);HIST_FR.push(...HIST_FR_Q);
 /* ===== Géographie ===== */
 PROV.forEach(([p,c],i)=>{GEO_CF.push([`Quelle est la capitale ${deArt(p)} ?`,c,autres(PROV.map(x=>x[1]),[c],3,3000+i),`${c} est la capitale ${deArt(p)}.`]);GEO_CF.push([`${c} est la capitale de quelle province ou de quel territoire ?`,Cap(p),autres(PROV.map(x=>Cap(x[0])),[Cap(p)],3,3050+i),`${c} est la capitale ${deArt(p)}.`])});
 VILLES_CA.forEach(([v,p],i)=>GEO_CF.push([`Dans quelle province se trouve ${v} ?`,Cap(p),autres([...new Set(PROV.slice(0,10).map(x=>Cap(x[0])))],[Cap(p)],3,3100+i),`${v} se trouve dans la province ${deArt(p)}.`]));
 REG_FR.forEach(([r,c],i)=>{GEO_CF.push([`Quel est le chef-lieu de la région ${r.replace(/^(l'|la |le |les )/,"")} ?`,c,autres(REG_FR.map(x=>x[1]),[c],3,3200+i),`${c} est le chef-lieu ${deArt(r)}.`]);GEO_CF.push([`${c} est le chef-lieu de quelle région de France ?`,Cap(r),autres(REG_FR.map(x=>Cap(x[0])),[Cap(r)],3,3250+i),`${c} est le chef-lieu ${deArt(r)}.`])});
 GEO_CF.push(...GEO_Q);
 FRONT_FR.forEach(([p,v])=>GEO_CF_VF.push([`La France métropolitaine a une frontière terrestre avec ${p}.`,!!v,v?`Vrai : la France touche ${p}.`:`Faux : la France ne touche pas ${p}.`]));
 /* ===== Vivre ensemble ===== */
 CULT.push(...CULT_Q);SALUT.forEach(([s,l],i)=>CULT.push([`Dans quelle langue dit-on « ${s} » pour saluer ?`,Cap(l),autres(SALUT.map(x=>Cap(x[1])),[Cap(l)],3,4000+i),`« ${s} » veut dire bonjour en ${l.replace(/^(l'|le |la )/,"")}.`]));
 /* ===== Anglais ===== */
 const dejaEn=new Set(Object.values(EN_VOC).flat().map(x=>x[1]));
 for(const [cat,L] of Object.entries(EN_VOC2)){const neuf=L.filter(x=>!dejaEn.has(x[1]));if(neuf.length>=4)EN_VOC[cat]=neuf}
 const sp=new Set(EN_SPELL);Object.values(EN_VOC2).flat().forEach(([,e])=>{if(/^[a-z]+$/.test(e)&&e.length>=3&&!sp.has(e)){sp.add(e);EN_SPELL.push(e)}});
 const gr=[];PRENOMS.forEach(([n],i)=>EN_ADJ.forEach((a,k)=>gr.push([`${n} ___ ${a}.`,"is",["are","am"],"Une seule personne (he, she ou un prénom) : on utilise « is »."])));
 EN_GR.push(...ech(gr,250,5000));
 for(let i=0;i<100;i++){const [n1]=PRENOMS[i%PRENOMS.length],[n2]=PRENOMS[(i*5+11)%PRENOMS.length],a=EN_ADJ[i%EN_ADJ.length];if(n1!==n2)EN_GR.push([`${n1} and ${n2} ___ ${a}.`,"are",["is","am"],"Deux personnes ou plus : on utilise « are »."])}
 [["I","am"],["You","are"],["We","are"],["They","are"],["He","is"],["She","is"],["It","is"]].forEach(([p,v])=>EN_ADJ.forEach(a=>EN_GR.push([`${p} ___ ${a}.`,v,["am","is","are"].filter(x=>x!==v),"I am · you are · he/she/it is · we are · they are."])));
 const hs=[];PRENOMS.forEach(([n],i)=>EN_HAS.forEach(o=>hs.push([`${n} ___ ${o}.`,"has",["have","is"],"Avec he, she ou un prénom, « have » devient « has »."])));EN_GR.push(...ech(hs,200,5100));
 ["I","You","We","They"].forEach(p=>EN_HAS.forEach(o=>EN_GR.push([`${p} ___ ${o}.`,"have",["has","is"],"I, you, we, they : « have »."])));
 EN_PLUR.forEach(([s,p])=>EN_GR.push([`One ${s}, two ___.`,p,[...new Set([s+"s",s+"es",p+"s"])].filter(x=>x!==p).slice(0,2),`Pluriel : one ${s}, two ${p}.`]));
 EN_AN.forEach(w=>{const an=/^[aeiou]/.test(w);EN_GR.push([`I see ___ ${w}.`,an?"an":"a",[an?"a":"an"],"On met « an » devant un son de voyelle (an apple), « a » devant un son de consonne (a dog)."])});
 /* ===== Mathématiques : problèmes ===== */
 PRENOMS.forEach((P,ni)=>{if(P[1]==="u")return;PROB_T.forEach((_,ti)=>PROB_SEEDS.push([ni,ti]))});
})();
/* ---------- Nouveaux jeux ---------- */
function qProbleme(){const [ni,ti]=tire("PROB",PROB_SEEDS),[n,g]=PRENOMS[ni],cur=S.prog==="fr"?"€":S.prog==="qc"?"$":MONNAIES[(ni+ti)%2],[q,r,t]=PROB_T[ti](n,g,cur),rs=String(r);
 return {type:"choix",tag:"Problème",html:esc(q),hint:"Lis bien le problème, puis choisis la réponse.",opts:melange(quatre(rs,[String(r+1),String(r-1),String(r+10),String(Math.max(1,r-10)),String(r*2)],()=>String(r+R(2,9)))),rep:rs,ok:`Réponse : ${rs}. ${t}`,truc:t}}
const mixQ=(Q,VF,tag)=>Math.random()<.65||!VF.length?qcm(tire(tag+"_Q",Q),tag):vf(tire(tag+"_VF",VF),"Vrai ou faux");
function qHistQC(){return mixQ(HIST_QC,HIST_QC_VF,"Québec et Canada")}
function qHistFR(){if(Math.random()<.15&&ECRIT_FR.length){const [qq,mots,min,mod,ill]=tire("ECRIT_FR",ECRIT_FR);return {type:"ecrit",tag:"Réponds en tes mots",html:esc(qq),hint:"Écris une ou deux phrases complètes.",mots,min,ok:mod,truc:"",illu:ill,lourd:1}}return mixQ(HIST_FR,HIST_FR_VF,"Histoire de France")}
function qGeoCF(){return mixQ(GEO_CF,GEO_CF_VF,"Géographie")}
function qCultures(){return qcm(tire("CULT",CULT),"Vivre ensemble")}
/* ---------- Défi de la semaine : change automatiquement chaque lundi ---------- */
const numSemaine=()=>Math.floor((Date.now()/864e5+3)/7);
function jeuxSemaine(){const ks=Object.keys(JEUX).filter(k=>jeuPermis(k)&&!k.startsWith("inedit_")&&k!=="dictee"&&k!=="en_dire"&&k!=="en_epel"&&k!=="blocs"&&k!=="sclab");
 const parM={};ks.forEach(k=>(parM[JEUX[k][0]]=parM[JEUX[k][0]]||[]).push(k));const w=numSemaine();
 return Object.keys(parM).map((m,i)=>ech(parM[m],1,w*31+i)[0])}
function compteBassin(){const tailles={ACC,CHASSE,CL,VOC,HOMO,DICT,TYPES,PHR,SC_VIV,SC_VIV_VF,SC_MAT,SC_MAT_VF,SC_TER,SC_TER_VF,SC_TRI,SC_CYC,SC_DEM,SC_TECH,IROQ_Q,IROQ_VF,NF_Q,NF_VF,PLUS_Q,PLUS_VF,ECRIT,EVTS,HIST_QC,HIST_QC_VF,HIST_FR,HIST_FR_VF,EN_GR,EN_SPELL,PROB_SEEDS};
 const o={};let tot=0;for(const [k,v] of Object.entries(tailles)){o[k]=v.length;tot+=v.length}const env=Object.values(EN_VOC).flat().length*2;o.EN_VOC_x2=env;tot+=env;o.TOTAL=tot;return o}

/* =====================================================================
   CATALOGUE DES JEUX
   ===================================================================== */
const ICO_CARTE=`<svg viewBox="0 0 40 40"><path d="M4 9l10-4 12 4 10-4v26l-10 4-12-4-10 4z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M14 5v26M26 9v26" stroke="currentColor" stroke-width="2.5"/></svg>`;
const ICO_PLUME=`<svg viewBox="0 0 40 40"><path d="M8 32l4-12L28 4l8 8-16 16z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M8 32l6-2M22 10l8 8" stroke="currentColor" stroke-width="3"/></svg>`;
const ICO_OREILLE=`<svg viewBox="0 0 40 40"><path d="M12 16a9 9 0 1 1 16 6c-2 3-5 4-5 8a5 5 0 0 1-9 2" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M17 17a4 4 0 0 1 7-2" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
const ICO_BLOCS=`<svg viewBox="0 0 40 40"><rect x="3" y="5" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M9 5v18M15 5v18M3 11h18M3 17h18" stroke="currentColor" stroke-width="1.2"/><rect x="25" y="5" width="5" height="30" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="33" y="29" width="5" height="5" fill="currentColor"/><rect x="5" y="29" width="5" height="5" fill="currentColor"/><rect x="13" y="29" width="5" height="5" fill="currentColor"/></svg>`;
const JEUX={
 conj:["fr","Conjugue !","Remplis le tableau de conjugaison au complet",qConjTable,"-ons"],
 chasse:["fr","Chasse au verbe","Repère le verbe conjugué dans la phrase",qChasse,"Vb"],
 classes:["fr","Classe les mots","Nom, déterminant, adjectif ou verbe ?",qClasses,"Nom"],
 bacs:["fr","Les bacs à mots","Glisse chaque mot dans le bon bac",qBacs,"N·D"],
 homo:["fr","Les mots jumeaux","a/à, son/sont, ces/ses, ou/où, la/là…",qHomo,"a/à"],
 accords:["fr","Accords et pluriels","Le nom, l'adjectif et le verbe s'accordent",qAccord,"-s"],
 phrases:["fr","Les phrases","Mots mêlés, types de phrases et phrases à écrire",qPhrase,"Abc."],
 vocab:["fr","Vocabulaire","Synonymes, contraires, familles de mots, expressions",qVocab,"Syn."],
 dictee:["fr","La dictée","Écoute le mot, puis écris-le au clavier ou à la main",qDictee,ICO_OREILLE],
 tables:["ma","Tables × et ÷","Tape la réponse le plus vite possible",qTables,"×"],
 calcul:["ma","Calcul et suites","Additions, soustractions, multiplications, divisions",qCalcul,"+−"],
 nombres:["ma","Les grands nombres","Position, arrondi, comparaison jusqu'à 100 000",qNombres,"10⁵"],
 fractions:["ma","Fractions et décimaux","Parts, équivalences, dixièmes et centièmes",qFractions,"½"],
 geo:["ma","Géométrie","Figures, angles, droites et solides",qGeo,"△"],
 mesure:["ma","Mesure et temps","L'heure, les unités, le périmètre et l'aire",qMesure,"cm"],
 stats:["ma","Diagrammes et hasard","Lis un diagramme, prédis le hasard",qStats,"%"],
 blocs:["ma","L'atelier des groupements","Déplace des blocs : unités, dizaines, centaines, milliers",qBlocs,ICO_BLOCS],
 iroq:["hi","Les Iroquoiens vers 1500","Maisons longues, Trois Sœurs, mères de clan",qIroq,"ILL:maisonLongue"],
 nf:["hi","La Nouvelle-France vers 1645","Champlain, Ville-Marie, la traite des fourrures",qNF,"ILL:navire"],
 cartes:["hi","Les cartes de l'histoire","Situe les lieux et trace des trajets sur la carte",qCartes,ICO_CARTE],
 temps:["hi","La ligne du temps","Remets les événements dans l'ordre",qTemps,"→"],
 paires:["hi","Qui fait quoi ?","Associe chaque personnage ou mot à sa définition",qPairesP,"⇄"],
 compare:["hi","Iroquoiens ou Français ?","Trie les caractéristiques des deux sociétés",qCompare,"VS"],
 ecrit:["hi","Réponds en tes mots","Écris ta réponse au clavier ou à la main",qEcrit,ICO_PLUME],
 plus:["hi","Pour aller plus loin : 1745","La Nouvelle-France et les Treize colonies",qPlus,"ILL:seigneurie"],
 scviv:["sc","L'univers vivant","Plantes, animaux, chaînes alimentaires",qSciViv,"ILL:plante"],
 scmat:["sc","La matière et l'énergie","États de l'eau, aimants, électricité, machines simples",qSciMat,"H₂O"],
 scter:["sc","La Terre et l'espace","Jour et nuit, saisons, planètes, cycle de l'eau",qSciTer,"ILL:espace"],
 scsch:["sc","Les schémas","Touche la bonne partie du schéma",qSciSch,"ILL:eau"],
 sctri:["sc","Trie en sciences","Vivant ou non, solide ou liquide, conducteur ou isolant…",qSciTri,"⇆"],
 sccyc:["sc","Cycles et chaînes","Cycles de vie, cycle de l'eau, chaînes alimentaires",qSciCyc,"↻"],
 sclab:["sc","Le laboratoire","Teste des objets dans un circuit électrique",qLabo,"ILL:circuit"],
 sctech:["sc","La technologie","Instruments, matériaux, outils et sécurité",qSciTech,"⚙"],
 scdem:["sc","La démarche scientifique","Question, hypothèse, expérience, conclusion",qSciDem,"?→!"],
 en_dire:["en","Say it!","Écoute et prononce les mots comme un anglophone",qEnDire,MIC],
 en_vocab:["en","Vocabulary","Les mots de tous les jours : couleurs, animaux, école…",qEnVocab,"ABC"],
 en_ecoute:["en","Listen and choose","Écoute et touche la bonne réponse",qEnEcoute,ICO_OREILLE],
 en_lire:["en","Reading","Lis de courts textes et réponds aux questions",qEnLire,"Read"],
 en_parler:["en","Useful sentences","Les phrases pour parler en classe et dans la vie",qEnParler,"Hi!"],
 en_gram:["en","Grammar","Is ou are ? Has ou have ? Les pluriels…",qEnGram,"is/are"],
 en_ordre:["en","Sentence scramble","Remets les mots anglais dans l'ordre",qEnOrdre,"→"],
 en_epel:["en","Spelling","Écoute le mot anglais et écris-le",qEnEpel,ICO_PLUME],
 en_paires:["en","Match it!","Associe chaque mot français à sa traduction",qEnPaires,"⇄"],
 inedit_fr:["fr","Questions inédites","Claude invente de nouvelles questions à chaque fois",()=>qInedit("fr"),"✦"],
 inedit_ma:["ma","Questions inédites","Claude invente de nouvelles questions à chaque fois",()=>qInedit("ma"),"✦"],
 inedit_hi:["hi","Questions inédites","Claude invente de nouvelles questions à chaque fois",()=>qInedit("hi"),"✦"],
 inedit_sc:["sc","Questions inédites","Claude invente de nouvelles questions à chaque fois",()=>qInedit("sc"),"✦"],
 inedit_en:["en","Questions inédites","Claude invente de nouvelles questions à chaque fois",()=>qInedit("en"),"✦"]};
SITES.push({d:"lumni.fr",n:"Lumni",t:"Vidéos et jeux éducatifs du service public français, du primaire au secondaire.",m:["fr","ma","hi","sc","en"],u:"https://www.lumni.fr"},
 {d:"fondation-lamap.org",n:"La main à la pâte",t:"Fondation française pour les sciences à l'école : expériences et défis.",m:["sc"],u:"https://fondation-lamap.org"},
 {d:"chateauversailles.fr",n:"Château de Versailles",t:"Le château de Louis XIV, pour l'histoire de France.",m:["hi"],u:"https://www.chateauversailles.fr"},
 {d:"pier21.ca",n:"Musée canadien de l'immigration du Quai 21",t:"Histoires de familles venues s'installer au Canada.",m:["hi"],u:"https://pier21.ca"},
 {d:"quebec.ca",n:"Les 11 nations autochtones du Québec",t:"Portrait officiel des Premières Nations et des Inuit du Québec.",m:["hi"],u:"https://www.quebec.ca/gouvernement/portrait-quebec/premieres-nations-inuits/profil-des-nations"});
/* Nouveaux jeux du grand bassin */
Object.assign(JEUX,{
 problemes:["ma","Problèmes de la vie","Des situations avec des amis d'ici et d'ailleurs",qProbleme,"?="],
 hist_qc:["hi","Le Québec et le Canada","Dates, personnages, mots de l'histoire et sociétés",qHistQC,"⌛"],
 hist_fr:["hi","L'histoire de France","Des Gaulois à Napoléon (programme de CM1)",qHistFR,"FR"],
});

/* =====================================================================
   PROGRAMME (Québec ou France) — choisi par l'utilisateur, jamais détecté.
   Aucune géolocalisation, aucune adresse IP, aucun envoi : le choix reste sur l'appareil.
   ===================================================================== */
const PROG_QC=["iroq","nf","cartes","temps","paires","compare","ecrit","plus","hist_qc"],PROG_FR=["hist_fr"];
const jeuPermis=k=>!S.prog||(S.prog==="qc"?!PROG_FR.includes(k):!PROG_QC.includes(k));
const FLEUR=`<path d="M0-3.2c.5.6.7 1.3.5 2 .5-.4 1.3-.5 1.7 0 .4.6-.1 1.3-.8 1.3h-.9c.4.3.6.7.5 1.1H.4v.9h.8v.4H-1.2v-.4h.8v-.9h-.6c-.1-.4.1-.8.5-1.1h-.9c-.7 0-1.2-.7-.8-1.3.4-.5 1.2-.4 1.7 0-.2-.7 0-1.4.5-2z" fill="#fff"/>`;
const DRAPEAUX={
 qc:`<svg viewBox="0 0 30 20" class="drap" role="img" aria-label="Drapeau du Canada"><rect width="30" height="20" fill="#fff"/><rect width="7.5" height="20" fill="#d52b1e"/><rect x="22.5" width="7.5" height="20" fill="#d52b1e"/><path d="M50 2 57 22 68 16 64 40 80 30 84 38 96 36 90 52 98 58 74 72 78 82 54 78 54 98 46 98 46 78 22 82 26 72 2 58 10 52 4 36 16 38 20 30 36 40 32 16 43 22Z" transform="translate(10.4 4.6) scale(.092)" fill="#d52b1e"/></svg>`,
 fr:`<svg viewBox="0 0 30 20" class="drap" role="img" aria-label="Drapeau de la France"><rect width="10" height="20" fill="#000091"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#e1000f"/></svg>`,
 aucun:`<svg viewBox="0 0 24 24" class="drap glob" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`};
const NOM_PROG={qc:"Canada : programme du Québec (4e année)",fr:"France : programme de CM1"};
const NOTE_VP="Le jeu ne cherche jamais à savoir où tu te trouves : pas de géolocalisation, pas d'adresse Internet, rien n'est envoyé. C'est toi qui choisis, et ce choix reste seulement sur cet appareil.";
function choixProgHTML(){return `<div class="choixprog card"><h3>Dans quel pays vas-tu à l'école ?</h3><div class="row">${["qc","fr"].map(p=>`<button type="button" class="ghost progbtn" data-prog="${p}">${DRAPEAUX[p]}<span>${NOM_PROG[p]}</span></button>`).join("")}</div><p class="hint">${NOTE_VP}</p></div>`}
function majDrapeau(){const b=$("btnProg");if(!b)return;b.innerHTML=(DRAPEAUX[S.prog]||DRAPEAUX.aucun)+`<span class="sr">${S.prog?NOM_PROG[S.prog]:"Choisir mon programme"}</span>`;b.title=S.prog?NOM_PROG[S.prog]+" — toucher pour changer":"Choisir mon programme"}
function ouvreProg(){let d=$("dprog");if(!d){d=document.createElement("dialog");d.id="dprog";document.body.appendChild(d)}
 d.innerHTML=`<h2 style="margin-top:0">Mon programme</h2>${choixProgHTML()}<div class="row"><button type="button" class="ghost" id="dprogX">Fermer</button></div>`;d.showModal();$("dprogX").onclick=()=>d.close()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-prog]");if(!b)return;S.prog=b.dataset.prog;save();majDrapeau();const d=$("dprog");if(d&&d.open)d.close();if(!partie)accueil()});

/* Questions propres à un pays : jamais mélangées */
const paysDe=x=>{const t=JSON.stringify(x);const q=RX_QC.test(t),f=RX_FR.test(t);return q&&!f?"qc":f&&!q?"fr":null};
const tire0=tire;tire=(cle,arr)=>{let x;for(let k=0;k<15;k++){x=tire0(cle,arr);const p=S.prog&&paysDe(x);if(!p||p===S.prog)return x}return x};

/* =====================================================================
   RESPECT — réaction bienveillante aux mots blessants
   Tout se passe sur l'appareil : rien n'est envoyé, enregistré ni signalé.
   La liste est écrite à l'envers pour que les enfants ne la lisent pas dans le code.
   ===================================================================== */
const RESPECT={"m": ["noc", "ennoc", "drannoc", "sdrannoc", "essannoc", "epolas", "sepolas", "etup", "setup", "niatup", "edrem", "xuedrem", "elucne", "eelucne", "selucne", "dp", "edep", "sedep", "ettepat", "settepat", "eniuog", "seniuog", "eluonguob", "seluonguob", "tocib", "stocib", "orgen", "sorgen", "ergen", "sergen", "essergen", "aluobmab", "nipuoy", "snipuoy", "ertuoy", "euqotenihc", "seuqotenihc", "euokain", "neilognom", "sneilognom", "logog", "slogog", "elibed", "selibed", "iturba", "siturba", "kanrabat", "canrabat", "ssilac", "essirc", "eitso", "itse", "tnemarcas", "eriobic", "reggin", "sreggin", "aggin", "saggin", "toggaf", "stoggaf", "gaf", "sgaf", "knihc", "sknihc", "cips", "scips", "ekik", "sekik", "kcabtew", "ynnart", "ekyd", "hctib", "sehctib", "erohw", "tuls", "tihs", "kcuf", "gnikcuf", "rekcuf", "dratsab", "tnuc"], "g": ["fiuj", "eviuj", "sfiuj", "seviuj", "ebara", "sebara", "rion", "erion", "srion", "serion", "cnalb", "ehcnalb", "scnalb", "sehcnalb", "sionihc", "esionihc", "euqitaisa", "seuqitaisa", "ergimmi", "eergimmi", "sergimmi", "namlusum", "enamlusum", "snamlusum", "neiterhc", "enneiterhc", "yag", "syag", "omoh", "somoh", "enneibsel", "senneibsel", "ellif", "sellif", "nocrag", "snocrag", "neidni", "sneidni", "enothcotua", "senothcotua", "egavuas", "segavuas", "epacidnah", "eepacidnah", "sepacidnah", "sorg", "essorg", "duarion", "neitiah", "enneitiah", "niacirfa", "eniacirfa", "siacnarf", "sialgna", "siocebeuq", "xuor", "essuor"]};
const RS_M=new Set(RESPECT.m.map(w=>[...w].reverse().join(""))),RS_G=new Set(RESPECT.g.map(w=>[...w].reverse().join("")));
function normRespect(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")
 .replace(/[0@4]/g,c=>({"0":"o","@":"a","4":"a"})[c]).replace(/[1!|]/g,"i").replace(/3/g,"e").replace(/[5$]/g,"s").replace(/7/g,"t")
 .replace(/(\w)[._*\-](?=\w\b|\w[._*\-])/g,"$1").replace(/(.)\1{2,}/g,"$1$1")}
function blessant(t){const n=normRespect(t);if(!n.trim())return false;const mots=n.split(/[^a-z']+/).filter(Boolean).flatMap(w=>w.split("'"));
 for(let i=0;i<mots.length;i++){const w=mots[i],w1=w.replace(/(.)\1+/g,"$1");if(RS_M.has(w)||RS_M.has(w1))return true;if((w==="sale"||w==="sales")&&mots[i+1]&&RS_G.has(mots[i+1]))return true}
 return /retourne (?:dans|chez) (?:ton|ta|tes) (?:pays|maison|chez)/.test(n)}
function avisRespect(champ,type){let a=document.getElementById("avisRespect");if(!a){a=document.createElement("div");a.id="avisRespect";a.setAttribute("role","alert")}(document.querySelector("dialog[open]")||document.body).appendChild(a);
 const txt=type==="nom"?"Choisis un surnom qui respecte tout le monde !":"Oups ! Certains mots peuvent blesser. Dans ce jeu, on respecte toutes les personnes. Essaie d'écrire autrement.";
 a.innerHTML=`<div class="arperso">${PERSO[quelPerso()]()}</div><p>${esc(txt)}</p><button type="button" class="go" id="avisRespectOk">D'accord</button>`;a.hidden=false;
 const fin=()=>{a.hidden=true;if(champ){champ.focus();try{champ.select()}catch(e){}}};$("avisRespectOk").onclick=fin;setTimeout(()=>$("avisRespectOk").focus(),30)}
const champsTexte=root=>[...root.querySelectorAll('input[type="text"],input:not([type]),textarea')].filter(i=>i.offsetParent!==null||root.tagName==="DIALOG");
function verifieZone(root){for(const c of champsTexte(root))if(blessant(c.value))return c;return null}
/* Bouton de validation, touche Entrée ou formulaire : on vérifie avant que le jeu ne corrige */
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||["avisRespectOk","quit","menu","ecoute","btnReset","dprogX"].includes(b.id)||b.dataset.c||b.closest("#cacc,#cvacc,.accents"))return;
 const root=b.closest("dialog")||b.closest("#stage")||b.closest("form");if(!root)return;const c=verifieZone(root);if(!c)return;
 e.preventDefault();e.stopImmediatePropagation();avisRespect(c,c.id==="nom"?"nom":"texte")},true);
document.addEventListener("keydown",e=>{if(e.key!=="Enter")return;const c=e.target;if(!c.matches||!c.matches('input,textarea'))return;if(!blessant(c.value))return;
 e.preventDefault();e.stopImmediatePropagation();avisRespect(c,c.id==="nom"?"nom":"texte")},true);
document.addEventListener("submit",e=>{const c=verifieZone(e.target);if(!c)return;e.preventDefault();e.stopImmediatePropagation();avisRespect(c,"texte")},true);

const VITE=[[qTablesVite,"ma"],[qVocab,"fr"],[qSciVF,"sc"],[qEnGram,"en"],[qHomo,"fr"],[qVFvite,"hi"],[qClasses,"fr"],[qAccord,"fr"],[()=>{let q;do{q=qNombres()}while(!["Comparer","Pair ou impair","Arrondir"].includes(q.tag));return q},"ma"]];

/* =====================================================================
   ÉTAT
   ===================================================================== */
const BASE={nom:"",points:0,record:0,parties:0,badges:[],bons2:{fr:0,ma:0,hi:0,sc:0,en:0},extra:{fr:[],ma:[],hi:[],sc:[],en:[]},vus:{},blocsOK:0,dicteeOK:0,bz:.7,erreurs:[],revOK:0,labOK:0,spellOK:0,lignes:0,chrono:0,joues:[],tab:"fr",
 temps:{pr:true,im:true,fu:true,cd:false,pc:true},son:true,voix:false,accent:"qc",voixNom:{qc:"",fr:""},debit:.95,ecriture:"clavier"};
let S=JSON.parse(JSON.stringify(BASE));
function charge(o){if(!o||typeof o!=="object")return;const old=o.bons;S=Object.assign(S,o);
 S.temps=Object.assign({},BASE.temps,o.temps||{});S.bons2=Object.assign({fr:0,ma:0,hi:0,sc:0,en:0},o.bons2||{});S.extra=Object.assign({fr:[],ma:[],hi:[],sc:[],en:[]},o.extra||{});S.erreurs=o.erreurs||[];if(o.bz===undefined)S.bz=.7;S.vus=o.vus||{};
 if(!o.bons2&&old)S.bons2.fr=(old.conj||0)+(old.chasse||0)+(old.classes||0)+(old.homo||0);
 S.voixNom=Object.assign({qc:"",fr:""},o.voixNom||{});S.badges=(S.badges||[]).filter(b=>BADGES.some(x=>x[0]===b));S.joues=S.joues||[]}
let corrompu=false;try{const raw=localStorage.getItem("cabaneMots");if(raw)charge(JSON.parse(raw))}catch(e){corrompu=true}
function journal(type,detail){S.journal=S.journal||[];S.journal.push({t:Date.now(),type,detail:String(detail||"").slice(0,200)});if(S.journal.length>60)S.journal.shift();S.alerteSec=true;save();alerteUI()}
function alerteUI(){const b=document.getElementById("btnAlerte");if(b)b.hidden=!S.alerteSec;const j=document.getElementById("journal");if(!j)return;const L=(S.journal||[]).slice().reverse();
 j.innerHTML=L.length?"":`<p class="vide">Aucun incident enregistré. Le jeu surveille les connexions bloquées, les sites refusés et l'état des données.</p>`;
 L.forEach(e=>{const p=document.createElement("p");p.textContent=`${new Date(e.t).toLocaleString("fr-CA")} — ${e.type} : ${e.detail}`;j.appendChild(p)})}
document.addEventListener("securitypolicyviolation",e=>{let h="";try{h=new URL(e.blockedURI).hostname}catch(_){h=e.blockedURI||""}
 if(SITES.some(s=>h===s.d||h.endsWith("."+s.d)))return;
 journal("Connexion bloquée",`le navigateur a empêché une ressource non autorisée (${h||"inconnue"}, règle ${e.violatedDirective})`)});
let partie=null,serie=0,verrou=false,tick=null;
const save=()=>{try{localStorage.setItem("cabaneMots",JSON.stringify(S))}catch(e){}};
window.claude?.hot?.snapshot?.(()=>S);

/* ---------- Sons et voix ---------- */
let ac=null;
function bip(notes){if(!S.son)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();
 notes.forEach(([f,t],i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=f;
 const t0=ac.currentTime+i*0.11;g.gain.setValueAtTime(.18,t0);g.gain.exponentialRampToValueAtTime(.001,t0+t);o.connect(g).connect(ac.destination);o.start(t0);o.stop(t0+t)})}catch(e){}}
const PARLE="speechSynthesis" in window;
const sayOpt=o=>({"<":"plus petit que",">":"plus grand que","=":"égal à"}[o]||o);
function lire(q){if(q.mat==="en"||q.sayEn||q.langOpts){return lireEn(q)}
const pr=$("pr");let t="";if(pr){const c=pr.cloneNode(true);c.querySelectorAll(".blank").forEach(b=>b.textContent=" blanc ");c.querySelectorAll(".frac").forEach(f=>f.textContent=` ${f.children[0].textContent}/${f.children[1].textContent} `);t=c.textContent}
 if(q.type==="dictee")return dire(q.say);
 if(q.say)t=q.say;let s=t+". "+(q.hint||"");
 if(q.type==="choix")s+=" Les choix sont : "+q.opts.map(sayOpt).join(" ; ")+".";
 if(q.type==="ordre"||q.type==="tri")s+=" Les éléments sont : "+(q.items.map(x=>x.t||x)).join(" ; ")+".";
 dire(s,{annees:q.mat==="hi"})}

/* ---------- Dessins ---------- */
const FEUILLE="M50 2 57 22 68 16 64 40 80 30 84 38 96 36 90 52 98 58 74 72 78 82 54 78 54 98 46 98 46 78 22 82 26 72 2 58 10 52 4 36 16 38 20 30 36 40 32 16 43 22Z";
const HP=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const CHRONO_I=`<svg viewBox="0 0 40 40"><circle cx="20" cy="23" r="13" fill="none" stroke="currentColor" stroke-width="4"/><path d="M20 23V15M16 5h8M20 5v5" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`;
const COUPE_I=`<svg viewBox="0 0 40 40"><path d="M11 5h18v10a9 9 0 0 1-18 0z" fill="currentColor"/><path d="M11 8H5c0 7 4 9 8 9M29 8h6c0 7-4 9-8 9" fill="none" stroke="currentColor" stroke-width="3"/><rect x="17" y="24" width="6" height="7" fill="currentColor"/><rect x="12" y="31" width="16" height="5" rx="2" fill="currentColor"/></svg>`;
const etoile=on=>`<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" fill="${on?"var(--sirop)":"var(--line)"}"/></svg>`;
function badgeSvg(i){const c=["var(--erable)","var(--sirop)","var(--sapin)","var(--lac)"][i%4];
 return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="${c}"/><path d="${FEUILLE}" fill="#fff" transform="translate(22 20) scale(.56)"/></svg>`}
function niveau(p){let i=0;while(i+1<NIV.length&&p>=NIV[i+1][0])i++;return i}
function dessinePot(){const i=niveau(S.points),bas=NIV[i][0],haut=NIV[i+1]?NIV[i+1][0]:bas+1000;
 const f=Math.min(1,(S.points-bas)/(haut-bas)),y=236-f*168;
 $("jar").innerHTML=`<svg viewBox="0 0 200 250" role="img" aria-label="Pot de sirop rempli à ${Math.round(f*100)} %">
 <defs><clipPath id="int"><path d="M44 66h112q12 0 12 14v146q0 14-14 14H46q-14 0-14-14V80q0-14 12-14z"/></clipPath>
 <linearGradient id="sir" x1="0" x2="1"><stop offset="0" stop-color="#b86f05"/><stop offset=".5" stop-color="#f0ae2a"/><stop offset="1" stop-color="#b86f05"/></linearGradient></defs>
 <ellipse cx="100" cy="244" rx="74" ry="6" fill="var(--line)"/>
 <path d="M44 66h112q12 0 12 14v146q0 14-14 14H46q-14 0-14-14V80q0-14 12-14z" fill="color-mix(in srgb,var(--bg) 70%,#cfe8ff)" stroke="var(--soft)" stroke-width="3"/>
 <g clip-path="url(#int)"><rect x="20" y="${y}" width="160" height="200" fill="url(#sir)" style="transition:y .6s"/>
 <ellipse cx="100" cy="${y}" rx="70" ry="6" fill="#ffd27a" opacity=".7"/></g>
 <rect x="40" y="40" width="120" height="28" rx="8" fill="#c8371e"/>
 <path d="M52 40v28M68 40v28M84 40v28M100 40v28M116 40v28M132 40v28M148 40v28" stroke="#fff" stroke-width="5" opacity=".55"/>
 <rect x="52" y="120" width="96" height="70" rx="14" fill="#fff" opacity=".94"/>
 <path d="${FEUILLE}" fill="#c8371e" transform="translate(82 128) scale(.36)"/>
 <text x="100" y="180" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="15" fill="#22180f">Niveau ${i+1}</text>
 <path d="M58 84q-8 40 0 130" stroke="#fff" stroke-width="6" opacity=".45" fill="none" stroke-linecap="round"/></svg>
 <div><div class="lvl">${esc(NIV[i][1])}</div><div class="next">${NIV[i+1]?`Encore ${haut-S.points} points pour «\u202f${esc(NIV[i+1][1])}\u202f»`:"Niveau maximum, bravo !"}</div></div>`}
function dessineBadges(){$("badges").innerHTML=BADGES.map(([k,n],i)=>`<div class="badge${S.badges.includes(k)?"":" off"}" title="${esc(BADGE_AIDE[k])}">${badgeSvg(i)}${esc(n)}</div>`).join("")}
function dessineProg(){const mx=Math.max(40,...Object.values(S.bons2));
 $("prog").innerHTML=Object.keys(MAT).map(m=>`<div style="--c:${MAT[m][1]}"><span>${MAT[m][0]==="Mathématiques"?"Maths":MAT[m][0]}</span><i><span style="width:${Math.min(100,S.bons2[m]/mx*100)}%"></span></i><b>${S.bons2[m]}</b></div>`).join("");
 $("rec").textContent=`Meilleure série : ${S.record} · Record chrono : ${S.chrono}`}
/* =====================================================================
   PANNEAU LATÉRAL — boule à neige du niveau, tours 3D, badges animaux
   ===================================================================== */
const AN=(()=>{
 const yeux=(dy=0,c="#2a1a12",r=4.6)=>`<g class="cligne"><circle cx="39" cy="${53+dy}" r="${r}" fill="${c}"/><circle cx="61" cy="${53+dy}" r="${r}" fill="${c}"/><circle cx="40.6" cy="${51.3+dy}" r="1.7" fill="#fff"/><circle cx="62.6" cy="${51.3+dy}" r="1.7" fill="#fff"/></g>`;
 const joues=`<circle cx="31" cy="64" r="4.5" fill="#ff7f9a" opacity=".5"/><circle cx="69" cy="64" r="4.5" fill="#ff7f9a" opacity=".5"/>`;
 const museau=c=>`<ellipse cx="50" cy="66" rx="12" ry="9" fill="${c}"/>`;
 const nez=(c="#3a2416")=>`<path d="M45.5 62h9q0 5-4.5 6.2-4.5-1.2-4.5-6.2z" fill="${c}"/><ellipse cx="48" cy="63" rx="1.6" ry="1" fill="#fff" opacity=".6"/>`;
 const bouche=`<path d="M50 68.3q-3 4-6.2 1.8M50 68.3q3 4 6.2 1.8" stroke="#3a2416" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
 const tete=(c,rx=30,ry=28)=>`<ellipse cx="50" cy="57" rx="${rx}" ry="${ry}" fill="${c}"/>`;
 const relief=`<ellipse cx="38" cy="40" rx="11" ry="6" fill="#fff" opacity=".28" transform="rotate(-25 38 40)"/><path d="M21 62a30 26 0 0 0 58 0a30 30 0 0 1-58 0z" fill="#000" opacity=".1"/>`;
 const ronde=(c,ci,y=33,dx=0,r=10)=>`<circle cx="${27-dx}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${73+dx}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${27-dx}" cy="${y}" r="${r*.55}" fill="${ci}"/><circle cx="${73+dx}" cy="${y}" r="${r*.55}" fill="${ci}"/>`;
 const pointue=(c,ci)=>`<path d="M23 46L25 14L45 32Z" fill="${c}"/><path d="M77 46L75 14L55 32Z" fill="${c}"/><path d="M28 39L29 22L40 32Z" fill="${ci}"/><path d="M72 39L71 22L60 32Z" fill="${ci}"/>`;
 const visage=(m,n="#3a2416")=>museau(m)+nez(n)+bouche+yeux()+joues;
 const A={
  nounours:()=>ronde("#a86d3c","#e9b98a")+tete("#b97a45")+relief+visage("#f0cfa4"),
  renne:()=>`<g stroke="#7a4a22" stroke-width="4.5" stroke-linecap="round" fill="none"><path d="M33 34L22 12M27 22L15 18M24 15L28 6"/><path d="M67 34L78 12M73 22L85 18M76 15L72 6"/></g>`+`<ellipse cx="22" cy="40" rx="9" ry="5" transform="rotate(-30 22 40)" fill="#8b5a30"/><ellipse cx="78" cy="40" rx="9" ry="5" transform="rotate(30 78 40)" fill="#8b5a30"/>`+tete("#9c6334")+relief+museau("#d8ae80")+`<circle cx="50" cy="63" r="6" fill="#e0242f"/><circle cx="48" cy="61" r="2" fill="#fff" opacity=".7"/>`+bouche+yeux()+joues,
  licorne:()=>`<path d="M24 32q-10 24 2 44q-6-22 6-36z" fill="#c38bff"/><path d="M28 26q-16 16-8 40q2-20 14-30z" fill="#ff8fc8"/>`+pointue("#fff6fb","#ffc4e1")+tete("#fff6fb")+`<path d="M44 33L50 2L56 33Z" fill="#ffd34d"/><path d="M46 26l9-4M47 18l7-3M48 10l5-2" stroke="#e0a400" stroke-width="2"/>`+`<path d="M30 30q12-10 26-4q-14 2-20 14z" fill="#7fd6ff"/>`+relief+museau("#ffe3f1")+`<circle cx="45" cy="64" r="1.8" fill="#c47aa0"/><circle cx="55" cy="64" r="1.8" fill="#c47aa0"/>`+bouche+yeux(0,"#3b2050")+joues,
  lapin:()=>`<ellipse cx="38" cy="18" rx="8" ry="22" fill="#eee2d6" transform="rotate(-10 38 18)"/><ellipse cx="62" cy="18" rx="8" ry="22" fill="#eee2d6" transform="rotate(10 62 18)"/><ellipse cx="38" cy="19" rx="4" ry="16" fill="#ffb3c6" transform="rotate(-10 38 19)"/><ellipse cx="62" cy="19" rx="4" ry="16" fill="#ffb3c6" transform="rotate(10 62 19)"/>`+tete("#f5ebe1")+relief+visage("#fff","#ff7f9a")+`<rect x="47" y="70" width="6" height="5" rx="1.5" fill="#fff" stroke="#d8c8b8"/>`,
  renard:()=>pointue("#e8701f","#3a2416")+tete("#f07a2a",31,27)+`<path d="M20 58q14 2 22 16q-14 2-22-16zM80 58q-14 2-22 16q14 2 22-16z" fill="#fff"/><path d="M38 62q12 16 24 0q-4 14-12 14t-12-14z" fill="#fff"/>`+relief+nez()+bouche+yeux()+joues,
  panda:()=>ronde("#2b2b33","#45454f")+tete("#fbfbfb")+`<ellipse cx="38" cy="54" rx="8" ry="10" transform="rotate(25 38 54)" fill="#2b2b33"/><ellipse cx="62" cy="54" rx="8" ry="10" transform="rotate(-25 62 54)" fill="#2b2b33"/>`+relief+museau("#fff")+nez("#2b2b33")+bouche+yeux(0,"#fff",3.2)+`<circle cx="39" cy="53" r="2" fill="#1a1a1a"/><circle cx="61" cy="53" r="2" fill="#1a1a1a"/>`+joues,
  chaton:()=>pointue("#9aa3ae","#ffb3c6")+tete("#a9b3bf")+`<path d="M44 32l2 8M50 30v9M56 32l-2 8" stroke="#7d8692" stroke-width="2.5" stroke-linecap="round"/>`+relief+museau("#eef1f4")+nez("#ff7f9a")+bouche+yeux(0,"#2d6b3a")+`<path d="M34 66H18M34 70l-15 4M66 66h16M66 70l15 4" stroke="#6d7680" stroke-width="1.2"/>`+joues,
  chiot:()=>`<ellipse cx="22" cy="50" rx="9" ry="18" transform="rotate(18 22 50)" fill="#8b5a30"/><ellipse cx="78" cy="50" rx="9" ry="18" transform="rotate(-18 78 50)" fill="#8b5a30"/>`+tete("#e2b07a")+`<ellipse cx="61" cy="52" rx="9" ry="8" fill="#c48a52"/>`+relief+visage("#f6dcb8","#2a1a12")+`<path d="M47 71q3 7 6 0z" fill="#ff7f9a"/>`,
  pingouin:()=>tete("#2b3445",31,29)+`<path d="M50 40q-20-2-22 18q2 22 22 24q20-2 22-24q-2-20-22-18z" fill="#fff"/>`+relief+`<path d="M43 64h14l-7 8z" fill="#ff9a1f"/>`+yeux(0,"#1a1a1a")+joues,
  hibou:()=>`<path d="M22 40L20 18L36 30ZM78 40L80 18L64 30Z" fill="#7a5030"/>`+tete("#9a6b45",31,29)+`<path d="M28 74q22 14 44 0q-6 10-22 10t-22-10z" fill="#e8d2b4"/><circle cx="38" cy="52" r="11" fill="#fff3c4"/><circle cx="62" cy="52" r="11" fill="#fff3c4"/>`+relief+yeux(-1,"#1a1a1a",5.5)+`<path d="M46 60h8l-4 8z" fill="#ff9a1f"/>`,
  castor:()=>ronde("#6e4421","#a8743f",34,0,7)+tete("#8a5a2e")+relief+museau("#c79a68")+nez()+`<rect x="45.5" y="69" width="4.5" height="7" rx="1" fill="#fff" stroke="#d8c8b8"/><rect x="50" y="69" width="4.5" height="7" rx="1" fill="#fff" stroke="#d8c8b8"/>`+yeux()+joues,
  raton:()=>pointue("#7d7f86","#3a3a40")+tete("#9a9ca3")+`<path d="M22 50q14-8 28 2q14-10 28-2q-4 14-14 12q-8-2-14-6q-6 4-14 6q-10 2-14-12z" fill="#2f3036"/><path d="M38 62q12 16 24 0q-2 14-12 14t-12-14z" fill="#fff"/>`+relief+nez("#1a1a1a")+bouche+yeux(0,"#fff",3)+`<circle cx="39" cy="53" r="2" fill="#111"/><circle cx="61" cy="53" r="2" fill="#111"/>`,
  koala:()=>`<circle cx="22" cy="40" r="15" fill="#9aa1ab"/><circle cx="78" cy="40" r="15" fill="#9aa1ab"/><circle cx="22" cy="40" r="9" fill="#f4f0f6"/><circle cx="78" cy="40" r="9" fill="#f4f0f6"/>`+tete("#a9b0ba")+relief+`<ellipse cx="50" cy="62" rx="7" ry="9" fill="#3a3a44"/><ellipse cx="48" cy="58" rx="2" ry="2.5" fill="#fff" opacity=".5"/>`+yeux()+joues,
  grenouille:()=>`<circle cx="34" cy="34" r="12" fill="#4cbf5a"/><circle cx="66" cy="34" r="12" fill="#4cbf5a"/>`+tete("#5ccf68",32,26)+relief+`<circle cx="34" cy="34" r="7" fill="#fff"/><circle cx="66" cy="34" r="7" fill="#fff"/><g class="cligne"><circle cx="35" cy="35" r="4" fill="#1a1a1a"/><circle cx="67" cy="35" r="4" fill="#1a1a1a"/></g><path d="M32 64q18 14 36 0" stroke="#2a7a34" stroke-width="3" fill="none" stroke-linecap="round"/>`+joues,
  poussin:()=>`<path d="M46 30q2-12 6-8q-2 4 2 2q-2 6-8 6z" fill="#ffd34d"/>`+tete("#ffd84d",30,29)+relief+`<path d="M44 62h12l-6 7z" fill="#ff8a1f"/>`+yeux(-2,"#1a1a1a")+joues,
  ecureuil:()=>`<path d="M74 86q30-10 18-50q-6-14-16-6q12 18 2 40z" fill="#b86428"/>`+pointue("#c9763a","#f3c99a")+`<path d="M25 16l-2-8M75 16l2-8" stroke="#c9763a" stroke-width="3" stroke-linecap="round"/>`+tete("#d08040")+relief+visage("#f6dcb8"),
  souris:()=>ronde("#aab0bb","#ffb3c6",28,4,14)+tete("#b8bec8",28,26)+relief+museau("#e4e7ec")+nez("#ff7f9a")+bouche+yeux()+`<path d="M36 66H20M64 66h16" stroke="#6d7680" stroke-width="1.2"/>`+joues,
  mouton:()=>[[30,34],[42,28],[56,28],[68,34],[76,46],[24,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#fffaf2" stroke="#ece2d2"/>`).join("")+`<ellipse cx="22" cy="54" rx="9" ry="5" fill="#4a3c35" transform="rotate(-20 22 54)"/><ellipse cx="78" cy="54" rx="9" ry="5" fill="#4a3c35" transform="rotate(20 78 54)"/>`+tete("#5a4a42",23,26)+`<circle cx="50" cy="34" r="12" fill="#fffaf2"/>`+relief+yeux(2,"#fff",3.6)+`<circle cx="39" cy="55" r="2" fill="#111"/><circle cx="61" cy="55" r="2" fill="#111"/><path d="M45 68q5 4 10 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  lionceau:()=>`<circle cx="50" cy="55" r="40" fill="#d0782a"/>`+[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>`<circle cx="${50+36*Math.cos(a*Math.PI/180)}" cy="${55+36*Math.sin(a*Math.PI/180)}" r="9" fill="#c06a20"/>`).join("")+ronde("#e8a548","#f6cf8a",30,0,8)+tete("#eeb055",28,26)+relief+visage("#fbe2b4"),
  tigre:()=>ronde("#f08a24","#fff",33,0,9)+tete("#f5922a")+`<path d="M50 30v10M40 32l3 8M60 32l-3 8M21 52h10M22 60h8M79 52H69M78 60h-8" stroke="#2a1a12" stroke-width="3" stroke-linecap="round"/>`+relief+visage("#fff4e4")};
 return A})();
const BADGE_ANIMAL=["nounours","renne","licorne","lapin","renard","panda","chaton","chiot","pingouin","hibou","castor","raton","koala","grenouille","poussin","ecureuil","souris","mouton","lionceau","tigre"];
const BADGE_FOND=["#ffd9b0","#ffd0d0","#f3d6ff","#ffe4ef","#ffe0c4","#e6f5e6","#e1e8f2","#fff0d0","#d6ecff","#f3e3cf","#e8dccb","#e2e4ea","#e3eef5","#d8f5d8","#fff6c4","#ffe6cc","#eceef4","#f5f0e6","#ffe7c2","#ffe3c8"];
const animalSVG=(k,cls="")=>`<svg viewBox="0 0 100 100" class="${cls}" aria-hidden="true"><ellipse cx="50" cy="92" rx="26" ry="4" fill="#000" opacity=".13"/>${(AN[k]||AN.nounours)()}</svg>`;
function badgeSvg(i){return animalSVG(BADGE_ANIMAL[i%BADGE_ANIMAL.length])}
const NIV_COMP=[["pingouin","#8fd0ff","#e8f6ff"],["lapin","#6fb6ff","#d6f0ff"],["renard","#ff9e6b","#ffe2b8"],["hibou","#3b2f7a","#8f7ee0"],["castor","#2f7a5e","#a8e0c0"],["nounours","#c0602a","#ffcf7a"],["licorne","#2a1b5c","#d07ae0"]];
function dessinePot(){const i=niveau(S.points),bas=NIV[i][0],haut=NIV[i+1]?NIV[i+1][0]:bas+1000,f=NIV[i+1]?Math.min(1,(S.points-bas)/(haut-bas)):1,[comp,c1,c2]=NIV_COMP[i]||NIV_COMP[0];
 const arc="M57 174.5A86 86 0 1 1 143 174.5",pct=Math.max(1.5,f*100);
 $("jar").innerHTML=`<div class="globe" tabindex="0" role="img" aria-label="Niveau ${i+1}, ${esc(NIV[i][1])} : ${Math.round(f*100)} % vers le prochain niveau. Touche la boule pour la secouer.">
 <svg viewBox="0 0 200 222"><defs>
  <linearGradient id="gciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
  <linearGradient id="garc" x1="0" x2="1"><stop offset="0" stop-color="#ffd34d"/><stop offset=".5" stop-color="#ff8a3d"/><stop offset="1" stop-color="#ff4f8b"/></linearGradient>
  <radialGradient id="gverre" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity=".08"/><stop offset=".85" stop-color="#9fd0ff" stop-opacity=".12"/><stop offset="1" stop-color="#5a8fc0" stop-opacity=".45"/></radialGradient>
  <linearGradient id="gbois" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#b9763a"/><stop offset="1" stop-color="#6b3a16"/></linearGradient>
  <clipPath id="cglobe"><circle cx="100" cy="100" r="66"/></clipPath>
  <filter id="glowg" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
 <path d="${arc}" fill="none" stroke="var(--line)" stroke-width="9" stroke-linecap="round"/>
 <path class="garc" d="${arc}" pathLength="100" fill="none" stroke="url(#garc)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${pct.toFixed(1)} 200" filter="url(#glowg)"/>
 <path class="gflash" d="${arc}" pathLength="100" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 200" style="--fin:${(-(pct-3)).toFixed(1)}" filter="url(#glowg)"/>
 <g clip-path="url(#cglobe)"><rect x="30" y="30" width="140" height="140" fill="url(#gciel)"/>
  <path class="aurore" d="M30 70q35-26 70-6t70-8v20q-35 12-70 4t-70 10z" fill="#fff" opacity=".18"/>
  <path d="M30 132q30-16 60-6t80-4v48H30z" fill="#fff"/><path d="M30 142q40-10 70-2t70 0v30H30z" fill="#e3f1fb"/>
  <path d="M46 128l9-18 9 18zM52 116l6-12 6 12z" fill="#2f7a46"/><path d="M140 126l8-16 8 16z" fill="#2f7a46"/>
  <g class="compagnon"><svg x="48" y="52" width="104" height="104" viewBox="0 0 100 100">${(AN[comp])()}</svg></g>
  ${Array.from({length:16},(_,k)=>`<circle class="flk" cx="${36+((k*37)%128)}" cy="20" r="${1.4+(k%3)*.7}" fill="#fff" style="animation-delay:${(-k*.47).toFixed(2)}s;animation-duration:${(4+(k%5)*.7).toFixed(1)}s"/>`).join("")}</g>
 <circle cx="100" cy="100" r="66" fill="url(#gverre)" stroke="rgba(255,255,255,.8)" stroke-width="2"/>
 <path d="M58 70q12-26 40-30" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".6"/>
 <path d="M56 160h88l10 40H46z" fill="url(#gbois)"/><rect x="40" y="196" width="120" height="12" rx="6" fill="#5a2f10"/>
 <rect x="68" y="170" width="64" height="22" rx="6" fill="#ffd34d" stroke="#b7820a" stroke-width="2"/>
 <text x="100" y="186" text-anchor="middle" font-family="Arial Rounded MT Bold,Arial,sans-serif" font-weight="800" font-size="14" fill="#5a2f10">Niveau ${i+1}</text>
 ${[[24,40],[176,56],[170,140],[20,120]].map(([x,y],k)=>`<path class="etin" style="animation-delay:${k*.6}s" d="M${x} ${y-7}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd34d"/>`).join("")}</svg></div>
 <div><div class="lvl">${esc(NIV[i][1])}</div><div class="next">${NIV[i+1]?`Encore ${haut-S.points} points pour « ${esc(NIV[i+1][1])} »`:"Niveau maximum, bravo !"}</div><div class="gcomp">Ton compagnon : ${({pingouin:"Pingo le pingouin",lapin:"Pompon le lapin",renard:"Roux le renard",hibou:"Hibiscus le hibou",castor:"Castor futé",nounours:"Nounours Sucré",licorne:"Étoile la licorne"})[comp]}</div></div>`;
 const g=$("jar").querySelector(".globe"),sec=()=>{g.classList.remove("secoue");void g.offsetWidth;g.classList.add("secoue");bip([[880,.04],[1175,.05]])};g.onclick=sec;g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();sec()}}}
function dessineBadges(){$("badges").innerHTML=BADGES.map(([k,n],i)=>{const ok=S.badges.includes(k);return `<div class="badge${ok?" ok":" off"}" title="${esc(BADGE_AIDE[k])}${ok?"":" (à gagner)"}" style="--bf:${BADGE_FOND[i%20]};--d:${(i%7*.35).toFixed(2)}s"><span class="bdisc">${badgeSvg(i)}${ok?"":`<i class="cad" aria-hidden="true">?</i>`}</span>${esc(n)}</div>`}).join("");
 $("badges").querySelectorAll(".badge.ok").forEach(b=>b.onclick=()=>{b.classList.remove("hop");void b.offsetWidth;b.classList.add("hop")})}
const PROG_C={fr:["#ff6b6b","#c42232"],ma:["#4dabf7","#1c56b8"],hi:["#ffb84d","#c0670c"],sc:["#51cf66","#16804a"],en:["#b197fc","#5f36c4"]};
function dessineProg(){const ks=Object.keys(MAT),mx=Math.max(40,...Object.values(S.bons2)),base=168,W=34,dx=14,dy=-9,ecart=56;
 const tours=ks.map((m,j)=>{const v=S.bons2[m]||0,h=Math.max(8,v/mx*112),x=16+j*ecart,[c1,c2]=PROG_C[m],t=base-h;
  return `<g class="tour" style="--d:${(j*.12).toFixed(2)}s"><g class="tcorps">
   <path d="M${x+W} ${t}l${dx} ${dy}V${base+dy}l${-dx} ${-dy}z" fill="${c2}"/>
   <rect x="${x}" y="${t}" width="${W}" height="${h}" fill="url(#pf${j})"/>
   <path d="M${x} ${t}l${dx} ${dy}h${W}l${-dx} ${-dy}z" fill="${c1}" style="filter:brightness(1.25)"/>
   <clipPath id="pc${j}"><rect x="${x}" y="${t}" width="${W}" height="${h}"/></clipPath>
   <g clip-path="url(#pc${j})"><rect class="pshine" x="${x}" y="${base}" width="${W}" height="26" fill="url(#pshg)"/>
   ${[0,1,2].map(q=>`<circle class="pbul" cx="${x+8+q*9}" cy="${base}" r="2" fill="#fff" style="animation-delay:${(q*.9+j*.3).toFixed(1)}s"/>`).join("")}</g></g>
   <g class="tval" style="--d:${(j*.12+.6).toFixed(2)}s"><rect x="${x-2}" y="${t-34}" width="${W+18}" height="20" rx="10" fill="#fff" opacity=".95"/><text x="${x+W/2+7}" y="${t-19.5}" text-anchor="middle" font-size="13" font-weight="800" fill="${c2}" data-v="${v}">0</text></g>
   <text x="${x+W/2+5}" y="${base+22}" text-anchor="middle" font-size="12" font-weight="700" fill="#e6ecff">${m==="ma"?"Maths":MAT[m][0]==="Français"?"Franç.":MAT[m][0].slice(0,4)+"."}</text>
   <defs><linearGradient id="pf${j}" x1="0" x2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs></g>`}).join("");
 const yObj=base-40/mx*112;
 $("prog").innerHTML=`<svg viewBox="0 0 300 200" class="tours3d" role="img" aria-label="Bonnes réponses : ${ks.map(m=>MAT[m][0]+" "+(S.bons2[m]||0)).join(", ")}">
  <defs><linearGradient id="pshg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <radialGradient id="psol" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7fd6ff" stop-opacity=".5"/><stop offset="1" stop-color="#7fd6ff" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="150" cy="${base}" rx="150" ry="20" fill="url(#psol)"/>
  <path d="M4 ${base}h292" stroke="#7fd6ff" stroke-opacity=".5" stroke-width="1.5"/>
  <path class="pobj" d="M4 ${yObj.toFixed(1)}h292" stroke="#ffd34d" stroke-width="1.5" stroke-dasharray="5 5"/><text x="296" y="${(yObj-4).toFixed(1)}" text-anchor="end" font-size="10" fill="#ffd34d">badge à 40</text>
  ${tours}</svg>`;
 $("prog").querySelectorAll("[data-v]").forEach(t=>{const v=+t.dataset.v,t0=performance.now();if(!v||matchMedia("(prefers-reduced-motion: reduce)").matches){t.textContent=v;return}
  const pas=n=>{const k=Math.min(1,(n-t0)/1200);t.textContent=Math.round(v*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(pas)};requestAnimationFrame(pas)});
 $("rec").innerHTML=`<span>🔥 Meilleure série : <b>${S.record}</b></span><span>⏱ Record chrono : <b>${S.chrono}</b></span>`}

function entete(){$("pts").textContent=S.points;$("serie").textContent=serie;$("hello").textContent=`Bonjour, ${S.nom||"Joueur"} !`}
function gagneBadge(k){if(S.badges.includes(k))return;S.badges.push(k);dessineBadges();feuilles(14)}
function feuilles(n){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 for(let i=0;i<n;i++){const d=document.createElement("div");d.className="leaf";d.style.left=Math.random()*100+"vw";d.style.animationDelay=Math.random()*.8+"s";
 d.innerHTML=`<svg viewBox="0 0 100 100"><path d="${FEUILLE}" fill="${pick(["#c8371e","#e09a12","#ef5a3c"])}"/></svg>`;document.body.appendChild(d);setTimeout(()=>d.remove(),3600)}}
function verifBadges(){if(serie>=5)gagneBadge("s5");if(serie>=10)gagneBadge("s10");
 for(const m of ["fr","ma","hi","sc","en"])if(S.bons2[m]>=40)gagneBadge(m);if((S.revOK||0)>=10)gagneBadge("revise");if((S.labOK||0)>=5)gagneBadge("labo");if((S.spellOK||0)>=10)gagneBadge("spell");if((S.blocsOK||0)>=10)gagneBadge("blocs");if((S.dicteeOK||0)>=20)gagneBadge("oreille");if(S.lignes>=10)gagneBadge("temps");if(S.joues.length>=10)gagneBadge("explo");if(S.points>=500)gagneBadge("cabane")}

/* =====================================================================
   ÉCRANS
   ===================================================================== */
function stopTick(){if(tick){clearInterval(tick);tick=null}}
const icone=ic=>ic.startsWith("<svg")?ic:ic.startsWith("ILL:")?`<span class="mini">${ILL[ic.slice(4)]()}</span>`:esc(ic);
function tuile(k){const [m,t,d,,ic]=JEUX[k];return `<button class="tile" data-jeu="${k}" style="--c:${MAT[m][1]}"><span class="ico">${icone(ic)}</span><div><strong>${esc(t)}</strong><span class="d">${esc(d)}</span></div></button>`}
/* =====================================================================
   ÉCRAN D'ACCUEIL — scène animée, courbe lumineuse, matières en relief
   ===================================================================== */
const MATSTYLE={fr:["#ff8a7a","#e0303a",8],ma:["#62bdff","#1f5fd0",212],hi:["#ffc767","#c9700f",34],sc:["#66e08a","#14864a",142],en:["#c0a8ff","#6a3fd0",262]};
const ICO3D={
 fr:()=>`<svg viewBox="0 0 120 100" aria-hidden="true"><defs><linearGradient id="g3fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset="1" stop-color="#b01e2a"/></linearGradient></defs>
  <ellipse cx="60" cy="92" rx="40" ry="5" fill="#000" opacity=".18"/>
  <path d="M18 30l42 8v50l-42-8z" fill="url(#g3fr)"/><path d="M102 30l-42 8v50l42-8z" fill="url(#g3fr)"/>
  <path d="M22 28l38 7v48L22 76z" fill="#fffaf0"/><path d="M98 28l-38 7v48l38-7z" fill="#fff"/><path class="an-page" d="M60 35l30-6v48l-30 6z" fill="#f4efe4"/>
  <path d="M28 40l26 5M28 48l26 5M28 56l26 5M66 45l26-5M66 53l26-5M66 61l26-5" stroke="#c9bfae" stroke-width="2"/>
  <g class="an-flot"><text x="30" y="24" font-family="Georgia,serif" font-weight="700" font-size="26" fill="#e0303a" stroke="#fff" stroke-width="1.5" paint-order="stroke">A</text></g>
  <g class="an-flot d2"><text x="78" y="20" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#1f5fd0" stroke="#fff" stroke-width="1.5" paint-order="stroke">é</text></g></svg>`,
 ma:()=>`<svg viewBox="0 0 120 100" aria-hidden="true"><defs><linearGradient id="g3ma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#1f5fd0"/></linearGradient></defs>
  <ellipse cx="60" cy="92" rx="42" ry="5" fill="#000" opacity=".18"/>
  ${[[18,56,"#ff6b6b","3"],[50,56,"#ffc767","+"],[82,56,"#66e08a","4"],[34,22,"#62bdff","7"]].map(([x,y,c,t],i)=>`<g class="an-saut d${i}"><path d="M${x} ${y+8}l8-8h24l-8 8z" fill="#fff" opacity=".55"/><path d="M${x+24} ${y+8}l8-8v24l-8 8z" fill="#000" opacity=".18"/><rect x="${x}" y="${y+8}" width="24" height="24" rx="3" fill="${c}"/><path d="M${x+24} ${y+8}l8-8v24l-8 8z" fill="${c}" opacity=".7"/><path d="M${x} ${y+8}l8-8h24l-8 8z" fill="${c}" opacity=".85"/><text x="${x+12}" y="${y+27}" text-anchor="middle" font-family="Arial Rounded MT Bold,Arial,sans-serif" font-weight="800" font-size="16" fill="#fff">${t}</text></g>`).join("")}</svg>`,
 hi:()=>`<svg viewBox="0 0 120 100" aria-hidden="true"><defs><linearGradient id="g3hi" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8c98a"/><stop offset=".5" stop-color="#fbe9c2"/><stop offset="1" stop-color="#e2be78"/></linearGradient></defs>
  <ellipse cx="60" cy="92" rx="44" ry="5" fill="#000" opacity=".18"/>
  <path d="M16 22h88v56H16z" fill="url(#g3hi)" stroke="#a8803a" stroke-width="2"/><rect x="10" y="18" width="10" height="64" rx="5" fill="#a0652a"/><rect x="100" y="18" width="10" height="64" rx="5" fill="#a0652a"/>
  <path d="M28 62q14-22 30-10t34-16" stroke="#3f7fa6" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30 34l8 6M86 62l6-4" stroke="#6b4a2a" stroke-width="2" stroke-dasharray="3 3"/>
  <circle cx="82" cy="40" r="9" fill="#fff" stroke="#a8803a" stroke-width="2"/><path class="an-tourne" d="M82 32l2 8-2 8-2-8z" fill="#e0303a"/>
  <g class="an-balance"><path d="M40 66h18l-3 6H43z" fill="#7a4a22"/><path d="M49 66V52l8 10z" fill="#fff"/></g></svg>`,
 sc:()=>`<svg viewBox="0 0 120 100" aria-hidden="true"><defs><linearGradient id="g3sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ff5ae"/><stop offset="1" stop-color="#14864a"/></linearGradient></defs>
  <ellipse cx="60" cy="92" rx="36" ry="5" fill="#000" opacity=".18"/>
  <path d="M50 14h20v24l22 40q4 10-8 10H36q-12 0-8-10l22-40z" fill="#eaf7ff" opacity=".9" stroke="#9cc4da" stroke-width="2"/>
  <path d="M38 62h44l10 16q4 10-8 10H36q-12 0-8-10z" fill="url(#g3sc)"/><rect x="46" y="10" width="28" height="6" rx="3" fill="#9cc4da"/>
  ${[[52,70,4,""],[64,74,3,"d1"],[58,60,5,"d2"],[70,66,3,"d3"]].map(([x,y,r,d])=>`<circle class="an-bulle ${d}" cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".8"/>`).join("")}
  <path d="M52 22v12" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>
  <g class="an-tourne lent" style="transform-origin:96px 24px"><ellipse cx="96" cy="24" rx="14" ry="5" fill="none" stroke="#ffc767" stroke-width="2"/><circle cx="96" cy="24" r="3" fill="#e0303a"/><circle cx="110" cy="24" r="2.5" fill="#1f5fd0"/></g></svg>`,
 en:()=>`<svg viewBox="0 0 120 100" aria-hidden="true"><defs><linearGradient id="g3en" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6c8ff"/><stop offset="1" stop-color="#6a3fd0"/></linearGradient></defs>
  <ellipse cx="60" cy="92" rx="40" ry="5" fill="#000" opacity=".18"/>
  <path d="M14 18h70q10 0 10 10v30q0 10-10 10H44l-16 14 2-14H24q-10 0-10-10V28q0-10 10-10z" fill="url(#g3en)"/>
  <path d="M20 22h60" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>
  <text x="50" y="52" text-anchor="middle" font-family="Arial Rounded MT Bold,Arial,sans-serif" font-weight="800" font-size="22" fill="#fff">Hi!</text>
  <g class="an-onde"><path d="M100 34q6 10 0 20" stroke="#ffc767" stroke-width="4" fill="none" stroke-linecap="round"/></g><g class="an-onde d1"><path d="M108 28q10 16 0 32" stroke="#ff8a7a" stroke-width="4" fill="none" stroke-linecap="round"/></g></svg>`};
const PICTOS_TUILE={conj:"✎",chasse:"🔍",bacs:"⇣"};
function courbeHTML(){const i=niveau(S.points),max=NIV.length-1,bas=NIV[i][0],haut=NIV[i+1]?NIV[i+1][0]:bas+1000,f=Math.min(1,(S.points-bas)/(haut-bas)),pos=Math.max(.012,Math.min(1,(i+f)/max));
 const d="M24 118 C 150 122, 170 40, 300 52 S 470 128, 600 90 S 800 18, 976 34",fin=-(pos*100-4);
 return `<div class="courbe" role="img" aria-label="Progression : niveau ${i+1} sur ${NIV.length}, ${N(S.points)} points">
 <svg viewBox="0 0 1000 150"><defs><linearGradient id="cgrad" x1="0" x2="1"><stop offset="0" stop-color="#ffd34d"/><stop offset=".5" stop-color="#ff8a3d"/><stop offset="1" stop-color="#ff4f8b"/></linearGradient>
  <filter id="lueur" x="-10%" y="-60%" width="120%" height="220%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <path d="${d}" fill="none" stroke="var(--cpiste)" stroke-width="14" stroke-linecap="round"/>
  <path class="cprog" d="${d}" pathLength="100" fill="none" stroke="url(#cgrad)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(pos*100).toFixed(1)} 200" filter="url(#lueur)"/>
  <path class="cflash" d="${d}" pathLength="100" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="4 200" style="--fin:${fin.toFixed(1)}" filter="url(#lueur)"/>
  <g class="cstations"></g><g class="cpoint"><circle r="16" class="halo"/><circle r="9" fill="#fff" stroke="#ff8a3d" stroke-width="4"/></g></svg>
 <div class="cinfo"><b>Niveau ${i+1} · ${esc(NIV[i][1])}</b><span>${NIV[i+1]?`Encore ${N(haut-S.points)} points pour « ${esc(NIV[i+1][1])} »`:"Niveau maximum atteint !"}</span></div></div>`}
function placeCourbe(){const svg=$("stage").querySelector(".courbe svg");if(!svg)return;const p=svg.querySelector(".cprog"),L=p.getTotalLength(),i=niveau(S.points),max=NIV.length-1;
 const bas=NIV[i][0],haut=NIV[i+1]?NIV[i+1][0]:bas+1000,pos=Math.max(.012,Math.min(1,(i+Math.min(1,(S.points-bas)/(haut-bas)))/max));
 svg.querySelector(".cstations").innerHTML=NIV.map((n,k)=>{const pt=p.getPointAtLength(L*k/max),fait=k<=i;return `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="${fait?8:6}" fill="${fait?"#ffd34d":"var(--cpiste2)"}" stroke="#fff" stroke-width="3"/>`}).join("");
 const pt=p.getPointAtLength(L*pos);svg.querySelector(".cpoint").setAttribute("transform",`translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`)}
function tuile3d(k,idx){const [m,t,d,,ic]=JEUX[k],[,,h]=MATSTYLE[m]||MATSTYLE.fr,hh=(h+idx*11)%360;
 return `<button class="t3d" data-jeu="${k}" style="--c1:hsl(${hh} 78% 56%);--c2:hsl(${(hh+14)%360} 75% 34%);animation-delay:${(idx*.05).toFixed(2)}s"><span class="orb">${/^</.test(icone(ic))?icone(ic):`<span class="og" style="font-size:${[0,1.8,1.6,1.25,1.05][Math.min(4,[...ic].length)]}rem">${esc(ic)}</span>`}</span><span class="ttxt"><strong>${esc(t)}</strong><span class="d">${esc(d)}</span></span></button>`}
function special3d(k,c1,c2,ico,titre,desc){return `<button class="t3d" data-jeu="${k}" style="--c1:${c1};--c2:${c2}"><span class="orb">${ico}</span><span class="ttxt"><strong>${titre}</strong><span class="d">${desc}</span></span></button>`}
function tilt(el){el.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(700px) rotateX(${(-y*10).toFixed(1)}deg) rotateY(${(x*12).toFixed(1)}deg) translateY(-3px)`;el.style.setProperty("--mx",((x+.5)*100).toFixed(0)+"%");el.style.setProperty("--my",((y+.5)*100).toFixed(0)+"%")});
 el.addEventListener("pointerleave",()=>{el.style.transform=""})}
function tuilesMatiere(tab){const ks=Object.keys(JEUX).filter(k=>JEUX[k][0]===tab&&jeuPermis(k)&&(!k.startsWith("inedit_")||SAMPLE||(S.extra[tab]||[]).length));
 return `${aRenouveler(tab)?special3d("inedit_"+tab,"#c0a8ff","#6a3fd0","✦","Nouvelles questions de la semaine !",`Claude prépare des questions toutes fraîches en ${esc(MAT[tab][0].toLowerCase())}.`):""}${ks.map(tuile3d).join("")}
 ${tab==="hi"&&S.prog!=="fr"?special3d("galerie","#e2b07a","#8a4f1a",`<span class="mini">${portraitSVG(PERS[0])}</span>`,"Galerie des personnages","Portraits et petites biographies"):""}`}
function accueil(){partie=null;stopTick();if(PARLE)try{speechSynthesis.cancel()}catch(e){}
 const tab=MAT[S.tab]?S.tab:"fr",{serieJ}=statsHist(),nom=S.nom||"toi",per=quelPerso();
 $("stage").innerHTML=`<section class="hero"><div class="nuage n1"></div><div class="nuage n2"></div><div class="nuage n3"></div>
  ${[0,1,2,3,4,5].map(k=>`<svg class="volant v${k}" viewBox="0 0 100 100" aria-hidden="true">${k%3===2?PICTO.flocon:`<path d="${FEUILLE}" fill="${["#e0303a","#ff8a3d","#ffc767"][k%3]}"/>`}</svg>`).join("")}
  <div class="hcontenu"><div class="perso idle hperso"><div class="persoimg">${PERSO[per]()}</div></div><div class="htexte"><p class="hsalut">Bonjour <span class="hnom">${esc(nom)}</span> !</p>
  <p class="hbulle">${esc(pick(BULLES.accueil).replace("{n}",nom))}</p>
  <div class="hchips"><span>★ ${N(S.points)} points</span><span>Niveau ${niveau(S.points)+1}</span><span>${serieJ} jour${serieJ>1?"s":""} d'affilée</span><span>${S.badges.length} badge${S.badges.length>1?"s":""}</span></div></div></div></section>
 ${courbeHTML()}
 ${S.prog?"":choixProgHTML()}
 <div class="mats" role="tablist" aria-label="Matières">${Object.keys(MAT).map(m=>{const [c1,c2]=MATSTYLE[m];return `<button class="mat3d" role="tab" data-tab="${m}" aria-selected="${m===tab}" style="--c1:${c1};--c2:${c2}"><span class="m3ico">${ICO3D[m]()}</span><b><span class="lg">${MAT[m][0]}</span><span class="ct">${({fr:"Français",ma:"Maths",hi:"Histoire",sc:"Sciences",en:"Anglais"})[m]}</span></b><i class="mjauge"><span style="width:${Math.min(100,(S.bons2[m]||0)/40*100)}%"></span></i></button>`}).join("")}</div>
 <div class="grille3d" id="g3d">${tuilesMatiere(tab)}</div>
 <h3 class="stitre">Défis pour toutes les matières</h3>
 <div class="grille3d spec">${special3d("chrono","#5fd3a0","#137a5a",CHRONO_I,"Course contre la montre",`60 secondes, toutes les matières. Record : ${S.chrono}`)}
  ${special3d("defi","#ffd34d","#d9820f",COUPE_I,"Grand défi","15 questions mélangées, points doublés !")}
  ${special3d("semaine","#ff9ad5","#c2387f","7j","Défi de la semaine","Change chaque lundi : "+jeuxSemaine().map(k=>JEUX[k][1]).join(" · "))}
  ${(S.erreurs||[]).length?special3d("revision","#c0a8ff","#6a3fd0","↺",`Mes erreurs à revoir (${S.erreurs.length})`,"Les questions manquées reviennent jusqu'à ce qu'elles soient réussies."):""}
  ${special3d("parcours","#7fd6ff","#2a7fb8","⤴","Mon parcours","Vois tes progrès sur le sentier")}</div>`;
 const brancher=()=>{$("stage").querySelectorAll(".t3d").forEach(b=>{if(b.dataset.ok)return;b.dataset.ok=1;tilt(b);b.onclick=()=>b.dataset.jeu==="parcours"?parcours():demarrer(b.dataset.jeu)})};
 $("stage").querySelectorAll("[data-tab]").forEach(b=>{b.onclick=()=>{if(S.tab===b.dataset.tab)return;S.tab=b.dataset.tab;save();
  $("stage").querySelectorAll("[data-tab]").forEach(x=>x.setAttribute("aria-selected",x===b));const g=$("g3d");g.classList.add("sort");
  setTimeout(()=>{g.innerHTML=tuilesMatiere(S.tab);g.classList.remove("sort");brancher()},180);bip([[520,.05],[780,.08]])};tilt(b)});
 brancher();anime();requestAnimationFrame(placeCourbe)}
function demarrer(j){stopTick();serie=0;entete();
 if(j==="conj")return conjChoix();
 if(j==="semaine"){partie={jeu:j,n:10,i:0,bons:0,gain:0};return question()}
 if(j==="chrono")return chronoIntro();
 if(j==="galerie")return galerie();
 if(j==="revision"){const lot=melange((S.erreurs||[]).filter(e=>!S.prog||!e.pays||e.pays===S.prog)).slice(0,10);if(!lot.length)return accueil();partie={jeu:j,n:lot.length,i:0,bons:0,gain:0,lot};return question()}
 if(j.startsWith("inedit_")){if(!S.joues.includes(j)){S.joues.push(j);save()}return ecranInedit(j.slice(7))}
 if(!S.joues.includes(j)){S.joues.push(j);save()}
 partie={jeu:j,n:j==="defi"?15:10,i:0,bons:0,gain:0};question()}

function question(){verrou=false;if(partie.jeu==="revision")return question2(qRevision());const key=partie.jeu==="semaine"?pick(partie.lotS||(partie.lotS=jeuxSemaine())):partie.jeu==="defi"?pick(Object.keys(JEUX).filter(k=>jeuPermis(k)&&(PARLE||k!=="dictee")&&(!k.startsWith("inedit_")||(S.extra[k.slice(7)]||[]).length))):partie.jeu;
 const q=JEUX[key][3]();q.jeu=key;q.mat=JEUX[key][0];question2(q)}
function question2(q){partie.q=q;if(partie.jeu==="revision")q.jeu="revision";
 $("stage").innerHTML=`<div class="qhead"><span class="tag" style="--c:${MAT[q.mat][1]}">${esc(q.tag)}</span><strong>Question ${partie.i+1} sur ${partie.n}</strong>
 <span class="qbtns">${PARLE?`<button class="ghost small" id="ecoute">${HP} Écouter</button>`:""}${q.aide?`<button class="ghost small" id="aideb" aria-expanded="false">Aide en dessin</button>`:""}${q.mat==="ma"?`<button class="ghost small" id="brou" aria-expanded="false">Brouillon</button>`:""}<button class="ghost small" id="quit">Menu</button></span></div>
 <div class="bar"><i style="width:${partie.i/partie.n*100}%"></i></div>
 <div class="prompt" id="pr">${typo(q.html||"")}</div>${q.vis?`<div class="visual${q.large?" large":""}">${q.vis}</div>`:""}${q.geo?geoPanneau(q.geo):""}${q.hint?`<p class="hint">${esc(q.hint)}</p>`:""}
 <div id="aidez" class="aidez" hidden>${q.aide||""}</div><div id="brouz" hidden></div><div id="zone"></div><div class="fb" id="fb"></div>`;
 $("quit").onclick=accueil;if(PARLE)$("ecoute").onclick=()=>lire(q);
 if($("aideb"))$("aideb").onclick=()=>{const b=$("aidez");b.hidden=!b.hidden;$("aideb").setAttribute("aria-expanded",!b.hidden)};
 if($("brou"))$("brou").onclick=()=>{const b=$("brouz"),o=b.hidden;b.hidden=!o;$("brou").setAttribute("aria-expanded",o);if(o&&!b.firstChild)ardoise(b,{h:220})};
 CORPS[q.type](q,$("zone"));anime();if(q.geo)geoAnime();{const vz=$("stage").querySelector(".visual.large");if(vz)zoomCarte(vz)}
 if(partie.i===0&&innerWidth<=900)try{$("stage").scrollIntoView({block:"start"})}catch(e){}
 if(q.autoEn)setTimeout(()=>dire(q.sayEn,{lang:"en"}),300);else if(S.voix&&q.type!=="dictee")lire(q)}

const CORPS={
 choix(q,z){z.innerHTML=`<div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-k="${i}"${q.langOpts==="en"?' lang="en"':""}><kbd>${i+1}</kbd>${q.optHtml?q.optHtml[i]:lab(o)}</button>`).join("")}</div>`;
  z.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(verrou)return;const j=q.opts[b.dataset.k]===q.rep;
   z.querySelectorAll(".opt").forEach(x=>{if(q.opts[x.dataset.k]===q.rep)x.classList.add("good");x.disabled=true});if(!j)b.classList.add("bad");termine(j)})},
 mots(q,z){z.innerHTML=`<div class="words">${q.mots.map((m,i)=>`<button class="opt" data-i="${i}">${esc(m)}</button>`).join("")}</div>`;
  z.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(verrou)return;const j=Number(b.dataset.i)===q.rep;
   z.querySelectorAll(".opt").forEach(x=>{if(Number(x.dataset.i)===q.rep)x.classList.add("good");x.disabled=true});if(!j)b.classList.add("bad");termine(j)})},
 saisie(q,z){z.innerHTML=`<form class="saisie" id="sf"><input id="rep" inputmode="numeric" autocomplete="off" aria-label="Ta réponse"><button class="go" type="submit">Valider</button></form>`;
  const inp=$("rep");setTimeout(()=>inp.focus(),50);
  $("sf").onsubmit=e=>{e.preventDefault();if(verrou)return;const v=inp.value.replace(/[\s ]/g,"").replace(",",".");if(!v)return;
   const j=v===String(q.rep);inp.disabled=true;inp.classList.add(j?"good":"bad");$("sf").querySelector("button").disabled=true;termine(j)}},
 ordre(q,z){const place=[];const dessine=()=>{const reste=q.items.map((t,i)=>i).filter(i=>!place.includes(i));
   z.innerHTML=`<p class="zonelab">Ta réponse</p><div class="ligne${q.num?" num":""}" id="ligne">${place.map(i=>`<button class="chipw" data-p="${i}">${esc(q.items[i])}</button>`).join("")}</div>
   <p class="zonelab">${reste.length?"Les morceaux":"Tout est placé !"}</p><div class="pool">${reste.map(i=>`<button class="chipw" data-i="${i}">${esc(q.items[i])}</button>`).join("")}</div>
   <div class="row" style="justify-content:flex-start"><button class="go" id="verif" ${reste.length?"disabled":""}>Vérifier</button></div>`;
   z.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{place.push(Number(b.dataset.i));dessine()});
   z.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{place.splice(place.indexOf(Number(b.dataset.p)),1);dessine()});
   $("verif").onclick=()=>{const rep=place.map(i=>q.items[i]);const j=rep.join("|")===q.rep.join("|");
    z.querySelectorAll("[data-p]").forEach((b,k)=>{b.classList.add(rep[k]===q.rep[k]?"good":"bad");b.disabled=true});$("verif").remove();termine(j)}};dessine()},
 tri(q,z){const pos=q.items.map(()=>-1);let sel=null;
  const dessine=()=>{const reste=pos.filter(p=>p<0).length;
   z.innerHTML=`<p class="zonelab">${reste?"À placer":"Tout est placé !"}</p><div class="pool" data-bin="-1">${q.items.map((it,i)=>pos[i]<0?`<button class="chipw${sel===i?" sel":""}" draggable="true" data-i="${i}">${esc(it.t)}</button>`:"").join("")}</div>
   <div class="bins">${q.bins.map((b,k)=>`<div class="bin${sel!==null?" cible":""}" data-bin="${k}" role="button" tabindex="0" aria-label="Bac ${esc(b)}"><h4>${esc(b)}</h4><div class="in">${q.items.map((it,i)=>pos[i]===k?`<button class="chipw" draggable="true" data-i="${i}">${esc(it.t)}</button>`:"").join("")}</div></div>`).join("")}</div>
   <div class="row" style="justify-content:flex-start"><button class="go" id="verif" ${reste?"disabled":""}>Vérifier</button></div>`;
   z.querySelectorAll(".chipw").forEach(b=>{const i=Number(b.dataset.i);
    b.onclick=e=>{e.stopPropagation();if(pos[i]>=0){if(sel!==null){pos[sel]=pos[i];sel=null}else pos[i]=-1}else sel=sel===i?null:i;dessine()};
    b.ondragstart=e=>{e.dataTransfer.setData("text/plain",String(i))}});
   z.querySelectorAll("[data-bin]").forEach(bn=>{const k=Number(bn.dataset.bin);
    const pose=i=>{pos[i]=k;sel=null;dessine()};
    bn.onclick=()=>{if(sel!==null&&k>=0)pose(sel)};bn.onkeydown=e=>{if((e.key==="Enter"||e.key===" ")&&sel!==null&&k>=0){e.preventDefault();pose(sel)}};
    bn.ondragover=e=>{e.preventDefault();bn.classList.add("over")};bn.ondragleave=()=>bn.classList.remove("over");
    bn.ondrop=e=>{e.preventDefault();const i=Number(e.dataTransfer.getData("text/plain"));if(!isNaN(i))pose(i)}});
   $("verif").onclick=()=>{let j=true;z.querySelectorAll(".bin .chipw").forEach(b=>{const i=Number(b.dataset.i),ok=q.items[i].b===pos[i];if(!ok)j=false;b.classList.add(ok?"good":"bad");b.disabled=true});
    z.querySelectorAll(".bin").forEach(b=>{b.onclick=null;b.classList.remove("cible")});$("verif").remove();termine(j)}};dessine()},
 paires(q,z){const n=q.pairs.length,G=melange([...Array(n).keys()]),D2=melange([...Array(n).keys()]);let sg=null,sd=null,err=0;const fait=new Set();
  z.innerHTML=`<div class="paires"><div class="col">${G.map(i=>`<button class="chipw" data-g="${i}">${q.portraits&&persPour(q.pairs[i][0])?portraitHTML(persPour(q.pairs[i][0]),1):""}${esc(q.pairs[i][0])}</button>`).join("")}</div>
  <div class="col">${D2.map(i=>`<button class="chipw" data-d="${i}">${esc(q.pairs[i][1])}</button>`).join("")}</div></div>`;
  const bg=i=>z.querySelector(`[data-g="${i}"]`),bd=i=>z.querySelector(`[data-d="${i}"]`);
  const essai=()=>{if(sg===null||sd===null)return;const a=sg,b=sd;sg=sd=null;
   if(a===b){fait.add(a);[bg(a),bd(b)].forEach(x=>{x.classList.remove("sel");x.classList.add("good");x.disabled=true});bip([[700,.08]]);
    if(fait.size===n)termine(err===0,err?`Tu as trouvé toutes les paires avec ${err} erreur${err>1?"s":""}.`:"")}
   else{err++;bip([[300,.15]]);[bg(a),bd(b)].forEach(x=>{x.classList.remove("sel");x.classList.add("bad")});setTimeout(()=>[bg(a),bd(b)].forEach(x=>x.classList.remove("bad")),550)}};
  z.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{if(verrou)return;z.querySelectorAll("[data-g]").forEach(x=>x.classList.remove("sel"));sg=Number(b.dataset.g);b.classList.add("sel");essai()});
  z.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{if(verrou)return;z.querySelectorAll("[data-d]").forEach(x=>x.classList.remove("sel"));sd=Number(b.dataset.d);b.classList.add("sel");essai()})}};

Object.assign(CORPS,CORPS2,CORPS3);
const BRAVO=["Bravo !","Excellent !","Parfait !","Bien vu !","Superbe !","Exactement !","Magnifique !"],PRESQUE=["Presque !","Pas tout à fait…","Oups, regarde bien !","Ce n'est pas encore ça."];
function termine(juste,extra,auto){verrou=true;const q=partie.q;let msg;
 if(juste){serie++;const bonus=serie>=6?10:serie>=3?5:0;const gain=((q.lourd?15:10)+bonus)*(partie.jeu==="defi"?2:1);
  const avant=niveau(S.points);S.points+=gain;partie.gain+=gain;partie.bons++;S.bons2[q.mat]++;S.record=Math.max(S.record,serie);
  if(q.jeu==="temps")S.lignes++;if(q.jeu==="dictee")S.dicteeOK=(S.dicteeOK||0)+1;if(q.jeu==="sclab")S.labOK=(S.labOK||0)+1;if(q.jeu==="en_epel")S.spellOK=(S.spellOK||0)+1;
  if(partie.jeu==="revision"){S.erreurs=(S.erreurs||[]).filter(e=>e.cle!==q.cle);S.revOK=(S.revOK||0)+1}gagneBadge("premier");verifBadges();bip([[660,.12],[880,.18]]);
  if(niveau(S.points)>avant){feuilles(24);bip([[523,.15],[659,.15],[784,.15],[1047,.3]])}
  noteJour(1);msg=persoHTML(quelPerso(),"joie mini",pick(BULLES.bravo))+`<h3>${pick(BRAVO)} +${gain} points${bonus?` (série de ${serie} : bonus !)`:""}</h3>${extra?`<p>${esc(extra)}</p>`:""}<p>${esc(q.ok)}</p>`;
  $("pts").classList.remove("pop");void $("pts").offsetWidth;$("pts").classList.add("pop")}
 else{serie=0;bip([[300,.25]]);noteErreur(q);
  msg=persoHTML(quelPerso(),"oups mini",pick(BULLES.oups))+`<h3>${pick(PRESQUE)}</h3>${extra?`<p>${esc(extra)}</p>`:""}<p>${auto?"À retenir":"La bonne réponse"} : <strong>${esc(q.ok)}</strong></p>${q.truc&&q.truc!==q.ok?`<p>${esc(q.truc)}</p>`:""}`}
 if(q.illu&&ILL[q.illu])msg+=`<div class="illu">${ILL[q.illu]()}</div>`;
 save();entete();dessinePot();dessineProg();
 const fb=$("fb");fb.className="fb show "+(juste?"good":"bad");
 fb.innerHTML=msg+`<div class="row left"><button class="go" id="next">${partie.i+1<partie.n?"Question suivante":"Voir mon résultat"}</button>${PARLE||TTSC?`<button class="ghost" id="ecr">${HP} ${q.mat==="en"?"Listen":"Écouter la réponse"}</button>`:""}${lienSavoir(q)&&q.mat!=="ma"?`<button class="ghost" id="sav">En savoir plus</button>`:""}</div>`;
 if($("ecr"))$("ecr").onclick=()=>q.mat==="en"&&q.sayAnswer?dire(q.sayAnswer,{lang:"en"}):dire(q.ok,{annees:q.mat==="hi"});
 if($("sav"))$("sav").onclick=()=>ouvreSur(lienSavoir(q));
 if(q.mat==="en"&&q.sayAnswer&&q.type!=="prononce")setTimeout(()=>dire(q.sayAnswer,{lang:"en"}),500);
 $("next").onclick=suivante;$("next").focus({preventScroll:true});fb.scrollIntoView({block:"nearest",behavior:"smooth"});
 if(S.voix)dire((juste?"Bravo ! ":"La bonne réponse : ")+q.ok,{annees:q.mat==="hi"})}
function suivante(){partie.i++;if(partie.i<partie.n)question();else fin()}
function fin(){S.parties++;const r=partie.bons/partie.n;if(partie.bons===partie.n)gagneBadge("parfait");if(partie.jeu==="defi")gagneBadge("defi");if(partie.jeu.startsWith("inedit_"))gagneBadge("inedit");save();
 const nb=r>=.9?3:r>=.7?2:r>=.5?1:0;
 const mots=["Continue de t'exercer, tu vas y arriver !","Beau travail, tu progresses !","Très bien joué !","Extraordinaire, tu es une vraie championne ou un vrai champion !"][nb];
 if(nb===3)feuilles(30);if(S.voix)dire(mots);
 $("stage").innerHTML=`<div class="end">${persoHTML(quelPerso(),nb>=2?"joie grand":"idle grand","")}<h2>${mots}</h2><div class="stars">${[0,1,2].map(i=>etoile(i<nb)).join("")}</div>
 <div class="big">${partie.bons} / ${partie.n}</div><p>bonnes réponses, et <strong>${partie.gain} points</strong> de sirop gagnés.</p>
 <div class="row"><button class="go" id="encore">Rejouer</button><button class="ghost" id="menu">Choisir un autre jeu</button></div></div>`;
 anime();$("encore").onclick=()=>demarrer(partie.jeu==="revision"&&!(S.erreurs||[]).length?"defi":partie.jeu);$("menu").onclick=accueil}

/* ---------- Course contre la montre ---------- */
function chronoIntro(){partie=null;
 $("stage").innerHTML=`<div class="end"><h2>Course contre la montre</h2>
 <p class="intro" style="margin-inline:auto">Tu as 60 secondes pour répondre au plus grand nombre de questions : tables, mots jumeaux, accords, nombres et histoire. Chaque bonne réponse vaut 5 points.</p>
 <div class="big">${S.chrono}</div><p>ton record actuel</p>
 <div class="row"><button class="go" id="part">Partir le chrono !</button><button class="ghost" id="menu">Menu</button></div></div>`;
 $("part").onclick=chronoGo;$("menu").onclick=accueil;$("part").focus()}
function chronoGo(){partie={jeu:"chrono",bons:0,total:0,gain:0,fin:Date.now()+60000};verrou=false;
 $("stage").innerHTML=`<div class="qhead"><span class="tag" style="--c:var(--sapin)">Course contre la montre</span><span class="cscore">Bonnes réponses : <span id="cb">0</span></span>
 <button class="ghost small" id="quit">Arrêter</button></div><div class="timer"><i id="tb" style="width:100%"></i></div><div id="cq"></div>`;
 $("quit").onclick=accueil;
 tick=setInterval(()=>{const r=partie.fin-Date.now();const tb=$("tb");if(!tb)return stopTick();tb.style.width=Math.max(0,r/600)+"%";tb.classList.toggle("low",r<10000);if(r<=0){stopTick();chronoFin()}},100);
 chronoQ()}
function chronoQ(){if(!partie||partie.jeu!=="chrono")return;verrou=false;const [g,m]=pick(S.prog==="fr"?[...VITE.filter(v=>v[1]!=="hi"),[()=>vf(tire("Histoire de France_VF",HIST_FR_VF),"Vrai ou faux"),"hi"]]:VITE);const q=g();q.mat=m;partie.q=q;
 $("cq").innerHTML=`<div class="prompt" id="pr">${q.html}</div><div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-k="${i}"><kbd>${i+1}</kbd>${lab(o)}</button>`).join("")}</div>`;
 $("cq").querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(verrou||!partie||partie.jeu!=="chrono")return;verrou=true;const j=q.opts[b.dataset.k]===q.rep;partie.total++;
  if(j){partie.bons++;partie.gain+=5;S.points+=5;S.bons2[m]++;noteJour(1);bip([[820,.08]]);b.classList.add("good")}else{bip([[300,.12]]);b.classList.add("bad");
   $("cq").querySelectorAll(".opt").forEach(x=>{if(q.opts[x.dataset.k]===q.rep)x.classList.add("good")})}
  $("cb").textContent=partie.bons;const st=$("stage");st.classList.remove("flash-good","flash-bad");void st.offsetWidth;st.classList.add(j?"flash-good":"flash-bad");
  entete();setTimeout(chronoQ,j?250:900)})}
function chronoFin(){const p=partie;if(!p)return;const rec=p.bons>S.chrono;if(rec)S.chrono=p.bons;if(p.bons>=15)gagneBadge("chrono");gagneBadge("premier");verifBadges();S.parties++;save();
 entete();dessinePot();dessineProg();partie=null;if(rec&&p.bons>0){feuilles(24);bip([[523,.15],[659,.15],[784,.15],[1047,.3]])}
 const t=rec&&p.bons>0?"Nouveau record !":"Temps écoulé !";if(S.voix)dire(`${t} ${p.bons} bonnes réponses.`);
 $("stage").innerHTML=`<div class="end"><h2>${t}</h2><div class="big">${p.bons}</div><p>bonnes réponses sur ${p.total} en 60 secondes, et <strong>${p.gain} points</strong> de sirop gagnés.</p>
 <p style="color:var(--soft)">Record : ${S.chrono}</p><div class="row"><button class="go" id="encore">Rejouer</button><button class="ghost" id="menu">Choisir un autre jeu</button></div></div>`;
 $("encore").onclick=chronoGo;$("menu").onclick=accueil}

/* ---------- Réglages ---------- */
const dlg=$("dlg");
function remplitVoix(){majVoix();const acc=S.accent||"qc",{qc,fr}=voixGroupes(),L=acc==="qc"?qc:fr,sel=$("vsel");
 sel.innerHTML=`<option value="">Automatique (la meilleure voix trouvée)</option>`+L.map(v=>`<option value="${esc(v.name)}">${esc(v.name.replace(/^Microsoft /,"").replace(/ - .*$/,""))} (${esc(v.lang)})</option>`).join("");
 sel.value=(S.voixNom&&S.voixNom[acc])||"";sel.disabled=!L.length;
 let info="";if(!PARLE)info="La lecture à voix haute n'est pas offerte par ce navigateur.";
 else if(!VX.length)info="Aucune voix française n'est installée sur cet appareil.";
 else if(acc==="qc"&&!qc.length)info="Aucune voix du Québec n'est installée sur cet appareil : une voix de France sera utilisée. Pour en ajouter une : sous Windows, Paramètres › Heure et langue › Voix › Français (Canada) ; sur iPad ou Mac, Réglages › Accessibilité › Contenu énoncé › Voix › Français (Canada). Le navigateur Microsoft Edge offre aussi les voix naturelles « Sylvie » et « Jean » du Canada.";
 else if(acc==="fr"&&!fr.length)info="Aucune voix de France n'est installée : une voix du Québec sera utilisée.";
 else{const v=choisirVoix();info=v?`Voix utilisée : ${v.name} (${v.lang}).`:""}
 $("vinfo").textContent=info;$("acc-qc").checked=acc==="qc";$("acc-fr").checked=acc==="fr"}
$("btnSet").onclick=()=>{$("nom").value=S.nom;$("pays-qc").checked=S.prog==="qc";$("pays-fr").checked=S.prog==="fr";$("paysbox").classList.remove("manque");for(const t in TEMPS)$("t-"+t).checked=!!S.temps[t];$("son").checked=S.son;$("voix").checked=S.voix;$("enligne").checked=!!S.enLigne;
 $("voix").disabled=!PARLE;$("debit").value=S.debit||.95;$("ec-cl").checked=(S.ecriture||"clavier")==="clavier";$("ec-ma").checked=S.ecriture==="main";
 remplitVoix();voixUI();alerteUI();$("btnReset").textContent="Effacer la progression";dlg.showModal()};
["acc-qc","acc-fr"].forEach(id=>$(id).onchange=()=>{S.accent=$("acc-qc").checked?"qc":"fr";remplitVoix();save()});
$("vsel").onchange=()=>{S.voixNom[S.accent||"qc"]=$("vsel").value;remplitVoix();save()};
$("debit").oninput=()=>{S.debit=Number($("debit").value);save()};
$("vtest").onclick=()=>dire((S.accent||"qc")==="qc"?"Bonjour ! En 1608, Samuel de Champlain fonde Québec, au bord du fleuve Saint-Laurent. L'hiver, on enfile sa tuque et ses mitaines.":"Bonjour ! En 1608, Samuel de Champlain fonde Québec, au bord du fleuve Saint-Laurent.",{annees:1});
$("btnOk").onclick=()=>{const pv=$("pays-qc").checked?"qc":$("pays-fr").checked?"fr":null;if(!pv){const f=$("paysbox");f.classList.remove("manque");void f.offsetWidth;f.classList.add("manque");$("paysnote").textContent="Choisis d'abord ton pays : les questions d'histoire et les exemples seront ceux de ton école.";f.scrollIntoView({block:"nearest"});return}
 if(pv!==S.prog){S.prog=pv;S.accent=pv==="fr"?"fr":"qc";$("acc-"+S.accent).checked=true}majDrapeau();S.nom=$("nom").value.trim();for(const t in TEMPS)S.temps[t]=$("t-"+t).checked;
 if(!Object.values(S.temps).some(Boolean))S.temps.pr=true;S.son=$("son").checked;S.voix=$("voix").checked&&PARLE;S.enLigne=$("enligne").checked;S.ecriture=$("ec-ma").checked?"main":"clavier";save();entete();dlg.close();if(!partie)accueil()};
$("btnReset").onclick=e=>{if(e.target.textContent!=="Oui, tout effacer"){e.target.textContent="Oui, tout effacer";return}
 const garde={nom:S.nom,accent:S.accent,voixNom:S.voixNom,debit:S.debit,ecriture:S.ecriture};S=JSON.parse(JSON.stringify(BASE));Object.assign(S,garde);serie=0;save();entete();dessinePot();dessineBadges();dessineProg();dlg.close();accueil()};
document.addEventListener("keydown",e=>{if(dlg.open||!partie||/INPUT|TEXTAREA/.test(e.target.tagName))return;
 const n=Number(e.key);if(n>=1&&n<=4&&!verrou){const b=$("stage").querySelectorAll(".opts .opt")[n-1];if(b)b.click()}});
if(PARLE)try{majVoix();speechSynthesis.onvoiceschanged=()=>{majVoix();if(dlg.open){remplitVoix();remplitVoixEn()}}}catch(e){}

(async()=>{try{TTSC=window.claude?.use?await window.claude.use("tts"):null}catch(e){TTSC=null}try{DICTA=window.claude?.use?await window.claude.use("dictation"):null}catch(e){DICTA=null}})();
(async()=>{try{SAMPLE=window.claude?.use?await window.claude.use("sample"):null}catch(e){SAMPLE=null}const cc=document.getElementById("confid-claude");if(cc)cc.hidden=!SAMPLE;if(SAMPLE&&!partie)accueil()})();
function remplitVoixEn(){const sel=$("vsel-en");if(!sel)return;const L=voixAnglaises();
 sel.innerHTML=`<option value="">Automatique (la meilleure voix américaine trouvée)</option>`+L.map(v=>`<option value="${esc(v.name)}">${esc(v.name.replace(/^Microsoft /,"").replace(/ - .*$/,""))} (${esc(v.lang)})${/natural|neural|online|premium|enhanced/i.test(v.name)?" ★ naturelle":""}</option>`).join("");
 sel.value=S.voixEnNom||"";sel.disabled=claudeVoix()||!L.length;const b=L[0];
 $("vinfo-en").textContent=claudeVoix()?"L'anglais est lu par la voix de Claude, une voix américaine naturelle et fluide.":
  !L.length?(TTSC?"Aucune voix anglaise sur cet appareil : l'anglais sera lu par la voix de Claude.":"Aucune voix anglaise n'est installée sur cet appareil. Pour l'ajouter : "+aideVoixEn()):
  /natural|neural|online|premium|enhanced/i.test(b.name)?`Voix naturelle trouvée : ${b.name}.`:
  "Les voix anglaises de cet appareil sont de qualité de base. Pour une voix américaine beaucoup plus fluide : ouvrez le jeu dans Microsoft Edge (voix « Aria », « Jenny » ou « Guy », marquées Natural), ou sur Mac, téléchargez la voix « Samantha (améliorée) » dans Réglages › Accessibilité › Contenu énoncé."}
$("vsel-en").onchange=()=>{S.voixEnNom=$("vsel-en").value;save();remplitVoixEn()};
$("vre-en").onclick=()=>{majVoix();remplitVoixEn()};
$("vtest-en").onclick=()=>dire("Hello! My name is Sam. I like hockey, maple syrup and snowy days. How are you today?",{lang:"en"});
function voixUI(){remplitVoixEn();const m=$("moteurs");if(!m)return;m.hidden=!TTSC;$("mot-cl").checked=claudeVoix();$("mot-ap").checked=!claudeVoix()}
$("mot-cl").onchange=$("mot-ap").onchange=()=>{S.moteur=$("mot-cl").checked?"claude":"appareil";save();remplitVoixEn()};
$("btnPar").onclick=()=>parcours();$("btnBib").onclick=()=>biblio();
$("btnAlerte").onclick=()=>$("btnSet").click();
$("jlu").onclick=()=>{S.alerteSec=false;save();alerteUI()};$("jvide").onclick=()=>{S.journal=[];S.alerteSec=false;save();alerteUI()};
document.addEventListener("DOMContentLoaded",()=>{});
function start(d){if(S&&S.nom&&blessant(S.nom)){S.nom="";try{save()}catch(e){}}setTimeout(()=>{majDrapeau();const b=$("btnProg");if(b)b.onclick=()=>$("btnSet").click();document.querySelectorAll(".pdrap").forEach(s=>s.innerHTML=DRAPEAUX[s.dataset.d]);const n=$("paysnote");if(n)n.textContent=NOTE_VP},0);if(corrompu){corrompu=false;journal("Données locales illisibles","la progression enregistrée était endommagée ou modifiée ; elle a été remise à zéro par sécurité")}alerteUI();try{document.documentElement.style.setProperty("--bz",S.bz||.7)}catch(e){}if(d&&d.points!==undefined)charge(d);entete();dessinePot();dessineBadges();dessineProg();accueil();
 if(!S.nom)setTimeout(()=>$("btnSet").click(),400)}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
})();

;if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"))navigator.serviceWorker.register("sw.js",{scope:"./"}).catch(()=>{});
