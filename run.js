// Zonder script staan de drie voorbeelden gewoon onder elkaar.
{
  const demo = document.querySelector("#demo");
  const tabs = [...demo.querySelectorAll("[role=tab]")];
  const panel = tab => document.getElementById(tab.getAttribute("aria-controls"));

  const show = tab => {
    for (const other of tabs) {
      const chosen = other === tab;
      other.setAttribute("aria-selected", chosen);
      other.tabIndex = chosen ? 0 : -1;
      panel(other).hidden = !chosen;
    }
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => show(tab));
    tab.addEventListener("keydown", event => {
      const move = {ArrowRight: 1, ArrowLeft: -1}[event.key];
      if (!move) return;
      const next = tabs[(i + move + tabs.length) % tabs.length];
      show(next);
      next.focus();
    });
  });

  for (const button of demo.querySelectorAll(".replay")) {
    button.addEventListener("click", () => {
      const bars = button.closest(".run").querySelector(".bars");
      bars.classList.remove("playing");
      void bars.offsetWidth; // start de animatie opnieuw
      bars.classList.add("playing");
    });
  }

  document.documentElement.classList.add("js");
  show(tabs[0]);
}
