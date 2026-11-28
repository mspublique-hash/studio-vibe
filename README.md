# Stúdio Vibe Barbearia

Site estático (HTML/CSS/JS) da Stúdio Vibe Barbearia, Luís Eduardo Magalhães (BA).

- `index.html` início, com a abertura em filme guiada pela rolagem (`film/d` computador, `film/m` celular)
- `agendar.html` agendamento: grava o pedido no Supabase (tabela `agendamentos`, só inserção) e abre o WhatsApp
- `protese.html` página da prótese capilar
- `vercel.json` cabeçalhos de segurança (CSP, HSTS, anti-iframe) e cache

A chave do Supabase no código é a publicável: ela só permite inserir pedidos. Leitura e edição só pelo painel do Supabase.
