// Importa a instância do Faker configurada para Português (Brasil)

import { fakerPT_BR as faker } from '@faker-js/faker'

describe('API ServeRest - Massa Dinâmica e Fixtures', () => {
    // Variável que armazenará as mensagens carregadas do arquivo JSON da fixture
    let mensagens

    before(() => {
        // Carrega o arquivo cypress/fixtures/mensagens-api.json
        cy.fixture('mensagens-api').then((dados) => {
            // Salva o objeto JSON carregado na variável "mensagens"
            mensagens = dados
        })
    });

    it('Deve cadastrar usuário com Faker validar duplicidade e remover', () => {
        // Monta o objeto de usuário com dados aleatórios e únicos a cada execução
        const usuario = {
            nome: faker.person.fullName(),
            email: faker.internet.email(),
            password: faker.internet.password({ length: 8 }),
            administrador: 'true'
        }

        // 1. POST: cadastra o usuário gerado dinamicamente pelo Faker
        cy.request({
            method: 'POST',
            url: '/usuarios',
            body: usuario
        }).then((resPost) => {
            expect(resPost.status).to.eq(201)
            expect(resPost.body.message).to.eq(mensagens.cadastroSucesso)
            expect(resPost.body._id).to.match(/^[a-zA-Z0-9]{16}$/)
            // Armazena o _id gerado para excluir o usuário ao final do teste
            const userId = resPost.body._id



            // 2. POST duplicado: tenta cadastrar novamente o mesmo e-mail do Faker
            cy.request({
                method: 'POST',
                url: '/usuarios',
                body: usuario,
                failOnStatusCode: false,

            }).then((resDuplicado) => {
                expect(resDuplicado.status).to.eq(400)
                expect(resDuplicado.body.message).to.eq(mensagens.emailDuplicado)
            })

            // 3. DELETE: remove o usuário criado para manter o ambiente limpo (idempotência)
            cy.request({
                method: 'DELETE',
                url: `/usuarios/${userId}`,

            }).then((resDelete) => {
                expect(resDelete.status).to.eq(200)
                expect(resDelete.body.message).to.eq(mensagens.registroExcluido)

            })
        })
    });

});