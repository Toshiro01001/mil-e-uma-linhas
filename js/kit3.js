/* Mil e Uma Linhas!: reforma do Kit Branding 3.0 na aparência Marca, ainda em teste.
   Só liga com ?kit=3 no endereço (fica valendo até fechar a aba; ?kit=2 desliga). Sem isso, este arquivo não faz nada.
   Guarda só a palavra "3" na sessão do navegador. Nenhum dado pessoal. */
(function () {
  var raiz = document.documentElement, liga = false, busca = location.search;
  try {
    if (/[?&]kit=3\b/.test(busca)) sessionStorage.setItem('m1l-kit', '3');
    if (/[?&]kit=2\b/.test(busca)) sessionStorage.removeItem('m1l-kit');
    liga = sessionStorage.getItem('m1l-kit') === '3';
  } catch (e) { liga = /[?&]kit=3\b/.test(busca); }
  if (!liga) return;
  raiz.setAttribute('data-kit', '3');

  var NICHOS = {
    dentista: { rotulo: 'dentista', frase: 'O paciente vê o horário antes de ligar.', link: 'https://toshiro01001.github.io/dentista/', nome: 'Nascente Odontologia' },
    advogada: { rotulo: 'advogada', frase: 'Quem chega entende o que você faz.', link: 'https://toshiro01001.github.io/advogado/', nome: 'Clara Montenegro, Advogada' },
    contador: { rotulo: 'contador', frase: 'Abre bem no celular e no computador.', link: 'https://toshiro01001.github.io/contabilidade/', nome: 'Lastro Contabilidade' },
    personal: { rotulo: 'personal', frase: 'O aluno reserva o treino pelo site.', link: 'https://toshiro01001.github.io/personal/', nome: 'Metalheart Performance' }
  };
  function arq(n, t) { return 'img/kit3/tela-' + n + '-' + t + '.webp'; }
  function carregar(src) { return new Promise(function (ok) { var i = new Image(); i.onload = i.onerror = function () { ok(); }; i.src = src; }); }

  document.addEventListener('DOMContentLoaded', function () {
    /* o metal desta versão é imagem pronta: os efeitos em WebGL da abertura antiga não entram */
    Array.prototype.forEach.call(document.querySelectorAll('.hero .mc-cromo, .hero .mc-3d, .hero .mc-anel'), function (el) { el.remove(); });
    var logo = document.querySelector('.marca-logo');
    if (logo) { logo.src = 'img/marca/cromo-m1l.webp'; logo.width = 74; logo.height = 32; }
    var prova = new Image();
    prova.onload = function () { raiz.classList.add('k3-img'); };
    prova.src = 'img/kit3/seu-site.webp';

    var palco = document.getElementById('k3-palco'), botoes = document.querySelectorAll('.k3-nichos button');
    if (!palco || !botoes.length) return;
    var d = document.getElementById('k3-d'), m = document.getElementById('k3-m'), rot = document.getElementById('k3-nicho'), fr = document.getElementById('k3-frase'), vez = 0;
    function trocar(n) {
      var x = NICHOS[n]; if (!x) return;
      var minha = ++vez;
      Array.prototype.forEach.call(botoes, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-n') === n ? 'true' : 'false'); });
      palco.classList.add('k3-troca');
      Promise.all([carregar(arq(n, 'd')), carregar(arq(n, 'm')), new Promise(function (r) { setTimeout(r, 160); })]).then(function () {
        if (minha !== vez) return;
        d.src = arq(n, 'd'); m.src = arq(n, 'm');
        d.alt = 'Site de exemplo ' + x.nome + ' aberto no computador'; m.alt = 'O mesmo site aberto no celular';
        rot.textContent = x.rotulo; fr.textContent = x.frase; palco.href = x.link;
        palco.classList.remove('k3-troca');
      });
    }
    Array.prototype.forEach.call(botoes, function (b) {
      b.addEventListener('click', function () { trocar(b.getAttribute('data-n')); });
      b.addEventListener('pointerenter', function () { var n = b.getAttribute('data-n'); carregar(arq(n, 'd')); carregar(arq(n, 'm')); }, { once: true });
    });
  });
})();
