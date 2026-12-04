# Mil e Uma Linhas!

Meu código, seu site. Site principal em [mileumalinhas.com.br](https://mileumalinhas.com.br).

![Início do site Mil e Uma Linhas!](img/site.webp)

Site estático em HTML, CSS e JavaScript puro, sem dependências. Cookies e requisições a terceiros só existem se a pessoa aceitar a medição de visitas (Google Analytics e Pixel da Meta); sem o aceite, nada de fora é carregado. O navegador guarda a aparência escolhida, a escolha sobre a medição e, nas demonstrações, os dados de teste.

| Pasta ou arquivo | Para que serve |
|---|---|
| `index.html` | Conteúdo de todas as abas |
| `css/site.css` | Aparência |
| Trecho no início do `index.html` | Roda antes de a página ser desenhada: aplica a aparência escolhida e impede que o site seja embutido em outro. Fica dentro da página para não custar um arquivo a mais, e a política de segurança só o aceita pelo código de conferência (`sha256`). Mudou o trecho? Gere o código de novo |
| `js/app.js` | Abas, logo em ASCII, números de linha e terminal |
| `js/temas.js` | As 6 aparências e suas capas interativas |
| `js/vivo.js` | Luz do início, mural de projetos e títulos animados. Tem também o fiscal de fluidez: se a página ficar lenta no aparelho de quem visita, ele liga o modo leve (luz parada, sem rastro do cursor e sem desfoque nas barras) |
| `js/ilhas.js` e `css/ilhas.css` | Componentes em React (o montador do pedido em todas as aparências, com o cartão Âncora na Marca, e os efeitos da aparência ASCII) (rodapé em pontos, esteira, pastas, montador do pedido). São a versão compilada; o código-fonte fica fora deste repositório |
| `css/marca.css` e `js/marca.js` | Aparência "Marca" (a padrão), com a identidade do KIT Branding, o fio verde e a aba M1L! |
| `js/assinatura.js` | Assinatura RTJ viva: fibras vermelhas dentro das letras, que reagem ao mouse e ao dedo |
| `img/marca/` | Peças da marca vindas do KIT: logo, símbolo, cromados, assinatura RTJ e as duas cenas de exemplo |
| `js/orcamento.js` | Montador do pedido e carrinho (fica salvo no aparelho do cliente). **O site não mostra preços:** a lista `PEDIDOS` tem os serviços, planos, adicionais e prazos, e `LINGUAGENS` alimenta a aba que explica cada linguagem. A tabela de preços fica só no servidor de cobranças, que é privado. Mudou a lista `PEDIDOS`? Gere de novo o catálogo do servidor (veja o README dele) |
| `js/pedido.js` | Tela de finalização: confere o carrinho, pede nome, e-mail e WhatsApp, e uma descrição de 500 a 3.000 caracteres do que o cliente quer. Envia ao meu servidor; se ele estiver fora, oferece o e-mail com tudo escrito |
| `js/guia.js` | Aba que explica o que cada linguagem faz. É só informação: quem escolhe a linguagem de cada projeto sou eu |
| `js/marca-premium/` | **Fora de uso desde 04/12/2026** (o Kit 3.0 usa metal em imagem). Eram os componentes premium da aparência Marca, na abertura: "seu site." em metal líquido (Cromo), anel de metal no botão principal (Mercúrio) e o símbolo 10/01! em 3D. São arquivos compilados: a fonte fica no repositório privado, em `vitrines-fonte/m1l-marca-premium/`. Entram um por vez depois que a página carrega; em aparelho lento, no celular (o 3D), sem WebGL ou com "menos movimento" fica a versão parada. Licenças em `js/licencas/` |
| `js/medicao.js` | Aviso de consentimento e medição de visitas. Os IDs do Google Analytics e do Pixel da Meta ficam no topo do arquivo; sem eles, o arquivo não faz nada. Os dois só são carregados depois do toque em **Aceitar**, e o botão **Medição**, no rodapé, deixa a pessoa mudar a escolha |
| `js/demos.js` | As demonstrações. Tudo roda no navegador de quem usa |
| `js/linguagens.js` | A mesma regra em 16 linguagens; cada programa foi compilado ou executado de verdade |
| `vitrine/` | Sistemas de demonstração, cada um em sua pasta, com aviso e rodapé comuns em `assinatura.css` |
| `fonts/` | Bricolage Grotesque e JetBrains Mono, servidas daqui (licença OFL) |
| `pagar/` | Página de pagamento por Pix: lê o código do link (`?c=`), busca valor, referência e situação no meu servidor de cobranças (Cloudflare Workers e D1, repositório privado) e gera o QR Code e o código copia e cola no navegador, no padrão BR Code do Banco Central |
| `rtj/` | Meu portfólio pessoal, em endereço sem link no site e fora dos buscadores. É a versão compilada de um projeto React, Vite e three.js: um monograma RTJ em 3D que gira e vira para o cursor, pontos que formam as palavras DEV e M1L!, um corredor em vermelho, preto e branco com cinco projetos e os meus contatos. Usa as fotos de `img/projetos/` |

Para rodar no computador, sirva a pasta com qualquer servidor local, como `python3 -m http.server`.

---

Desenvolvido por Rodrigo Terroso Junior. O Claude, da Anthropic, foi usado como ferramenta durante o desenvolvimento.

## Kit Branding 3.0 na aparência Marca

Desde 04/12/2026 a aparência Marca, que é a padrão, usa o Kit Branding 3.0: metal líquido diante de uma luz de cinema. As outras cinco aparências (ASCII, Empresa, Loja, Painel e Agenda) não mudaram.

O visual anterior continua guardado. Para vê-lo, abra o site com `?kit=2` no endereço; vale até fechar a aba, e `?kit=3` religa o novo.

| Arquivo | Para que serve |
|---|---|
| `js/kit3.js` | Troca o exemplo da seção "Site na tela" e cuida da volta ao visual anterior com `?kit=2` (guarda só a palavra "2" na sessão do navegador) |
| `css/kit3.css` | Todo o visual do Kit 3.0. Cada regra só vale na aparência Marca. O fim do arquivo cuida do montador do pedido e das demonstrações |
| `img/kit3/` | As luzes (verde e prata azulada), o símbolo Fio e o "seu site." em metal, as duas molduras (celular e computador, desenho meu, sem marca) e as fotos reais de quatro sites de exemplo |
| `fonts/fraunces-italica.woff2` e `fonts/anton.woff2` | Fraunces itálica para as frases e Anton para rótulos e números. Licença OFL, em `fonts/LICENCA-OFL.txt` |

No montador do pedido (aba orçamento) e nas demonstrações, as caixas arredondadas deram lugar a linhas finas: a promessa do plano vai em Fraunces itálica, o prazo em Anton, os rótulos em letra de máquina com "//", e os tipos de pedido viraram abas com um risco prata embaixo. O verde fica só nos botões de ação. O destaque do plano marcado passou a se medir sozinho quando a aba aparece (antes, quem chegava pelo início via o "Essencial" apagado).

O que muda no início: o título passa para a Fraunces itálica, com "seu site." em metal; o risco de luz verde faz o papel do fio desenhado; o símbolo Fio entra no lugar do 10/01!; e o mural dá lugar à seção "Site na tela", com a foto real de um site de exemplo no computador e no celular e botões para trocar o exemplo (dentista, advogada, contador e personal).

Nas outras abas (serviços, projetos, demos, linguagens, orçamento, contato e M1L!), o Kit 3.0 troca os títulos para a Fraunces itálica, põe um risco de luz prata azulada no lugar do traço verde do cabeçalho, deixa os botões arredondados, passa nomes e números para a Anton e tira as caixas das listas (linguagens, canais de contato, jeito de trabalhar), que ficam separadas por um fio. O montador do pedido e as demonstrações não mudaram.

Na aba M1L!, a seção "A identidade" passa a mostrar o Kit 3.0: o símbolo Fio, os três lugares do metal, as três luzes, as três fontes e os posts com site na tela. No celular, cada prancha rola para o lado para continuar legível. O manifesto ganhou o Fio e a luz verde. As duas cenas geradas por computador do Kit anterior saíram.

O metal é imagem pronta, então a abertura não usa mais WebGL e a página deixou de carregar os componentes premium antigos (`js/marca-premium/`, cerca de 590 KB), que continuam na pasta só como registro. O movimento é só a luz, que acende uma vez e depois respira devagar, em CSS. Com "reduzir movimento" ligado, tudo fica parado.

Vistoria de 04/12/2026 (início e, depois, as outras abas): nenhum segredo nos arquivos novos, nenhum endereço de fora, nenhum estilo ou script dentro da página (a política de segurança não mudou), textos trocados só por `textContent`. Testei em 1366 px, iPhone 13 e 320 px, com menos movimento, pelo teclado e trocando de aparência. Ao ligar para todos, conferi também o visual anterior com `?kit=2`, as outras aparências, o favicon novo (o Fio) e a imagem de compartilhamento nova.

## Como o cliente faz um pedido

![Montador de orçamento no computador](img/orcamento-desktop.webp)

![Carrinho do orçamento](img/pedido-carrinho.webp)

1. Na aba orçamento, o cliente escolhe o tipo, o plano e os adicionais e clica em **Adicionar ao pedido**. Cada item mostra o prazo estimado; o preço não aparece no site e sai depois, no orçamento por escrito. Cabem até 10 itens e o carrinho fica salvo no aparelho (`localStorage`, só as escolhas, nunca dados pessoais).
2. Em **Finalizar pedido** ele confere os itens, informa nome, e-mail e WhatsApp (todos obrigatórios) e escreve, com no mínimo 500 e no máximo 3.000 caracteres, exatamente o que quer. A tela traz perguntas para guiar o texto, e o rascunho fica só na aba aberta.
3. Ao enviar, o navegador manda ao meu servidor apenas as **escolhas**. O servidor confere cada escolha com o catálogo e calcula o preço de tabela, que aparece só no meu painel, para eu montar o orçamento. O e-mail de confirmação do cliente leva os itens e o prazo, sem preço.
4. O cliente recebe um protocolo (`PED2611...`) para citar na conversa. O pedido aparece no meu painel de cobranças com os itens e o texto exatamente como foram enviados.

<img src="img/pedido-texto-celular.webp" alt="Etapa de descrição do pedido no celular" width="300">

### Adicionais, e-mail e arquivos

Todos os prazos do site são em **dias úteis** (segunda a sexta). Cada adicional mostra o prazo que ele soma, e o botão "i" explica em uma frase o que ele faz. Quem prefere mandar o pedido por e-mail escolhe onde abrir: Gmail, Outlook, Yahoo, o aplicativo do aparelho ou só copiar o texto.

<img src="img/orcamento-adicionais-celular.webp" alt="Adicionais com prazo e botão de explicação, no celular" width="260"> <img src="img/pedido-email-celular.webp" alt="Menu para escolher onde abrir o e-mail, no celular" width="260"> <img src="img/pedido-anexos-celular.webp" alt="Área para anexar logotipos e arquivos, no celular" width="260">

O cliente pode anexar de 1 a 20 arquivos (logotipos, fotos, documentos), com até 25 MB cada e 50 MB no total, arrastando ou escolhendo no aparelho. Os arquivos sobem depois que o pedido é enviado e ficam em armazenamento privado, ligados ao protocolo. Se o envio falhar, o site orienta mandar por e-mail citando o protocolo.

A verificação contra robôs (Turnstile) só é carregada na tela de finalização.

## Vistoria de segurança

Cada alteração passa por conferência de segredos no código, política de segurança de conteúdo (CSP), tratamento de texto digitado e dependências externas. O GitHub Pages não permite definir cabeçalhos HTTP, então a CSP fica em uma etiqueta meta. As demonstrações rodam só no navegador e não enviam dados.

Na página de pagamento, a chave Pix, o nome e a cidade ficam fixos no código. O link leva só um código aleatório de 128 bits; o valor vem do servidor de cobranças, então mexer no link não muda o valor nem o recebedor. A página só conversa com esse servidor (CSP `connect-src`), sem cookies.

No pedido, nome, e-mail, WhatsApp e texto do cliente vão por HTTPS direto ao meu servidor, que os cifra (AES-256-GCM) antes de gravar. A CSP agora permite só o script do Turnstile (`challenges.cloudflare.com`) além do próprio site.

Vistoria de 17/11/2026: depois de ligar o Google Analytics ao Google Ads, o Analytics passou a enviar os dados por `analytics.google.com`, `www.google.com`, `stats.g.doubleclick.net` e `www.google.com.br`, que a CSP da página inicial bloqueava, e nenhuma visita era contada. Liberei só esses quatro endereços (`connect-src` e `img-src`), mantive o resto fechado e testei em 1366 px, iPhone 13 e 320 px: os endereços novos passam e os não listados continuam bloqueados. A medição segue ligando só depois do Aceitar, e a Política de Privacidade passou a dizer que o Google também recebe o aviso de visita e de pedido para os anúncios.

Vistoria de 17/11/2026, componentes premium da Marca: three.js e Paper Shaders são servidos do próprio site, sem CDN. A CSP ganhou só `blob:` em `img-src`, usado pela máscara do anel de metal do botão, que é desenhada no próprio navegador. Nenhum dado sai da página por causa deles. Testado em 1366 px, iPhone 13 e 320 px, com menos movimento e trocando de aparência: sem bloqueio da CSP e sem erro de página. A chave `m1l-marca-modo` do `localStorage` guarda por 7 dias só a palavra "leve" ou "cheio" e a data.

Os arquivos anexados vão em um envio por arquivo, com um token de envio que vale 24 horas e só serve para aquele pedido. O servidor recusa executáveis e scripts, confere tamanho e quantidade, e guarda tudo em um bucket privado (Cloudflare R2), sem endereço público. Só eu, logado no painel, consigo baixar.

## Projetos com imagens

Fiz estas demonstrações para mostrar o que entrego. As empresas e os dados são fictícios. A lista completa, com os links, está na [aba Projetos](https://mileumalinhas.com.br/#projetos).

| | | |
|---|---|---|
| <img src="img/projetos/pinhosos.webp" alt="Pinhoso's Kicks" width="260"><br>Pinhoso's Kicks | <img src="img/projetos/friagem.webp" alt="Friagem" width="260"><br>Friagem | <img src="img/projetos/atacado.webp" alt="Atacado Digital" width="260"><br>Atacado Digital |
| <img src="img/projetos/cinelumen.webp" alt="CineLumen" width="260"><br>CineLumen | <img src="img/projetos/clinica.webp" alt="Clínica Ipê de Agosto" width="260"><br>Clínica Ipê de Agosto | <img src="img/projetos/pacu.webp" alt="Pacu Gordo" width="260"><br>Pacu Gordo |
| <img src="img/projetos/solapino.webp" alt="Sol a Pino" width="260"><br>Sol a Pino | <img src="img/projetos/moveis.webp" alt="Móveis Cerrado Alto" width="260"><br>Móveis Cerrado Alto | <img src="img/projetos/relogios.webp" alt="Ponteiro Alto" width="260"><br>Ponteiro Alto |
| <img src="img/projetos/redes.webp" alt="Ateliê Seriema" width="260"><br>Ateliê Seriema | <img src="img/projetos/anuncios.webp" alt="Prancheta de Tráfego" width="260"><br>Prancheta de Tráfego | <img src="img/projetos/cofre.webp" alt="Cofre de Dados" width="260"><br>Cofre de Dados |
| <img src="img/projetos/vendas.webp" alt="Empório Chapada" width="260"><br>Empório Chapada (painel de vendas) | | |
