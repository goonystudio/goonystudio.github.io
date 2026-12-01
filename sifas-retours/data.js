// Données du site Sifas retours (visuels, meubles, personnes)
window.P={
 "EW-0918":["Canapé 3 places Everwood","225 x 85 x 75 cm · modulable (base 150 + 75)"],
 "EW-0976":["Canapé 2 places Everwood","150 x 85 x 75 cm"],
 "EW-0950":["Fauteuil Everwood","75 x 85 x 75 cm"],
 "EW-KONIC":["Table basse Konic, plateau céramique Terracotta","80 x 80 cm · H 35 cm"],
 "KONIC-SAND":["Table basse Konic, plateau céramique Sand","80 x 80 cm · H 35 cm · pieds Mat Moka"],
 "KONIC-SYNTEAK":["Table basse Konic, plateau Synteak","Option 1 : 160 x 60 cm · option 2 : 140 x 80 cm · H 30 cm · pieds Mat Blanc"],
 "HIPS27":["Table d'appoint Hips","Ø 45 cm · H 52 cm · Mat Moka"],
 "FISHMAN1":["Lanterne Fishman (petite)","30,5 x 30,5 cm · H 28 cm"],
 "FISHMAN3":["Lanterne Fishman (grande)","H 130 cm"],
 "BC-0766":["Canapé 2 places Siargao bois clair","158 x 72 x 77 cm"],
 "BC-0734":["Fauteuil lounge Siargao bois clair","74 x 68 x 77 cm"],
 "BC-0811":["Table d'appoint en U Siargao bois clair","62 x 40 x 40 cm"],
 "BC-0814":["Table d'appoint en C Siargao bois clair","Petite table d'appoint"],
 "BC-0832":["Table carrée Siargao bois clair","80 x 80 x 75 cm"],
 "BC-0852":["Fauteuil de repas Siargao bois clair","58 x 56 x 86,5 cm"],
 "MK-0730":["Canapé 2 places Siargao Mocka","158 x 72 x 77 cm"],
 "MK-0751":["Fauteuil lounge Siargao Mocka","74 x 68 x 77 cm"],
 "MK-0816":["Table d'appoint en C Siargao Mocka","Petite table d'appoint"],
 "MK-0819":["Table d'appoint en U Siargao Mocka","62 x 40 x 40 cm"],
 "MK-0869-2":["Fauteuil de repas Siargao Mocka","58 x 56 x 86,5 cm"],
 "MK-0894":["Table rectangulaire Siargao Mocka","160 x 92 x 75 cm"]
};
window.COLL={ew:"Everwood",bc:"Siargao bois clair",mk:"Siargao Mocka"};
window.VIBE={provence:"Provence et jardins",piscine:"Bord de piscine",paysage:"Grands paysages",paris:"Paris et toits",eau:"Bord de l'eau"};
window.V=[
 ["ew-mer","ew","piscine","Terrasse face à la mer",["v00f"],["EW-0976","EW-0950","EW-KONIC"],"cat"],
 ["ew-loggia","ew","piscine","Loggia en pierre",["v01f"],["EW-0950","KONIC-SAND"],"cat"],
 ["ew-collines","ew","paysage","Fauteuils face aux collines (de dos)",["v09f"],["EW-0950"],"cat"],
 ["ew-collines-face","ew","paysage","Fauteuils face aux collines (de face)",["v09f2"],["EW-0950","HIPS27"],"cat"],
 ["ew-tomettes","ew","paysage","Terrasse en tomettes au couchant",["v10f"],["EW-0918","EW-0950","KONIC-SAND","HIPS27","FISHMAN1"],"cat"],
 ["ew-montagnes","ew","paysage","Salon face aux montagnes (2 options de table)",["b2v01f1","b2v01f2"],["EW-0976","EW-0950","KONIC-SYNTEAK"],"cat"],
 ["bc-balcon","bc","paris","Balcon parisien",["v15"],["BC-0734","BC-0814"],"cat"],
 ["bc-olivier","bc","provence","Repas sous l'olivier",["v16f"],["BC-0832","BC-0852"],"cat"],
 ["bc-rooftop","bc","paris","Repas sur les toits",["v17f"],["BC-0832","BC-0852"],"cat"],
 ["bc-repas-dessus","bc","provence","Repas vu du dessus",["b2v06f"],["BC-0832","BC-0852"],"cat"],
 ["bc-rooftop-urbain","bc","paris","Rooftop urbain",["b2v08r"],["BC-0766","BC-0814"],"cat"],
 ["bc-cour","bc","paris","Dîner dans la cour",["v26f"],["BC-0832","BC-0852"],"cat"],
 ["bc-lac","bc","eau","Au bord du lac (2 propositions)",["v30f1","v30f2"],["BC-0734","BC-0814"],"cat"],
 ["bc-pergola","bc","provence","Repas sous la pergola",["b2v07f"],["BC-0832","BC-0852"],"cat"],
 ["mk-lac","mk","eau","Au bord du lac",["v20f"],["MK-0751","MK-0816"],"cat"],
 ["mk-mur","mk","provence","Salon contre le mur en pierre",["v21f"],["MK-0730","MK-0751","MK-0819"],"cat"],
 ["mk-toits","mk","paris","Salon sur les toits de Paris",["v27f"],["MK-0730","MK-0751","MK-0819","FISHMAN1","FISHMAN3"],"cat"],
 ["ew-canape2","ew","paysage","Canapé 2 places face aux montagnes",["b2v03r","b2v04r"],["EW-0976"],"res"],
 ["bc-piscine","bc","piscine","Canapé au bord de la piscine",["v14f"],["BC-0766","BC-0811"],"res"],
 ["bc-fleurs","bc","provence","Fauteuil dans les massifs",["v11r"],["BC-0734","BC-0814"],"res"],
 ["bc-olivier2","bc","provence","Repas sous l'olivier (variante)",["v19r"],["BC-0832","BC-0852"],"res"],
 ["bc-rooftop-urbain2","bc","paris","Rooftop urbain (variante)",["b2v09"],["BC-0766","BC-0814"],"res"],
 ["mk-lac2","mk","eau","Au bord du lac (variante)",["v30f0"],["MK-0751","MK-0816"],"res"],
 ["mk-pergola","mk","provence","Repas sous la pergola",["b2v07r"],["MK-0894","MK-0869-2"],"res"],
 ["mk-cour","mk","paris","Dîner dans la cour",["v25"],["MK-0894","MK-0869-2"],"res"],
 ["mk-cour2","mk","paris","Dîner dans la cour (variante)",["v26r"],["MK-0894","MK-0869-2"],"res"]
].map(([id,c,v,t,ver,p,s])=>({id,c,v,t,ver,p,s}));
window.SECT=[["cat","Catalogue 2027","Les 17 visuels retenus pour le catalogue"],["res","Réseaux sociaux et archives","10 visuels en plus, pour vos réseaux et vos archives"]];
window.ISS=[["dim","Dimensions"],["real","Réalisme"],["decor","Décor"],["prod","Fidélité au meuble"]];
window.LET="ABCDEFG";
window.PEOPLE=[["Alex","#2f6fe4"],["Hugo","#f08a24"],["Julien","#8b5cf6"],["Michelle","#e0457b"],["Archi","#e2392b"]];
window.OTHER_COLOR="#0f9d8a";
window.API="https://script.google.com/macros/s/AKfycbylAR3teyJq9_rgDz15uFi9JDdBelEtAu3dnyvWrBq3xypzgfYV4uWFFgrUx7eUFHD5/exec";
