import { Clock, Eye, Heart, Play } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { ArticleModal } from './components/ArticleModal';
import { ChannelsSection } from './components/ChannelsSection';
import { FanModeSection } from './components/FanModeSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { TorcedorHub } from './components/TorcedorHub';
import { supabase } from './lib/supabase';
import { Article, Category, FanComment, Poll } from './types';

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') +
    '-' +
    Math.floor(Math.random() * 10000)
  );
}

export function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [poll, setPoll] = useState<Poll | null>(null);
  const [comments, setComments] = useState<FanComment[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState<Category>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const [artRes, pollRes, comRes] = await Promise.all([
      supabase
        .from('articles')
        .select('*')
        .order('created_at', { ascending: false }),
      supabase
        .from('polls')
        .select('*')
        .eq('active', true)
        .order('created_at', { ascending: false })
        .limit(1),
      supabase
        .from('fan_comments')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(30),
    ]);

    if (artRes.data) setArticles(artRes.data as Article[]);
    if (pollRes.data && pollRes.data[0]) setPoll(pollRes.data[0] as Poll);
    if (comRes.data) setComments(comRes.data as FanComment[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filteredArticles = useMemo(() => {
    return articles.filter((a) => {
      const matchCat =
        selectedCategory === 'Todas' || a.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        (a.subtitle || '').toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [articles, selectedCategory, searchQuery]);

  const featuredArticle = useMemo(
    () => articles.find((a) => a.featured) || articles[0],
    [articles]
  );

  const sideArticles = useMemo(
    () => articles.filter((a) => a.id !== featuredArticle?.id),
    [articles, featuredArticle]
  );

  const breakingArticles = useMemo(
    () => articles.filter((a) => a.breaking || a.featured).slice(0, 6),
    [articles]
  );

  const handleOpenArticle = async (article: Article) => {
    setActiveArticle(article);
    const newViews = (article.views || 0) + 1;
    await supabase
      .from('articles')
      .update({ views: newViews })
      .eq('id', article.id);
    setArticles((prev) =>
      prev.map((a) => (a.id === article.id ? { ...a, views: newViews } : a))
    );
  };

  const handleLikeArticle = async (article: Article) => {
    const newLikes = (article.likes || 0) + 1;
    await supabase
      .from('articles')
      .update({ likes: newLikes })
      .eq('id', article.id);
    setArticles((prev) =>
      prev.map((a) => (a.id === article.id ? { ...a, likes: newLikes } : a))
    );
  };

  const handleAddArticle = async (data: {
    title: string;
    subtitle: string;
    category: string;
    content: string;
    image_url: string;
    author: string;
    video_url: string;
    featured: boolean;
    breaking: boolean;
  }) => {
    const { data: inserted, error } = await supabase
      .from('articles')
      .insert([
        {
          ...data,
          slug: slugify(data.title),
          video_url: data.video_url || null,
          subtitle: data.subtitle || null,
        },
      ])
      .select()
      .single();

    if (!error && inserted) {
      setArticles((prev) => [inserted as Article, ...prev]);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    const { error } = await supabase.from('articles').delete().eq('id', id);
    if (!error) {
      setArticles((prev) => prev.filter((a) => a.id !== id));
    }
  };

  const handleToggleFeatured = async (article: Article) => {
    const updated = !article.featured;
    const { error } = await supabase
      .from('articles')
      .update({ featured: updated })
      .eq('id', article.id);
    if (!error) {
      setArticles((prev) =>
        prev.map((a) =>
          a.id === article.id ? { ...a, featured: updated } : a
        )
      );
    }
  };

  const handleVote = async (pollId: string, option: 'a' | 'b' | 'c') => {
    if (!poll) return;
    const field =
      option === 'a' ? 'votes_a' : option === 'b' ? 'votes_b' : 'votes_c';
    const nextValue = poll[field] + 1;
    const { error } = await supabase
      .from('polls')
      .update({ [field]: nextValue })
      .eq('id', pollId);
    if (!error) {
      setPoll({ ...poll, [field]: nextValue });
    }
  };

  const handleAddComment = async (
    author_name: string,
    city: string,
    message: string
  ) => {
    const { data: inserted, error } = await supabase
      .from('fan_comments')
      .insert([{ author_name, city, message }])
      .select()
      .single();
    if (!error && inserted) {
      setComments((prev) => [inserted as FanComment, ...prev]);
    }
  };

  const handleLikeComment = async (commentId: string) => {
    const target = comments.find((c) => c.id === commentId);
    if (!target) return;
    const newLikes = target.likes + 1;
    const { error } = await supabase
      .from('fan_comments')
      .update({ likes: newLikes })
      .eq('id', commentId);
    if (!error) {
      setComments((prev) =>
        prev.map((c) => (c.id === commentId ? { ...c, likes: newLikes } : c))
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
      <Header
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        breakingArticles={breakingArticles}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenArticle={handleOpenArticle}
        onScrollToFanMode={() =>
          document
            .getElementById('modo-torcedor')
            ?.scrollIntoView({ behavior: 'smooth' })
        }
      />

      <main className="flex-1">
        {selectedCategory === 'Todas' && !searchQuery && (
          <HeroBanner
            featuredArticle={featuredArticle}
            sideArticles={sideArticles}
            onOpenArticle={handleOpenArticle}
          />
        )}

        {/* Latest News Grid */}
        <section className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide flex items-center gap-2">
              <span className="w-1.5 h-7 bg-[#cc0000] rounded-full inline-block" />
              {selectedCategory === 'Todas'
                ? 'Últimas Notícias'
                : selectedCategory}
              {searchQuery && (
                <span className="text-base text-neutral-400 font-sans normal-case ml-2">
                  (busca: "{searchQuery}")
                </span>
              )}
            </h2>
            <span className="text-xs text-neutral-500">
              {filteredArticles.length} matéria(s)
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-80 rounded-2xl bg-neutral-900 animate-pulse border border-neutral-800"
                />
              ))}
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="text-center py-16 rounded-2xl bg-[#111] border border-neutral-800">
              <p className="text-neutral-400">
                Nenhuma matéria encontrada para este filtro.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  onClick={() => handleOpenArticle(article)}
                  className="group rounded-2xl overflow-hidden bg-[#141414] border border-neutral-800 hover:border-red-600/70 transition cursor-pointer flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden bg-neutral-900">
                    <img
                      src={
                        article.image_url ||
                        'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80'
                      }
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#cc0000] text-white text-[10px] font-bold uppercase tracking-wider">
                      {article.category}
                    </span>
                    {article.video_url && (
                      <span className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/80 text-white text-[10px] font-bold flex items-center gap-1">
                        <Play className="w-3 h-3 fill-red-500 text-red-500" />
                        Vídeo
                      </span>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold leading-snug text-white group-hover:text-red-400 transition line-clamp-2">
                        {article.title}
                      </h3>
                      {article.subtitle && (
                        <p className="text-xs sm:text-sm text-neutral-400 mt-2 line-clamp-2">
                          {article.subtitle}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-neutral-800/80 text-xs text-neutral-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(article.created_at).toLocaleDateString('pt-BR')}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" />
                          {article.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-3.5 h-3.5 text-red-500" />
                          {article.likes}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <TorcedorHub />

        <FanModeSection
          poll={poll}
          onVote={handleVote}
          comments={comments}
          onAddComment={handleAddComment}
          onLikeComment={handleLikeComment}
        />

        <ChannelsSection />
      </main>

      <Footer />

      {activeArticle && (
        <ArticleModal
          article={activeArticle}
          onClose={() => setActiveArticle(null)}
          onLike={handleLikeArticle}
        />
      )}

      {adminOpen && (
        <AdminDashboard
          articles={articles}
          onClose={() => setAdminOpen(false)}
          onAddArticle={handleAddArticle}
          onDeleteArticle={handleDeleteArticle}
          onToggleFeatured={handleToggleFeatured}
          onRefresh={fetchData}
        />
      )}
    </div>
  );
}
export default App;
