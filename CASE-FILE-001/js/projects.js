
const STORAGE_KEY = "caseFile001DiscoveredEvidence";

const projectRecords = {
  breadboard: {
    number: "PROJECT RECORD 001",
    title: "Breadboard Logic Gates",
    description: `CONFIDENTIAL PROJECT REPORT

A practical electronics project involving the construction of logic gates using a breadboard.

OBJECTIVE
To understand how digital logic works through hands-on experimentation with electronic components.

SKILLS IDENTIFIED
- Digital logic
- Electronics
- Circuit construction
- Problem solving

INVESTIGATION NOTE
This project provides evidence of the subject's practical experience with electronic systems.

[PROJECT PHOTOGRAPH PLACEHOLDER]`
  },

  "hour-of-code": {
    number: "PROJECT RECORD 002",
    title: "Hour of Code",
    description: `CONFIDENTIAL PROJECT REPORT

A coding activity completed as part of the subject's learning experience.

OBJECTIVE
To explore programming concepts and develop computational thinking.

SKILLS IDENTIFIED
- Programming
- Logical thinking
- Problem solving

INVESTIGATION NOTE
This record documents the subject's introduction to coding.

[PROJECT PHOTOGRAPH PLACEHOLDER]`
  },

  "lego-ev3": {
    number: "PROJECT RECORD 003",
    title: "LEGO Mindstorms EV3",
    description: `CONFIDENTIAL PROJECT REPORT

A robotics project using LEGO Mindstorms Education EV3 and MakeCode.

OBJECTIVE
To build and program a robot that follows a line and completes a route involving a 90-degree turn.

SYSTEM DETAILS
- Two motors
- One sensor
- LEGO Mindstorms Education EV3
- MakeCode

SKILLS IDENTIFIED
- Robotics
- Programming
- Problem solving
- Logical thinking

INVESTIGATION NOTE
The subject demonstrated practical experience in robotics and automated movement.

[PROJECT PHOTOGRAPH PLACEHOLDER]`
  }
};

const projectCards = document.querySelectorAll(".project-card");
const projectCount = document.getElementById("project-evidence-count");
const progressBar = document.getElementById("project-progress-bar");

const detailPanel = document.getElementById("project-detail");
const detailNumber = document.getElementById("project-detail-number");
const detailTitle = document.getElementById("project-detail-title");
const detailDescription = document.getElementById("project-detail-description");
const closeButton = document.getElementById("close-project");

function getDiscoveredEvidence() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

function updateProjectProgress() {
  const discovered = getDiscoveredEvidence();
  const projectIds = Object.keys(projectRecords);

  const count = projectIds.filter(id =>
    discovered.includes(`project-${id}`)
  ).length;

  if (projectCount) {
    projectCount.textContent = `${count} / 3 RECOVERED`;
  }

  if (progressBar) {
    progressBar.style.width = `${(count / 3) * 100}%`;
  }

  projectCards.forEach(card => {
    const id = `project-${card.dataset.project}`;
    const isDiscovered = discovered.includes(id);

    card.classList.toggle("discovered", isDiscovered);

    const status = card.querySelector(".project-status");

    if (status) {
      status.textContent = isDiscovered
        ? "EVIDENCE RECOVERED ✓"
        : "OPEN PROJECT FILE +";
    }
  });
}

projectCards.forEach(card => {
  card.addEventListener("click", () => {
    const project = projectRecords[card.dataset.project];

    if (!project) return;

    detailNumber.textContent = project.number;
    detailTitle.textContent = project.title;
    detailDescription.textContent = project.description;

    const discovered = getDiscoveredEvidence();
    const evidenceId = `project-${card.dataset.project}`;

    if (!discovered.includes(evidenceId)) {
      discovered.push(evidenceId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(discovered));
    }

    updateProjectProgress();

    detailPanel.hidden = false;

    detailPanel.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  });
});

if (closeButton) {
  closeButton.addEventListener("click", () => {
    detailPanel.hidden = true;
  });
}

updateProjectProgress();
