const SYNC_TABLES = [
  { table: 'escolas', conflict: 'id' },
  { table: 'turmas', conflict: 'id' },
  { table: 'alunos', conflict: 'escola_id,matricula' },
  { table: 'mensalidades_parcelas', conflict: 'aluno_id,ano_letivo,mes_numero' },
  { table: 'notas_disciplinas', conflict: 'aluno_id,disciplina' },
  { table: 'contratos_2027', conflict: 'id' },
  { table: 'aluno_comunicados_pessoais', conflict: 'id' },
  { table: 'aluno_solicitacoes', conflict: 'id' },
  { table: 'diarios_classe', conflict: 'id' },
  { table: 'presencas_registros', conflict: 'diario_id,aluno_id' },
  { table: 'timeline_aulas', conflict: 'id' },
  { table: 'portaria_movimentacoes', conflict: 'id' },
  { table: 'comunicados', conflict: 'id' },
  { table: 'mensagens', conflict: 'id' }
];

const onlyDigits = (v) => String(v || '').replace(/\D/g, '');

function sanitizeRow(table, row) {
  const copy = { ...row };
  if (table === 'alunos') {
    copy.c1_cpf = onlyDigits(copy.c1_cpf);
    copy.c2_cpf = onlyDigits(copy.c2_cpf);
  }
  if (table === 'presencas_registros' && copy.status_presenca) {
    copy.status_presenca = String(copy.status_presenca).trim().slice(0, 1).toUpperCase();
  }
  return copy;
}

function atualizarBadgeNuvem(status, label) {
  const el = document.getElementById('cloud-status-text') || document.getElementById('badge-nuvem') || document.querySelector('[data-badge-nuvem]');
  if (!el) return;
  el.textContent = label || (status === 'online' ? 'Nuvem OK' : 'Offline');
  el.dataset.status = status || 'local';
}

const TMAP = window.TABLE_MAP || {
  escolas: 'escolas',
  aulasTimeline: 'timeline_aulas',
  portariaRegistros: 'portaria_movimentacoes',
  presencas: 'presencas_registros',
  contratosSalvos: 'contratos_2027',
  mensalidades: 'mensalidades_parcelas',
  notas: 'notas_disciplinas',
  comunicados: 'aluno_comunicados_pessoais',
  solicitacoes: 'aluno_solicitacoes',
  mensagens: 'mensagens'
};

function stateToSupabaseRows(state) {
  const escolaId = state.escola?.id || 'default';
  return {
    [TMAP.escolas]: state.escola ? [{ ...state.escola, id: escolaId }] : [],
    [TMAP.aulasTimeline]: Array.isArray(state.aulasTimeline) ? state.aulasTimeline : [],
    [TMAP.portariaRegistros]: Array.isArray(state.portariaRegistros) ? state.portariaRegistros : [],
    [TMAP.contratosSalvos]: Array.isArray(state.contratosSalvos) ? state.contratosSalvos : [],
    [TMAP.presencas]: Object.entries(state.presencas || {}).map(([chave, registro]) => ({
      chave,
      escola_id: escolaId,
      ...registro
    })),
    [TMAP.mensalidades]: (state.alunos || []).flatMap(a =>
      (a.mensalidades || []).map(m => ({ ...m, aluno_id: a.id, escola_id: escolaId }))
    ),
    [TMAP.notas]: (state.alunos || []).flatMap(a =>
      (a.notas || []).map(n => ({ ...n, aluno_id: a.id, escola_id: escolaId }))
    ),
    [TMAP.comunicados]: (state.alunos || []).flatMap(a =>
      (a.comunicadosPessoais || []).map(c => ({ ...c, aluno_id: a.id, escola_id: escolaId }))
    ),
    [TMAP.solicitacoes]: (state.alunos || []).flatMap(a =>
      (a.solicitacoes || []).map(s => ({ ...s, aluno_id: a.id, escola_id: escolaId }))
    ),
    [TMAP.mensagens]: (state.alunos || []).flatMap(a =>
      (a.mensagens || []).map(msg => ({ ...msg, aluno_id: a.id, escola_id: escolaId }))
    )
  };
}

