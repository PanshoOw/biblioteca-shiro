describe('Biblioteca Shiro - Pruebas end-to-end', () => {
  it('inicia la aplicación y activa el Service Worker', () => {
    cy.visit('/')

    cy.contains('h1', 'Cada libro,').should('be.visible')

    cy.window()
      .its('navigator.serviceWorker.controller.scriptURL')
      .should('include', 'mockServiceWorker.js')

    cy.window()
      .its('__coverage__')
      .should('be.an', 'object')

    cy.reload()

    cy.contains('h1', 'Cada libro,').should('be.visible')
  })

  it('consulta el catálogo y muestra los seis libros disponibles', () => {
    cy.visit('/')

    cy.contains('a', 'Explorar catálogo').click()

    cy.location('hash').should('eq', '#/catalogo')

    cy.contains('h1', 'Catálogo de libros')
      .should('be.visible')

    cy.get('main > ul > li')
      .should('have.length', 6)

    cy.contains('main li', 'La casa de los espíritus')
      .should('contain.text', 'Isabel Allende')
      .and('contain.text', 'Disponibles 3')
      .and('contain.text', 'Prestadas 2')

    cy.contains('main li', 'Sub terra')
      .should('contain.text', 'Disponibles 0')
  })

  it('filtra los libros por género literario', () => {
    cy.visit('/#/catalogo')

    cy.get('#genero').select('Poesía')

    cy.get('main > ul > li')
      .should('have.length', 2)

    cy.contains('h2', 'Desolación')
      .should('be.visible')

    cy.contains('h2', 'Altazor')
      .should('be.visible')

    cy.get('#genero').select('Novela')

    cy.get('main > ul > li')
      .should('have.length', 2)

    cy.get('#genero').select('Cuento')

    cy.get('main > ul > li')
      .should('have.length', 2)

    cy.get('#genero').select('')

    cy.get('main > ul > li')
      .should('have.length', 6)
  })

  it('conserva el filtro mediante Redux al cambiar de página', () => {
    cy.visit('/#/catalogo')

    cy.get('#genero').select('Poesía')

    cy.get('header nav')
      .contains('a', 'Usuarios')
      .click()

    cy.contains('h1', 'Usuarios y préstamos')
      .should('be.visible')

    cy.get('header nav')
      .contains('a', 'Catálogo')
      .click()

    cy.get('#genero')
      .should('have.value', 'Poesía')

    cy.get('main > ul > li')
      .should('have.length', 2)
  })

  it('consulta usuarios y préstamos mediante GraphQL', () => {
    cy.clock(
      new Date('2026-12-16T15:00:00Z').getTime(),
      ['Date']
    )

    cy.visit('/#/usuarios')

    cy.contains('h1', 'Usuarios y préstamos')
      .should('be.visible')

    cy.get('main h2')
      .should('have.length', 4)

    cy.get('main h3')
      .should('have.length', 5)

    cy.contains('h2', 'Camila Soto')
      .should('be.visible')

    cy.contains('h2', 'Tomás Vera')
      .should('be.visible')

    cy.contains('Sin préstamos registrados.')
      .should('be.visible')

    cy.contains('span', /^Vigente$/)
      .should('be.visible')

    cy.contains('span', /^Vencido$/)
      .should('be.visible')

    cy.contains('span', /^Devuelto$/)
      .should('be.visible')
  })

  it('comprueba las respuestas de las APIs REST y GraphQL', () => {
    cy.visit('/')

    cy.contains('h1', 'Cada libro,')
      .should('be.visible')

    cy.window().then(async (win) => {
      const respuestaREST = await win.fetch('/api/libros')
      const libros = await respuestaREST.json()

      expect(respuestaREST.status).to.equal(200)
      expect(libros).to.have.length(6)

      const respuestaGraphQL = await win.fetch('/graphql', {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          query: `
            query ObtenerUsuarios {
              usuarios {
                id
                nombre
              }
            }
          `
        })
      })

      const resultado = await respuestaGraphQL.json()

      expect(respuestaGraphQL.status).to.equal(200)
      expect(resultado.data.usuarios).to.have.length(4)
    })
  })

  it('muestra una página 404 y permite volver al inicio', () => {
    cy.visit('/#/pagina-inexistente')

    cy.contains('h1', 'Página no encontrada')
      .should('be.visible')

    cy.contains('a', 'Volver al inicio').click()

    cy.contains('h1', 'Cada libro,')
      .should('be.visible')
  })

  it('adapta el catálogo a una pantalla móvil', () => {
    cy.viewport(375, 812)

    cy.visit('/#/catalogo')

    cy.contains('h1', 'Catálogo de libros')
      .should('be.visible')

    cy.get('main > ul > li')
      .should('have.length', 6)

    cy.document().then((documento) => {
      expect(documento.documentElement.scrollWidth)
        .to.be.at.most(
          documento.documentElement.clientWidth
        )
    })
  })

  it('controla un fallo durante el inicio del Service Worker', () => {
    cy.visit('/', {
      onBeforeLoad(win) {
        cy.stub(
          win.navigator.serviceWorker,
          'getRegistrations'
        ).rejects(
          new Error('Fallo simulado de MSW')
        )
      }
    })

    cy.contains(
      '[role="alert"]',
      'No se pudo iniciar la biblioteca.'
    ).should('be.visible')

    cy.contains('button', 'Reintentar')
      .should('be.visible')
      .and('be.enabled')
  })
})