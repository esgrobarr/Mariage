/* Valeurs de départ. Ensuite, tout se modifie dans la page de gestion, onglet Faire-part. */
window.DEFAUT = {
  prenoms: "Maxime & Charlotte",
  intro: "Vous êtes invités au mariage de",
  theme: "rose",
  police: "Pinyon Script",
  couverture: "",
  limite: "",
  contact: "",
  moments: [
    {id:"mairie", titre:"Cérémonie à la mairie", lieu:"Mairie Maison Blanche", adresse:"150 boulevard Paul Claudel, 13009 Marseille", date:"2027-08-26", heure:"15:00", note:"", repas:false, confirmer:false},
    {id:"cagueloup", titre:"Réception au domaine", lieu:"Domaine de Cagueloup", adresse:"267 chemin de la Verdelaise, 83270 Saint-Cyr-sur-Mer", date:"2027-08-26", heure:"17:30", note:"", repas:true, confirmer:false},
    {id:"montvert", titre:"Célébration au château", lieu:"Château de Mont Vert", adresse:"RD 560, 83640 Saint-Zacharie", date:"2027-08-29", heure:"16:00", note:"", repas:true, confirmer:true}
  ],
  menus: ["Viande", "Poisson", "Végétarien", "Menu enfant"],
  questions: [
    {id:"dodo", label:"Nous dormirons sur place ou à proximité", type:"ouinon", options:""},
    {id:"navette", label:"Une navette nous rendrait service", type:"ouinon", options:""},
    {id:"chanson", label:"La chanson qui vous fera danser", type:"texte", options:""}
  ],
  sections: [
    {id:"mot", type:"mot", on:true, titre:"", texte:"Nous nous marions, et nous serions très heureux de partager ces deux journées avec vous.", photos:[]},
    {id:"programme", type:"programme", on:true, titre:"Le programme", texte:""},
    {id:"reponse", type:"reponse", on:true, titre:"Votre réponse", texte:""}
  ]
};
/* Complète des réglages enregistrés, y compris ceux de la première version. */
window.norme = x => {
  const r = JSON.parse(JSON.stringify({...DEFAUT, ...(x || {})}));
  if (!Array.isArray(r.questions)) { const q = r.questions || {}; r.questions = DEFAUT.questions.filter(k => q[k.id] !== false).map(k => ({...k})); }
  if (x && !x.sections) {
    if (x.accueil) r.sections[0].texte = x.accueil;
    if (x.infos && x.infos.length) r.sections.push({id:"infos", type:"liste", on:true, titre:"Infos pratiques", texte:"", items:x.infos.map(i => ({t:i.t, x:i.x, u:""}))});
  }
  return r;
};
window.reponsesQ = r => { const q = {}; ["dodo","navette","chanson"].forEach(k => { if (r && r[k]) q[k] = r[k]; }); return {...q, ...((r && r.q) || {})}; };
window.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
window.jour = (d, o) => { const [y,m,j] = String(d||"").split("-").map(Number); return y&&m&&j ? new Date(y,m-1,j).toLocaleDateString("fr-FR", o||{weekday:"long",day:"numeric",month:"long",year:"numeric"}) : ""; };
window.heure = h => String(h||"").replace(":", " h ").replace(" h 00", " h");
window.liste = a => a.length < 2 ? a.join("") : a.slice(0,-1).join(", ") + " et " + a[a.length-1];
