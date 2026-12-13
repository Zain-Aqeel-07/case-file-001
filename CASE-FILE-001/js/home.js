
/*
  CASE FILE 001 — THE UNKNOWN INDIVIDUAL
  Main interaction, audio and investigation controller
*/

(function () {
  // ==========================================
  // SCREEN ELEMENTS
  // ==========================================

  const headphoneScreen = document.querySelector("#headphone-screen");
  const continueButton = document.querySelector("#continue-entry");
  const muteButton = document.querySelector("#mute-entry");

  const terminal = document.querySelector("#terminal");
  const storyScreen = document.querySelector("#story-screen");
  const howToPlayScreen = document.querySelector("#how-to-play-screen");
  const homepage = document.querySelector("#homepage");
  const investigationGame = document.querySelector("#investigation-game");

  const log = document.querySelector("#terminal-log");

  // ==========================================
  // AUDIO
  // ==========================================

  const radioAudio = document.querySelector("#radio-audio");
  const ambienceAudio = document.querySelector("#ambience-audio");

  // ==========================================
  // LOGIN ELEMENTS
  // ==========================================

  const nameForm = document.querySelector("#name-form");
  const nameInput = document.querySelector("#visitor-name");
  const nameFeedback = document.querySelector("#name-feedback");

  const accessForm = document.querySelector("#access-form");
  const accessInput = document.querySelector("#access-code");
  const accessFeedback = document.querySelector("#access-feedback");

  // ==========================================
  // NAVIGATION BUTTONS
  // ==========================================

  const skipButton = document.querySelector("#skip-intro");
  const startButton = document.querySelector("#start-investigation");
  const beginCaseButton = document.querySelector("#begin-case");
  const backToStoryButton = document.querySelector("#back-to-story");
  const skipGameButton = document.querySelector("#skip-game");
  const replayButton = document.querySelector("#replay-intro");
  const greeting = document.querySelector("#visitor-greeting");

  // ==========================================
  // TERMINAL ELEMENTS
  // ==========================================

  const caseNotification = document.querySelector("#case-notification");
  const openCaseButton = document.querySelector("#open-case-file");
  const secretTerminal = document.querySelector("#secret-terminal");

  // ==========================================
  // GAME ELEMENTS
  // ==========================================

  const gameExit = document.querySelector("#game-exit");
  const gameClueButtons = document.querySelectorAll(".game-clue");
  const gameClueCount = document.querySelector("#game-clue-count");
  const gameStatus = document.querySelector("#game-status");
  const gameProgressBar = document.querySelector("#game-progress-bar");

  const gameClueDetail = document.querySelector("#game-clue-detail");
  const gameClueLabel = document.querySelector("#game-clue-label");
  const gameClueTitle = document.querySelector("#game-clue-title");
  const gameClueDescription = document.querySelector("#game-clue-description");
  const gameCloseClue = document.querySelector("#game-close-clue");

  const gameCompletion = document.querySelector("#game-completion");
  const gameViewPortfolio = document.querySelector("#game-view-portfolio");

  // ==========================================
  // CHECK REQUIRED ELEMENTS
  // ==========================================

  if (
    !headphoneScreen ||
    !continueButton ||
    !muteButton ||
    !terminal ||
    !storyScreen ||
    !howToPlayScreen ||
    !homepage ||
    !investigationGame ||
    !log ||
    !nameForm ||
    !nameInput ||
    !accessForm ||
    !accessInput ||
    !skipButton ||
    !startButton ||
    !beginCaseButton ||
    !backToStoryButton ||
    !skipGameButton
  ) {
    console.error("CASE FILE 001: Required HTML element missing.");
    return;
  }

  // ==========================================
  // STORAGE
  // ==========================================

  const sessionKey = "caseFile001IntroSeen";
  const nameKey = "caseFile001VisitorName";
  const clueKey = "caseFile001GameClues";

  let finished = false;
  let soundEnabled = true;
  let timers = [];

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // ==========================================
  // GAME CLUE INFORMATION
  // ==========================================

  const clues = {
    1: {
      title: "LAST KNOWN LOCATION",
      description:
        "The subject was last seen near the university district. " +
        "Witness records suggest the disappearance was planned. " +
        "The location has been added to the investigation report."
    },

    2: {
      title: "RECOVERED MESSAGE",
      description:
        "A final message was recovered from the subject's records. " +
        "It contains an unusual reference to CASE FILE 001. " +
        "The message has been secured as evidence."
    },

    3: {
      title: "UNKNOWN CONTACT",
      description:
        "An unidentified contact appears repeatedly in the subject's records. " +
        "Their identity remains unconfirmed, but the connection is now documented."
    },

    4: {
      title: "THE IDENTITY REVEALED",
      description:
        "The final records have been decrypted. " +
        "The Unknown Individual is Zain. " +
        "The disappearance was a cover story. " +
        "CASE FILE 001 is not a missing-person report. " +
        "It is the subject's personal archive."
    }
  };

  // ==========================================
  // GREETING
  // ==========================================

  function updateGreeting() {
    const name = sessionStorage.getItem(nameKey);

    if (greeting) {
      greeting.textContent = name
        ? "WELCOME, " + name.toUpperCase() + "."
        : "WELCOME, INVESTIGATOR.";
    }
  }

  // ==========================================
  // TIMER CONTROLS
  // ==========================================

  function stopTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  // ==========================================
  // AUDIO CONTROLS
  // ==========================================

  function stopAudio() {
    if (radioAudio) {
      radioAudio.pause();
      radioAudio.currentTime = 0;
    }

    if (ambienceAudio) {
      ambienceAudio.pause();
      ambienceAudio.currentTime = 0;
    }
  }

  function playAudio(audio) {
    if (!soundEnabled || !audio) return;

    audio.play().catch(function (error) {
      console.log("Audio playback error:", error);
    });
  }

  // ==========================================
  // SCREEN CONTROLS
  // ==========================================

  function showScreen(screen) {
    headphoneScreen.hidden = true;
    terminal.hidden = true;
    storyScreen.hidden = true;
    howToPlayScreen.hidden = true;
    homepage.hidden = true;
    investigationGame.hidden = true;

    screen.hidden = false;
    screen.classList.add("is-revealed");

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth"
    });
  }

  // ==========================================
  // ENTER SYSTEM
  // ==========================================

  function enterSystem(withSound) {
    soundEnabled = withSound;

    if (soundEnabled) {
      playAudio(ambienceAudio);
    }

    if (sessionStorage.getItem(sessionKey) === "true") {
      updateGreeting();
      showScreen(homepage);
      return;
    }

    showScreen(terminal);

    if (caseNotification && secretTerminal) {
      caseNotification.style.display = "";
      secretTerminal.hidden = true;
    }
  }

  // ==========================================
  // STORY SCREEN
  // ==========================================

  function revealStory() {
    if (finished) return;

    finished = true;
    stopTimers();

    sessionStorage.setItem(sessionKey, "true");
    showScreen(storyScreen);

    playAudio(radioAudio);
  }

  // ==========================================
  // NORMAL PORTFOLIO
  // ==========================================

  function openDashboard() {
    finished = true;
    stopTimers();

    sessionStorage.setItem(sessionKey, "true");
    updateGreeting();

    showScreen(homepage);
    playAudio(ambienceAudio);
  }

  // ==========================================
  // HOW TO PLAY
  // ==========================================

  function openHowToPlay() {
    stopTimers();
    showScreen(howToPlayScreen);
  }

  function returnToStory() {
    showScreen(storyScreen);
    playAudio(radioAudio);
  }

  // ==========================================
  // INVESTIGATION GAME
  // ==========================================

  function openInvestigation() {
    finished = true;
    stopTimers();

    sessionStorage.setItem(sessionKey, "true");
    updateGreeting();

    showScreen(investigationGame);

    updateGameProgress();
    playAudio(ambienceAudio);
  }

  // ==========================================
  // LOAD AND VALIDATE SAVED CLUES
  // ==========================================

  function getRecoveredClues() {
    try {
      const saved = JSON.parse(localStorage.getItem(clueKey));

      if (!Array.isArray(saved)) return [];

      return [...new Set(saved.filter(function (clue) {
        return ["1", "2", "3", "4"].includes(clue);
      }))];
    } catch (error) {
      return [];
    }
  }

  // ==========================================
  // UPDATE GAME PROGRESS
  // ==========================================

  function updateGameProgress() {
    const recovered = getRecoveredClues();
    const count = recovered.length;
    const percentage = (count / 4) * 100;

    if (gameClueCount) {
      gameClueCount.textContent = count + " / 4";
    }

    if (gameProgressBar) {
      gameProgressBar.style.width = percentage + "%";
    }

    if (gameStatus) {
      gameStatus.textContent =
        count === 4 ? "COMPLETE" : "IN PROGRESS";
    }

    gameClueButtons.forEach(function (button) {
      const clueNumber = button.dataset.clue;

      button.classList.toggle(
        "recovered",
        recovered.includes(clueNumber)
      );
    });

    if (gameCompletion) {
      gameCompletion.hidden = count !== 4;
    }
  }

  // ==========================================
  // OPEN AND RECOVER A CLUE
  // ==========================================

  gameClueButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const clueNumber = button.dataset.clue;
      const clue = clues[clueNumber];

      if (!clue) return;

      const recovered = getRecoveredClues();

      if (!recovered.includes(clueNumber)) {
        recovered.push(clueNumber);
        localStorage.setItem(clueKey, JSON.stringify(recovered));
      }

      if (gameClueLabel) {
        gameClueLabel.textContent = "EVIDENCE " + clueNumber;
      }

      if (gameClueTitle) {
        gameClueTitle.textContent = clue.title;
      }

      if (gameClueDescription) {
        gameClueDescription.textContent = clue.description;
      }

      if (gameClueDetail) {
        gameClueDetail.hidden = false;
        gameClueDetail.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "nearest"
        });
      }

      updateGameProgress();
    });
  });

  // ==========================================
  // CLOSE CLUE DETAILS
  // ==========================================

  if (gameCloseClue) {
    gameCloseClue.addEventListener("click", function () {
      if (gameClueDetail) {
        gameClueDetail.hidden = true;
      }
    });
  }

  // ==========================================
  // EXIT GAME
  // ==========================================

  if (gameExit) {
    gameExit.addEventListener("click", openDashboard);
  }

  // ==========================================
  // VIEW PORTFOLIO
  // ==========================================

  if (gameViewPortfolio) {
    gameViewPortfolio.addEventListener("click", openDashboard);
  }

  // ==========================================
  // RESET EXPERIENCE
  // ==========================================

  function resetExperience() {
    sessionStorage.removeItem(sessionKey);
    sessionStorage.removeItem(nameKey);
    localStorage.removeItem(clueKey);

    stopAudio();
    window.location.reload();
  }

  // ==========================================
  // INTRO BUTTONS
  // ==========================================

  continueButton.addEventListener("click", function () {
    enterSystem(true);
  });

  muteButton.addEventListener("click", function () {
    enterSystem(false);
  });

  if (replayButton) {
    replayButton.addEventListener("click", resetExperience);
  }

  skipButton.addEventListener("click", revealStory);

  // STORY → HOW TO PLAY
  startButton.addEventListener("click", openHowToPlay);

  // HOW TO PLAY → GAME
  beginCaseButton.addEventListener("click", openInvestigation);

  // HOW TO PLAY → STORY
  backToStoryButton.addEventListener("click", returnToStory);

  // STORY → SKIP GAME → DASHBOARD
  skipGameButton.addEventListener("click", openDashboard);

  // ==========================================
  // INITIAL SCREEN
  // ==========================================

  if (sessionStorage.getItem(sessionKey) === "true") {
    finished = true;
    updateGreeting();
    showScreen(homepage);
  } else {
    showScreen(headphoneScreen);
  }

  // ==========================================
  // TERMINAL BOOT SEQUENCE
  // ==========================================

  const bootLines = [
    "INITIALIZING CASE FILE 001 SYSTEM...",
    "STARTING REMOTE ACCESS TERMINAL...",
    "CHECKING SYSTEM CONFIGURATION...",
    "LOADING CORE SECURITY MODULES...",
    "ESTABLISHING ENCRYPTED CONNECTION...",
    "SEARCHING FOR AVAILABLE DATABASES...",
    "CONNECTING TO CLASSIFIED SERVER...",
    "VERIFYING CONNECTION INTEGRITY...",
    "BYPASSING INITIAL SECURITY PROTOCOLS...",
    "RETRIEVING CLASSIFIED ARCHIVE...",
    "SCANNING AVAILABLE CASE RECORDS...",
    "INDEXING SUBJECT INFORMATION...",
    "ACCESSING RESTRICTED FILE DIRECTORY...",
    "LOCATING CASE FILE 001...",
    "FILE LOCATION CONFIRMED.",
    "ANALYZING AUTHORIZATION REQUIREMENTS...",
    "CHECKING VISITOR CREDENTIALS...",
    "WARNING: UNIDENTIFIED VISITOR DETECTED.",
    "INITIATING IDENTITY VERIFICATION...",
    "PLEASE IDENTIFY YOURSELF."
  ];

  function writeLine(line, onDone) {
    const row = document.createElement("p");
    row.className = "term-line";

    const characters = document.createElement("span");
    const cursor = document.createElement("span");

    cursor.className = "cursor";
    cursor.textContent = "▍";

    row.append(characters, cursor);
    log.append(row);

    let index = 0;

    function typeNext() {
      if (finished) return;

      index++;
      characters.textContent = line.slice(0, index);

      if (index < line.length) {
        const timer = setTimeout(typeNext, reduceMotion ? 0 : 28);
        timers.push(timer);
      } else {
        cursor.remove();

        if (onDone) onDone();
      }
    }

    typeNext();
  }

  function playLines(lines, onDone) {
    let index = 0;

    function next() {
      if (finished) return;

      if (index >= lines.length) {
        if (onDone) onDone();
        return;
      }

      writeLine(lines[index++], function () {
        log.scrollTop = log.scrollHeight;

        const timer = setTimeout(
          next,
          reduceMotion ? 0 : 300
        );

        timers.push(timer);
      });
    }

    next();
  }

  // ==========================================
  // OPEN CASE FILE
  // ==========================================

  if (caseNotification && openCaseButton && secretTerminal) {
    openCaseButton.addEventListener("click", function () {
      caseNotification.style.display = "none";
      secretTerminal.hidden = false;

      log.textContent = "";

      playLines(bootLines, function () {
        nameForm.hidden = false;
        nameInput.focus();
      });
    });
  }

  // ==========================================
  // NAME VERIFICATION
  // ==========================================

  nameForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();

    if (!name) {
      nameFeedback.textContent = "NAME REQUIRED. TRY AGAIN.";
      return;
    }

    sessionStorage.setItem(nameKey, name);

    nameForm.hidden = true;
    accessForm.hidden = false;
    accessInput.focus();
  });

  // ==========================================
  // CLEARANCE CODE VERIFICATION
  // ==========================================

  accessForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (accessInput.value.trim() !== "001") {
      accessFeedback.textContent =
        "ACCESS DENIED. CLEARANCE CODE INVALID.";

      accessInput.select();
      return;
    }

    accessForm.hidden = true;

    const name =
      sessionStorage.getItem(nameKey) || "INVESTIGATOR";

    const successLines = [
      "IDENTITY CONFIRMED.",
      "CLEARANCE CODE ACCEPTED.",
      "ACCESS GRANTED.",
      "WELCOME, " + name.toUpperCase() + ".",
      "OPENING CASE FILE 001..."
    ];

    playLines(successLines, function () {
      const timer = setTimeout(
        revealStory,
        reduceMotion ? 0 : 900
      );

      timers.push(timer);
    });
  });

})();


