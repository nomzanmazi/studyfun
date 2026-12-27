    const questions = [
      { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter"], answer: 1 },
      { q: "What is 9 × 7?", options: ["63", "56", "72"], answer: 0 },
      { q: "Which word is a synonym of 'happy'?", options: ["Tired", "Joyful", "Angry"], answer: 1 },
      { q: "What do plants use to make food?", options: ["Moonlight", "Sunlight", "Sand"], answer: 1 },
      { q: "Which shape has three sides?", options: ["Square", "Circle", "Triangle"], answer: 2 }
    ];
    let currentQuestion = 0;
    let score = 0;
    let answered = false;
    const modal = document.getElementById("quizModal");
    const progress = document.getElementById("modalProgress");
    const questionText = document.getElementById("questionText");
    const options = document.getElementById("options");

    function renderQuestion() {
      answered = false;
      progress.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
      questionText.textContent = `${currentQuestion + 1}. ${questions[currentQuestion].q}`;
      options.innerHTML = "";
      questions[currentQuestion].options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "quiz-option";
        button.textContent = option;
        button.addEventListener("click", () => chooseAnswer(index, button));
        options.appendChild(button);
      });
    }
    function chooseAnswer(index, button) {
      if (answered) return;
      answered = true;
      const correct = questions[currentQuestion].answer;
      if (index === correct) { score++; button.classList.add("correct"); }
      else {
        button.classList.add("wrong");
        options.children[correct].classList.add("correct");
      }
      setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) renderQuestion();
        else showResult();
      }, 700);
    }
    function showResult() {
      progress.style.width = "100%";
      questionText.textContent = `You scored ${score} out of ${questions.length}!`;
      options.innerHTML = `<button class="primary-button" id="playAgain" style="width:100%">Play again</button>`;
      document.getElementById("playAgain").addEventListener("click", openQuiz);
      const streak = document.getElementById("streakCount");
      streak.textContent = String(Number(streak.textContent) + (score >= 4 ? 1 : 0));
      localStorage.setItem("studyfun-best-score", String(Math.max(score, Number(localStorage.getItem("studyfun-best-score") || 0))));
    }
    function openQuiz() {
      currentQuestion = 0; score = 0;
      modal.classList.add("open");
      renderQuestion();
      document.getElementById("closeQuiz").focus();
    }
    function closeQuiz() { modal.classList.remove("open"); }
    document.getElementById("openQuiz").addEventListener("click", openQuiz);
    document.getElementById("startLearning").addEventListener("click", openQuiz);
    document.getElementById("exploreGames").addEventListener("click", () => document.getElementById("games").scrollIntoView());
    document.getElementById("closeQuiz").addEventListener("click", closeQuiz);
    modal.addEventListener("click", event => { if (event.target === modal) closeQuiz(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeQuiz(); });
    document.getElementById("menuButton").addEventListener("click", event => {
      const links = document.getElementById("navLinks");
      const open = links.classList.toggle("mobile-open");
      event.currentTarget.setAttribute("aria-expanded", open);
    });
    document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", () => {
      document.getElementById("navLinks").classList.remove("mobile-open");
      document.getElementById("menuButton").setAttribute("aria-expanded", "false");
    }));
