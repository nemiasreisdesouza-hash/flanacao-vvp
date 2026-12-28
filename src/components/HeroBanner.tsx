import { Clock, Eye, Heart, Play } from 'lucide-react';
import { Article } from '../types';

interface HeroBannerProps {
  featuredArticle?: Article;
  sideArticles: Article[];
  onOpenArticle: (article: Article) => void;
}

export function HeroBanner({
  featuredArticle,
  sideArticles,
  onOpenArticle,
}: HeroBannerProps) {
  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 pt-3 sm:pt-5 pb-6 sm:pb-8 space-y-4 sm:space-y-6">
      {/* Official Fla Nação VVP Banner */}
      <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-red-900/60 shadow-2xl shadow-red-950/30 bg-black">
        <img
          src="/images/banner-flanacao-vvp.jpg"
          alt="Fla Nação VVP — Apuração com Responsabilidade"
          className="w-full h-24 sm:h-48 lg:h-[240px] object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Featured news grid */}
      {featuredArticle && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* Main Lead Story */}
          <article
            onClick={() => onOpenArticle(featuredArticle)}
            className="lg:col-span-2 group relative rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-red-600/70 transition cursor-pointer min-h-[270px] sm:min-h-[400px] flex flex-col justify-end"
          >
            <img
              src={
                featuredArticle.image_url ||
                'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1200&q=80'
              }
              alt={featuredArticle.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-transparent" />
            <div className="relative z-10 p-4 sm:p-8 space-y-2 sm:space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-[#cc0000] text-white text-[11px] font-bold uppercase tracking-wider">
                  {featuredArticle.category}
                </span>
                {featuredArticle.breaking && (
                  <span className="px-2.5 py-1 rounded bg-white text-black text-[11px] font-black uppercase tracking-wider">
                    Destaque
                  </span>
                )}
              </div>
              <h1 className="font-display text-xl sm:text-4xl font-bold leading-tight text-white group-hover:text-red-400 transition">
                {featuredArticle.title}
              </h1>
              {featuredArticle.subtitle && (
                <p className="text-neutral-300 text-sm sm:text-base line-clamp-2 max-w-2xl">
                  {featuredArticle.subtitle}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 pt-1">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {new Date(featuredArticle.created_at).toLocaleDateString('pt-BR')}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  {featuredArticle.views.toLocaleString('pt-BR')}
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-red-500" />
                  {featuredArticle.likes.toLocaleString('pt-BR')}
                </span>
                {featuredArticle.video_url && (
                  <span className="flex items-center gap-1 text-red-400 font-semibold">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Com vídeo
                  </span>
                )}
              </div>
            </div>
          </article>

          {/* Side Stories */}
          <div className="flex flex-col gap-4">
            {sideArticles.slice(0, 3).map((article) => (
              <article
                key={article.id}
                onClick={() => onOpenArticle(article)}
                className="flex gap-3 p-3 rounded-xl bg-[#141414] border border-neutral-800 hover:border-red-600/60 transition cursor-pointer group flex-1"
              >
                <div className="w-28 h-24 sm:h-auto shrink-0 rounded-lg overflow-hidden bg-neutral-900">
                  <img
                    src={
                      article.image_url ||
                      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80'
                    }
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="flex flex-col justify-between min-w-0">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-red-500">
                      {article.category}
                    </span>
                    <h3 className="font-display font-bold text-sm sm:text-base leading-snug text-white group-hover:text-red-400 transition line-clamp-3 mt-0.5">
                      {article.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-neutral-500 mt-2">
                    <span>
                      {new Date(article.created_at).toLocaleDateString('pt-BR')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {article.views}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
