(() => {
  "use strict";

  const DEPARTMENTS = {
    ayurveda: {
      badge: "Department 01 · Classical Chikitsa",
      title: "Classical Kerala Ayurveda & Chikitsa",
      image: "assets/images/panchakarma-shirodhara.jpg",
      alt: "Traditional Kerala Droni and Shirodhara clinical therapy room",
      lead:
        "Root-cause clinical management for spine and joint disorders, metabolic conditions, digestive health, respiratory care, and stress-related ailments—supervised by qualified Ayurvedic physicians.",
      procedures: [
        {
          name: "Abhyanga",
          desc: "Therapeutic warm medicated oil application tailored to Dosha imbalance to support joint mobility, circulation, and tissue nourishment.",
        },
        {
          name: "Shirodhara",
          desc: "Continuous regulated stream of warm medicated oil or decoction over the forehead to calm autonomic stress and support restorative sleep.",
        },
        {
          name: "Elakizhi (Patra Potala Sweda)",
          desc: "Warm herbal leaf bolus fomentation helping ease localized musculoskeletal stiffness, swelling, and myofascial strain.",
        },
        {
          name: "Njavarakizhi",
          desc: "Warm medicinal rice boluses prepared in milk and herbal decoction to support neuromuscular strength and tissue recovery.",
        },
        {
          name: "Kativasti",
          desc: "Localized retention of warm medicated oil over the lumbar spine to relieve lower back stiffness and nerve compression discomfort.",
        },
        {
          name: "Nasyam & Monitored Shodhana",
          desc: "Nasal herbal administration for cranial/sinus clarity, alongside physician-monitored Shodhana (purificatory) protocols when clinically indicated.",
        },
      ],
    },
    prasavaraksha: {
      badge: "Department 02 · Maternal Recovery",
      title: "Postnatal Care (Prasavaraksha)",
      image: "assets/images/prasavaraksha-care.jpg",
      alt: "Traditional Kerala Prasavaraksha herbal preparations and Vethukuli vessel",
      lead:
        "Authentic traditional Kerala maternal recovery protocols designed to restore physical strength, hormonal balance, and lactation support after childbirth—delivered with clinical sensitivity.",
      procedures: [
        {
          name: "Vethukuli (Medicated Herbal Baths)",
          desc: "Traditional warm herbal decoction baths prepared with classical Kerala roots and leaves to cleanse, soothe soreness, and promote maternal recovery.",
        },
        {
          name: "Specialized Postnatal Oil Therapies",
          desc: "Gentle, physician-timed oil regimens supporting abdominal wall recovery, back care, and pelvic musculoskeletal stability.",
        },
        {
          name: "Internal Tonics (Lehyam & Kashayam)",
          desc: "Classical post-delivery herbal formulations prescribed according to delivery type, digestive strength, and lactation needs.",
        },
        {
          name: "Postpartum Emotional Check-Ins",
          desc: "Coordinated screening and supportive counseling with our Psychotherapy unit to care for maternal sleep, mood, and family adjustment.",
        },
      ],
    },
    psychotherapy: {
      badge: "Department 03 · Manasika Chikitsa",
      title: "Psychotherapy & Family Counseling",
      image: "assets/images/counseling-room.jpg",
      alt: "Quiet, private psychotherapy and family counseling room at Ayurvaryam",
      lead:
        "Confidential, compassionate psychological support combining modern Counselling & Family Therapy with Ayurvedic Sattvavajaya Chikitsa (mind-cultivation therapy).",
      procedures: [
        {
          name: "Stress, Anxiety & Burnout Support",
          desc: "Structured evidence-based counseling paired with mind-calming routine adjustments to address chronic overwhelm, panic, and occupational fatigue.",
        },
        {
          name: "Marital & Family Dynamics",
          desc: "Facilitated couple and family therapy sessions focused on respectful communication, conflict resolution, and intergenerational understanding.",
        },
        {
          name: "Parenting & Adolescent Counseling",
          desc: "Developmental guidance and safe therapeutic dialogue for academic pressure, emotional regulation, and parent-child alignment.",
        },
        {
          name: "Postpartum Emotional Care",
          desc: "Dedicated, non-judgmental support for new mothers and families navigating perinatal mood shifts and caregiving transitions.",
        },
      ],
    },
    pharmacy: {
      badge: "Department 04 · 45-Year Dispensary & Medical Safety",
      title: "Integrated Heritage Pharmacy & On-Call Medical Support",
      image: "assets/images/herbal-apothecary.jpg",
      alt: "Ayurvaryam 45-year heritage medical store and Ayurvedic dispensary",
      lead:
        "Our 45-year-old on-site dispensary stocks authentic classical Kerala Ayurvedic preparations alongside licensed modern medicines for seamless prescription fulfillment, backed by an on-call modern medicine doctor.",
      procedures: [
        {
          name: "Classical Kerala Ayurvedic Dispensary",
          desc: "Authentic Kashayams, Arishtams, Lehyams, Tailams, and Churnams dispensed ethically with clear dosage and dietary instructions.",
        },
        {
          name: "Licensed Modern Pharmaceuticals",
          desc: "Continuing our 45-year neighborhood medical store commitment by maintaining essential modern medicines for uninterrupted patient prescriptions.",
        },
        {
          name: "On-Call Modern Medicine Support",
          desc: "Qualified MBBS / Modern Medicine availability during clinical hours for emergency triage, diagnostic report review, and patient safety.",
        },
        {
          name: "Prescription Continuity",
          desc: "Coordinated pharmacy guidance for chronic patients who require disciplined follow-up and clear medication reconciliation.",
        },
      ],
    },
  };

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initNav() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => nav.classList.remove("open"));
    });
  }

  function renderDepartment(key) {
    const panel = document.getElementById("deptPanel");
    if (!panel) return;
    const dept = DEPARTMENTS[key] || DEPARTMENTS.ayurveda;

    document.querySelectorAll(".dept-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.dept === key);
    });

    const cardsHtml = dept.procedures
      .map(
        (p) => `
      <article class="card procedure-card">
        <h4>${escHtml(p.name)}</h4>
        <p style="margin:0;font-size:0.9rem;color:var(--text-muted)">${escHtml(p.desc)}</p>
      </article>`
      )
      .join("");

    panel.innerHTML = `
      <div class="card dept-hero">
        <img src="${escHtml(dept.image)}" alt="${escHtml(dept.alt)}" />
        <div class="dept-hero-body">
          <span class="badge">${escHtml(dept.badge)}</span>
          <h2>${escHtml(dept.title)}</h2>
          <p>${escHtml(dept.lead)}</p>
          <a href="schedule-booking.html?dept=${encodeURIComponent(key)}#booking" class="btn btn-primary btn-sm">
            Book Appointment in This Department
          </a>
        </div>
      </div>
      <div class="procedure-grid">${cardsHtml}</div>
    `;
  }

  function initTreatmentsPage() {
    const tabs = document.querySelectorAll(".dept-tab");
    if (!tabs.length) return;

    const params = new URLSearchParams(window.location.search);
    const initialDept = params.get("dept");
    renderDepartment(DEPARTMENTS[initialDept] ? initialDept : "ayurveda");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => renderDepartment(tab.dataset.dept));
    });
  }

  function initBookingPage() {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const deptParam = params.get("dept");
    const doctorParam = params.get("doctor");

    const deptSelect = document.getElementById("bkDept");
    const docSelect = document.getElementById("bkDoctor");

    if (deptParam && deptSelect) {
      const mapDept = {
        ayurveda: "Ayurveda OPD",
        prasavaraksha: "Postnatal Care (Prasavaraksha)",
        psychotherapy: "Psychotherapy & Family Counseling",
        pharmacy: "Pharmacy Inquiry",
      };
      if (mapDept[deptParam]) deptSelect.value = mapDept[deptParam];
    }

    if (doctorParam && docSelect) {
      const mapDoc = {
        chief: "Chief Physician & Family Counselor (BAMS, M.Sc.)",
        consultant2: "Consultant 2 — Kerala Ayurveda & Panchakarma (BAMS, MD)",
        consultant3: "Consultant 3 — Ayurveda & Prasavaraksha (BAMS)",
      };
      if (mapDoc[doctorParam]) docSelect.value = mapDoc[doctorParam];
    }

    const modal = document.getElementById("confirmModal");
    const detailsEl = document.getElementById("confirmDetails");

    function getFormData() {
      return {
        name: document.getElementById("bkName").value.trim(),
        phone: document.getElementById("bkPhone").value.trim(),
        dept: deptSelect.value,
        doctor: docSelect.value,
        mode: document.getElementById("bkMode").value,
        date: document.getElementById("bkDate").value || "Flexible",
        slot: document.getElementById("bkSlot").value,
        concern: document.getElementById("bkConcern").value.trim() || "Not specified",
      };
    }

    function buildWhatsAppUrl(data) {
      const text =
        `Ayurvaryam Appointment Request\n` +
        `Patient: ${data.name || "[Name]"}\n` +
        `Phone: ${data.phone || "[Phone]"}\n` +
        `Department: ${data.dept}\n` +
        `Doctor: ${data.doctor}\n` +
        `Mode: ${data.mode}\n` +
        `Preferred Date: ${data.date}\n` +
        `Time Slot: ${data.slot}\n` +
        `Concern: ${data.concern}`;
      // Replace 910000000000 with the clinic's official WhatsApp number before publishing
      return `https://wa.me/910000000000?text=${encodeURIComponent(text)}`;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = getFormData();
      detailsEl.innerHTML = `
        <p style="margin-top:0"><strong>Patient:</strong> ${escHtml(data.name)} (${escHtml(data.phone)})</p>
        <p><strong>Department:</strong> ${escHtml(data.dept)}<br />
        <strong>Preferred Doctor:</strong> ${escHtml(data.doctor)}<br />
        <strong>Mode &amp; Timing:</strong> ${escHtml(data.mode)} · ${escHtml(data.date)} (${escHtml(data.slot)})</p>
        <p style="margin-bottom:0">Your inquiry summary is ready. Click <strong>Send via WhatsApp</strong> below to transmit your appointment request directly to the Ayurvaryam clinic desk.</p>
      `;
      modal.classList.remove("hidden");
    });

    document.getElementById("whatsappBtn")?.addEventListener("click", () => {
      window.open(buildWhatsAppUrl(getFormData()), "_blank", "noopener,noreferrer");
    });

    document.getElementById("modalWhatsappBtn")?.addEventListener("click", () => {
      window.open(buildWhatsAppUrl(getFormData()), "_blank", "noopener,noreferrer");
    });

    document.getElementById("modalCloseBtn")?.addEventListener("click", () => {
      modal.classList.add("hidden");
    });

    modal?.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  }

  initNav();
  initTreatmentsPage();
  initBookingPage();
})();
