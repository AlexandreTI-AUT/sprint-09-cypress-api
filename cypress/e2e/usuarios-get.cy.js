
describe('GET - Consulta de Usuários', () => {

    // Cenário positivo: listar todos os usuários cadastrados
    it('Deve listar usuários cadastrados com sucesso', () => {
        // Envia uma requisição HTTP para o servidor
        cy.request({
            // Define o verbo HTTP GET (usado para consultar dados)
            method: 'GET',
            // Define o endpoint concatenado com a baseUrl do cypress.config.js
            url: '/usuarios'
            // Recebe o objeto de resposta (response) assim que a API responde
        }).then((response) => {
            // Valida que o código de status HTTP retornado é 200 (OK)
            expect(response.status).to.eq(200)
            // Valida que o campo "usuarios" no corpo da resposta é uma lista (array)
            expect(response.body.usuarios).to.be.an('array')
        })
    });

    // Cenário negativo: tentar buscar um usuário com ID que não existe
    it('Deve retornar erro ao buscar usuário com ID inexistente', () => {
        // Envia uma requisição HTTP GET para um ID inválido
        cy.request({
            // Define o verbo HTTP GET
            method: 'GET',
            // Passa um ID fictício com EXATAMENTE 16 caracteres alfanuméricos (regra ^[a-zA-Z0-9]{16}$)
            url: '/usuarios/1234567890abcdef',
            // Impede o Cypress de quebrar o teste automaticamente ao receber erro 4xx/5xx
            failOnStatusCode: false
        }).then((response) => {
            // Valida que o status retornado é 400 (Bad Request)
            expect(response.status).to.eq(400),
                // Valida a mensagem exata de erro devolvida pela API
                expect(response.body.message).to.eq('Usuário não encontrado')


        })

    });

});