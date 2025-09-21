export class SurveyView {
  constructor() {
    this.professionScreen = document.getElementById(
      "professionSelectionScreen"
    );
    this.surveyScreen = document.getElementById("surveyScreen");
    this.thankYouScreen = document.getElementById("thankYouScreen");

    this.professionButtonsContainer =
      document.getElementById("profession-buttons");
    this.surveyTitle = document.getElementById("surveyTitle");
    this.questionText = document.getElementById("questionText");
    this.starRatingContainer = document.getElementById("starRating");
    this.nextButton = document.getElementById("nextButton");
    this.backToHomeButton = document.getElementById("backToHomeButton");


    this.questionCounter = document.getElementById("questionCounter");
    this.totalQuestions = document.getElementById("totalQuestions");

    this.currentRating = 0;
  }

  renderProfessionChoices(professions, handler) {
    this.professionButtonsContainer.innerHTML = "";
    professions.forEach((prof) => {
      const button = document.createElement("button");
      button.className = "profession-button";
      button.dataset.profession = prof.key;
      button.textContent = prof.title;
      button.addEventListener("click", () => handler(prof.key));
      this.professionButtonsContainer.appendChild(button);
    });
  }

  renderQuestion(professionTitle, question, index, total, ratingHandler) {
    this.surveyTitle.textContent = `Menilai ${professionTitle}`;
    this.questionText.textContent = question;
    this.questionCounter.textContent = index + 1;
    this.totalQuestions.textContent = total;
    this.currentRating = 0;
    this.nextButton.disabled = true;

    this.starRatingContainer.innerHTML = "";
    for (let i = 1; i <= 5; i++) {
      const star = document.createElement("span");
      star.className = "star";
      star.dataset.value = i;
      star.innerHTML = "&#9734;"; // Bintang kosong

      star.addEventListener("mouseover", this.handleStarMouseOver);
      star.addEventListener("mouseout", this.handleStarMouseOut);
      star.addEventListener("click", (e) =>
        this.handleStarClick(e, ratingHandler)
      );

      this.starRatingContainer.appendChild(star);
    }
  }

  handleStarMouseOver = (e) => {
    const stars = this.starRatingContainer.children;
    for (let i = 0; i < e.target.dataset.value; i++) {
      stars[i].classList.add("hover");
    }
  };

  handleStarMouseOut = () => {
    Array.from(this.starRatingContainer.children).forEach((s) =>
      s.classList.remove("hover")
    );
  };

  handleStarClick = (e, ratingHandler) => {
    this.currentRating = e.target.dataset.value;
    const stars = this.starRatingContainer.children;
    for (let i = 0; i < 5; i++) {
      if (i < this.currentRating) {
        stars[i].classList.add("selected");
        stars[i].innerHTML = "&#9733;";
      } else {
        stars[i].classList.remove("selected");
        stars[i].innerHTML = "&#9734;";
      }
    }
    this.nextButton.disabled = false;
    this.nextButton.onclick = () => ratingHandler(this.currentRating);
  };

  showScreen(screenName) {
    this.professionScreen.classList.remove("active");
    this.surveyScreen.classList.remove("active");
    this.thankYouScreen.classList.remove("active");

    if (screenName === "survey") this.surveyScreen.classList.add("active");
    else if (screenName === "thankYou")
      this.thankYouScreen.classList.add("active");
    else this.professionScreen.classList.add("active");
  }

  bindBackToHome(handler) {
    this.backToHomeButton.addEventListener("click", handler);
  }
}
