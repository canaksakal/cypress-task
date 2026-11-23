import HeaderComponent from "./components/header.component";

export default class BasePage {
  header = new HeaderComponent();

  constructor(path = "/") {
    this.path = path;
  }

  visit() {
    cy.visit(this.path);
    return this;
  }
}
