// Navigation, wishes, sharing, gallery preview and small page interactions.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }));

  const wishes = [
    "May 2027 bring you good health, happiness, courage and countless reasons to smile.",
    "May every sunrise in 2027 bring fresh hope and every sunset leave you proud of your journey.",
    "Wishing you a year of bold dreams, kind people and beautiful surprises.",
    "May your hard work bloom into success and your heart always find reasons to be grateful.",
    "Here’s to new adventures, meaningful memories and the courage to begin again. Happy 2027!",
    "May this new year fill your days with peace, your plans with purpose and your life with joy."
  ];
  const wishText = document.getElementById("wishText"), wishFeedback = document.getElementById("wishFeedback");
  let currentWish = wishes[0];
  document.getElementById("newWish").addEventListener("click", () => {
    let next = currentWish; while (wishes.length > 1 && next === currentWish) next = wishes[Math.floor(Math.random() * wishes.length)];
    currentWish = next; wishText.textContent = currentWish; wishFeedback.textContent = "A fresh wish, just for you ✨";
  });
  document.getElementById("copyWish").addEventListener("click", async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(currentWish);
      else { const area = document.createElement("textarea"); area.value = currentWish; area.style.position = "fixed"; area.style.opacity = "0"; document.body.append(area); area.select(); const copied = document.execCommand("copy"); area.remove(); if (!copied) throw new Error("Copy unavailable"); }
      wishFeedback.textContent = "Greeting copied to clipboard!";
    } catch (error) { wishFeedback.textContent = "Copy is unavailable here. Please select and copy the greeting."; }
  });
  document.getElementById("shareWish").addEventListener("click", async () => {
    const shareData = {title:"Happy New Year 2027", text:currentWish, url:window.location.href};
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(currentWish + "\n" + window.location.href); wishFeedback.textContent = "Greeting and website link copied — ready to share!"; }
      else { window.prompt("Copy your New Year greeting:", currentWish + "\n" + window.location.href); }
    } catch (error) { if (error.name !== "AbortError") wishFeedback.textContent = "Sharing was not available. You can copy the greeting instead."; }
  });

  const lightbox = document.getElementById("lightbox"), art = document.getElementById("lightboxArt"), caption = document.getElementById("lightboxCaption");
  document.querySelectorAll(".gallery-item").forEach((item, index) => item.addEventListener("click", () => {
    art.style.filter = ["none","hue-rotate(30deg)","hue-rotate(80deg)","hue-rotate(280deg)"][index];
    art.style.backgroundPosition = ["center","right center","65% center","left center"][index];
    caption.textContent = item.dataset.caption || "New Year celebration";
    lightbox.hidden = false; document.getElementById("closeLightbox").focus();
  }));
  function closeLightbox(){ lightbox.hidden = true; }
  document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });

  const backTop = document.getElementById("backTop");
  window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 450), {passive:true});
  backTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
  document.getElementById("copyrightYear").textContent = new Date().getFullYear();
});