Cypress.Commands.add('setMapPosition', (position) => {
    window.localStorage.setItem('hope-qa:latitude', position.latitude)
    window.localStorage.setItem('hope-qa:longitude', position.longitude)
})

Cypress.Commands.add('postOrphanage', (orphanages) => {

    // images/kids-playground-5.png

    cy.fixture('images/' + orphanages.image, 'binary')
        .then((image) => Cypress.Blob.binaryStringToBlob(image, 'image/png'))
        .then((blob) => {

            const formData = new FormData();

            formData.append('name', orphanages.name);
            formData.append('description', orphanages.description);
            formData.append('latitude', orphanages.position.latitude);
            formData.append('longitude', orphanages.position.longitude);
            formData.append('opening_hours', orphanages.opening_hours);
            formData.append('open_on_weekends', true);
            formData.append('image', blob, orphanages.image)

            cy.request({
                url: 'http://localhost:3333/orphanages',
                method: 'POST',
                headers: {
                    'content-type': 'multipart/form-data'
                },
              //  failOnStatusCode: false,
                body: formData

            }).then(response => {
                //console.log(response.body)
                expect(response.status).to.eq(201)
            })
        })
})