

describe('Learn REST API Testing with Cypress', () => {
  it('API Test - validate headers', () => {
  
  // Step 1: Send GET request
  

    // cy.request('/posts/1').then((response) => {
      
    //   // cy.log(JSON.stringify(response.headers))    

    //   expect(response.status).to.eq(200)
    //   expect(response.headers['content-type']).to.include('application/json')

    // })
    
    cy.request('/posts/1').as('post')
    cy.get('@post').its('headers').its('content-type').should('include','application/json')
    cy.get('@post').its('headers').its('connection').should('include','keep-alive')

  })

  it('API Test - validate status code', () => {

    cy.request('/posts/1').as('existingUser')
    cy.get('@existingUser').its('status').should('equal',200 )


    cy.request({url:'/posts/non-exist', failOnStatusCode:false}).as('nonExistingUser')
    cy.get('@nonExistingUser').its('status').should('equal',404 )

})

it('API Test - GET request', () =>{
  cy.request({url: '/users/2', method:'GET'}).as('user')
  cy.get('@user').then((res)=> {
    cy.log(JSON.stringify(res.body))

    //lets assert user 2 id and email
    expect(res.body.id).equal(2)
    expect(res.body.email).equal('Shanna@melissa.tv')

    // lets assert non existing name
    expect(res.body.name).to.not.include('Any name')

    // lets create a variable and assert it with response
    const userID = res.body.id
    expect(userID).equal(2)
  })

})


  it('Create new post', () => {

    cy.request({
      method: 'POST',
      url: '/posts',
      body: {
        title: 'Maha Post',
        body: 'Learning Cypress API',
        userId: 1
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

  it.only('GET non-existing post', () => {

  cy.request({
      method:'GET',
      url:'/posts/999999',
      failOnStatusCode:false
    }).then((response) => {

  expect(response.status).to.eq(404)

    })

})


})