import loginPages from "../Pages/LoginPages";
import loginData from "../fixtures/DataLogin.json";

describe('Login Negative Case - OrangeHRM', () => {
  beforeEach(() => {
    cy.intercept('GET', '/web/index.php/core/i18n/messages').as('getMessages');
    loginPages.visit();
  });

  it('TC_Login_03 - Invalid password', () => {
    loginPages.fillUsername(loginData.invalidPassword.username);
    loginPages.fillPassword(loginData.invalidPassword.password);
    loginPages.clickLogin();

    cy.wait('@getMessages').its('response.statusCode').should('eq', 200);
    loginPages.getErrorMessage();
  });

  it('TC_Login_04 - Invalid username', () => {
    loginPages.fillUsername(loginData.invalidUsername.username);
    loginPages.fillPassword(loginData.invalidUsername.password);
    loginPages.clickLogin();

    cy.wait('@getMessages').its('response.statusCode').should('eq', 200);
    loginPages.getErrorMessage();
  });

  it('TC_Login_05 - Invalid username & password', () => {
    loginPages.fillUsername(loginData.invalidUsernamePassword.username);
    loginPages.fillPassword(loginData.invalidUsernamePassword.password);
    loginPages.clickLogin();

    cy.wait('@getMessages').its('response.statusCode').should('eq', 200);
    loginPages.getErrorMessage();
  });

  it('TC_Login_06 - Empty credentials', () => {
    loginPages.fillUsername(loginData.invalidEmpty.username);
    loginPages.fillPassword(loginData.invalidEmpty.password);
    loginPages.clickLogin();

    loginPages.getRequiredMessage().should('contain', 'Required');
  });

  it('TC_Login_07 - Empty password only', () => {
    loginPages.fillUsername(loginData.EmptyPasword.username);
    loginPages.fillPassword(loginData.EmptyPasword.password);
    loginPages.clickLogin();

    loginPages.getRequiredMessage().should('contain', 'Required');
  });

  it('TC_Login_08 - Empty username only', () => {
    loginPages.fillUsername(loginData.EmptyUsername.username);
    loginPages.fillPassword(loginData.EmptyUsername.password);
    loginPages.clickLogin();

    loginPages.getRequiredMessage().should('contain', 'Required');
  });
});
