/* ===========================
   INKOGENT — Main JavaScript
   =========================== */

// ── CONFIG ──────────────────────────────────────────────────────────────────
const CONFIG = {
  // Replace these with your actual values
  RESEND_API_KEY: "re_2Hb1eDs3_PtDwxT2DYUrx9UxsyZoLS2od",
  TO_EMAIL: "inkogent@gmail.com",
  FROM_EMAIL: "onboarding@resend.dev",      // Use verified sender in Resend
};

// ── NAVBAR SCROLL ────────────────────────────────────────────────────────────
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// ── HAMBURGER MENU ───────────────────────────────────────────────────────────
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

// Close menu on link click
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

// ── SIMPLE AOS (Animate on Scroll) ──────────────────────────────────────────
function initAOS() {
  const els = document.querySelectorAll("[data-aos]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.aosDelay || 0;
          setTimeout(() => {
            entry.target.classList.add("aos-animate");
          }, parseInt(delay));
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => observer.observe(el));
}
initAOS();

// ── TOAST NOTIFICATION ───────────────────────────────────────────────────────
const toast = document.getElementById("toast");
let toastTimer;

function showToast(msg, type = "default") {
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.className = `toast show ${type}`;
  toastTimer = setTimeout(() => toast.classList.remove("show"), 4000);
}

// ── MODAL ────────────────────────────────────────────────────────────────────
const modal = document.getElementById("bookModal");
const modalClose = document.getElementById("modalClose");
const modalPkg = document.getElementById("modalPkg");
const bookForm = document.getElementById("bookForm");
const modalSuccess = document.getElementById("modalSuccess");

function openModal(packageName = "") {
  modalPkg.textContent = packageName ? `📦 Package: ${packageName}` : "";
  modalPkg.dataset.package = packageName;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  // Reset form state
  bookForm.style.display = "";
  modalSuccess.style.display = "none";
  bookForm.reset();
  resetBookBtn();
}

function closeModal() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Open modal on all "Book a Call" buttons
document.querySelectorAll(".book-call-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    openModal(btn.dataset.package || "");
  });
});

// ── BOOK FORM SUBMIT ─────────────────────────────────────────────────────────
const bookSubmit = document.getElementById("bookSubmit");
const bookBtnText = document.getElementById("bookBtnText");
const bookBtnLoad = document.getElementById("bookBtnLoad");

function setBookLoading(loading) {
  bookSubmit.disabled = loading;
  bookBtnText.style.display = loading ? "none" : "";
  bookBtnLoad.style.display = loading ? "" : "none";
}
function resetBookBtn() {
  bookSubmit.disabled = false;
  bookBtnText.style.display = "";
  bookBtnLoad.style.display = "none";
}

bookForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("bookName").value.trim();
  const phone = document.getElementById("bookPhone").value.trim();
  const email = document.getElementById("bookEmail").value.trim();
  const pkg = modalPkg.dataset.package || "Not specified";

  if (!name || !phone) {
    showToast("⚠️ Please fill in name and phone number.", "error");
    return;
  }

  setBookLoading(true);

  const result = await sendEmail({
    subject: `📞 New Callback Request — ${name}`,
    html: buildBookingEmail({ name, phone, email, pkg }),
  });

  setBookLoading(false);

  if (result.success) {
    bookForm.style.display = "none";
    modalSuccess.style.display = "";
    showToast("✅ Booking sent! We'll call you shortly.", "success");
  } else {
    showToast("❌ Failed to send. Please try WhatsApp instead.", "error");
  }
});

// ── CONTACT FORM SUBMIT ───────────────────────────────────────────────────────
const contactForm = document.getElementById("contactForm");
const contactSubmit = document.getElementById("contactSubmit");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(contactForm));

  contactSubmit.disabled = true;
  contactSubmit.textContent = "Sending...";

  const result = await sendEmail({
    subject: `✉️ New Contact: ${data.name} — ${data.service || "General"}`,
    html: buildContactEmail(data),
  });

  contactSubmit.disabled = false;
  contactSubmit.textContent = "Send Message";

  if (result.success) {
    showToast("✅ Message sent! We'll reply within 2 hours.", "success");
    contactForm.reset();
  } else {
    showToast("❌ Failed to send. Please email us directly.", "error");
  }
});

// ── SEND EMAIL via RESEND ─────────────────────────────────────────────────────
async function sendEmail({ subject, html }) {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${CONFIG.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: CONFIG.FROM_EMAIL,
        to: [CONFIG.TO_EMAIL],
        subject,
        html,
      }),
    });

    if (res.ok) return { success: true };
    const err = await res.json();
    console.error("Resend error:", err);
    return { success: false, error: err };
  } catch (err) {
    console.error("Network error:", err);
    return { success: false, error: err.message };
  }
}

