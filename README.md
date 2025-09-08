# React • Busca de Filmes + Favoritos (OMDb)

Aplicação em React que consome a **OMDb API** para buscar filmes, ver detalhes e gerenciar uma lista de favoritos persistida no `localStorage`.

## Pré-requisitos
- Node.js 18+
- Uma API key da OMDb: https://www.omdbapi.com/apikey.aspx (grátis para uso básico)

## Como rodar
1. Baixe o projeto e instale as dependências:
   ```bash
   npm install
   ```
2. Copie `.env.example` para `.env` e preencha sua chave:
   ```bash
   cp .env.example .env
   # edite .env e coloque sua chave
   ```
3. Rode o projeto:
   ```bash
   npm run dev
   ```
   Abra o endereço mostrado no terminal (por padrão http://localhost:5173).

## Funcionalidades
- **Página de Busca** com campo de texto, resultados com pôster, título, ano e link de detalhes.
- **Paginação** entre páginas de resultados da busca.
- **Página de Detalhes** com diretor, elenco, sinopse e avaliação IMDb.
- **Favoritos**: adicionar/remover e persistência em `localStorage`.
- **Loading & Erros**: feedback visual enquanto carrega e em falhas.

## Notas
- Caso a OMDb não retorne pôster (valor `"N/A"`), é mostrado um placeholder.
- Favoritos são salvos sob a chave `favorites:v1` no `localStorage`.
- Código baseado em Vite + React + React Router.
