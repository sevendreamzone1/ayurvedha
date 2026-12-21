(() => {
  "use strict";

  const SERVICES = [
    {
      id: "prasavaraksha-recovery",
      badge: "Maternal Recovery",
      title: "Postnatal Recovery Therapy (Prasavaraksha)",
      image: "assets/images/prasavaraksha-care.jpg",
      alt: "Prasavaraksha postnatal herbal preparations and Vethukuli vessel",
      shortDesc:
        "Comprehensive postpartum rejuvenation combining medicated herbal baths (Vethukuli), nourishing oil therapies, and classical tonics to rebuild maternal strength, balance hormones, and support deep physical and emotional recovery.",
      details: [
        "Physician-guided Vethukuli (medicated herbal leaf bath) schedules tailored to normal or C-section recovery timelines.",
        "Restorative Abhyanga oil applications, gentle abdominal binding, and classical Lehyam / Kashayam regimens.",
        "Supportive emotional well-being check-ins to help mothers navigate postpartum exhaustion, sleep disruption, and mood transitions.",
      ],
      enquiryType: "Postnatal Care - Prasavaraksha",
    },
    {
      id: "prenatal-care",
      badge: "Garbhini Paricharya",
      title: "Prenatal Ayurvedic Care",
      image: "assets/images/prenatal-care.jpg",
      alt: "Warm Ayurvedic herbs, sesame oil, and linen in calm prenatal consultation sanctuary",
      shortDesc:
        "Gentle, trimester-tailored Garbhini Paricharya protocols designed to nurture expectant mothers, ease physical discomfort, calm emotional stress, and foster healthy maternal and fetal vitality.",
      details: [
        "Month-by-month dietary, lifestyle, and classical herbal nutrition guidance reviewed by senior Ayurveda physicians.",
        "Gentle external supportive care for lower-back strain, pedal edema, disturbed sleep, and pregnancy-related anxiety.",
        "Coordinated safely alongside your ongoing obstetric records, scans, and modern antenatal check-ups.",
      ],
      enquiryType: "Ayur Care OPD",
    },
    {
      id: "pain-musculoskeletal",
      badge: "Spine & Joint Care",
      title: "Pain & Musculoskeletal Management",
      image: "assets/images/podikizhi-elakizhi.jpg",
      alt: "Warm herbal bolus and medicated oil therapies for joint and spine care",
      shortDesc:
        "Precision Ayurvedic therapies, warm herbal bolus applications, and medicated oils formulated to relieve chronic back and neck pain, joint stiffness, arthritis, and deep-seated muscular tension.",
      details: [
        "Structured localized procedures including Kati Basti, Greeva Basti, Janu Basti, Podikizhi, and Elakizhi.",
        "Targeted care for lumbar/cervical spondylosis, sciatica, frozen shoulder, osteoarthritis, and postural strain.",
        "Focused on improving functional mobility, reducing recurring inflammation, and strengthening supporting musculature.",
      ],
      enquiryType: "Ayur Care OPD",
    },
    {
      id: "panchakarma-detox",
      badge: "Classical Shodhana",
      title: "Panchakarma Detox & Rejuvenation",
      image: "assets/images/njavarakizhi.jpg",
      alt: "Njavarakizhi and classical Panchakarma herbal decoction preparation",
      shortDesc:
        "Physician-supervised systemic purification (Shodhana) and cellular renewal therapies that clear deep metabolic toxins, strengthen natural immunity, and restore lasting physical vitality.",
      details: [
        "Complete three-stage protocol: Purvakarma (Snehapaanam & Swedana), Pradhanakarma (Vamana, Virechana, Vasti, Nasya, Raktamokshana), and Paschatkarma.",
        "Customized duration based on Prakriti, Agni (digestive strength), clinical diagnosis, and seasonal suitability.",
        "Includes structured post-therapy dietary guidelines (Samsarjana Krama) and immunomodulatory Rasayana care.",
      ],
      enquiryType: "Panchakarma",
    },
    {
      id: "stress-sleep-mind",
      badge: "Mind-Body Therapy",
      title: "Stress, Sleep & Mind Wellness",
      image: "assets/images/panchakarma-shirodhara.jpg",
      alt: "Classical wooden Droni and brass Shirodhara vessel in serene therapy suite",
      shortDesc:
        "Soothing neuro-calming therapies—such as Shirodhara and Takradhara—paired with confidential psychological counseling to quiet anxiety, restore restful sleep, and cultivate emotional resilience.",
      details: [
        "Integrates classical Murdha Taila therapies (Shirodhara, Takradhara, Shiropichu) with structured psychotherapy and family counseling.",
        "Confidential 1-on-1 counseling with Dr. Parvathi E (BAMS, M.Sc. Counselling & Family Therapy) addressing burnout, grief, panic, and marital stress.",
        "Practical sleep-hygiene restructuring (Nidra) and breath-mind grounding techniques without stigma.",
      ],
      enquiryType: "Psychotherapy & Counseling",
    },
    {
      id: "skincare-radiance",
      badge: "Botanical Care",
      title: "Ayurvedic Skincare & Natural Radiance",
      image: "assets/images/skincare-radiance.jpg",
      alt: "Botanical sandalwood, kumkumadi, and rose herbal skincare preparation",
      shortDesc:
        "Botanical facials, herbal Lepanam packs, and internal blood-purifying formulations crafted from pure herbs to nourish skin tissues, address blemishes, and awaken a healthy, natural glow.",
      details: [
        "Prakriti-matched Mukhalepam herbal masks, Kumkumadi oil rituals, and classical botanical formulations.",
        "Root-cause dermatological evaluation addressing acne, uneven tone, premature dryness, and scalp hair fall.",
        "Free from harsh bleaching agents; focused on internal Rakta Shodhana and gentle external nourishment.",
      ],
      enquiryType: "Ayur Care OPD",
    },
  ];

  const TREATMENTS = [
    {
      id: "podikizhi",
      category: "Classical Swedana Therapy",
      title: "Podikizhi & Elakizhi",
      image: "assets/images/podikizhi-elakizhi.jpg",
      alt: "Podikizhi and Elakizhi herbal bolus therapy setup",
      shortDesc:
        "Herbal powder and fresh medicinal leaf bolus therapies alleviating joint stiffness, arthritis, muscular spasms, and inflammation.",
      details: [
        "Podikizhi uses fine medicated herbal powders (Choorna) warmed in therapeutic oils to ease deep stiffness and fluid accumulation.",
        "Elakizhi utilizes heated fresh medicinal leaf poultices (Patra Potala) ideal for Vata-induced neuromuscular pain and sports strain.",
        "Duration, temperature, and medicated oil base are selected daily under physician supervision.",
      ],
      enquiryType: "Ayur Care OPD",
    },
    {
      id: "njavarakizhi",
      category: "Brumhana & Neuromuscular Care",
      title: "Njavarakizhi",
      image: "assets/images/njavarakizhi.jpg",
      alt: "Njavarakizhi medicated rice bolus preparation",
      shortDesc:
        "Nourishing medicated rice bolus rejuvenation for neuromuscular strength, joint health, and tissue vitality.",
      details: [
        "Prepared fresh with medicinal Njavara rice cooked in Bala root decoction and herbalized milk.",
        "Synchronized rhythmic application restores tissue nourishment, joint lubrication, and muscular stamina.",
        "Recommended in chronic degenerative conditions, recovery weakness, and preventive Rasayana programs.",
      ],
      enquiryType: "Panchakarma",
    },
    {
      id: "shirodhara",
      category: "Neurological & Mental Equilibrium",
      title: "Shirodhara & Takradhara",
      image: "assets/images/panchakarma-shirodhara.jpg",
      alt: "Shirodhara therapy room with brass dhara vessel and wooden droni",
      shortDesc:
        "Continuous stream of warm medicated oil or buttermilk on the forehead to calm the nervous system, improve sleep, and relieve mental fatigue.",
      details: [
        "Shirodhara uses warm herbalized Taila or Kwatha tailored to Prana Vata and Sadhaka Pitta balance.",
        "Takradhara employs cool, herb-infused medicated buttermilk beneficial for stress, migraines, insomnia, and scalp sensitivity.",
        "Commonly paired with confidential Sattvavajaya psychotherapy sessions for sustained emotional clarity.",
      ],
      enquiryType: "Psychotherapy & Counseling",
    },
    {
      id: "prasavaraksha",
      category: "Postnatal Maternal Wellness",
      title: "Prasavaraksha Protocols",
      image: "assets/images/prasavaraksha-care.jpg",
      alt: "Prasavaraksha postnatal herbal preparations and Vethukuli vessel",
      shortDesc:
        "Specialized postnatal herbal baths, abdominal binding, nourishing oil therapies, and restorative Lehyam regimens.",
      details: [
        "Authentic Vethukuli medicated bath waters boiled with carefully sourced classical roots and leaves.",
        "Gentle maternal body massages, abdominal support wrapping, and customized internal Lehyam / Kashayam support.",
        "Includes postpartum emotional check-ins with Dr. Parvathi E and female physician continuity with Dr. Anju T V.",
      ],
      enquiryType: "Postnatal Care - Prasavaraksha",
    },
  ];

  const CONDITIONS = {
    spine: {
      eyebrow: "Musculoskeletal & Orthopedic Care",
      title: "Spine, Joint & Musculoskeletal Care",
      desc: "Targeted classical Ayurveda protocols addressing cervical and lumbar spondylosis, sciatica, osteoarthritis, frozen shoulder, and repetitive muscular aches without masking symptoms.",
      points: [
        "Kati Basti, Greeva Basti & Janu Basti warm medicated oil retention therapies",
        "Choorna Swedana (Podikizhi), Patra Potala (Elakizhi) & Pizhichil",
        "Degenerative joint nourishment with Njavarakizhi & internal anti-inflammatory formulations",
      ],
      protocols: "7 to 21 Day Physician-Guided Care · OPD & Therapy Suites",
      doctor: "Dr. Vijayakumaran M V & Clinical Team",
    },
    neuro: {
      eyebrow: "Mind-Body & Nervous System",
      title: "Neurological & Mind-Body Care",
      desc: "Integrative management for tension migraines, chronic insomnia, anxiety, burnout, panic episodes, and nervous exhaustion combining classical neuro-calming therapies with confidential psychotherapy.",
      points: [
        "Shirodhara, Takradhara, Shiropichu & Thalapothichil herbal head packs",
        "Confidential Sattvavajaya Chikitsa, individual, marital & family counseling",
        "Restorative sleep structuring and autonomic nervous system regulation",
      ],
      protocols: "Private Counseling + Scheduled Neuro-Calming Sessions",
      doctor: "Dr. Parvathi E (Senior Physician & Counselor)",
    },
    women: {
      eyebrow: "Maternal & Hormonal Balance",
      title: "Women’s Health, Fertility & Postnatal Care",
      desc: "Holistic, compassionate care across every phase of womanhood—from PCOS/PCOD and menstrual regularity to prenatal nurturing (Garbhini Paricharya), Prasavaraksha, and perimenopausal transitions.",
      points: [
        "Hormonal and ovulatory cycle regulation via internal Kashayams & dietary timing",
        "Trimester-wise Prenatal wellness & comprehensive 42-day Postnatal Prasavaraksha",
        "Coordinated emotional care for perimenopausal mood and postpartum recovery",
      ],
      protocols: "Female Physician Consultations · Integrated Maternal Wellness",
      doctor: "Dr. Anju T V & Dr. Parvathi E",
    },
    digestive: {
      eyebrow: "Agni & Gut Equilibrium",
      title: "Digestive & Metabolic Balance",
      desc: "Root-cause correction for chronic hyperacidity, bloating, IBS, sluggish metabolism, fatty liver tendencies, and lifestyle metabolic strain through classical Agni restoration and gentle purification.",
      points: [
        "Deepana & Pachana internal formulations calibrated to bowel & appetite patterns",
        "Classical Virechana & Vasti purification when indicated after evaluation",
        "Practical everyday Pathya-Apathya nutrition guidance suited to home kitchens",
      ],
      protocols: "Prakriti & Agni Assessment + Phased Internal Regimen",
      doctor: "Ayurvaryam Clinical Physicians",
    },
    respiratory: {
      eyebrow: "Pranavaha & Immune Resilience",
      title: "Respiratory, ENT & Seasonal Immunity",
      desc: "Preventive and restorative protocols for recurrent sinusitis, allergic rhinitis, seasonal wheezing, throat sensitivity, and lowered upper-respiratory resilience.",
      points: [
        "Classical Nasya Karma & gentle Dhoomapana guided by physician evaluation",
        "Upper-airway clearing herbal decoctions and seasonal Ritucharya regimens",
        "On-call modern medicine physician safety support for acute respiratory overlap",
      ],
      protocols: "ENT & Sinus Care · Seasonal Immunity Programs",
      doctor: "Ayurvaryam Clinical Physicians + On-Call Support",
    },
    dermatology: {
      eyebrow: "Twak & Kesha Wellness",
      title: "Dermatology & Trichology",
      desc: "Natural root-cause management for chronic eczema, psoriasis, recurring acne, pigmentation, premature hair fall, and scalp dryness via internal purification and bespoke herbal applications.",
      points: [
        "Gentle Rakta Shodhana internal formulations & Virechana detox pathways",
        "Herbal Lepanam pastes, Kumkumadi skincare & medicated Thailam scalp care",
        "Dietary trigger review addressing gut-skin inflammation links",
      ],
      protocols: "Internal Blood-Purifying + Pure Botanical Topical Care",
      doctor: "Dr. Anju T V & Senior Physician Review",
    },
  };

  const GALLERY_ITEMS = [
    {
      group: "reception",
      tag: "Reception",
      caption: "Warm Plaster-Ivory Reception & Waiting Lounge",
      src: "assets/images/reception-arch.jpg",
    },
    {
      group: "reception",
      tag: "Reception",
      caption: "Physician Clinical Consultation Suite",
      src: "assets/images/vaidya-consultation.jpg",
    },
    {
      group: "reception",
      tag: "Reception",
      caption: "Confidential Psychotherapy & Counseling Suite",
      src: "assets/images/counseling-room.jpg",
    },
    {
      group: "chikitsa",
      tag: "Chikitsa",
      caption: "Classical Wooden Droni & Shirodhara Suite",
      src: "assets/images/panchakarma-shirodhara.jpg",
    },
    {
      group: "chikitsa",
      tag: "Chikitsa",
      caption: "Podikizhi & Elakizhi Herbal Bolus Setup",
      src: "assets/images/podikizhi-elakizhi.jpg",
    },
    {
      group: "chikitsa",
      tag: "Chikitsa",
      caption: "Prasavaraksha Postnatal Care & Vethukuli Preparations",
      src: "assets/images/prasavaraksha-care.jpg",
    },
    {
      group: "chikitsa",
      tag: "Chikitsa",
      caption: "Prenatal & Botanical Comfort Suite",
      src: "assets/images/prenatal-care.jpg",
    },
    {
      group: "dispensary",
      tag: "Dispensary",
      caption: "45+ Years Trusted Ayurvedic & Modern Dispensary",
      src: "assets/images/herbal-apothecary.jpg",
    },
    {
      group: "dispensary",
      tag: "Dispensary",
      caption: "Fresh Njavarakizhi & Classical Herbal Decoction Prep",
      src: "assets/images/njavarakizhi.jpg",
    },
    {
      group: "dispensary",
      tag: "Dispensary",
      caption: "Pure Botanical Skincare & Herbal Formulations",
      src: "assets/images/skincare-radiance.jpg",
    },
    {
      group: "reception",
      tag: "Sanctuary",
      caption: "Serene Courtyard & Botanical Sanctuary",
      src: "assets/images/hero-courtyard.jpg",
    },
  ];

  const BLOG_POSTS = [
    {
      id: "prasavaraksha-42-days",
      categories: ["postnatal", "dinacharya"],
      categoryLabel: "Postnatal & Maternal Care",
      readTime: "5 min read",
      title: "Understanding Prasavaraksha: Why the First 42 Days Shape Lifelong Maternal Health",
      image: "assets/images/prasavaraksha-care.jpg",
      alt: "Prasavaraksha postnatal bath vessel and herbal tonics",
      excerpt:
        "How structured herbal baths (Vethukuli), warm Abhyanga oils, gentle Dinacharya rest, and emotional reassurance rebuild maternal strength after childbirth.",
      paragraphs: [
        "In classical Ayurveda, the immediate six-week window following childbirth—known as Sutika Kala—is considered a deeply formative period for a mother’s musculoskeletal stability, hormonal balance, and immune strength.",
        "Traditional Prasavaraksha weaves together daily restorative touch, medicated herbal leaf baths (Vethukuli), nourishing Lehyams, and easily digestible spices that pacify elevated Vata without straining postpartum digestion.",
        "Equally essential is a mother’s emotional landscape. At Ayurvaryam, maternal care pairs physical recovery therapies under Dr. Anju T V and our clinical team with compassionate emotional check-ins from Dr. Parvathi E, supporting mothers through sleep deprivation and early parenthood transitions.",
      ],
      enquiryType: "Postnatal Care - Prasavaraksha",
    },
    {
      id: "sattvavajaya-psychotherapy",
      categories: ["mind"],
      categoryLabel: "Mind & Psychotherapy",
      readTime: "4 min read",
      title: "Sattvavajaya & Modern Psychotherapy: Bridging Classical Mind-Body Wisdom",
      image: "assets/images/counseling-room.jpg",
      alt: "Private psychotherapy and counseling consultation room",
      excerpt:
        "Exploring how evidence-informed counseling, family therapy, and calming neurological therapies work together to address anxiety, burnout, and insomnia.",
      paragraphs: [
        "Ayurvedic classics describe health not merely as physical equilibrium of Dosha and Agni, but as Prasanna Atma Indriya Manah—a serene clarity of spirit, senses, and mind. Alongside herbal care and Panchakarma, the Charaka Samhita places special emphasis on Sattvavajaya Chikitsa, the gentle disciplining and stabilization of thought.",
        "In contemporary practice at Ayurvaryam, this classical framework connects naturally with structured psychological counseling and family therapy. When chronic stress manifests physically as tension headaches, gut irregularity, or sleeplessness, talking therapy alone or oil therapy alone often tells only half the story.",
        "Our private counseling suite provides strictly confidential individual, marital, and family guidance, thoughtfully coordinated—with patient consent—alongside neuro-calming therapies such as Shirodhara and Takradhara.",
      ],
      enquiryType: "Psychotherapy & Counseling",
    },
    {
      id: "seasonal-panchakarma-ritucharya",
      categories: ["panchakarma", "dinacharya"],
      categoryLabel: "Classical Panchakarma · Dinacharya",
      readTime: "5 min read",
      title: "Seasonal Panchakarma (Ritucharya) & Daily Dinacharya: Preparing for Climate Shifts",
      image: "assets/images/panchakarma-shirodhara.jpg",
      alt: "Traditional Panchakarma suite prepared for seasonal detoxification",
      excerpt:
        "Why monsoon humidity and seasonal transitions amplify Vata and Pitta imbalances, and how tailored Dinacharya plus physician-supervised Shodhana restore resilience.",
      paragraphs: [
        "Changes in temperature, monsoon humidity, and daily light patterns directly influence digestive fire (Agni) and systemic Dosha balance. During heavy rains and sharp climate transitions, latent joint stiffness, sinus congestion, and fatigue frequently surface.",
        "Classical Ritucharya recommends proactive seasonal Panchakarma—such as medicated Virechana, Basti, or gentle Nasya—supported by simple daily Dinacharya habits: warm water hydration, timely evening meals, Abhyanga oil self-care, and unhurried sleep wind-down.",
        "Before recommending any cleansing procedure at Ayurvaryam, our senior physicians evaluate individual constitution, current lab reports, and strength levels so purification remains safe, nourishing, and restorative.",
      ],
      enquiryType: "Panchakarma",
    },
  ];

  const FAQ_ITEMS = [
    {
      q: "What happens during my first Ayurvedic and mind-body consultation?",
      a: "Your initial consultation lasts 30–45 minutes with our senior physicians. We review your detailed health history, lifestyle, sleep, digestion, current medications, and Prakriti constitution before designing a clear clinical and therapy plan.",
    },
    {
      q: "How do I prepare for Panchakarma or therapeutic oil treatments?",
      a: "For routine single-session therapies like Abhyanga or Shirodhara, eat a light meal at least 90 minutes prior and wear comfortable clothing. For multi-day Shodhana, our physicians provide step-by-step Purvakarma preparation instructions.",
    },
    {
      q: "When can a new mother begin Postnatal Care (Prasavaraksha) after delivery?",
      a: "Following a normal delivery, gentle external postnatal care typically begins around day 7 to day 14 once cleared by your obstetrician. After a C-section, medicated baths and abdominal therapies are safely phased in after surgical healing.",
    },
    {
      q: "Are psychological counseling sessions completely confidential?",
      a: "Yes. Psychotherapy and family counseling sessions led by Dr. Parvathi E are held in a dedicated, sound-private consultation suite by prior appointment. All discussions remain strictly confidential.",
    },
    {
      q: "What should I bring to my first appointment (reports, prescriptions, scans)?",
      a: "Please bring recent blood work, MRI/X-ray imaging summaries, maternity discharge cards (for postnatal care), and any ongoing medication lists so our team—including our on-call modern medicine physician when needed—can coordinate care safely.",
    },
    {
      q: "Are classical Ayurvedic medicines available on-site at your dispensary?",
      a: "Yes. Ayurvaryam houses an integrated dispensary backed by over 45 years of pharmaceutical and healthcare trust, stocking authentic classical formulations alongside licensed modern medicines.",
    },
  ];

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Header Scroll State, Mobile Toggle & Dropdown */
  function initNav() {
    const header = document.getElementById("siteHeader");
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");
    const dropdown = document.getElementById("treatmentsDropdown");
    const trigger = dropdown?.querySelector(".nav-dropdown-trigger");

    window.addEventListener(
      "scroll",
      () => {
        header?.classList.toggle("scrolled", window.scrollY > 36);
      },
      { passive: true }
    );

    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    if (dropdown && trigger) {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        const isOpen = dropdown.classList.toggle("open");
        trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      document.addEventListener("click", (e) => {
        if (!dropdown.contains(e.target)) {
          dropdown.classList.remove("open");
          trigger.setAttribute("aria-expanded", "false");
        }
      });
    }

    nav?.querySelectorAll("a[href^='#']").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle?.setAttribute("aria-expanded", "false");
        dropdown?.classList.remove("open");
        trigger?.setAttribute("aria-expanded", "false");
      });
    });

    document.getElementById("scrollTopBtn")?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Hero Full-Bleed Slider */
  function initHeroSlider() {
    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dot");
    const numEl = document.getElementById("heroSlideNum");
    if (!slides.length) return;

    let current = 0;
    function showSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
      if (numEl) numEl.textContent = `0${current + 1}`;
    }

    dots.forEach((dot, idx) => dot.addEventListener("click", () => showSlide(idx)));
    document.getElementById("heroPrev")?.addEventListener("click", () => showSlide(current - 1));
    document.getElementById("heroNext")?.addEventListener("click", () => showSlide(current + 1));

    setInterval(() => showSlide(current + 1), 6000);
  }

  /* Shared Detail Modal Controller */
  function getDetailModalController() {
    const modal = document.getElementById("detailModal");
    const dmCategory = document.getElementById("dmCategory");
    const dmTitle = document.getElementById("dmTitle");
    const dmSummary = document.getElementById("dmSummary");
    const dmBodyBox = document.getElementById("dmBodyBox");
    const dmBookBtn = document.getElementById("dmBookBtn");
    const dmCloseBtn = document.getElementById("dmCloseBtn");

    function close() {
      modal?.classList.add("hidden");
    }

    if (modal && !modal.dataset.wired) {
      modal.dataset.wired = "true";
      dmCloseBtn?.addEventListener("click", close);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) close();
      });
      dmBookBtn?.addEventListener("click", () => {
        const fqType = document.getElementById("fqType");
        const fqMessage = document.getElementById("fqMessage");
        if (fqType && dmBookBtn.dataset.prefillType) fqType.value = dmBookBtn.dataset.prefillType;
        if (fqMessage && dmBookBtn.dataset.prefillMsg) fqMessage.value = dmBookBtn.dataset.prefillMsg;
        close();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          close();
          document.getElementById("lightbox")?.classList.add("hidden");
        }
      });
    }

    return {
      open({ category, title, summary, listItems, paragraphs, enquiryType, prefillMsg }) {
        if (!modal) return;
        dmCategory.textContent = category || "";
        dmTitle.textContent = title || "";
        dmSummary.textContent = summary || "";

        if (listItems && listItems.length) {
          dmBodyBox.innerHTML = `<ul class="condition-list">${listItems.map((d) => `<li>${escHtml(d)}</li>`).join("")}</ul>`;
        } else if (paragraphs && paragraphs.length) {
          dmBodyBox.innerHTML = paragraphs
            .map((p) => `<p style="margin:0 0 12px;line-height:1.7;color:var(--ink)">${escHtml(p)}</p>`)
            .join("");
        } else {
          dmBodyBox.innerHTML = "";
        }

        if (dmBookBtn) {
          dmBookBtn.dataset.prefillType = enquiryType || "Ayur Care OPD";
          dmBookBtn.dataset.prefillMsg = prefillMsg || `Enquiring about ${title}.`;
        }

        modal.classList.remove("hidden");
      },
    };
  }

  /* Timeline Services (6 Specialized Care Protocols) */
  function renderServices(modalCtrl) {
    const leftList = document.getElementById("servicesTimelineLeft");
    const rightList = document.getElementById("servicesTimelineRight");
    if (!leftList || !rightList) return;

    function buildItems(slice) {
      return slice
        .map(
          (s) => `
        <li class="timeline-item">
          <span class="timeline-check" aria-hidden="true">&#10003;</span>
          <h3>${escHtml(s.title)}</h3>
          <p>${escHtml(s.shortDesc)}</p>
          <button type="button" class="timeline-link" data-service-id="${escHtml(s.id)}">
            Explore Service &rarr;
          </button>
        </li>`
        )
        .join("");
    }

    leftList.innerHTML = buildItems(SERVICES.slice(0, 3));
    rightList.innerHTML = buildItems(SERVICES.slice(3, 6));

    document.querySelectorAll("[data-service-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const svc = SERVICES.find((x) => x.id === btn.dataset.serviceId);
        if (!svc) return;
        modalCtrl.open({
          category: svc.badge,
          title: svc.title,
          summary: svc.shortDesc,
          listItems: svc.details,
          enquiryType: svc.enquiryType,
          prefillMsg: `Enquiring about ${svc.title}.`,
        });
      });
    });
  }

  /* Specialized Treatments (4 Core Cards + Condition Directory Tabs) */
  function renderTreatments(modalCtrl) {
    const grid = document.getElementById("treatmentsGrid");
    if (grid) {
      grid.innerHTML = TREATMENTS.map(
        (t) => `
        <article class="clean-card">
          <div class="clean-card-img">
            <img src="${escHtml(t.image)}" alt="${escHtml(t.alt)}" loading="lazy" />
          </div>
          <div class="clean-card-body">
            <div>
              <span class="eyebrow" style="font-size:12.5px;margin-bottom:4px">${escHtml(t.category)}</span>
              <h3 style="margin-bottom:8px">${escHtml(t.title)}</h3>
              <p class="body-copy" style="font-size:13.5px">${escHtml(t.shortDesc)}</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-learn-id="${escHtml(t.id)}">
              Learn More
            </button>
          </div>
        </article>`
      ).join("");

      grid.querySelectorAll("[data-learn-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = TREATMENTS.find((x) => x.id === btn.dataset.learnId);
          if (!item) return;
          modalCtrl.open({
            category: item.category,
            title: item.title,
            summary: item.shortDesc,
            listItems: item.details,
            enquiryType: item.enquiryType,
            prefillMsg: `Enquiring about ${item.title}.`,
          });
        });
      });
    }

    const panel = document.getElementById("conditionPanel");
    const tabBtns = document.querySelectorAll("#conditionTabs [data-cond]");

    function selectCondition(key) {
      const c = CONDITIONS[key] || CONDITIONS.spine;
      tabBtns.forEach((b) => b.classList.toggle("active", b.dataset.cond === key));
      if (!panel) return;
      panel.innerHTML = `
        <div>
          <span class="eyebrow" style="font-size:13px">${escHtml(c.eyebrow)}</span>
          <h3 style="font-size:1.45rem;margin-bottom:10px">${escHtml(c.title)}</h3>
          <p class="body-copy">${escHtml(c.desc)}</p>
          <ul class="condition-list">
            ${c.points.map((pt) => `<li>${escHtml(pt)}</li>`).join("")}
          </ul>
        </div>
        <div class="condition-meta-box">
          <span class="eyebrow" style="font-size:12px;margin-bottom:4px">Clinical Approach</span>
          <strong style="display:block;color:var(--heading);margin-bottom:10px">${escHtml(c.protocols)}</strong>
          <span class="eyebrow" style="font-size:12px;margin-bottom:4px">Consulting Specialist</span>
          <p class="body-copy" style="margin-bottom:16px">${escHtml(c.doctor)}</p>
          <a href="#contact" class="btn btn-green btn-sm" data-cond-book="${escHtml(c.title)}">
            Book Evaluation
          </a>
        </div>
      `;

      panel.querySelector("[data-cond-book]")?.addEventListener("click", () => {
        const fqMsg = document.getElementById("fqMessage");
        if (fqMsg) fqMsg.value = `Requesting clinical evaluation for ${c.title}.`;
      });
    }

    if (panel) {
      selectCondition("spine");
      tabBtns.forEach((btn) => btn.addEventListener("click", () => selectCondition(btn.dataset.cond)));
      document.querySelectorAll("[data-jump-cond]").forEach((link) => {
        link.addEventListener("click", () => selectCondition(link.dataset.jumpCond));
      });
    }
  }

  /* Categorized Gallery + Lightbox */
  function renderGallery(filter = "all") {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;

    const list = filter === "all" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.group === filter);
    grid.innerHTML = list
      .map(
        (item) => `
      <figure class="gallery-item" data-lb-src="${escHtml(item.src)}" data-lb-cap="${escHtml(item.caption)}">
        <img src="${escHtml(item.src)}" alt="${escHtml(item.caption)}" loading="lazy" />
        <figcaption>
          <span>${escHtml(item.caption)}</span>
          <span class="gallery-tag">${escHtml(item.tag)}</span>
        </figcaption>
      </figure>`
      )
      .join("");

    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightboxImg");
    const lbCap = document.getElementById("lightboxCaption");

    grid.querySelectorAll(".gallery-item").forEach((el) => {
      el.addEventListener("click", () => {
        lbImg.src = el.dataset.lbSrc;
        lbImg.alt = el.dataset.lbCap || "";
        lbCap.textContent = el.dataset.lbCap || "";
        lb.classList.remove("hidden");
      });
    });
  }

  function initGallery() {
    renderGallery("all");
    document.querySelectorAll("#galleryTabs .filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#galleryTabs .filter-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderGallery(btn.dataset.gal);
      });
    });

    const lb = document.getElementById("lightbox");
    document.getElementById("lightboxClose")?.addEventListener("click", () => lb.classList.add("hidden"));
    lb?.addEventListener("click", (e) => {
      if (e.target === lb) lb.classList.add("hidden");
    });
  }

  /* Wellness Journal / Blog Filter & Modal */
  function initBlog(modalCtrl) {
    const grid = document.getElementById("blogGrid");
    if (!grid) return;

    function renderPosts(cat = "all") {
      const items = cat === "all" ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.categories.includes(cat));
      grid.innerHTML = items
        .map(
          (p) => `
        <article class="clean-card">
          <div class="clean-card-img">
            <img src="${escHtml(p.image)}" alt="${escHtml(p.alt)}" loading="lazy" />
          </div>
          <div class="clean-card-body">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:var(--leaf);margin-bottom:6px">
                <span>${escHtml(p.categoryLabel)}</span>
                <span>${escHtml(p.readTime)}</span>
              </div>
              <h3 style="font-size:1.12rem;margin-bottom:8px">${escHtml(p.title)}</h3>
              <p class="body-copy" style="font-size:13.5px">${escHtml(p.excerpt)}</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-blog-id="${escHtml(p.id)}">
              Read Article
            </button>
          </div>
        </article>`
        )
        .join("");

      grid.querySelectorAll("[data-blog-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const post = BLOG_POSTS.find((x) => x.id === btn.dataset.blogId);
          if (!post) return;
          modalCtrl.open({
            category: `${post.categoryLabel} · ${post.readTime}`,
            title: post.title,
            summary: post.excerpt,
            paragraphs: post.paragraphs,
            enquiryType: post.enquiryType,
            prefillMsg: `Consultation enquiry after reading "${post.title}".`,
          });
        });
      });
    }

    renderPosts("all");
    document.querySelectorAll("#blogTabs .filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#blogTabs .filter-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderPosts(btn.dataset.blog);
      });
    });
  }

  /* Split FAQ Accordion */
  function initFaq() {
    const list = document.getElementById("faqList");
    if (!list) return;

    list.innerHTML = FAQ_ITEMS.map(
      (item, idx) => `
      <div class="faq-item">
        <button type="button" class="faq-btn" aria-expanded="${idx === 0 ? "true" : "false"}" data-faq-idx="${idx}">
          <span>${escHtml(item.q)}</span>
          <span class="faq-plus" aria-hidden="true">${idx === 0 ? "−" : "+"}</span>
        </button>
        <div class="faq-answer" ${idx === 0 ? "" : "hidden"}>
          ${escHtml(item.a)}
        </div>
      </div>`
    ).join("");

    list.querySelectorAll(".faq-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        list.querySelectorAll(".faq-item").forEach((row) => {
          const b = row.querySelector(".faq-btn");
          const plus = row.querySelector(".faq-plus");
          const ans = row.querySelector(".faq-answer");
          b.setAttribute("aria-expanded", "false");
          if (plus) plus.textContent = "+";
          if (ans) ans.hidden = true;
        });

        if (!expanded) {
          const row = btn.closest(".faq-item");
          btn.setAttribute("aria-expanded", "true");
          const plus = row?.querySelector(".faq-plus");
          const ans = row?.querySelector(".faq-answer");
          if (plus) plus.textContent = "−";
          if (ans) ans.hidden = false;
        }
      });
    });
  }

  /* Doctor Select & Feedback Prefill */
  function initDoctorsAndFeedback() {
    document.querySelectorAll("[data-select-doctor]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const docSel = document.getElementById("fqDoctor");
        if (docSel) docSel.value = btn.dataset.selectDoctor;
      });
    });

    document.getElementById("feedbackPromptBtn")?.addEventListener("click", () => {
      const fqType = document.getElementById("fqType");
      const fqMessage = document.getElementById("fqMessage");
      if (fqType) fqType.value = "General Message";
      if (fqMessage) fqMessage.value = "Patient Feedback / Experience: ";
    });
  }

  /* Appointment Form (Email + WhatsApp) */
  function initEnquiryForm() {
    const form = document.getElementById("enquiryForm");
    if (!form) return;

    const receipt = document.getElementById("emailReceipt");

    function getFields() {
      return {
        name: document.getElementById("fqName").value.trim(),
        phone: document.getElementById("fqPhone").value.trim(),
        email: document.getElementById("fqEmail").value.trim() || "Not provided",
        type: document.getElementById("fqType").value,
        doctor: document.getElementById("fqDoctor").value,
        date: document.getElementById("fqDate").value || "Flexible",
        message: document.getElementById("fqMessage").value.trim() || "General enquiry",
      };
    }

    function formatBody(f) {
      return (
        `AYURVARYAM — Consultation & Enquiry\n` +
        `Name: ${f.name}\n` +
        `Phone / WhatsApp: ${f.phone}\n` +
        `Email: ${f.email}\n` +
        `Enquiry Type: ${f.type}\n` +
        `Preferred Doctor: ${f.doctor}\n` +
        `Preferred Date: ${f.date}\n` +
        `Message: ${f.message}`
      );
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = getFields();
      const subject = `Ayurvaryam Enquiry: ${f.type} — ${f.name}`;
      const bodyText = formatBody(f);
      const mailtoUrl = `mailto:admins@ayurvaryam.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

      receipt.innerHTML = `
        <strong>Enquiry Prepared for ${escHtml(f.name)}</strong><br />
        <span>Department: ${escHtml(f.type)} · Doctor: ${escHtml(f.doctor)} · Date: ${escHtml(f.date)}</span><br />
        <span style="display:inline-block;margin-top:8px">
          Your email client should open shortly. If not,
          <a href="${escHtml(mailtoUrl)}" style="color:var(--forest);font-weight:700;text-decoration:underline">click here to send to admins@ayurvaryam.com</a>
          or use <strong>Enquire via WhatsApp</strong>.
        </span>
      `;
      receipt.classList.remove("hidden");
      window.location.href = mailtoUrl;
    });

    document.getElementById("waEnquiryBtn")?.addEventListener("click", () => {
      const f = getFields();
      const waUrl = `https://wa.me/919895417516?text=${encodeURIComponent(formatBody(f))}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  initNav();
  initHeroSlider();
  const modalCtrl = getDetailModalController();
  renderServices(modalCtrl);
  renderTreatments(modalCtrl);
  initGallery();
  initBlog(modalCtrl);
  initFaq();
  initDoctorsAndFeedback();
  initEnquiryForm();
})();
