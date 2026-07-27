/// <reference types="Cypress" /> 

import data from '../fixtures/orphanages.json'
import { faker } from '@faker-js/faker'
import createPage from '../support/pages/create'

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

Cypress.Commands.add('setMapPosition', (position) => {
    window.localStorage.setItem('hope-qa:latitude', position.latitude)
    window.localStorage.setItem('hope-qa:longitude', position.longitude)
})

Cypress.Commands.add('postOrphanage', (orphanages) => {

    const formData = new FormData();

    formData.append('name', orphanages.name);
    formData.append('description', orphanages.description);
    formData.append('latitude', orphanages.position.latitude);
    formData.append('longitude', orphanages.position.longitude);
    formData.append('opening_hours', orphanages.opening_hours);
    formData.append('open_on_weekends', true);

    cy.request({
        url: 'http://localhost:3333/orphanages',
        method: 'POST',
        headers: {
            'content-type': 'multipart/form-data'
        },
        failOnStatusCode: false,
        body: formData

    }).then(response => {
        console.log(response.body)
        //expect(response.status).to.eq(201)
    })

})