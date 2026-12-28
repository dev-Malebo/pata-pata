const toggle = document.querySelector(".menu-toggle");
const mobile = document.querySelector(".mobile");
if (toggle && mobile) {
  toggle.addEventListener("click", () => {
    const open = mobile.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.querySelector("span").textContent = open ? "Close menu" : "Open menu";
  });
}

const search = document.querySelector("#menu-search");
if (search) {
  const chips = [...document.querySelectorAll(".chips button")];
  const groups = [...document.querySelectorAll(".group")];
  let section = "all";

  function apply() {
    const needle = search.value.trim().toLowerCase();
    groups.forEach((group) => {
      const showSection = section === "all" || group.dataset.section === section;
      let any = false;
      group.querySelectorAll(".dishes li").forEach((item) => {
        const hit = !needle || item.textContent.toLowerCase().includes(needle);
        item.hidden = !(showSection && hit);
        if (showSection && hit) any = true;
      });
      group.hidden = !any;
    });
  }

  search.addEventListener("input", apply);
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      section = chip.dataset.section;
      chips.forEach((other) => other.setAttribute("aria-selected", other === chip ? "true" : "false"));
      apply();
    });
  });
}

const form = document.querySelector("#book-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const date = String(data.get("date") || "");
    const error = form.querySelector(".error");
    if (!name) {
      error.textContent = "Add a name so the floor knows who to ask for.";
      return;
    }
    if (!date) {
      error.textContent = "Choose a date.";
      return;
    }
    error.textContent = "";
    const note = String(data.get("note") || "").trim();
    const message = [
      "Table request for Pata Pata",
      `Name: ${name}`,
      `Party: ${data.get("party")}`,
      `Date: ${date}`,
      `Time: ${data.get("time")}`,
      note ? `Note: ${note}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/27790893676?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
}