function supabaseRowsToState(data, baseState) {
  const next = { ...baseState };
  if (data[TMAP.escolas]?.length) next.escola = data[TMAP.escolas][0];
  if (data[TMAP.aulasTimeline]) next.aulasTimeline = data[TMAP.aulasTimeline];
  if (data[TMAP.portariaRegistros]) next.portariaRegistros = data[TMAP.portariaRegistros];
  if (data[TMAP.contratosSalvos]) next.contratosSalvos = data[TMAP.contratosSalvos];

  if (data[TMAP.presencas]) {
    next.presencas = {};
    data[TMAP.presencas].forEach(row => {
      const { chave, ...rest } = row;
      if (chave) next.presencas[chave] = rest;
    });
  }

  const agruparPorAluno = (rows = []) =>
    rows.reduce((acc, row) => {
      const aid = row.aluno_id;
      if (!aid) return acc;
      (acc[aid] = acc[aid] || []).push(row);
      return acc;
    }, {});

  const mensalidadesMap = agruparPorAluno(data[TMAP.mensalidades]);
  const notasMap = agruparPorAluno(data[TMAP.notas]);
  const comunicadosMap = agruparPorAluno(data[TMAP.comunicados]);
  const solicitacoesMap = agruparPorAluno(data[TMAP.solicitacoes]);
  const mensagensMap = agruparPorAluno(data[TMAP.mensagens]);

  next.alunos = (next.alunos || []).map(aluno => ({
    ...aluno,
    mensalidades: mensalidadesMap[aluno.id] || aluno.mensalidades || [],
    notas: notasMap[aluno.id] || aluno.notas || [],
    comunicadosPessoais: comunicadosMap[aluno.id] || aluno.comunicadosPessoais || [],
    solicitacoes: solicitacoesMap[aluno.id] || aluno.solicitacoes || [],
    mensagens: mensagensMap[aluno.id] || aluno.mensagens || []
  }));

  return next;
}

window.stateToSupabaseRows = stateToSupabaseRows;
window.supabaseRowsToState = supabaseRowsToState;

async function resolveSupabaseClient() {
  if (window.sbClient) return window.sbClient;
  if (typeof window.getSupabaseClient === 'function') {
    const c = await window.getSupabaseClient().catch(() => null);
    if (c) return c;
  }
  return window.PenielCloud?.client || null;
}

async function sincronizarDadosSupabase(options = {}) {
  const direction = options?.direction || 'push';
  const manual = Boolean(options?.manual || options === true);
  const client = await resolveSupabaseClient();
  const report = { ok: [], errors: [], direction, version: 'v4' };

  if (!client) {
    atualizarBadgeNuvem('local', 'Local');
    if (manual) showToast?.('Cliente Supabase indisponível; dados locais preservados.', 'warning');
    return report;
  }

  const targetState = typeof appState !== 'undefined' && appState ? appState : (window.appState || {});

  try {
    if (direction === 'pull') {
      const fetched = {};
      for (const { table } of SYNC_TABLES) {
        const { data, error } = await client.from(table).select('*');
        if (error) {
          report.errors.push({ table, step: 'pull', message: error.message });
          continue;
        }
        fetched[table] = data ?? [];
        report.ok.push({ table, count: (data ?? []).length });
      }
      const merged = supabaseRowsToState(fetched, targetState);
      Object.assign(targetState, merged);
      if (typeof saveState === 'function') saveState();
      if (typeof renderAll === 'function') renderAll();
    } else {
      const mappedRows = stateToSupabaseRows(targetState);
      for (const { table, conflict } of SYNC_TABLES) {
        const rows = Array.isArray(mappedRows[table])
          ? mappedRows[table]
          : (Array.isArray(targetState[table]) ? targetState[table] : []);
        if (!rows.length) continue;
        const payload = rows.map((r) => sanitizeRow(table, r));
        const { error } = await client
          .from(table)
          .upsert(payload, { onConflict: conflict, ignoreDuplicates: false });
        if (error) {
          report.errors.push({ table, step: 'push', message: error.message });
        } else {
          report.ok.push({ table, count: payload.length });
        }
      }
    }

    if (report.errors.length === 0) {
      atualizarBadgeNuvem('online', 'Nuvem OK');
      if (manual) showToast?.('Sincronização com o Supabase concluída (v4).', 'success');
    } else {
      atualizarBadgeNuvem('local', 'Parcial');
      if (manual) showToast?.('Sincronização parcial; verifique o console.', 'warning');
    }
  } catch (e) {
    report.errors.push({ table: '_global', step: direction, message: e?.message || String(e) });
    atualizarBadgeNuvem('local', 'Local');
    if (manual) showToast?.('Falha temporária na sincronização; dados locais preservados.', 'warning');
  }

  return report;
}

