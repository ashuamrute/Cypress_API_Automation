import payload from '../config/payload.json';

describe('Post API Calls', () => {
    // This function generates a random email address by creating a random string and appending it to a domain.
    function generateRandomeEmail() {
        const randomString = Math.random().toString(36).substring(2, 10); // Generate a random string of 8 characters
        const email = randomString + '@example.com';
        return email;
    }

    it('Create user -JSON', () => {
        let usermail = generateRandomeEmail();
        cy.log('Random Email:' + usermail);
        cy.request({
            method: 'Post',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {
                Authorization: 'Bearer 2de224d86a18b56be77ab7a939d673189ad35f8166abc6d364c7ffcb6c0d7015'
            },
            body: {
                "name": "Tenali Ramakrishna",
                "email": usermail,
                "gender": "male",
                "status": "active"
            }
        }).then((response) => {
            expect(response.status).to.equal(201);
            expect(response.body.name).to.equal("Tenali Ramakrishna");
            expect(response.body).to.have.property("email", usermail);
            expect(response.body).to.have.property("gender", "male");
            expect(response.body).to.have.property("status", "active");
            expect(response.body).to.not.null;


        })
    })
    //PayLoad outside the request
    it('Create user -JSON', () => {
        let usermail = generateRandomeEmail();
        const payload =
        {
            "name": "Tenali Ramakrishna",
            "email": usermail,
            "gender": "male",
            "status": "active"
        }
        cy.log('Random Email:' + usermail);
        cy.request({
            method: 'Post',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {
                Authorization: 'Bearer 2de224d86a18b56be77ab7a939d673189ad35f8166abc6d364c7ffcb6c0d7015'
            },
            body: payload
        }).then((response) => {
            expect(response.status).to.equal(201);
            expect(response.body.name).to.equal("Tenali Ramakrishna");
            expect(response.body).to.have.property("email", usermail);
            expect(response.body).to.have.property("gender", "male");
            expect(response.body).to.have.property("status", "active");
            expect(response.body).to.not.null;


        })
    })

    // Payload from fixture file
    it('Create user -fixture', () => {
        cy.fixture('user').then((responsePayload) => {
            responsePayload.email = generateRandomeEmail();
            cy.log('Random Email:' + responsePayload.email);
            cy.request({
                method: 'Post',
                url: 'https://gorest.co.in/public/v2/users',
                headers: {
                    Authorization: 'Bearer 2de224d86a18b56be77ab7a939d673189ad35f8166abc6d364c7ffcb6c0d7015'
                },
                body: responsePayload
            }).then((response) => {
                expect(response.status).to.equal(201);
                expect(response.body.name).to.equal("Tenali Ramakrishna");
                expect(response.body).to.have.property("email", responsePayload.email);
                expect(response.body).to.have.property("gender", "male");
                expect(response.body).to.have.property("status", "active");
                expect(response.body).to.not.null;


            })

        })

    })
    // Payload from config file
    it('Create user -config', () => {
        payload.email = generateRandomeEmail();
        cy.log('Random Email:' + payload.email);
        cy.request({
            method: 'Post',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {
                Authorization: 'Bearer 2de224d86a18b56be77ab7a939d673189ad35f8166abc6d364c7ffcb6c0d7015'
            },
            body: payload
        }).then((response) => {
            expect(response.status).to.equal(201);
            expect(response.body.name).to.equal("Tenali Ramakrishna");
            expect(response.body).to.have.property("email", payload.email);
            expect(response.body).to.have.property("gender", "male");
            expect(response.body).to.have.property("status", "active");
            expect(response.body).to.not.null;


        })

    })

    // Payload from config file -- end to end test case
    it('Create user -config', () => {
        payload.email = generateRandomeEmail();
        cy.log('Random Email:' + payload.email);
        cy.request({
            method: 'Post',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {
                Authorization: 'Bearer 2de224d86a18b56be77ab7a939d673189ad35f8166abc6d364c7ffcb6c0d7015'
            },
            body: payload
        }).then((response) => {
            expect(response.status).to.equal(201);
            expect(response.body.name).to.equal("Tenali Ramakrishna");
            expect(response.body).to.have.property("email", payload.email);
            expect(response.body).to.have.property("gender", "male");
            expect(response.body).to.have.property("status", "active");
            expect(response.body).to.not.null;


            let userID = response.body.id;

            cy.request({
                method: 'GET',
                url: 'https://gorest.co.in/public/v2/users/' + userID,
                headers: {
                    Authorization: 'Bearer 2de224d86a18b56be77ab7a939d673189ad35f8166abc6d364c7ffcb6c0d7015'
                }
            }).then((requestResponse) => {
                expect(requestResponse.status).to.equal(200);
                expect(requestResponse.body.name).to.equal("Tenali Ramakrishna");
                expect(requestResponse.body).to.have.property("email", payload.email);
                expect(requestResponse.body).to.have.property("gender", "male");
                expect(requestResponse.body).to.have.property("status", "active");
            })

        })
    })

    // Negative test case
    it('Create user -Negative Test case---Wrong headers', () => {
        payload.email = generateRandomeEmail();
        cy.request({
            method: 'Post',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {
                Authorization: 'Bearer '  // Wrong token
            },
            body: payload,
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.equal(401);
            expect(response.body.message).to.equal('Invalid token')

        })

    })
    it('Create user ----Wrong data', () => {
        payload.email = null; // Wrong data
        cy.request({
            method: 'Post',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {
                Authorization: 'Bearer 2de224d86a18b56be77ab7a939d673189ad35f8166abc6d364c7ffcb6c0d7015'
            },
            body: payload,
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.equal(422);
            expect(response.body[0].message).to.equal("can't be blank");
        })

    })
    it('Create user ---Duplicate data', () => {
        payload.email = 'abcd@example.com';
        cy.request({
            method: 'Post',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {
                Authorization: 'Bearer 2de224d86a18b56be77ab7a939d673189ad35f8166abc6d364c7ffcb6c0d7015'
            },
            body: payload,
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.equal(422);
            expect(response.body[0].message).to.equal('has already been taken')

        })

    })
})