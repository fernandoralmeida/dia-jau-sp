(() => {
  'use strict';

  /* ---------- campos ---------- */
  const L = {
    nome: 'NOME:', ec: 'ESTADO CIVIL:', cnpj: 'CNPJ:', im: 'INSC. MUNICIPAL:', rg: 'RG:', cpf: 'CPF:',
    nac: 'NACIONALIDADE:', nat: 'NATURALIDADE:', end: 'ENDEREÇO:', num: 'Nº:', mun: 'MUNICIPIO:', uf: 'UF:',
    bairro: 'BAIRRO:', compl: 'COMPLEMENTO:', email: 'E-MAIL:', tel: 'TELEFONE FIXO:', ramo: 'RAMO DE ATIVIDADE:', cel: 'CELULAR:'
  };
  const TITULAR = [['nome', 'ec'], ['cnpj', 'im'], ['rg', 'cpf'], ['nac', 'nat'], ['end', 'num'], ['mun', 'uf'], ['bairro', 'compl'], ['email', 'tel'], ['ramo', 'cel']];
  const AUX = [['nome', 'ec'], ['rg', 'cpf'], ['nac', 'nat'], ['end', 'num'], ['mun', 'uf'], ['bairro', 'compl'], ['email', 'tel'], ['ramo', 'cel']];

  const HEAD = `    
    <div class="head hflex">
      <img src="brasao.png" alt="Prefeitura do Município de Jahu">
      <div>
        <p class="title">Prefeitura da Estância Turística de Jahu</p>
        <p class="subtitle">Secretaria de Desenvolvimento Econômico, Empreendedorismo e Inovação</p>
        <p><i>“Fundada em 15 de agosto de 1853”</i><br>Telefones:(14) 3626-8430/3626-8429<br>
        Rua 13 de Maio nº 347 – Centro – Jahu – SP 17201-420<br><a href="http://www.jau.sp.gov.br" target="_blank" rel="noopener">www.jau.sp.gov.br</a></p>
      </div>
    </div>`;

  /* ---------- montagem ---------- */
  // const cell = (kind, k) => {
  //   if (kind === 'titular') {
  //     const extra = k === 'cnpj' ? '<button type="button" class="find" id="buscar" title="Preencher com dados da Receita (ReceitaWS)">Buscar</button>' : '';
  //     return `<td><div class="${extra ? 'cnpjcell' : ''}"><input name="t_${k}" data-k="${k}" ${k === 'uf' ? 'maxlength="2"' : ''}>${extra}</div></td>`;
  //   }
  //   if (kind === 'aux') return `<td><input name="a_${k}" data-a="${k}" ${k === 'uf' ? 'maxlength="2"' : ''}></td>`;
  //   return `<td><input data-m="${k}" readonly tabindex="-1"></td>`;
  // };
  const cell = (kind, k) => {
    if (kind === 'titular') {
      return `<td><input name="t_${k}" data-k="${k}" ${k === 'uf' ? 'maxlength="2"' : ''}></td>`;
    }
    if (kind === 'aux') return `<td><input name="a_${k}" data-a="${k}" ${k === 'uf' ? 'maxlength="2"' : ''}></td>`;
    return `<td><input data-m="${k}" readonly tabindex="-1"></td>`;
  };
  const grid = (rows, kind) => rows.map(([a, b]) =>
    `<tr><th>${L[a]}</th>${cell(kind, a)}<th>${L[b]}</th>${cell(kind, b)}</tr>`).join('');

  document.querySelectorAll('[data-head]').forEach(el => el.innerHTML = HEAD);
  document.querySelector('[data-grid=titular]').innerHTML = grid(TITULAR, 'titular');
  document.querySelector('[data-grid=aux]').innerHTML = grid(AUX, 'aux');
  document.querySelector('[data-grid=req]').innerHTML = grid(TITULAR, 'req');

  /* ---------- máscaras ---------- */
  const digits = v => v.replace(/\D/g, '');
  const mask = {
    cpf: v => digits(v).slice(0, 11).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'),
    cnpj: v => digits(v).slice(0, 14).replace(/(\d{2})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1/$2').replace(/(\d{4})(\d{1,2})$/, '$1-$2'),
    fone: v => {
      const d = digits(v).slice(0, 11);
      if (d.length <= 2) return d ? `(${d}` : '';
      return d.length > 10 ? d.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3') : d.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    },
    uf: v => v.replace(/[^a-z]/gi, '').toUpperCase().slice(0, 2)
  };
  const maskFor = k => ({ cpf: 'cpf', cnpj: 'cnpj', tel: 'fone', cel: 'fone', uf: 'uf' })[k];

  /* ---------- espelhamento Termo -> Requerimento ---------- */
  const sync = () => {
    document.querySelectorAll('[data-k]').forEach(src =>
      document.querySelectorAll(`[data-m="${src.dataset.k}"]`).forEach(dst => dst.value = src.value));
  };

  document.addEventListener('input', e => {
    const el = e.target, k = el.dataset.k || el.dataset.a;
    if (!k) return;
    const m = maskFor(k);
    if (m) el.value = mask[m](el.value);
    if (el.dataset.k) sync();
  });

  /* ---------- data automática ---------- */
  const setData = () => {
    const d = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    document.getElementById('data').value = `JAHU-SP, ${d}`;
  };

  /* ---------- consulta CNPJ (ReceitaWS via JSONP) ---------- */
  // document.getElementById('buscar').addEventListener('click', () => {
  //   const d = digits(document.querySelector('[data-k=cnpj]').value);
  //   if (d.length !== 14) return alert('Informe o CNPJ completo (14 dígitos).');
  //   const s = document.createElement('script');
  //   const done = () => { s.remove(); delete window.__cnpj; };
  //   window.__cnpj = r => {
  //     done();
  //     if (r.status === 'ERROR') return alert(r.message || 'CNPJ não encontrado.');
  //     const put = (k, v) => { const i = document.querySelector(`[data-k=${k}]`); if (i && v) { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); } };
  //     put('nome', (r.nome || '').replace(/\s*\d+$/, ''));
  //     put('end', r.logradouro); put('num', r.numero); put('compl', r.complemento);
  //     put('bairro', r.bairro); put('mun', r.municipio); put('uf', r.uf);
  //     put('email', (r.email || '').toLowerCase());
  //     put('tel', (r.telefone || '').split('/')[0]);
  //     put('ramo', r.atividade_principal && r.atividade_principal[0] && r.atividade_principal[0].text);
  //   };
  //   s.onerror = () => { done(); alert('Não foi possível consultar o CNPJ agora. Preencha manualmente.'); };
  //   s.src = `https://receitaws.com.br/v1/cnpj/${d}?callback=__cnpj`;
  //   document.body.appendChild(s);
  // });

  /* ---------- imprimir / limpar ---------- */
  document.getElementById('imprimir').addEventListener('click', () => window.print());
  document.getElementById('limpar').addEventListener('click', () => {
    if (!confirm('Limpar todos os campos?')) return;
    document.getElementById('f').reset();
    sync(); setData();
  });

  sync(); setData();
})();
