/* Mil e Uma Linhas!: Kit Branding 3.0 na aparência Marca.
   A página já nasce com data-kit="3". Este arquivo cuida de duas coisas:
   1. a volta para o visual anterior, com ?kit=2 no endereço (vale até fechar a aba; ?kit=3 religa);
   2. a troca do exemplo na seção "Site na tela".
   Guarda só a palavra "2" na sessão do navegador. Nenhum dado pessoal. */
(function () {
  var raiz = document.documentElement, antigo = false, busca = location.search;
  try {
    if (/[?&]kit=2\b/.test(busca)) sessionStorage.setItem('m1l-kit', '2');
    if (/[?&]kit=3\b/.test(busca)) sessionStorage.removeItem('m1l-kit');
    antigo = sessionStorage.getItem('m1l-kit') === '2';
  } catch (e) { antigo = /[?&]kit=2\b/.test(busca); }
  if (antigo) { raiz.removeAttribute('data-kit'); return; }

  var NICHOS = {
    dentista: { rotulo: 'dentista', frase: 'O paciente vê o horário antes de ligar.', link: 'https://toshiro01001.github.io/dentista/', nome: 'Nascente Odontologia' },
    advogada: { rotulo: 'advogada', frase: 'Quem chega entende o que você faz.', link: 'https://toshiro01001.github.io/advogado/', nome: 'Clara Montenegro, Advogada' },
    contador: { rotulo: 'contador', frase: 'Abre bem no celular e no computador.', link: 'https://toshiro01001.github.io/contabilidade/', nome: 'Lastro Contabilidade' },
    personal: { rotulo: 'personal', frase: 'O aluno reserva o treino pelo site.', link: 'https://toshiro01001.github.io/personal/', nome: 'Metalheart Performance' }
  };
  function arq(n, t) { return 'img/kit3/tela-' + n + '-' + t + '.webp'; }
  function conj(n, t) { var b = 'img/kit3/tela-' + n + '-' + t; return t === 'd' ? b + '-720.webp 720w, ' + b + '.webp 1440w' : b + '-270.webp 270w, ' + b + '.webp 540w'; }
  var leve = window.matchMedia && matchMedia('(max-width: 760px)').matches && (window.devicePixelRatio || 1) < 2.5;
  function melhor(n, t) { return leve ? 'img/kit3/tela-' + n + '-' + t + (t === 'd' ? '-720' : '-270') + '.webp' : arq(n, t); }
  function carregar(src) { return new Promise(function (ok) { var i = new Image(); i.onload = i.onerror = function () { ok(); }; i.src = src; }); }

  document.addEventListener('DOMContentLoaded', function () {
    /* o metal desta versão é imagem pronta: os efeitos em WebGL da abertura antiga não entram */
    Array.prototype.forEach.call(document.querySelectorAll('.hero .mc-cromo, .hero .mc-3d, .hero .mc-anel'), function (el) { el.remove(); });
    var prova = new Image();
    prova.onload = function () { raiz.classList.add('k3-img'); };
    prova.src = (window.matchMedia && matchMedia('(max-width: 760px)').matches) ? 'img/kit3/seu-site-600.webp' : 'img/kit3/seu-site.webp';

    var palco = document.getElementById('k3-palco'), botoes = document.querySelectorAll('.k3-nichos button');
    if (!palco || !botoes.length) return;
    var d = document.getElementById('k3-d'), m = document.getElementById('k3-m'), rot = document.getElementById('k3-nicho'), fr = document.getElementById('k3-frase'), vez = 0;
    function trocar(n) {
      var x = NICHOS[n]; if (!x) return;
      var minha = ++vez;
      Array.prototype.forEach.call(botoes, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-n') === n ? 'true' : 'false'); });
      palco.classList.add('k3-troca');
      Promise.all([carregar(melhor(n, 'd')), carregar(melhor(n, 'm')), new Promise(function (r) { setTimeout(r, 160); })]).then(function () {
        if (minha !== vez) return;
        d.srcset = conj(n, 'd'); m.srcset = conj(n, 'm'); d.src = arq(n, 'd'); m.src = arq(n, 'm');
        d.alt = 'Site de exemplo ' + x.nome + ' aberto no computador'; m.alt = 'O mesmo site aberto no celular';
        rot.textContent = x.rotulo; fr.textContent = x.frase; palco.href = x.link;
        palco.classList.remove('k3-troca');
      });
    }
    Array.prototype.forEach.call(botoes, function (b) {
      b.addEventListener('click', function () { trocar(b.getAttribute('data-n')); });
      b.addEventListener('pointerenter', function () { var n = b.getAttribute('data-n'); carregar(melhor(n, 'd')); carregar(melhor(n, 'm')); }, { once: true });
    });
  });
})();
