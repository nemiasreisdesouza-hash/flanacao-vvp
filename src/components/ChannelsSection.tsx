import { ExternalLink, Newspaper, Youtube } from 'lucide-react';
import { SOCIAL_LINKS, YOUTUBE_CHANNELS } from '../data/channels';

export function ChannelsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide flex items-center gap-2">
            <span className="w-1.5 h-7 bg-[#cc0000] rounded-full inline-block" />
            Canais Oficiais & Coluna
          </h2>
          <p className="text-sm text-neutral-400 mt-1">
            Acompanhe nossos 3 canais no YouTube e a coluna do Jornal O Dia
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {YOUTUBE_CHANNELS.map((channel) => (
          <a
            key={channel.id}
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-2xl bg-gradient-to-br from-[#181818] to-[#0f0f0f] border border-neutral-800 hover:border-red-600 transition flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#cc0000] flex items-center justify-center shadow-lg shadow-red-900/40 group-hover:scale-105 transition">
                <Youtube className="w-7 h-7 text-white" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-red-600/20 text-red-400 border border-red-600/30">
                {channel.badge}
              </span>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white group-hover:text-red-400 transition">
                {channel.name}
              </h3>
              <p className="text-xs text-neutral-400 mt-1">{channel.subtitle}</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-500 uppercase tracking-wider">
              <span>Inscrever-se</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>
        ))}

        {/* Jornal O Dia - Fabrício Lopes */}
        <a
          href={SOCIAL_LINKS.odia}
          target="_blank"
          rel="noopener noreferrer"
          className="group p-5 rounded-2xl bg-gradient-to-br from-[#1f0a0a] to-[#0f0f0f] border border-red-900/60 hover:border-red-500 transition flex flex-col justify-between gap-4"
        >
          <div className="flex items-start justify-between">
            <div className="w-12 h-12 rounded-xl bg-white text-black flex items-center justify-center shadow-lg group-hover:scale-105 transition">
              <Newspaper className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-white border border-white/20">
              PARCEIRO
            </span>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-white group-hover:text-red-400 transition">
              Jornal O Dia
            </h3>
            <p className="text-xs text-neutral-400 mt-1">
              Coluna Fabrício Lopes • Esporte & Flamengo
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-white uppercase tracking-wider">
            <span>Acessar coluna</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </div>
        </a>
      </div>
    </section>
  );
}
