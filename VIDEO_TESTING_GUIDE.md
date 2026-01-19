# 🎥 Guia para Testar API Durante o Vídeo

## Resumo do que você precisa mostrar no vídeo

Você tem **5-8 minutos** para demonstrar:
1. ✅ **Swagger.json funcionando** (documentação interativa)
2. ✅ **GET, POST, PUT, DELETE** em ambas as collections (users e projects)
3. ✅ **Validação falhando** (enviando dados inválidos = erro 400)
4. ✅ **API funcionando em servidor publicado** (Render, não localhost)

---

## ✨ Passo 1: Iniciar o Servidor

```bash
npm start
```

Você verá:
```
Starting server...
Connected to MongoDB
Database connected, loading routes...
📚 Swagger documentation available at /api-docs
Routes loaded successfully
✅ Server running on port 3000
```

---

## 📚 Passo 2: Abrir Swagger UI (OBRIGATÓRIO MOSTRAR NO VÍDEO)

1. Abra seu navegador
2. Vá para: **http://localhost:3000/api-docs**
3. Você verá documentação interativa de todos os endpoints

**O que mostrar:**
- Users API com todos os 5 endpoints (GET all, GET by ID, POST, PUT, DELETE)
- Projects API com todos os 5 endpoints

---

## 🧪 Passo 3: Testar Endpoints (usando REST Client no VS Code)

### Opção A: Usar VS Code REST Client (RECOMENDADO)

1. Instale a extensão "REST Client" no VS Code (de Huachao Mao)
2. Abra o arquivo `test.http` 
3. Clique em "Send Request" acima de cada requisição

**Exemplos de testes para mostrar:**

#### 1️⃣ GET all users (válido)
```http
GET http://localhost:3000/api/users
```
✅ Retorna: Array vazio ou com usuários

#### 2️⃣ POST create user (VÁLIDO - mostra 201)
```http
POST http://localhost:3000/api/users
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@example.com",
  "phone": "(555) 123-4567",
  "department": "Engenharia",
  "role": "manager",
  "joinDate": "2024-01-15",
  "isActive": true
}
```
✅ Retorna: 201 Created com o ID do novo usuário

#### 3️⃣ POST create user (INVÁLIDO - mostra 400 validation error)
```http
POST http://localhost:3000/api/users
Content-Type: application/json

{
  "name": "Jane Doe",
  "phone": "(555) 987-6543",
  "department": "Management",
  "role": "admin",
  "joinDate": "2024-01-15",
  "isActive": true
}
```
❌ Retorna: 400 Bad Request - email is required

#### 4️⃣ GET user by ID (você precisa de um ID real)
- Copie o ID do teste anterior (POST create user)
- Teste GET `/api/users/{id}`
✅ Retorna: 200 OK com dados do usuário

#### 5️⃣ PUT update user (VÁLIDO)
```http
PUT http://localhost:3000/api/users/{id}
Content-Type: application/json

{
  "name": "João Silva Updated",
  "email": "joao.updated@example.com",
  "phone": "(555) 999-9999",
  "department": "Senior Engineering",
  "role": "admin",
  "joinDate": "2024-01-15",
  "isActive": true
}
```
✅ Retorna: 200 OK com dados atualizados

#### 6️⃣ DELETE user
```http
DELETE http://localhost:3000/api/users/{id}
```
✅ Retorna: 200 OK com deletedCount: 1

#### 7️⃣ DELETE user (não existente - mostra 404)
```http
DELETE http://localhost:3000/api/users/invalid-id
```
❌ Retorna: 400 Bad Request - Invalid ID format

---

## 🎬 Roteiro Sugerido para o Vídeo (7 minutos)

**0:00 - 0:30** - Apresentação
- "Olá, vou demonstrar a API CRUD com MongoDB..."
- Mostrar estrutura do projeto

**0:30 - 1:30** - Swagger UI
- Abrir http://localhost:3000/api-docs
- Expandir Users API - mostrar 5 endpoints
- Expandir Projects API - mostrar 5 endpoints
- "A documentação é completa e testável"

**1:30 - 3:00** - Testes GET e POST (USERS)
1. GET /api/users (mostra lista vazia ou com dados)
2. POST /api/users com dados VÁLIDOS (status 201)
3. GET /api/users/{id} (mostra o usuario criado)
4. POST /api/users com dados INVÁLIDOS (status 400 - sem email)
5. "Veja como retorna erro de validação"

**3:00 - 4:30** - Testes PUT e DELETE
1. PUT /api/users/{id} com dados VÁLIDOS (status 200)
2. DELETE /api/users/{id} (status 200)
3. "Dados foram atualizados e deletados no MongoDB"

**4:30 - 5:30** - Testes PROJECTS (rápido)
1. POST /api/projects com dados VÁLIDOS (status 201)
2. POST /api/projects com dados INVÁLIDOS (status 400)
3. "Mesmo comportamento de validação e error handling"

**5:30 - 7:00** - Resumo
- "A API tem:"
  - ✅ Swagger.json documentação
  - ✅ GET, POST, PUT, DELETE funcionando
  - ✅ Validação Joi com erros 400
  - ✅ Error handling try/catch
  - ✅ Status codes corretos (201, 200, 400, 404, 500)
  - ✅ Duas collections com 7+ campos
- "Próximo passo: Deploy no Render"

---

## 📝 Validações que vão retornar 400

### Users
- ❌ Email inválido ou faltando
- ❌ Role não é "admin", "user" ou "manager"
- ❌ Nome < 3 caracteres
- ❌ Telefone com caracteres inválidos

### Projects
- ❌ Description < 10 caracteres
- ❌ Status não é "planning", "active", "on-hold" ou "completed"
- ❌ Budget negativo
- ❌ endDate antes de startDate
- ❌ Faltando qualquer campo obrigatório

---

## 🎬 Dicas para Gravas o Vídeo

1. **Ferramentas que pode usar:**
   - OBS Studio (grátis)
   - ScreenFlow (Mac)
   - Camtasia
   - Qualquer software de screenrecorder

2. **Resolução recomendada:** 1080p ou 720p

3. **Áudio:** Fale claramente e devagar

4. **Duração:** 5-8 minutos (sua rubrica exige isso!)

5. **Upload para YouTube:**
   - Clique "Criar" → "Upload de vídeos"
   - Defina como "Não listado" ou "Público"
   - Copie o link

6. **Coisas a NÃO mostrar no vídeo:**
   - Credenciais do MongoDB (já está no .env que está em .gitignore ✅)
   - Senha do banco de dados
   - Chaves de API

---

## ✅ Checklist antes de gravar

- [ ] Servidor está rodando (`npm start`)
- [ ] MongoDB conectado (vê "Connected to MongoDB" no console)
- [ ] Swagger acessível em http://localhost:3000/api-docs
- [ ] Arquivo test.http com todos os testes prontos
- [ ] REST Client extension instalado no VS Code
- [ ] MongoDB Compass aberto mostrando as collections
- [ ] Nenhuma credencial sensível visível na tela
- [ ] GitHub não tem arquivo .env commitado (verificar .gitignore)

---

## 🚀 Após gravar o vídeo

1. Upload para YouTube
2. Copie o link (pode ser "Não listado")
3. Faça deploy no Render com a URL da aplicação
4. Submeta os links no Canvas:
   - Link do GitHub
   - Link do Render
   - Link do YouTube

**Boa sorte! 🎉**
