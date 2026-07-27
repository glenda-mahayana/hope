import popup from "../components/popup"

class CreatePage {

    constructor() {

       this.popup = popup

    }

    go() {
        cy.visit('http://localhost:3000/orphanages/create')

        cy.get('legend')
            .should('be.visible')
            .should('have.text', 'Cadastro')
    }

    form(orphanages) {

        cy.get('input[name=name]').type(orphanages.name)

        // cy.contains('label', 'Nome').parent().find('input').type('Orfanato criança feliz')

        cy.get('[name="description"]').type(orphanages.description)
        cy.get('input[type=file]').selectFile('cypress/fixtures/images/kids-playground-1.png', { force: true })
        cy.get('[name="opening_hours"]').type(orphanages.opening_hours)
        cy.contains('button', orphanages.open_on_weekends).click()
    }

    submit() {
        cy.get('.save-button').click()
    }

}

export default new CreatePage()