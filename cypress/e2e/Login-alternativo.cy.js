describe('Login Alternativo', () => {
    beforeEach(() => {
        cy.visit('https://adopet-frontend-cypress.vercel.app/');
        cy.get('.header__message').click();
});


it('Deve fazer login de forma alternativa na página principal', () => {
cy.login('sabrinad@email.com','Senha123'); 
     })
})