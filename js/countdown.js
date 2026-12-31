// Live countdown to 1 January 2027 at 00:00 in the visitor's local time.
(() => {
  const target = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
  const ids = ["days", "hours", "minutes", "seconds"];
  function updateCountdown() {
    const remaining = target - Date.now();
    const message = document.getElementById("countdownMessage");
    if (remaining <= 0) {
      ids.forEach(id => { const el = document.getElementById(id); if (el) el.textContent = "00"; });
      if (message) message.textContent = "🎉 Happy New Year 2027! May this year bring you joy, courage and wonderful beginnings.";
      return;
    }
    const values = [
      Math.floor(remaining / 86400000),
      Math.floor((remaining % 86400000) / 3600000),
      Math.floor((remaining % 3600000) / 60000),
      Math.floor((remaining % 60000) / 1000)
    ];
    ids.forEach((id, index) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(values[index]).padStart(2, "0");
    });
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
})();