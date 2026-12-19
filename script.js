(() => {
  window.addEventListener("DOMContentLoaded", () => {
    const hexagons = document.getElementById("hexagons");
    const exercismLanguages = [
      { name: "ruby", color: "red", hex: "#FE5353", count: 54 },
      { name: "kotlin", color: "orange", hex: "#EB6D37", count: 37 },
      { name: "javascript", color: "yellow", hex: "#D1AC45", count: 32 },
      { name: "python", color: "green", hex: "#68D145", count: 57 },
      { name: "C", color: "cyan", hex: "#53CDFE", count: 38 },
      { name: "powershell", color: "cyan", hex: "#4B62F7", count: 97 },
      { name: "elixir", color: "purple", hex: "#9B40F0", count: 75 },
      { name: "bash", color: "grey", hex: "#33363F", count: 56 },
    ]; 
    
    const hexagonTemplate = document.getElementById("hexagon-template");

    exercismLanguages.forEach(lang => {
      const clone = hexagonTemplate.content.cloneNode(true).firstElementChild;
      clone.style.color = (lang.name === "bash") ? lang.color : lang.hex;
      const svg = clone.querySelector("svg");
      svg.setAttribute("flood-color", lang.hex);
      svg.setAttribute("stroke", lang.hex);
      svg.setAttribute("filter", `url(#glow-${lang.color})`);
      clone.querySelector("div").textContent = `${lang.name}: ${lang.count}`;
      hexagons.appendChild(clone);
    });



    const projects = document.getElementById("projects");
    const projectTemplate = document.getElementById("project-card-template");
    const projectInfo = [
      { name: "quick-math", bg: "#09090a", overview: "A Phoenix web app game to practice mental math.", point1: "Implemented quiz logic in JS to manage question progression, user responses and timed quiz sessions.", point2: "Developed scoring logic to calculate accuracy, track response times and generate quiz results.", link: "https://github.com/rihha7/quick-math" },
      { name: "study-vault", bg: "#000000", overview: "A Phoenix web app to create flashcards, store notes and track progress.", point1: "Implemented dynamic calendar generation and year activity heatmap using JavaScript date calculations.", point2: "Developed client-side input validation, sanitisation and password visibility controls for login.", link: "https://github.com/rihha7/study-vault" },
      { name: "asdf setup", bg: "#09090a", overview: "A shell script to install and update asdf plugins to latest release.", point1: "Automated plugin installation and version updates, detecting existing releases and fetching the latest stable versions.", point2: "Refactored update logic into reusable Bash scripts with error handling and consolidated user feedback.", link: "https://github.com/rihha7/personal-asdf-setup" },
      { name: "time-display", bg: "#000000", overview: "Displays both analog and digital clock formats for user's local time.", point1: "Developed modular JavaScript utilities for clock displays, timer logic and input validation.", point2: "Implemented timer controls with pause, resume and stop functionality.", link: "https://github.com/rihha7/time-display" },
      { name: "date-display", bg: "#09090a", overview: "A simple Phoenix web app to display the current date.", point1: "Implemented server-side date calculations and dynamic date values through the Phoenix controller.", point2: "Integrated Gettext localisation with dynamic multilingual support across English, German and Spanish.", link: "https://github.com/rihha7/date-display" },
    ]
    const phoenixLangColors = [
      ["JS", "gold"], ["HTML", "#EB6D37"], ["tailwind", "#53CDFE"], ["CSS", "#4B62F7"], ["elixir", "#9B40F0"]
    ];
    const projectLang = document.createElement("div");
    projectLang.style.cssText = `border: 1.5px solid; border-radius: 2px; padding: 1.5px 4px 1px 5.5px; font-weight: 700; font-size: 0.7rem;`;


    projectInfo.forEach(project => {
      const clone = projectTemplate.content.cloneNode(true).firstElementChild;
      clone.style.backgroundColor = project.bg;
      clone.querySelector("#project-name").textContent = project.name;
      const projectLangs = clone.querySelector("#project-langs");

      if (project.name !== "asdf setup") {
        phoenixLangColors.forEach(([lang, color]) => {
          const divClone = projectLang.cloneNode("true");
          divClone.textContent = lang
          divClone.style.borderColor = color;
          projectLangs.appendChild(divClone);
        });
      } else {
        const divClone = projectLang.cloneNode("true");
        divClone.textContent = "bash";
        divClone.style.borderColor = "#68D145";
        projectLangs.appendChild(divClone);
      }

      clone.querySelector("#project-overview").textContent = project.overview;
      clone.querySelector("#project-point1").textContent = project.point1;
      clone.querySelector("#project-point2").textContent = project.point2;
      if (project.name === "study-vault") clone.querySelector("#project-incomplete").style.display = "block";
      clone.querySelector("#project-link").setAttribute("href", project.link);

      projects.appendChild(clone);
    });
  });
})();
