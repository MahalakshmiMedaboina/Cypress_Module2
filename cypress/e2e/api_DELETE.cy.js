
describe('Learn REST API Testing with Cypress', () => {

    it('API Test - DELETE request', () => {

    cy.request({
      method: 'DELETE',
      url: '/posts/1'
    }).then((response) => {
      expect(response.status).to.eq(200)   
      
    })

    })
})