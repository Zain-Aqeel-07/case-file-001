
const evidenceRecords = {
  identity: {
    number: "EVIDENCE 001",
    title: "About Me",
    description: "My name is Zain, and I am a first-year international student at ADA University, currently studying Electrical and Electronics Engineering. I am a curious and creative person who enjoys learning new things, exploring technology, and working on practical projects. I have an interest in design, robotics, and electronics, and I enjoy turning ideas into something tangible."
  },

  background: {
    number: "EVIDENCE 002",
    title: "Background",
    description: "Nationality: Pakistani\n\nPrevious Residence: Dubai, United Arab Emirates\n\nUniversity: ADA University, Azerbaijan\n\nProgram: Electrical and Electronics Engineering (BSEEE)\n\nSchools: Al Salam Private School and Cambridge International School.\n\nExtracurricular Activities: I have participated in Model United Nations (MUN), where I developed my public speaking, research, teamwork, and debate skills.\n\nSports: Football and martial arts, including MMA, boxing, and kickboxing."
  },

  skills: {
    number: "EVIDENCE 003",
    title: "Skills",
    description: "TECHNICAL SKILLS\n\n• Computer-Aided Design (CAD)\n• Basic electronics and circuit assembly\n• Breadboard and logic gate construction\n• Robotics and LEGO Mindstorms EV3\n• Power tool handling and practical workshop skills\n• Basic machinery handling\n• Technical problem-solving\n\nPERSONAL SKILLS\n\n• Teamwork and collaboration\n• Communication and public speaking\n• Research and critical thinking\n• Creativity and design thinking\n• Adaptability and willingness to learn\n• Discipline and perseverance through sports and martial arts."
  },

  interests: {
    number: "EVIDENCE 004",
    title: "Interests",
    description: "TECHNOLOGY & ENGINEERING\n\nI enjoy exploring technology, electronics, robotics, and how things work. I am especially interested in practical projects that allow me to turn ideas into real designs and creations.\n\nDESIGN & CREATIVITY\n\nI enjoy design and creating things, particularly through CAD and other computer-based design tools.\n\nSPORTS & FITNESS\n\nFootball and martial arts are important interests of mine. I enjoy MMA, boxing, and kickboxing, which challenge me physically and mentally.\n\nLEARNING & DISCOVERY\n\nI enjoy exploring new subjects, developing new skills, and discovering opportunities beyond the classroom."
  },

  future: {
    number: "EVIDENCE 005",
    title: "Future Plans",
    description: "My goal is to develop a strong career in Electrical and Electronics Engineering and contribute to meaningful technological advancements.\n\nI am particularly interested in aerospace engineering, electronics, space technology, and advanced engineering systems.\n\nOne of my biggest ambitions is to work on projects connected to space exploration and potentially contribute to organizations such as NASA in the future.\n\nI hope to continue developing my technical knowledge, gaining practical experience, and working on innovative projects that can make a difference."
  }
};

const STORAGE_KEY = "caseFile001DiscoveredEvidence";

const evidenceCards = document.querySelectorAll(".evidence-card");
const detailPanel = document.getElementById("evidence-detail");
const detailNumber = document.getElementById("detail-number");
const detailTitle = document.getElementById("detail-title");
const detailDescription = document.getElementById("detail-description");
const closeButton = document.getElementById("close-evidence");

const evidenceCount = document.getElementById("evidence-count");
const progressBar = document.getElementById("evidence-progress-bar");

function getDiscoveredEvidence() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

function updateProgress() {
  const discovered = getDiscoveredEvidence();
  const aboutEvidence = discovered.filter(id =>
    id.startsWith("about-")
  );

  const total = Object.keys(evidenceRecords).length;
  const count = aboutEvidence.length;

  if (evidenceCount) {
    evidenceCount.textContent = `${count} / ${total} DISCOVERED`;
  }

  if (progressBar) {
    progressBar.style.width = `${(count / total) * 100}%`;
  }

  evidenceCards.forEach(card => {
    const id = `about-${card.dataset.evidence}`;
    const isDiscovered = discovered.includes(id);
    const openLabel = card.querySelector(".evidence-open");

    card.classList.toggle("discovered", isDiscovered);

    if (openLabel) {
      openLabel.textContent = isDiscovered
        ? "RECORD RECOVERED ✓"
        : "OPEN RECORD +";
    }
  });
}

evidenceCards.forEach(card => {
  card.addEventListener("click", () => {
    const record = evidenceRecords[card.dataset.evidence];

    if (!record) return;

    detailNumber.textContent = record.number;
    detailTitle.textContent = record.title;
    detailDescription.textContent = record.description;

    const discovered = getDiscoveredEvidence();
    const evidenceId = `about-${card.dataset.evidence}`;

    if (!discovered.includes(evidenceId)) {
      discovered.push(evidenceId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(discovered));
    }

    updateProgress();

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

updateProgress();
