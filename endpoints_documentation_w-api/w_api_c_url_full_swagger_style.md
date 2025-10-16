# W-API — Coleção de cURL (Swagger Style)

> **Base URL:** `https://api.w-api.app`
> **Auth:** header `Authorization: Bearer {{TOKEN}}`
> **Placeholders:** `{{TOKEN}}`, `{{INSTANCE_ID}}`, `{{PHONE}}`, `{{GROUP_ID}}`, `{{MESSAGE_ID}}`

---

## 🟩 Integrator (Gerenciamento de Instâncias)

### Listar instâncias
**GET** `/v1/integrator/instances`

**Query**: `pageSize`, `page`
```bash
curl -X GET 'https://api.w-api.app/v1/integrator/instances?pageSize=40&page=1' \
  -H 'Authorization: Bearer {{TOKEN}}'
```
**200 (ex.):**
```json
{ "error": false, "data": [ { "instanceId": "LVGK...", "token": "...", "instanceName": "Minha Instância", "connected": false, "created": 1760386297119 } ], "total": 1 }
```

### Criar instância
**POST** `/v1/integrator/create-instance`
```bash
curl -X POST 'https://api.w-api.app/v1/integrator/create-instance' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "instanceName": "Minha Instância",
    "automaticReading": false,
    "rejectCalls": true,
    "callMessage": "Não estamos disponíveis no momento.",
    "webhookConnectedUrl": "",
    "webhookDisconnectedUrl": "",
    "webhookDeliveryUrl": "",
    "webhookReceivedUrl": ""
  }'
```
**200 (ex.):**
```json
{ "error": false, "data": { "instanceId":"...","token":"..." } }
```

### Deletar instância
**DELETE** `/v1/integrator/delete-instance`
```bash
curl -X DELETE 'https://api.w-api.app/v1/integrator/delete-instance?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}'
```
**200 (ex.):** `{"error": false}`

---

## 🟦 Instância PRO (Conexão e Ações)

### QR Code
**GET** `/v1/instance/qr-code`

**Query:** `instanceId`, `image=enable|disable` (opcional)
```bash
curl -X GET 'https://api.w-api.app/v1/instance/qr-code?instanceId={{INSTANCE_ID}}&image=enable' \
  -H 'Authorization: Bearer {{TOKEN}}'
```
**200 (ex.):** `{ "qrcode": "data:image/png;base64,..." }` *ou* `{ "url": "https://.../qr.png" }`

### Código de pareamento (OTP)
**GET** `/v1/instance/pairing-code`

**Query:** `instanceId`, `phoneNumber`, `syncContacts=enable|disable` (opcional)
```bash
curl -X GET 'https://api.w-api.app/v1/instance/pairing-code?instanceId={{INSTANCE_ID}}&phoneNumber={{PHONE}}' \
  -H 'Authorization: Bearer {{TOKEN}}'
```
**200 (ex.):** `{ "code": "123-456" }`

### Reiniciar instância
**GET** `/v1/instance/restart`
```bash
curl -X GET 'https://api.w-api.app/v1/instance/restart?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}'
```
**200 (ex.):** `{ "error": false, "message": "Restart solicitado" }`

### Desconectar instância
**GET** `/v1/instance/disconnect`
```bash
curl -X GET 'https://api.w-api.app/v1/instance/disconnect?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}'
```
**200 (ex.):** `{ "error": false, "message": "Desconectado" }`

### Status da instância
**GET** `/v1/instance/status-instance`
```bash
curl -X GET 'https://api.w-api.app/v1/instance/status-instance?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}'
```
**200 (ex.):** `{ "error": false, "connected": true, ... }`

---

## 🟨 Perfil (Preset Perfil)

### Nome do perfil
**PUT** `/v1/instance/profile-name`
```bash
curl -X PUT 'https://api.w-api.app/v1/instance/profile-name?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{ "name": "W-API" }'
```

### Foto do perfil
**PUT** `/v1/instance/profile-picture`
```bash
curl -X PUT 'https://api.w-api.app/v1/instance/profile-picture?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{ "url": "https://exemplo.com/foto.png" }'
```

### Descrição/recado do perfil
**PUT** `/v1/instance/profile-description`
```bash
curl -X PUT 'https://api.w-api.app/v1/instance/profile-description?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{ "description": "Suporte⚡" }'
```

### Rejeitar ligações automaticamente
**PUT** `/v1/instance/update-call-reject-auto`
```bash
curl -X PUT 'https://api.w-api.app/v1/instance/update-call-reject-auto?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{ "value": true }'
```

### Mensagem para ligação rejeitada
**PUT** `/v1/instance/update-call-reject-message`
```bash
curl -X PUT 'https://api.w-api.app/v1/instance/update-call-reject-message?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{ "value": "Estamos ocupados agora." }'
```

---

## 🟧 Mensagens

> Envio de texto, mídia e utilitários. Muitas rotas usam `delayMessage` (opcional) e suportam responder via `messageId`.

### Enviar texto
**POST** `/v1/message/send-text`
```bash
curl -X POST 'https://api.w-api.app/v1/message/send-text?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "phone": "{{PHONE}}",
    "text": "Olá!",
    "delayMessage": 15,
    "messageId": "{{MESSAGE_ID}}" /* opcional: responde uma mensagem */
  }'
```

### Enviar imagem
**POST** `/v1/message/send-image`
```bash
curl -X POST 'https://api.w-api.app/v1/message/send-image?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "phone": "{{PHONE}}",
    "imageUrl": "https://exemplo.com/img.jpg",
    "caption": "Legenda",
    "delayMessage": 15
  }'
```

