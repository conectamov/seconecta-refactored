# seConecta: escopo do produto enxuto

O frontend tem uma missão principal: distribuir oportunidades educacionais relevantes e tornar fácil reencontrá-las.

## Fluxo principal

```text
Descobrir -> entender -> salvar -> voltar depois
```

## Mantido

- Home e comunicação institucional existentes.
- Catálogo, busca, filtros e exploração por tipo.
- Recomendações condicionadas a série e assuntos escolhidos.
- Páginas canônicas de oportunidade com visão geral, requisitos, Guia, materiais, compartilhamento e SEO.
- Minha Jornada como lista local de oportunidades salvas.
- Acesso local demonstrativo por nome, e-mail e senha.
- Ajuda pelo grupo da seConecta no WhatsApp.

## Adiado

- Coach e qualquer resposta de IA no frontend.
- Comunidade, fórum, pessoas, histórias verificadas e experiências compartilhadas.
- Learn como hub de conteúdo independente.
- Objetivos, status, resultados, checklists e planejamento de candidatura.
- Feed, notificações, celebrações e feedback pós-candidatura.
- Editor de Guia no navegador.

O snapshot anterior aos cortes está no branch `backup/pre-distribution-mvp-2026-08-12`, commit `8545ce4`.

## Dados e futura integração

- `data/opportunity-catalog.ts` é a fonte local da listagem e dos metadados usados pelos filtros.
- `data/opportunity-details.ts` complementa o catálogo com conteúdo editorial detalhado.
- O perfil local guarda apenas etapa/série e assuntos.
- Salvos usam registros `{ opportunityId, savedAt }` e importam automaticamente IDs do modelo antigo.
- A autenticação local fica isolada no provider e não promete sincronização.
- `NEXT_PUBLIC_SECONNECTA_WHATSAPP_COMMUNITY_URL` deve receber o convite real antes da publicação.
