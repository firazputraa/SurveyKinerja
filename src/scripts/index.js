import { state } from "./model/index.js";
import { SurveyView } from "./view/index.js";
import { SurveyPresenter } from "./presenter/index.js";
import "../styles/style.css";

document.addEventListener("DOMContentLoaded", () => {
  new SurveyPresenter(state, new SurveyView());
});
