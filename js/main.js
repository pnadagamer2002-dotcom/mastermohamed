// MASTER MOHAMED — navigation, réservation Supabase et notification EmailJS
const $ = (id) => document.getElementById(id);

const gate = $("ageGate");
if (gate && sessionStorage.getItem("mm_age_confirmed") === "yes") gate.classList.add("hidden");
$("confirmAge")?.addEventListener("click", () => {
  sessionStorage.setItem("mm_age_confirmed", "yes");
  gate?.classList.add("hidden");
});

const toggle = $("menuToggle"), nav = $("mainNav");
toggle?.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(opened));
  toggle.textContent = opened ? "✕" : "☰";
});
nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
  if (toggle) toggle.textContent = "☰";
}));
document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());

// VIP demo (not a real access-control system)
const DEMO_VIP_CODE = "MASTER@@2026";
$("vipForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const msg = $("vipMessage");
  if ($("vipCode").value.trim() === DEMO_VIP_CODE) {
    $("vipContent").hidden = false;
    msg.textContent = "Code accepté — espace de démonstration ouvert.";
    msg.style.color = "#a9d6b0";
    $("vipContent").scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    msg.textContent = "Code incorrect. Vérifiez votre invitation.";
    msg.style.color = "#e28b98";
  }
});

// Booking form — réservation sans sélection d'heure de début
const bookingForm = $("bookingForm");
const bookingType = $("bookingType");
const sessionOnlyFields = $("sessionOnlyFields");
const bookingDuration = $("bookingDuration");
const bookingDate = $("bookingDate");
const bookingDateHint = $("bookingDateHint");
const bookingStatus = $("bookingMessageStatus");

function syncBookingType() {
  if (!bookingType) return;
  const isRealSession = bookingType.value === "Séance réelle";
  const isVipGroup = bookingType.value === "Groupe VIP";

  if (sessionOnlyFields) sessionOnlyFields.hidden = !isRealSession;
  if (bookingDate) {
    const dateField = bookingDate.closest(".field");
    if (dateField) dateField.hidden = isVipGroup;
    bookingDate.required = !isVipGroup;
    bookingDate.disabled = isVipGroup;
    if (isVipGroup) bookingDate.value = "";
  }
  if (bookingDuration) {
    bookingDuration.required = isRealSession;
    if (!isRealSession) bookingDuration.value = "";
  }
  if (!isRealSession) {
    document.querySelectorAll('input[name="extraPractice"]').forEach(el => el.checked = false);
  }
}
bookingType?.addEventListener("change", syncBookingType);

function isWeekendDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return false;
  const day = new Date(value + "T12:00:00Z").getUTCDay();
  return day === 0 || day === 6;
}

function getDurationMinutes() {
  if (bookingType?.value === "Séance réelle") {
    const map = { "1h": 60, "1h30": 90, "2h": 120, "2h30": 150 };
    const value = (bookingDuration?.value || "").split("|")[0];
    return map[value] || 0;
  }
  return bookingType?.value === "Groupe VIP" ? 60 : 0;
}

if (bookingDate) {
  const today = new Date();
  bookingDate.min = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
  bookingDate.addEventListener("change", () => {
    if (!bookingDate.value) {
      if (bookingDateHint) bookingDateHint.textContent = "";
      return;
    }
    if (!isWeekendDate(bookingDate.value)) {
      if (bookingDateHint) {
        bookingDateHint.textContent = "Veuillez choisir un samedi ou un dimanche.";
        bookingDateHint.style.color = "#e28b98";
      }
      bookingDate.value = "";
    } else if (bookingDateHint) {
      bookingDateHint.textContent = "Date de week-end sélectionnée. L'horaire sera convenu après validation.";
      bookingDateHint.style.color = "#a9d6b0";
    }
  });
}
syncBookingType();

function emailJsIsConfigured() {
  const c = window.MM_EMAILJS_CONFIG || {};
  const values = [c.publicKey, c.serviceId, c.templateId, c.confirmationTemplateId];
  return Boolean(window.emailjs && values.every(v =>
    typeof v === "string" && v.trim() && !v.startsWith("REMPLACER_")
  ));
}

bookingForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const age = Number($("bookingAge").value);
  const type = bookingType.value;
  const durationMinutes = getDurationMinutes();

  if (age < 18 || !$("bookingAdult").checked) {
    bookingStatus.textContent = "La réservation est strictement réservée aux personnes majeures (18 ans minimum).";
    bookingStatus.style.color = "#e28b98";
    return;
  }
  if (!$("bookingConsent").checked) {
    bookingStatus.textContent = "Veuillez confirmer votre consentement.";
    bookingStatus.style.color = "#e28b98";
    return;
  }

  const isVipGroup = type === "Groupe VIP";
  if (!isVipGroup && (!isWeekendDate(bookingDate.value) || !durationMinutes)) {
    bookingStatus.textContent = "Vérifiez la date du week-end et la durée sélectionnées.";
    bookingStatus.style.color = "#e28b98";
    return;
  }

  // Cette version fonctionne en HTML/CSS/JavaScript + EmailJS :
  // aucune route /api/bookings ni aucun serveur PHP n'est nécessaire.
  if (!emailJsIsConfigured()) {
    bookingStatus.textContent = "EmailJS n'est pas encore configuré. Vérifiez js/email-config.js et les identifiants de vos deux templates.";
    bookingStatus.style.color = "#e28b98";
    return;
  }

  const payload = {
    name: $("bookingName").value.trim(),
    email: $("bookingEmail").value.trim(),
    age,
    gender: $("bookingGender").value || "Non précisé",
    telegram: $("bookingTelegram").value.trim(),
    city: $("bookingCity").value.trim(),
    date: isVipGroup ? null : bookingDate.value,
    durationMinutes: isVipGroup ? null : durationMinutes,
    durationLabel: isVipGroup
      ? "Non applicable — Groupe VIP"
      : (bookingDuration?.selectedOptions[0]?.textContent || `${durationMinutes} minutes`),
    type
  };

  const submitButton = bookingForm.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;
  bookingStatus.textContent = "Envoi de votre demande par email…";
  bookingStatus.style.color = "";

  const bookingId = (window.crypto && typeof window.crypto.randomUUID === "function")
    ? window.crypto.randomUUID()
    : `MM-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
  const dateText = payload.date || "Non applicable — Groupe VIP";
  const timeText = isVipGroup
    ? "Non applicable — Groupe VIP"
    : "À convenir après validation";

  const emailData = {
    booking_id: bookingId,
    client_name: payload.name,
    nom: payload.name,
    name: payload.name,
    email: payload.email,
    reply_to: payload.email,
    age: String(payload.age),
    gender: payload.gender,
    telegram: payload.telegram,
    city: payload.city,
    booking_type: payload.type,
    nature_demande: payload.type,
    booking_date: dateText,
    date_souhaitee: dateText,
    booking_time: timeText,
    heure_souhaitee: timeText,
    booking_duration: payload.durationLabel,
    duration: payload.durationLabel,
    required_practices: "Bastinado, Spanking, Foot worship, Humiliation, Bondage",
    extra_practices: [...document.querySelectorAll('input[name="extraPractice"]:checked')]
      .map(input => input.value).join(", ") || "Aucune",
    adult_confirmation: "Oui",
    consent_confirmation: "Oui",
    message: "Demande envoyée depuis le formulaire MASTER MOHAMED. Cette demande reste à valider."
  };

  const cfg = window.MM_EMAILJS_CONFIG;
  try {
    window.emailjs.init({ publicKey: cfg.publicKey });

    let adminEmailSent = false;
    let clientEmailSent = false;
    let adminError = null;
    let clientError = null;

    // Les deux envois sont indépendants : un échec n'empêche pas l'autre.
    try {
      await window.emailjs.send(cfg.serviceId, cfg.templateId, emailData);
      adminEmailSent = true;
    } catch (error) {
      adminError = error;
      console.error("EmailJS — échec de l'email administrateur :", error);
    }

    try {
      await window.emailjs.send(cfg.serviceId, cfg.confirmationTemplateId, emailData);
      clientEmailSent = true;
    } catch (error) {
      clientError = error;
      console.error("EmailJS — échec de l'email client :", error);
    }

    if (adminEmailSent && clientEmailSent) {
      bookingStatus.textContent = `Votre demande (${bookingId}) a été envoyée. L'email administrateur et la confirmation client ont été transmis.`;
      bookingStatus.style.color = "#a9d6b0";
      bookingForm.reset();
      syncBookingType();
      if (bookingDateHint) bookingDateHint.textContent = "";
    } else if (adminEmailSent || clientEmailSent) {
      bookingStatus.textContent = `Envoi partiel pour la demande ${bookingId} : email administrateur ${adminEmailSent ? "envoyé" : "en échec"}, email client ${clientEmailSent ? "envoyé" : "en échec"}. Vérifiez les identifiants et l'historique EmailJS avant de réessayer.`;
      bookingStatus.style.color = "#e2c783";
      console.error("Détails des erreurs EmailJS :", { adminError, clientError });
    } else {
      throw new Error("EmailJS n'a envoyé aucun des deux emails. Vérifiez le Service ID, les deux Template IDs, la Public Key et les variables des templates.");
    }
  } catch (error) {
    console.error("Erreur d'envoi de réservation :", error);
    bookingStatus.textContent = error.message || "Une erreur est survenue pendant l'envoi. Veuillez réessayer.";
    bookingStatus.style.color = "#e28b98";
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});

// Contact form demo retained from the original prototype.
$("contactForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  $("contactStatus").textContent = "Merci. Le formulaire de contact n’est pas encore connecté à un service d’envoi.";
  $("contactStatus").style.color = "#a9d6b0";
  event.target.reset();
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

// Legacy local demo dashboard remains a preview only; it is not production-secure.
const adminBookings = $("adminBookings");
if (adminBookings) {
  const rows = JSON.parse(localStorage.getItem("mm_demo_bookings") || "[]");
  $("bookingCount").textContent = rows.length;
  $("vipDemoCode").textContent = DEMO_VIP_CODE;
  adminBookings.innerHTML = rows.length
    ? rows.map(b => `<tr><td>${escapeHtml(b.name)}</td><td>${escapeHtml(b.telegram || "")}</td><td>${escapeHtml(b.city || "")}</td><td>${escapeHtml((b.duration || "") + " — " + (b.price || ""))}</td><td>${escapeHtml(b.type)}</td><td>${escapeHtml(b.status)}</td></tr>`).join("")
    : '<tr><td colspan="6">Aucune demande locale. Le tableau de bord est encore une démonstration.</td></tr>';

    
}
