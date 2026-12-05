# MVP — Experiência Prática

Base inicial do MVP para cadastro de pessoas e registro de presença, desenvolvido com Angular e TypeScript. Esta primeira etapa entrega apenas o esqueleto visual responsivo; ainda não há login, banco de dados nem gravação de informações.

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

## Primeira etapa para commit

Revise a tela inicial e os arquivos de configuração. Se esta etapa representa o que foi implementado, registre-a com:

```bash
git add .
git commit -m "chore: inicia estrutura Angular do MVP de presenças"
```

Faça o commit apenas depois de instalar dependências e confirmar que a aplicação inicia no seu computador. Não publique credenciais nem arquivos `.env`.

## Próximas etapas sugeridas — um commit por etapa concluída

1. `feat: adiciona formulário de cadastro de pessoa com validações` — RF01.
2. `feat: lista pessoas ativas e seleciona atividade para chamada` — RF02.
3. `feat: registra presença e ausência por atividade e data` — RF03.
4. `feat: consulta histórico individual de presença` — RF04.
5. `feat: adiciona autenticação e regras de acesso do Firestore` — RNF01/RNF02.
6. `test: cobre validações e regras principais do MVP` — testes automatizados.
7. `ci: executa build e testes em pull requests` — GitHub Actions.

As etapas são sugestões de histórico: commite cada mensagem somente quando a alteração descrita estiver realmente implementada e validada. Vamos avançar uma etapa por vez, com código, teste e instrução de commit.
