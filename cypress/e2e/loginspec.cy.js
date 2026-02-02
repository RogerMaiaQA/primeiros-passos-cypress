

const selectorlist = {
usernameField: '[name="username"]',
passwordField: '[name="password"]',
loginButton: '.oxd-button',
sectionTitleTopbar: '.oxd-topbar-header-breadcrumb > .oxd-text',
wrongCredentialAlert: '.oxd-alert-content'
}


describe('Orange HRM', () => {
  it('Login - Success', () => {
cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
cy.get(selectorlist.usernameField).type('Admin')
cy.get(selectorlist.passwordField).type('admin123')
cy.get(selectorlist.loginButton).click()
cy.get(selectorlist.sectionTitleTopbar).contains('Dashboard')
})
it('Login - Fail', () => {
cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
cy.get(selectorlist.usernameField).type('Test')
cy.get(selectorlist.passwordField).type('Teste')
cy.get(selectorlist.loginButton).click()
cy.get(selectorlist.wrongCredentialAlert)

})
})