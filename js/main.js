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
    ["img/gallery/01.jpg", "Student Thank You Message"],
    ["img/gallery/02.jpg", "NYCDOE Principal's Big Apple Award Recommendation Letter"],
    ["img/gallery/03.jpg", "Zackariya Mom's Big Apple Award Recommendation Letter"],
    ["img/gallery/04.jpg", "Notes from Students"],
    ["img/gallery/05.jpg", "Notes from Students"],
    ["img/gallery/06.jpg", "Notes from Students"],
    ["img/gallery/07.jpg", "Notes from Students"],
    ["img/gallery/08.jpg", "Notes from Students"],
    ["img/gallery/09.jpg", "Notes from Students"],
    ["img/gallery/10.jpg", "Letter from a Student"],
    ["img/gallery/11.jpg", "Notes from Students"],
    ["img/gallery/12.jpg", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/13.jpg", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/14.jpg", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/15.jpg", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/16.jpg", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/17.jpg", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/18.jpg", "Teacher Thank You Note from Classroom Visit"],
    ["img/gallery/19.jpg", "Student Whiteboard Thank You Notes"],
    ["img/gallery/20.jpg", "Appreciation Flowers from Students"]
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

  /* Forms: validate, then hand off to the visitor's email app addressed to Estella.
     (Static hosting has no server inbox; swap the mailto for a form service endpoint
     later if a silent submission inbox is wanted — see README.) */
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
      var lines = [
        "First name: " + (data.first_name || ""),
        "Last name: " + (data.last_name || ""),
        "Grade/Level: " + (data.grade_level || ""),
        "Subject Area/Focus: " + (data.subject || ""),
        "Email: " + (data.email || ""),
        "Phone: " + (data.phone || ""),
        "Preferred days & times: " + (data.preferred_days_times || ""),
        "Anything else? " + (data.anything_else || "")
      ];
      var subject = encodeURIComponent("Consultation request — " + name);
      var body = encodeURIComponent(lines.join("\n"));
      if (note) {
        note.textContent = "Opening your email app to send this to estella.guidingstar@gmail.com…";
        note.classList.add("show");
      }
      window.location.href = "mailto:estella.guidingstar@gmail.com?subject=" + subject + "&body=" + body;
    });
  });

  /* Plan finder (services page): audience + grade + package -> plan, rate, CTA text.
     CTA href stays the calendar link already in the HTML. */
  var pfTitle = document.getElementById("pf-title");
  if (pfTitle) {
    var RATES = { elementary: 100, middle: 115, high: 135, testprep: 150 };
    var SAVE_PER_SESSION = 10;
    var GRADE_LABEL = {
      elementary: "Elementary (K\u20135)",
      middle: "Middle School (6\u20138)",
      high: "High School (9\u201312)",
      testprep: "Test Prep & AP"
    };
    var FOCUS = {
      struggling: {
        planWord: "Confidence-building plan",
        line: "For a student who is struggling and losing confidence \u2014 patient, warm, and structured lessons that build confidence and a belief in their own potential.",
        topics: {
          elementary: [
            "Number sense & fact fluency \u2014 rebuilt without pressure",
            "Reading math problems step by step, at your child\u2019s pace",
            "Special-education-aligned strategies & anxiety-aware coaching"
          ],
          middle: [
            "Fractions, ratios & pre-algebra gaps filled calmly, one step at a time",
            "IM Grades 6\u20138 topics re-taught at your child\u2019s pace",
            "Homework support with encouragement, not pressure"
          ],
          high: [
            "Algebra 1 & Geometry foundations rebuilt step by step",
            "Regents readiness check \u2014 where to start, what to skip",
            "Study skills + special-education strategies that stick"
          ],
          testprep: [
            "I strengthen the underlying skills first, so test prep builds on concepts the student truly understands",
            "Test-anxiety support with a calm, predictable routine",
            "A realistic score goal with weekly check-ins"
          ]
        }
      },
      keeping: {
        planWord: "School-math support plan",
        line: "For staying on pace with Illustrative Mathematics (IM) \u2014 and getting ahead before gaps grow.",
        topics: {
          elementary: [
            "IM K\u20135: addition & subtraction strategies, place value",
            "Fractions foundations aligned with classroom pacing",
            "Gentle preview of the next unit so class feels familiar"
          ],
          middle: [
            "IM Grades 6\u20138 units aligned with your school\u2019s pacing",
            "Ratios, proportional reasoning & expressions \u2014 checked weekly",
            "Small gaps caught early, before they become big ones"
          ],
          high: [
            "Algebra 1, Geometry & Algebra 2 (IM) alongside school",
            "Preview the next unit before it\u2019s taught in class",
            "Regents-aligned practice woven into regular sessions"
          ],
          testprep: [
            "AP Statistics: concepts behind the formulas, explained clearly",
            "School coursework support with exam-level problem solving",
            "Regular progress checks against AP / Regents benchmarks"
          ]
        }
      },
      exam: {
        planWord: "Exam-prep plan",
        line: "For a target test date \u2014 strategy, timed practice, and the math that actually shows up.",
        topics: {
          elementary: [
            "ISEE / SHSAT-entry foundations: number sense & word problems",
            "Test strategy taught in small, manageable steps",
            "Timed practice that builds stamina without overwhelm"
          ],
          middle: [
            "SHSAT strategy & timed sections, plus ISEE middle-level math",
            "Word problems, ratios & arithmetic fluency under time",
            "Practice tests with a clear plan for the next step"
          ],
          high: [
            "SAT / ACT math strategy: what to solve, what to skip",
            "Algebra & geometry focus for the sections that count most",
            "Timed sections + review of every missed problem type"
          ],
          testprep: [
            "SHSAT \u00b7 SAT \u00b7 ACT \u00b7 ISEE \u00b7 SSAT \u2014 a plan built around your test date",
            "AP Statistics \u00b7 Regents intensives available",
            "Timed practice, full-review sessions & a week-by-week schedule"
          ]
        }
      }
    };

    var pfFocusLine = document.getElementById("pf-focus-line");
    var pfTopics = document.getElementById("pf-topics");
    var pfPriceLabel = document.getElementById("pf-price-label");
    var pfPriceBig = document.getElementById("pf-price-big");
    var pfPriceSub = document.getElementById("pf-price-sub");
    var pfPriceSave = document.getElementById("pf-price-save");
    var pfCta = document.getElementById("pf-cta");
    var pfToggleNote = document.getElementById("pf-toggle-note");
    var pfState = { focus: "struggling", grade: "middle", pack: "single" };

    function pfCtaText() {
      if (pfState.focus !== "exam") return "Book a free 15-min consult";
      if (pfState.grade === "elementary") return "Book a free 15-min ISEE consult";
      if (pfState.grade === "middle") return "Book a free 15-min SHSAT consult";
      if (pfState.grade === "high") return "Book a free 15-min SAT consult";
      return "Book a free 15-min test-prep consult";
    }

    function pfRender() {
      var base = RATES[pfState.grade];
      var isPack = pfState.pack === "ten";
      var perSession = isPack ? base - SAVE_PER_SESSION : base;
      var focus = FOCUS[pfState.focus];
      var gradeLabel = GRADE_LABEL[pfState.grade];

      pfTitle.textContent = focus.planWord + " \u00b7 " + gradeLabel;
      pfFocusLine.textContent = focus.line;
      pfTopics.innerHTML = "";
      focus.topics[pfState.grade].forEach(function (t) {
        var li = document.createElement("li");
        li.textContent = t;
        pfTopics.appendChild(li);
      });

      if (isPack) {
        var total = perSession * 10;
        pfPriceLabel.textContent = "Per session \u00b7 10-session package";
        pfPriceBig.innerHTML = "<sup>$</sup>" + perSession;
        pfPriceSub.innerHTML =
          "10 sessions \u00d7 $" + perSession + " = <strong>$" + total.toLocaleString() + "</strong> total" +
          " <span class=\"finder-was\">$" + (base * 10).toLocaleString() + "</span><br>45-min sessions";
        pfPriceSave.textContent = "$100 saved on the package";
        pfPriceSave.hidden = false;
        pfToggleNote.innerHTML = "Package applied: <strong>save $10/session ($100 total)</strong> \u2014 $" +
          (base * 10).toLocaleString() + " \u2192 $" + total.toLocaleString() + ".";
      } else {
        pfPriceLabel.textContent = "Per 45-min session";
        pfPriceBig.innerHTML = "<sup>$</sup>" + perSession;
        pfPriceSub.textContent = "Single session \u00b7 " + gradeLabel;
        pfPriceSave.hidden = true;
        pfToggleNote.innerHTML = "Start with one session \u2014 no commitment. Switch to a <strong>10-pack and save $10/session ($100 total)</strong> any time.";
      }
      pfCta.textContent = pfCtaText();
    }

    function pfWire(selector, key) {
      var buttons = document.querySelectorAll(selector);
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          pfState[key] = btn.dataset.focus || btn.dataset.grade || btn.dataset.pack;
          buttons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
          btn.setAttribute("aria-pressed", "true");
          pfRender();
        });
      });
    }

    pfWire("[data-focus]", "focus");
    pfWire("[data-grade]", "grade");
    pfWire("[data-pack]", "pack");
    pfRender();
  }
})();
