import { Flame, Menu, Search, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES } from '../data/channels';
import { Article, Category } from '../types';

interface HeaderProps {
  selectedCategory: Category;
  onSelectCategory: (cat: Category) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  breakingArticles: Article[];
  onOpenAdmin: () => void;
  onOpenArticle: (article: Article) => void;
  onScrollToFanMode: () => void;
}

export function Header({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  breakingArticles,
  onOpenAdmin,
  onOpenArticle,
  onScrollToFanMode,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const tickerItems =
    breakingArticles.length > 0
      ? breakingArticles
      : [
          {
            id: 'default-1',
            title: 'Bem-vindo ao Fla Nação VVP — Verdade em Vermelho e Preto!',
          } as Article,
          {
            id: 'default-2',
            title: 'Apuração com responsabilidade: a verdade doa a quem doer...',
          } as Article,
        ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0a0a0a]/95 backdrop-blur-md border-b border-neutral-800">
      {/* Breaking news ticker */}
      <div className="bg-[#cc0000] text-white text-xs sm:text-sm font-semibold overflow-hidden border-b border-red-900">
        <div className="max-w-7xl mx-auto flex items-center">
          <div className="bg-black px-3 py-1.5 flex items-center gap-1.5 shrink-0 font-display tracking-wider uppercase text-xs z-10">
            <Flame className="w-3.5 h-3.5 text-red-500 animate-pulse" />
            <span>Plantão</span>
          </div>
          <div className="overflow-hidden whitespace-nowrap flex-1 py-1.5">
            <div className="animate-marquee flex items-center gap-10 pr-10">
              {[...tickerItems, ...tickerItems].map((item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  onClick={() => item.slug && onOpenArticle(item)}
                  className="hover:underline cursor-pointer flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/80 inline-block" />
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <button
          onClick={() => {
            onSelectCategory('Todas');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 shrink-0 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#cc0000] to-black border-2 border-red-500 flex items-center justify-center font-display font-bold text-sm tracking-tighter shadow-lg shadow-red-900/40 group-hover:scale-105 transition">
            VVP
          </div>
          <div className="text-left leading-tight">
            <div className="font-display font-bold text-lg sm:text-xl tracking-wide uppercase">
              Fla Nação <span className="text-[#ff2a2a]">VVP</span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
              Verdade em Vermelho e Preto
            </div>
          </div>
        </button>

        {/* Desktop Categories */}
        <nav className="hidden lg:flex items-center gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#cc0000] text-white'
                  : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchOpen((v) => !v)}
            className="p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-neutral-800 transition cursor-pointer"
            title="Buscar notícias"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={onScrollToFanMode}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-red-600/50 text-red-400 hover:bg-red-600 hover:text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Modo Torcedor</span>
          </button>

          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#cc0000] hover:bg-[#a30000] text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer shadow-md shadow-red-900/30"
          >
            <ShieldCheck className="w-4 h-4" />
            <span className="hidden sm:inline">Admin</span>
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-neutral-800 transition cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Search bar dropdown */}
      {searchOpen && (
        <div className="border-t border-neutral-800 bg-[#111] px-4 py-3">
          <div className="max-w-3xl mx-auto relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar matérias, reforços, bastidores do Mengão..."
              className="w-full bg-black border border-neutral-700 focus:border-red-500 rounded-lg pl-10 pr-10 py-2 text-sm text-white outline-none"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-neutral-800 bg-[#0f0f0f] px-4 py-3 space-y-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                onSelectCategory(cat);
                setMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-bold uppercase tracking-wider cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#cc0000] text-white'
                  : 'text-neutral-300 hover:bg-neutral-800'
              }`}
            >
              {cat}
            </button>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false);
              onScrollToFanMode();
            }}
            className="w-full text-left px-3 py-2 rounded-md text-sm font-bold uppercase tracking-wider text-red-400 hover:bg-neutral-800 cursor-pointer flex items-center gap-2"
          >
            <Flame className="w-4 h-4" />
            Modo Torcedor
          </button>
        </div>
      )}
    </header>
  );
}
