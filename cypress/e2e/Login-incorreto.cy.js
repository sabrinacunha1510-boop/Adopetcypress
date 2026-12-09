describe('Página de login', ()=> {
    beforeEach(()=> {
        cy.visit('https://adopet-frontend-cypress.vercel.app');
        cy.get('[data-test="login-button"]').click();
        cy.intercept('POST', 'https://adopet-api-i8qu.onrender.com/adotante/login', {
            statusCode:400, }).as('stubPost')
        })
                
    });
    it('Preencher os campos do formulário incorretamente e exibir mensagens ao usuário', () => {
    cy.login('sabrinad@email.com','Senhaa123'); 
    })
