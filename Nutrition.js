/* RUN TO NYC 2028 — module Nutrition
   Stockage indépendant : ne modifie jamais les données Running. */
(() => {
  const NKEY = "run-to-nyc-2028-nutrition-v1";
  const start = "2027-01-15";
  const meals = [
    ["Skyr, flocons d’avoine, banane et amandes","Poulet rôti, riz basmati et haricots verts","Saumon au four, pommes de terre et brocoli","Fromage blanc et fruits rouges"],
    ["2 œufs, pain complet et kiwi","Boulettes de bœuf, semoule et courgettes","Cabillaud, purée maison et épinards","Skyr et une pomme"],
    ["Porridge au lait, poire et noix","Wrap de poulet, salade et sauce fromage blanc","Pâtes au thon, tomate douce et parmesan","Fromage blanc et banane"],
    ["Yaourt grec, muesli et fruits rouges","Steak haché 5 %, pommes de terre et salade","Poulet à la crème légère, riz et champignons","2 
œufs durs et fruit"],
    ["Pain complet, cottage cheese et œufs","Saumon, quinoa et brocoli","Omelette aux champignons, pommes de terre et salade","Skyr et amandes"],
    ["Porridge banane et beurre de cacahuète","Bowl de dinde, riz et haricots verts","Bœuf mijoté, purée et petits pois","Fromage blanc et kiwi"],
    ["Skyr, avoine, pomme et cannelle","Pâtes au poulet et sauce tomate douce","Lieu noir, semoule et épinards à la crème légère","Yaourt grec et fruits"],
    ["Omelette, pain complet 
et orange","Salade tiède de pommes de terre, thon et œuf","Poulet rôti, patate douce et brocoli","Skyr et quelques noix"],
    ["Fromage blanc, granola et banane","Boulettes de dinde, riz et champignons","Saumon, pâtes et épinards","Fruit et cottage cheese"],
    ["Porridge pomme-cannelle et skyr","Bœuf maigre, semoule et haricots verts","Cabillaud, purée et salade","Yaourt grec et amandes"],
    ["2 œufs, pain complet et fruit","Poulet façon 
blanquette légère, riz et champignons","Steak, pommes de terre grenaille et brocoli","Skyr et fruits rouges"],
    ["Skyr, avoine, poire et noix","Pâtes au thon, petits pois et parmesan","Dinde grillée, quinoa et légumes verts","Fromage blanc et banane"],
    ["Pain complet, ricotta et œufs","Saumon, riz et brocoli","Omelette jambon-champignons, pommes de terre","Yaourt grec et pomme"],
    ["Porridge banane et 
skyr","Bowl de bœuf, riz et concombre","Poulet au four, semoule et haricots verts","Cottage cheese et fruit"],
    ["Yaourt grec, muesli et kiwi","Wrap de dinde, salade et sauce yaourt douce","Pâtes au poulet, champignons et parmesan","Skyr et amandes"],
    ["Œufs brouillés, pain complet et orange","Steak haché, purée et épinards","Saumon au four, quinoa et brocoli","Fromage blanc et fruit"],
    ["Skyr, avoine, fruits rouges et noix","Poulet rôti, pommes de terre et salade","Boulettes 
de bœuf, pâtes et sauce tomate douce","Yaourt grec et banane"],
    ["Porridge poire-cannelle et fromage blanc","Salade de riz, thon, œuf et concombre","Dinde à la crème légère, purée et haricots verts","Skyr et kiwi"],
    ["Omelette, pain complet et pomme","Bœuf maigre, riz et brocoli","Cabillaud, pommes de terre et épinards","Fromage blanc et amandes"],
    ["Yaourt grec, avoine et banane","Pâtes au poulet, champignons et parmesan","Saumon, patate douce et haricots verts","Fruit et 
cottage cheese"],
    ["Pain complet, œufs et kiwi","Boulettes de dinde, semoule et brocoli","Poulet rôti, riz et légumes verts","Skyr et noix"],
    ["Porridge pomme-cannelle et skyr","Steak, pommes de terre et salade","Pâtes au thon et petits pois","Fromage blanc et fruits rouges"],
    ["Skyr, muesli, banane et amandes","Poulet à la crème légère, riz et champignons","Omelette, pommes de terre et épinards","Yaourt grec et fruit"],
    ["Œufs brouillés, pain complet et orange","Saumon, quinoa et brocoli","Bœuf mijoté, purée et haricots verts","Skyr et pomme"],
    ["Fromage blanc, avoine, poire et noix","Wrap de poulet, salade et sauce yaourt","Cabillaud, riz et épinards à la crème légère","Banane et cottage cheese"],
    ["Porridge banane et skyr","Boulettes de bœuf, semoule et haricots verts","Dinde grillée, pommes de terre et brocoli","Yaourt grec et amandes"],
    ["2 œufs, pain complet et kiwi","Pâtes au poulet et sauce tomate douce","Saumon, purée et salade","Skyr et fruits rouges"],
    ["Skyr, granola, pomme et cannelle","Bowl de dinde, riz et brocoli","Steak haché, patate douce et épinards","Fromage blanc et banane"],
    ["Porridge poire et beurre de cacahuète","Salade tiède de pommes de terre, thon et œuf","Poulet rôti, quinoa et haricots verts","Yaourt grec et fruit"],
    ["Omelette, pain complet 
et fruit","Bœuf maigre, riz et champignons","Cabillaud, pommes de terre et brocoli","Skyr et quelques noix"]
  ];
  const labels = ["Petit-déjeuner","Déjeuner","Dîner","Collation"];
  const kcal = [[430,650,650,250],[420,680,620,250],[450,650,650,220],[430,680,620,240]];
  const dayNames = ["Vendredi","Samedi","Dimanche","Lundi","Mardi","Mercredi","Jeudi"];
  const dateAt = i => { const d = new Date(start+"T12:00:00"); 
d.setDate(d.getDate()+i); return d; };
  const dateLabel = d => d.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"});
  let state = {};
  try { state = JSON.parse(localStorage.getItem(NKEY)||"{}"); } catch(e) {}
  if (!state.checked) state.checked = {};
  if (!state.weights) state.weights = {};
  const save = () => localStorage.setItem(NKEY,JSON.stringify(state));
  const esc = s => 
String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const app = document.getElementById("app");
  const nav = document.querySelector(".tabs");
  if (!app || !nav || document.querySelector('[data-tab="nutrition"]')) return;

  const tab = document.createElement("button");
  tab.className = "tab"; 
tab.dataset.tab = "nutrition";
  tab.innerHTML = "<span>◒</span>Nutrition";
  nav.appendChild(tab);

  const oldRender = window.render;
  // Le script est chargé après le script principal : render() est lexical.
  const originalClick = tab.onclick;
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===tab));
    showNutrition();
  });
  document.querySelectorAll(".tab:not([data-tab='nutrition'])").forEach(b=>{
    b.addEventListener("click",()=>{ if (b.dataset.tab) { /* navigation principale conservée */ } });
  });

  function showNutrition() {
    const completed = Object.values(state.checked).filter(Boolean).length;
    const total = 120;
    const pct = 
Math.round(completed/total*100);
    app.innerHTML = `
      <div class="eyebrow">30 jours · nutrition & régularité</div>
      <h1 style="font:800 44px 'Barlow Condensed';margin:6px 0">NOURRIR<br>LA PERFORMANCE.</h1>
      <p class="muted tiny" style="line-height:1.6">Du 15 janvier au 13 février 2027. Des repas simples, doux et rassasiants, pensés pour accompagner la reprise de la course.</p>
      <div class="stats">
        <div class="stat"><b>${completed}<span style="font-size:14px;color:var(--muted)"> / 120</span></b><small>Repas cochés</small></div>
        <div class="stat"><b>${pct}%</b><small>Suivi</small></div>
        <div class="stat"><b>≈ 2 000</b><small>Kcal / jour</small></div>
      </div>
      <div class="card soft">
        <div class="eyebrow">Objectif indicatif</div>
        <div style="font:700 26px 
'Barlow Condensed';margin:4px 0">PROTÉINES · ÉQUILIBRE · ÉNERGIE</div>
        <p class="tiny muted" style="line-height:1.6;margin-bottom:0">Environ 2 000–2 100 kcal par jour en moyenne, avec une bonne source de protéines à chaque repas. Les calories sont des estimations : ajuste les portions selon ta faim, tes entraînements et l’évolution de ton poids.</p>
      </div>
      <div class="card">
        <h2 style="margin-top:0">Suivi du 
poids</h2>
        <label>Poids du jour (kg)</label>
        <div class="row"><input id="nut-weight" type="number" step=".1" min="40" max="250" placeholder="Ex. 95" style="margin-bottom:0"><button class="btn" id="save-weight">Enregistrer</button></div>
        <p class="tiny muted" id="weight-msg" style="margin-bottom:0">Optionnel : une mesure par semaine suffit.</p>
      </div>
      <div 
class="section-head"><h2>Les 30 jours</h2><span class="tiny muted">15 jan. — 13 fév.</span></div>
      <div id="nutrition-days"></div>
      <p class="tiny muted" style="line-height:1.6;margin:18px 2px">Les menus évitent les plats très épicés, les carottes, poivrons, courgettes, edamame et yaourts à la menthe. En cas de faim ou de séance plus exigeante, ajoute une portion adaptée plutôt que de forcer la restriction.</p>
    `;
    const list = document.getElementById("nutrition-days");
    list.innerHTML = meals.map((day,i)=>{
      const d = dateAt(i), key = "d"+i;
      const done = day.reduce((n,_,j)=>n+(state.checked[key+"-"+j]?1:0),0);
      const mealHtml = day.map((food,j)=>{
        const id = key+"-"+j, checked = !!state.checked[id];
        return `<div class="entry"><div class="row" style="align-items:flex-start"><div style="flex:1"><div 
class="eyebrow">${labels[j]} · ≈ ${kcal[i%4][j]} kcal</div><div style="font-size:13px;line-height:1.5;margin-top:5px;${checked?"text-decoration:line-through;opacity:.55":""}">${esc(food)}</div></div><button class="check ${checked?"done":""}" data-meal="${id}" aria-label="Repas effectué">✓</button></div></div>`;
      }).join("");
      return `<details class="card" ${i===0?"open":""}><summary style="list-style:none;cursor:pointer"><div 
class="row"><div><div class="eyebrow">Jour ${i+1} · ${dateLabel(d)}</div><strong style="font:700 21px 'Barlow Condensed'">MENU DU JOUR</strong></div><span class="pill ${done===4?"green":""}">${done}/4 repas</span></div><div class="progress"><i style="width:${done/4*100}%"></i></div></summary><div class="divider"></div>${mealHtml}<div class="row" style="margin-top:12px"><span class="tiny muted">Total estimé : 1 950–2 100 kcal</
span><button class="btn secondary" data-reset="${key}" style="font-size:11px;padding:8px 12px">Réinitialiser</button></div></details>`;
    }).join("");
    list.querySelectorAll("[data-meal]").forEach(b=>b.onclick=()=>{
      state.checked[b.dataset.meal]=!state.checked[b.dataset.meal];save();showNutrition();
      const details=[...document.querySelectorAll("#nutrition-days 
details")];details.forEach((d,i)=>{if("d"+i===b.dataset.meal.split("-")[0])d.open=true});
    });
    list.querySelectorAll("[data-reset]").forEach(b=>b.onclick=e=>{
      e.preventDefault();Object.keys(state.checked).filter(k=>k.startsWith(b.dataset.reset+"-")).forEach(k=>delete state.checked[k]);save();showNutrition();
    });
    
document.getElementById("save-weight").onclick=()=>{
      const v=Number(document.getElementById("nut-weight").value);
      if(!v||v<40||v>250){document.getElementById("weight-msg").textContent="Entre un poids valide.";return}
      const today=new Date().toISOString().slice(0,10);state.weights[today]=v;save();
      document.getElementById("weight-msg").textContent="Poids enregistré : "+v.toFixed(1)+" kg.";
    };
  
}

  // Intercepte les changements d’onglet sans modifier le code du programme.
  document.querySelectorAll(".tab:not([data-tab='nutrition'])").forEach(b=>{
    b.addEventListener("click",()=>{ if (b.dataset.tab!=="nutrition") setTimeout(()=>{},0); });
  });
  // Réaffiche la bonne vue quand on revient d'un autre onglet.
  const mainObserver = new 
MutationObserver(()=>{
    if (tab.classList.contains("active")) showNutrition();
  });
  mainObserver.observe(nav,{attributes:true,subtree:true,attributeFilter:["class"]});
})();
