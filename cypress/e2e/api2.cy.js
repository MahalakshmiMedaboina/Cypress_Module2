
describe('template spec', () => {

    it('Call GET request and log response', () => {

    cy.request('/users/2').then((response) => {

      cy.log(JSON.stringify(response.body))
      cy.log(response.body.email)
      cy.log(JSON.stringify(response.headers))

    })

  })


})