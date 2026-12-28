import {
  Plus,
  RefreshCw,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Article } from '../types';

interface AdminDashboardProps {
  articles: Article[];
  onClose: () => void;
  onAddArticle: (data: {
    title: string;
    subtitle: string;
    category: string;
    content: string;
    image_url: string;
    author: string;
    video_url: string;
    featured: boolean;
    breaking: boolean;
  }) => Promise<void>;
  onDeleteArticle: (id: string) => Promise<void>;
  onToggleFeatured: (article: Article) => Promise<void>;
  onRefresh: () => Promise<void>;
}

const ADMIN_PASSCODE = 'vvp2026';

export function AdminDashboard({
  articles,
  onClose,
  onAddArticle,
  onDeleteArticle,
  onToggleFeatured,
  onRefresh,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(
    sessionStorage.getItem('vvp_admin_auth') === 'true'
  );
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState('Notícias');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [author, setAuthor] = useState('Redação Fla Nação VVP');
  const [videoUrl, setVideoUrl] = useState('');
  const [featured, setFeatured] = useState(false);
  const [breaking, setBreaking] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (pin.trim() === ADMIN_PASSCODE) {
      sessionStorage.setItem('vvp_admin_auth', 'true');
      setAuthenticated(true);
      setPinError('');
    } else {
      setPinError('Senha incorreta. Dica: vvp2026');
    }
  };

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSaving(true);
    setStatusMsg('');
    try {
      await onAddArticle({
        title: title.trim(),
        subtitle: subtitle.trim(),
        category,
        content: content.trim(),
        image_url:
          imageUrl.trim() ||
          'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1200&q=80',
        author: author.trim() || 'Redação Fla Nação VVP',
        video_url: videoUrl.trim(),
        featured,
        breaking,
      });
      setTitle('');
      setSubtitle('');
      setContent('');
      setImageUrl('');
      setVideoUrl('');
      setFeatured(false);
      setBreaking(false);
      setStatusMsg('Matéria publicada com sucesso no banco de dados!');
      setTimeout(() => setStatusMsg(''), 4000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#111] border border-red-900/60 rounded-2xl shadow-2xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="px-6 py-4 bg-[#180505] border-b border-red-900/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#cc0000] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                Dashboard — Fla Nação VVP
              </h2>
              <p className="text-xs text-neutral-400">
                Adicione ou exclua matérias com sincronização imediata no Supabase
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {!authenticated ? (
            <form
              onSubmit={handleLogin}
              className="max-w-sm mx-auto py-12 space-y-4 text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-red-600/20 border border-red-600/40 flex items-center justify-center">
                <ShieldCheck className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase">
                Acesso do Editor
              </h3>
              <p className="text-xs text-neutral-400">
                Digite a senha do painel administrativo (padrão:{' '}
                <code className="text-red-400 font-bold">vvp2026</code>)
              </p>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Senha do admin"
                className="w-full bg-black border border-neutral-700 focus:border-red-500 rounded-lg px-4 py-2.5 text-center text-white outline-none"
                autoFocus
              />
              {pinError && (
                <p className="text-xs text-red-400 font-semibold">{pinError}</p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#cc0000] hover:bg-[#a30000] text-white font-bold uppercase tracking-wider text-sm cursor-pointer transition"
              >
                Entrar no Painel
              </button>
            </form>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* New Article Form */}
              <form
                onSubmit={handleCreate}
                className="lg:col-span-2 space-y-4 p-5 rounded-xl bg-[#0b0b0b] border border-neutral-800 h-fit"
              >
                <h3 className="font-display text-lg font-bold uppercase flex items-center gap-2 text-red-500">
                  <Plus className="w-5 h-5" />
                  Nova Matéria
                </h3>

                {statusMsg && (
                  <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-600/50 text-emerald-300 text-xs font-semibold">
                    {statusMsg}
                  </div>
                )}

                <div>
                  <label className="text-xs font-semibold text-neutral-400 block mb-1">
                    Título *
                  </label>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: Flamengo fecha contratação..."
                    className="w-full bg-[#141414] border border-neutral-700 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-400 block mb-1">
                    Subtítulo / Resumo
                  </label>
                  <input
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="Breve resumo da notícia"
                    className="w-full bg-[#141414] border border-neutral-700 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-neutral-400 block mb-1">
                      Categoria
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-[#141414] border border-neutral-700 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white outline-none"
                    >
                      <option>Notícias</option>
                      <option>Mercado da Bola</option>
                      <option>Bastidores</option>
                      <option>Análises</option>
                      <option>Opinião</option>
                      <option>Jogos</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-neutral-400 block mb-1">
                      Autor
                    </label>
                    <input
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full bg-[#141414] border border-neutral-700 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-400 block mb-1">
                    URL da Imagem de Capa
                  </label>
                  <input
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-[#141414] border border-neutral-700 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-400 block mb-1">
                    URL do Vídeo no YouTube (opcional)
                  </label>
                  <input
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full bg-[#141414] border border-neutral-700 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-400 block mb-1">
                    Conteúdo da Matéria *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Escreva o texto completo da matéria..."
                    className="w-full bg-[#141414] border border-neutral-700 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white outline-none resize-y"
                  />
                </div>

                <div className="flex items-center gap-4 text-xs text-neutral-300">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="accent-red-600"
                    />
                    Destaque principal
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={breaking}
                      onChange={(e) => setBreaking(e.target.checked)}
                      className="accent-red-600"
                    />
                    Plantão (Ticker)
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-2.5 rounded-lg bg-[#cc0000] hover:bg-[#a30000] text-white font-bold uppercase tracking-wider text-sm cursor-pointer transition disabled:opacity-50"
                >
                  {saving ? 'Publicando...' : 'Publicar Matéria'}
                </button>
              </form>

              {/* Articles List */}
              <div className="lg:col-span-3 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold uppercase">
                    Matérias Publicadas ({articles.length})
                  </h3>
                  <button
                    onClick={onRefresh}
                    className="flex items-center gap-1.5 text-xs font-semibold text-neutral-300 hover:text-white bg-neutral-800 px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Atualizar
                  </button>
                </div>

                <div className="space-y-3">
                  {articles.map((art) => (
                    <div
                      key={art.id}
                      className="p-4 rounded-xl bg-[#0b0b0b] border border-neutral-800 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={
                            art.image_url ||
                            'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=300&q=60'
                          }
                          alt={art.title}
                          className="w-16 h-12 rounded-lg object-cover shrink-0 bg-neutral-900"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                            <span className="text-red-500">{art.category}</span>
                            {art.featured && (
                              <span className="text-amber-400">★ Destaque</span>
                            )}
                          </div>
                          <h4 className="text-sm font-bold text-white truncate">
                            {art.title}
                          </h4>
                          <div className="text-[11px] text-neutral-500">
                            {new Date(art.created_at).toLocaleDateString('pt-BR')} •{' '}
                            {art.views} leituras
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => onToggleFeatured(art)}
                          className={`p-2 rounded-lg border transition cursor-pointer ${
                            art.featured
                              ? 'border-amber-500/60 text-amber-400 bg-amber-950/30'
                              : 'border-neutral-700 text-neutral-400 hover:text-white'
                          }`}
                          title="Alternar destaque"
                        >
                          <Star className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (
                              confirm(`Excluir a matéria "${art.title}"?`)
                            ) {
                              onDeleteArticle(art.id);
                            }
                          }}
                          className="p-2 rounded-lg border border-red-900/60 text-red-400 hover:bg-[#cc0000] hover:text-white transition cursor-pointer"
                          title="Excluir matéria"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {articles.length === 0 && (
                    <div className="text-center py-10 text-neutral-500 text-sm">
                      Nenhuma matéria cadastrada ainda.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
