import loginPages from "../Pages/LoginPages";
import loginData from "../fixtures/DataLogin.json";

describe('Login Positive Case - OrangeHRM', () => {
  beforeEach(() => {
    cy.intercept('GET', '/web/index.php/core/i18n/messages').as('getMessages');
    loginPages.visit();
  });

  it('TC_Login_01 - Login dengan data valid', () => {
    loginPages.fillUsername(loginData.validUser.username);
    loginPages.fillPassword(loginData.validUser.password);
    loginPages.clickLogin();

    cy.wait('@getMessages').its('response.statusCode').should('eq', 200);
    cy.url().should('include', '/dashboard');
  });

  it('TC_Login_02 - Login dengan username lowercase', () => {
    loginPages.fillUsername(loginData.lowercaseUser.username);
    loginPages.fillPassword(loginData.lowercaseUser.password);
    loginPages.clickLogin();

    cy.wait('@getMessages').its('response.statusCode').should('eq', 200);
    cy.url().should('include', '/dashboard');
  });

  it('TC_Login_009: Forgot password with valid username', () => {
    loginPages.clickForgotPassword();
    cy.url().should('include', '/requestPasswordResetCode');

    loginPages.typeResetUsername(loginData.validUser.username);
    loginPages.clickResetSubmit();

    cy.get('.orangehrm-card-container').should('contain.text', 'Reset Password link sent successfully');
  });

  it('TC_Login_010: Click Cancel on reset password page', () => {
    loginPages.clickForgotPassword();
    cy.url().should('include', '/requestPasswordResetCode');

    loginPages.clickCancelReset();
    cy.url().should('include', '/auth/login');
  });


});




