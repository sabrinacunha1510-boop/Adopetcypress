describe('Testes de textos no página principal', () => {
    beforeEach(() => {
        cy.visit('https://adopet-frontend-cypress.vercel.app/');});

    it('Deve verificar se os textos estão corretamente na página principal', () => {
        cy.visit('https://adopet-frontend-cypress.vercel.app/');
        cy.contains('Quem ama adota').should('be.visible');
        cy.contains('Adotar pode mudar uma vida. Que tal buscar seu novo melhor amigo hoje? Vem com a gente!').should('be.visible');
     })
})