function fecharModalTrocarSenha() {
  document.getElementById('modal-trocar-senha')?.classList.add('hidden');
}

async function salvarNovaSenhaPrimeiroAcesso(event) {
  event?.preventDefault?.();
  const s1 = document.getElementById('nova-senha-input')?.value || '';
  const s2 = document.getElementById('confirmar-senha-input')?.value || '';
  if (s1.length < 6 || s1 !== s2) {
    showToast?.('As senhas devem ser iguais e ter no mínimo 6 caracteres.', 'warning');
    return;
  }
  try {
    const client = await resolveSupabaseClient();
    if (client?.auth?.updateUser) {
      const { error } = await client.auth.updateUser({ password: s1 });
      if (error) {
        showToast?.(error.message || 'Não foi possível atualizar a senha.', 'warning');
        return;
      }
    }
    const targetState = typeof appState !== 'undefined' && appState ? appState : (window.appState || {});
    if (targetState.sessao) targetState.sessao.primeiro_acesso_pendente = false;
    if (typeof saveState === 'function') saveState();
    fecharModalTrocarSenha();
    showToast?.('Senha atualizada com sucesso!', 'success');
  } catch (e) {
    showToast?.('Erro ao atualizar senha.', 'warning');
  }
}

window.atualizarBadgeNuvem = atualizarBadgeNuvem;
window.sincronizarDadosSupabase = sincronizarDadosSupabase;
window.fecharModalTrocarSenha = fecharModalTrocarSenha;
window.salvarNovaSenhaPrimeiroAcesso = salvarNovaSenhaPrimeiroAcesso;

const initPenielCloudV4 = async () => {
  const sb = await resolveSupabaseClient();
  let session = null;
  if (sb?.auth?.getSession) {
    const res = await sb.auth.getSession().catch(() => ({ data: null }));
    session = res?.data?.session || null;
  }

  const current = window.PenielCloud || {};
  window.PenielCloud = {
    ...current,
    version: 'v4',
    client: current.client || sb || null,
    session: session ?? current.session ?? null,
    syncOrder: SYNC_TABLES,
    sincronizar: sincronizarDadosSupabase,
    loginEmail: current.loginEmail || (async (email, password) => {
      const client = await resolveSupabaseClient();
      if (!client?.auth?.signInWithPassword) return { data: null, error: { message: 'Cliente Supabase indisponível.' } };
      return await client.auth.signInWithPassword({ email, password });
    }),
    buscarPerfil: current.buscarPerfil || (async (userId) => {
      const client = await resolveSupabaseClient();
      if (!client || !userId) return null;
      const { data, error } = await client.from('usuarios_perfil').select('*').eq('auth_user_id', userId).maybeSingle();
      return error ? null : data;
    }),
    salvarPresencaCloud: current.salvarPresencaCloud || (async (registro) => {
      const client = await resolveSupabaseClient();
      if (!client || !registro) return { data: null, error: { message: 'Sem cliente ou registro.' } };
      const conflict = registro.chave ? 'chave' : 'diario_id,aluno_id';
      const target = registro.chave ? 'presencas' : 'presencas_registros';
      const { data, error } = await client.from(target).upsert(registro, { onConflict: conflict }).select().maybeSingle();
      return { data, error };
    }),
    logout: current.logout || (async () => {
      const client = await resolveSupabaseClient();
      if (client?.auth?.signOut) await client.auth.signOut().catch(() => {});
      if (window.PenielCloud) window.PenielCloud.session = null;
    })
  };

  if (sb?.auth?.onAuthStateChange) {
    sb.auth.onAuthStateChange(async (event, nextSession) => {
      if (window.PenielCloud) window.PenielCloud.session = nextSession || null;
      if (event === 'SIGNED_OUT') atualizarBadgeNuvem('local', 'Offline');
      else if (nextSession) atualizarBadgeNuvem('online', 'Nuvem OK');
    });
  }
};

initPenielCloudV4();

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    ['modal-usuario', 'modal-aluno', 'modal-prontuario', 'modal-turma', 'modal-skills', 'modal-aula', 'modal-mensalidade', 'modal-trocar-senha'].forEach(id => {
      document.getElementById(id)?.classList.add('hidden');
    });
  }
});