# Studio Beleza — site criado seguindo o tutorial do Dan Diniz

> Vídeo: **“COMO CRIAR UM SITE PROFISSIONAL EM 10 MINUTOS COM IA (GRÁTIS)”** — Dan Diniz (`@dandinizoficial`)
> `https://www.youtube.com/watch?v=LIsFF-3ZWcI`
>
> Este projeto reproduz o **processo do começo do vídeo**, usando o mesmo nicho
> de exemplo dele (salão de beleza). Os textos, preços, endereço e WhatsApp são
> **provisórios** — troque pelos dados reais do seu negócio (ver “Personalizar”).

## Como o processo do vídeo foi aplicado aqui

| Passo do vídeo | O que foi feito neste projeto |
|---|---|
| **1. Referência no Pinterest** — pesquisar `identidade visual + nicho` e copiar uma imagem | Paleta e tipografia definidas a partir desse tipo de referência: creme/rosé/vinho/dourado, título em fonte serifada elegante (Playfair Display) |
| **2. Gemini → ＋ → Mais ferramentas → Canvas** — colar a imagem e pedir: *“Crie um site com seis seções, moderno e responsivo, com a identidade visual da imagem que te enviei”* | O site foi gerado com **6 seções** e responsivo (funciona no celular): 1) Início, 2) Experiência, 3) Serviços, 4) Agendamento/Horários, 5) Depoimentos, 6) Contato |
| **3. Editar clicando no elemento** e pedindo a alteração no chat | Edições simples: nomes, preços e textos estão no `index.html`; o WhatsApp fica numa constante no topo do `js/app.js` |
| **4. Exportar → Baixar código** | O código são 3 arquivos: `index.html`, `css/style.css`, `js/app.js` (sem nenhuma dependência para instalar) |
| **5. Hospedar grátis no Netlify** | Ver passo a passo abaixo |
| **6. (Opcional, pago) Hospinger** | Alternativa profissional citada no vídeo: Sites → Criar site → PHP e HTML → enviar o arquivo/pasta |

## Como abrir agora (sem hospedar)

Clique duas vezes no `index.html` — ou, se preferir um servidor local:

```powershell
cd C:\Users\humberto.freitas\dev\pessoal\studio-beleza-site
python -m http.server 8000
# depois abra http://localhost:8000
```

## Publicar grátis no Netlify (igual ao vídeo)

1. Acesse `https://www.netlify.com` → **Sign up** → crie a conta com a conta Google (Gmail).
2. No painel: **Add new project** → **Deploy manually** (ou arraste a pasta).
3. Arraste a pasta **`studio-beleza-site`** inteira (com `index.html` dentro).
4. Aguarde o deploy (menos de 1 minuto) → seu site fica em `https://<nome>.netlify.app`.
5. Para trocar o nome: **Project configuration** → **General** → **Site name** → digite o nome que quiser → **Save**.

## Personalizar para o seu negócio real

1. **Nome e textos:** procure por “Studio Beleza” no `index.html` e troque nome, endereço, Instagram e e-mail.
2. **WhatsApp:** no topo do `js/app.js`, troque `5511999999999` pelo seu número (DDI+DDD+número, só dígitos). Troque também os dois links `wa.me/5511999999999` no `index.html`.
3. **Serviços e preços:** cada card está em `<article class="servico">` no `index.html`.
4. **Sua logo/imagens:** o vídeo usa o **Free Image Host** (`https://freeimage.host`) para hospedar a imagem e colar o link. Aqui basta trocar o endereço das fotos (`https://images.unsplash.com/...`) pelo link da sua imagem.
5. **Cores (identidade visual):** as cores ficam nas variáveis no topo do `css/style.css` (`--vinho`, `--rose`, `--dourado` etc.).

## Estrutura

```
studio-beleza-site/
├── index.html      ← as 6 seções do site
├── css/
│   └── style.css   ← identidade visual + layout responsivo
├── js/
│   └── app.js      ← menu mobile, agendamento -> WhatsApp, animações
└── README.md       ← este arquivo
```
