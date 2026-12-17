(function () {
  "use strict";

  /* Mobile menu */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("mainNav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Testimonial carousel (first slide matches the original site) */
  var testimonials = [
    {
      quote: "\u201CEstella Li is the epitome of a nurturing, responsive and thoughtful educator. For the last five years, I have had the pleasure and privilege to collaborate with her as an exceptional math special education teacher, data leader, student advisory leader and trusted member of our school\u2019s Instructional Leadership team.\u201D",
      author: "Christina, NYCDOE Principal"
    },
    {
      quote: "\u201CMs. Li\u2019s overall work ethic and positive impact on student learning makes her an ideal candidate for the Big Apple Award. Ms. Li was a vital part of Zackariya\u2019s learning process. She was very consistent throughout Zackariya\u2019s academic years, specifically during the pandemic. Ms. Li was instrumental in providing a supporting learning environment.\u201D",
      author: "Marquita, Mom to Zackariya"
    },
    {
      quote: "\u201CEstella is simply amazing! My daughter was struggling with Math and losing confidence. Estella was incredibly patient, kind and fun. She helped her understand core concepts and problem solving strategies, building up math skills and restoring her confidence. Estella was not only a tutor but a role model to my daughter. She gave her the foundation to excel in math and science today.\u201D",
      author: "Irene, Mom to Rebecca"
    },
    {
      quote: "\u201CMs. Li is very nice and patient! She is an amazing math teacher, my daughter has learned a lot from her and improved her math skills greatly with her help. Her notes are very organized and easy to learn, my daughter was always eager to attend her classes. I would highly recommend her!\u201D",
      author: "Raymond, Dad to Raina"
    }
  ];
  var qEl = document.querySelector(".testi-quote");
  var aEl = document.querySelector(".testi-author");
  var prevT = document.querySelector(".testi .carousel-arrow.prev");
  var nextT = document.querySelector(".testi .carousel-arrow.next");
  if (qEl && aEl && prevT && nextT) {
    var ti = 0;
    function showT(i) {
      ti = (i + testimonials.length) % testimonials.length;
      qEl.textContent = testimonials[ti].quote;
      aEl.textContent = testimonials[ti].author;
    }
    prevT.addEventListener("click", function () { showT(ti - 1); });
    nextT.addEventListener("click", function () { showT(ti + 1); });
  }

  /* Gallery slideshow — same 20 images, in the same order, as the Wix site */
  var slides = [
    ["img/gallery/01.webp", "Student Thank You Message"],
    ["img/gallery/02.webp", "NYCDOE Principal's Big Apple Award Recommendation Letter"],
    ["img/gallery/03.webp", "Zackariya Mom's Big Apple Award Recommendation Letter"],
    ["img/gallery/04.webp", "Notes from Students"],
    ["img/gallery/05.webp", "Notes from Students"],
    ["img/gallery/06.webp", "Notes from Students"],
    ["img/gallery/07.webp", "Notes from Students"],
    ["img/gallery/08.webp", "Notes from Students"],
    ["img/gallery/09.webp", "Notes from Students"],
    ["img/gallery/10.webp", "Letter from a Student"],
    ["img/gallery/11.webp", "Notes from Students"],
    ["img/gallery/12.webp", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/13.webp", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/14.webp", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/15.webp", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/16.webp", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/17.webp", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/18.webp", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/19.webp", "Student Whiteboard Thank You Notes"],
    ["img/gallery/20.webp", "Appreciation Flowers from Students"]
  ];
  var stage = document.getElementById("galleryStage");
  var gImg = document.getElementById("galleryImg");
  if (stage && gImg) {
    var gTitle = document.getElementById("galleryTitle");
    var gCount = document.getElementById("galleryCount");
    var gi = 0;
    function preload(i) {
      var p = new Image();
      p.src = slides[(i + slides.length) % slides.length][0];
    }
    function showG(i) {
      gi = (i + slides.length) % slides.length;
      gImg.src = slides[gi][0];
      gImg.alt = slides[gi][1];
      if (gTitle) gTitle.textContent = slides[gi][1];
      if (gCount) gCount.textContent = (gi + 1) + "/" + slides.length;
      preload(gi + 1);
      preload(gi - 1);
    }
    var gPrev = stage.querySelector(".gallery-arrow.prev");
    var gNext = stage.querySelector(".gallery-arrow.next");
    if (gPrev) gPrev.addEventListener("click", function () { showG(gi - 1); });
    if (gNext) gNext.addEventListener("click", function () { showG(gi + 1); });

    /* Lightbox */
    var lb = document.getElementById("lightbox");
    var lbImg = document.getElementById("lightboxImg");
    var lbClose = lb ? lb.querySelector(".lb-close") : null;
    function openLb() {
      if (!lb || !lbImg) return;
      lbImg.src = gImg.src;
      lbImg.alt = gImg.alt;
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
    }
    function closeLb() {
      if (!lb) return;
      lb.classList.remove("open");
      document.body.style.overflow = "";
    }
    gImg.addEventListener("click", openLb);
    if (lb) lb.addEventListener("click", closeLb);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLb();
    });
  }

  /* Forms: validate, then send quietly to Estella's inbox via Web3Forms
     (a form-mailbox service for static sites \u2014 see README). The visitor's
     own email app is never opened. If sending fails, show direct contacts
     and keep the visitor's typed details in place. */
  var WEB3FORMS_KEY = "ff82d520-b6d7-474c-8f52-cdaabbed1c9c"; // Estella's free Web3Forms access key (public by design; see README)
  var FORM_ENDPOINT = "https://api.web3forms.com/submit";
  document.querySelectorAll("form.form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".form-note");
      var valid = true;
      form.querySelectorAll("[required]").forEach(function (el) {
        var bad = !el.value.trim() || (el.type === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value));
        el.setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad) valid = false;
      });
      if (!valid) {
        if (note) {
          note.textContent = "Please fill in the required fields marked with *.";
          note.classList.add("show");
        }
        var firstBad = form.querySelector("[aria-invalid='true']");
        if (firstBad) firstBad.focus();
        return;
      }
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      var name = ((data.first_name || "") + " " + (data.last_name || "")).trim();
      var isBooking = form.classList.contains("form-booking");
      var honey = form.querySelector('input[name="botcheck"]');
      var body = new FormData();
      body.append("access_key", WEB3FORMS_KEY);
      body.append("subject", (isBooking ? "Consultation request \u2014 " : "Website message \u2014 ") + name);
      body.append("First name", data.first_name || "");
      body.append("Last name", data.last_name || "");
      body.append("Grade/Level", data.grade_level || "");
      body.append("Subject Area/Focus", data.subject || "");
      body.append("Email", data.email || "");
      body.append("email", data.email || "");
      body.append("Phone", data.phone ? (data.phone_country_code || "+1") + " " + data.phone : "");
      body.append("Preferred days & times", data.preferred_days_times || "");
      body.append("Anything else?", data.anything_else || "");
      if (honey && honey.checked) body.append("botcheck", "on");
      var btn = form.querySelector(".btn-submit");
      var btnText = btn ? btn.textContent : "";
      function restoreBtn() {
        if (btn) { btn.disabled = false; btn.textContent = btnText; }
      }
      function showError() {
        restoreBtn();
        if (note) {
          note.textContent = "Sorry, sending didn't work. Please email estella.guidingstar@gmail.com or call (646) 653\u20133343 \u2014 your details above are still here for you to copy.";
          note.classList.add("show");
        }
      }
      if (btn) { btn.disabled = true; btn.textContent = "Sending\u2026"; }
      if (note) { note.textContent = "Sending\u2026"; note.classList.add("show"); }
      var controller = ("AbortController" in window) ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, 15000) : null;
      // Plain form-encoded post (no pre-flight permission check) with an
      // opaque reply we cannot read; the key itself is verified separately
      // before publishing (see README). A resolved send counts as success;
      // only a network failure lands in catch -> fallback message.
      fetch(FORM_ENDPOINT, {
        method: "POST",
        body: body,
        mode: "no-cors",
        signal: controller ? controller.signal : undefined
      }).then(function () {
        if (timer) clearTimeout(timer);
        restoreBtn();
        if (note) {
          note.textContent = "Thanks, " + (data.first_name || "") + " \u2014 I'll follow up within 24\u201328 hours.";
          note.classList.add("show");
        }
        form.reset();
      }).catch(function () {
        if (timer) clearTimeout(timer);
        showError();
      });
    });
  });
})();
