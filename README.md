## Requisitos
- Git
- Docker
- Docker Compose

## Estrutura
- `api/` – API em NestJS
- `front/` – Frontend em React
- `deploy/` – Arquivos de Docker Compose

## Para fazer clone do projeto

git clone https://github.com/luis-costa-dev/Avalia-o_Fornecedor.git

## Como executar o Docker Compose (na pasta deploy)
```
docker compose up -d --build
```
## E caso queira remover o Compose
```
docker compose down -v
```
