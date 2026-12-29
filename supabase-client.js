window.SUPABASE_URL = window.PENIEL_SUPABASE_URL || 'https://fxjdmhrlujiajkouduhg.supabase.co';
window.SUPABASE_ANON_KEY = window.PENIEL_SUPABASE_ANON_KEY || 'sb_publishable_EANH7zIXleZ3G18S6z7KFw_26oySNP9';
window.PENIEL_ALLOW_LOCAL_FALLBACK = true;

window.cpfParaEmailTecnico = window.cpfParaEmailTecnico || function (cpf) {
  const digits = String(cpf || '').replace(/\D/g, '').slice(0, 11);
  return digits ? `${digits}@cpf.peniel.local` : '';
};

async function hashSenhaLocal(texto) {
  if (!texto) return '';
  const data = new TextEncoder().encode(String(texto));
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}
window.hashSenhaLocal = hashSenhaLocal;

window.sbClient = window.sbClient || (
  window.supabase?.createClient && window.SUPABASE_URL && window.SUPABASE_ANON_KEY
    ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
      })
    : null
);

window.getSupabaseClient = async function getSupabaseClient() {
  if (window.sbClient) return window.sbClient;
  if (!window.supabase?.createClient || !window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) return null;
  window.sbClient = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
  });
  return window.sbClient;
};

const TABLE_MAP = {
  escolas: 'escolas',
  turmas: 'turmas',
  alunos: 'alunos',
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
window.TABLE_MAP = TABLE_MAP;

async function uploadFotoAula(fileOrDataUrl, chavePresenca) {
  const client = await window.getSupabaseClient();
  if (!client?.storage) return fileOrDataUrl;
  let file = fileOrDataUrl;
  if (typeof fileOrDataUrl === 'string' && fileOrDataUrl.startsWith('data:')) {
    const res = await fetch(fileOrDataUrl);
    const blob = await res.blob();
    const ext = (blob.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
    file = new File([blob], `aula_${Date.now()}.${ext}`, { type: blob.type || 'image/jpeg' });
  } else if (typeof fileOrDataUrl === 'string') {
    return fileOrDataUrl;
  }
  const ext = (file.name && file.name.includes('.') ? file.name.split('.').pop() : 'jpg') || 'jpg';
  const filePath = `${chavePresenca}/${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${ext}`;
  const { error } = await client.storage.from('aulas-fotos').upload(filePath, file, { upsert: false });
  if (error) throw error;
  return filePath;
}
window.uploadFotoAula = uploadFotoAula;

async function fazerLogin(emailOuCpf, senha) {
  const client = await window.getSupabaseClient();
  if (!client) return { ok: false, error: 'cliente supabase indisponivel' };

  try {
    const raw = String(emailOuCpf || '').trim();
    const email = raw.includes('@') ? raw : window.cpfParaEmailTecnico(raw);
    const { data, error } = await client.auth.signInWithPassword({ email, password: senha });
    if (error) return { ok: false, error: error.message || 'Falha na autenticação' };
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: err?.message || 'Erro inesperado no login' };
  }
}

window.__supabaseReady = window.__supabaseReady || Promise.resolve(window.getSupabaseClient?.());
window.penielCloudReady = window.__supabaseReady;
window.PenielCloud = Object.assign({}, window.PenielCloud || {}, {
  async buscarPerfil(userId) {
    const client = await window.getSupabaseClient();
    if (!client || !userId) return null;
    try {
      const { data, error } = await client
        .from('usuarios_perfil')
        .select('*')
        .eq('auth_user_id', userId)
        .maybeSingle();
      if (error) return null;
      return data;
    } catch (_) {
      return null;
    }
  },
  async loginEmail(email, password) {
    const res = await fazerLogin(email, password);
    return res.ok ? { data: res.data, error: null } : { data: null, error: { message: res.error } };
  },
  async loginCpf(cpf, password) {
    const res = await fazerLogin(window.cpfParaEmailTecnico(cpf), password);
    return res.ok ? { data: res.data, error: null } : { data: null, error: { message: res.error } };
  }
});