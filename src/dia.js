(() => {
  'use strict';
  const f = document.getElementById('f');
  const $ = n => f.elements[n];
  const digits = v => v.replace(/\D/g, '');
  const mask = {
    cpf: v => digits(v).slice(0, 11).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'),
    cnpj: v => digits(v).slice(0, 14).replace(/(\d{2})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1/$2').replace(/(\d{4})(\d{1,2})$/, '$1-$2'),
    date: v => digits(v).slice(0, 8).replace(/(\d{2})(\d)/, '$1/$2').replace(/(\d{2})(\d)/, '$1/$2')
  };
  const FORMA = { itinerante: 'ITINERANTE', movel: 'MÓVEL', fixo: 'FIXO' };

  /* campos do Termo/Requerimento (salvos pelo app.js em localStorage) -> campos do DIA */
  const MAP = { im: 't_im', titular: 't_nome', cpf: 't_cpf', aux: 'a_nome', cpfa: 'a_cpf', ramo: 't_ramo', modelo: 'modelo', placa: 'placa', cor: 'cor', num: 'dia',cnpj: 't_cnpj' };

  const hoje = () => new Date().toLocaleDateString('pt-BR');

  function carregar(sobrescrever) {
    let d = {};
    try { d = JSON.parse(localStorage.getItem('ambulante') || '{}'); } catch (e) { }
    const put = (n, v) => { if (v && (sobrescrever || !$(n).value)) $(n).value = v; };
    Object.entries(MAP).forEach(([n, k]) => put(n, d[k]));
    put('forma', FORMA[d.modo]);
    return Object.keys(d).length > 0;
  }

  document.addEventListener('input', e => {
    const m = e.target.dataset && e.target.dataset.mask;
    if (m) e.target.value = mask[m](e.target.value);
    if (/^v[123]$/.test(e.target.name)) e.target.value = digits(e.target.value);
  });

  // document.getElementById('carregar').addEventListener('click', () => {
  //   if (!carregar(true)) alert('Nenhum dado do Termo encontrado. Preencha o Termo primeiro (na mesma pasta/navegador).');
  // });
  document.getElementById('imprimir').addEventListener('click', () => window.print());
  document.getElementById('limpar').addEventListener('click', () => {
    if (!confirm('Limpar todos os campos do DIA?')) return;
    f.reset(); $('emissao').value = hoje();
  });

  $('emissao').value = hoje();
  carregar(false);
})();
