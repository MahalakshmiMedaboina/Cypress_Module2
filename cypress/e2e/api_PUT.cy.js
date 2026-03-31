describe('API test PUT request', () => {

it('Update post', () => {

//Send PUT Request    
cy.request({
      method:'PUT',
      url:'/posts/2',
      body: {
        id:2,
        title:'Name Update',
        body:'Updated content',
        userId:1
      }
    }).as('putRequest')

    // Validate Status Code
    cy.get('@putRequest').its('status').should('eq',200)

    // Validate Updated Body
    cy.get('@putRequest').then((response) => {

    expect(response.body.title).to.eq('Name Update')

    })

  })

})