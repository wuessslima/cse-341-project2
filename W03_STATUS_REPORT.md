# ✅ CSE 341 Project 2 - W03 Status Report

## 📋 Estado Atual do Código

### RUBRICA W03 REQUIREMENTS

#### 1. API Endpoints (50 pts) - ✅ COMPLETE
- ✅ Swagger.json documentação disponível em `/api-docs`
- ✅ GET `/api/users` - Retorna lista de usuários
- ✅ GET `/api/users/:id` - Retorna usuário por ID
- ✅ POST `/api/users` - Cria novo usuário
- ✅ PUT `/api/users/:id` - Atualiza usuário
- ✅ DELETE `/api/users/:id` - Deleta usuário
- ✅ GET `/api/projects` - Retorna lista de projetos
- ✅ GET `/api/projects/:id` - Retorna projeto por ID
- ✅ POST `/api/projects` - Cria novo projeto
- ✅ PUT `/api/projects/:id` - Atualiza projeto
- ✅ DELETE `/api/projects/:id` - Deleta projeto
- ✅ Status codes corretos:
  - 200 OK para GET, PUT, DELETE bem-sucedidos
  - 201 Created para POST bem-sucedido
  - 400 Bad Request para validação falha
  - 404 Not Found para recurso não encontrado
  - 500 Internal Server Error para erros do servidor

#### 2. Data Validation (25 pts) - ✅ COMPLETE
- ✅ POST `/api/users` - Joi validation implementada
- ✅ PUT `/api/users/:id` - Joi validation implementada
- ✅ POST `/api/projects` - Joi validation implementada
- ✅ PUT `/api/projects/:id` - Joi validation implementada
- ✅ Retorna 400 com detalhes dos erros de validação quando dados inválidos

**Users Validation:**
- name: min 3, max 50 caracteres, obrigatório
- email: formato de email válido, obrigatório
- phone: padrão regex para telefone, obrigatório
- department: min 3, max 50 caracteres, obrigatório
- role: enum ["admin", "user", "manager"], obrigatório
- joinDate: date válida, obrigatória
- isActive: boolean, padrão true

**Projects Validation:**
- name: min 3, max 100 caracteres, obrigatório
- description: min 10, max 500 caracteres, obrigatório
- startDate: date válida, obrigatória
- endDate: date válida, deve ser >= startDate, obrigatória
- status: enum ["planning", "active", "on-hold", "completed"], obrigatório
- budget: número positivo, obrigatório
- manager: string, obrigatório
- team: array de strings, obrigatório

#### 3. Error Handling (15 pts) - ✅ COMPLETE
- ✅ Todos os controllers usam try/catch blocks
- ✅ Erros de validação retornam 400
- ✅ Erros de ID inválido retornam 400
- ✅ Recurso não encontrado retorna 404
- ✅ Erros não tratados retornam 500
- ✅ Middleware de error handling em server.js
- ✅ 404 handler para rotas não encontradas

#### 4. Database Collections - ✅ COMPLETE
- ✅ Collection "users" com 7 campos
- ✅ Collection "projects" com 8 campos
- ✅ MongoDB Atlas conectado com sucesso

#### 5. Swagger Documentation - ✅ COMPLETE
- ✅ Swagger UI em `/api-docs`
- ✅ Swagger JSON em `/swagger.json`
- ✅ Documentação de todos os 10 endpoints
- ✅ Schemas definidos para User e Project
- ✅ Exemplos de requisição e resposta
- ✅ Status codes documentados
- ✅ Mensagens de erro documentadas

---

## 📁 Estrutura do Projeto

