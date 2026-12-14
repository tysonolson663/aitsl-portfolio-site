(function () {
  "use strict";
  var P = window.PORTFOLIO;
  if (!P) return;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "html") node.innerHTML = attrs[k];
      else if (k === "class") node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  var DOC_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/></svg>';

  // Hero
  document.getElementById("teacher-name").textContent = P.teacher;
  document.getElementById("teacher-role").innerHTML = "";
  document.getElementById("teacher-role").appendChild(document.createTextNode(P.role + ", " + P.school));
  document.getElementById("context-text").textContent = P.context;
  var folder = document.getElementById("folder-link");
  if (P.evidenceFolder) folder.href = P.evidenceFolder; else folder.remove();
  document.getElementById("footer-text").textContent =
    P.teacher + ", " + P.stage + ". Australian Professional Standards for Teachers © AITSL.";

  var domainOf = {};
  P.domains.forEach(function (d) { d.standards.forEach(function (n) { domainOf[n] = d.name; }); });

  // Nav
  var nav = document.getElementById("nav");
  var SHORT = { 1: "Students and learning", 2: "Content", 3: "Planning and teaching", 4: "Safe environments", 5: "Assessment", 6: "Professional learning", 7: "Engagement" };
  P.standards.forEach(function (s) {
    nav.appendChild(el("a", { href: "#standard-" + s.number, "data-std": String(s.number) }, [
      el("b", { text: String(s.number) }), el("span", { text: SHORT[s.number] || s.title })
    ]));
  });

  // Lightbox
  var lbItems = [], lbIndex = 0, lastFocus = null;
  var lb = document.getElementById("lightbox");
  function openLb(items, i) {
    lbItems = items; lbIndex = i; lastFocus = document.activeElement;
    lb.hidden = false; document.body.style.overflow = "hidden";
    renderLb(); document.getElementById("lb-close").focus();
  }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  function renderLb() {
    var it = lbItems[lbIndex];
    document.getElementById("lb-code").textContent = it.code;
    document.getElementById("lb-title").textContent = it.title;
    var img = document.getElementById("lb-img");
    img.src = it.image; img.alt = "Preview of " + it.title;
    document.getElementById("lb-prev").hidden = lbItems.length < 2;
    document.getElementById("lb-next").hidden = lbItems.length < 2;
    var foot = document.getElementById("lb-foot");
    foot.innerHTML = "";
    if (it.link) {
      foot.appendChild(el("a", { class: "btn", href: it.link, target: "_blank", rel: "noopener", text: "Open the full document" }));
      foot.appendChild(el("span", { text: "Opens in Google Drive. Department for Education sign-in required." }));
    } else {
      foot.appendChild(el("span", { text: "The full document is available on request." }));
    }
  }
  document.getElementById("lb-close").addEventListener("click", closeLb);
  document.getElementById("lb-prev").addEventListener("click", function () { lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length; renderLb(); });
  document.getElementById("lb-next").addEventListener("click", function () { lbIndex = (lbIndex + 1) % lbItems.length; renderLb(); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") document.getElementById("lb-prev").click();
    if (e.key === "ArrowRight") document.getElementById("lb-next").click();
  });

  // Standards
  var root = document.getElementById("standards");
  P.standards.forEach(function (s) {
    var sec = el("section", { class: "standard", id: "standard-" + s.number, "aria-labelledby": "std-" + s.number });
    sec.appendChild(el("div", { class: "standard__side" }, [
      el("div", { class: "standard__sticky" }, [
        el("div", { class: "standard__num", text: String(s.number), "aria-hidden": "true" }),
        el("div", null, [
          el("p", { class: "standard__domain", text: (domainOf[s.number] || "") + ", Standard " + s.number }),
          el("h2", { class: "standard__title", id: "std-" + s.number, text: s.title })
        ])
      ])
    ]));

    var list = el("div", { class: "standard__list" });
    s.focusAreas.forEach(function (f) {
      var empty = !f.writeUp;
      var noEv = !f.evidence || !f.evidence.length;
      var art = el("article", { class: "focus" + (empty ? " focus--empty" : ""), id: "fa-" + f.code.replace(".", "-") });
      art.appendChild(el("div", { class: "focus__head" }, [
        el("span", { class: "focus__code", text: f.code }),
        el("h3", { class: "focus__title", text: f.title })
      ]));
      var body = el("div", { class: "focus__body" });
      if (f.descriptor) body.appendChild(el("p", { class: "focus__desc", text: f.descriptor }));
      body.appendChild(el("p", { class: "focus__text", text: empty ? "Evidence for this focus area is being prepared." : f.writeUp }));

      if (!empty && !noEv) {
        var items = f.evidence.map(function (e) { return { code: f.code, title: e.title, link: e.link, image: e.image }; });
        var withImg = items.filter(function (x) { return x.image; });
        var strip = el("div", { class: "strip" });
        items.forEach(function (it) {
          var frame = el("div", { class: "ev__frame" }, [
            it.image ? el("img", { src: it.image, alt: "", loading: "lazy" }) : el("span", { html: DOC_ICON })
          ]);
          var meta = [el("span", { class: "ev__title", text: it.title }),
            el("span", { class: "ev__open", text: it.image ? "Preview" + (it.link ? " and open" : "") : (it.link ? "Open the document" : "Available on request") })];
          var node;
          if (it.image) {
            node = el("button", { class: "ev", type: "button", "aria-label": "Preview " + it.title }, [frame].concat(meta));
            node.addEventListener("click", function () { openLb(withImg, withImg.indexOf(it)); });
          } else if (it.link) {
            node = el("a", { class: "ev", href: it.link, target: "_blank", rel: "noopener" }, [frame].concat(meta));
          } else {
            node = el("div", { class: "ev ev--static" }, [frame].concat(meta));
          }
          strip.appendChild(node);
        });
        body.appendChild(strip);
      }
      art.appendChild(body);
      list.appendChild(art);
    });
    sec.appendChild(list);
    root.appendChild(sec);
  });

  // Current standard in the nav
  if ("IntersectionObserver" in window) {
    var links = nav.querySelectorAll("a");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var n = en.target.id.replace("standard-", "");
        links.forEach(function (l) {
          var on = l.getAttribute("data-std") === n;
          l.classList.toggle("active", on);
          if (on && window.innerWidth < 900) nav.scrollLeft = l.offsetLeft - 16;
        });
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    document.querySelectorAll(".standard").forEach(function (s) { io.observe(s); });
  }
})();
