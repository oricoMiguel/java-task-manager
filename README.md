# Task Manager

\<p align="center">   \<img src="assets/banner.png" alt="Telas do Task Manager" width="100%"> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Java-21-orange?logo=openjdk](https://img.shields.io/badge/Java-21-orange?logo=openjdk)" alt="Java 21">   \<img src="[https://img.shields.io/badge/Spring%20Boot-4.2.0-6DB33F?logo=springboot](https://img.shields.io/badge/Spring%20Boot-4.2.0-6DB33F?logo=springboot)" alt="Spring Boot">   \<img src="[https://img.shields.io/badge/React-19-61DAFB?logo=react](https://img.shields.io/badge/React-19-61DAFB?logo=react)" alt="React">   \<img src="[https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql](https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql)" alt="MySQL">   \<img src="[https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)" alt="Docker"> \</p>

Aplicação full stack para organizar e acompanhar tarefas, com API REST em Spring Boot, interface em React e dados persistidos em MySQL.

## Funcionalidades

- Criar, listar, editar e excluir tarefas.
- Definir prioridade e status.
- Filtrar por status e prioridade, inclusive combinados.
- Acompanhar o resumo das tarefas em indicadores.

## Tecnologias

- **Backend:** Java 21, Spring Boot, Spring Data JPA, Maven.
- **Frontend:** React, Vite, Axios, CSS.
- **Banco de dados:** MySQL 8.
- **Infraestrutura:** Docker Compose, Nginx.

## Como executar

**Pré-requisitos:** [Git](https://git-scm.com/) e [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado e em execução.

### 1. Clone o repositório

```bash
git clone https://github.com/oricoMiguel/java-task-manager.git
cd java-task-manager
```

### 2. Configure a variável de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DB_PASSWORD=sua_senha
```

Substitua `sua_senha` por uma senha de sua preferência. Esse arquivo não deve ser enviado ao GitHub.

### 3. Inicie a aplicação

```bash
docker compose up --build -d
```

### 4. Acesse a aplicação

- **Frontend:** [http://localhost:5173](http://localhost:5173)
- **API:** [http://localhost:8081/tarefas](http://localhost:8081/tarefas)

Para encerrar os containers:

```bash
docker compose down
```

Os dados continuam salvos no volume persistente do Docker.

## API

| Método | Endpoint                           | Descrição             |
| ------ | ---------------------------------- | --------------------- |
| GET    | `/tarefas`                         | Lista as tarefas      |
| GET    | `/tarefas/status/{status}`         | Filtra por status     |
| GET    | `/tarefas/prioridade/{prioridade}` | Filtra por prioridade |
| POST   | `/tarefas`                         | Cria uma tarefa       |
| PUT    | `/tarefas/{id}`                    | Atualiza uma tarefa   |
| DELETE | `/tarefas/{id}`                    | Exclui uma tarefa     |

## Autor

**Miguel Orico de Oliveira**

[GitHub](https://github.com/oricoMiguel) · [LinkedIn](https://linkedin.com/in/miguel-orico)

---

\<p align="center">   Desenvolvido com dedicação e aprendizado contínuo. \</p>
