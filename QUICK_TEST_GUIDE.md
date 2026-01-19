# 🎬 QUICK START - Como Testar para o Vídeo

## TLDR (em 1 minuto)

```bash
# 1. Iniciar servidor
npm start

# 2. Abrir Swagger UI
# Navegador: http://localhost:3000/api-docs

# 3. Usar REST Client no VS Code
# Arquivo: test.http
# Clique "Send Request" para cada teste

# 4. Mostrar no vídeo:
# - Swagger UI (documentação)
# - GET /api/users
# - POST /api/users (válido)
# - POST /api/users (inválido - erro 400)
# - PUT /api/users (válido)
# - DELETE /api/users
# - Mesmo para /api/projects
```

---

## ✨ Checklist de Testes (na ordem do vídeo)

### 1️⃣ Swagger UI (0:30-1:30)
- [ ] Abrir http://localhost:3000/api-docs
- [ ] Mostrar Users API com 5 endpoints
- [ ] Mostrar Projects API com 5 endpoints
- [ ] Dizer: "Documentação completa e testável"

### 2️⃣ GET /api/users (1:30-2:00)
- [ ] Usar REST Client no VS Code
- [ ] Clique "Send Request" na linha:
  ```
  ### Get all users
  GET http://localhost:3000/api/users
  ```
- [ ] Esperar resultado (array vazio ou com usuários)
- [ ] Dizer: "GET funcionando, status 200"

### 3️⃣ POST /api/users VÁLIDO (2:00-2:30)
- [ ] Clique "Send Request" em:
  ```
  ### Create a new user
  POST http://localhost:3000/api/users
  ...dados válidos...
  ```
- [ ] Ver resposta com 201 Created e ID do novo usuário
- [ ] Copiar o ID para próximos testes
- [ ] Dizer: "POST criou usuário com sucesso, status 201"

### 4️⃣ POST /api/users INVÁLIDO (2:30-3:00)
- [ ] Clique "Send Request" em:
  ```
  ### Create user - INVALID (missing email)
  POST http://localhost:3000/api/users
  ...sem email...
  ```
- [ ] Ver resposta com 400 Bad Request
- [ ] Mostrar erro: `"email" is required`
- [ ] Dizer: "Validação funcionando! Erro 400 quando faltam campos"

### 5️⃣ GET /api/users/{id} (3:00-3:15)
- [ ] Em uma linha, trocar `{id}` pelo ID copiado
- [ ] Clique "Send Request"
- [ ] Ver 200 OK com dados do usuário
- [ ] Dizer: "Recuperando usuário por ID, funciona!"

### 6️⃣ PUT /api/users/{id} VÁLIDO (3:15-3:45)
- [ ] Trocar `{id}` pelo ID
- [ ] Clique "Send Request"
- [ ] Ver 200 OK com dados atualizados
- [ ] Dizer: "PUT atualizou o usuário com sucesso"

### 7️⃣ DELETE /api/users/{id} (3:45-4:15)
- [ ] Trocar `{id}` pelo ID (ou usar outro se quiser testar 404)
- [ ] Clique "Send Request"
- [ ] Ver 200 OK com `deletedCount: 1`
- [ ] Dizer: "DELETE removeu o usuário, status 200"

### 8️⃣ Projects (rápido - 4:15-5:15)
- [ ] POST /api/projects VÁLIDO → 201
- [ ] POST /api/projects INVÁLIDO → 400
- [ ] Dizer: "Projetos têm mesma validação que usuários"

### 9️⃣ Resumo Final (5:15-7:00)
- [ ] Dizer:
  - "✅ Swagger.json documentação disponível"
  - "✅ GET, POST, PUT, DELETE todos funcionando"
  - "✅ Validação Joi com erros 400"
  - "✅ Error handling com try/catch"
  - "✅ Status codes corretos (200, 201, 400, 404, 500)"
  - "✅ Duas collections com 7+ campos"
  - "✅ Próximo: Deploy no Render com OAuth"

---

## 🔑 IDs Importantes do Código

**Para mostrar no vídeo/terminal:**

| Item | Localização |
|------|-------------|
| Swagger UI | `http://localhost:3000/api-docs` |
| Swagger JSON | `http://localhost:3000/swagger.json` |
| Test file | `test.http` |
| Validation schema | `middleware/validation.js` |
| User controller | `controllers/userController.js` |
| Project controller | `controllers/projectController.js` |

---

## 🎙️ O que Falar no Vídeo

**Introdução (0:00-0:30):**
> "Olá! Vou demonstrar a API CRUD que construí com Node.js, Express e MongoDB. A API tem documentação automática com Swagger, validação de dados com Joi, dois collections (usuários e projetos), e todos os CRUD operations funcionando."

**Swagger (0:30-1:30):**
> "Aqui está a documentação automática em Swagger UI. Você pode ver todos os 10 endpoints documentados: 5 para usuários e 5 para projetos. Cada endpoint tem exemplos de requisição, resposta, e status codes possíveis."

**Testes (1:30-5:30):**
> "Agora vou demonstrar cada operação. Começando com GET em todos os usuários... POST para criar um novo... Aqui você vê o erro de validação quando falta um campo... PUT para atualizar... DELETE para remover... E o mesmo para projetos."

**Encerramento (5:30-7:00):**
> "Como você viu, a API tem CRUD completo, validação de dados, error handling, e status codes apropriados. A próxima fase vai adicionar autenticação OAuth, deploy em produção no Render, e mais recursos avançados."

---

## ⚠️ NÃO MOSTRAR NO VÍDEO

❌ Credenciais do MongoDB  
❌ Variáveis de .env  
❌ Senhas ou chaves  
❌ localhost:3000 (só quando disponível Render)  
❌ Código desorganizado  

✅ Mostre:  
✅ Swagger UI clara  
✅ Endpoints funcionando  
✅ Validação funcionando  
✅ Status codes corretos  
✅ Dados no MongoDB  

---

## 📸 Sugestão: Telas lado a lado

Enquanto grava, mantenha:

```
┌─────────────────────┬──────────────────────┐
│   VS Code           │   Swagger/Response   │
│   (test.http)       │   (lado direito)     │
│                     │                      │
│ GET /api/users      │ 200 OK               │
│ [Send Request] ----→ {data: [...]}        │
│                     │                      │
└─────────────────────┴──────────────────────┘
```

Assim a audiência vê o código e a resposta simultaneamente.

---

## 🎬 Ferramentas Recomendadas

- **Gravação:** OBS Studio (grátis)
- **Edição:** nenhuma necessária (ao vivo é melhor)
- **Qualidade:** 720p ou 1080p
- **Áudio:** Microfone claro, sem background noise
- **Duração:** Exatamente 5-8 minutos

---

## ✅ Antes de Gravar

- [ ] `npm start` rodando
- [ ] Swagger acessível em localhost:3000/api-docs
- [ ] VS Code com test.http aberto
- [ ] REST Client extension instalado
- [ ] Nenhuma aba de senhas aberta
- [ ] Terminal limpo
- [ ] Zoom apropriado (texto legível)
- [ ] Webcam/microfone testados

---

## 🚀 Após Gravar

1. Salve o vídeo (MP4 é melhor)
2. Upload no YouTube
3. Copie o link
4. Crie commit com link do vídeo
5. Deploy no Render
6. Submeta links no Canvas

**SUCESSO! 🎉**
