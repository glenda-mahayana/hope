describe('home spec', () => {
  it('hope web deve estar online', () => {
    cy.visit('http://localhost:3000/')
  })
})