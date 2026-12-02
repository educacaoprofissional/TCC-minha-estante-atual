# Como publicar no Render — Minha Estante (código BiblioHub)

Esta versão **não é React**. Ela usa HTML/CSS/JavaScript, um servidor Node.js e SQLite. Portanto escolha **Web Service** no Render, não Static Site.

1. Extraia este ZIP e envie os arquivos diretamente para a raiz de um repositório GitHub (o `package.json` deve aparecer na página principal).
2. No Render, abra **New > Web Service**, conecte o repositório e escolha `main`.
3. Configurações:
   - Language: **Node**
   - Root Directory: **vazio**, se `package.json` está na raiz
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: **Free**
4. Em **Environment Variables**, configure:
   - `NODE_ENV` = `production`
   - `ADMIN_EMAIL` = seu e-mail administrativo (não publique no código)
   - `ADMIN_PASSWORD` = senha forte, com no mínimo 12 caracteres (não publique no código)
   - `DEMO_READER_ENABLED` = `false` (use `true` **somente** se quiser habilitar a conta de leitor demonstrativo)
5. Clique em **Deploy Web Service** e acompanhe os logs. Teste a página inicial, login, catálogo e empréstimos.

**Aviso importante:** no Render gratuito, o SQLite gravado no disco do serviço é **efêmero**: alterações e cadastros podem desaparecer após reinício/redeploy. Use somente dados de demonstração; não utilize informações pessoais reais de estudantes. Para um sistema definitivo, precisaremos configurar um banco persistente externo.

**Nota sobre a origem:** o ZIP enviado tinha várias pastas aninhadas (`TCC-minha-estante-atual-main/TCC-main/BIBLIOHUB`). Esta versão foi nivelada para facilitar o deploy. A aplicação continua exibindo o nome **BiblioHub**; não renomeei a identidade do projeto sem sua confirmação.

**Conta de demonstração:** se `DEMO_READER_ENABLED=true`, é criada uma conta de leitor para testes (e-mail `aluno@bibliohub.edu.br`, senha `biblioteca123`). Não é criado administrador com senha padrão; use as variáveis ADMIN_EMAIL e ADMIN_PASSWORD.

**Nota de segurança:** a aplicação é um protótipo educacional, sem controles completos de produção (rate limiting, verificação de e-mail, proteção contra cadastros abusivos). Não exponha a dados sensíveis nem use como serviço escolar definitivo.
