/* Lunar City Gateway — content and small interactions for its project page (opened from index.html) */
(function(){
  const A = "assets/lunar-city/";
  const img = (f, w, h, alt) => '<img loading="lazy" decoding="async" src="' + A + f + '.webp" width="' + w + '" height="' + h + '" alt="' + alt + '">';
  const fig = (f, w, h, alt, t, p, crop) => '<figure class="c-block">' + (crop ? '<div class="lc-crop">' : "") + img(f, w, h, alt) + (crop ? "</div>" : "") + (t ? "<figcaption><b>" + t + "</b>" + p + "</figcaption>" : "") + "</figure>";
  const PH = [
    ["Phase A", "phase-a", 1239, "Robots only", "Nine landing sites, solar fields, microreactors and charging bays go in before anyone arrives. Digging starts here too."],
    ["Phase B", "phase-b", 1242, "The first crews", "People come in groups of four to six and live near the shaft while the city below is fitted out. Nine more landing sites open."],
    ["Phase C", "phase-c", 1242, "A permanent city", "The last four landing sites sit close to the crater, and the city grows toward 1,000 residents."]
  ];
  const DIG = [
    ["Reach the dome", "One tunnel climbs to where the top of the dome will be. Another runs along the floor to its centre."],
    ["Join the two", "A vertical shaft connects them. From now on, everything that is dug out falls down it."],
    ["Dig the crown", "Robots shape the top of the roof and bolt it as they go. The rock below stays in place as their floor."],
    ["Work outward", "They step down and out in benches that follow the curve of the roof."],
    ["Finish the roof", "The whole roof is carved, bolted and lined while the inside is still solid rock."],
    ["Hollow the core", "With the roof safe, the core is cut away from the inside out, top layers first."],
    ["Clear the last benches", "The rock by the wall comes out, down to the floor, and the wall is bolted."],
    ["Open the tunnels", "Service tunnels break through the wall and get their arches and frames."],
    ["Cut the terraces", "Two steps go into the floor for homes, held by walls of regolith brick."],
    ["Move in", "Homes arrive by rover, and a six-cable hoist lowers them into place."]
  ];
  const KEY = ["Night sky projected onto the dome", "Cupola with a view over the whole cluster", "Shared centre: an inflatable around a rigid core", "Home: 2.5 m rigid base, 3 m inflatable above", "Garden module", "Ring tube that links the homes on each terrace", "Folded module arriving on a rover", "Six-cable hoist", "Dome projectors", "Service tunnel with doors"];
  const pad = n => String(n).padStart(2, "0");
  const html =
  '<div class="lc"><div class="lc-depth" aria-hidden="true"><span><i></i><b id="lcD">0 m</b></span></div>' +

  '<section data-d="0"><div class="lc-head"><h2>Watch the city get built</h2><p>I brought the team’s Rhino models into Blender, made them low-poly and animated the whole build, from the first landing to a cavern switching its lights on.</p></div>' +
  '<iframe class="lc-film" src="https://www.youtube.com/embed/hqcqYOYLgW8" title="SICSA 6401 - Lunar City" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>' +
  '<dl class="lc-stats"><div><dt>people in the finished city</dt><dd>1,000</dd></div><div><dt>caverns, in five rings of six</dt><dd>30</dd></div><div><dt>across each cavern</dt><dd>116 m</dd></div><div><dt>of rock overhead, as a shield</dt><dd>100 m</dd></div></dl></section>' +

  '<section data-d="0"><div class="lc-head"><h2>First, robots land</h2><p>The site is Mons Mouton, near the Moon’s south pole. Everything is arranged around one crater, and landings move closer to it as the ground gets safer.</p></div>' +
  '<div class="lc-tabs" role="group" aria-label="Building phase">' + PH.map((p, i) => '<button data-ph="' + i + '" aria-pressed="' + (i === 0) + '">' + p[0] + "</button>").join("") + '</div>' +
  '<div class="lc-stack" id="lcPh">' + PH.map((p, i) => img(p[1], 2000, p[2], p[0] + " site plan").replace("<img", '<img class="' + (i ? "" : "on") + '"')).join("") + '</div>' +
  '<div class="lc-say"><p id="lcPhT" aria-live="polite"><b>' + PH[0][3] + "</b>" + PH[0][4] + "</p></div>" +
  '<div class="lc-row lc-3">' + fig("pad", 1600, 897, "Landing pad render", "Landing pad", "70 m wide, paved with precast tiles, with a 5 m wall to stop flying dust.", 1) + fig("solar", 1800, 1012, "Solar masts on lunar terrain", "Solar field", "18 masts over 1.1 km. Each stands on four feet that adjust to the ground.", 1) + fig("staging", 1500, 1100, "Robot garage render", "Robot garage", "An arch covered in regolith bags, with a charger beside every bay.", 1) + '</div></section>' +

  '<section data-d="-60"><div class="lc-head"><h2>Two ways down</h2><p>Rovers drive in from the crater floor through the horizontal gateway. Modules and cargo drop straight down the vertical one.</p></div>' +
  '<div class="lc-wide"><div class="lc-draw">' + img("section", 2600, 542, "True-scale section: a sloping tunnel and a vertical shaft both reach the caverns") +
  '<span style="left:20%;top:62%">Horizontal gateway<small>521 m long, 13.9° slope</small></span><span style="left:76%;top:42%">Vertical gateway<small>9 m wide, 140 m deep</small></span><span style="left:91%;top:80%">−171 m<small>First ring</small></span></div></div><p class="lc-m">Swipe the drawing sideways.</p>' +
  '<div class="lc-row lc-2">' + fig("gate-1", 1400, 754, "Covered entrance on the crater floor", "Entrance", "A shell covered in regolith shelters the way in.") + fig("gate-2", 1400, 754, "Spiral road with the roof removed", "Spiral road", "Two-way traffic turns down to twin tunnels.") + fig("gate-3", 1400, 754, "Cutaway at the twin portals", "Twin tunnels", "One in, one out, both lined with interlocking blocks.") + fig("gate-4", 1400, 754, "View from below with cargo bays", "Cargo bays", "Seen from below, the road curves around two bays.") + '</div></section>' +

  '<section data-d="-140"><div class="lc-head"><h2>Carve a cavern from the top down</h2><p>The roof is finished first, so the robots always work under rock that is already bolted. Drag the slider to dig.</p></div>' +
  '<div class="lc-stack" id="lcDig">' + DIG.map((d, i) => img("dig-" + pad(i + 1), 1400, 461, "Step " + (i + 1) + ": " + d[0]).replace("<img", '<img class="' + (i ? "" : "on") + '"')).join("") + '</div>' +
  '<input class="lc-range" id="lcR" type="range" min="1" max="10" value="1" step="1" aria-label="Excavation step">' +
  '<div class="lc-say"><p id="lcDigT" aria-live="polite"><b>1. ' + DIG[0][0] + "</b>" + DIG[0][1] + '</p><div class="lc-step"><button data-dig="-1" disabled>Previous</button><button data-dig="1">Next</button></div></div></section>' +

  '<section data-d="-171"><div class="lc-head"><h2>Live under a projected sky</h2><p>Homes sit on two terraces around a shared centre. The dome above them works as a planetarium, so there is always a sky.</p></div>' +
  '<div class="lc-wide">' + img("cluster-section", 2600, 879, "Section through one cavern with numbered parts") + '</div><p class="lc-m">Swipe the drawing sideways.</p><ol class="lc-key">' + KEY.map(k => "<li>" + k + "</li>").join("") + "</ol>" +
  '<div class="lc-row lc-2 lc-one">' + fig("cavern", 1255, 715, "Render of a filled cavern seen from above", "One full cavern", "Service tunnels join it to its neighbours.", 1) + fig("dome", 1348, 682, "Dome structure over the terraces", "The dome", "Ribs and rings hold the roof above the terraces.", 1) + '</div>' +
  '<div class="lc-row lc-4">' + fig("style-1", 900, 902, "Plan of a full cluster", "Full", "33 homes and 15 gardens.") + fig("style-2", 900, 902, "Plan of a growing cluster", "Growing", "Empty slots wait for homes that come later.") + fig("style-3", 900, 902, "Plan with mixed modules", "Mixed", "Round homes use the same slots.") + fig("style-4", 900, 902, "Plan of a flat-floor cavern", "Flat floor", "No terraces, about 100 slots.") + '</div>' +
  '<div class="lc-row lc-4">' + fig("mod-4", 900, 538, "Folded module", "As delivered", "Folded flat to fit the tunnels.") + fig("mod-1", 900, 538, "Hexagonal home", "Hexagonal home", "The standard home, 7 m across.") + fig("mod-2", 900, 538, "Cylindrical home", "Round home", "Same slot, same door.") + fig("mod-3", 900, 538, "Garden module", "Garden", "The top level grows food.") + '</div></section>' +

  '<section data-d="-171"><div class="lc-head"><h2>Walk around inside</h2><p>The same cavern from up close, from the wireframe in Blender to the finished renders.</p></div>' +
  fig("in-above", 1344, 762, "Render of the whole cavern from above, with homes in rings around a glass-topped centre", "The whole neighbourhood", "Homes stand in rings around the shared centre, with a road for rovers outside.") +
  '<div class="lc-row lc-2 lc-one">' + fig("in-cupola", 1344, 759, "Close view of the cupola with control desks behind its windows", "The cupola", "The control desks look out over the homes.", 1) + fig("in-terrace", 1280, 791, "Homes stacked beside the cut rock edge of a terrace", "The terrace edge", "Homes sit below the cut rock, two levels high.", 1) + '</div>' +
  '<div class="lc-row lc-2 lc-one">' + fig("wire-hub", 800, 441, "Wireframe of the hoist above the homes", "Wireframe", "The hoist and homes as low-poly geometry.") + fig("in-hub", 1335, 736, "Render of the same view, with a red hoist hanging on cables", "Render", "The same view with materials and light.") + fig("wire-cables", 800, 441, "Wireframe of the six-cable hoist under the roof", "Six-cable hoist", "It hangs under the roof and lowers modules into place.") + fig("in-model", 1305, 718, "The cluster in the Blender viewport", "The Blender model", "The full cluster before the final render.") + '</div></section>' +

  '<section data-d="-171"><div class="lc-head"><h2>Then repeat it thirty times</h2><p>Six caverns ring each shaft to the surface. The rings step down with the rock in 10.5 m levels, and there is room for about 1,200 modules.</p></div>' +
  '<figure class="c-block">' + img("city", 2200, 942, "Axonometric view of the whole underground city") + '</figure>' +
  '<div class="lc-row lc-end"><div class="lc-card"><div><h3>It moves on LunaLink</h3><p>The rover that carries people and modules through the city is adapted from LunaLink, an earlier project where I designed the rover.</p></div>' + img("rover", 922, 572, "Pressurised rover") + '<div><button class="lc-go" data-open-project="LunaLink">See LunaLink</button></div></div>' +
  '<div class="lc-card"><h3>Who made it</h3><dl><dt>My part</dt><dd>Asset Development team: low-poly models, the film, and the module and habitat sections of the report</dd><dt>My team</dt><dd>Eshah Arif, Aaron Barket, Charlie Broadbent, Emily Crawley, Ankush Gaharwar, Katie Wavering</dd><dt>With</dt><dd>The Master Planning, ConOps and Logistics teams of SPAC 6401</dd><dt>Supervisors</dt><dd>Vittorio Netti and Corrado Testi, SICSA, University of Houston</dd><dt>Client brief</dt><dd>StellarWorld and OffWorld</dd><dt>Tools</dt><dd>Rhino and Blender. Maps from LROC QuickMap</dd></dl></div></div></section></div>';

  window.CASES = window.CASES || {};
  window.CASES["lunar-city-gateway"] = { heads: ["An underground city on the Moon"], context: "", paras: ["A proposal for a permanent city near the Moon’s south pole. Robots arrive first, open two gateways and carve caverns under 100 m of rock, where about 1,000 people can live."], img: [[A + "poster.webp", 1344, 763]], vid: [], embed: "", html };

  const $ = s => document.querySelector(s);
  function dig(n){
    n = Math.max(1, Math.min(10, n)); const r = $("#lcR"); if (!r) return; r.value = n;
    document.querySelectorAll("#lcDig img").forEach(e => e.loading = "eager");
    document.querySelectorAll("#lcDig img").forEach((e, i) => e.classList.toggle("on", i === n - 1));
    $("#lcDigT").innerHTML = "<b>" + n + ". " + DIG[n - 1][0] + "</b>" + DIG[n - 1][1];
    $('[data-dig="-1"]').disabled = n === 1; $('[data-dig="1"]').disabled = n === 10;
  }
  document.addEventListener("click", e => {
    const p = e.target.closest("[data-ph]"), d = e.target.closest("[data-dig]");
    if (p){
      const i = +p.dataset.ph;
      document.querySelectorAll("[data-ph]").forEach((b, k) => b.setAttribute("aria-pressed", k === i));
      document.querySelectorAll("#lcPh img").forEach((m, k) => { m.loading = "eager"; m.classList.toggle("on", k === i); });
      $("#lcPhT").innerHTML = "<b>" + PH[i][3] + "</b>" + PH[i][4];
    }
    if (d) dig(+$("#lcR").value + +d.dataset.dig);
  });
  document.addEventListener("input", e => { if (e.target.id === "lcR") dig(+e.target.value); });
  /* depth readout follows the scroll between the depths of the sections */
  document.addEventListener("scroll", () => {
    const out = $("#lcD"); if (!out) return;
    const s = [...document.querySelectorAll(".lc section")], mid = innerHeight * 0.45; let d = 0;
    for (let i = 0; i < s.length; i++){
      const t = s[i].getBoundingClientRect().top; if (t > mid) break;
      const a = +s[i].dataset.d, n = s[i + 1]; d = a;
      if (n){ const nt = n.getBoundingClientRect().top, k = Math.max(0, Math.min(1, 1 - (nt - mid) / (innerHeight * 0.6))); d = a + (+n.dataset.d - a) * k; }
    }
    out.textContent = (Math.round(d) < 0 ? "−" + Math.abs(Math.round(d)) : "0") + " m";
  }, { capture: true, passive: true });
})();