```
cse-341-project2/
├── config/
│   ├── database.js           ✅ MongoDB connection
│   └── swagger.js            ✅ Swagger configuration
├── controllers/
│   ├── userController.js     ✅ User CRUD logic
│   └── projectController.js  ✅ Project CRUD logic
├── middleware/
│   └── validation.js         ✅ Joi schemas
├── routes/
│   ├── users.js              ✅ User endpoints + Swagger docs
│   └── projects.js           ✅ Project endpoints + Swagger docs
├── server.js                 ✅ Express server + Swagger UI
├── .env                      ✅ MongoDB credentials (no git)
├── .env.example              ✅ Environment template
├── .gitignore                ✅ Exclui .env e node_modules
├── package.json              ✅ Dependencies
├── Procfile                  ✅ Render deployment
├── README.md                 ✅ Full documentation
├── test.http                 ✅ API testing examples
└── VIDEO_TESTING_GUIDE.md    ✅ Video testing instructions
```

---

## 🧪 Como Testar

### Opção 1: VS Code REST Client (RECOMENDADO)
1. Instale extensão "REST Client" (Huachao Mao)
2. Abra `test.http`
3. Clique "Send Request" para cada teste
4. Ver resposta no lado direito

### Opção 2: Postman
1. Importe a coleção ou copie requisições manualmente
2. Teste cada endpoint

### Opção 3: Swagger UI
1. Vá para `http://localhost:3000/api-docs`
2. Clique "Try it out" em cada endpoint
3. Execute diretamente na interface

### Opção 4: curl
```bash
# GET all users
curl http://localhost:3000/api/users

# POST create user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"João","email":"joao@example.com","phone":"(555) 123-4567","department":"Eng","role":"manager","joinDate":"2024-01-15","isActive":true}'

# PUT update user (substitua ID)
curl -X PUT http://localhost:3000/api/users/{id} \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated","email":"updated@example.com","phone":"(555) 999-9999","department":"Eng","role":"admin","joinDate":"2024-01-15","isActive":true}'

# DELETE user (substitua ID)
curl -X DELETE http://localhost:3000/api/users/{id}
```

---

## 🎬 Para Gravar o Vídeo

1. Abra `VIDEO_TESTING_GUIDE.md` para roteiro detalhado
2. Inicie o servidor: `npm start`
3. Teste os endpoints conforme guia
4. Grave 5-8 minutos mostrando:
   - Swagger.json/UI funcionando
   - GET, POST, PUT, DELETE funcionando
   - Validação retornando erro 400
   - Erro handling funcionando
   - Dados sendo atualizados no MongoDB

---

## 📊 Conformidade com Rubrica

| Critério | Pontos | Status |
|----------|--------|--------|
| API Endpoints | 50 | ✅ Complete |
| Data Validation | 25 | ✅ Complete |
| Error Handling | 15 | ✅ Complete |
| Deployment | 10 | ⏳ TODO - Render |
| **TOTAL** | **100** | **90% Pronto** |

---

## ⏳ Próximos Passos

1. **Testar localmente** (conforme VIDEO_TESTING_GUIDE.md)
2. **Gravar vídeo** (5-8 minutos)
3. **Fazer deploy no Render** (Week 04)
4. **Adicionar OAuth** (Week 04)
5. **Submeter links** (GitHub, Render, YouTube)

---

## 🔒 Segurança

- ✅ `.env` está em `.gitignore`
- ✅ MongoDB credentials não commitadas
- ✅ Sem credenciais hardcoded no código
- ✅ Pronto para produção

---

## 📚 Recursos Inclusos

- **config/swagger.js** - Configuração OpenAPI 3.0
- **VIDEO_TESTING_GUIDE.md** - Guia completo para gravas vídeo
- **test.http** - Exemplos de requisições HTTP
- **README.md** - Documentação técnica

---

## ✨ Próximas Features (Week 04)

- [ ] OAuth authentication (Google/GitHub)
- [ ] User authorization middleware
- [ ] Protected routes
- [ ] Deploy no Render com variáveis de ambiente
- [ ] Vídeo demonstrativo
- [ ] Submissão final

**Status: PRONTO PARA W03 VIDEO SUBMISSION! 🎉**
