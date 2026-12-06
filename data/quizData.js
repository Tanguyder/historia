// QUIZ : theme, niveau (1-3), q, choix[4], r (index bonne réponse), exp, lien (titre de fiche)
const quizData=[
{
"theme": "france",
"niveau": 1,
"q": "En quelle année a eu lieu la prise de la Bastille ?",
"choix": [
"1789",
"1792",
"1776",
"1799"
],
"r": 0,
"exp": "La Bastille est prise le 14 juillet 1789. La fête nationale, instituée en 1880, commémore aussi la fête de la Fédération du 14 juillet 1790.",
"lien": "La Révolution française"
},
{
"theme": "france",
"niveau": 1,
"q": "Quel roi de France était surnommé le Roi-Soleil ?",
"choix": [
"Louis XIII",
"Louis XIV",
"Louis XV",
"Henri IV"
],
"r": 1,
"exp": "Louis XIV a régné 72 ans (1643-1715), le plus long règne de l'histoire de France. Il avait choisi le soleil comme emblème personnel.",
"lien": "Louis XIV"
},
{
"theme": "france",
"niveau": 1,
"q": "Quel chef gaulois a capitulé devant Jules César à Alésia en 52 av. J.-C. ?",
"choix": [
"Ambiorix",
"Brennus",
"Dumnorix",
"Vercingétorix"
],
"r": 3,
"exp": "Chef des Arvernes, Vercingétorix fut emmené prisonnier à Rome. Il y fut exécuté vers 46 av. J.-C., après le triomphe de César.",
"lien": "Vercingétorix"
},
{
"theme": "france",
"niveau": 1,
"q": "Napoléon Bonaparte était-il petit ?",
"choix": [
"Oui, il mesurait environ 1,52 m",
"Non, il mesurait environ 1,69 m, dans la moyenne de son époque",
"Oui, il mesurait environ 1,57 m",
"Non, il dépassait 1,85 m"
],
"r": 1,
"exp": "Sa taille de « 5 pieds 2 pouces » en mesures françaises a été confondue avec des pieds et pouces anglais, plus courts. Les caricatures britanniques et le surnom de « petit caporal » ont fait le reste.",
"lien": "Napoléon Bonaparte"
},
{
"theme": "france",
"niveau": 1,
"q": "Quel roi a signé l'édit de Nantes en 1598 ?",
"choix": [
"Louis XIII",
"Henri III",
"Henri IV",
"François Ier"
],
"r": 2,
"exp": "L'édit accorde aux protestants la liberté de conscience et des places de sûreté. Louis XIV le révoque en 1685 par l'édit de Fontainebleau.",
"lien": "Henri IV"
},
{
"theme": "france",
"niveau": 1,
"q": "Dans quelle ville Jeanne d'Arc a-t-elle été brûlée en 1431 ?",
"choix": [
"Orléans",
"Reims",
"Rouen",
"Paris"
],
"r": 2,
"exp": "Elle fut condamnée par un tribunal ecclésiastique présidé par l'évêque Pierre Cauchon. Réhabilitée en 1456, elle a été canonisée en 1920.",
"lien": "Jeanne d'Arc"
},
{
"theme": "france",
"niveau": 1,
"q": "Qui a lancé l'appel du 18 juin 1940 depuis Londres ?",
"choix": [
"Philippe Pétain",
"Jean Moulin",
"Charles de Gaulle",
"Paul Reynaud"
],
"r": 2,
"exp": "L'appel fut diffusé par la BBC mais peu entendu sur le moment. Aucun enregistrement n'en a été conservé : celui que l'on connaît est le discours du 22 juin.",
"lien": "Charles de Gaulle"
},
{
"theme": "france",
"niveau": 1,
"q": "Quel roi des Francs a été baptisé à Reims par l'évêque Remi ?",
"choix": [
"Clovis",
"Charlemagne",
"Pépin le Bref",
"Dagobert Ier"
],
"r": 0,
"exp": "La date exacte de ce baptême reste incertaine, entre 496 et 508. Ce choix du catholicisme lui assure l'appui de l'Église et de l'aristocratie gallo-romaine.",
"lien": "Clovis Ier"
},
{
"theme": "france",
"niveau": 1,
"q": "En quelle année Charlemagne a-t-il été couronné empereur à Rome ?",
"choix": [
"800",
"768",
"814",
"843"
],
"r": 0,
"exp": "Il est couronné le jour de Noël 800 par le pape Léon III. 768 est l'année où il devient roi, 814 celle de sa mort.",
"lien": "Charlemagne"
},
{
"theme": "france",
"niveau": 1,
"q": "À quelle victoire de 1515 le nom de François Ier est-il associé ?",
"choix": [
"Marignan",
"Pavie",
"Azincourt",
"Fontenoy"
],
"r": 0,
"exp": "À Marignan, il bat les Suisses alliés du duc de Milan. Dix ans plus tard, il est vaincu et fait prisonnier à Pavie (1525).",
"lien": "François Ier"
},
{
"theme": "france",
"niveau": 1,
"q": "Quel roi de France a été guillotiné le 21 janvier 1793 ?",
"choix": [
"Louis XV",
"Louis XVIII",
"Louis XVI",
"Charles X"
],
"r": 2,
"exp": "Jugé par la Convention, il est exécuté place de la Révolution, l'actuelle place de la Concorde. Marie-Antoinette le sera en octobre 1793.",
"lien": "Louis XVI"
},
{
"theme": "france",
"niveau": 1,
"q": "À quelle date l'armistice met-il fin aux combats de la Première Guerre mondiale ?",
"choix": [
"8 mai 1918",
"28 juin 1919",
"14 juillet 1918",
"11 novembre 1918"
],
"r": 3,
"exp": "Il est signé dans un wagon à Rethondes, en forêt de Compiègne. Le traité de paix de Versailles n'est signé que le 28 juin 1919.",
"lien": "La Première Guerre mondiale"
},
{
"theme": "france",
"niveau": 2,
"q": "Quelle bataille de 1214 voit Philippe Auguste vaincre l'empereur Otton IV et ses alliés ?",
"choix": [
"Bouvines",
"Crécy",
"Poitiers",
"Castillon"
],
"r": 0,
"exp": "Cette victoire sur une coalition réunissant l'empereur, le comte de Flandre et des alliés de Jean sans Terre renforce considérablement le prestige de la monarchie capétienne.",
"lien": "Philippe II Auguste"
},
{
"theme": "france",
"niveau": 2,
"q": "Quel traité partage en 843 l'empire carolingien entre les petits-fils de Charlemagne ?",
"choix": [
"Le traité de Meerssen",
"Le traité d'Aix-la-Chapelle",
"Le traité de Troyes",
"Le traité de Verdun"
],
"r": 3,
"exp": "Charles le Chauve reçoit la Francie occidentale, Louis le Germanique la Francie orientale et Lothaire la Francie médiane. On y voit souvent l'ébauche de la France et de l'Allemagne.",
"lien": "Traité de Verdun"
},
{
"theme": "france",
"niveau": 2,
"q": "Combien de temps a réellement duré la guerre de Cent Ans ?",
"choix": [
"116 ans",
"100 ans",
"99 ans",
"132 ans"
],
"r": 0,
"exp": "Elle s'étend de 1337 à 1453, entrecoupée de longues trêves. Son nom ne lui a été donné qu'au XIXe siècle.",
"lien": "La Guerre de Cent Ans"
},
{
"theme": "france",
"niveau": 2,
"q": "Quel cardinal fut le principal ministre de Louis XIII ?",
"choix": [
"Mazarin",
"Fleury",
"Dubois",
"Richelieu"
],
"r": 3,
"exp": "Richelieu gouverne aux côtés du roi de 1624 à sa mort en 1642. Il fonde l'Académie française en 1635.",
"lien": "Louis XIII et Richelieu"
},
{
"theme": "france",
"niveau": 2,
"q": "En 1415, quelle bataille voit la chevalerie française écrasée par les archers d'Henri V d'Angleterre ?",
"choix": [
"Azincourt",
"Crécy",
"Poitiers",
"Formigny"
],
"r": 0,
"exp": "Malgré leur supériorité numérique, les Français s'enlisent dans un terrain boueux. Crécy (1346) et Poitiers (1356) sont des défaites antérieures de la même guerre.",
"lien": "La Guerre de Cent Ans"
},
{
"theme": "france",
"niveau": 2,
"q": "Combien de temps a duré la Commune de Paris en 1871 ?",
"choix": [
"Une semaine",
"Environ deux mois",
"Environ six mois",
"Plus d'un an"
],
"r": 1,
"exp": "Elle dure du 18 mars au 28 mai 1871. Elle s'achève par la « Semaine sanglante », où l'armée versaillaise reprend Paris.",
"lien": "Défaite de 1870 et Commune"
},
{
"theme": "france",
"niveau": 2,
"q": "Quel régime Louis-Napoléon Bonaparte proclame-t-il le 2 décembre 1852 ?",
"choix": [
"La Deuxième République",
"La monarchie de Juillet",
"Le Consulat",
"Le Second Empire"
],
"r": 3,
"exp": "La date est choisie un an jour pour jour après son coup d'État, et en écho au sacre de Napoléon Ier (1804) et à Austerlitz (1805).",
"lien": "Le Second Empire (Napoléon III)"
},
{
"theme": "france",
"niveau": 2,
"q": "Quel officier a été condamné à tort pour trahison en 1894, déclenchant une affaire qui divisa la France ?",
"choix": [
"Alfred Dreyfus",
"Ferdinand Walsin Esterhazy",
"Hubert Henry",
"Georges Picquart"
],
"r": 0,
"exp": "Le vrai coupable était Esterhazy. Après le « J'accuse...! » de Zola en 1898, Dreyfus est finalement réhabilité en 1906.",
"lien": "L'affaire Dreyfus"
},
{
"theme": "france",
"niveau": 2,
"q": "En quelle année est votée la loi de séparation des Églises et de l'État ?",
"choix": [
"1882",
"1901",
"1905",
"1789"
],
"r": 2,
"exp": "La loi du 9 décembre 1905 dispose que la République ne reconnaît, ne salarie ni ne subventionne aucun culte. L'Alsace-Moselle, alors allemande, a conservé le régime concordataire.",
"lien": "La séparation de l'Église et de l'État"
},
{
"theme": "france",
"niveau": 2,
"q": "Dans quelle ville siégeait le gouvernement de l'État français dirigé par Pétain ?",
"choix": [
"Vichy",
"Bordeaux",
"Lyon",
"Clermont-Ferrand"
],
"r": 0,
"exp": "Vichy fut choisie en juillet 1940 notamment pour ses nombreux hôtels, capables d'accueillir ministères et administrations, Paris étant en zone occupée.",
"lien": "Occupation et régime de Vichy"
},
{
"theme": "france",
"niveau": 2,
"q": "Où Louis XVI et sa famille sont-ils arrêtés lors de leur fuite en juin 1791 ?",
"choix": [
"À Montmédy",
"À Metz",
"À Sainte-Menehould",
"À Varennes"
],
"r": 3,
"exp": "Reconnu à Sainte-Menehould par le maître de poste Drouet, le roi est arrêté à Varennes. Il cherchait à rejoindre la place forte de Montmédy.",
"lien": "Louis XVI"
},
{
"theme": "france",
"niveau": 2,
"q": "Que décide l'Assemblée nationale lors de la nuit du 4 août 1789 ?",
"choix": [
"L'adoption de la Déclaration des droits de l'homme",
"L'abolition des privilèges",
"L'abolition de la monarchie",
"La création des départements"
],
"r": 1,
"exp": "Les députés abolissent les privilèges et les droits féodaux, dans un élan né de la Grande Peur dans les campagnes. La Déclaration des droits de l'homme est adoptée le 26 août.",
"lien": "La Révolution française"
},
{
"theme": "france",
"niveau": 3,
"q": "Quelle ordonnance de François Ier (1539) impose le français dans les actes officiels ?",
"choix": [
"L'ordonnance de Villers-Cotterêts",
"L'édit de Nantes",
"L'édit de Fontainebleau",
"L'ordonnance d'Amboise"
],
"r": 0,
"exp": "Elle impose aussi aux curés de tenir des registres de baptêmes, ancêtres de l'état civil. C'est le plus ancien texte législatif encore partiellement en vigueur en France.",
"lien": "François Ier"
},
{
"theme": "france",
"niveau": 3,
"q": "Quel roi fut le dernier des Capétiens directs ?",
"choix": [
"Philippe V le Long",
"Louis X le Hutin",
"Philippe VI de Valois",
"Charles IV le Bel"
],
"r": 3,
"exp": "Mort en 1328 sans héritier mâle, il laisse la couronne à son cousin Philippe VI de Valois. La revendication d'Édouard III d'Angleterre est l'une des causes de la guerre de Cent Ans.",
"lien": "Les Capétiens directs"
},
{
"theme": "france",
"niveau": 3,
"q": "Qui fut le dernier roi à régner en France ?",
"choix": [
"Charles X",
"Louis XVIII",
"Napoléon III",
"Louis-Philippe Ier"
],
"r": 3,
"exp": "Roi des Français de 1830 à 1848, il est renversé par la révolution de février 1848. Napoléon III, dernier monarque, portait le titre d'empereur.",
"lien": "La monarchie de Juillet"
},
{
"theme": "france",
"niveau": 3,
"q": "Quelle bataille de 1453 met fin, de fait, à la guerre de Cent Ans ?",
"choix": [
"Formigny",
"Patay",
"Castillon",
"Azincourt"
],
"r": 2,
"exp": "La victoire française de Castillon permet de reprendre la Guyenne et Bordeaux. Les Anglais ne conservent alors que Calais, perdu en 1558.",
"lien": "La Guerre de Cent Ans"
},
{
"theme": "france",
"niveau": 3,
"q": "Quel traité de 1659 met fin à la guerre franco-espagnole et prévoit le mariage de Louis XIV avec l'infante Marie-Thérèse ?",
"choix": [
"Les traités de Westphalie",
"Le traité de Nimègue",
"Le traité des Pyrénées",
"Le traité d'Utrecht"
],
"r": 2,
"exp": "Négocié par Mazarin, il donne à la France le Roussillon et l'Artois. Le mariage est célébré à Saint-Jean-de-Luz en 1660.",
"lien": "Louis XIV"
},
{
"theme": "france",
"niveau": 3,
"q": "Avec quel pape Bonaparte signe-t-il le Concordat de 1801 ?",
"choix": [
"Pie VI",
"Léon XII",
"Pie VII",
"Grégoire XVI"
],
"r": 2,
"exp": "Le Concordat reconnaît le catholicisme comme « religion de la grande majorité des Français ». Pie VII assiste au sacre de 1804, où Napoléon se couronne lui-même.",
"lien": "Napoléon Bonaparte"
},
{
"theme": "monde",
"niveau": 1,
"q": "En quelle année Christophe Colomb atteint-il l'Amérique ?",
"choix": [
"1498",
"1453",
"1492",
"1519"
],
"r": 2,
"exp": "Il débarque aux Bahamas le 12 octobre 1492, persuadé d'avoir atteint les Indes. Il le croira jusqu'à sa mort.",
"lien": "La découverte de l'Amérique"
},
{
"theme": "monde",
"niveau": 1,
"q": "Quelle ville a été coupée en deux par un mur de 1961 à 1989 ?",
"choix": [
"Vienne",
"Prague",
"Varsovie",
"Berlin"
],
"r": 3,
"exp": "Le mur est ouvert le 9 novembre 1989. L'Allemagne est réunifiée moins d'un an plus tard, le 3 octobre 1990.",
"lien": "La chute du mur de Berlin"
},
{
"theme": "monde",
"niveau": 1,
"q": "Qui a été le premier homme à marcher sur la Lune ?",
"choix": [
"Buzz Aldrin",
"Neil Armstrong",
"Youri Gagarine",
"Michael Collins"
],
"r": 1,
"exp": "Lors de la mission Apollo 11 en juillet 1969, Aldrin le suit sur le sol lunaire tandis que Collins reste en orbite. Gagarine fut, lui, le premier homme dans l'espace en 1961.",
"lien": "Le premier pas sur la Lune"
},
{
"theme": "monde",
"niveau": 1,
"q": "Qui fut le premier président des États-Unis ?",
"choix": [
"Thomas Jefferson",
"George Washington",
"John Adams",
"Benjamin Franklin"
],
"r": 1,
"exp": "Élu en 1789, il refuse un troisième mandat en 1796, créant une tradition qui ne sera rompue que par Franklin D. Roosevelt.",
"lien": "George Washington"
},
{
"theme": "monde",
"niveau": 1,
"q": "Quel dirigeant sud-africain, emprisonné 27 ans, devient président de son pays en 1994 ?",
"choix": [
"Desmond Tutu",
"Nelson Mandela",
"Frederik de Klerk",
"Steve Biko"
],
"r": 1,
"exp": "Libéré en 1990, il reçoit le prix Nobel de la paix en 1993 avec Frederik de Klerk. Il est le premier président noir de l'Afrique du Sud.",
"lien": "Nelson Mandela"
},
{
"theme": "monde",
"niveau": 1,
"q": "Quelle épidémie a tué entre un tiers et la moitié des Européens au milieu du XIVe siècle ?",
"choix": [
"La peste noire",
"Le choléra",
"La variole",
"La grippe espagnole"
],
"r": 0,
"exp": "Arrivée en Europe en 1347 par des navires venus de la mer Noire, elle ravage le continent jusqu'en 1352. La maladie revient ensuite par vagues pendant des siècles.",
"lien": "La peste noire"
},
{
"theme": "monde",
"niveau": 1,
"q": "En quelle année commence la Seconde Guerre mondiale en Europe ?",
"choix": [
"1938",
"1940",
"1939",
"1941"
],
"r": 2,
"exp": "L'Allemagne envahit la Pologne le 1er septembre 1939. Le Royaume-Uni et la France lui déclarent la guerre le 3 septembre.",
"lien": "La Seconde Guerre mondiale"
},
{
"theme": "monde",
"niveau": 1,
"q": "Quelles tours new-yorkaises ont été détruites lors des attentats du 11 septembre 2001 ?",
"choix": [
"Les tours du World Trade Center",
"L'Empire State Building",
"Le Chrysler Building",
"Le Rockefeller Center"
],
"r": 0,
"exp": "Quatre avions furent détournés : deux contre les tours jumelles, un contre le Pentagone et un qui s'écrasa en Pennsylvanie. Près de 3 000 personnes ont été tuées.",
"lien": "Les attentats du 11 septembre 2001"
},
{
"theme": "monde",
"niveau": 1,
"q": "Qui a fondé l'Empire mongol au début du XIIIe siècle ?",
"choix": [
"Tamerlan",
"Attila",
"Gengis Khan",
"Kubilaï Khan"
],
"r": 2,
"exp": "Proclamé Gengis Khan en 1206, Temüjin unifie les tribus mongoles. Son petit-fils Kubilaï fondera la dynastie Yuan en Chine.",
"lien": "Gengis Khan"
},
{
"theme": "monde",
"niveau": 1,
"q": "Quelle révolution porte les bolcheviks au pouvoir en Russie en 1917 ?",
"choix": [
"La révolution d'Octobre",
"La révolution de Février",
"La révolution de 1905",
"La révolution de Juillet"
],
"r": 0,
"exp": "Elle a lieu fin octobre selon le calendrier julien alors en usage en Russie, soit début novembre dans notre calendrier. Lénine prend alors la tête du nouveau gouvernement.",
"lien": "La révolution russe"
},
{
"theme": "monde",
"niveau": 2,
"q": "Dans quelle ville se produit le krach boursier d'octobre 1929 ?",
"choix": [
"Londres",
"New York",
"Chicago",
"Paris"
],
"r": 1,
"exp": "L'effondrement de Wall Street, à partir du « jeudi noir » du 24 octobre, ouvre la Grande Dépression. La crise touche la France plus tardivement, à partir de 1931.",
"lien": "La crise de 1929"
},
{
"theme": "monde",
"niveau": 2,
"q": "En quelle année Constantinople est-elle prise par les Ottomans ?",
"choix": [
"1204",
"1453",
"1492",
"1389"
],
"r": 1,
"exp": "Le sultan Mehmed II s'en empare le 29 mai 1453, mettant fin à l'Empire byzantin. En 1204, la ville avait déjà été pillée par les croisés de la quatrième croisade.",
"lien": "La chute de Constantinople"
},
{
"theme": "monde",
"niveau": 2,
"q": "Qui a mis au point l'imprimerie à caractères mobiles en Europe vers 1450 ?",
"choix": [
"Johannes Gutenberg",
"Johann Fust",
"William Caxton",
"Alde Manuce"
],
"r": 0,
"exp": "Gutenberg travaillait à Mayence ; sa Bible à 42 lignes date du milieu des années 1450. En Chine, Bi Sheng avait déjà utilisé des caractères mobiles au XIe siècle.",
"lien": "L'invention de l'imprimerie"
},
{
"theme": "monde",
"niveau": 2,
"q": "Quel navigateur portugais atteint l'Inde par la mer en 1498 ?",
"choix": [
"Bartolomeu Dias",
"Vasco de Gama",
"Fernand de Magellan",
"Pedro Álvares Cabral"
],
"r": 1,
"exp": "Il contourne l'Afrique et accoste à Calicut. Dias avait franchi le cap de Bonne-Espérance dix ans plus tôt, en 1488.",
"lien": "La route des Indes"
},
{
"theme": "monde",
"niveau": 2,
"q": "Quelle crise de 1962 oppose les États-Unis et l'URSS à propos de missiles nucléaires ?",
"choix": [
"Le blocus de Berlin",
"La crise de Cuba",
"La crise de Suez",
"La guerre de Corée"
],
"r": 1,
"exp": "Pendant treize jours d'octobre, Kennedy et Khrouchtchev frôlent la guerre nucléaire. Un « téléphone rouge » est ensuite installé entre Washington et Moscou.",
"lien": "La Guerre Froide"
},
{
"theme": "monde",
"niveau": 2,
"q": "Quels traités mettent fin en 1648 à la guerre de Trente Ans ?",
"choix": [
"Le traité d'Utrecht",
"Les traités de Westphalie",
"Le traité de Vienne",
"La paix d'Augsbourg"
],
"r": 1,
"exp": "Ils sont négociés à Münster et Osnabrück. On y voit souvent la naissance de l'ordre international fondé sur la souveraineté des États.",
"lien": "Guerre de Trente Ans"
},
{
"theme": "monde",
"niveau": 2,
"q": "Sur le territoire de quel pays actuel se trouve la centrale de Tchernobyl ?",
"choix": [
"La Biélorussie",
"La Russie",
"L'Ukraine",
"Le Kazakhstan"
],
"r": 2,
"exp": "L'accident d'avril 1986 s'est produit en Ukraine, alors république de l'URSS. La Biélorussie voisine a pourtant reçu une grande partie des retombées radioactives.",
"lien": "La catastrophe de Tchernobyl"
},
{
"theme": "monde",
"niveau": 2,
"q": "Quel tsar fonde Saint-Pétersbourg en 1703 ?",
"choix": [
"Pierre le Grand",
"Ivan le Terrible",
"Catherine II",
"Alexandre Ier"
],
"r": 0,
"exp": "Il veut ouvrir la Russie sur la Baltique et l'Europe. La ville devient capitale de l'empire en 1712 et le reste jusqu'en 1918.",
"lien": "Pierre le Grand"
},
{
"theme": "monde",
"niveau": 2,
"q": "Quel président américain est assassiné en avril 1865, quelques jours après la fin de la guerre de Sécession ?",
"choix": [
"Abraham Lincoln",
"Andrew Johnson",
"James Garfield",
"Ulysses Grant"
],
"r": 0,
"exp": "Il est abattu par John Wilkes Booth au théâtre Ford de Washington. Le 13e amendement abolissant l'esclavage est ratifié en décembre de la même année.",
"lien": "Abraham Lincoln"
},
{
"theme": "monde",
"niveau": 2,
"q": "En quelle année l'Inde obtient-elle son indépendance ?",
"choix": [
"1945",
"1947",
"1950",
"1956"
],
"r": 1,
"exp": "L'indépendance du 15 août 1947 s'accompagne de la partition avec le Pakistan, qui provoque d'immenses déplacements de population et des violences meurtrières.",
"lien": "La décolonisation"
},
{
"theme": "monde",
"niveau": 3,
"q": "Qui a assassiné l'archiduc François-Ferdinand à Sarajevo le 28 juin 1914 ?",
"choix": [
"Nedeljko Čabrinović",
"Dragutin Dimitrijević",
"Raoul Villain",
"Gavrilo Princip"
],
"r": 3,
"exp": "Princip était un jeune nationaliste serbe de Bosnie. Čabrinović avait lancé une bombe plus tôt le même jour sans tuer l'archiduc ; Raoul Villain est l'assassin de Jaurès.",
"lien": "Première Guerre mondiale"
},
{
"theme": "monde",
"niveau": 3,
"q": "Quel traité de 1494 partage le Nouveau Monde entre l'Espagne et le Portugal ?",
"choix": [
"Le traité de Tordesillas",
"Le traité de Saragosse",
"Le traité d'Utrecht",
"Le traité du Cateau-Cambrésis"
],
"r": 0,
"exp": "La ligne de partage passe à 370 lieues à l'ouest des îles du Cap-Vert. C'est pourquoi on parle portugais au Brésil.",
"lien": "Les Grandes Découvertes"
},
{
"theme": "monde",
"niveau": 3,
"q": "Quelle dynastie a régné sur la Chine de 1368 à 1644 ?",
"choix": [
"Les Qing",
"Les Ming",
"Les Song",
"Les Yuan"
],
"r": 1,
"exp": "Fondée par Zhu Yuanzhang après l'expulsion des Mongols, elle fait bâtir la Cité interdite de Pékin. Les Mandchous Qing lui succèdent.",
"lien": ""
},
{
"theme": "monde",
"niveau": 3,
"q": "Où l'Empire allemand est-il proclamé le 18 janvier 1871 ?",
"choix": [
"Dans la galerie des Glaces de Versailles",
"Au Reichstag de Berlin",
"Au château de Sanssouci à Potsdam",
"Dans la cathédrale de Cologne"
],
"r": 0,
"exp": "Guillaume Ier y est proclamé empereur sous l'impulsion de Bismarck. En 1919, la France fait signer le traité de Versailles dans la même galerie.",
"lien": "Otto von Bismarck"
},
{
"theme": "monde",
"niveau": 3,
"q": "Quelle bataille navale de 1571 voit la flotte de la Sainte Ligue vaincre les Ottomans ?",
"choix": [
"Préveza",
"Lépante",
"Mohács",
"Navarin"
],
"r": 1,
"exp": "Cervantès y participa et y perdit l'usage de la main gauche. Mohács (1526) est une bataille terrestre, Navarin (1827) une autre défaite navale ottomane.",
"lien": "L'Empire ottoman"
},
{
"theme": "antiquite",
"niveau": 1,
"q": "Quel fleuve est au cœur de la civilisation égyptienne ?",
"choix": [
"Le Nil",
"L'Euphrate",
"Le Tigre",
"L'Indus"
],
"r": 0,
"exp": "Sa crue annuelle déposait un limon fertile sur les rives. Hérodote a résumé cela en disant que l'Égypte est « un don du Nil ».",
"lien": "Égypte ancienne"
},
{
"theme": "antiquite",
"niveau": 1,
"q": "Quel homme d'État romain est assassiné aux ides de mars 44 av. J.-C. ?",
"choix": [
"Pompée",
"Auguste",
"Jules César",
"Marc Antoine"
],
"r": 2,
"exp": "Il est poignardé en plein Sénat par des conjurés dont Brutus et Cassius. Contrairement à une idée répandue, il n'a jamais été empereur.",
"lien": "Jules César"
},
{
"theme": "antiquite",
"niveau": 1,
"q": "Quel roi de Macédoine a conquis l'Empire perse au IVe siècle av. J.-C. ?",
"choix": [
"Philippe II",
"Alexandre le Grand",
"Darius III",
"Ptolémée Ier"
],
"r": 1,
"exp": "Il meurt à Babylone en 323 av. J.-C., à 32 ans. Son empire est ensuite partagé entre ses généraux, dont Ptolémée qui fonde une dynastie en Égypte.",
"lien": "Alexandre le Grand"
},
{
"theme": "antiquite",
"niveau": 1,
"q": "Quelle reine d'Égypte fut l'alliée de Jules César puis de Marc Antoine ?",
"choix": [
"Néfertiti",
"Hatchepsout",
"Bérénice",
"Cléopâtre VII"
],
"r": 3,
"exp": "Dernière souveraine de la dynastie des Ptolémées, d'origine macédonienne, elle se donne la mort en 30 av. J.-C. L'Égypte devient alors une province romaine.",
"lien": "Cléopâtre VII"
},
{
"theme": "antiquite",
"niveau": 1,
"q": "Qui fut le premier empereur romain ?",
"choix": [
"Auguste",
"Jules César",
"Tibère",
"Néron"
],
"r": 0,
"exp": "Octave, fils adoptif de César, reçoit du Sénat le titre d'Augustus en 27 av. J.-C. Le mois d'août porte son nom.",
"lien": "Auguste"
},
{
"theme": "antiquite",
"niveau": 1,
"q": "Selon la légende, qui a fondé Rome ?",
"choix": [
"Énée",
"Rémus",
"Romulus",
"Numa Pompilius"
],
"r": 2,
"exp": "La tradition fixe la fondation à 753 av. J.-C., après le meurtre de son jumeau Rémus. Énée, héros troyen, est présenté comme leur lointain ancêtre.",
"lien": "Rome, de la fondation à la chute"
},
{
"theme": "antiquite",
"niveau": 1,
"q": "Quel philosophe athénien est condamné à boire la ciguë en 399 av. J.-C. ?",
"choix": [
"Platon",
"Aristote",
"Diogène",
"Socrate"
],
"r": 3,
"exp": "Socrate n'a rien écrit : sa pensée nous est connue surtout par son disciple Platon. Il était accusé d'impiété et de corrompre la jeunesse.",
"lien": "Socrate"
},
{
"theme": "antiquite",
"niveau": 1,
"q": "Quel volcan a enseveli Pompéi en 79 ap. J.-C. ?",
"choix": [
"L'Etna",
"Le Stromboli",
"Le Vulcano",
"Le Vésuve"
],
"r": 3,
"exp": "Pline le Jeune a décrit l'éruption, au cours de laquelle son oncle Pline l'Ancien trouva la mort. Herculanum fut également détruite.",
"lien": "Empire romain"
},
{
"theme": "antiquite",
"niveau": 2,
"q": "Quelle écriture les Sumériens ont-ils inventée ?",
"choix": [
"Les hiéroglyphes",
"Le linéaire B",
"L'alphabet phénicien",
"Le cunéiforme"
],
"r": 3,
"exp": "Ses signes en forme de clous étaient imprimés dans l'argile avec un roseau taillé. Elle est apparue vers 3300 av. J.-C. et a servi à noter une quinzaine de langues.",
"lien": "Mésopotamie"
},
{
"theme": "antiquite",
"niveau": 2,
"q": "Quel général carthaginois a franchi les Alpes avec des éléphants ?",
"choix": [
"Hannibal",
"Hamilcar Barca",
"Hasdrubal",
"Scipion"
],
"r": 0,
"exp": "Il passe les Alpes en 218 av. J.-C. pendant la deuxième guerre punique. Il est finalement vaincu à Zama en 202 av. J.-C. par Scipion l'Africain.",
"lien": "Les Guerres Puniques"
},
{
"theme": "antiquite",
"niveau": 2,
"q": "Quel roi de Babylone est célèbre pour son code de lois gravé sur une stèle ?",
"choix": [
"Nabuchodonosor II",
"Hammurabi",
"Sargon d'Akkad",
"Assurbanipal"
],
"r": 1,
"exp": "La stèle, datant du XVIIIe siècle av. J.-C., est conservée au musée du Louvre. Elle contient près de 300 articles de loi.",
"lien": "Hammurabi"
},
{
"theme": "antiquite",
"niveau": 2,
"q": "Quel souverain unifie la Chine en 221 av. J.-C. et devient son premier empereur ?",
"choix": [
"Liu Bang",
"Wudi des Han",
"Qin Shi Huang",
"Le duc de Zhou"
],
"r": 2,
"exp": "Il unifie l'écriture, la monnaie et les poids et mesures. Son tombeau près de Xi'an est gardé par l'armée de terre cuite, découverte en 1974.",
"lien": "Qin Shi Huang"
},
{
"theme": "antiquite",
"niveau": 2,
"q": "Quel stratège a donné son nom au « siècle » d'apogée d'Athènes, au Ve siècle av. J.-C. ?",
"choix": [
"Thémistocle",
"Périclès",
"Solon",
"Clisthène"
],
"r": 1,
"exp": "Réélu stratège pendant une quinzaine d'années, il lance les grands travaux de l'Acropole, dont le Parthénon. Il meurt de la peste en 429 av. J.-C.",
"lien": "Périclès"
},
{
"theme": "antiquite",
"niveau": 2,
"q": "Quelle bataille de 490 av. J.-C. voit les Athéniens repousser les Perses ?",
"choix": [
"Marathon",
"Salamine",
"Les Thermopyles",
"Platées"
],
"r": 0,
"exp": "La légende d'un messager courant jusqu'à Athènes a inspiré l'épreuve olympique du marathon. Salamine et les Thermopyles datent de la seconde guerre médique, en 480 av. J.-C.",
"lien": "Perse achéménide"
},
{
"theme": "antiquite",
"niveau": 2,
"q": "Quelle date marque traditionnellement la fin de l'Empire romain d'Occident ?",
"choix": [
"410",
"395",
"1453",
"476"
],
"r": 3,
"exp": "Cette année-là, Odoacre dépose le jeune empereur Romulus Augustule. L'Empire romain d'Orient survit jusqu'en 1453.",
"lien": "La chute de Rome"
},
{
"theme": "antiquite",
"niveau": 2,
"q": "Quel empereur a donné son nom au mur construit à partir de 122 dans le nord de l'Angleterre ?",
"choix": [
"Trajan",
"Claude",
"Antonin le Pieux",
"Hadrien"
],
"r": 3,
"exp": "Long d'environ 117 km, il marquait la frontière nord de la province de Bretagne. Antonin le Pieux fit construire plus au nord un autre mur, en Écosse.",
"lien": "Empire romain"
},
{
"theme": "antiquite",
"niveau": 3,
"q": "Quel roi perse fonde l'Empire achéménide et prend Babylone en 539 av. J.-C. ?",
"choix": [
"Cyrus II le Grand",
"Darius Ier",
"Xerxès Ier",
"Cambyse II"
],
"r": 0,
"exp": "Il autorise les Juifs exilés à Babylone à rentrer à Jérusalem. Le « cylindre de Cyrus », conservé au British Museum, évoque sa politique envers les peuples conquis.",
"lien": "Perse achéménide"
},
{
"theme": "antiquite",
"niveau": 3,
"q": "Quel pharaon a fait construire la première pyramide, à degrés, à Saqqarah ?",
"choix": [
"Khéops",
"Snéfrou",
"Mykérinos",
"Djéser"
],
"r": 3,
"exp": "Elle est attribuée à son architecte Imhotep, vers 2650 av. J.-C. Snéfrou, un peu plus tard, fait bâtir les premières pyramides à faces lisses.",
"lien": "Égypte ancienne"
},
{
"theme": "antiquite",
"niveau": 3,
"q": "Qui remporte la bataille navale d'Actium en 31 av. J.-C. ?",
"choix": [
"Marc Antoine",
"Octave",
"Sextus Pompée",
"Lépide"
],
"r": 1,
"exp": "Sa flotte, commandée par Agrippa, bat celle de Marc Antoine et Cléopâtre. Octave devient le seul maître de Rome et prend le nom d'Auguste en 27 av. J.-C.",
"lien": "Auguste"
},
{
"theme": "antiquite",
"niveau": 3,
"q": "Quel Athénien est considéré comme le fondateur de la démocratie, par ses réformes de 508 av. J.-C. ?",
"choix": [
"Clisthène",
"Solon",
"Dracon",
"Périclès"
],
"r": 0,
"exp": "Il réorganise les citoyens en dix tribus mêlant ville, côte et intérieur. L'ostracisme lui est traditionnellement attribué.",
"lien": "Grèce antique"
},
{
"theme": "religions",
"niveau": 1,
"q": "Combien de piliers compte l'islam ?",
"choix": [
"Trois",
"Sept",
"Cinq",
"Dix"
],
"r": 2,
"exp": "Ce sont la profession de foi, la prière, l'aumône, le jeûne du ramadan et le pèlerinage à La Mecque. Le pèlerinage n'est obligatoire que pour qui en a les moyens.",
"lien": "Les cinq piliers de l'islam"
},
{
"theme": "religions",
"niveau": 1,
"q": "Quelle fête juive commémore la sortie d'Égypte ?",
"choix": [
"Pourim",
"Hanoucca",
"Souccot",
"Pessah"
],
"r": 3,
"exp": "On y mange du pain azyme (matsa), en souvenir du départ précipité des Hébreux. La Pâque chrétienne est historiquement liée à cette fête.",
"lien": "Pessah"
},
{
"theme": "religions",
"niveau": 1,
"q": "Quelle fête chrétienne célèbre la résurrection du Christ ?",
"choix": [
"Noël",
"L'Ascension",
"Pâques",
"La Pentecôte"
],
"r": 2,
"exp": "Sa date est mobile : le dimanche qui suit la première pleine lune après l'équinoxe de printemps. L'Ascension et la Pentecôte en dépendent.",
"lien": "Pâques"
},
{
"theme": "religions",
"niveau": 1,
"q": "Dans quelle ville se trouve la Kaaba ?",
"choix": [
"Médine",
"La Mecque",
"Jérusalem",
"Bagdad"
],
"r": 1,
"exp": "Les musulmans se tournent vers elle pour prier. Les pèlerins en font sept fois le tour lors du Hajj.",
"lien": "Le Hajj (pèlerinage)"
},
{
"theme": "religions",
"niveau": 1,
"q": "Qui a rendu publiques 95 thèses contre les indulgences en 1517 ?",
"choix": [
"Jean Calvin",
"Martin Luther",
"Ulrich Zwingli",
"Jan Hus"
],
"r": 1,
"exp": "Ce moine allemand de Wittenberg déclenche ainsi la Réforme protestante. Il est excommunié par le pape Léon X en 1521.",
"lien": "La Réforme protestante"
},
{
"theme": "religions",
"niveau": 1,
"q": "Quel titre porte Tenzin Gyatso, prix Nobel de la paix 1989 ?",
"choix": [
"Panchen-Lama",
"Dalaï-Lama",
"Karmapa",
"Rinpoché"
],
"r": 1,
"exp": "Il est le 14e Dalaï-Lama. Exilé depuis 1959, il vit à Dharamsala, en Inde.",
"lien": "Le Dalaï-Lama"
},
{
"theme": "religions",
"niveau": 1,
"q": "Comment s'appelle le jour de repos hebdomadaire dans le judaïsme ?",
"choix": [
"Le Shabbat",
"Yom Kippour",
"Roch Hachana",
"Souccot"
],
"r": 0,
"exp": "Il commence le vendredi au coucher du soleil et se termine le samedi soir. Il rappelle le septième jour de la Création, où Dieu se reposa.",
"lien": "Le Shabbat"
},
{
"theme": "religions",
"niveau": 1,
"q": "Quelle fête hindoue est appelée la fête des lumières ?",
"choix": [
"Holi",
"La Kumbh Mela",
"Navratri",
"Diwali"
],
"r": 3,
"exp": "On y allume lampes et bougies pour célébrer la victoire de la lumière sur les ténèbres. Holi, au printemps, est la fête des couleurs.",
"lien": "Diwali"
},
{
"theme": "religions",
"niveau": 2,
"q": "Quel empereur convoque le concile de Nicée en 325 ?",
"choix": [
"Théodose",
"Constantin",
"Justinien",
"Dioclétien"
],
"r": 1,
"exp": "Ce premier concile œcuménique condamne l'arianisme et rédige une première version du Credo. Il fixe aussi les principes du calcul de la date de Pâques.",
"lien": "Le concile de Nicée"
},
{
"theme": "religions",
"niveau": 2,
"q": "Selon les chiites, qui aurait dû succéder à Mahomet ?",
"choix": [
"Ali",
"Abou Bakr",
"Omar",
"Othman"
],
"r": 0,
"exp": "Cousin et gendre du Prophète, Ali est pour les chiites le premier imam. Les sunnites le reconnaissent comme le quatrième calife.",
"lien": "Ali ibn Abi Talib"
},
{
"theme": "religions",
"niveau": 2,
"q": "Quel événement de 622 marque le début du calendrier musulman ?",
"choix": [
"La première révélation",
"La prise de La Mecque",
"L'Hégire",
"La mort de Mahomet"
],
"r": 2,
"exp": "C'est le départ de Mahomet et de ses compagnons de La Mecque vers Médine. Le calendrier hégirien est lunaire, donc plus court d'environ onze jours que l'année solaire.",
"lien": "L'Hégire"
},
{
"theme": "religions",
"niveau": 2,
"q": "Quelle fête juive, la plus solennelle de l'année, est le jour du Grand Pardon ?",
"choix": [
"Roch Hachana",
"Chavouot",
"Pourim",
"Yom Kippour"
],
"r": 3,
"exp": "C'est un jour de jeûne complet et de prière. Il intervient dix jours après Roch Hachana, le Nouvel An juif.",
"lien": "Yom Kippour"
},
{
"theme": "religions",
"niveau": 2,
"q": "En quelle année situe-t-on le Grand Schisme d'Orient entre Rome et Constantinople ?",
"choix": [
"1517",
"1378",
"1054",
"451"
],
"r": 2,
"exp": "Il est marqué par des excommunications réciproques. Celles-ci ont été levées en 1965 par le pape Paul VI et le patriarche Athénagoras.",
"lien": "Le Grand Schisme d'Orient"
},
{
"theme": "religions",
"niveau": 2,
"q": "Quel pape a convoqué le concile Vatican II ?",
"choix": [
"Paul VI",
"Pie XII",
"Jean-Paul II",
"Jean XXIII"
],
"r": 3,
"exp": "Ouvert en 1962, le concile est clôturé en 1965 par son successeur Paul VI. Il autorise notamment la messe en langue vernaculaire.",
"lien": "Le concile Vatican II"
},
{
"theme": "religions",
"niveau": 2,
"q": "Où le Bouddha a-t-il atteint l'Éveil, selon la tradition ?",
"choix": [
"Bodh-Gaya",
"Sarnath",
"Lumbini",
"Kushinagar"
],
"r": 0,
"exp": "Il méditait sous un figuier, l'arbre de la Bodhi. Lumbini est son lieu de naissance, Sarnath celui de son premier sermon et Kushinagar celui de sa mort.",
"lien": "Le Bouddha et l'Éveil"
},
{
"theme": "religions",
"niveau": 2,
"q": "Lequel de ces dieux ne fait pas partie de la Trimurti hindoue ?",
"choix": [
"Brahma",
"Vishnou",
"Ganesh",
"Shiva"
],
"r": 2,
"exp": "La Trimurti associe Brahma le créateur, Vishnou le conservateur et Shiva le destructeur. Ganesh, à tête d'éléphant, est le fils de Shiva et de Parvati.",
"lien": "La Trimurti : Brahma, Vishnou, Shiva"
},
{
"theme": "religions",
"niveau": 3,
"q": "Quel pape lance l'appel à la première croisade à Clermont en 1095 ?",
"choix": [
"Grégoire VII",
"Innocent III",
"Urbain II",
"Eugène III"
],
"r": 2,
"exp": "Cet ancien moine de Cluny était français. La croisade aboutit à la prise de Jérusalem en 1099.",
"lien": "Urbain II"
},
{
"theme": "religions",
"niveau": 3,
"q": "Quel concile, réuni de 1545 à 1563, constitue la réponse catholique à la Réforme ?",
"choix": [
"Le concile de Latran V",
"Le concile de Constance",
"Le concile de Bâle",
"Le concile de Trente"
],
"r": 3,
"exp": "Il réaffirme les sept sacrements et crée les séminaires pour former les prêtres. Ses décisions structurent le catholicisme jusqu'au XXe siècle.",
"lien": "Le concile de Trente"
},
{
"theme": "religions",
"niveau": 3,
"q": "Quel penseur juif né à Cordoue a écrit le Guide des égarés ?",
"choix": [
"Rachi",
"Maïmonide",
"Averroès",
"Juda Halevi"
],
"r": 1,
"exp": "Médecin et philosophe du XIIe siècle, il cherche à concilier la foi juive et la philosophie d'Aristote. Il finit sa vie en Égypte, médecin à la cour du sultan.",
"lien": "Maïmonide"
},
{
"theme": "religions",
"niveau": 3,
"q": "Quel concile met fin au Grand Schisme d'Occident ?",
"choix": [
"Le concile de Trente",
"Le concile de Constance",
"Le concile de Bâle",
"Le concile de Latran IV"
],
"r": 1,
"exp": "De 1378 à 1417, jusqu'à trois papes rivaux se sont disputé la tiare. Le concile fait élire Martin V en 1417.",
"lien": "Le Grand Schisme d'Occident"
},
{
"theme": "arts",
"niveau": 1,
"q": "Qui a peint La Joconde ?",
"choix": [
"Raphaël",
"Michel-Ange",
"Léonard de Vinci",
"Titien"
],
"r": 2,
"exp": "Le tableau est conservé au Louvre. Il fut volé en 1911 par Vincenzo Peruggia et retrouvé à Florence en 1913, ce qui contribua à sa célébrité.",
"lien": "Léonard de Vinci"
},
{
"theme": "arts",
"niveau": 1,
"q": "Quel tableau de Claude Monet a donné son nom à l'impressionnisme ?",
"choix": [
"Les Nymphéas",
"La Gare Saint-Lazare",
"Impression, soleil levant",
"Les Coquelicots"
],
"r": 2,
"exp": "Exposé en 1874 chez le photographe Nadar, il inspire au critique Louis Leroy un article moqueur sur les « impressionnistes ». Le nom est ensuite repris par les peintres eux-mêmes.",
"lien": "Impressionnisme"
},
{
"theme": "arts",
"niveau": 1,
"q": "Qui a sculpté Le Penseur ?",
"choix": [
"Camille Claudel",
"Antoine Bourdelle",
"Auguste Rodin",
"Aristide Maillol"
],
"r": 2,
"exp": "La figure était d'abord prévue pour La Porte de l'Enfer, inspirée de Dante. Rodin l'a ensuite agrandie et exposée comme une œuvre autonome.",
"lien": "Auguste Rodin"
},
{
"theme": "arts",
"niveau": 1,
"q": "Qui a peint Guernica en 1937 ?",
"choix": [
"Salvador Dalí",
"Joan Miró",
"Pablo Picasso",
"Georges Braque"
],
"r": 2,
"exp": "Le tableau dénonce le bombardement de la ville basque par l'aviation allemande et italienne. Il est aujourd'hui exposé au musée Reina Sofía de Madrid.",
"lien": "Pablo Picasso"
},
{
"theme": "arts",
"niveau": 1,
"q": "Quel peintre s'est tranché une partie de l'oreille à Arles en 1888 ?",
"choix": [
"Paul Gauguin",
"Henri de Toulouse-Lautrec",
"Edvard Munch",
"Vincent van Gogh"
],
"r": 3,
"exp": "Le geste survient après une violente dispute avec Gauguin, venu travailler avec lui. Van Gogh se représente ensuite l'oreille bandée dans un autoportrait.",
"lien": "Vincent van Gogh"
},
{
"theme": "arts",
"niveau": 1,
"q": "Qui a peint la voûte de la chapelle Sixtine ?",
"choix": [
"Raphaël",
"Sandro Botticelli",
"Le Pérugin",
"Michel-Ange"
],
"r": 3,
"exp": "Il y travaille de 1508 à 1512, puis revient peindre Le Jugement dernier sur le mur de l'autel. Botticelli et Le Pérugin avaient peint des fresques sur les murs latéraux.",
"lien": "Michel-Ange"
},
{
"theme": "arts",
"niveau": 1,
"q": "Quel compositeur a écrit le Boléro, créé en 1928 ?",
"choix": [
"Maurice Ravel",
"Claude Debussy",
"Erik Satie",
"Camille Saint-Saëns"
],
"r": 0,
"exp": "Composé pour la danseuse Ida Rubinstein, il répète le même thème avec un crescendo continu. Ravel le considérait lui-même comme une expérience d'orchestration.",
"lien": "Maurice Ravel"
},
{
"theme": "arts",
"niveau": 1,
"q": "Quel compositeur, devenu sourd, a écrit la 9e symphonie dont est tiré l'Hymne à la joie ?",
"choix": [
"Wolfgang Amadeus Mozart",
"Johannes Brahms",
"Joseph Haydn",
"Ludwig van Beethoven"
],
"r": 3,
"exp": "La symphonie est créée à Vienne en 1824. Son finale est devenu l'hymne officiel de l'Union européenne.",
"lien": ""
},
{
"theme": "arts",
"niveau": 2,
"q": "Quel style architectural se caractérise par l'arc brisé et la croisée d'ogives ?",
"choix": [
"Le gothique",
"Le roman",
"Le baroque",
"Le byzantin"
],
"r": 0,
"exp": "Il naît vers 1140 avec le chœur de la basilique de Saint-Denis, voulu par l'abbé Suger. Il permet des murs plus minces et de grands vitraux.",
"lien": "Art gothique"
},
{
"theme": "arts",
"niveau": 2,
"q": "Qui a peint La Liberté guidant le peuple ?",
"choix": [
"Eugène Delacroix",
"Théodore Géricault",
"Jacques-Louis David",
"Gustave Courbet"
],
"r": 0,
"exp": "Le tableau célèbre les Trois Glorieuses de juillet 1830. Il est conservé au Louvre.",
"lien": "Eugène Delacroix"
},
{
"theme": "arts",
"niveau": 2,
"q": "Qui a peint Le Radeau de la Méduse ?",
"choix": [
"Eugène Delacroix",
"Antoine-Jean Gros",
"Théodore Géricault",
"Jacques-Louis David"
],
"r": 2,
"exp": "Il s'inspire du naufrage de la frégate La Méduse en 1816. Géricault interrogea des survivants et étudia des cadavres pour préparer la toile.",
"lien": "Théodore Géricault"
},
{
"theme": "arts",
"niveau": 2,
"q": "Quel peintre néerlandais a réalisé La Jeune Fille à la perle ?",
"choix": [
"Rembrandt",
"Frans Hals",
"Pieter de Hooch",
"Johannes Vermeer"
],
"r": 3,
"exp": "Le tableau, peint vers 1665, est conservé au Mauritshuis de La Haye. On ne connaît qu'une trentaine d'œuvres de Vermeer.",
"lien": "Johannes Vermeer"
},
{
"theme": "arts",
"niveau": 2,
"q": "Quel mouvement André Breton fonde-t-il avec son manifeste de 1924 ?",
"choix": [
"Le dadaïsme",
"Le cubisme",
"Le surréalisme",
"Le futurisme"
],
"r": 2,
"exp": "Le mouvement veut libérer l'inconscient, notamment par l'écriture automatique. Dalí, Magritte et Max Ernst y ont été associés.",
"lien": "Surréalisme"
},
{
"theme": "arts",
"niveau": 2,
"q": "Quel peintre a réalisé Le Cri ?",
"choix": [
"Egon Schiele",
"Oskar Kokoschka",
"James Ensor",
"Edvard Munch"
],
"r": 3,
"exp": "Ce peintre norvégien en a fait plusieurs versions à partir de 1893, en peinture, pastel et lithographie. L'œuvre est devenue un symbole de l'angoisse moderne.",
"lien": "Edvard Munch"
},
{
"theme": "arts",
"niveau": 2,
"q": "Qui a composé Les Quatre Saisons ?",
"choix": [
"Jean-Sébastien Bach",
"Georg Friedrich Haendel",
"Arcangelo Corelli",
"Antonio Vivaldi"
],
"r": 3,
"exp": "Ces quatre concertos pour violon ont été publiés en 1725. Chacun est accompagné d'un sonnet qui décrit la saison évoquée.",
"lien": ""
},
{
"theme": "arts",
"niveau": 2,
"q": "Quel mouvement doit son nom à un mot ironique du critique Louis Vauxcelles au Salon d'automne de 1905 ?",
"choix": [
"Le fauvisme",
"L'expressionnisme",
"Le mouvement nabi",
"Le cubisme"
],
"r": 0,
"exp": "Le critique Louis Vauxcelles réagissait aux couleurs pures et violentes de Matisse, Derain et Vlaminck. Le mouvement est bref, de 1905 à 1908 environ.",
"lien": "Fauvisme"
},
{
"theme": "arts",
"niveau": 3,
"q": "Quel architecte a conçu la pyramide du Louvre, inaugurée en 1989 ?",
"choix": [
"Ieoh Ming Pei",
"Renzo Piano",
"Jean Nouvel",
"Frank Gehry"
],
"r": 0,
"exp": "Cet architecte sino-américain répondait à une commande du président Mitterrand dans le cadre du « Grand Louvre ». Renzo Piano a, lui, coconçu le Centre Pompidou.",
"lien": ""
},
{
"theme": "arts",
"niveau": 3,
"q": "Quel peintre est l'auteur de La Vocation de saint Matthieu, célèbre pour son clair-obscur ?",
"choix": [
"Pierre Paul Rubens",
"Annibale Carrache",
"Guido Reni",
"Le Caravage"
],
"r": 3,
"exp": "Le tableau, peint vers 1600, se trouve toujours dans l'église Saint-Louis-des-Français à Rome. Le Caravage a influencé de nombreux peintres européens, dits caravagesques.",
"lien": "Le Caravage"
},
{
"theme": "arts",
"niveau": 3,
"q": "Qui a peint Les Ménines en 1656 ?",
"choix": [
"Francisco de Goya",
"Bartolomé Esteban Murillo",
"Diego Vélasquez",
"Francisco de Zurbarán"
],
"r": 2,
"exp": "Le peintre s'y représente lui-même au travail, aux côtés de l'infante Marguerite. Picasso en a peint 58 variations en 1957.",
"lien": "Diego Vélasquez"
},
{
"theme": "arts",
"niveau": 3,
"q": "Quel peintre a réalisé Un dimanche après-midi à l'île de la Grande Jatte, manifeste du pointillisme ?",
"choix": [
"Paul Signac",
"Camille Pissarro",
"Georges Seurat",
"Henri-Edmond Cross"
],
"r": 2,
"exp": "Il y travaille de 1884 à 1886, en juxtaposant de petites touches de couleur pure. Le tableau est conservé à l'Art Institute de Chicago.",
"lien": "Georges Seurat"
},
{
"theme": "litterature",
"niveau": 1,
"q": "Qui a écrit Les Misérables ?",
"choix": [
"Émile Zola",
"Honoré de Balzac",
"Alexandre Dumas",
"Victor Hugo"
],
"r": 3,
"exp": "Le roman paraît en 1862, alors que Hugo est en exil à Guernesey pour son opposition à Napoléon III.",
"lien": "Victor Hugo"
},
{
"theme": "litterature",
"niveau": 1,
"q": "Quel dramaturge a écrit L'Avare ?",
"choix": [
"Jean Racine",
"Molière",
"Pierre Corneille",
"Marivaux"
],
"r": 1,
"exp": "Molière, de son vrai nom Jean-Baptiste Poquelin, meurt en 1673 quelques heures après la quatrième représentation du Malade imaginaire, et non sur scène comme on le dit souvent.",
"lien": "Molière"
},
{
"theme": "litterature",
"niveau": 1,
"q": "Qui a écrit Les Trois Mousquetaires ?",
"choix": [
"Victor Hugo",
"Alexandre Dumas",
"Eugène Sue",
"Théophile Gautier"
],
"r": 1,
"exp": "Le roman paraît en feuilleton en 1844, avec la collaboration d'Auguste Maquet. D'Artagnan s'inspire d'un véritable capitaine-lieutenant des mousquetaires.",
"lien": "Alexandre Dumas"
},
{
"theme": "litterature",
"niveau": 1,
"q": "À quel poète grec attribue-t-on traditionnellement l'Iliade et l'Odyssée ?",
"choix": [
"Hésiode",
"Sophocle",
"Homère",
"Pindare"
],
"r": 2,
"exp": "L'Iliade raconte un épisode de la guerre de Troie, l'Odyssée le long retour d'Ulysse à Ithaque. L'existence même d'Homère est débattue par les spécialistes.",
"lien": "Homère"
},
{
"theme": "litterature",
"niveau": 1,
"q": "Qui a écrit Roméo et Juliette ?",
"choix": [
"Christopher Marlowe",
"Ben Jonson",
"William Shakespeare",
"Lope de Vega"
],
"r": 2,
"exp": "La pièce se déroule à Vérone. Shakespeare a repris une histoire déjà racontée par des auteurs italiens au XVIe siècle.",
"lien": "William Shakespeare"
},
{
"theme": "litterature",
"niveau": 1,
"q": "Quel romancier a écrit Vingt Mille Lieues sous les mers ?",
"choix": [
"H. G. Wells",
"Jules Verne",
"Victor Hugo",
"Alexandre Dumas"
],
"r": 1,
"exp": "Le roman paraît en 1869-1870 et met en scène le capitaine Nemo à bord du Nautilus. Le titre désigne la distance parcourue, non la profondeur.",
"lien": "Jules Verne"
},
{
"theme": "litterature",
"niveau": 2,
"q": "Qui a écrit L'Étranger, publié en 1942 ?",
"choix": [
"Jean-Paul Sartre",
"Albert Camus",
"André Malraux",
"André Gide"
],
"r": 1,
"exp": "Le roman suit Meursault, qui tue un homme sur une plage d'Algérie. Camus reçoit le prix Nobel de littérature en 1957.",
"lien": "Albert Camus"
},
{
"theme": "litterature",
"niveau": 2,
"q": "Quel recueil a valu à son auteur une condamnation pour outrage à la morale publique en 1857 ?",
"choix": [
"Les Contemplations",
"Le Spleen de Paris",
"Alcools",
"Les Fleurs du mal"
],
"r": 3,
"exp": "Baudelaire doit retirer six poèmes du recueil. La condamnation n'est annulée qu'en 1949 par la Cour de cassation.",
"lien": "Charles Baudelaire"
},
{
"theme": "litterature",
"niveau": 2,
"q": "Quel cycle romanesque d'Émile Zola suit une famille sous le Second Empire ?",
"choix": [
"Les Rougon-Macquart",
"La Comédie humaine",
"Les Thibault",
"Les Hommes de bonne volonté"
],
"r": 0,
"exp": "Le cycle compte vingt romans, dont Germinal et L'Assommoir. La Comédie humaine est l'œuvre de Balzac.",
"lien": "Émile Zola"
},
{
"theme": "litterature",
"niveau": 2,
"q": "Quel écrivain russe a écrit Guerre et Paix ?",
"choix": [
"Fiodor Dostoïevski",
"Ivan Tourgueniev",
"Anton Tchekhov",
"Léon Tolstoï"
],
"r": 3,
"exp": "Le roman se déroule pendant les guerres napoléoniennes, jusqu'à la campagne de Russie de 1812. De nombreux dialogues y sont écrits en français.",
"lien": "Léon Tolstoï"
},
{
"theme": "litterature",
"niveau": 2,
"q": "Qui a écrit le roman 1984 ?",
"choix": [
"Aldous Huxley",
"Ray Bradbury",
"H. G. Wells",
"George Orwell"
],
"r": 3,
"exp": "Publié en 1949, il a popularisé l'expression « Big Brother ». Orwell est aussi l'auteur de La Ferme des animaux (1945).",
"lien": "George Orwell"
},
{
"theme": "litterature",
"niveau": 2,
"q": "Qui a écrit Don Quichotte ?",
"choix": [
"Lope de Vega",
"Miguel de Cervantès",
"Pedro Calderón de la Barca",
"Francisco de Quevedo"
],
"r": 1,
"exp": "Les deux parties paraissent en 1605 et 1615. On le considère souvent comme le premier roman moderne.",
"lien": "Miguel de Cervantès"
},
{
"theme": "litterature",
"niveau": 3,
"q": "Quel roman s'ouvre sur la phrase « Longtemps, je me suis couché de bonne heure » ?",
"choix": [
"Le Rouge et le Noir",
"L'Éducation sentimentale",
"Du côté de chez Swann",
"Les Faux-monnayeurs"
],
"r": 2,
"exp": "C'est le premier volume d'À la recherche du temps perdu, de Marcel Proust. Refusé par plusieurs éditeurs, il est publié à compte d'auteur chez Grasset en 1913.",
"lien": "Marcel Proust"
},
{
"theme": "litterature",
"niveau": 3,
"q": "Qui a écrit Cent ans de solitude (1967) ?",
"choix": [
"Gabriel García Márquez",
"Mario Vargas Llosa",
"Jorge Luis Borges",
"Julio Cortázar"
],
"r": 0,
"exp": "Le roman raconte l'histoire de la famille Buendía dans le village imaginaire de Macondo. Son auteur colombien reçoit le prix Nobel en 1982.",
"lien": "Gabriel García Márquez"
},
{
"theme": "litterature",
"niveau": 3,
"q": "Quel poète a écrit Le Bateau ivre à 16 ans ?",
"choix": [
"Arthur Rimbaud",
"Paul Verlaine",
"Stéphane Mallarmé",
"Lautréamont"
],
"r": 0,
"exp": "Il compose ce poème en 1871, avant de rejoindre Verlaine à Paris. Il cesse d'écrire vers l'âge de 20 ans et part pour l'Afrique.",
"lien": "Arthur Rimbaud"
},
{
"theme": "politique",
"niveau": 1,
"q": "Qui fut le premier président de la Ve République ?",
"choix": [
"René Coty",
"Georges Pompidou",
"Charles de Gaulle",
"Vincent Auriol"
],
"r": 2,
"exp": "Élu en décembre 1958 par un collège d'environ 80 000 grands électeurs, il entre en fonction en janvier 1959. René Coty était le dernier président de la IVe République.",
"lien": "Charles de Gaulle"
},
{
"theme": "politique",
"niveau": 1,
"q": "Quelle est la durée du mandat présidentiel en France depuis 2002 ?",
"choix": [
"7 ans",
"4 ans",
"5 ans",
"6 ans"
],
"r": 2,
"exp": "Le quinquennat a été adopté par référendum en 2000. Depuis la révision de 2008, nul ne peut exercer plus de deux mandats consécutifs.",
"lien": "La Ve République"
},
{
"theme": "politique",
"niveau": 1,
"q": "Dans quel bâtiment siège le Sénat ?",
"choix": [
"Le palais Bourbon",
"Le palais de l'Élysée",
"L'hôtel de Matignon",
"Le palais du Luxembourg"
],
"r": 3,
"exp": "Le palais fut construit au XVIIe siècle pour Marie de Médicis. Le palais Bourbon abrite, lui, l'Assemblée nationale.",
"lien": ""
},
{
"theme": "politique",
"niveau": 1,
"q": "Qui fut le premier président socialiste de la Ve République ?",
"choix": [
"François Mitterrand",
"François Hollande",
"Lionel Jospin",
"Michel Rocard"
],
"r": 0,
"exp": "Élu le 10 mai 1981, il effectue deux septennats. Avec 14 ans à l'Élysée, il détient le record de durée sous la Ve République.",
"lien": "François Mitterrand"
},
{
"theme": "politique",
"niveau": 1,
"q": "Quelle est la résidence officielle du Premier ministre ?",
"choix": [
"L'hôtel de Matignon",
"Le palais de l'Élysée",
"Le palais Bourbon",
"Le Quai d'Orsay"
],
"r": 0,
"exp": "Situé rue de Varenne à Paris, il possède le plus grand jardin privé de la capitale. Le Quai d'Orsay désigne le ministère des Affaires étrangères.",
"lien": ""
},
{
"theme": "politique",
"niveau": 1,
"q": "Quel président a été élu en 2017 à l'âge de 39 ans ?",
"choix": [
"Nicolas Sarkozy",
"Emmanuel Macron",
"François Hollande",
"Valéry Giscard d'Estaing"
],
"r": 1,
"exp": "Il est le plus jeune président de l'histoire de la République. Le précédent record appartenait à Louis-Napoléon Bonaparte, élu à 40 ans en 1848.",
"lien": "Emmanuel Macron"
},
{
"theme": "politique",
"niveau": 2,
"q": "Quel article de la Constitution permet au gouvernement de faire adopter un texte sans vote, sauf motion de censure ?",
"choix": [
"L'article 16",
"L'article 89",
"L'article 11",
"L'article 49.3"
],
"r": 3,
"exp": "L'article 16 donne des pouvoirs exceptionnels au président, l'article 89 encadre la révision de la Constitution et l'article 11 le référendum.",
"lien": "La Ve République"
},
{
"theme": "politique",
"niveau": 2,
"q": "Qui assure l'intérim en cas de vacance de la présidence de la République ?",
"choix": [
"Le Premier ministre",
"Le président du Sénat",
"Le président de l'Assemblée nationale",
"Le président du Conseil constitutionnel"
],
"r": 1,
"exp": "Alain Poher l'a fait à deux reprises : après la démission de De Gaulle en 1969 et après la mort de Pompidou en 1974.",
"lien": "Alain Poher"
},
{
"theme": "politique",
"niveau": 2,
"q": "Quel parti Jean-Marie Le Pen a-t-il cofondé en 1972 ?",
"choix": [
"Le RPR",
"Le MNR",
"Le CNIP",
"Le Front national"
],
"r": 3,
"exp": "Le parti a pris le nom de Rassemblement national en 2018. Le RPR a été fondé par Jacques Chirac en 1976.",
"lien": "Front national puis Rassemblement national"
},
{
"theme": "politique",
"niveau": 2,
"q": "Quel président a fait abaisser l'âge de la majorité à 18 ans en 1974 ?",
"choix": [
"Georges Pompidou",
"François Mitterrand",
"Jacques Chirac",
"Valéry Giscard d'Estaing"
],
"r": 3,
"exp": "Son septennat voit aussi la loi Veil sur l'IVG (1975) et l'instauration du divorce par consentement mutuel.",
"lien": "Valéry Giscard d'Estaing"
},
{
"theme": "politique",
"niveau": 2,
"q": "Lors de quel congrès naît en 1920 le futur Parti communiste français ?",
"choix": [
"Le congrès de Tours",
"Le congrès d'Épinay",
"Le congrès du Globe",
"Le congrès de Marseille"
],
"r": 0,
"exp": "La majorité de la SFIO y décide d'adhérer à l'Internationale communiste. Léon Blum choisit alors de « garder la vieille maison » socialiste.",
"lien": "Parti communiste français"
},
{
"theme": "politique",
"niveau": 2,
"q": "Combien de membres nommés siègent au Conseil constitutionnel ?",
"choix": [
"7",
"12",
"15",
"9"
],
"r": 3,
"exp": "Ils sont nommés pour neuf ans, trois par le président de la République, trois par celui de l'Assemblée et trois par celui du Sénat. Les anciens présidents de la République en sont membres de droit.",
"lien": "La Ve République"
},
{
"theme": "politique",
"niveau": 3,
"q": "Qui fut le premier Premier ministre de la Ve République ?",
"choix": [
"Georges Pompidou",
"Michel Debré",
"Jacques Chaban-Delmas",
"Maurice Couve de Murville"
],
"r": 1,
"exp": "Nommé en janvier 1959, il avait été l'un des principaux rédacteurs de la Constitution de 1958. Il reste en poste jusqu'en 1962.",
"lien": "Charles de Gaulle"
},
{
"theme": "politique",
"niveau": 3,
"q": "Qui était Premier ministre lors de la première cohabitation (1986-1988) ?",
"choix": [
"Édouard Balladur",
"Jacques Chirac",
"Lionel Jospin",
"Raymond Barre"
],
"r": 1,
"exp": "Mitterrand nomme Chirac après la victoire de la droite aux législatives de 1986. Balladur sera Premier ministre de la deuxième cohabitation, Jospin de la troisième.",
"lien": "Jacques Chirac"
},
{
"theme": "politique",
"niveau": 3,
"q": "Comment a été adoptée en 1962 l'élection du président de la République au suffrage universel direct ?",
"choix": [
"Par le Parlement réuni en Congrès à Versailles",
"Par une loi organique votée par le Parlement",
"Par une ordonnance du gouvernement",
"Par référendum"
],
"r": 3,
"exp": "De Gaulle recourt à l'article 11, ce qui suscite de vives critiques juridiques. L'Assemblée renverse le gouvernement Pompidou, De Gaulle la dissout et remporte le référendum puis les élections.",
"lien": "Charles de Gaulle"
},
{
"theme": "geographie",
"niveau": 1,
"q": "Quel est le plus haut sommet du monde ?",
"choix": [
"Le K2",
"Le Kangchenjunga",
"L'Aconcagua",
"L'Everest"
],
"r": 3,
"exp": "Situé à la frontière entre le Népal et la Chine, il culmine à 8 848,86 m selon la mesure commune de 2020. Le K2, deuxième, atteint 8 611 m.",
"lien": "L'Everest"
},
{
"theme": "geographie",
"niveau": 1,
"q": "Quel est le plus long fleuve de France ?",
"choix": [
"La Seine",
"Le Rhône",
"La Loire",
"La Garonne"
],
"r": 2,
"exp": "Longue d'environ 1 000 km, elle coule entièrement en France. Elle est souvent présentée comme le dernier grand fleuve sauvage d'Europe.",
"lien": "La Loire"
},
{
"theme": "geographie",
"niveau": 1,
"q": "Quel est le plus grand océan du monde ?",
"choix": [
"L'océan Atlantique",
"L'océan Pacifique",
"L'océan Indien",
"L'océan Arctique"
],
"r": 1,
"exp": "Il couvre environ un tiers de la surface du globe, plus que toutes les terres émergées réunies. Il abrite aussi la fosse des Mariannes, point le plus profond connu.",
"lien": "L'océan Pacifique"
},
{
"theme": "geographie",
"niveau": 1,
"q": "Quel détroit sépare l'Europe de l'Afrique ?",
"choix": [
"Le Bosphore",
"Le détroit de Messine",
"Le détroit de Gibraltar",
"Le détroit d'Ormuz"
],
"r": 2,
"exp": "Il relie la Méditerranée à l'océan Atlantique et mesure environ 14 km de large au plus étroit.",
"lien": "Le détroit de Gibraltar"
},
{
"theme": "geographie",
"niveau": 1,
"q": "Quel est le plus grand désert chaud du monde ?",
"choix": [
"Le Kalahari",
"Le Sahara",
"Le désert d'Arabie",
"Le désert de Gobi"
],
"r": 1,
"exp": "Il couvre environ 9 millions de km². Au sens strict du mot désert (zone très sèche), l'Antarctique est encore plus vaste.",
"lien": "Le Sahara"
},
{
"theme": "geographie",
"niveau": 1,
"q": "Quelle est la capitale de l'Australie ?",
"choix": [
"Sydney",
"Melbourne",
"Canberra",
"Perth"
],
"r": 2,
"exp": "Ville nouvelle, elle a été choisie comme compromis entre Sydney et Melbourne, qui se disputaient le statut de capitale. Le Parlement s'y installe en 1927.",
"lien": ""
},
{
"theme": "geographie",
"niveau": 2,
"q": "Quel est le plus haut sommet d'Afrique ?",
"choix": [
"Le mont Kenya",
"Le Kilimandjaro",
"Le mont Stanley",
"Le Toubkal"
],
"r": 1,
"exp": "Ce volcan de Tanzanie culmine à 5 895 m. Ses glaciers sommitaux ont fortement reculé depuis un siècle.",
"lien": "Le Kilimandjaro"
},
{
"theme": "geographie",
"niveau": 2,
"q": "Quelle étendue d'eau, au bord de laquelle se trouve le point le plus bas des terres émergées, est si salée qu'on y flotte sans effort ?",
"choix": [
"La mer Caspienne",
"La mer Morte",
"La mer d'Aral",
"Le Grand Lac Salé"
],
"r": 1,
"exp": "Ses rives sont à plus de 400 m sous le niveau de la mer, et ce niveau baisse d'environ un mètre par an.",
"lien": "La mer Morte"
},
{
"theme": "geographie",
"niveau": 2,
"q": "Quel est le plus haut sommet des Amériques ?",
"choix": [
"L'Aconcagua",
"Le Denali",
"Le Chimborazo",
"Le Huascarán"
],
"r": 0,
"exp": "Situé en Argentine, dans les Andes, il dépasse 6 950 m. C'est aussi le plus haut sommet hors d'Asie.",
"lien": "L'Aconcagua"
},
{
"theme": "geographie",
"niveau": 2,
"q": "Combien de capitales d'États le Danube traverse-t-il ?",
"choix": [
"Deux",
"Quatre",
"Trois",
"Cinq"
],
"r": 1,
"exp": "Il traverse Vienne, Bratislava, Budapest et Belgrade. Il prend sa source en Allemagne et se jette dans la mer Noire.",
"lien": "Le Danube"
},
{
"theme": "geographie",
"niveau": 2,
"q": "Quel désert est considéré comme le plus aride du monde, hors régions polaires ?",
"choix": [
"Le désert du Namib",
"Le Sahara",
"Le désert d'Atacama",
"Le désert de Gobi"
],
"r": 2,
"exp": "Situé au Chili, il compte des stations où aucune pluie n'a été enregistrée pendant des années. Son ciel très pur y attire de grands observatoires astronomiques.",
"lien": "Le désert d'Atacama"
},
{
"theme": "geographie",
"niveau": 2,
"q": "Quelle est la plus longue chaîne de montagnes émergée du monde ?",
"choix": [
"Les Andes",
"Les Rocheuses",
"L'Himalaya",
"L'Oural"
],
"r": 0,
"exp": "Elle s'étire sur environ 7 000 km le long de la côte pacifique de l'Amérique du Sud. Les dorsales océaniques, sous-marines, sont bien plus longues.",
"lien": "Les Andes"
},
{
"theme": "geographie",
"niveau": 3,
"q": "Quel détroit relie la mer Noire à la mer de Marmara ?",
"choix": [
"Les Dardanelles",
"Le Bosphore",
"Le détroit de Kertch",
"Le canal d'Otrante"
],
"r": 1,
"exp": "Il traverse Istanbul et sépare l'Europe de l'Asie. Les Dardanelles relient ensuite la mer de Marmara à la mer Égée.",
"lien": "Le Bosphore"
},
{
"theme": "geographie",
"niveau": 3,
"q": "Quel est le point culminant du Massif central ?",
"choix": [
"Le puy de Dôme",
"Le plomb du Cantal",
"Le puy de Sancy",
"Le mont Lozère"
],
"r": 2,
"exp": "Ce volcan éteint culmine à 1 885 m. Le puy de Dôme, plus célèbre, ne mesure que 1 465 m.",
"lien": "Le Massif central"
},
{
"theme": "geographie",
"niveau": 3,
"q": "Quel est le plus long fleuve d'Europe ?",
"choix": [
"Le Danube",
"Le Dniepr",
"La Volga",
"Le Rhin"
],
"r": 2,
"exp": "Longue d'environ 3 500 km, elle coule entièrement en Russie et se jette dans la mer Caspienne. Le Danube arrive en deuxième position.",
"lien": ""
},
{
"theme": "economie",
"niveau": 1,
"q": "Que mesure le PIB (produit intérieur brut) ?",
"choix": [
"La valeur des biens et services produits sur un territoire pendant une période",
"Le patrimoine total accumulé par les habitants d'un pays",
"Le total des exportations d'un pays",
"Les recettes fiscales encaissées par l'État"
],
"r": 0,
"exp": "En France, c'est l'Insee (Institut national de la statistique et des études économiques) qui le calcule. On peut le mesurer par la production, par la demande ou par les revenus : les trois approches doivent aboutir au même résultat.",
"lien": "Le PIB et la croissance"
},
{
"theme": "economie",
"niveau": 1,
"q": "Comment appelle-t-on une baisse générale et durable du niveau des prix ?",
"choix": [
"La désinflation",
"La déflation",
"La stagflation",
"La récession"
],
"r": 1,
"exp": "La désinflation n'est qu'un ralentissement de la hausse des prix, qui continuent de monter. La stagflation combine stagnation de l'activité et forte inflation, comme après les chocs pétroliers des années 1970.",
"lien": "L'inflation et le pouvoir d'achat"
},
{
"theme": "economie",
"niveau": 1,
"q": "Quel est le taux normal de la TVA (taxe sur la valeur ajoutée) en France ?",
"choix": [
"5,5 %",
"19,6 %",
"20 %",
"25 %"
],
"r": 2,
"exp": "La TVA (taxe sur la valeur ajoutée) est payée par les consommateurs finaux, via les prix. C'est le premier impôt français par son rendement, devant la CSG (contribution sociale généralisée).",
"lien": "Les impôts et prélèvements obligatoires"
},
{
"theme": "economie",
"niveau": 1,
"q": "Quelle institution fixe les taux directeurs de la zone euro ?",
"choix": [
"La Banque de France",
"La Commission européenne",
"Le FMI (Fonds monétaire international)",
"La BCE (Banque centrale européenne)"
],
"r": 3,
"exp": "Installée à Francfort et créée le 1er juin 1998, la BCE vise une inflation de 2 % à moyen terme. Elle est indépendante : aucun gouvernement ne peut lui donner d'instructions.",
"lien": "La BCE et les taux directeurs"
},
{
"theme": "economie",
"niveau": 1,
"q": "Combien de sociétés composent l'indice CAC 40 (Cotation assistée en continu) ?",
"choix": [
"40",
"30",
"50",
"100"
],
"r": 0,
"exp": "L'indice a été lancé le 31 décembre 1987 avec une base de 1 000 points. Sa composition est revue chaque trimestre par un conseil scientifique indépendant.",
"lien": "Les grands groupes et le CAC 40"
},
{
"theme": "economie",
"niveau": 1,
"q": "Comment appelle-t-on la part des bénéfices d'une entreprise versée à ses actionnaires ?",
"choix": [
"Le coupon",
"Le dividende",
"La plus-value",
"L'intérêt"
],
"r": 1,
"exp": "Le coupon est l'intérêt versé au détenteur d'une obligation, qui est un titre de dette. L'actionnaire, lui, est copropriétaire de l'entreprise et vote en assemblée générale.",
"lien": "La Bourse et les marchés financiers"
},
{
"theme": "economie",
"niveau": 1,
"q": "Qui est l'auteur de La Richesse des nations (1776) ?",
"choix": [
"David Ricardo",
"Karl Marx",
"Adam Smith",
"John Maynard Keynes"
],
"r": 2,
"exp": "Ce philosophe écossais y illustre la division du travail par l'exemple de la manufacture d'épingles et développe l'idée de « main invisible » du marché.",
"lien": "Les grands économistes"
},
{
"theme": "economie",
"niveau": 1,
"q": "Depuis quelle année les pièces et billets en euros circulent-ils ?",
"choix": [
"1999",
"1992",
"1995",
"2002"
],
"r": 3,
"exp": "L'euro a été lancé le 1er janvier 1999 pour les marchés financiers, les pièces et billets n'arrivant qu'en 2002. La monnaie unique avait été prévue par le traité de Maastricht de 1992.",
"lien": "L'Union européenne et la zone euro"
},
{
"theme": "economie",
"niveau": 1,
"q": "Au sens du BIT (Bureau international du travail), comment classe-t-on un étudiant sans emploi qui ne cherche pas de travail ?",
"choix": [
"Inactif",
"Chômeur",
"Demandeur d'emploi de catégorie A",
"Actif occupé"
],
"r": 0,
"exp": "Pour être chômeur au sens du BIT, il faut être sans emploi, disponible pour travailler et rechercher activement un emploi. Les étudiants et retraités qui ne cherchent pas de travail sont inactifs.",
"lien": "Le chômage"
},
{
"theme": "economie",
"niveau": 1,
"q": "Sur quel principe repose principalement le système de retraite français ?",
"choix": [
"La capitalisation",
"La répartition",
"L'épargne individuelle obligatoire",
"Le financement exclusif par l'impôt"
],
"r": 1,
"exp": "Les cotisations des actifs d'aujourd'hui financent immédiatement les pensions des retraités d'aujourd'hui. Le pilier du système, la Sécurité sociale, a été créé par les ordonnances d'octobre 1945.",
"lien": "La protection sociale et son financement"
},
{
"theme": "economie",
"niveau": 1,
"q": "Dans quelle ville siège l'OMC (Organisation mondiale du commerce) ?",
"choix": [
"New York",
"Bruxelles",
"Genève",
"Washington"
],
"r": 2,
"exp": "L'OMC a succédé en 1995 au GATT (Accord général sur les tarifs douaniers et le commerce), signé en 1947. Son principe clé est la clause de la nation la plus favorisée.",
"lien": "La mondialisation et le commerce international"
},
{
"theme": "economie",
"niveau": 1,
"q": "Combien d'États membres compte l'Union européenne depuis la sortie du Royaume-Uni en 2020 ?",
"choix": [
"28",
"25",
"21",
"27"
],
"r": 3,
"exp": "L'UE (Union européenne) est née de la CECA (Communauté européenne du charbon et de l'acier) en 1951 puis du traité de Rome en 1957, à six pays. Le chiffre 21 correspond aux pays de la zone euro depuis l'entrée de la Bulgarie en 2026.",
"lien": "L'Union européenne et la zone euro"
},
{
"theme": "economie",
"niveau": 2,
"q": "En quelle année le livret A a-t-il été créé ?",
"choix": [
"1818",
"1945",
"1905",
"1968"
],
"r": 0,
"exp": "Son taux et son plafond sont fixés par l'État et ses intérêts sont exonérés d'impôt. Une grande partie des fonds est centralisée à la Caisse des dépôts, qui les prête au logement social.",
"lien": "L'épargne des Français"
},
{
"theme": "economie",
"niveau": 2,
"q": "En quelle année le SMIC (salaire minimum interprofessionnel de croissance) a-t-il succédé au SMIG (salaire minimum interprofessionnel garanti) ?",
"choix": [
"1950",
"1970",
"1968",
"1982"
],
"r": 1,
"exp": "Le SMIG datait de 1950. Le SMIC est revalorisé chaque 1er janvier, et automatiquement en cours d'année si l'inflation dépasse 2 % depuis la dernière revalorisation.",
"lien": "Salaires, SMIC et inégalités"
},
{
"theme": "economie",
"niveau": 2,
"q": "Quelle théorie David Ricardo formule-t-il en 1817 ?",
"choix": [
"La main invisible",
"La destruction créatrice",
"Les avantages comparatifs",
"La loi des débouchés"
],
"r": 2,
"exp": "Selon Ricardo, deux pays ont intérêt à se spécialiser là où ils sont relativement les plus efficaces, puis à échanger, même si l'un est plus productif en tout. C'est l'argument fondateur du libre-échange.",
"lien": "La mondialisation et le commerce international"
},
{
"theme": "economie",
"niveau": 2,
"q": "Selon la classification de l'Insee (Institut national de la statistique et des études économiques), combien de salariés emploie une ETI (entreprise de taille intermédiaire) ?",
"choix": [
"De 10 à 249",
"De 50 à 499",
"Au moins 5 000",
"De 250 à 4 999"
],
"r": 3,
"exp": "Ces catégories (microentreprises, PME (petites et moyennes entreprises), ETI, grandes entreprises) ont été définies après la loi de modernisation de l'économie de 2008. Les seuils de chiffre d'affaires et de bilan comptent aussi.",
"lien": "Les entreprises françaises : TPE, PME, ETI, grandes entreprises"
},
{
"theme": "economie",
"niveau": 2,
"q": "Selon une convention répandue, qu'appelle-t-on une « récession technique » ?",
"choix": [
"Deux trimestres consécutifs de baisse du PIB",
"Une année entière de croissance nulle",
"Un seul trimestre de baisse du PIB",
"Une hausse du chômage de plus d'un point"
],
"r": 0,
"exp": "Le PIB (produit intérieur brut) n'est qu'un critère parmi d'autres : les spécialistes regardent aussi l'emploi, la production industrielle et la consommation avant de parler de récession.",
"lien": "Cycles, récessions et crises"
},
{
"theme": "economie",
"niveau": 2,
"q": "Quel indice des prix la BCE (Banque centrale européenne) suit-elle pour comparer l'inflation des pays européens ?",
"choix": [
"L'IPC (indice des prix à la consommation) national",
"L'IPCH (indice des prix à la consommation harmonisé)",
"L'inflation sous-jacente",
"L'indice du coût de la construction"
],
"r": 1,
"exp": "L'IPCH est calculé selon des règles communes à tous les pays. En France, l'Insee publie aussi chaque mois l'IPC, à partir d'environ 200 000 relevés de prix.",
"lien": "L'inflation et le pouvoir d'achat"
},
{
"theme": "economie",
"niveau": 2,
"q": "Comment s'appellent les obligations à moyen et long terme émises par l'État français ?",
"choix": [
"Les SICAV (sociétés d'investissement à capital variable)",
"Les PEA (plans d'épargne en actions)",
"Les OAT (obligations assimilables du Trésor)",
"Les SCPI (sociétés civiles de placement immobilier)"
],
"r": 2,
"exp": "Elles sont émises par l'AFT (Agence France Trésor). Le taux de l'OAT à 10 ans est le baromètre du coût d'emprunt de la France ; son écart avec le taux allemand s'appelle le spread.",
"lien": "La Bourse et les marchés financiers"
},
{
"theme": "economie",
"niveau": 2,
"q": "Quel concept est au cœur de la Théorie générale de Keynes (1936) ?",
"choix": [
"La main invisible",
"La plus-value",
"Les anticipations rationnelles",
"La demande effective"
],
"r": 3,
"exp": "Keynes montre qu'une économie peut rester durablement en sous-emploi faute de demande, et que l'État doit alors la soutenir. Il a participé à la conférence de Bretton Woods en 1944.",
"lien": "Les grands économistes"
},
{
"theme": "economie",
"niveau": 2,
"q": "Quel économiste a popularisé l'idée de « destruction créatrice » ?",
"choix": [
"Joseph Schumpeter",
"Friedrich Hayek",
"Léon Walras",
"Milton Friedman"
],
"r": 0,
"exp": "Pour cet économiste autrichien (1883-1950), les innovations font disparaître des activités anciennes tout en créant de nouvelles richesses. Il a aussi théorisé les « grappes d'innovations » qui expliqueraient les cycles.",
"lien": "Les grands économistes"
},
{
"theme": "economie",
"niveau": 2,
"q": "Depuis quelle année l'Union européenne forme-t-elle un marché unique fondé sur quatre libertés de circulation ?",
"choix": [
"1957",
"1993",
"1968",
"2002"
],
"r": 1,
"exp": "Les quatre libertés concernent les biens, les services, les capitaux et les personnes. L'union douanière, qui supprimait les droits de douane entre pays membres, datait déjà de 1968.",
"lien": "L'Union européenne et la zone euro"
},
{
"theme": "economie",
"niveau": 2,
"q": "Qui crée la plus grande partie de la monnaie en circulation ?",
"choix": [
"La banque centrale, en imprimant des billets",
"Le Trésor public, en émettant des pièces",
"Les banques commerciales, en accordant des crédits",
"Les ménages, en déposant leur épargne"
],
"r": 2,
"exp": "C'est le principe « les crédits font les dépôts » : en prêtant, la banque inscrit une somme qui n'existait pas avant. Quand le crédit est remboursé, cette monnaie est détruite.",
"lien": "Qu'est-ce que la monnaie ?"
},
{
"theme": "economie",
"niveau": 2,
"q": "Quel est le taux normal de l'IS (impôt sur les sociétés) en France ?",
"choix": [
"33,3 %",
"20 %",
"15 %",
"25 %"
],
"r": 3,
"exp": "L'IS frappe les bénéfices des entreprises. Le taux de 33,3 % était l'ancien taux normal, progressivement abaissé à 25 %.",
"lien": "Les impôts et prélèvements obligatoires"
},
{
"theme": "economie",
"niveau": 3,
"q": "Quel cycle économique long, d'environ 50 ans, porte le nom d'un économiste russe ?",
"choix": [
"Le cycle Kondratiev",
"Le cycle Juglar",
"Le cycle Kitchin",
"Le cycle Minsky"
],
"r": 0,
"exp": "Les économistes distinguent aussi des cycles courts (Kitchin, environ 40 mois) et moyens (Juglar, 8 à 10 ans). L'existence des cycles longs reste très discutée.",
"lien": "Cycles, récessions et crises"
},
{
"theme": "economie",
"niveau": 3,
"q": "Comment appelle-t-on le phénomène par lequel une récolte abondante peut faire baisser le revenu des agriculteurs ?",
"choix": [
"La loi de Say",
"Le paradoxe de King",
"L'effet Veblen",
"Le paradoxe de l'épargne"
],
"r": 1,
"exp": "Une récolte record fait chuter les cours, car la demande de produits agricoles réagit peu au prix. Ce paradoxe a été observé dès le XVIIe siècle.",
"lien": "Offre, demande et prix"
},
{
"theme": "economie",
"niveau": 3,
"q": "Dans quelle région apparaissent les premières pièces de monnaie, vers le VIIe siècle avant notre ère ?",
"choix": [
"En Égypte",
"En Phénicie",
"En Lydie",
"En Crète"
],
"r": 2,
"exp": "Les pièces ont succédé aux monnaies marchandises comme le sel ou les coquillages. Depuis la fin de la convertibilité du dollar en or en 1971, aucune grande monnaie n'est plus garantie par un métal.",
"lien": "Qu'est-ce que la monnaie ?"
},
{
"theme": "economie",
"niveau": 3,
"q": "Qui est l'auteur de La Route de la servitude (1944), réquisitoire contre la planification ?",
"choix": [
"Milton Friedman",
"Ludwig von Mises",
"Joseph Schumpeter",
"Friedrich Hayek"
],
"r": 3,
"exp": "Figure de l'école autrichienne et prix Nobel 1974, Hayek voit dans les prix un système d'information qu'aucun planificateur ne peut remplacer. Il fut le grand adversaire de Keynes.",
"lien": "Les grands économistes"
},
{
"theme": "economie",
"niveau": 3,
"q": "Quel est le poids maximal d'une société dans l'indice CAC 40 (Cotation assistée en continu) ?",
"choix": [
"15 %",
"10 %",
"20 %",
"25 %"
],
"r": 0,
"exp": "Les critères d'entrée sont surtout la capitalisation boursière flottante et le volume d'échanges. Le CAC 40 est un indice « de prix » : les dividendes n'y sont pas réinvestis, contrairement au CAC 40 GR.",
"lien": "Les grands groupes et le CAC 40"
},
{
"theme": "economie",
"niveau": 3,
"q": "Quel économiste a formulé la « loi des débouchés », selon laquelle l'offre crée sa propre demande ?",
"choix": [
"Adam Smith",
"Jean-Baptiste Say",
"Léon Walras",
"Alfred Marshall"
],
"r": 1,
"exp": "Selon cette loi, une surproduction générale et durable serait impossible. Keynes la contestera en montrant qu'une demande insuffisante peut provoquer un chômage durable.",
"lien": "Les grands courants de la pensée économique"
},
{
"theme": "etat",
"niveau": 1,
"q": "Combien de députés siègent à l'Assemblée nationale ?",
"choix": [
"577",
"348",
"600",
"525"
],
"r": 0,
"exp": "Les députés sont élus pour cinq ans, sauf dissolution, au scrutin uninominal majoritaire à deux tours. L'Assemblée siège au palais Bourbon.",
"lien": "L'Assemblée nationale"
},
{
"theme": "etat",
"niveau": 1,
"q": "Où siège le Sénat ?",
"choix": [
"Au palais Bourbon",
"Au palais du Luxembourg",
"Au Palais-Royal",
"À l'hôtel de Lassay"
],
"r": 1,
"exp": "Les 348 sénateurs sont élus au suffrage indirect par environ 162 000 grands électeurs, surtout des délégués des conseils municipaux. Le Sénat ne peut pas être dissous.",
"lien": "Le Sénat"
},
{
"theme": "etat",
"niveau": 1,
"q": "Quelle est la durée du mandat du président de la République ?",
"choix": [
"7 ans",
"4 ans",
"5 ans",
"6 ans"
],
"r": 2,
"exp": "Le septennat a été remplacé par le quinquennat lors de la révision de 2000, appliquée à partir de 2002. Depuis 2008, nul ne peut exercer plus de deux mandats consécutifs.",
"lien": "Le président de la République"
},
{
"theme": "etat",
"niveau": 1,
"q": "Qui a composé La Marseillaise ?",
"choix": [
"Hector Berlioz",
"Étienne Méhul",
"François-Joseph Gossec",
"Claude Joseph Rouget de Lisle"
],
"r": 3,
"exp": "Elle a été composée à Strasbourg en avril 1792 sous le titre de « Chant de guerre pour l'armée du Rhin ». Elle doit son nom aux volontaires marseillais qui la chantèrent en entrant à Paris.",
"lien": "Les symboles de la République"
},
{
"theme": "etat",
"niveau": 1,
"q": "En quelle année a été promulguée la loi de séparation des Églises et de l'État ?",
"choix": [
"1905",
"1789",
"1881",
"1958"
],
"r": 0,
"exp": "Portée notamment par Aristide Briand, elle a mis fin au régime du Concordat de 1801. Son article 2 dispose : « La République ne reconnaît, ne salarie ni ne subventionne aucun culte. »",
"lien": "La laïcité"
},
{
"theme": "etat",
"niveau": 1,
"q": "À quelle date la Constitution de la Ve République a-t-elle été promulguée ?",
"choix": [
"Le 28 septembre 1958",
"Le 4 octobre 1958",
"Le 13 mai 1958",
"Le 8 janvier 1959"
],
"r": 1,
"exp": "Le 28 septembre 1958 est la date du référendum qui l'a approuvée, avec environ 79 % de « oui » en métropole. La promulgation du 4 octobre marque la naissance de la Ve République.",
"lien": "La Constitution de 1958 en bref"
},
{
"theme": "etat",
"niveau": 1,
"q": "Comment s'appelle la résidence du Premier ministre ?",
"choix": [
"Le palais de l'Élysée",
"L'hôtel de Brienne",
"L'hôtel de Matignon",
"Le Quai d'Orsay"
],
"r": 2,
"exp": "Situé rue de Varenne, dans le 7e arrondissement de Paris, l'hôtel de Matignon accueille le chef du Gouvernement depuis 1935. L'hôtel de Brienne abrite le ministère des Armées, le Quai d'Orsay celui des Affaires étrangères.",
"lien": "L'Élysée, Matignon et les ministères"
},
{
"theme": "etat",
"niveau": 1,
"q": "Quel jour de la semaine se réunit habituellement le Conseil des ministres ?",
"choix": [
"Le lundi",
"Le mardi",
"Le jeudi",
"Le mercredi"
],
"r": 3,
"exp": "Il se tient au palais de l'Élysée, dans le salon Murat, sous la présidence du chef de l'État. Il est préparé par le SGG (Secrétariat général du Gouvernement).",
"lien": "L'Élysée, Matignon et les ministères"
},
{
"theme": "etat",
"niveau": 1,
"q": "À partir de quel âge peut-on voter en France ?",
"choix": [
"18 ans",
"16 ans",
"21 ans",
"20 ans"
],
"r": 0,
"exp": "La majorité électorale a été abaissée de 21 à 18 ans en 1974. Les jeunes recensés à 16 ans sont inscrits automatiquement sur les listes électorales à leur majorité.",
"lien": "Le droit de vote et les élections"
},
{
"theme": "etat",
"niveau": 1,
"q": "En quelle année les femmes ont-elles obtenu le droit de vote en France ?",
"choix": [
"1918",
"1944",
"1936",
"1958"
],
"r": 1,
"exp": "Le droit de vote des femmes a été accordé par l'ordonnance du 21 avril 1944 ; elles ont voté pour la première fois en 1945. Le suffrage universel masculin datait de 1848.",
"lien": "Le droit de vote et les élections"
},
{
"theme": "etat",
"niveau": 1,
"q": "Combien la France compte-t-elle de départements ?",
"choix": [
"96",
"103",
"101",
"95"
],
"r": 2,
"exp": "Ils sont administrés par un conseil départemental élu pour six ans. La France compte aussi 18 régions, dont 13 en métropole.",
"lien": "Les collectivités territoriales"
},
{
"theme": "etat",
"niveau": 1,
"q": "Qui assure l'intérim en cas de vacance de la présidence de la République ?",
"choix": [
"Le Premier ministre",
"Le président de l'Assemblée nationale",
"Le président du Conseil constitutionnel",
"Le président du Sénat"
],
"r": 3,
"exp": "Alain Poher, président du Sénat, a ainsi assuré l'intérim à deux reprises, en 1969 et en 1974. C'est le Conseil constitutionnel qui constate l'empêchement ou la vacance.",
"lien": "Le président de la République"
},
{
"theme": "etat",
"niveau": 2,
"q": "Quel Premier ministre détient le record d'utilisation de l'article 49.3, avec 28 recours ?",
"choix": [
"Michel Rocard",
"Élisabeth Borne",
"Raymond Barre",
"Édouard Balladur"
],
"r": 0,
"exp": "Michel Rocard l'a utilisé entre 1988 et 1991, sans majorité absolue. Élisabeth Borne y a eu recours 23 fois entre 2022 et 2023. Depuis 2008, il n'est utilisable sans limite que pour les textes budgétaires.",
"lien": "Le 49.3 et les outils du Gouvernement face au Parlement"
},
{
"theme": "etat",
"niveau": 2,
"q": "Combien de parrainages d'élus faut-il au minimum pour être candidat à l'élection présidentielle ?",
"choix": [
"1 000",
"500",
"250",
"300"
],
"r": 1,
"exp": "Ils doivent provenir d'au moins 30 départements ou collectivités d'outre-mer, sans que plus d'un dixième viennent du même territoire. Les noms des parrains sont publiés.",
"lien": "Le président de la République"
},
{
"theme": "etat",
"niveau": 2,
"q": "Combien de cohabitations la Ve République a-t-elle connues ?",
"choix": [
"Deux",
"Quatre",
"Trois",
"Cinq"
],
"r": 2,
"exp": "Mitterrand-Chirac (1986-1988), Mitterrand-Balladur (1993-1995) et Chirac-Jospin (1997-2002), soit environ neuf années au total. La troisième est née d'une dissolution décidée par le président lui-même.",
"lien": "La cohabitation"
},
{
"theme": "etat",
"niveau": 2,
"q": "Quel âge minimum faut-il avoir pour être candidat aux élections sénatoriales ?",
"choix": [
"18 ans",
"23 ans",
"30 ans",
"24 ans"
],
"r": 3,
"exp": "Les sénateurs sont élus pour six ans et le Sénat est renouvelé par moitié tous les trois ans, en septembre. Pour la présidentielle comme pour les législatives, l'âge minimal est de 18 ans.",
"lien": "Le Sénat"
},
{
"theme": "etat",
"niveau": 2,
"q": "En quelle année la loi Defferre a-t-elle lancé la décentralisation ?",
"choix": [
"1982",
"1958",
"1969",
"2003"
],
"r": 0,
"exp": "La loi du 2 mars 1982 a remplacé la tutelle du préfet par un contrôle de légalité a posteriori. La révision de 2003 a ensuite inscrit dans la Constitution que l'organisation de la République est décentralisée.",
"lien": "La décentralisation"
},
{
"theme": "etat",
"niveau": 2,
"q": "En quelle année l'institution préfectorale a-t-elle été créée ?",
"choix": [
"1789",
"1800",
"1815",
"1871"
],
"r": 1,
"exp": "Elle est née de la loi du 28 pluviôse an VIII (17 février 1800), sous le Consulat. De 1982 à 1988, les préfets se sont officiellement appelés « commissaires de la République ».",
"lien": "Le préfet et l'État dans les territoires"
},
{
"theme": "etat",
"niveau": 2,
"q": "Quel établissement a succédé en 2022 à l'ENA (École nationale d'administration) ?",
"choix": [
"L'École de guerre",
"L'IEP (Institut d'études politiques) de Paris",
"L'INSP (Institut national du service public)",
"L'ENM (École nationale de la magistrature)"
],
"r": 2,
"exp": "L'ENA avait été créée par l'ordonnance du 9 octobre 1945, à l'initiative du général de Gaulle et de Michel Debré. Elle a formé quatre présidents de la République.",
"lien": "Les grands corps et la formation des hauts fonctionnaires"
},
{
"theme": "etat",
"niveau": 2,
"q": "En quelle année a été créée la CNIL (Commission nationale de l'informatique et des libertés) ?",
"choix": [
"1958",
"1995",
"2011",
"1978"
],
"r": 3,
"exp": "La loi « Informatique et libertés » de 1978 est la première à employer l'expression « autorité administrative indépendante ». Seule la loi peut créer une telle autorité.",
"lien": "Les autorités administratives indépendantes"
},
{
"theme": "etat",
"niveau": 2,
"q": "En quelle année Mayotte est-elle devenue un département ?",
"choix": [
"2011",
"1946",
"1976",
"2003"
],
"r": 0,
"exp": "Ce changement de statut a suivi une consultation organisée en 2009. Mayotte est l'un des cinq DROM (départements et régions d'outre-mer), avec la Guadeloupe, la Martinique, la Guyane et La Réunion.",
"lien": "L'outre-mer"
},
{
"theme": "etat",
"niveau": 2,
"q": "Quels sont les trois versants de la fonction publique ?",
"choix": [
"État, militaire et judiciaire",
"État, territoriale et hospitalière",
"Nationale, régionale et communale",
"Civile, militaire et hospitalière"
],
"r": 1,
"exp": "Le recrutement par concours découle de l'article 6 de la Déclaration de 1789, selon lequel tous les citoyens sont également admissibles aux emplois publics. Les règles figurent depuis 2022 dans le Code général de la fonction publique.",
"lien": "La fonction publique"
},
{
"theme": "etat",
"niveau": 2,
"q": "Quelle part des parlementaires faut-il pour lancer un référendum d'initiative partagée ?",
"choix": [
"Un dixième",
"La moitié",
"Un cinquième",
"Un tiers"
],
"r": 2,
"exp": "Ces 185 parlementaires doivent ensuite être soutenus par un dixième des électeurs inscrits, soit environ 4,9 millions de signatures. Cette procédure existe depuis la révision de 2008.",
"lien": "Le référendum"
},
{
"theme": "etat",
"niveau": 2,
"q": "Quelle est la durée maximale d'une commission d'enquête parlementaire ?",
"choix": [
"Trois mois",
"Un an",
"Deux ans",
"Six mois"
],
"r": 3,
"exp": "Prévues par l'article 51-2 de la Constitution, ces commissions peuvent convoquer toute personne, et le faux témoignage y est puni pénalement. Elles ne peuvent pas enquêter sur des faits faisant l'objet de poursuites judiciaires en cours.",
"lien": "Le contrôle du Gouvernement par le Parlement"
},
{
"theme": "etat",
"niveau": 3,
"q": "Sur quoi portait le référendum d'avril 1969, rejeté par les électeurs ?",
"choix": [
"La création des régions et la réforme du Sénat",
"L'élection du président au suffrage universel direct",
"L'élargissement des Communautés européennes",
"L'autodétermination de l'Algérie"
],
"r": 0,
"exp": "Le « non » l'emporta avec 52,41 % des suffrages exprimés, et le général de Gaulle quitta le pouvoir. C'est le seul échec d'un référendum sous sa présidence.",
"lien": "Le référendum"
},
{
"theme": "etat",
"niveau": 3,
"q": "Quel article de la Constitution énumère les matières qui relèvent du domaine de la loi ?",
"choix": [
"L'article 37",
"L'article 34",
"L'article 49",
"L'article 16"
],
"r": 1,
"exp": "Droits civiques, nationalité, droit pénal ou impôts relèvent de la loi. Tout le reste relève du pouvoir réglementaire du Gouvernement, selon l'article 37.",
"lien": "Comment une loi est votée"
},
{
"theme": "etat",
"niveau": 3,
"q": "De quand date la règle du « double droit du sol », qui rend Français l'enfant né en France d'un parent lui-même né en France ?",
"choix": [
"1804",
"1889",
"1851",
"1945"
],
"r": 2,
"exp": "Elle figure aujourd'hui à l'article 19-3 du Code civil et concerne par exemple les petits-enfants d'immigrés. Le droit français combine droit du sang et droit du sol.",
"lien": "La nationalité française"
},
{
"theme": "etat",
"niveau": 3,
"q": "En quelle année le drapeau tricolore est-il devenu pavillon national ?",
"choix": [
"1789",
"1830",
"1880",
"1794"
],
"r": 3,
"exp": "Un décret du 15 février 1794 en fait le pavillon national. Le bleu et le rouge sont les couleurs de Paris, le blanc celle de la monarchie ; 1880 est l'année où le 14 juillet devient fête nationale.",
"lien": "Les symboles de la République"
},
{
"theme": "etat",
"niveau": 3,
"q": "De la fusion de quelles autorités est née l'Arcom (Autorité de régulation de la communication audiovisuelle et numérique) en 2022 ?",
"choix": [
"Le CSA et la Hadopi",
"La CNIL et le CSA",
"L'Arcep et la Hadopi",
"Le CSA et l'Arcep"
],
"r": 0,
"exp": "Le CSA (Conseil supérieur de l'audiovisuel) et la Hadopi (Haute Autorité pour la diffusion des œuvres et la protection des droits sur internet) ont fusionné. La CNIL (Commission nationale de l'informatique et des libertés) et l'Arcep (Autorité de régulation des communications électroniques, des postes et de la distribution de la presse) existent toujours.",
"lien": "Les autorités administratives indépendantes"
},
{
"theme": "etat",
"niveau": 3,
"q": "Depuis quelle année l'hôtel de Matignon est-il la résidence du chef du Gouvernement ?",
"choix": [
"1958",
"1935",
"1873",
"1946"
],
"r": 1,
"exp": "L'Élysée, lui, est la résidence du président de la République depuis 1848, puis de façon continue depuis 1873. Matignon abrite aussi les services du Premier ministre, comme le SGG (Secrétariat général du Gouvernement).",
"lien": "L'Élysée, Matignon et les ministères"
},
{
"theme": "armee",
"niveau": 1,
"q": "Selon l'article 15 de la Constitution, qui est le chef des armées ?",
"choix": [
"Le président de la République",
"Le Premier ministre",
"Le ministre des Armées",
"Le chef d'état-major des armées"
],
"r": 0,
"exp": "Le président préside les conseils de défense et décide de l'engagement des forces. Le Premier ministre, lui, est « responsable de la défense nationale » selon l'article 21.",
"lien": "Qui commande les armées ?"
},
{
"theme": "armee",
"niveau": 1,
"q": "Quelle est la devise de la Légion étrangère ?",
"choix": [
"Honneur et Patrie",
"Legio Patria Nostra",
"Qui ose gagne",
"Ne pas subir"
],
"r": 1,
"exp": "Elle signifie « la Légion est notre patrie ». « Honneur et Patrie » est la devise de la Légion d'honneur, et « Qui ose gagne » celle des parachutistes du 1er RPIMa (régiment de parachutistes d'infanterie de marine).",
"lien": "La Légion étrangère"
},
{
"theme": "armee",
"niveau": 1,
"q": "Comment s'appelle le porte-avions à propulsion nucléaire de la Marine nationale ?",
"choix": [
"Clemenceau",
"Foch",
"Charles-de-Gaulle",
"Richelieu"
],
"r": 2,
"exp": "Il est au cœur du groupe aéronaval et a pour port d'attache Toulon, premier port militaire français. Le Clemenceau et le Foch étaient ses prédécesseurs à propulsion classique.",
"lien": "La Marine nationale"
},
{
"theme": "armee",
"niveau": 1,
"q": "Depuis 2009, sous l'autorité de quel ministre la Gendarmerie nationale est-elle placée pour ses missions et son budget ?",
"choix": [
"Le ministre des Armées",
"Le ministre de la Justice",
"Le Premier ministre",
"Le ministre de l'Intérieur"
],
"r": 3,
"exp": "La loi du 3 août 2009 l'a rapprochée de la police nationale, mais les gendarmes restent des militaires : pas de droit de grève, disponibilité permanente, logement en caserne.",
"lien": "La Gendarmerie nationale"
},
{
"theme": "armee",
"niveau": 1,
"q": "Quelle grande école forme les officiers de l'armée de Terre recrutés sur concours après classes préparatoires ?",
"choix": [
"L'École spéciale militaire de Saint-Cyr",
"L'École navale",
"L'École polytechnique",
"L'École de l'air et de l'espace"
],
"r": 0,
"exp": "Fondée par Bonaparte en 1802, elle fait partie de l'Académie militaire de Saint-Cyr Coëtquidan, à Guer (Morbihan). La scolarité dure trois ans.",
"lien": "Devenir militaire : recrutement et grandes écoles"
},
{
"theme": "armee",
"niveau": 1,
"q": "En quelle année l'armée de l'Air est-elle devenue l'armée de l'Air et de l'Espace ?",
"choix": [
"2010",
"2020",
"2017",
"1934"
],
"r": 1,
"exp": "Le changement de nom date du 11 septembre 2020. L'armée de l'Air était devenue une armée autonome en 1934 ; le Commandement de l'espace a été créé en 2019 à Toulouse.",
"lien": "L'armée de l'Air et de l'Espace"
},
{
"theme": "armee",
"niveau": 1,
"q": "Dans la Marine nationale, quel grade correspond à celui de soldat de 2e classe ?",
"choix": [
"Mousse",
"Quartier-maître",
"Matelot",
"Second maître"
],
"r": 2,
"exp": "Le matelot ne porte aucun insigne. Les marins se répartissent en équipage (militaires du rang), officiers mariniers (sous-officiers) et officiers de marine.",
"lien": "Les grades de la Marine nationale"
},
{
"theme": "armee",
"niveau": 1,
"q": "Combien de SNLE (sous-marins nucléaires lanceurs d'engins) la France possède-t-elle ?",
"choix": [
"2",
"6",
"10",
"4"
],
"r": 3,
"exp": "De la classe Le Triomphant, ils sont armés du missile M51 et basés à l'Île Longue (Finistère). Au moins l'un d'eux est en patrouille en permanence depuis 1972.",
"lien": "La dissuasion nucléaire"
},
{
"theme": "armee",
"niveau": 1,
"q": "Depuis quelle année la France possède-t-elle l'arme nucléaire ?",
"choix": [
"1960",
"1945",
"1968",
"1974"
],
"r": 0,
"exp": "Le premier essai a eu lieu à Reggane, au Sahara, en 1960. La dissuasion est devenue opérationnelle en 1964 avec les bombardiers Mirage IV.",
"lien": "La dissuasion nucléaire"
},
{
"theme": "armee",
"niveau": 1,
"q": "En quelle année une loi a-t-elle suspendu le service militaire obligatoire ?",
"choix": [
"1989",
"1997",
"2001",
"1962"
],
"r": 1,
"exp": "La loi du 28 octobre 1997, décidée par Jacques Chirac, a suspendu et non supprimé le service : il pourrait être rétabli par la loi. Les derniers appelés ont quitté les armées en 2001.",
"lien": "Journée de mobilisation, SNU et nouveau service national"
},
{
"theme": "armee",
"niveau": 1,
"q": "Quelle est la plus haute distinction française ?",
"choix": [
"L'ordre national du Mérite",
"La médaille militaire",
"La Légion d'honneur",
"L'ordre de la Libération"
],
"r": 2,
"exp": "Créée par Bonaparte le 19 mai 1802, elle récompense des mérites civils comme militaires. Le président de la République en est le grand maître.",
"lien": "Maréchal de France, dignités et décorations"
},
{
"theme": "armee",
"niveau": 1,
"q": "Quelle sainte est la patronne des artilleurs ?",
"choix": [
"Sainte Geneviève",
"Sainte Jeanne d'Arc",
"Sainte Odile",
"Sainte Barbe"
],
"r": 3,
"exp": "Elle est fêtée le 4 décembre et c'est aussi la patronne du génie. L'École d'artillerie est installée à Draguignan (Var).",
"lien": "L'artillerie"
},
{
"theme": "armee",
"niveau": 2,
"q": "Quel souverain a créé la Légion étrangère, en 1831 ?",
"choix": [
"Louis-Philippe",
"Napoléon Ier",
"Charles X",
"Napoléon III"
],
"r": 0,
"exp": "L'ordonnance du 10 mars 1831 visait à accueillir des volontaires étrangers au service de la France. La Légion célèbre chaque année le combat de Camerone (Mexique, 30 avril 1863).",
"lien": "La Légion étrangère"
},
{
"theme": "armee",
"niveau": 2,
"q": "De quelle institution de l'Ancien Régime la Gendarmerie nationale est-elle l'héritière ?",
"choix": [
"Le guet royal",
"La Maréchaussée",
"Les mousquetaires du roi",
"La garde suisse"
],
"r": 1,
"exp": "Elle a pris le nom de Gendarmerie nationale en 1791. Le modèle de force de police à statut militaire existe aussi en Italie (Carabinieri) et en Espagne (Guardia Civil).",
"lien": "La Gendarmerie nationale"
},
{
"theme": "armee",
"niveau": 2,
"q": "Dans la Marine nationale, quel grade équivaut à celui de colonel ?",
"choix": [
"Capitaine de frégate",
"Capitaine de corvette",
"Capitaine de vaisseau",
"Contre-amiral"
],
"r": 2,
"exp": "Le capitaine de vaisseau porte cinq galons or. Le capitaine de frégate équivaut à lieutenant-colonel, le capitaine de corvette à commandant, et le contre-amiral à général de brigade.",
"lien": "Les grades de la Marine nationale"
},
{
"theme": "armee",
"niveau": 2,
"q": "Quelle unité est en général commandée par un capitaine ?",
"choix": [
"La section",
"Le régiment",
"La brigade",
"La compagnie"
],
"r": 3,
"exp": "Une compagnie regroupe de 100 à 200 militaires. Dans la cavalerie, on parle d'escadron, et dans l'artillerie de batterie.",
"lien": "De l'équipe à l'armée : les échelons et leurs effectifs"
},
{
"theme": "armee",
"niveau": 2,
"q": "Quelle unité militaire, créée par Napoléon Ier en 1811, protège Paris et la petite couronne contre les incendies ?",
"choix": [
"La Brigade de sapeurs-pompiers de Paris",
"La Garde républicaine",
"Le Bataillon de marins-pompiers de Marseille",
"Le Régiment de sécurité civile"
],
"r": 0,
"exp": "La BSPP (Brigade de sapeurs-pompiers de Paris) a été créée après l'incendie de l'ambassade d'Autriche. Unité de l'armée de Terre relevant du génie, elle est placée pour emploi sous l'autorité du préfet de police.",
"lien": "Le génie et les militaires du secours"
},
{
"theme": "armee",
"niveau": 2,
"q": "Où est installé le Commandement de la Légion étrangère ?",
"choix": [
"Castelnaudary",
"Aubagne",
"Calvi",
"Nîmes"
],
"r": 1,
"exp": "Le 1er régiment étranger y est aussi stationné. Castelnaudary accueille la formation des engagés (4e régiment étranger) et Calvi le 2e régiment étranger de parachutistes.",
"lien": "La Légion étrangère"
},
{
"theme": "armee",
"niveau": 2,
"q": "Quel état-major interarmes, créé en 1992, planifie et conduit les opérations des forces spéciales ?",
"choix": [
"La Direction du renseignement militaire",
"Le service Action de la DGSE",
"Le Commandement des opérations spéciales",
"Le Commandement de la cyberdéfense"
],
"r": 2,
"exp": "Le COS (Commandement des opérations spéciales) est placé sous l'autorité du chef d'état-major des armées. Il ne doit pas être confondu avec le service Action de la DGSE (Direction générale de la sécurité extérieure), qui mène des opérations clandestines.",
"lien": "Les forces spéciales"
},
{
"theme": "armee",
"niveau": 2,
"q": "À quel ministre la DGSE (Direction générale de la sécurité extérieure) est-elle rattachée ?",
"choix": [
"Le ministre de l'Intérieur",
"Le ministre des Affaires étrangères",
"Le Premier ministre",
"Le ministre des Armées"
],
"r": 3,
"exp": "Créée en 1982 pour succéder au SDECE (Service de documentation extérieure et de contre-espionnage), elle a son siège boulevard Mortier, à Paris. Le renseignement intérieur relève de la DGSI (Direction générale de la sécurité intérieure).",
"lien": "Le renseignement militaire et extérieur"
},
{
"theme": "armee",
"niveau": 2,
"q": "Quel est le calibre du canon automoteur CAESAR (camion équipé d'un système d'artillerie) ?",
"choix": [
"155 mm",
"105 mm",
"120 mm",
"75 mm"
],
"r": 0,
"exp": "Monté sur camion, il porte à environ 40 km et est devenu célèbre par sa livraison à l'Ukraine. Une version Mk II est en commande.",
"lien": "L'artillerie"
},
{
"theme": "armee",
"niveau": 2,
"q": "En quelle année la Garde nationale a-t-elle été créée, après les attentats de 2015 et 2016 ?",
"choix": [
"2001",
"2016",
"2008",
"2020"
],
"r": 1,
"exp": "Créée par un décret du 13 octobre 2016, elle n'est pas une force nouvelle mais la bannière commune des réservistes opérationnels des ministères des Armées et de l'Intérieur.",
"lien": "La réserve opérationnelle et la Garde nationale"
},
{
"theme": "armee",
"niveau": 2,
"q": "Selon l'article 35 de la Constitution, qui autorise la déclaration de guerre ?",
"choix": [
"Le président de la République seul",
"Le Conseil de défense et de sécurité nationale",
"Le Parlement",
"Le Conseil constitutionnel"
],
"r": 2,
"exp": "Depuis la révision de 2008, le Gouvernement doit aussi informer le Parlement de toute intervention des forces armées à l'étranger. Le Parlement vote le budget et les lois de programmation militaire.",
"lien": "Qui commande les armées ?"
},
{
"theme": "armee",
"niveau": 2,
"q": "Sous quel nom la journée défense et citoyenneté a-t-elle été créée en 1998 ?",
"choix": [
"Service national universel",
"Journée nationale du réserviste",
"Préparation militaire supérieure",
"Journée d'appel de préparation à la défense"
],
"r": 3,
"exp": "La JAPD (journée d'appel de préparation à la défense) est devenue la JDC (journée défense et citoyenneté). Elle concerne environ 800 000 jeunes par an, et son certificat est exigé jusqu'à 25 ans pour le baccalauréat ou le permis de conduire.",
"lien": "Journée de mobilisation, SNU et nouveau service national"
},
{
"theme": "armee",
"niveau": 3,
"q": "Quel général a été élevé, à titre posthume, à la dignité de maréchal de France en 1984 ?",
"choix": [
"Pierre Koenig",
"Alphonse Juin",
"Jean de Lattre de Tassigny",
"Philippe Leclerc de Hauteclocque"
],
"r": 0,
"exp": "Vainqueur de Bir Hakeim, il est le dernier à avoir reçu cette dignité. Alphonse Juin fut le dernier maréchal vivant (élevé en 1952) ; de Lattre et Leclerc ont été faits maréchaux à titre posthume en 1952.",
"lien": "Maréchal de France, dignités et décorations"
},
{
"theme": "armee",
"niveau": 3,
"q": "Quelle composante de la dissuasion nucléaire française a été démantelée en 1996 ?",
"choix": [
"La Force océanique stratégique",
"Les missiles sol-sol du plateau d'Albion",
"La Force aéronavale nucléaire",
"Les Forces aériennes stratégiques"
],
"r": 1,
"exp": "Depuis, la dissuasion repose sur deux composantes : océanique (sous-marins) et aéroportée (Rafale armés du missile ASMPA-R (air-sol moyenne portée amélioré rénové)). Seul le président peut ordonner l'emploi de l'arme nucléaire.",
"lien": "La dissuasion nucléaire"
},
{
"theme": "armee",
"niveau": 3,
"q": "Comment surnomme-t-on les soldats de l'arme du train ?",
"choix": [
"Les biffins",
"Les sapeurs",
"Les tringlots",
"Les bigors"
],
"r": 2,
"exp": "Le train, arme de la logistique et des mouvements, a été créé par Napoléon en 1807 sous le nom de « train des équipages ». Les écoles du train et du matériel sont regroupées à Bourges.",
"lien": "La logistique et les services de soutien"
},
{
"theme": "armee",
"niveau": 3,
"q": "Dans quelle ville se trouve l'École des transmissions ?",
"choix": [
"Draguignan",
"Angers",
"Bourges",
"Cesson-Sévigné"
],
"r": 3,
"exp": "Située près de Rennes, elle forme aussi aux métiers du cyber. L'arme des transmissions a été créée en 1942 comme arme distincte du génie, dont l'école est à Angers.",
"lien": "Les transmissions et la cyberdéfense"
},
{
"theme": "armee",
"niveau": 3,
"q": "Dans la Marine nationale, quel grade équivaut à celui de sergent ?",
"choix": [
"Second maître",
"Quartier-maître de 1re classe",
"Maître",
"Premier maître"
],
"r": 0,
"exp": "Le second maître est le premier grade des officiers mariniers. Le maître équivaut à sergent-chef, le premier maître à adjudant et le quartier-maître de 1re classe à caporal-chef.",
"lien": "Les grades de la Marine nationale"
},
{
"theme": "armee",
"niveau": 3,
"q": "Combien de villes ont été faites Compagnons de la Libération ?",
"choix": [
"1",
"5",
"10",
"18"
],
"r": 1,
"exp": "Créé par le général de Gaulle le 16 novembre 1940 et clos en 1946, l'ordre de la Libération compte 1 038 compagnons, 5 villes et 18 unités combattantes.",
"lien": "Maréchal de France, dignités et décorations"
},
{
"theme": "justice",
"niveau": 1,
"q": "Quel garde des Sceaux a défendu l'abolition de la peine de mort en 1981 ?",
"choix": [
"Robert Badinter",
"Simone Veil",
"Élisabeth Guigou",
"Alain Peyrefitte"
],
"r": 0,
"exp": "La loi du 9 octobre 1981 a aboli la peine de mort ; cette interdiction a été inscrite dans la Constitution en 2007 (article 66-1).",
"lien": "Le Code pénal"
},
{
"theme": "justice",
"niveau": 1,
"q": "Combien de membres nommés compte le Conseil constitutionnel ?",
"choix": [
"12",
"9",
"7",
"15"
],
"r": 1,
"exp": "Ils sont nommés pour neuf ans non renouvelables : trois par le président de la République, trois par le président de l'Assemblée nationale et trois par le président du Sénat. Le Conseil est renouvelé par tiers tous les trois ans.",
"lien": "Le Conseil constitutionnel et la QPC"
},
{
"theme": "justice",
"niveau": 1,
"q": "Quelle juridiction juge les crimes les plus graves, comme le meurtre, avec la participation de jurés ?",
"choix": [
"Le tribunal correctionnel",
"Le tribunal de police",
"La cour d'assises",
"Le conseil de prud'hommes"
],
"r": 2,
"exp": "En première instance, elle réunit trois magistrats professionnels et six jurés ; en appel, trois magistrats et neuf jurés. Les crimes punis de 15 ou 20 ans relèvent désormais de la cour criminelle départementale.",
"lien": "Les juridictions pénales"
},
{
"theme": "justice",
"niveau": 1,
"q": "Quelle juridiction tranche les litiges entre un salarié et son employeur nés d'un contrat de travail ?",
"choix": [
"Le tribunal de commerce",
"Le tribunal administratif",
"Le tribunal de police",
"Le conseil de prud'hommes"
],
"r": 3,
"exp": "Le premier conseil de prud'hommes a été créé à Lyon en 1806. Il est paritaire : la moitié des conseillers représentent les salariés, l'autre moitié les employeurs.",
"lien": "Le conseil de prud'hommes"
},
{
"theme": "justice",
"niveau": 1,
"q": "En quelle année le Code civil a-t-il été promulgué ?",
"choix": [
"1804",
"1789",
"1810",
"1958"
],
"r": 0,
"exp": "Voulu par Napoléon Bonaparte, il a été rédigé par Portalis, Tronchet, Bigot de Préameneu et Maleville. L'année 1810 est celle du premier Code pénal.",
"lien": "Le Code civil"
},
{
"theme": "justice",
"niveau": 1,
"q": "Comment le droit pénal classe-t-il les infractions selon leur gravité croissante ?",
"choix": [
"Fautes, délits, crimes",
"Contraventions, délits, crimes",
"Délits, contraventions, crimes",
"Contraventions, crimes, délits"
],
"r": 1,
"exp": "Cette classification, posée par l'article 111-1 du Code pénal, détermine la juridiction compétente : tribunal de police, tribunal correctionnel, puis cour criminelle départementale ou cour d'assises.",
"lien": "Les juridictions pénales"
},
{
"theme": "justice",
"niveau": 1,
"q": "Dans quelle ville siège la CEDH (Cour européenne des droits de l'homme) ?",
"choix": [
"Luxembourg",
"La Haye",
"Strasbourg",
"Bruxelles"
],
"r": 2,
"exp": "Elle relève du Conseil de l'Europe (46 États) et non de l'Union européenne, dont la Cour de justice siège à Luxembourg. On peut la saisir après avoir épuisé les recours nationaux, dans un délai de 4 mois.",
"lien": "Les juridictions européennes et internationales"
},
{
"theme": "justice",
"niveau": 1,
"q": "Quelle est la plus haute juridiction de l'ordre administratif ?",
"choix": [
"La Cour de cassation",
"Le Conseil constitutionnel",
"La Cour des comptes",
"Le Conseil d'État"
],
"r": 3,
"exp": "La Cour de cassation est au sommet de l'ordre judiciaire. Cette dualité remonte à la loi des 16 et 24 août 1790, qui interdit aux juges judiciaires de juger l'administration.",
"lien": "Les deux ordres de juridiction"
},
{
"theme": "justice",
"niveau": 1,
"q": "Quel principe veut qu'une personne poursuivie soit considérée comme non coupable tant que sa culpabilité n'a pas été établie ?",
"choix": [
"La présomption d'innocence",
"Le principe du contradictoire",
"L'autorité de la chose jugée",
"L'opportunité des poursuites"
],
"r": 0,
"exp": "Elle figure à l'article 9 de la Déclaration de 1789. C'est à l'accusation de prouver la culpabilité, et le doute profite à l'accusé.",
"lien": "Les grands principes de la justice"
},
{
"theme": "justice",
"niveau": 1,
"q": "Quel juge du tribunal judiciaire est compétent pour le divorce et la résidence des enfants ?",
"choix": [
"Le juge des enfants",
"Le juge aux affaires familiales",
"Le juge de l'application des peines",
"Le juge d'instruction"
],
"r": 1,
"exp": "Le JAF (juge aux affaires familiales) fixe aussi les pensions alimentaires et peut délivrer des ordonnances de protection aux victimes de violences conjugales.",
"lien": "Le tribunal judiciaire et les tribunaux de proximité"
},
{
"theme": "justice",
"niveau": 1,
"q": "Quelle est la durée initiale d'une garde à vue de droit commun ?",
"choix": [
"48 heures",
"12 heures",
"24 heures",
"72 heures"
],
"r": 2,
"exp": "Elle peut être renouvelée une fois sur autorisation du procureur, et aller jusqu'à 96 heures en criminalité organisée. Le gardé à vue a notamment le droit d'être assisté d'un avocat et de garder le silence.",
"lien": "Le procès pénal pas à pas"
},
{
"theme": "justice",
"niveau": 1,
"q": "Comment surnomme-t-on les magistrats du parquet, qui se lèvent à l'audience pour requérir ?",
"choix": [
"La magistrature assise",
"Les juges du fond",
"Les juges consulaires",
"La magistrature debout"
],
"r": 3,
"exp": "Les juges, qui restent assis, forment le « siège ». Le corps est unique : un magistrat peut passer du siège au parquet au cours de sa carrière.",
"lien": "Les magistrats"
},
{
"theme": "justice",
"niveau": 2,
"q": "Quel est le rôle de la Cour de cassation ?",
"choix": [
"Vérifier la bonne application du droit, sans rejuger les faits",
"Rejuger entièrement l'affaire en troisième degré",
"Juger les litiges avec l'administration",
"Contrôler la conformité des lois à la Constitution avant leur promulgation"
],
"r": 0,
"exp": "Si elle constate une erreur de droit, elle casse la décision et renvoie l'affaire devant une autre juridiction. Créée en 1790 sous le nom de Tribunal de cassation, elle siège sur l'île de la Cité.",
"lien": "La Cour de cassation"
},
{
"theme": "justice",
"niveau": 2,
"q": "Depuis quelle date un justiciable peut-il poser une QPC (question prioritaire de constitutionnalité) ?",
"choix": [
"Le 23 juillet 2008",
"Le 1er mars 2010",
"Le 16 juillet 1971",
"Le 4 octobre 1958"
],
"r": 1,
"exp": "Introduite par la révision du 23 juillet 2008, la QPC est filtrée par le Conseil d'État ou la Cour de cassation. Une disposition jugée contraire à la Constitution est abrogée.",
"lien": "Le Conseil constitutionnel et la QPC"
},
{
"theme": "justice",
"niveau": 2,
"q": "Combien la France compte-t-elle de cours d'appel ?",
"choix": [
"42",
"9",
"36",
"101"
],
"r": 2,
"exp": "Trente d'entre elles sont en métropole ; leur ressort couvre en général deux à quatre départements. 42 est le nombre de tribunaux administratifs, 9 celui des cours administratives d'appel.",
"lien": "La cour d'appel"
},
{
"theme": "justice",
"niveau": 2,
"q": "Le tribunal judiciaire, créé le 1er janvier 2020, est issu de la fusion de quelles juridictions ?",
"choix": [
"Les tribunaux de commerce et les conseils de prud'hommes",
"Les tribunaux correctionnels et les tribunaux de police",
"Les tribunaux administratifs et les cours d'appel",
"Les tribunaux de grande instance et les tribunaux d'instance"
],
"r": 3,
"exp": "On compte 164 tribunaux judiciaires, en général un ou deux par département. Ils abritent de nombreux juges spécialisés et les formations pénales de première instance.",
"lien": "Le tribunal judiciaire et les tribunaux de proximité"
},
{
"theme": "justice",
"niveau": 2,
"q": "Qui sont les juges du tribunal de commerce ?",
"choix": [
"Des juges consulaires élus et bénévoles, issus du monde de l'entreprise",
"Des magistrats professionnels issus de l'École nationale de la magistrature",
"Des jurés tirés au sort sur les listes électorales",
"Des avocats désignés par le bâtonnier"
],
"r": 0,
"exp": "Cette originalité remonte à l'édit de Charles IX de 1563, qui créa à Paris une juridiction consulaire de marchands. En appel, l'affaire est jugée par des magistrats professionnels.",
"lien": "Le tribunal de commerce et les tribunaux des activités économiques"
},
{
"theme": "justice",
"niveau": 2,
"q": "Qui la CJR (Cour de justice de la République) juge-t-elle ?",
"choix": [
"Le président de la République",
"Les membres du Gouvernement, pour les actes commis dans l'exercice de leurs fonctions",
"Les parlementaires",
"Les magistrats"
],
"r": 1,
"exp": "Créée en 1993 après l'affaire du sang contaminé, elle compte 15 juges : 6 députés, 6 sénateurs et 3 magistrats de la Cour de cassation. Le président de la République, lui, ne peut être que destitué, par le Parlement constitué en Haute Cour.",
"lien": "La Cour de justice de la République et la Haute Cour"
},
{
"theme": "justice",
"niveau": 2,
"q": "En quelle année la Cour des comptes a-t-elle été créée ?",
"choix": [
"1799",
"1958",
"1807",
"1790"
],
"r": 2,
"exp": "Créée par Napoléon Ier, elle siège rue Cambon, à Paris. Ses membres sont des magistrats inamovibles, et elle certifie chaque année les comptes de l'État.",
"lien": "La Cour des comptes et les chambres régionales des comptes"
},
{
"theme": "justice",
"niveau": 2,
"q": "Selon le Code de la justice pénale des mineurs, en dessous de quel âge un mineur est-il présumé ne pas avoir de discernement ?",
"choix": [
"10 ans",
"16 ans",
"15 ans",
"13 ans"
],
"r": 3,
"exp": "Ce code, entré en vigueur le 30 septembre 2021, a remplacé l'ordonnance du 2 février 1945. Il s'agit d'une présomption simple, qui peut être renversée.",
"lien": "Le juge des enfants et le tribunal pour enfants"
},
{
"theme": "justice",
"niveau": 2,
"q": "Quel est en principe le délai pour former un recours pour excès de pouvoir contre une décision administrative ?",
"choix": [
"2 mois",
"1 mois",
"6 mois",
"1 an"
],
"r": 0,
"exp": "Ce recours vise à faire annuler une décision illégale, et l'avocat n'y est pas obligatoire. En cas d'urgence, le référé-liberté permet d'obtenir une décision en 48 heures.",
"lien": "Les recours contre l'administration"
},
{
"theme": "justice",
"niveau": 2,
"q": "Quel juriste a théorisé la hiérarchie des normes, souvent représentée sous forme de pyramide ?",
"choix": [
"Montesquieu",
"Hans Kelsen",
"Jean-Étienne-Marie Portalis",
"Carl Schmitt"
],
"r": 1,
"exp": "Selon ce juriste autrichien du XXe siècle, une norme inférieure doit respecter toutes celles qui lui sont supérieures. En France, la Constitution et le bloc de constitutionnalité sont au sommet.",
"lien": "La hiérarchie des normes"
},
{
"theme": "justice",
"niveau": 2,
"q": "Quel est le délai pour faire appel d'un jugement du tribunal correctionnel ?",
"choix": [
"1 mois",
"2 mois",
"10 jours",
"5 jours"
],
"r": 2,
"exp": "Le délai court à compter du prononcé ou de la signification. En matière civile, le délai d'appel d'un jugement au fond est d'un mois.",
"lien": "La cour d'appel"
},
{
"theme": "justice",
"niveau": 2,
"q": "Quand le Code pénal actuel est-il entré en vigueur ?",
"choix": [
"Le 1er janvier 1811",
"Le 9 octobre 1981",
"Le 1er janvier 1959",
"Le 1er mars 1994"
],
"r": 3,
"exp": "Il a remplacé le Code pénal de 1810. Il place symboliquement les atteintes aux personnes avant les atteintes aux biens et introduit la responsabilité pénale des personnes morales.",
"lien": "Le Code pénal"
},
{
"theme": "justice",
"niveau": 3,
"q": "Quel article du Code civil pose aujourd'hui le principe de la responsabilité pour faute, ancien article 1382 ?",
"choix": [
"L'article 1240",
"L'article 1103",
"L'article 544",
"L'article 9"
],
"r": 0,
"exp": "La réforme du droit des contrats de 2016 a renuméroté ces articles. L'article 544 définit le droit de propriété, l'article 9 protège la vie privée et l'article 1103 la force obligatoire des contrats.",
"lien": "Le Code civil"
},
{
"theme": "justice",
"niveau": 3,
"q": "En quelle année le Tribunal des conflits a-t-il été créé ?",
"choix": [
"1790",
"1848",
"1804",
"1958"
],
"r": 1,
"exp": "Rétabli en 1872, il tranche les questions de compétence entre l'ordre judiciaire et l'ordre administratif. Il est composé à parité de membres du Conseil d'État et de la Cour de cassation.",
"lien": "Les deux ordres de juridiction"
},
{
"theme": "justice",
"niveau": 3,
"q": "Par quel arrêt de 1975 la Cour de cassation a-t-elle accepté d'écarter une loi contraire à un traité ?",
"choix": [
"L'arrêt Nicolo",
"L'arrêt Blanco",
"L'arrêt Jacques Vabre",
"La décision Liberté d'association"
],
"r": 2,
"exp": "Le Conseil d'État a suivi avec l'arrêt Nicolo en 1989. C'est le contrôle de conventionnalité, fondé sur l'article 55 de la Constitution.",
"lien": "La hiérarchie des normes"
},
{
"theme": "justice",
"niveau": 3,
"q": "Dans quelle ville est située l'École nationale des greffes ?",
"choix": [
"Bordeaux",
"Agen",
"Paris",
"Dijon"
],
"r": 3,
"exp": "Le greffier est un fonctionnaire de catégorie B qui assiste le juge, tient le dossier et authentifie les décisions. Sans greffier, une audience ne peut pas se tenir valablement.",
"lien": "Avocats, greffiers, commissaires de justice et autres professions"
},
{
"theme": "justice",
"niveau": 3,
"q": "Quelle juridiction juge en première instance les crimes punis de 15 ou 20 ans de réclusion commis par des majeurs ?",
"choix": [
"La cour criminelle départementale",
"La cour d'assises",
"Le tribunal correctionnel",
"La chambre de l'instruction"
],
"r": 0,
"exp": "Elle juge par exemple le viol ou le vol à main armée. Les crimes punis de 30 ans ou de la perpétuité restent jugés par la cour d'assises, qui connaît aussi de tous les crimes en appel.",
"lien": "Les juridictions pénales"
},
{
"theme": "justice",
"niveau": 3,
"q": "Quelle peut être la durée d'un TIG (travail d'intérêt général) ?",
"choix": [
"De 10 à 100 heures",
"De 20 à 400 heures",
"De 50 à 1 000 heures",
"De 1 à 6 mois à temps plein"
],
"r": 1,
"exp": "Ce travail non rémunéré au profit d'une collectivité ou d'une association exige l'accord du condamné. Depuis la réforme entrée en vigueur en 2020, les peines de prison de moins d'un mois sont interdites.",
"lien": "Les peines et leur exécution"
}
];
