// Resolution manager: validates entries and safely persists them in LocalStorage.
(() => {
  const KEY = "marvex-new-year-2027-goals";
  const form = document.getElementById("resolutionForm");
  const input = document.getElementById("resolutionInput");
  const list = document.getElementById("resolutionList");
  const feedback = document.getElementById("resolutionFeedback");
  if (!form || !input || !list) return;
  function loadGoals() {
    try { const saved = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(saved) ? saved.filter(item => typeof item === "string").slice(0,100) : []; }
    catch (error) { return []; }
  }
  let goals = loadGoals();
  function saveGoals() { try { localStorage.setItem(KEY, JSON.stringify(goals)); } catch (error) { feedback.textContent = "Your browser could not save this list. Please check storage settings."; } }
  function render() {
    list.replaceChildren();
    if (!goals.length) { const empty = document.createElement("p"); empty.className = "empty-state"; empty.textContent = "Your 2027 goals will appear here. Add your first one above ✨"; list.append(empty); return; }
    goals.forEach((goal, index) => {
      const card = document.createElement("div"); card.className = "goal-card";
      const label = document.createElement("span"); label.textContent = goal;
      const remove = document.createElement("button"); remove.type = "button"; remove.setAttribute("aria-label", "Remove goal: " + goal); remove.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
      remove.addEventListener("click", () => { goals.splice(index, 1); saveGoals(); render(); feedback.textContent = "Goal removed."; });
      card.append(label, remove); list.append(card);
    });
  }
  form.addEventListener("submit", event => {
    event.preventDefault(); const goal = input.value.trim();
    if (!goal) { feedback.textContent = "Please enter a goal before adding it."; input.focus(); return; }
    if (goals.some(item => item.toLowerCase() === goal.toLowerCase())) { feedback.textContent = "That goal is already on your list."; return; }
    goals.push(goal); saveGoals(); render(); input.value = ""; feedback.textContent = "Your goal has been saved on this device."; input.focus();
  });
  render();
})();