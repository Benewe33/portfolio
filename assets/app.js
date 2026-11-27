(function(){
  var b = document.body, lang = 'fr';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- projets (fiches exemples) ---- */
  var P = [
    {id:'sante',cat:'health',feat:1,n:'SantéBénin',
     dm:['Santé numérique','Digital health'],
     s:['Plateforme clinique interhospitalière.','Inter-hospital clinical platform.'],
     pb:['Les parcours de soins et les dossiers patients restent cloisonnés d\'un service et d\'un hôpital à l\'autre.','Care pathways and patient records stay siloed from one department and hospital to the next.'],
     sol:['Une plateforme unique couvrant accueil, laboratoire, consultation, pharmacie, imagerie et hospitalisation, avec tableaux de bord.','A single platform covering reception, laboratory, consultation, pharmacy, imaging and inpatient care, with dashboards.'],
     tech:'Next.js · Supabase · Vercel', st:['En service','In service']},
    {id:'stop',cat:'health',n:'STOP-MNT',
     dm:['Santé publique & recherche','Public health & research'],
     s:['Plateforme de recherche sur les maladies non transmissibles.','Research platform on non-communicable diseases.'],
     pb:['Les données sur les maladies non transmissibles sont dispersées et difficiles à exploiter pour la recherche.','Data on non-communicable diseases is scattered and hard to use for research.'],
     sol:['Une plateforme numérique dédiée à un projet de recherche sur les MNT, reliée à l\'écosystème MNT-BÉNIN.','A digital platform dedicated to an NCD research project, connected to the MNT-BÉNIN ecosystem.'],
     tech:'Next.js · Supabase', st:['En service','In service']},
    {id:'tableau',cat:'edu',n:'BDH Tableau',
     dm:['Éducation & outils','Education & tools'],
     s:['Reproduire en direct un dessin de tablette sur tout écran.','Mirror a tablet drawing live onto any screen.'],
     pb:['Enseigner ou présenter depuis une tablette impose du matériel coûteux pour l\'afficher sur un grand écran.','Teaching or presenting from a tablet requires costly hardware to show it on a large screen.'],
     sol:['Un outil web qui diffuse en direct le dessin ou la présentation de la tablette vers un projecteur, une TV ou un tableau numérique.','A web tool that streams the tablet drawing or presentation live to a projector, TV or digital board.'],
     tech:'Web · Temps réel', st:['En service','In service']},
    {id:'hand',cat:'sci',n:'Main bionique',
     dm:['Robotique & biomédical','Robotics & biomedical'],
     s:['Prototype de main myoélectrique.','Myoelectric hand prototype.'],
     pb:['Les prothèses de main contrôlées par les muscles restent chères et peu accessibles.','Muscle-controlled hand prostheses remain expensive and hard to access.'],
     sol:['Un prototype personnel de main bionique pilotée par signaux EMG, construit avec des composants accessibles.','A personal bionic-hand prototype driven by EMG signals, built with accessible components.'],
     tech:'EMG · Électronique', st:['En service','In service']},
    {id:'yeye',cat:'biz',feat:1,n:'YéyéMarket',
     dm:['E-commerce','E-commerce'],
     s:['Marketplace multi-acteurs.','Multi-sided marketplace.'],
     pb:['Vendeurs, brasseries et clients manquent d\'un point de rencontre simple et fiable.','Sellers, breweries and customers lack a simple, reliable meeting point.'],
     sol:['Une marketplace qui relie plusieurs types d\'acteurs avec leurs propres espaces.','A marketplace connecting several types of actors, each with their own space.'],
     tech:'Next.js · Supabase · Vercel', st:['En service','In service']},
    {id:'kora',cat:'ai',n:'Kora AI',
     dm:['Intelligence artificielle','Artificial intelligence'],
     s:['Assistant IA partagé pour les plateformes BDH.','Shared AI assistant for BDH platforms.'],
     pb:['Chaque plateforme réinventerait son propre assistant, avec des coûts et une qualité inégale.','Each platform would reinvent its own assistant, with uneven cost and quality.'],
     sol:['Un service backend commun qui fournit l\'assistant IA à SantéBénin, UniBénin et YéyéMarket.','A common backend service that provides the AI assistant to SantéBénin, UniBénin and YéyéMarket.'],
     tech:'LLM · API', st:['En service','In service']},
    {id:'lead',cat:'ai',n:'LeadNova',
     dm:['Intelligence B2B','B2B intelligence'],
     s:['Prospection et qualification de leads.','Prospecting and lead qualification.'],
     pb:['Trouver et qualifier des prospects B2B prend un temps considérable.','Finding and qualifying B2B prospects takes considerable time.'],
     sol:['Une plateforme d\'IA qui aide à identifier, qualifier et prioriser des prospects.','An AI platform that helps identify, qualify and prioritise prospects.'],
     tech:'IA · Web', st:['En service','In service']},
    {id:'aqua',cat:'sci',n:'AQUA Bénin',
     dm:['Technologie aquacole','Aquaculture technology'],
     s:['Gestion numérique de fermes piscicoles.','Digital management of fish farms.'],
     pb:['Les pisciculteurs suivent rarement croissance, alimentation et coûts de façon structurée.','Fish farmers rarely track growth, feeding and costs in a structured way.'],
     sol:['Une application de gestion de ferme qui met ma formation en aquaculture au service du terrain.','A farm-management app that puts my aquaculture training at the service of the field.'],
     tech:'Web · Mobile', st:['En service','In service']},
    {id:'sec',cat:'ai',n:'BDH Security',
     dm:['Cybersécurité','Cybersecurity'],
     s:['Surveillance de la sécurité des projets BDH.','Security monitoring for BDH projects.'],
     pb:['Plusieurs plateformes à protéger sans équipe de sécurité dédiée.','Several platforms to protect without a dedicated security team.'],
     sol:['Un système interne qui surveille cinq projets BDH, avec sauvegardes externalisées.','An internal system monitoring five BDH projects, with off-site backups.'],
     tech:'Cloudflare R2 · Monitoring', st:['En service','In service']},
    {id:'uni',cat:'edu',n:'UniBénin',
     dm:['Enseignement supérieur','Higher education'],
     s:['Plateforme nationale des universités.','National universities platform.'],
     pb:['Admissions, filières et suivi des étudiants sont gérés de façon dispersée entre universités.','Admissions, programmes and student follow-up are handled in a scattered way across universities.'],
     sol:['Une plateforme avec tableaux de bord par rôle (national, université, département, enseignant, étudiant) et admission en ligne.','A platform with role-based dashboards (national, university, department, teacher, student) and online admission.'],
     tech:'Next.js · Supabase · Vercel', st:['En service','In service']},
    {id:'obj',cat:'ai',n:'ObjectScan AI',
     dm:['Vision par ordinateur','Computer vision'],
     s:['Reconnaissance d\'objets par IA.','AI object recognition.'],
     pb:['À préciser avec toi.','To be defined with you.'],
     sol:['À préciser avec toi.','To be defined with you.'],
     tech:'Computer vision', st:['En service','In service']},
    {id:'wez',cat:'biz',n:'Wezika',
     dm:['Services numériques','Digital services'],
     s:['Services numériques.','Digital services.'],
     pb:['À préciser avec toi.','To be defined with you.'],
     sol:['À préciser avec toi.','To be defined with you.'],
     tech:'—', st:['En service','In service']}
  ];
  /* images et mises à jour d'après le site BDH */
  function up(id, o){ var p = P.filter(function(x){ return x.id === id; })[0]; for(var k in o) p[k] = o[k]; }
  up('sante', {im:{src:'img/sante.jpg', fit:'contain', pos:'center', bg:'#eef2f7',
    cap:['Carte patient avec code QR (patient fictif, à titre d\'illustration)','Patient card with QR code (fictional patient, for illustration)'], tag:['Illustration','Illustration']}});
  up('tableau', {
    dm:['Éducation & IA 3D','Education & 3D AI'],
    s:['Anatomie 3D immersive pilotée par gestes ou par la voix.','Immersive 3D anatomy driven by gestures or voice.'],
    pb:['Sur un support plat, les organes et leurs relations dans le corps sont difficiles à montrer aux étudiants.','On flat media, organs and how they relate within the body are hard to show students.'],
    sol:['Un tableau pédagogique qui affiche le corps humain en 3D sur grand écran : l\'enseignant change de système anatomique, isole un organe et pilote tout par gestes ou par la voix, avec l\'assistant IA Kora (module BDH BIO-LAB 3D).','A teaching board that shows the human body in 3D on a large screen: the teacher switches anatomical systems, isolates an organ and controls everything by gestures or voice, with the Kora AI assistant (BDH BIO-LAB 3D module).'],
    tech:'3D · Caméra · Kora AI', st:['En service','In service'],
    im:{src:'img/tableau.jpg', fit:'cover', pos:'center', bg:'#0b1b33', cap:['Illustration du concept BDH Tableau · BDH BIO-LAB 3D','BDH Tableau · BDH BIO-LAB 3D concept illustration'], tag:['Concept','Concept']}});
  up('yeye', {
    dm:['E-commerce & livraison','E-commerce & delivery'],
    s:['Marketplace alimentaire avec livraison rapide.','Food marketplace with fast delivery.'],
    sol:['Une application mobile de courses, restaurants et brasserie : catalogue par catégories, livraison rapide, paiement Mobile Money et espaces pour les vendeurs et les livreurs.','A mobile app for groceries, restaurants and brewery: catalogue by category, fast delivery, Mobile Money payment and spaces for sellers and delivery riders.'],
    im:{src:'img/yeye.png', fit:'contain', pos:'center top', bg:'linear-gradient(160deg,#0b3f25,#17753f)', cap:['Application mobile Yéyé Market','Yéyé Market mobile app'], tag:['App','App']}});
  up('hand', {
    s:['Main pilotée par les muscles de l\'avant-bras, avec IA embarquée.','Hand driven by forearm muscles, with embedded AI.'],
    sol:['Un prototype de main bionique pilotée par les muscles de l\'avant-bras grâce à des capteurs EMG, avec une IA embarquée.','A bionic-hand prototype driven by forearm muscles through EMG sensors, with embedded AI.'],
    tech:'EMG · IA embarquée · Électronique',
    im:{src:'img/bionic.jpg', video:'img/main-bionique.mp4', fit:'cover', pos:'center 38%', bg:'#d9dadc', cap:['Prototype de main bionique : capteurs EMG sur l\'avant-bras','Bionic hand prototype: EMG sensors on the forearm'], tag:['Prototype','Prototype']}});
  P.splice(P.map(function(x){ return x.id; }).indexOf('uni') + 1, 0, {id:'drone', cat:'edu', n:'BDH Drone Academy',
    dm:['Formation drones civils','Civil drone training'],
    s:['Académie de formation aux drones civils.','Civil drone training academy.'],
    pb:['Former des talents locaux aux métiers des drones civils.','Training local talent for civil drone careers.'],
    sol:['Une académie qui propose des formations aux drones civils ; les premiers cours sont déjà en ligne.','An academy offering civil drone training; the first courses are already online.'],
    tech:'Cours en ligne', st:['En service','In service'],
    im:{src:'img/drone.jpg', fit:'cover', pos:'center', bg:'#0b1b33', cap:['Illustration de salle de classe BDH Drone Academy','BDH Drone Academy classroom illustration'], tag:['Concept','Concept']}});

  P.splice(P.map(function(x){ return x.id; }).indexOf('sante') + 1, 0, {id:'mnt', cat:'health', n:'MNT-BÉNIN',
    dm:['Santé publique','Public health'],
    s:['Programme de lutte contre les maladies non transmissibles au Bénin.','Programme against non-communicable diseases in Benin.'],
    pb:['Suivre plusieurs maladies non transmissibles sans multiplier les comptes et les plateformes.','Following several non-communicable diseases without multiplying accounts and platforms.'],
    sol:['Un portail national unique : un seul compte pour tous les programmes MNT, dont REIN-BÉNIN (maladies rénales), DIAB-BÉNIN (diabète et santé métabolique), CARDIO-BÉNIN (santé cardiovasculaire) et d\'autres à venir.','A single national portal: one account for all NCD programmes, including REIN-BÉNIN (kidney disease), DIAB-BÉNIN (diabetes and metabolic health), CARDIO-BÉNIN (cardiovascular health) and more to come.'],
    tech:'Next.js · Supabase', st:['En service','In service'],
    im:{src:'img/mnt-logo.png', fit:'contain', pos:'center', bg:'#ffffff', cap:['Logo MNT-BÉNIN : REIN-BÉNIN, DIAB-BÉNIN, CARDIO-BÉNIN et autres MNT','MNT-BÉNIN logo: REIN-BÉNIN, DIAB-BÉNIN, CARDIO-BÉNIN and other NCDs'], tag:['Logo','Logo']}});
  up('uni', {
    s:['Toutes les universités. Un seul espace.','All universities. One single space.'],
    im:{src:'img/unibenin-logo.jpg', fit:'contain', pos:'center', bg:'#eceef1', cap:['Identité visuelle UniBénin : universités, étudiants, enseignants, connectés','UniBénin visual identity: universities, students, teachers, connected'], tag:['Logo','Logo']}});
  up('kora', {im:{src:'img/kora-logo.png', fit:'contain', pos:'center', bg:'#000000', cap:['Logo Kora AI','Kora AI logo'], tag:['Logo','Logo']}});

  up('lead', {
    s:['Smarter Leads. Faster Growth. Plateforme IA de prospection B2B.','Smarter Leads. Faster Growth. AI B2B prospecting platform.'],
    im:{src:'img/leadnova-logo.jpg', fit:'contain', pos:'center', bg:'#ffffff', cap:['Logo LeadNova AI, propulsé par Bénin Digital Hub','LeadNova AI logo, powered by Bénin Digital Hub'], tag:['Logo','Logo']}});
  up('sec', {
    n:'BDH Cyber Security',
    s:['Protéger aujourd\'hui, innover demain.','Protecting today, innovating tomorrow.'],
    im:{src:'img/bdh-security-logo.jpg', fit:'contain', pos:'center', bg:'#040b1a', cap:['Logo BDH Cyber Security','BDH Cyber Security logo'], tag:['Logo','Logo']}});
  up('wez', {
    s:['Connecter · Innover · Impacter.','Connect · Innovate · Impact.'],
    im:{src:'img/wezika-logo.jpg', fit:'contain', pos:'center', bg:'#ffffff', cap:['Logo Wezika','Wezika logo'], tag:['Logo','Logo']}});

  var H = {sante:360, yeye:360, hand:360, tableau:200, drone:200, mnt:240, uni:240, kora:240, lead:150, sec:240, wez:210};
  P.forEach(function(p){ if(p.im) p.im.h = H[p.id] || 220; });

  var L = function(a){ return lang === 'fr' ? a[0] : a[1]; };
  var pg = document.getElementById('pg');
  var FEAT = ['sante','yeye','tableau','hand','mnt'];
  var POS = {sante:'center 62%', hand:'center 40%', yeye:'center top'};
  var FIT = {sante:'cover'};
  var MONO = {stop:'ST', aqua:'AQ', obj:'OS'};
  function renderProjects(){
    var cur = document.querySelector('.f.on').dataset.f, all = cur === 'all';
    var idx = P.map(function(p,i){ return i; }).filter(function(i){ return all || P[i].cat === cur; });
    var feat = FEAT.map(function(id){ return P.map(function(x){ return x.id; }).indexOf(id); }).filter(function(i){ return idx.indexOf(i) > -1; });
    var rest = idx.filter(function(i){ return feat.indexOf(i) < 0; });
    if(!all && !feat.length){ feat = rest.splice(0, Math.min(4, rest.length)); }
    var hasImg = function(p){ return p.im; };
    pg.className = 'pg' + (all ? ' all' : '');
    var tiles = feat.map(function(i,k){
      var p = P[i], im = p.im, big = all && k === 0, fit = FIT[p.id] || im.fit;
      var inner = im ? '<img src="'+im.src+'" alt="'+p.n+'" loading="lazy" style="object-fit:'+fit+';object-position:'+(POS[p.id] || im.pos || 'center')+(fit === 'contain' ? (p.id === 'yeye' ? ';padding:6%' : ';padding:10% 10% 28%') : '')+'">' : '';
      return '<button class="pt'+(big?' big':'')+'" data-i="'+i+'" style="background:'+(im ? im.bg : 'linear-gradient(135deg,#142a52,#2a4fb0)')+'">'+inner
        + '<span class="cap"><span class="dm">'+L(p.dm)+'</span><h3>'+p.n+'</h3><p>'+L(p.s)+'</p></span></button>';
    }).join('');
    pg.innerHTML = tiles;
    var host = document.getElementById('prest');
    document.getElementById('pmore').style.display = rest.length ? '' : 'none';
    host.innerHTML = rest.map(function(i){
      var p = P[i], im = p.im;
      var lg = im ? '<span class="lg" style="background:'+im.bg+'"><img src="'+im.src+'" alt="" loading="lazy"></span>'
                  : '<span class="lg" style="background:transparent;border:1px solid var(--line)"><span class="mono">'+(MONO[p.id] || p.n.slice(0,2).toUpperCase())+'</span></span>';
      return '<button class="row" data-i="'+i+'">'+lg+'<b>'+p.n+'</b><span class="d">'+L(p.dm)+' · '+L(p.s)+'</span><span class="ar"><svg class="i"><use href="#i-ne"/></svg></span></button>';
    }).join('');
  }
  document.querySelectorAll('.f').forEach(function(f){
    f.addEventListener('click', function(){
      document.querySelectorAll('.f').forEach(function(x){ x.classList.remove('on'); });
      f.classList.add('on'); renderProjects();
    });
  });
  [pg, document.getElementById('prest')].forEach(function(host){
    host.addEventListener('click', function(e){
      var c = e.target.closest('[data-i]'); if(c) openModal(+c.dataset.i);
    });
  });

  /* ---- modal ---- */
  var ov = document.getElementById('ov'), md = document.getElementById('md'), openIdx = -1;
  function ok(v){ return v && v !== '—' && !/^(À préciser|To be defined)/.test(v); }
  function fillModal(){
    var p = P[openIdx], t = lang === 'fr'
      ? {pb:'Problématique',sol:'Solution',tech:'Technologies',st:'État d\'avancement',note:'Fiche exemple : contenu à compléter et à valider, captures d\'écran et lien de démonstration à ajouter.'}
      : {pb:'Problem',sol:'Solution',tech:'Technologies',st:'Status',note:'Sample sheet: content to be completed and validated, screenshots and demo link to be added.'};
    md.innerHTML = '<button class="ib x" id="close" aria-label="Fermer"><svg class="i"><use href="#i-x"/></svg></button>'
      + (p.im ? '<div class="mimg" style="background:'+p.im.bg+'">'
          + (p.im.video ? '<video src="'+p.im.video+'" poster="'+p.im.src+'" autoplay muted loop playsinline style="object-fit:contain"></video>'
                        : '<img src="'+p.im.src+'" alt="'+p.n+'">')
          + '</div><div class="mcap">'+L(p.im.cap)+'</div>' : '')
      + '<div class="dm">'+L(p.dm)+'</div><h3>'+p.n+'</h3>'
      + (ok(L(p.pb)) ? '<h4>'+t.pb+'</h4><p>'+L(p.pb)+'</p>' : '')
      + (ok(L(p.sol)) ? '<h4>'+t.sol+'</h4><p>'+L(p.sol)+'</p>' : '')
      + (ok(p.tech) ? '<h4>'+t.tech+'</h4><p>'+p.tech+'</p>' : '')
      + (ok(L(p.st)) ? '<h4>'+t.st+'</h4><span class="st"><span class="dot"></span>'+L(p.st)+'</span>' : '');
    document.getElementById('close').addEventListener('click', closeModal);
  }
  function openModal(i){ openIdx = i; fillModal(); ov.classList.add('open'); }
  function closeModal(){ ov.classList.remove('open'); openIdx = -1; }
  ov.addEventListener('click', function(e){ if(e.target === ov) closeModal(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeModal(); });

  /* ---- langue & thème ---- */
  var lgb = document.getElementById('lang'), tb = document.getElementById('theme');
  lgb.addEventListener('click', function(){
    lang = lang === 'fr' ? 'en' : 'fr';
    b.setAttribute('data-lang', lang); document.documentElement.lang = lang;
    lgb.textContent = lang === 'fr' ? 'EN' : 'FR';
    renderProjects(); if(openIdx > -1) fillModal();
  });
  function setTheme(t){ b.setAttribute('data-theme', t); tb.innerHTML = '<svg class="i"><use href="#i-' + (t === 'dark' ? 'moon' : 'sun') + '"/></svg>'; try{ localStorage.setItem('eb-theme', t); }catch(e){} }
  var saved = null; try{ saved = localStorage.getItem('eb-theme'); }catch(e){}
  if(saved) setTheme(saved);
  tb.addEventListener('click', function(){ setTheme(b.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); });

  /* ---- apparition ---- */
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  }); }, {threshold:.1});
  document.querySelectorAll('.rv').forEach(function(n){ io.observe(n); });
  setTimeout(function(){ document.querySelectorAll('.rv:not(.in)').forEach(function(n){ var r = n.getBoundingClientRect(); if(r.top < innerHeight && r.bottom > 0) n.classList.add('in'); }); }, 1200);

  /* ---- progression, menu actif, retour en haut ---- */
  var prog = document.getElementById('progress'), up = document.getElementById('up');
  var links = document.querySelectorAll('.menu a.l'), secs = ['about','projects','research','contact'];
  function onScroll(){
    var h = document.documentElement, y = h.scrollTop;
    prog.style.width = (y/(h.scrollHeight-h.clientHeight)*100)+'%';
    up.classList.toggle('show', y > 700);
    var cur = ''; secs.forEach(function(s){ var n = document.getElementById(s); if(n && n.getBoundingClientRect().top < 180) cur = s; });
    links.forEach(function(a){ a.classList.toggle('on', a.getAttribute('href') === '#'+cur); });
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  up.addEventListener('click', function(){ window.scrollTo({top:0,behavior:'smooth'}); });

  /* ---- galerie "Mon univers" ---- */
  var G = [
    {src:'img/lab.jpg', n:'01', t:['Du laboratoire au code','From the lab to the code'], s:['Laboratoire, sciences de la vie','Laboratory, life sciences']},
    {src:'img/seminar.jpg', n:'02', t:['Là où les continents se rencontrent','Where continents meet'], s:['Séminaire sur l\'investissement et le commerce Zhejiang–Angola','Zhejiang–Angola investment and trade seminar']},
    {src:'img/portrait.jpg', n:'03', t:['Le visage derrière BDH','The face behind BDH'], s:['Portrait','Portrait']},
    {src:'img/suit.jpg', n:'04', t:['L\'entrepreneur en mouvement','The entrepreneur on the move'], s:['Chine','China']},
    {src:'img/snow.jpg', n:'05', t:['Sous la neige','Under the snow'], s:['Une pause loin du laboratoire','A break away from the lab']},
    {src:'img/labselfie.jpg', n:'06', t:['Retour au laboratoire','Back in the lab'], s:['Sciences de la vie','Life sciences']}
  ];
  var real = G.filter(function(g){ return !g.empty; });
  var gc = document.getElementById('gcols');
  function renderGallery(){
    gc.innerHTML = G.map(function(g){
      if(g.empty) return '<figure class="gi empty rv in"><div class="ph">'+(lang==='fr'?'Photo à ajouter':'Photo to add')+'</div>'
        + '<figcaption class="cap"><span class="n">'+g.n+'</span>'+L(g.t)+'</figcaption></figure>';
      return '<figure class="gi rv in" data-r="'+real.indexOf(g)+'"><div class="ph"><img src="'+g.src+'" alt="'+L(g.t)+'" loading="lazy"></div>'
        + '<figcaption class="cap"><span class="n">'+g.n+'</span>'+L(g.t)+'<small>'+L(g.s)+'</small></figcaption></figure>';
    }).join('');
  }
  var lb = document.getElementById('lb'), lbimg = document.getElementById('lbimg'), li = -1;
  function showLb(i){
    li = (i + real.length) % real.length;
    var g = real[li]; lbimg.src = g.src; lbimg.alt = L(g.t);
    document.getElementById('lbcap').textContent = L(g.t);
    document.getElementById('lbn').textContent = (li+1) + ' / ' + real.length;
    lb.classList.add('open');
  }
  function closeLb(){ lb.classList.remove('open'); li = -1; }
  gc.addEventListener('click', function(e){ var f = e.target.closest('.gi'); if(f && f.dataset.r !== undefined) showLb(+f.dataset.r); });
  document.getElementById('lbp').addEventListener('click', function(){ showLb(li-1); });
  document.getElementById('lbnx').addEventListener('click', function(){ showLb(li+1); });
  document.getElementById('lbx').addEventListener('click', closeLb);
  lb.addEventListener('click', function(e){ if(e.target === lb) closeLb(); });
  document.addEventListener('keydown', function(e){
    if(li < 0) return;
    if(e.key === 'Escape') closeLb(); else if(e.key === 'ArrowRight') showLb(li+1); else if(e.key === 'ArrowLeft') showLb(li-1);
  });
  var gl = document.getElementById('lang');
  gl.addEventListener('click', function(){ renderGallery(); if(li > -1) showLb(li); });

  /* ---- badge qui tombe (physique simple) ---- */
  (function(){
    var hang = document.getElementById('hang'), bd = document.getElementById('bd'), hero = document.getElementById('home');
    var y = -780, vy = 0, th = 0, om = 0, last = 0, state = 'wait', drag = false, lastMove = 0, visible = true;
    function draw(extra){ hang.style.transform = 'translate(-50%,' + y.toFixed(1) + 'px) rotate(' + (th + (extra || 0)).toFixed(4) + 'rad)'; }
    if(reduce){ y = 0; draw(0); return; }
    draw(0);
    function replay(){ y = -780; vy = 0; th = 0; om = 0; state = 'fall'; }
    function step(t){
      var dt = Math.min((t - last) / 1000, 0.033); last = t;
      if(visible && state !== 'wait'){
        if(!drag){
          if(state === 'fall'){
            vy += 2600 * dt; y += vy * dt;
            if(y >= 0){
              y = 0;
              if(vy > 380){ vy = -vy * 0.3; om += (Math.random() < .5 ? -1 : 1) * 1.5; }
              else { vy = 0; state = 'swing'; }
            }
          }
          var a = -7 * Math.sin(th) - 0.55 * om;
          om += a * dt; th += om * dt;
        }
        draw(state === 'swing' && !drag ? 0.012 * Math.sin(t / 900) : 0);
      }
      requestAnimationFrame(step);
    }
    function pivot(){ var r = hero.getBoundingClientRect(); return {x: r.left + hang.offsetLeft, y: r.top}; }
    bd.addEventListener('pointerdown', function(e){
      if(state === 'fall') return;
      drag = true; lastMove = performance.now(); try{ bd.setPointerCapture(e.pointerId); }catch(_){}
    });
    bd.addEventListener('pointermove', function(e){
      if(!drag) return;
      var pv = pivot(), dx = e.clientX - pv.x, dy = Math.max(80, e.clientY - pv.y);
      var nt = Math.max(-1, Math.min(1, -Math.atan2(dx, dy)));
      var now = performance.now(), d = Math.max((now - lastMove) / 1000, 0.008);
      om = (nt - th) / d; th = nt; lastMove = now; draw(0);
    });
    function release(){ if(!drag) return; drag = false; om = Math.max(-6, Math.min(6, om)); }
    bd.addEventListener('pointerup', release); bd.addEventListener('pointercancel', release);
    bd.addEventListener('dblclick', replay);
    new IntersectionObserver(function(es){ visible = es[0].isIntersecting; }, {threshold:0}).observe(hero);
    setTimeout(function(){ state = 'fall'; }, 500);
    requestAnimationFrame(function(t){ last = t; step(t); });
  })();

  /* ---- panneau portrait ---- */
  var PT = [
    {src:'img/portrait.jpg', pos:'50% 18%', c:['Portrait','Portrait']},
    {src:'img/lab.jpg', pos:'45% 25%', c:['Au laboratoire','In the lab']},
    {src:'img/suit.jpg', pos:'50% 35%', c:['En déplacement','On the move']}
  ];
  var pk = 0, pimg = document.getElementById('pimg'), pcap = document.getElementById('pcap');
  PT.forEach(function(x){ var i = new Image(); i.src = x.src; });
  function showPortrait(k){
    pk = k; var x = PT[k];
    pimg.style.opacity = 0;
    setTimeout(function(){ pimg.src = x.src; pimg.style.objectPosition = x.pos; pimg.style.opacity = 1; }, 180);
    pcap.textContent = L(x.c);
    document.querySelectorAll('#seg button').forEach(function(bt){ bt.classList.toggle('on', +bt.dataset.k === k); });
  }
  document.getElementById('seg').addEventListener('click', function(e){ var bt = e.target.closest('button'); if(bt) showPortrait(+bt.dataset.k); });
  document.getElementById('lang').addEventListener('click', function(){ pcap.textContent = L(PT[pk].c); });
  pcap.textContent = L(PT[0].c);

  renderProjects();
  renderGallery();
})();
