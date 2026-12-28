import {
  ArrowUp,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  Newspaper,
  Youtube,
} from 'lucide-react';
import { SOCIAL_LINKS, YOUTUBE_CHANNELS } from '../data/channels';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-16 overflow-hidden bg-[#060606]">
      {/* Subtle red top glow line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#cc0000] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="rounded-3xl bg-gradient-to-br from-[#140505] via-[#0d0d0d] to-[#080808] border border-red-900/40 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            {/* Brand + Motto */}
            <div className="space-y-3 max-w-md">
              <div className="flex items-center gap-3">
                <img
                  src="/images/logo-flanacao-vvp.png"
                  alt="Fla Nação VVP"
                  className="w-12 h-12 rounded-full object-cover object-center border-2 border-red-500 shadow-lg shadow-red-900/50"
                />
                <div>
                  <div className="font-display text-2xl font-bold uppercase tracking-wide text-white leading-none">
                    Fla Nação <span className="text-[#ff2a2a]">VVP</span>
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-neutral-400 mt-1">
                    Verdade em Vermelho e Preto
                  </div>
                </div>
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Apuração com responsabilidade. A verdade doa a quem doer... Nossa
                história continua!
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/70 border border-neutral-800 hover:border-red-500 text-xs font-semibold text-neutral-200 hover:text-white transition"
                >
                  <Mail className="w-3.5 h-3.5 text-red-500" />
                  {SOCIAL_LINKS.email}
                </a>
              </div>
            </div>

            {/* Interactive Channels & Social pills */}
            <div className="flex-1 flex flex-col gap-5 lg:items-end">
              {/* YouTube & O Dia */}
              <div className="flex flex-wrap gap-2 lg:justify-end">
                {YOUTUBE_CHANNELS.map((ch) => (
                  <a
                    key={ch.id}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black/60 border border-neutral-800 hover:border-red-600 hover:bg-red-950/30 transition text-xs font-semibold text-neutral-200 hover:text-white"
                  >
                    <Youtube className="w-4 h-4 text-red-500 group-hover:scale-110 transition" />
                    <span>{ch.name}</span>
                    <ExternalLink className="w-3 h-3 text-neutral-500 group-hover:text-red-400" />
                  </a>
                ))}
                <a
                  href={SOCIAL_LINKS.odia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black/60 border border-neutral-800 hover:border-white/50 hover:bg-white/5 transition text-xs font-semibold text-neutral-200 hover:text-white"
                >
                  <Newspaper className="w-4 h-4 text-red-500 group-hover:scale-110 transition" />
                  <span>Jornal O Dia</span>
                  <ExternalLink className="w-3 h-3 text-neutral-500 group-hover:text-white" />
                </a>
              </div>

              {/* Social Icons + Back to Top */}
              <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram @resenha.rubro.negra"
                  className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 hover:border-red-500 hover:bg-[#cc0000] text-neutral-300 hover:text-white flex items-center justify-center transition hover:-translate-y-0.5"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Facebook Resenha Rubro-Negra VVP"
                  className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 hover:border-red-500 hover:bg-[#cc0000] text-neutral-300 hover:text-white flex items-center justify-center transition hover:-translate-y-0.5"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="TikTok @resenharubronegra_"
                  className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 hover:border-red-500 hover:bg-[#cc0000] text-neutral-300 hover:text-white flex items-center justify-center font-black text-xs transition hover:-translate-y-0.5"
                >
                  TT
                </a>
                <button
                  onClick={scrollToTop}
                  title="Voltar ao topo"
                  className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-full bg-[#cc0000] hover:bg-[#a30000] text-white text-xs font-bold uppercase tracking-wider transition hover:-translate-y-0.5 cursor-pointer shadow-lg shadow-red-900/30"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>Topo</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-neutral-500">
            <span>
              © {new Date().getFullYear()} Fla Nação VVP — Todos os direitos
              reservados.
            </span>
            <span>Portal independente de notícias do Flamengo</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
