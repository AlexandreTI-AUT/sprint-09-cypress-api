// Agrupa os cenários de teste relacionados à criação (POST) de usuários

describe('POST - Cadastro de Usuário', () => {
    // Gera um e-mail único usando o timestamp atual (Date.now()) para evitar duplicidade
    const emailUnico = `maria.qa.${Date.now()}@teste.com`

    // =========================================================================
    // AUTOMAÇÃO 1 (POSITIVA): Cadastrar um novo usuário válido (201 Created)
    // =========================================================================
    it('Deve cadastrar um novo usuário com sucesso"', () => {
        // Monta o objeto JSON (payload) exigido pela rota POST /usuarios
        const novoUsuario = {
            nome: 'Maria Qa',
            email: emailUnico,
            password: 'teste',
            administrador: 'true'
        }
        // Envia a requisição HTTP para o servidor usando o formato options
        cy.request({
            method: 'POST',
            url: '/usuarios',
            body: novoUsuario
        }).then((response) => {
            expect(response.status).to.eq(201)
            expect(response.body.message).to.eq('Cadastro realizado com sucesso')
            expect(response.body._id).to.match(/^[a-zA-Z0-9]{16}$/)
            expect(response.duration).to.be.lessThan(2000)
        })

    });
    // =========================================================================
    // AUTOMAÇÃO 2 (NEGATIVA): Validar erro de e-mail duplicado (400 Bad Request)
    // =========================================================================
    it('Deve retornar erro ao cadastrar usuário com e-mail duplicado', () => {
        const usuarioDuplicado = {
            nome: 'Maria QA Duplicado',
            email: emailUnico,
            password: 'teste',
            administrador: 'true'
        }

        cy.request({
            method: 'POST',
            url: '/usuarios',
            body: usuarioDuplicado,
            failOnStatusCode: false

        }).then((response) => {
            expect(response.status).to.eq(400)
            expect(response.body.message).to.eq('Este email já está sendo usado')
        })
    })



});