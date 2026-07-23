/// <reference types="Cypress" /> 

import data from '../fixtures/orphanages.json'
import { faker } from '@faker-js/faker'

describe('Cadastro de orfanatos', () => {

    it('Deve cadastrar um novo orfanato', () => {
        const orphanages = data.create

        // cy.deleteMany({name: orphanages.name}, {collection: 'orphanages'})

        cy.visit('http://localhost:3000/orphanages/create')

        cy.get('legend')
            .should('be.visible')
            .should('have.text', 'Cadastro')

        cy.setMapPosition(orphanages.position)

        cy.get('input[name=name]').type(orphanages.name + ' ' + faker.company.name())

        // cy.contains('label', 'Nome').parent().find('input').type('Orfanato criança feliz')

        cy.get('[name="description"]').type(orphanages.description)
        cy.get('input[type=file]').selectFile('cypress/fixtures/images/kids-playground-1.png', { force: true })
        cy.get('[name="opening_hours"]').type(orphanages.opening_hours)
        cy.contains('button', orphanages.open_on_weekends).click()
        cy.get('.save-button').click()

        cy.get('.swal2-html-container')
            .should('be.visible')
            .should('have.text', 'Orfanato cadastrado com sucesso.')

    })

    it.only('Não deve cadastrar orfanato com nome duplicado', () => {
        const orphanages = data.duplicate

        //Primeiro cadastro
        cy.visit('http://localhost:3000/orphanages/create')

        cy.get('legend')
            .should('be.visible')
            .should('have.text', 'Cadastro')

        cy.setMapPosition(orphanages.position)

        cy.get('input[name=name]').type(orphanages.name)

        // cy.contains('label', 'Nome').parent().find('input').type('Orfanato criança feliz')

        cy.get('[name="description"]').type(orphanages.description)
        cy.get('input[type=file]').selectFile('cypress/fixtures/images/kids-playground-1.png', { force: true })
        cy.get('[name="opening_hours"]').type(orphanages.opening_hours)
        cy.contains('button', orphanages.open_on_weekends).click()
        cy.get('.save-button').click()

        //Segundo cadastro
         cy.visit('http://localhost:3000/orphanages/create')

        cy.get('legend')
            .should('be.visible')
            .should('have.text', 'Cadastro')

        cy.setMapPosition(orphanages.position)

        cy.get('input[name=name]').type(orphanages.name)

        // cy.contains('label', 'Nome').parent().find('input').type('Orfanato criança feliz')

        cy.get('[name="description"]').type(orphanages.description)
        cy.get('input[type=file]').selectFile('cypress/fixtures/images/kids-playground-1.png', { force: true })
        cy.get('[name="opening_hours"]').type(orphanages.opening_hours)
        cy.contains('button', orphanages.open_on_weekends).click()
        cy.get('.save-button').click()

        cy.get('.swal2-html-container')
            .should('be.visible')
            .should('have.text', 'Já existe um cadastro com o nome: ' + orphanages.name)

    })

});

Cypress.Commands.add('setMapPosition', (position) => {
    window.localStorage.setItem('hope-qa:latitude', position.latitude)
    window.localStorage.setItem('hope-qa:longitude', position.longitude)
})