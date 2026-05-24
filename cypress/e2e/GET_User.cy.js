describe('GET API Calls', () => {
    it('GET USERS', () => {
        cy.request({
            method: 'GET',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {
                Authorization: 'Bearer 2de224d86a18b56be77ab7a939d673189ad35f8166abc6d364c7ffcb6c0d7015'
            }
        })
            .then((response) => {
                cy.log(JSON.stringify(response));
                expect(response.status).to.equal(200);

            })
    })
    it('GET Particular USER', () => {
        cy.request({
            method: 'GET',
            url: 'https://gorest.co.in/public/v2/users/8475773',
            headers: {
                Authorization: 'Bearer 2de224d86a18b56be77ab7a939d673189ad35f8166abc6d364c7ffcb6c0d7015'
            }
        })
            .then((response) => {
                expect(response.status).to.equal(200);
                expect(response.body.id).to.equal(8475773);

            })
    })

    // Negative test cases
    it('GET USERS- Invalid Endpoint', () => {
        cy.request({
            method: 'GET',
            url: 'https://gorest.co.in/public/v2/user',
            headers: {
                Authorization: 'Bearer 2de224d86a18b56be77ab7a939d673189ad35f8166abc6d364c7ffcb6c0d7015'
            },
            failOnStatusCode: false  // This option prevents Cypress from failing the test on non-2xx status codes, allowing us to assert the expected 404 status code in the response.
        })
            .then((response) => {
                cy.log(JSON.stringify(response));
                expect(response.status).to.equal(404);

            })
    })
    it('GET USERS- Invalid User', () => {
        cy.request({
            method: 'GET',
            url: 'https://gorest.co.in/public/v2/users/9999999',
            headers: {
                Authorization: 'Bearer 2de224d86a18b56be77ab7a939d673189ad35f8166abc6d364c7ffcb6c0d7015'
            },
            failOnStatusCode: false  // This option prevents Cypress from failing the test on non-2xx status codes, allowing us to assert the expected 404 status code in the response.
        })
            .then((response) => {
                cy.log(JSON.stringify(response));
                expect(response.status).to.equal(404);

            })
    })
});