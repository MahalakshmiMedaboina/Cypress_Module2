

describe('Learn REST API Testing with Cypress', () => {

    it.only('Create new post', () => {

    cy.request({
      method: 'POST',
      url: '/posts',
      
      body: {
        title: 'Maha Post',
        body: 'Learning Cypress API',
        userId: 1
      },
      auth:{
        bearer:'your_token_here'
      }
    }).then((response) => {

      expect(response.status).to.eq(201)
      expect(response.body.title).to.eq('Maha Post')
      expect(response.body.userId).to.eq(1)

    })

  })

  it('POST request - invalid endpoint', () => {

  cy.request({
      method:'POST',
      url:'/invalidEndpoint',
      failOnStatusCode:false,
      body: {
        title:'Test'
      }
    }).then((response) => {

  expect(response.status).to.eq(404)

  })

  })


})