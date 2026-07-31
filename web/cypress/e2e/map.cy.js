/// <reference types="Cypress" /> 
import data from '../fixtures/orphanages.json'

describe('mapa', () => {

    it('Deve poder escolher um orfanator no mapa', () => {
        const orphanages = data.map

        cy.setMapPosition(orphanages.position)

        const orphanage = data.map
        cy.postOrphanage(orphanage)
        cy.setMapPosition(orphanages.position)


    })



})