// ── EMAIL TEMPLATES ───────────────────────────────────────────────────────────
function buildBookingEmail({ name, phone, email, pkg }) {
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'DM Sans', Arial, sans-serif; background: #f9f9f9; margin: 0; padding: 20px; }
    .card { background: #fff; border-radius: 12px; max-width: 520px; margin: 0 auto; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    .header { background: #0A1128; padding: 32px 32px 24px; }
    .logo { color: #fff; font-size: 20px; font-weight: 900; letter-spacing: -1px; }
    .logo span { color: #E50914; }
    .header h2 { color: #fff; margin: 12px 0 0; font-size: 22px; }
    .body { padding: 32px; }
    .badge { display: inline-block; background: rgba(229,9,20,0.08); color: #E50914; border: 1px solid rgba(229,9,20,0.2); border-radius: 999px; font-size: 12px; font-weight: 700; padding: 4px 12px; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 20px; }
    .row { display: flex; align-items: flex-start; gap: 12px; padding: 14px 0; border-bottom: 1px solid #f3f4f6; }
    .row:last-child { border-bottom: none; }
    .label { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #9ca3af; min-width: 100px; padding-top: 2px; }
    .value { font-size: 15px; color: #1a1c1c; font-weight: 500; }
    .footer { background: #f9f9f9; padding: 20px 32px; font-size: 13px; color: #9ca3af; text-align: center; border-top: 1px solid #e5e7eb; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="logo">INK<span>OGENT</span></div>
      <h2>📞 New Callback Request</h2>
    </div>
    <div class="body">
      <div class="badge">Booking Alert</div>
      <div class="row">
        <span class="label">Name</span>
        <span class="value">${escapeHtml(name)}</span>
      </div>
      <div class="row">
        <span class="label">Phone</span>
        <span class="value"><a href="tel:${escapeHtml(phone)}" style="color:#E50914;">${escapeHtml(phone)}</a></span>
      </div>
      ${email ? `<div class="row"><span class="label">Email</span><span class="value">${escapeHtml(email)}</span></div>` : ""}
      <div class="row">
        <span class="label">Package</span>
        <span class="value">${escapeHtml(pkg)}</span>
      </div>
      <div class="row">
        <span class="label">Time</span>
        <span class="value">${new Date().toLocaleString("en-PK", { timeZone: "Asia/Karachi" })} (PKT)</span>
      </div>
    </div>
    <div class="footer">Inkogent AI Automation Agency · Call back within 30 minutes</div>
  </div>
</body>
</html>`;
}

function buildContactEmail({ name, phone, email, service, message }) {
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #f9f9f9; margin: 0; padding: 20px; }
    .card { background: #fff; border-radius: 12px; max-width: 520px; margin: 0 auto; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    .header { background: #0A1128; padding: 32px; }
    .logo { color: #fff; font-size: 20px; font-weight: 900; }
    .logo span { color: #E50914; }
    .header h2 { color: #fff; margin: 12px 0 0; font-size: 22px; }
    .body { padding: 32px; }
    .row { padding: 12px 0; border-bottom: 1px solid #f3f4f6; display: flex; gap: 12px; }
    .row:last-child { border-bottom: none; }
    .label { font-size: 12px; font-weight: 700; text-transform: uppercase; color: #9ca3af; min-width: 90px; padding-top: 2px; }
    .value { font-size: 14px; color: #1a1c1c; font-weight: 500; }
    .msg-box { background: #f9f9f9; border-radius: 8px; padding: 16px; margin-top: 8px; font-size: 14px; color: #4b5563; line-height: 1.6; }
    .footer { background: #f9f9f9; padding: 20px 32px; font-size: 13px; color: #9ca3af; text-align: center; border-top: 1px solid #e5e7eb; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="logo">INK<span>OGENT</span></div>
      <h2>✉️ New Contact Form Submission</h2>
    </div>
    <div class="body">
      <div class="row"><span class="label">Name</span><span class="value">${escapeHtml(name || "")}</span></div>
      <div class="row"><span class="label">Phone</span><span class="value">${escapeHtml(phone || "")}</span></div>
      <div class="row"><span class="label">Email</span><span class="value">${escapeHtml(email || "")}</span></div>
      <div class="row"><span class="label">Service</span><span class="value">${escapeHtml(service || "Not selected")}</span></div>
      <div class="row">
        <span class="label">Message</span>
        <div>
          <div class="msg-box">${escapeHtml(message || "No message provided")}</div>
        </div>
      </div>
      <div class="row"><span class="label">Time</span><span class="value">${new Date().toLocaleString("en-PK", { timeZone: "Asia/Karachi" })} (PKT)</span></div>
    </div>
    <div class="footer">Inkogent AI Automation Agency · Reply within 2 hours</div>
  </div>
</body>
</html>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
