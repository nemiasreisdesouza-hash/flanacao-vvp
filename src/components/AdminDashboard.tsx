import {
  Pencil,
  Plus,
  RefreshCw,
  ShieldCheck,
  Star,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Article, Editor } from '../types';

export interface ArticleFormData {
  title: string;
  subtitle: string;
  category: string;
  content: string;
  image_url: string;
  author: string;
  video_url: string;
  featured: boolean;
  breaking: boolean;
}

interface AdminDashboardProps {
  articles: Article[];
  editors: Editor[];
  onClose: () => void;
  onAddArticle: (data: ArticleFormData) => Promise<void>;
  onUpdateArticle: (id: string, data: ArticleFormData) => Promise<void>;
  onDeleteArticle: (id: string) => Promise<void>;
  onToggleFeatured: (article: Article) => Promise<void>;
  onAddEditor: (name: string) => Promise<void>;
  onDeleteEditor: (id: string) => Promise<void>;
  onRefresh: () => Promise<void>;
}

const ADMIN_PASSCODE = 'vvp2026';

export function AdminDashboard({
  articles,
  editors,
  onClose,
  onAddArticle,
  onUpdateArticle,
  onDeleteArticle,
  onToggleFeatured,
  onAddEditor,
  onDeleteEditor,
  onRefresh,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(
    sessionStorage.getItem('vvp_admin_auth') === 'true'
  );
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');

  const defaultAuthor = editors[0]?.name || 'Fabricio Lopes';

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState('Notícias');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [author, setAuthor] = useState(defaultAuthor);
  const [videoUrl, setVideoUrl] = useState('');
  const [featured, setFeatured] = useState(false);
  const [breaking, setBreaking] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const [newEditorName, setNewEditorName] = useState('');
  const [addingEditor, setAddingEditor] = useState(false);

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

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setSubtitle('');
    setCategory('Notícias');
    setContent('');
    setImageUrl('');
    setAuthor(defaultAuthor);
    setVideoUrl('');
    setFeatured(false);
    setBreaking(false);
  };

  const handleStartEdit = (art: Article) => {
    setEditingId(art.id);
    setTitle(art.title);
    setSubtitle(art.subtitle || '');
    setCategory(art.category);
    setContent(art.content);
    setImageUrl(art.image_url || '');
    setAuthor(art.author || defaultAuthor);
    setVideoUrl(art.video_url || '');
    setFeatured(art.featured);
    setBreaking(art.breaking);
    setStatusMsg('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSaving(true);
    setStatusMsg('');
    const payload: ArticleFormData = {
      title: title.trim(),
      subtitle: subtitle.trim(),
      category,
      content: content.trim(),
      image_url:
        imageUrl.trim() ||
        'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1200&q=80',
      author: author.trim() || defaultAuthor,
      video_url: videoUrl.trim(),
      featured,
      breaking,
    };

    try {
      if (editingId) {
        await onUpdateArticle(editingId, payload);
        setStatusMsg('Matéria atualizada com sucesso!');
      } else {
        await onAddArticle(payload);
        setStatusMsg('Matéria publicada com sucesso no banco de dados!');
      }
      resetForm();
      setTimeout(() => setStatusMsg(''), 4000);
    } finally {
      setSaving(false);
    }
  };

  const handleCreateEditor = async (e: FormEvent) => {
    e.preventDefault();
    if (!newEditorName.trim()) return;
    setAddingEditor(true);
    try {
      await onAddEditor(newEditorName.trim());
      setNewEditorName('');
    } finally {
      setAddingEditor(false);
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
                Adicione, edite ou exclua matérias • Painel exclusivo do Administrador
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
                Acesso do Administrador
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
              {/* Left Column: Form + Editors */}
              <div className="lg:col-span-2 space-y-5">
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 p-5 rounded-xl bg-[#0b0b0b] border border-neutral-800"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold uppercase flex items-center gap-2 text-red-500">
                      {editingId ? (
                        <>
                          <Pencil className="w-4 h-4" />
                          Editar Matéria
                        </>
                      ) : (
                        <>
                          <Plus className="w-5 h-5" />
                          Nova Matéria
                        </>
                      )}
                    </h3>
                    {editingId && (
                      <button
                        type="button"
                        onClick={resetForm}
                        className="text-xs text-neutral-400 hover:text-white underline cursor-pointer"
                      >
                        Cancelar
                      </button>
                    )}
                  </div>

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
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-neutral-400 block mb-1">
                        Autor (Editor)
                      </label>
                      <select
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        className="w-full bg-[#141414] border border-neutral-700 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white outline-none"
                      >
                        {editors.map((ed) => (
                          <option key={ed.id} value={ed.name}>
                            {ed.name}
                          </option>
                        ))}
                        {!editors.some((ed) => ed.name === author) && author && (
                          <option value={author}>{author}</option>
                        )}
                      </select>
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
                    {saving
                      ? 'Salvando...'
                      : editingId
                      ? 'Salvar Alterações'
                      : 'Publicar Matéria'}
                  </button>
                </form>

                {/* Editors Manager */}
                <div className="p-5 rounded-xl bg-[#0b0b0b] border border-neutral-800 space-y-3">
                  <h3 className="font-display text-sm font-bold uppercase flex items-center gap-2 text-white">
                    <UserPlus className="w-4 h-4 text-red-500" />
                    Cadastrar Editores / Autores
                  </h3>
                  <form onSubmit={handleCreateEditor} className="flex gap-2">
                    <input
                      value={newEditorName}
                      onChange={(e) => setNewEditorName(e.target.value)}
                      placeholder="Nome do editor"
                      className="flex-1 bg-[#141414] border border-neutral-700 focus:border-red-500 rounded-lg px-3 py-1.5 text-xs text-white outline-none"
                    />
                    <button
                      type="submit"
                      disabled={addingEditor}
                      className="px-3 py-1.5 rounded-lg bg-[#cc0000] hover:bg-[#a30000] text-white text-xs font-bold uppercase cursor-pointer"
                    >
                      Adicionar
                    </button>
                  </form>
                  <div className="space-y-1.5">
                    {editors.map((ed) => (
                      <div
                        key={ed.id}
                        className="flex items-center justify-between text-xs bg-[#141414] px-3 py-1.5 rounded-lg border border-neutral-800"
                      >
                        <span className="text-neutral-200 font-medium">{ed.name}</span>
                        {editors.length > 1 && (
                          <button
                            onClick={() => onDeleteEditor(ed.id)}
                            className="text-neutral-500 hover:text-red-400 cursor-pointer"
                            title="Remover editor"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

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
                      className={`p-4 rounded-xl bg-[#0b0b0b] border flex items-center justify-between gap-4 ${
                        editingId === art.id
                          ? 'border-red-500'
                          : 'border-neutral-800'
                      }`}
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
                          <div className="text-[11px] text-neutral-500 truncate">
                            Por <span className="text-neutral-300">{art.author}</span> •{' '}
                            {new Date(art.created_at).toLocaleDateString('pt-BR')} •{' '}
                            {art.views} leituras
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => handleStartEdit(art)}
                          className="p-2 rounded-lg border border-neutral-700 text-neutral-300 hover:border-red-500 hover:text-white transition cursor-pointer"
                          title="Editar matéria"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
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
                            if (confirm(`Excluir a matéria "${art.title}"?`)) {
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
