import { Clock, Eye, Heart, Share2, X } from 'lucide-react';
import { useState } from 'react';
import { Article } from '../types';

interface ArticleModalProps {
  article: Article;
  onClose: () => void;
  onLike: (article: Article) => Promise<void>;
}

function getYoutubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
    }
    const v = parsed.searchParams.get('v');
    if (v) return `https://www.youtube.com/embed/${v}`;
  } catch {
    return null;
  }
  return null;
}

export function ArticleModal({ article, onClose, onLike }: ArticleModalProps) {
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  const embedUrl = article.video_url
    ? getYoutubeEmbedUrl(article.video_url)
    : null;

  const handleLike = async () => {
    if (liked) return;
    setLiked(true);
    await onLike(article);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#111] border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/70 hover:bg-[#cc0000] text-white transition cursor-pointer"
          title="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto">
          {article.image_url && (
            <div className="relative h-56 sm:h-80 w-full bg-black">
              <img
                src={article.image_url}
                alt={article.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
            </div>
          )}

          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-[#cc0000] text-white text-xs font-bold uppercase tracking-wider">
                {article.category}
              </span>
              <span className="text-xs text-neutral-400">
                Por <strong className="text-white">{article.author}</strong>
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-white">
              {article.title}
            </h2>

            {article.subtitle && (
              <p className="text-neutral-300 text-base sm:text-lg border-l-4 border-[#cc0000] pl-4">
                {article.subtitle}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-neutral-800 text-xs text-neutral-400">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {new Date(article.created_at).toLocaleDateString('pt-BR')}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {article.views.toLocaleString('pt-BR')} leituras
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                    liked
                      ? 'bg-[#cc0000] border-red-500 text-white'
                      : 'border-neutral-700 hover:border-red-500 text-neutral-200'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-white' : ''}`} />
                  <span>{article.likes + (liked ? 1 : 0)}</span>
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-700 hover:border-white text-neutral-200 text-xs font-bold transition cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{copied ? 'Copiado!' : 'Compartilhar'}</span>
                </button>
              </div>
            </div>

            {embedUrl && (
              <div className="aspect-video w-full rounded-xl overflow-hidden border border-neutral-800 bg-black">
                <iframe
                  src={embedUrl}
                  title={article.title}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            )}

            <div className="space-y-4 text-neutral-200 leading-relaxed whitespace-pre-line text-sm sm:text-base">
              {article.content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
