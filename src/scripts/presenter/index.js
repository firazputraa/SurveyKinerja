import { surveyData } from "../model/index.js";

export class SurveyPresenter {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    const professions = Object.keys(surveyData).map((key) => ({
      key: key,
      title: surveyData[key].title,
    }));

    this.view.renderProfessionChoices(professions, this.handleProfessionSelect);
    this.view.bindBackToHome(this.handleBackToHome);
    this.view.showScreen("start");
  }

  handleProfessionSelect = (professionKey) => {
    this.model.selectedProfession = professionKey;
    this.model.currentQuestionIndex = 0;
    this.model.ratings = [];
    this.view.showScreen("survey");
    this.displayCurrentQuestion();
  };

  displayCurrentQuestion() {
    const profession = this.model.selectedProfession;
    const index = this.model.currentQuestionIndex;
    const data = surveyData[profession];

    this.view.renderQuestion(
      data.title,
      data.questions[index],
      index,
      data.questions.length,
      this.handleRatingSubmit
    );
  }

  handleRatingSubmit = (rating) => {
    this.model.ratings.push(rating);
    this.model.currentQuestionIndex++;

    const profession = this.model.selectedProfession;
    const index = this.model.currentQuestionIndex;
    const total = surveyData[profession].questions.length;

    if (index < total) {
      this.displayCurrentQuestion();
    } else {
      console.log("Hasil rating:", this.model.ratings);
      this.view.showScreen("thankYou");
    }
  };

  handleBackToHome = () => {
    this.model.resetSurvey();
    this.view.showScreen("start");
  };
}
