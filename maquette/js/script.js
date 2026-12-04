/* Cloé Augustyn — maquette du site
   1. Menu mobile   2. Carrousel   3. Apparition en fondu   4. Formulaire   5. Carrousel d'avis   6. Carte du cabinet */
(function () {
  'use strict';

  var mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Menu mobile ------------------------------------------------------- */
  var bascule = document.querySelector('.entete__bascule');
  var menu = document.getElementById('menu-principal');
  if (bascule && menu) {
    var fermerMenu = function () {
      menu.classList.remove('est-ouvert');
      bascule.setAttribute('aria-expanded', 'false');
    };
    bascule.addEventListener('click', function () {
      var ouvert = menu.classList.toggle('est-ouvert');
      bascule.setAttribute('aria-expanded', String(ouvert));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) fermerMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') fermerMenu();
    });
  }

  /* 2. Carrousel : fondu lent, pause au survol, au focus et sur demande --- */
  var carrousel = document.querySelector('.accueil__photos');
  if (carrousel) {
    var photos = carrousel.querySelectorAll('.accueil__photo');
    var points = carrousel.querySelectorAll('.accueil__points button');
    var boutonPause = carrousel.querySelector('.accueil__pause');
    var libellePause = boutonPause.querySelector('.lecteur-ecran');
    var DUREE = 7000;
    var courante = 0;
    var minuterie = null;
    var enPause = mouvementReduit;

    var afficher = function (i) {
      courante = (i + photos.length) % photos.length;
      photos.forEach(function (p, n) { p.classList.toggle('est-active', n === courante); });
      points.forEach(function (b, n) {
        b.classList.toggle('est-actif', n === courante);
        if (n === courante) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
    };
    var arreter = function () { clearInterval(minuterie); minuterie = null; };
    var lancer = function () {
      arreter();
      if (!enPause) minuterie = setInterval(function () { afficher(courante + 1); }, DUREE);
    };
    var majPause = function () {
      boutonPause.setAttribute('aria-pressed', String(enPause));
      libellePause.textContent = enPause ? 'Reprendre le défilement' : 'Mettre le défilement en pause';
    };

    points.forEach(function (b, n) {
      b.addEventListener('click', function () { afficher(n); lancer(); });
    });
    boutonPause.addEventListener('click', function () {
      enPause = !enPause;
      majPause();
      lancer();
    });
    carrousel.addEventListener('mouseenter', arreter);
    carrousel.addEventListener('mouseleave', lancer);
    carrousel.addEventListener('focusin', arreter);
    carrousel.addEventListener('focusout', lancer);

    majPause();
    lancer();
  }

  /* 3. Apparition en fondu ------------------------------------------------ */
  var blocs = document.querySelectorAll('.apparition');
  if ('IntersectionObserver' in window && !mouvementReduit) {
    var observateur = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.add('est-visible');
          observateur.unobserve(entree.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    blocs.forEach(function (b) { observateur.observe(b); });
  } else {
    blocs.forEach(function (b) { b.classList.add('est-visible'); });
  }

  /* 4. Formulaire : montre le parcours, n'envoie rien --------------------- */
  var formulaire = document.querySelector('.formulaire');
  if (formulaire) {
    var domaine = formulaire.querySelector('#domaine');
    var messageAutre = document.getElementById('message-autre');
    var situation = formulaire.querySelector('#situation');
    var compteur = formulaire.querySelector('[data-compteur]');
    var confirmation = document.querySelector('.formulaire__confirmation');
    var legende = document.querySelector('.formulaire__legende');

    domaine.addEventListener('change', function () {
      messageAutre.hidden = domaine.value !== 'autre';
    });

    situation.addEventListener('input', function () {
      compteur.textContent = situation.value.length;
    });

    var controler = function (champ) {
      var erreur = document.getElementById('erreur-' + champ.id);
      if (!erreur) return true;
      var valide = champ.checkValidity();
      erreur.hidden = valide;
      if (valide) {
        champ.removeAttribute('aria-invalid');
        champ.removeAttribute('aria-errormessage');
      } else {
        champ.setAttribute('aria-invalid', 'true');
        champ.setAttribute('aria-errormessage', erreur.id);
      }
      return valide;
    };

    var champs = formulaire.querySelectorAll('input, select, textarea');
    champs.forEach(function (champ) {
      /* Sur « input » et non « change » : l'erreur disparaît pendant la saisie,
         pas à la sortie du champ, ce qui décalerait la page sous le clic suivant. */
      champ.addEventListener('input', function () {
        if (champ.hasAttribute('aria-invalid')) controler(champ);
      });
    });

    formulaire.addEventListener('submit', function (e) {
      e.preventDefault();
      var premierInvalide = null;
      champs.forEach(function (champ) {
        if (!controler(champ) && !premierInvalide) premierInvalide = champ;
      });
      if (premierInvalide) {
        premierInvalide.focus();
        return;
      }
      formulaire.hidden = true;
      legende.hidden = true;
      confirmation.hidden = false;
      confirmation.focus();
    });

    confirmation.querySelector('[data-retour]').addEventListener('click', function () {
      formulaire.reset();
      compteur.textContent = '0';
      messageAutre.hidden = true;
      confirmation.hidden = true;
      formulaire.hidden = false;
      legende.hidden = false;
      formulaire.querySelector('#nom').focus();
    });
  }
  /* 5. Carrousel d'avis : piste à défilement horizontal (doigt, souris, clavier, boutons) */
  var avis = document.querySelector('[data-avis]');
  if (avis) {
    var piste = avis.querySelector('.avis__piste');
    var cartes = piste.querySelectorAll('.avis__carte');
    var precedent = avis.querySelector('[data-avis-precedent]');
    var suivant = avis.querySelector('[data-avis-suivant]');
    var courantAvis = avis.querySelector('[data-avis-courant]');
    avis.querySelector('[data-avis-total]').textContent = cartes.length;

    var indexAvis = function () { return Math.round(piste.scrollLeft / piste.clientWidth); };
    var majAvis = function () {
      var i = indexAvis();
      courantAvis.textContent = i + 1;
      precedent.disabled = i <= 0;
      suivant.disabled = i >= cartes.length - 1;
      if (cartes[i]) piste.style.height = cartes[i].offsetHeight + 'px';
    };
    var allerAvis = function (i) {
      piste.scrollTo({ left: i * piste.clientWidth, behavior: mouvementReduit ? 'auto' : 'smooth' });
    };
    precedent.addEventListener('click', function () { allerAvis(indexAvis() - 1); });
    suivant.addEventListener('click', function () { allerAvis(indexAvis() + 1); });
    piste.addEventListener('scroll', function () { window.requestAnimationFrame(majAvis); });
    window.addEventListener('resize', majAvis);
    window.addEventListener('load', majAvis);
    if (cartes.length < 2) avis.querySelector('.avis__commandes').hidden = true;
    majAvis();
  }
  /* 6. Carte du cabinet : Leaflet + OpenStreetMap, chargés seulement à l'approche de la section */
  var carte = document.querySelector('[data-carte]');
  if (carte && 'IntersectionObserver' in window) {
    var base = (document.currentScript || document.querySelector('script[src*="script.js"]')).src.replace(/js\/script\.js.*$/, '');
    var lancerCarte = function () {
      var L = window.L;
      var point = [parseFloat(carte.dataset.lat), parseFloat(carte.dataset.lon)];
      var plan = L.map(carte, {
        center: point, zoom: 17, minZoom: 13, maxZoom: 19,
        scrollWheelZoom: false,            /* la molette fait défiler la page, pas la carte */
        dragging: !L.Browser.mobile,       /* au doigt, la page défile ; « Voir sur la carte » ouvre le plan complet */
        zoomControl: false
      });
      L.control.zoom({ position: 'bottomleft', zoomInTitle: 'Zoomer', zoomOutTitle: 'Dézoomer' }).addTo(plan);
      plan.attributionControl.setPrefix(false);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, detectRetina: true,
        attribution: '© <a href="https://www.openstreetmap.org/copyright">les contributeurs d’OpenStreetMap</a>'
      }).addTo(plan);
      L.marker(point, {
        icon: L.divIcon({ className: 'carte-repere', iconSize: [30, 30], iconAnchor: [15, 36] }),
        alt: carte.dataset.libelle, keyboard: false
      }).addTo(plan).bindTooltip(carte.dataset.libelle, { permanent: true, direction: 'top', offset: [0, -40], className: 'carte-etiquette' });

      /* Sur ordinateur la carte occupe le fond de la section : on place le cabinet
         dans la zone libre, sous le panneau des coordonnées. Sinon, il est centré. */
      var cadrer = function () {
        plan.invalidateSize();
        var c = carte.getBoundingClientRect();
        var infos = document.querySelector('.contact__infos').getBoundingClientRect();
        var cible = [c.width / 2, c.height / 2];
        if (getComputedStyle(carte).position === 'absolute') {
          cible = [infos.left + infos.width / 2 - c.left, infos.bottom - c.top + (c.bottom - infos.bottom) / 2 + 30];
        }
        plan.setView(point, plan.getZoom(), { animate: false });
        plan.panBy([c.width / 2 - cible[0], c.height / 2 - cible[1]], { animate: false });
      };
      cadrer();
      var attente;
      window.addEventListener('resize', function () { clearTimeout(attente); attente = setTimeout(cadrer, 200); });
      carte.classList.add('est-active');
    };
    var veilleCarte = new IntersectionObserver(function (entrees) {
      if (!entrees[0].isIntersecting) return;
      veilleCarte.disconnect();
      var feuille = document.createElement('link');
      feuille.rel = 'stylesheet'; feuille.href = base + 'vendor/leaflet/leaflet.css?v=1.9.4';
      document.head.appendChild(feuille);
      var script = document.createElement('script');
      script.src = base + 'vendor/leaflet/leaflet.js?v=1.9.4';
      script.onload = lancerCarte;
      document.head.appendChild(script);
    }, { rootMargin: '600px 0px' });
    veilleCarte.observe(carte);
  }
})();
