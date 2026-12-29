# EduGestão Peniel

Sistema web modular de gestão escolar (Secretaria, Pedagógico, Financeiro, Portaria, Comunicação e Portal dos Pais) com sincronização em nuvem via Supabase.

## Estrutura do Projeto
- `index.html` — Marcação HTML, modais e imports
- `css/styles.css` — Estilos customizados, animações e impressão
- `js/config.js` — Constantes, perfis (RBAC), mapas de status e estado padrão
- `js/supabase-client.js` — Cliente Supabase, `TABLE_MAP`, upload de fotos e Auth
- `js/state.js` — Gerenciamento de estado local, helpers e formatação
- `js/ui-charts.js` — Gráficos (Chart.js)
- `js/modules/` — Regras de negócio separadas por domínio
- `js/sync-cloud.js` — Sincronização bidirecional (push/pull) com Supabase
- `js/app.js` — Inicialização e roteamento de abas

## Como executar localmente
Abra a pasta no VS Code e utilize a extensão **Live Server** no `index.html` (ou rode `npx serve .` no terminal).