### Enviar contato (vCard)
**POST** `/v1/message/send-contact`
```bash
curl -X POST 'https://api.w-api.app/v1/message/send-contact?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "phone": "{{PHONE}}",
    "contactName": "Empresa X",
    "contactPhone": "{{PHONE}}",
    "contactBusinessDescription": "",
    "delayMessage": 15
  }'
```
**200 (ex.):** `{ "instanceId": "...", "messageId": "...", "insertedId": "..." }`

### Baixar mídia da mensagem
**GET** `/v1/message/download-media`
```bash
curl -X GET 'https://api.w-api.app/v1/message/download-media?instanceId={{INSTANCE_ID}}&messageId={{MESSAGE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}'
```

---

## 🟪 Groups (Grupos)

### Criar grupo
**POST** `/v1/group/create`
```bash
curl -X POST 'https://api.w-api.app/v1/group/create?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "groupName": "Grupo teste",
    "participants": ["559992249708", "559991980000"],
    "profilePictureUrl": "",
    "autoInvite": false
  }'
```

### Metadata do grupo
**GET** `/v1/group/group-metadata`
```bash
curl -X GET 'https://api.w-api.app/v1/group/group-metadata?instanceId={{INSTANCE_ID}}&groupId={{GROUP_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}'
```
**200 (ex.):** `{ "error": false, "data": { "id":"{{GROUP_ID}}", "subject":"...", "participants":[...] } }`

### Adicionar participantes
**POST** `/v1/group/add-participants`
```bash
curl -X POST 'https://api.w-api.app/v1/group/add-participants?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{ "groupId": "{{GROUP_ID}}", "participants": ["{{PHONE}}"] }'
```

### Remover participantes
**POST** `/v1/group/remove-participants`
```bash
curl -X POST 'https://api.w-api.app/v1/group/remove-participants?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{ "groupId": "{{GROUP_ID}}", "participants": ["{{PHONE}}"] }'
```

### Tornar admin / remover admin
**POST** `/v1/group/promote` · **POST** `/v1/group/demote`
```bash
curl -X POST 'https://api.w-api.app/v1/group/promote?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{ "groupId": "{{GROUP_ID}}", "participants": ["{{PHONE}}"] }'
```

### Sair do grupo
**POST** `/v1/group/leave`
```bash
curl -X POST 'https://api.w-api.app/v1/group/leave?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{ "groupId": "{{GROUP_ID}}" }'
```

---

## 🟫 Contacts (Contatos)

> Observação: no WhatsApp Web, contatos são mapeados como **chats**; algumas operações são limitadas.

### Verificar se número tem WhatsApp
**GET** `/v1/contacts/exists`
```bash
curl -X GET 'https://api.w-api.app/v1/contacts/exists?instanceId={{INSTANCE_ID}}&phone={{PHONE}}' \
  -H 'Authorization: Bearer {{TOKEN}}'
```
**200 (ex.):** `{ "error": false, "exists": true, "jid": "{{PHONE}}@s.whatsapp.net" }`

### Desbloquear contato
**POST** `/v1/contacts/unblock`
```bash
curl -X POST 'https://api.w-api.app/v1/contacts/unblock?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{ "phone": "{{PHONE}}" }'
```
**200 (ex.):** `{ "error": false, "message": "Contato desbloqueado" }`

---

## 🟦 Chats

### Listar chats
**GET** `/v1/chats/fetch-chats`

**Query:** `instanceId`, `perPage`, `page`
```bash
curl -X GET 'https://api.w-api.app/v1/chats/fetch-chats?instanceId={{INSTANCE_ID}}&perPage=20&page=1' \
  -H 'Authorization: Bearer {{TOKEN}}'
```
**200 (ex.):** `{ "error": false, "data": [ { "id":"...", "name":"..." } ], "page":1 }`

### Pegar chat (metadata por phone ou groupId)
**GET** `/v1/chats/chat`
```bash
curl -X GET 'https://api.w-api.app/v1/chats/chat?instanceId={{INSTANCE_ID}}&phoneNumber={{PHONE_OR_GROUP}}' \
  -H 'Authorization: Bearer {{TOKEN}}'
```
**200 (ex.):** `{ "error": false, "data": { "id":"...","name":"...","isGroup":false } }`

### Enviar presença (digitando/gravação)
**POST** `/v1/chats/send-presence`
```bash
curl -X POST 'https://api.w-api.app/v1/chats/send-presence?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{ "phone": "{{PHONE}}", "presence": "composing", "delay": 15 }'
```
**200 (ex.):** `{ "error": false, "message": "Presença enviada." }`

---

## 🔹 Utilitários

### Status geral da API
**GET** `/v1/status`
```bash
curl -X GET 'https://api.w-api.app/v1/status' -H 'Authorization: Bearer {{TOKEN}}'
```

### Dados do integrador logado
**GET** `/v1/integrator/me`
```bash
curl -X GET 'https://api.w-api.app/v1/integrator/me' -H 'Authorization: Bearer {{TOKEN}}'
```

---

## Notas finais
- Use `Content-Type: application/json` sempre que houver `-d`.
- Muitos envios aceitam `delayMessage` (int segundos). Em **Chats → send-presence**, o `delay` é **obrigatório**.
- Para grupos, ids costumam terminar com `@g.us`; para contatos, `@s.whatsapp.net`.
- Respeite o rate limit e considere **retry/backoff** para picos de tráfego.

