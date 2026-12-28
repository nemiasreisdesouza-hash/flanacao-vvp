import { Facebook, Instagram, Mail, Newspaper, Youtube } from 'lucide-react';
import { SOCIAL_LINKS, YOUTUBE_CHANNELS } from '../data/channels';

export function Footer() {
  return (
    <footer className="mt-16 bg-[#070707] border-t-2 border-[#cc0000]">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-flanacao-vvp.png"
              alt="Fla Nação VVP"
              className="w-11 h-11 rounded-full object-cover object-center border-2 border-red-500 shadow-lg shadow-red-900/40"
            />
            <div>
              <div className="font-display text-xl font-bold uppercase">
                Fla Nação <span className="text-red-500">VVP</span>
              </div>
              <div className="text-xs text-neutral-400">
                Verdade em Vermelho e Preto
              </div>
            </div>
          </div>
          <p className="text-sm text-neutral-400 max-w-sm">
            Apuração com responsabilidade. A verdade doa a quem doer... Nossa
            história continua!
          </p>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="inline-flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition"
          >
            <Mail className="w-4 h-4" />
            {SOCIAL_LINKS.email}
          </a>
        </div>

        {/* YouTube Channels */}
        <div className="space-y-3">
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-neutral-300">
            Nossos Canais no YouTube
          </h4>
          <ul className="space-y-2">
            {YOUTUBE_CHANNELS.map((ch) => (
              <li key={ch.id}>
                <a
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-neutral-400 hover:text-white flex items-center gap-2 transition"
                >
                  <Youtube className="w-4 h-4 text-red-500" />
                  <span>{ch.name}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={SOCIAL_LINKS.odia}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-400 hover:text-white flex items-center gap-2 transition"
              >
                <Newspaper className="w-4 h-4 text-red-500" />
                <span>Jornal O Dia — Fabrício Lopes</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="space-y-3">
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-neutral-300">
            Redes Sociais
          </h4>
          <div className="flex flex-col gap-2">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-400 hover:text-white flex items-center gap-2 transition"
            >
              <Instagram className="w-4 h-4 text-red-500" />
              @resenha.rubro.negra
            </a>
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-400 hover:text-white flex items-center gap-2 transition"
            >
              <Facebook className="w-4 h-4 text-red-500" />
              Resenha Rubro-Negra VVP
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-400 hover:text-white flex items-center gap-2 transition"
            >
              <span className="w-4 h-4 inline-flex items-center justify-center font-black text-red-500 text-xs">
                TT
              </span>
              @resenharubronegra_
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-900 py-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Fla Nação VVP — Todos os direitos
        reservados. Portal independente de notícias do Flamengo.
      </div>
    </footer>
  );
}