// ==========================================
// HOMEPAGE — LIVE EVIDENCE PROGRESS
// ==========================================

(function () {
  const STORAGE_KEY = "caseFile001DiscoveredEvidence";

  const aboutIds = [
    "about-identity",
    "about-background",
    "about-skills",
    "about-interests",
    "about-future"
  ];

  const projectIds = [
    "project-breadboard",
    "project-hour-of-code",
    "project-lego-ev3"
  ];

  const totalCount = document.getElementById("home-evidence-count");
  const aboutCount = document.getElementById("mission-about-progress");
  const projectCount = document.getElementById("mission-project-progress");
  const progressBar = document.getElementById("home-progress-bar");

  const finalStatus = document.getElementById("final-file-status");
  const finalLock = document.getElementById("final-file-lock");
  const finalButton = document.getElementById("open-final-file");
  const finalContent = document.getElementById("final-file-content");

  function updateHomeProgress() {
    let discovered = [];

    try {
      discovered = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      if (!Array.isArray(discovered)) {
        discovered = [];
      }
    } catch (error) {
      discovered = [];
    }

    const about = aboutIds.filter(id =>
      discovered.includes(id)
    ).length;

    const projects = projectIds.filter(id =>
      discovered.includes(id)
    ).length;

    const total = about + projects;
    const complete = total === 8;

    if (totalCount) {
      totalCount.textContent = `${total} / 8 RECOVERED`;
    }

    if (aboutCount) {
      aboutCount.textContent = `${about} / 5 RECOVERED`;
    }

    if (projectCount) {
      projectCount.textContent = `${projects} / 3 RECOVERED`;
    }

    if (progressBar) {
      progressBar.style.width = `${(total / 8) * 100}%`;
    }

    if (finalStatus) {
      finalStatus.textContent = complete
        ? "All evidence recovered. Final file unlocked."
        : `${8 - total} records remaining to unlock.`;
    }

    if (finalLock) {
      finalLock.textContent = complete
        ? "✓ UNLOCKED"
        : "▣ LOCKED";
    }

    if (finalButton) {
      finalButton.disabled = !complete;

      finalButton.textContent = complete
        ? "OPEN FINAL FILE →"
        : "ACCESS RESTRICTED";
    }
  }

  if (finalButton && finalContent) {
    finalButton.addEventListener("click", function () {
      if (finalButton.disabled) return;

      finalContent.hidden = false;

      finalContent.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    });
  }

  updateHomeProgress();

  window.addEventListener("pageshow", updateHomeProgress);
  window.addEventListener("storage", updateHomeProgress);
  window.addEventListener("focus", updateHomeProgress);
})();
