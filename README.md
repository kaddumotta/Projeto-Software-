# MVP — Experiência Prática

MVP incremental para cadastro de pessoas e registro de presença, desenvolvido com Angular e TypeScript. Esta etapa inclui o formulário de cadastro e validações do RF01. Os registros ficam somente em memória durante a sessão: ainda não há login, banco de dados nem gravação permanente. Use exclusivamente dados fictícios.

## Requisitos

- Node.js compatível com Angular 19 (Node 20.11+ ou 22)
- npm

## Executar localmente

```bash
npm install
npm start
```

Abra o endereço local indicado pelo Angular CLI. Para validar o build de produção:

```bash
npm run build
```

## Etapas e commits

Se a estrutura inicial já foi registrada, esta segunda etapa pode ser revisada e registrada separadamente:

```bash
git add src/app README.md
git commit -m "feat: adiciona cadastro de pessoa com validação de campos"
```

Antes do commit, execute `npm install`, `npm start` e teste: nome vazio ou só com espaços, data vazia, data futura, cadastro válido e cancelamento. O botão confirma a validação e mantém o cadastro apenas em memória até recarregar a página; a integração com Firestore ainda não existe. Não publique credenciais nem dados reais.

## Próximas etapas sugeridas — um commit por etapa concluída

1. `feat: lista pessoas ativas e seleciona atividade para chamada` — RF02.
2. `feat: registra presença e ausência por atividade e data` — RF03.
3. `feat: consulta histórico individual de presença` — RF04.
4. `feat: adiciona autenticação e regras de acesso do Firestore` — RNF01/RNF02.
5. `test: cobre validações e regras principais do MVP` — testes automatizados.
6. `ci: executa build e testes em pull requests` — GitHub Actions.


