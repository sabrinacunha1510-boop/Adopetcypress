# 🐾 Testes Automatizados - AdoPet (Cypress)

Projeto de automação de testes End-to-End (E2E) e testes de API desenvolvido durante a formação de Quality Assurance (QA), utilizando **Cypress** na aplicação web **AdoPet**.

## 📋 Sobre o Projeto

O objetivo desta suíte é validar os principais fluxos da plataforma de adoção de animais AdoPet, garantindo o funcionamento correto tanto da interface do usuário quanto das requisições à API, além de aplicar boas práticas de organização de código e geração de relatórios.

### Cenários Cobertos
* **Cadastro e Login:** Validação de cadastro de novos usuários, fluxo de autenticação com sucesso e tratamento de falhas (campos obrigatórios e credenciais inválidas).
* **Massa de Dados Dinâmica:** Utilização de *fixtures* e comandos customizados (`Cypress.Commands`) para evitar repetição de código.
* **Testes de API:** Requisições HTTP (`cy.request`) para validação de endpoints de login e listagem de mensagens autenticadas.
* **Relatórios:** Geração de relatórios de execução com Mochawesome.

## 🛠️ Tecnologias Utilizadas

* [Cypress](https://www.cypress.io/)
* JavaScript (ES6+)
* Node.js / npm
* Mochawesome (Relatórios de teste)

## 📁 Estrutura do Projeto

```text
├── cypress/
│   ├── e2e/          # Especificações dos testes (UI e API)
│   ├── fixtures/     # Massas de dados estáticas (JSON)
│   └── support/      # Comandos customizados e configurações globais
├── .gitignore        # Arquivos e pastas ignorados pelo Git
├── cypress.config.js # Configurações principais do Cypress
└── package.json      # Dependências e scripts do projeto