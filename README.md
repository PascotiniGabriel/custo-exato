# Custo Exato — HOF & Odontologia

App (PWA) de uso pessoal para calcular o custo exato de cada procedimento de harmonização orofacial e odontologia.

- **Insumos**: preço da embalagem ÷ unidades de uso (ex.: Biogelis R$480 / 2 seringas = R$240/seringa; Dysport 300U → R$/U).
- **Procedimentos e kits**: monte cada procedimento com os insumos e quantidades; kits reutilizáveis (kit atendimento etc.).
- **Custos fixos**: viram custo por hora de cadeira, rateado pelo tempo do procedimento. Taxa de cartão, impostos, comissão.
- **Dashboard**: custo × preço × margem, simulação mensal, insumos que mais pesam, estoque baixo.
- **Documento único**: manual de procedimentos/custos → Imprimir → Salvar PDF.
- **Assistente IA** (Google Gemini ou Groq, chave grátis): conversa com seus dados e propõe cadastros que você aplica com 1 toque.
- Dados ficam no navegador (localStorage). Use Config → Exportar backup regularmente.

Sem build, sem dependências: `index.html` + `seed.js`.
