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
}

export function Header({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  breakingArticles,
  onOpenAdmin,
  onOpenArticle,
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
      <div className="max-w-7xl mx-auto px-3 sm:px-4 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        <button
          onClick={() => {
            onSelectCategory('Todas');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 sm:gap-3 min-w-0 cursor-pointer group"
        >
          <img
            src="/images/logo-flanacao-vvp.png"
            alt="Fla Nação VVP"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover object-center border-2 border-red-500 shadow-lg shadow-red-900/50 shrink-0 group-hover:scale-105 transition"
          />
          <div className="text-left leading-tight min-w-0">
            <div className="font-display font-bold text-base sm:text-xl tracking-wide uppercase truncate">
              Fla Nação <span className="text-[#ff2a2a]">VVP</span>
            </div>
            <div className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-neutral-400">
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
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={() => setSearchOpen((v) => !v)}
            className="p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-neutral-800 transition cursor-pointer"
            title="Buscar notícias"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#cc0000] hover:bg-[#a30000] text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer shadow-md shadow-red-900/30"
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

      {/* Mobile horizontal category pills */}
      <div className="lg:hidden border-t border-neutral-800/80 bg-[#0d0d0d] px-3 py-2 flex items-center gap-2 overflow-x-auto">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#cc0000] text-white'
                : 'bg-neutral-900 text-neutral-300 border border-neutral-800'
            }`}
          >
            {cat}
          </button>
        ))}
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
        </div>
      )}
    </header>
  );
}
