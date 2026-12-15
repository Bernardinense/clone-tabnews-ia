# clone-tabnews-ia

Projeto de estudo do curso.dev: reconstruir o TabNews com apoio de agentes de IA.

## Stack

- Next.js com App Router, em JavaScript (sem TypeScript). O código da aplicação fica em app/.
- Gerenciador de pacotes: npm. Não usar pnpm nem yarn; o lockfile do projeto é o package-lock.json.

## Comandos

- npm run dev: inicia o servidor de desenvolvimento.
- npm run build: gera a versão de produção.
- npm run start: inicia a versão de produção depois do build, carregando as variáveis de desenvolvimento e as sobrescritas locais, se existirem.
- npm run lint: verifica o código com ESLint.
- npm run format: formata os arquivos com Prettier.
- npm run format:check: confere a formatação sem alterar arquivos.
- npm test: gera o build e executa testes E2E contra o servidor; as rotas que usam o PostgreSQL são testadas com o banco real.

## Como trabalhar

- Escreva textos, mensagens de commit e respostas em português do Brasil.
- Antes de instalar ou atualizar dependências, ou de rodar comandos que alterem o projeto fora do que foi pedido, explique o que vai fazer e espere a minha autorização.
- Toda rota deve ter um teste E2E que acesse o servidor em execução, sem mocks. Quando a rota usa o banco, o teste deve consultar o PostgreSQL real; rotas sem banco não devem criar conexões só para o teste.
- Diferenças de rede ficam em variáveis de ambiente ou em `.env.development.local`, ignorado pelo Git; não fixe endereços particulares no código. Não leia nem altere `.env.development`; se forem necessárias novas variáveis nele, informe quais são para que eu as configure.
