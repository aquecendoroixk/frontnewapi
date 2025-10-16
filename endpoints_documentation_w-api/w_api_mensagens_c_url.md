# W-API — Endpoints de Mensagens (cURL)

> **Base URL:** `https://api.w-api.app`
> **Auth:** `Authorization: Bearer {{TOKEN}}`
> **Placeholders:** `{{TOKEN}}`, `{{INSTANCE_ID}}`, `{{PHONE}}`

---

## 🟩 Enviar Texto
**POST** `/v1/message/send-text`
```bash
curl -X POST 'https://api.w-api.app/v1/message/send-text?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "phone": "{{PHONE}}",
    "text": "Olá! Seja bem-vindo(a)!",
    "delayMessage": 15
  }'
```

---

## 🟦 Enviar Imagem
**POST** `/v1/message/send-image`
```bash
curl -X POST 'https://api.w-api.app/v1/message/send-image?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "phone": "{{PHONE}}",
    "imageUrl": "https://exemplo.com/foto.jpg",
    "caption": "Confira esta imagem!",
    "delayMessage": 10
  }'
```

---

## 🟧 Enviar Texto com Botões de Ação (CTA)
**POST** `/v1/message/send-buttons`
```bash
curl -X POST 'https://api.w-api.app/v1/message/send-buttons?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "phone": "{{PHONE}}",
    "text": "Clique abaixo para saber mais!",
    "footer": "Equipe W-API",
    "buttons": [
      {
        "name": "cta_url",
        "buttonParamsJson": {
          "display_text": "Abrir site",
          "url": "https://w-api.app"
        }
      }
    ]
  }'
```

---

## 🟪 Enviar Texto com Botões (Quick Reply)
**POST** `/v1/message/send-buttons`
```bash
curl -X POST 'https://api.w-api.app/v1/message/send-buttons?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "phone": "{{PHONE}}",
    "text": "Escolha uma opção:",
    "footer": "Atendimento automático",
    "buttons": [
      {
        "name": "quick_reply",
        "buttonParamsJson": {
          "display_text": "Falar com atendente",
          "id": "reply_1"
        }
      },
      {
        "name": "quick_reply",
        "buttonParamsJson": {
          "display_text": "Ver produtos",
          "id": "reply_2"
        }
      }
    ]
  }'
```

---

## 🟨 Enviar OTP (Código de Verificação)
**POST** `/v1/message/send-text`
```bash
curl -X POST 'https://api.w-api.app/v1/message/send-text?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "phone": "{{PHONE}}",
    "text": "Seu código de verificação é: 937281",
    "delayMessage": 5
  }'
```

---

## 🟫 Enviar Carrossel
**POST** `/v1/message/send-carousel`
```bash
curl -X POST 'https://api.w-api.app/v1/message/send-carousel?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "phone": "{{PHONE}}",
    "header": "Nossos Produtos",
    "footer": "Escolha uma opção:",
    "cards": [
      {
        "title": "Produto A",
        "description": "Excelente qualidade!",
        "mediaUrl": "https://exemplo.com/produtoA.jpg",
        "buttons": [
          { "name": "cta_url", "buttonParamsJson": { "display_text": "Comprar agora", "url": "https://exemplo.com/produtoA" } }
        ]
      },
      {
        "title": "Produto B",
        "description": "Mais vendido!",
        "mediaUrl": "https://exemplo.com/produtoB.jpg",
        "buttons": [
          { "name": "quick_reply", "buttonParamsJson": { "display_text": "Mais detalhes", "id": "info_B" } }
        ]
      }
    ]
  }'
```

---

## 🟦 Enviar Lista de Opções
**POST** `/v1/message/send-list`
```bash
curl -X POST 'https://api.w-api.app/v1/message/send-list?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "phone": "{{PHONE}}",
    "header": "Selecione uma categoria:",
    "footer": "Menu principal",
    "buttonText": "Abrir opções",
    "sections": [
      {
        "title": "Serviços",
        "rows": [
          { "title": "Consultoria", "description": "Saiba mais sobre consultoria" },
          { "title": "Suporte", "description": "Fale com nosso suporte" }
        ]
      }
    ]
  }'
```

---

## 🟥 Deletar Mensagem
**DELETE** `/v1/message/delete`
```bash
curl -X DELETE 'https://api.w-api.app/v1/message/delete?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "messageId": "{{MESSAGE_ID}}",
    "chatId": "{{PHONE}}@s.whatsapp.net"
  }'
```

---

## 🟩 Editar Mensagem
**PUT** `/v1/message/edit`
```bash
curl -X PUT 'https://api.w-api.app/v1/message/edit?instanceId={{INSTANCE_ID}}' \
  -H 'Authorization: Bearer {{TOKEN}}' -H 'Content-Type: application/json' \
  -d '{
    "messageId": "{{MESSAGE_ID}}",
    "chatId": "{{PHONE}}@s.whatsapp.net",
    "newText": "Mensagem atualizada com suc