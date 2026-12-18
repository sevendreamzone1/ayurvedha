(() => {
  "use strict";

  const PANCHAKARMA_DATA = {
    vamana: {
      title: "Vamana (Therapeutic Emesis)",
      sanskrit: "Kapha Dosha Purification",
      description:
        "A physician-monitored elimination therapy designed to clear deep-seated Kapha accumulation from the respiratory tract, sinuses, and upper digestive system following preparatory Snehana and Swedana.",
      indications: ["Chronic sinusitis & allergic rhinitis", "Bronchial congestion & asthma", "Stubborn skin conditions (psoriasis, eczema)", "Metabolic sluggishness"],
      duration: "7 – 10 days (including Purva Karma)",
    },
    virechana: {
      title: "Virechana (Medicated Purgation)",
      sanskrit: "Pitta Dosha Purification",
      description:
        "Gentle, controlled herbal purgation that cleanses the liver, gallbladder, and small intestine—restoring digestive fire (Agni) and cooling systemic inflammatory heat.",
      indications: ["Hyperacidity & liver congestion", "Inflammatory skin disorders", "Chronic migraines & heat-related headaches", "Autoimmune & Pitta imbalances"],
      duration: "7 – 12 days (including preparatory oleation)",
    },
    basti: {
      title: "Basti (Medicated Enema Therapy)",
      sanskrit: "Vata Dosha Purification — Ardha Chikitsa",
      description:
        "Considered half of all Ayurvedic therapeutics, alternating nourishing oil enemas (Anuvasana) and herbal decoction enemas (Niruha) nourish the colon, spine, joints, and nervous system.",
      indications: ["Lumbar spondylosis, sciatica & slip disc", "Osteoarthritis & rheumatoid stiffness", "Neurological fatigue & constipation", "Post-injury neuromuscular recovery"],
      duration: "8, 15, or 30-day structured courses (Yoga / Kala / Karma Basti)",
    },
    nasya: {
      title: "Nasya (Nasal Herbal Administration)",
      sanskrit: "Urdhwanga (Head & Neck) Cleansing",
      description:
        "Warm medicated oils or herbal juices administered into the nasal passages following gentle facial oil massage and steam to clear the cranial sinuses and calm the mind.",
      indications: ["Cervical spondylosis & frozen shoulder", "Migraines, sinusitis & tension headaches", "Sleep disturbances & mental fatigue", "Premature hair fall & sensory vitality"],
      duration: "7 – 14 days",
    },
    raktamokshana: {
      title: "Raktamokshana (Targeted Blood Purification)",
      sanskrit: "Rakta & Pitta Detoxification",
      description:
        "Highly specialized micro-purification performed exclusively by senior Ayurvedic surgeons when localized inflammatory blood toxicity resists conventional therapies.",
      indications: ["Localized chronic eczema & varicose ulcers", "Gouty joint inflammation", "Stubborn dermatological lesions"],
      duration: "Clinical single or staged sessions under physician supervision",
    },
  };

  const TREATMENTS = [
    {
      name: "Pizhichil (Kayasekam)",
      category: "spine",
      badge: "Spine & Joints",
      desc: "Continuous warm streams of medicated herbal oil poured rhythmically over the body with gentle synchronized massage on a wooden Droni.",
      duration: "60 – 75 mins",
      indication: "Arthritis, paralysis recovery, sciatica & fatigue",
    },
    {
      name: "Shirodhara / Takradhara",
      category: "stress",
      badge: "Stress & Sleep",
      desc: "Steady warm stream of medicated sesame oil or medicated buttermilk poured onto the forehead (Ajna Marma) to quiet the nervous system.",
      duration: "45 – 60 mins",
      indication: "Insomnia, anxiety, migraines & hypertension",
    },
    {
      name: "Njavarakizhi (Shashtika Shali)",
      category: "detox",
      badge: "Detox & Rejuvenation",
      desc: "Warm boluses of medicinal Njavara rice cooked in milk and Bala decoction massaged deeply to rebuild muscle tone and joint lubrication.",
      duration: "60 mins",
      indication: "Muscular weakness, degenerative joint wear & anti-aging",
    },
    {
      name: "Kati Vasthi & Greeva Vasthi",
      category: "spine",
      badge: "Spine & Joints",
      desc: "Warm medicated oils retained in a herbal dough reservoir over the lower back or cervical spine to relieve disc compression and stiffness.",
      duration: "45 mins",
      indication: "Slip disc, lumbar pain, cervical spondylosis",
    },
    {
      name: "Elakizhi (Patra Potala Sweda)",
      category: "spine",
      badge: "Spine & Joints",
      desc: "Heated linen bundles packed with fresh medicinal leaves, grated coconut, and lemon dipped in warm oil to reduce deep myofascial stiffness.",
      duration: "45 – 60 mins",
      indication: "Sports injuries, frozen shoulder & joint swelling",
    },
    {
      name: "Udwarthanam",
      category: "skin",
      badge: "Skin & Metabolic",
      desc: "Invigorating upward dry massage using warm herbal powders to stimulate lymphatic drainage, exfoliate skin, and mobilize stubborn fat.",
      duration: "45 mins",
      indication: "Metabolic slowdown, obesity, cellulite & Kapha lethargy",
    },
    {
      name: "Abhyangam & Bashpa Sweda",
      category: "detox",
      badge: "Detox & Rejuvenation",
      desc: "Four-hand synchronized warm oil massage followed by herbal steam chamber therapy to improve circulation and soothe sore tissues.",
      duration: "60 mins",
      indication: "Daily rejuvenation, jet lag & systemic toxin mobilization",
    },
    {
      name: "Netra Tarpana",
      category: "stress",
      badge: "Stress & Sleep",
      desc: "Gentle bathing of the eyes in pure medicated ghee (Triphala Ghrita) inside a soft herbal dough frame to relieve digital strain.",
      duration: "30 mins",
      indication: "Dry eyes, screen fatigue & early optic strain",
    },
    {
      name: "Takradhara & Lepanam",
      category: "skin",
      badge: "Skin & Metabolic",
      desc: "Cooling medicated buttermilk stream paired with targeted herbal pastes to calm inflammatory skin flare-ups and restore barrier balance.",
      duration: "45 – 60 mins",
      indication: "Psoriasis, scalp inflammation & chronic dermatitis",
    },
  ];

  const PACKAGES = [
    {
      name: "7-Day Rejuvenation & Stress Relief",
      duration: "7 Nights · Residential",
      featured: false,
      price: "₹42,000 / ~$510",
      items: [
        "Initial & closing Vaidya Nadi Pariksha consultations",
        "Daily Abhyangam, Shirodhara & Swedana sessions",
        "Fresh Sattvic meals & herbal Kashayam teas",
        "Morning Pranayama & guided meditation",
      ],
    },
    {
      name: "14-Day Spine, Joint & Arthritis Care",
      duration: "14 Nights · Residential",
      featured: true,
      price: "₹84,000 / ~$1,020",
      items: [
        "Dedicated orthopedic Ayurveda protocol (Pizhichil, Kizhi, Vasthi)",
        "Custom Oushadhasala decoctions & external oils",
        "Daily physician progress review + physiotherapy yoga",
        "Heritage AC room + COK airport pickup assistance",
      ],
    },
    {
      name: "21-Day Classical Panchakarma Detox",
      duration: "21 Nights · Full Shodhana",
      featured: false,
      price: "₹1,26,000 / ~$1,520",
      items: [
        "Complete Purva, Pradhana & Paschat Karma cleansing",
        "Doctor-supervised Virechana / Basti / Nasya regimen",
        "Samsarjana Krama restorative diet & Rasayana tonics",
        "Post-discharge 60-day home lifestyle & herb plan",
      ],
    },
  ];

  const DOCTORS = [
    {
      name: "Dr. Raghavan Nambiar",
      creds: "BAMS, MD (Kayachikitsa)",
      role: "Chief Physician · 24 Years Experience",
      bio: "Trained in classical Thrissur Ashtavaidya traditions, specializing in chronic autoimmune disorders, arthritis, and classical Panchakarma protocols.",
      langs: "Malayalam, English, Hindi",
    },
    {
      name: "Dr. Meenakshi Warrier",
      creds: "BAMS, MS (Prasuti & Stri Roga)",
      role: "Senior Physician · Women's Health & Skin",
      bio: "Specializes in hormonal balance (PCOD/PCOS), postnatal Kerala care (Prasava Raksha), and integrative dermatological healing.",
      langs: "Malayalam, English, Tamil",
    },
    {
      name: "Dr. Krishnan Unni",
      creds: "BAMS, PG Dip (Panchakarma)",
      role: "Head of Spine, Sports & Neuro Rehab",
      bio: "Leads inpatient spine care programs using Marma therapy, Kati Vasthi, Njavarakizhi, and restorative therapeutic yoga.",
      langs: "Malayalam, English, German (Basic)",
    },
  ];

  const FAQS = [
    {
      q: "Are all herbal medicines and oils prepared in-house?",
      a: "Yes. Our Oushadhasala pharmacy prepares classical Kashayams, Tailams, Arishtams, and Churnams using wild-crafted and sustainably sourced Kerala herbs following Ashtanga Hridaya formulations.",
    },
    {
      q: "Can I book a residential stay directly without an evaluation?",
      a: "You can reserve dates anytime, and our Vaidya conducts a comprehensive Nadi Pariksha and medical history review (online beforehand or on arrival) before finalizing your exact daily therapies.",
    },
    {
      q: "What diet is served during Panchakarma?",
      a: "We serve freshly cooked warm Sattvic vegetarian Kerala meals customized to your Dosha—free from refined sugar, cold beverages, heavy fried foods, and alcohol to support deep digestive reset.",
    },
    {
      q: "How do international or out-of-state patients reach the hospital?",
      a: "We are located in Thrissur, about 48 km (50 minutes) from Cochin International Airport (COK) and 8 km from Thrissur Railway Station. Airport transfers are arranged on request.",
    },
  ];

  const QUIZ_QUESTIONS = [
    {
      id: "frame",
      prompt: "1. Natural body build & energy style",
      options: [
        { dosha: "vata", label: "Light/lean frame, quick energy bursts, easily fatigued" },
        { dosha: "pitta", label: "Medium athletic build, sharp focus, strong drive" },
        { dosha: "kapha", label: "Solid sturdy frame, steady endurance, calm pace" },
      ],
    },
    {
      id: "digestion",
      prompt: "2. Appetite & digestion pattern",
      options: [
        { dosha: "vata", label: "Variable appetite, occasional bloating or dryness" },
        { dosha: "pitta", label: "Strong sharp hunger, gets irritable if meals are delayed" },
        { dosha: "kapha", label: "Slow steady digestion, feels heavy after rich meals" },
      ],
    },
    {
      id: "sleep",
      prompt: "3. Typical sleep quality",
      options: [
        { dosha: "vata", label: "Light sleeper, racing thoughts at bedtime" },
        { dosha: "pitta", label: "Moderate sleep, wakes feeling warm or alert" },
        { dosha: "kapha", label: "Deep long sleep, groggy if woken early" },
      ],
    },
    {
      id: "climate",
      prompt: "4. Weather & temperature sensitivity",
      options: [
        { dosha: "vata", label: "Dislikes cold, wind & dry weather; cold hands/feet" },
        { dosha: "pitta", label: "Dislikes intense heat & midday sun; sweats easily" },
        { dosha: "kapha", label: "Dislikes damp, cool & humid weather; prone to congestion" },
      ],
    },
    {
      id: "stress",
      prompt: "5. Response under daily stress",
      options: [
        { dosha: "vata", label: "Feels anxious, scattered, or overwhelmed" },
        { dosha: "pitta", label: "Feels impatient, critical, or intense" },
        { dosha: "kapha", label: "Withdraws quietly or feels unmotivated" },
      ],
    },
  ];

  const DOSHA_GUIDANCE = {
    vata: {
      name: "Vata-Predominant (Air & Ether)",
      therapies: "Warm oil Abhyangam, Pizhichil, Shirodhara & nourishing Basti",
      tip: "Favor warm, freshly cooked soupy meals, sesame oil, regular sleep hours, and grounding gentle yoga.",
    },
    pitta: {
      name: "Pitta-Predominant (Fire & Water)",
      therapies: "Takradhara, cooling Virechana, Netra Tarpana & Chandana-infused care",
      tip: "Favor cooling herbs (coriander, fennel, coconut water), moderate workloads, and avoid excess spice or late-night screens.",
    },
    kapha: {
      name: "Kapha-Predominant (Earth & Water)",
      therapies: "Udwarthanam dry herbal massage, Elakizhi, Nasya & Vamana",
      tip: "Favor light warm spiced foods, brisk sunrise Pranayama, dry brushing, and avoiding daytime naps.",
    },
  };

  const quizAnswers = {};

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderPanchakarma(key) {
    const data = PANCHAKARMA_DATA[key];
    if (!data) return;
    document.querySelectorAll(".pk-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.pk === key);
    });
    const indHtml = data.indications.map((i) => `<li>${i}</li>`).join("");
    document.getElementById("pkPanel").innerHTML = `
      <div>
        <span class="badge">${data.sanskrit}</span>
        <h3>${data.title}</h3>
        <p>${data.description}</p>
        <p><strong>Typical Duration:</strong> ${data.duration}</p>
      </div>
      <div class="pk-meta">
        <strong>Primary Clinical Indications:</strong>
        <ul>${indHtml}</ul>
      </div>
    `;
  }

  function renderTreatments(filter = "all") {
    const list = filter === "all" ? TREATMENTS : TREATMENTS.filter((t) => t.category === filter);
    document.getElementById("treatmentsGrid").innerHTML = list
      .map(
        (t) => `
      <article class="card treatment-card">
        <div>
          <span class="badge">${t.badge}</span>
          <h3>${t.name}</h3>
          <p>${t.desc}</p>
        </div>
        <div>
          <div class="treatment-meta">
            <span>Duration: <strong>${t.duration}</strong></span>
          </div>
          <p style="font-size:0.82rem;color:var(--text-muted);margin:8px 0 12px">
            <strong>Ideal for:</strong> ${t.indication}
          </p>
          <a href="#consultation" class="btn btn-outline btn-sm" data-book-treatment="${t.name}">Enquire Therapy</a>
        </div>
      </article>`
      )
      .join("");

    document.querySelectorAll("[data-book-treatment]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const notes = document.getElementById("bkNotes");
        if (notes) notes.value = `Interested in ${btn.dataset.bookTreatment}. `;
      });
    });
  }

  function renderPackages() {
    document.getElementById("packagesGrid").innerHTML = PACKAGES.map(
      (p) => `
      <article class="card package-card ${p.featured ? "featured" : ""}">
        <div>
          <span class="package-duration">${p.duration}</span>
          <h3>${p.name}</h3>
          <div class="package-price">${p.price}</div>
          <ul class="package-list" style="margin-top:12px">
            ${p.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <a href="#consultation" class="btn ${p.featured ? "btn-gold" : "btn-primary"} btn-sm" data-book-pkg="${p.name}">
          Enquire This Package
        </a>
      </article>`
    ).join("");

    document.querySelectorAll("[data-book-pkg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sel = document.getElementById("bkPackage");
        if (sel) {
          for (const opt of sel.options) {
            if (opt.value.includes(btn.dataset.bookPkg.split(" ")[0]) || opt.value === btn.dataset.bookPkg) {
              sel.value = opt.value;
              break;
            }
          }
        }
      });
    });
  }

  function renderDoctors() {
    document.getElementById("doctorsGrid").innerHTML = DOCTORS.map(
      (d) => `
      <article class="card doctor-card">
        <div>
          <span class="doctor-role">${d.role}</span>
          <h3>${d.name}</h3>
          <p style="font-size:0.84rem;font-weight:600;color:var(--text-muted);margin:0 0 10px">${d.creds}</p>
          <p style="font-size:0.9rem;margin:0">${d.bio}</p>
        </div>
        <div>
          <p style="font-size:0.8rem;color:var(--text-muted);margin:0 0 12px"><strong>Languages:</strong> ${d.langs}</p>
          <a href="#consultation" class="btn btn-outline btn-sm" data-book-doc="${d.name}">Book with Doctor</a>
        </div>
      </article>`
    ).join("");

    document.querySelectorAll("[data-book-doc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sel = document.getElementById("bkDoctor");
        if (sel) {
          for (const opt of sel.options) {
            if (opt.value.includes(btn.dataset.bookDoc)) {
              sel.value = opt.value;
              break;
            }
          }
        }
      });
    });
  }

  function renderQuiz() {
    const body = document.getElementById("quizBody");
    const questionsHtml = QUIZ_QUESTIONS.map(
      (q) => `
      <div class="quiz-question">
        <strong>${q.prompt}</strong>
        <div class="quiz-options">
          ${q.options
            .map(
              (o) => `
            <button type="button" class="quiz-opt ${quizAnswers[q.id] === o.dosha ? "selected" : ""}"
              data-qid="${q.id}" data-dosha="${o.dosha}">
              ${o.label}
            </button>`
            )
            .join("")}
        </div>
      </div>`
    ).join("");

    const answeredCount = Object.keys(quizAnswers).length;
    let resultHtml = "";
    if (answeredCount === QUIZ_QUESTIONS.length) {
      const counts = { vata: 0, pitta: 0, kapha: 0 };
      Object.values(quizAnswers).forEach((d) => {
        counts[d] = (counts[d] || 0) + 1;
      });
      const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
      const guide = DOSHA_GUIDANCE[dominant];
      resultHtml = `
        <div class="quiz-result">
          <span class="badge">Preliminary Prakriti Tendency</span>
          <h3 style="font-family:var(--font-serif);font-size:1.6rem;margin:8px 0;color:var(--forest)">${guide.name}</h3>
          <p style="margin:0 0 8px"><strong>Recommended Kerala Therapies:</strong> ${guide.therapies}</p>
          <p style="margin:0 0 14px"><strong>Daily Balance Tip:</strong> ${guide.tip}</p>
          <a href="#consultation" class="btn btn-primary btn-sm" id="quizBookBtn">Discuss Results with a Vaidya</a>
        </div>`;
    } else {
      resultHtml = `<p style="font-size:0.86rem;color:var(--text-muted);margin:0">Answer all 5 questions (${answeredCount}/5 completed) to view your tailored Kerala therapy recommendation.</p>`;
    }

    body.innerHTML = `${questionsHtml}${resultHtml}`;

    body.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        quizAnswers[btn.dataset.qid] = btn.dataset.dosha;
        renderQuiz();
      });
    });

    document.getElementById("quizBookBtn")?.addEventListener("click", () => {
      const notes = document.getElementById("bkNotes");
      const counts = { vata: 0, pitta: 0, kapha: 0 };
      Object.values(quizAnswers).forEach((d) => (counts[d] += 1));
      if (notes) {
        notes.value = `Prakriti self-check: Vata ${counts.vata}, Pitta ${counts.pitta}, Kapha ${counts.kapha}. `;
      }
    });
  }

  function renderFaqs() {
    document.getElementById("faqList").innerHTML = FAQS.map(
      (f, idx) => `
      <div class="faq-item">
        <button type="button" class="faq-q" data-faq="${idx}">
          <span>${f.q}</span>
          <span>+</span>
        </button>
        <div class="faq-a hidden" id="faqA-${idx}">${f.a}</div>
      </div>`
    ).join("");

    document.querySelectorAll("[data-faq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ans = document.getElementById(`faqA-${btn.dataset.faq}`);
        ans.classList.toggle("hidden");
      });
    });
  }

  function initBooking() {
    const form = document.getElementById("bookingForm");
    const confirmBox = document.getElementById("bookingConfirm");

    function buildSummaryText() {
      return (
        `Ayurveda Consultation Request — PranaVeda Hospital\n` +
        `Name: ${document.getElementById("bkName").value.trim()}\n` +
        `Phone: ${document.getElementById("bkPhone").value.trim()}\n` +
        `Email: ${document.getElementById("bkEmail").value.trim()}\n` +
        `Mode: ${document.getElementById("bkMode").value}\n` +
        `Program: ${document.getElementById("bkPackage").value}\n` +
        `Doctor: ${document.getElementById("bkDoctor").value}\n` +
        `Date: ${document.getElementById("bkDate").value || "Flexible"}\n` +
        `Notes: ${document.getElementById("bkNotes").value.trim() || "None"}`
      );
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("bkName").value.trim();
      const mode = document.getElementById("bkMode").value;
      const pkg = document.getElementById("bkPackage").value;
      confirmBox.innerHTML = `
        <strong>Thank you, ${escHtml(name)}!</strong> Your request for <em>${escHtml(pkg)}</em> (${escHtml(mode)}) has been prepared.
        Since this site is hosted statically on GitHub Pages, click <strong>Send via WhatsApp</strong> or email
        <a href="mailto:care@pranaveda-ayurveda.example?subject=${encodeURIComponent("Consultation Request - " + name)}&body=${encodeURIComponent(buildSummaryText())}" style="text-decoration:underline;font-weight:600">care@pranaveda-ayurveda.example</a>
        to transmit your details directly to the hospital desk.
      `;
      confirmBox.classList.remove("hidden");
    });

    document.getElementById("whatsappBtn").addEventListener("click", () => {
      const msg = buildSummaryText();
      window.open(`https://wa.me/914872400108?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });
  }

  function initLightbox() {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightboxImg");
    const cap = document.getElementById("lightboxCaption");

    document.querySelectorAll(".lightbox-trigger").forEach((el) => {
      el.addEventListener("click", () => {
        img.src = el.dataset.img;
        img.alt = el.dataset.caption || "";
        cap.textContent = el.dataset.caption || "";
        lb.classList.remove("hidden");
      });
    });

    document.getElementById("lightboxClose").addEventListener("click", () => lb.classList.add("hidden"));
    lb.addEventListener("click", (e) => {
      if (e.target === lb) lb.classList.add("hidden");
    });
  }

  function initNav() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => nav.classList.remove("open"));
    });
  }

  function init() {
    initNav();
    renderPanchakarma("vamana");
    document.querySelectorAll(".pk-tab").forEach((btn) => {
      btn.addEventListener("click", () => renderPanchakarma(btn.dataset.pk));
    });

    renderTreatments("all");
    document.querySelectorAll("#treatmentFilters .chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#treatmentFilters .chip").forEach((c) => c.classList.remove("active"));
        btn.classList.add("active");
        renderTreatments(btn.dataset.cat);
      });
    });

    renderPackages();
    renderDoctors();
    renderQuiz();
    renderFaqs();
    initBooking();
    initLightbox();
  }

  init();
})();
