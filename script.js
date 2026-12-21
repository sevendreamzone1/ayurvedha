(() => {
  "use strict";

  const TREATMENTS = [
    {
      id: "podikizhi",
      category: "Classical Swedana Therapy",
      title: "Podikizhi & Elakizhi",
      image: "assets/images/podikizhi-elakizhi.jpg",
      alt: "Podikizhi and Elakizhi herbal bolus therapy setup",
      shortDesc:
        "Herbal bolus therapies alleviating joint stiffness, arthritis, muscular spasms, and inflammation.",
      details: [
        "Podikizhi uses medicated herbal powders warmed in therapeutic oils to ease stiffness and swelling.",
        "Elakizhi utilizes heated fresh medicinal leaf poultices for myofascial tension and joint mobility.",
        "Individualized duration and oil selection following physician assessment.",
      ],
      enquiryType: "Ayur Care OPD",
    },
    {
      id: "njavarakizhi",
      category: "Rejuvenation & Neuromuscular Care",
      title: "Njavarakizhi",
      image: "assets/images/njavarakizhi.jpg",
      alt: "Njavarakizhi medicated rice bolus preparation",
      shortDesc:
        "Nourishing medicated rice bolus rejuvenation for neuromuscular strength, joint health, and tissue vitality.",
      details: [
        "Prepared with medicinal Njavara rice cooked in Bala decoction and milk.",
        "Supports muscle tone, joint nourishment, and restorative recovery in chronic degenerative conditions.",
        "Supervised by qualified Ayurveda physicians.",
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
        "Shirodhara employs warm Taila or Kwatha tailored to individual constitution.",
        "Takradhara uses medicated buttermilk processed with cooling herbs for stress, sleep disturbances, and scalp balance.",
        "Often integrated alongside Psychotherapy and Sattvavajaya Chikitsa.",
      ],
      enquiryType: "Ayur Care OPD",
    },
    {
      id: "prasavaraksha",
      category: "Postnatal Maternal Wellness",
      title: "Postnatal Care (Prasavaraksha)",
      image: "assets/images/prasavaraksha-care.jpg",
      alt: "Prasavaraksha postnatal herbal preparations and Vethukuli vessel",
      shortDesc:
        "Comprehensive postpartum recovery protocols including medicated baths (Vethukuli), specialized oil therapies, classical herbal tonics, and lactation support.",
      details: [
        "Medicated herbal bath regimens (Vethukuli) and supportive postnatal oil applications.",
        "Classical Lehyam and Kashayam prescriptions supporting maternal strength and lactation.",
        "Coordinated postpartum emotional well-being check-ins with our counseling specialist.",
      ],
      enquiryType: "Postnatal Care - Prasavaraksha",
    },
  ];

  const GALLERY_ITEMS = [
    {
      group: "reception",
      tag: "Wellness Center & Reception",
      caption: "Warm Plaster-Ivory Reception & Waiting Lounge",
      src: "assets/images/reception-arch.jpg",
    },
    {
      group: "reception",
      tag: "Wellness Center & Reception",
      caption: "Physician Clinical Consultation Suite",
      src: "assets/images/vaidya-consultation.jpg",
    },
    {
      group: "reception",
      tag: "Wellness Center & Reception",
      caption: "Confidential Psychotherapy & Counseling Suite",
      src: "assets/images/counseling-room.jpg",
    },
    {
      group: "chikitsa",
      tag: "Chikitsa & Treatment Suites",
      caption: "Classical Wooden Droni & Shirodhara Suite",
      src: "assets/images/panchakarma-shirodhara.jpg",
    },
    {
      group: "chikitsa",
      tag: "Chikitsa & Treatment Suites",
      caption: "Podikizhi & Elakizhi Herbal Bolus Setup",
      src: "assets/images/podikizhi-elakizhi.jpg",
    },
    {
      group: "chikitsa",
      tag: "Chikitsa & Treatment Suites",
      caption: "Prasavaraksha Postnatal Care & Vethukuli Preparations",
      src: "assets/images/prasavaraksha-care.jpg",
    },
    {
      group: "dispensary",
      tag: "Herbal & Modern Dispensary",
      caption: "45+ Years Trusted Ayurvedic & Modern Dispensary",
      src: "assets/images/herbal-apothecary.jpg",
    },
    {
      group: "dispensary",
      tag: "Herbal & Modern Dispensary",
      caption: "Fresh Njavarakizhi & Classical Herbal Decoction Prep",
      src: "assets/images/njavarakizhi.jpg",
    },
    {
      group: "reception",
      tag: "Wellness Center & Reception",
      caption: "Serene Courtyard & Botanical Sanctuary",
      src: "assets/images/hero-courtyard.jpg",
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

  function initNav() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => nav.classList.remove("open"));
    });
  }

  function renderTreatments() {
    const grid = document.getElementById("treatmentsGrid");
    if (!grid) return;

    grid.innerHTML = TREATMENTS.map(
      (t) => `
      <article class="surface-card treatment-card">
        <div class="treatment-img-wrap">
          <img src="${escHtml(t.image)}" alt="${escHtml(t.alt)}" loading="lazy" />
        </div>
        <div class="treatment-body">
          <div>
            <span class="eyebrow" style="margin-bottom:4px">${escHtml(t.category)}</span>
            <h3>${escHtml(t.title)}</h3>
            <p>${escHtml(t.shortDesc)}</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-learn-id="${escHtml(t.id)}">
            Learn More
          </button>
        </div>
      </article>`
    ).join("");

    const modal = document.getElementById("treatmentModal");
    const tmCategory = document.getElementById("tmCategory");
    const tmTitle = document.getElementById("tmTitle");
    const tmSummary = document.getElementById("tmSummary");
    const tmDetails = document.getElementById("tmDetails");
    const tmBookBtn = document.getElementById("tmBookBtn");

    grid.querySelectorAll("[data-learn-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = TREATMENTS.find((x) => x.id === btn.dataset.learnId);
        if (!item) return;
        tmCategory.textContent = item.category;
        tmTitle.textContent = item.title;
        tmSummary.textContent = item.shortDesc;
        tmDetails.innerHTML = item.details.map((d) => `<li>${escHtml(d)}</li>`).join("");
        tmBookBtn.dataset.prefillType = item.enquiryType;
        tmBookBtn.dataset.prefillMsg = `Enquiring about ${item.title}.`;
        modal.classList.remove("hidden");
      });
    });

    tmBookBtn?.addEventListener("click", () => {
      const fqType = document.getElementById("fqType");
      const fqMessage = document.getElementById("fqMessage");
      if (fqType && tmBookBtn.dataset.prefillType) fqType.value = tmBookBtn.dataset.prefillType;
      if (fqMessage && tmBookBtn.dataset.prefillMsg) fqMessage.value = tmBookBtn.dataset.prefillMsg;
      modal.classList.add("hidden");
    });

    document.getElementById("tmCloseBtn")?.addEventListener("click", () => modal.classList.add("hidden"));
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  }

  function renderGallery(filter = "all") {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;

    const list = filter === "all" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.group === filter);
    grid.innerHTML = list
      .map(
        (item) => `
      <figure class="surface-card gallery-item" data-lb-src="${escHtml(item.src)}" data-lb-cap="${escHtml(item.caption)}">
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
          <a href="${escHtml(mailtoUrl)}" style="color:var(--emerald);font-weight:700;text-decoration:underline">click here to send to admins@ayurvaryam.com</a>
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
  renderTreatments();
  initGallery();
  initDoctorsAndFeedback();
  initEnquiryForm();
})();
