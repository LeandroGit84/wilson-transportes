# Wilson Transportes · Site institucional e de orçamento

Site responsivo (mobile-first, com versão desktop) da **Wilson Transportes**, empresa de carretos e transportes. O visitante conhece os serviços e monta uma solicitação de orçamento em etapas. Ao final, o site abre o WhatsApp da empresa com a mensagem já preenchida.

> Slogan: "Seu transporte com atenção, cuidado e compromisso."

## O que o site faz

- Apresenta a empresa, os serviços, o passo a passo, as perguntas frequentes e os dados de contato.
- Coleta nome, telefone, tipo de serviço, endereços de origem e destino, descrição dos materiais e data pretendida.
- Monta a mensagem formatada e abre `https://wa.me/5513991276506` com o texto codificado por `encodeURIComponent()`.
- Mostra uma pré-visualização da mensagem antes do envio e, depois, uma tela com o botão "Abrir WhatsApp novamente" e a opção de copiar o texto.

O site **não** calcula preços, não cobra, não tem carrinho nem pagamento online e não confirma agendamentos. A avaliação e a confirmação são feitas pelo responsável, direto no WhatsApp.

## Estrutura de arquivos

```
wilson-transportes/
├── index.html       Estrutura da página, ilustrações (sprite SVG) e textos fixos
├── css/
│   └── styles.css   Cores, fontes, layout e responsividade
├── js/
│   └── main.js      Dados, componentes, formulário e integração com o WhatsApp
└── README.md
```

## Como abrir

1. Extraia a pasta do projeto.
2. Dê dois cliques em `index.html` para abrir no navegador.

Não há instalação nem etapa de build. As fontes (Montserrat e Inter) são carregadas do Google Fonts, então precisam de internet. Sem conexão, o navegador usa fontes parecidas.

## Como publicar

Envie a pasta inteira para qualquer hospedagem de site estático (Netlify, Vercel, GitHub Pages ou a hospedagem do seu domínio). Mantenha as pastas `css` e `js` ao lado do `index.html`.

## Seções da página

| Seção | Âncora | Observação |
|---|---|---|
| Cabeçalho fixo | `#topo` | Menu hambúrguer no celular, botão "Solicitar orçamento" e ícone do WhatsApp |
| Início (hero) | `#inicio` | Faixa com três destaques logo abaixo |
| Nossos serviços | `#servicos` | Quatro cards; cada botão abre o formulário com o serviço já escolhido |
| Como funciona | `#como-funciona` | Quatro etapas |
| Solicitar orçamento | `#orcamento` | Formulário em cinco etapas |
| Sobre nós | `#sobre` | Texto institucional e três pilares |
| Perguntas frequentes | `#faq` | Acordeão com sete perguntas |
| Rodapé | | Navegação, contato, horário e formas de pagamento |

O botão flutuante de WhatsApp aparece em todas as telas.

## Formulário de orçamento

1. **Seus dados**: nome completo e telefone, com máscara brasileira `(13) 99999-9999`.
2. **Serviço**: mudança residencial, móveis, eletrodomésticos, mercadorias ou outros.
3. **Endereços**: origem e destino (CEP e ponto de referência são opcionais).
4. **Detalhes**: descrição dos materiais, quantidade aproximada, objetos volumosos e observações. Para mudanças residenciais aparece uma orientação para listar os itens por ambiente.
5. **Data**: sugestões de segunda a sábado, data livre e período ou horário de preferência.

Regras de validação:

- Obrigatórios: nome (nome e sobrenome), telefone com DDD, serviço, endereço, número, bairro e cidade de origem e de destino, e descrição dos materiais (mínimo de 10 caracteres).
- Domingos não são aceitos na data. Datas passadas também não.
- O horário específico, se informado, deve estar entre 8h e 16h30.
- Cada erro aparece junto do campo, com texto claro, e o foco vai para o primeiro campo com problema.
- Se a data ou o horário ficarem em branco, a mensagem diz "A combinar".

A solicitação não é tratada como agendamento. O site avisa isso na última etapa e na tela final.

## Como personalizar

**Dados da empresa e conteúdo.** No começo de `js/main.js`, na seção `1. DADOS`:

- `SERVICES`: nomes, descrições e ícones dos serviços (usados nos cards e no formulário)
- `HOW`: as quatro etapas de "Como funciona"
- `PILLARS`: os três pilares da seção Sobre
- `FAQ`: perguntas e respostas
- `NAV`: itens do menu
- `WA_BASE`: link do WhatsApp usado na mensagem do formulário

**Trocar o número do WhatsApp.** O número aparece em mais de um lugar. Busque por `5513991276506` (links) e `99127-6506` (texto) em `index.html` e `js/main.js` e troque todos. O número também está no bloco de dados estruturados (`application/ld+json`) no começo do `index.html`.

**Horário de funcionamento.** Aparece no `index.html` (faixa de destaques, rodapé), no `js/main.js` (FAQ e validação do horário) e nos dados estruturados.

**Cores e fontes.** No começo de `css/styles.css`, na seção `1. Tokens`. A paleta segue a identidade pedida: azul-marinho `#142B45`, azul `#2864A6`, laranja `#F28C28`, cinza-claro `#F3F5F7` e cinza-escuro `#343A40`. O site também tem tema escuro automático, conforme a preferência do aparelho.

## Imagens

As imagens atuais são **ilustrações vetoriais** de caminhões, móveis e eletrodomésticos, criadas como substitutas. Para usar fotografias reais:

1. Salve as fotos em uma pasta `img/`, já otimizadas (JPG ou WebP, de preferência com até 200 KB cada).
2. No `index.html`, troque os blocos com `data-scene="..."` por tags `<img>` com texto alternativo.
3. Ajuste a regra `.card-art`, `.hero-art` ou `.about-art` no CSS, se precisar de outro enquadramento.

Use apenas fotos coerentes com o segmento (caminhões, mudanças, carregamento de móveis e mercadorias).

## O que ficou de fora de propósito

Estes itens ainda não foram confirmados, então não foram publicados nem inventados:

- Endereço e mapa
- Instagram
- Regiões e cidades atendidas
- Anos de experiência, número de clientes e outros indicadores
- Serviços além dos listados

Quando a empresa confirmar esses dados, eles podem ser acrescentados ao rodapé e à seção Sobre.

## Acessibilidade e desempenho

- HTML semântico, link "Ir para o conteúdo" e foco visível em todos os elementos.
- Áreas de toque de pelo menos 44 x 44 px nos botões e campos.
- Menu, acordeão e etapas do formulário funcionam pelo teclado.
- Animações suaves, desativadas para quem prefere menos movimento.
- Sem bibliotecas externas além das fontes. O JavaScript é puro, organizado em componentes (`Header`, `Services`, `HowItWorks`, `QuoteForm`, `About`, `FAQSection`).
- Título da página "Wilson Transportes", meta descrição e dados estruturados para buscadores.

## Contato da empresa

WhatsApp: (13) 99127-6506 · Segunda a sábado, das 8h às 16h30 (feriados sujeitos a disponibilidade e confirmação prévia) · Pagamento: PIX, dinheiro, cartão de crédito e cartão de débito.

© 2026 Wilson Transportes. Todos os direitos reservados.
