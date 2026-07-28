/// <reference types="Cypress" /> 

import data from '../fixtures/orphanages.json'
import { faker } from '@faker-js/faker'
import createPage from '../support/pages/create'
import mapPage from '../support/pages/map'

describe('Cadastro de orfanatos', () => {

    it('Deve cadastrar um novo orfanato', () => {
        const orphanages = data.create

        // cy.deleteMany({name: orphanages.name}, {collection: 'orphanages'})

        createPage.go()
        cy.setMapPosition(orphanages.position)
        createPage.form(orphanages)
        createPage.submit()
        createPage.popup.haveText('Orfanato cadastrado com sucesso.')

    })

    it('Não deve cadastrar orfanato com nome duplicado', () => {
        const orphanages = data.duplicate

        //Primeiro cadastro
        cy.postOrphanage(orphanages)

        //Segundo cadastro
        createPage.go()
        cy.setMapPosition(orphanages.position)
        createPage.form(orphanages)
        createPage.submit()
        createPage.popup.haveText('Já existe um cadastro com o nome: ' + orphanages.name)

    })

});

