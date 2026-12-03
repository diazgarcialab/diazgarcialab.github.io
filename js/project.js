// project pages plugin
// runs on pages that use the "project" layout: switches the approach tabs,
// highlights the current section in the section nav, and keeps that nav
// pinned right under the site header

const createProjectPage = () => {
  const project = document.querySelector(".project");
  if (!project) return;

  const header = document.querySelector("header");
  const nav = project.querySelector(".project_nav");

  // tell the css how tall the site header and the section nav are, so the
  // nav sticks below the header and link targets are not hidden under both
  const setOffsets = () => {
    if (header)
      project.style.setProperty("--project-header-h", header.offsetHeight + "px");
    if (nav)
      project.style.setProperty("--project-nav-h", nav.offsetHeight + "px");
  };
  setOffsets();
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(setOffsets);
    if (header) observer.observe(header);
    if (nav) observer.observe(nav);
  } else {
    window.addEventListener("resize", setOffsets);
  }

  // tabs: click, or arrow/home/end keys, to switch panels
  for (const box of project.querySelectorAll(".project_tabs")) {
    const tabs = Array.from(box.querySelectorAll('[role="tab"]'));

    const select = (tab) => {
      for (const other of tabs) {
        const selected = other === tab;
        other.setAttribute("aria-selected", selected);
        other.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(
          other.getAttribute("aria-controls")
        );
        if (panel) panel.hidden = !selected;
      }
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (event) => {
        let next = null;
        if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
        if (event.key === "ArrowLeft")
          next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === "Home") next = tabs[0];
        if (event.key === "End") next = tabs[tabs.length - 1];
        if (!next) return;
        event.preventDefault();
        select(next);
        next.focus();
      });
    });
  }

  // section nav: highlight the link of the section being read
  if (nav) {
    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const sections = links.map((link) =>
      document.getElementById(link.getAttribute("href").slice(1))
    );
    const list = nav.querySelector("ul");

    const setCurrent = (current) => {
      for (const link of links) {
        const active = link === current;
        link.classList.toggle("project_nav_active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
      // on narrow screens the nav scrolls sideways: keep the link in view
      if (current && list && list.scrollWidth > list.clientWidth)
        list.scrollLeft = current.parentElement.offsetLeft - 16;
    };

    // a link that was just followed stays highlighted until the reader
    // scrolls again. the short sections at the end of the page can't be
    // scrolled far enough up the screen to be picked by position
    let followed = false;

    // otherwise the current section is the last one that starts above the
    // middle of the screen, or the very last one at the bottom of the page
    const update = () => {
      if (followed) return;
      const middle = window.innerHeight / 2;
      let current = null;
      links.forEach((link, index) => {
        const section = sections[index];
        if (section && section.getBoundingClientRect().top <= middle)
          current = link;
      });
      const page = document.documentElement;
      if (current && window.innerHeight + window.scrollY >= page.scrollHeight - 2)
        current = links[links.length - 1];
      setCurrent(current);
    };

    const follow = (link) => {
      if (!link) return;
      followed = true;
      setCurrent(link);
    };
    const followHash = () =>
      follow(
        links.find((link) => link.getAttribute("href") === window.location.hash)
      );

    for (const link of links) link.addEventListener("click", () => follow(link));
    window.addEventListener("hashchange", followHash);
    for (const type of ["wheel", "touchstart", "keydown", "pointerdown"])
      window.addEventListener(type, () => (followed = false), { passive: true });

    // check the position at most once per frame while scrolling
    let waiting = false;
    const onScroll = () => {
      if (waiting) return;
      waiting = true;
      window.requestAnimationFrame(() => {
        waiting = false;
        update();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    followHash();
    update();
  }
};

// scripts are deferred, so the page is usually parsed by the time this runs
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", createProjectPage);
else createProjectPage();
