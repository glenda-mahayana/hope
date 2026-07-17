/// <reference types="Cypress" /> 

//import cypress from 'cypress';
import cypress from 'cypress';
import data from '../fixtures/orphanages.json'

describe('Cadastro de orfanatos', ()=>{
   
    it('deve cadastrar um novo orfanato', ()=>{
        const orphanages = data.create
        cy.visit('http://localhost:3000/orphanages/create')

        cy.get('legend')
            .should('be.visible')
            .should('have.text', 'Cadastro')

        

        cy.get('input[name=name]').type(orphanages.name)

       // cy.contains('label', 'Nome').parent().find('input').type('Orfanato criança feliz')

        cy.get('[name="description"]').type(orphanages.description)
        cy.get('input[type=file]').selectFile('cypress/fixtures/images/kids-playground-1.png', {force: true})
        cy.get('[name="opening_hours"]').type(orphanages.opening_hours)
        cy.contains('button', orphanages.open_on_weekends).click()
        cy.get('.save-button').click()

    })
   
});

Cypress.Commands.add('setMapPosition', (position) => {
    window.localStorage.setItem('hope-qa:latitude', position.latitude)
    window.localStorage.setItem('hope-qa:longetude', position.longitude)
})