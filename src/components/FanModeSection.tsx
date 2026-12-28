import { Flame, Heart, MessageSquare, Send, ThumbsUp, Vote } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { FanComment, Poll } from '../types';

interface FanModeSectionProps {
  poll: Poll | null;
  onVote: (pollId: string, option: 'a' | 'b' | 'c') => Promise<void>;
  comments: FanComment[];
  onAddComment: (name: string, city: string, message: string) => Promise<void>;
  onLikeComment: (commentId: string) => Promise<void>;
}

export function FanModeSection({
  poll,
  onVote,
  comments,
  onAddComment,
  onLikeComment,
}: FanModeSectionProps) {
  const [votedOption, setVotedOption] = useState<'a' | 'b' | 'c' | null>(null);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleVote = async (opt: 'a' | 'b' | 'c') => {
    if (!poll || votedOption) return;
    setVotedOption(opt);
    await onVote(poll.id, opt);
  };

  const handleSubmitComment = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitting(true);
    try {
      await onAddComment(name.trim(), city.trim() || 'Brasil', message.trim());
      setMessage('');
    } finally {
      setSubmitting(false);
    }
  };

  const totalVotes = poll
    ? poll.votes_a + poll.votes_b + (poll.option_c ? poll.votes_c : 0)
    : 0;

  const pct = (v: number) =>
    totalVotes > 0 ? Math.round((v / totalVotes) * 100) : 0;

  return (
    <section
      id="modo-torcedor"
      className="max-w-7xl mx-auto px-4 py-10 scroll-mt-24"
    >
      <div className="rounded-3xl bg-gradient-to-br from-[#1a0505] via-[#111111] to-[#0a0a0a] border border-red-900/50 p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cc0000]/20 border border-red-600/40 text-red-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Flame className="w-3.5 h-3.5" />
              Área Interativa
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-wide text-white">
              Modo <span className="text-[#ff2a2a]">Torcedor</span>
            </h2>
            <p className="text-sm text-neutral-400 mt-1">
              Participe das enquetes, deixe seu recado no mural da Nação e interaja em tempo real!
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-300 bg-black/50 border border-neutral-800 px-4 py-2 rounded-xl">
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>Atualizado em tempo real com Supabase</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Enquete da Nação */}
          <div className="rounded-2xl bg-[#121212] border border-neutral-800 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-red-500 font-display font-bold uppercase tracking-wider text-sm mb-3">
                <Vote className="w-4 h-4" />
                <span>Enquete da Nação</span>
              </div>
              {poll ? (
                <>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-5">
                    {poll.question}
                  </h3>
                  <div className="space-y-3">
                    {(
                      [
                        { key: 'a', label: poll.option_a, votes: poll.votes_a },
                        { key: 'b', label: poll.option_b, votes: poll.votes_b },
                        ...(poll.option_c
                          ? [
                              {
                                key: 'c' as const,
                                label: poll.option_c,
                                votes: poll.votes_c,
                              },
                            ]
                          : []),
                      ] as const
                    ).map((opt) => {
                      const percent = pct(opt.votes);
                      const isSelected = votedOption === opt.key;
                      return (
                        <button
                          key={opt.key}
                          onClick={() => handleVote(opt.key)}
                          disabled={!!votedOption}
                          className={`relative w-full text-left rounded-xl p-3.5 border overflow-hidden transition ${
                            isSelected
                              ? 'border-red-500 bg-red-950/30'
                              : 'border-neutral-700 bg-black/60 hover:border-red-600/60'
                          } ${!votedOption ? 'cursor-pointer' : 'cursor-default'}`}
                        >
                          {votedOption && (
                            <div
                              className="absolute inset-y-0 left-0 bg-[#cc0000]/30 transition-all duration-500"
                              style={{ width: `${percent}%` }}
                            />
                          )}
                          <div className="relative z-10 flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-white">
                              {opt.label}
                            </span>
                            {votedOption && (
                              <span className="text-xs font-bold text-red-400">
                                {percent}% ({opt.votes})
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <p className="text-neutral-400 text-sm">
                  Nenhuma enquete ativa no momento.
                </p>
              )}
            </div>
            {poll && (
              <div className="mt-5 pt-4 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
                <span>Total de votos: {totalVotes.toLocaleString('pt-BR')}</span>
                <span>
                  {votedOption
                    ? 'Obrigado pelo seu voto, Nação!'
                    : 'Clique em uma opção para votar'}
                </span>
              </div>
            )}
          </div>

          {/* Mural Voz da Nação */}
          <div className="rounded-2xl bg-[#121212] border border-neutral-800 p-6 flex flex-col">
            <div className="flex items-center gap-2 text-red-500 font-display font-bold uppercase tracking-wider text-sm mb-3">
              <MessageSquare className="w-4 h-4" />
              <span>Voz da Nação — Mural</span>
            </div>

            <form onSubmit={handleSubmitComment} className="space-y-3 mb-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="bg-black border border-neutral-700 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white outline-none"
                />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Cidade / UF (opcional)"
                  className="bg-black border border-neutral-700 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white outline-none"
                />
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Mande seu recado pro Mengão..."
                  className="flex-1 bg-black border border-neutral-700 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-lg bg-[#cc0000] hover:bg-[#a30000] text-white font-bold text-sm flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Enviar</span>
                </button>
              </div>
            </form>

            <div className="space-y-3 max-h-[240px] overflow-y-auto pr-1">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="p-3 rounded-xl bg-black/60 border border-neutral-800"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="text-xs">
                      <span className="font-bold text-white">{c.author_name}</span>
                      <span className="text-neutral-500 ml-2">{c.city}</span>
                    </div>
                    <button
                      onClick={() => onLikeComment(c.id)}
                      className="flex items-center gap-1 text-xs text-neutral-400 hover:text-red-400 transition cursor-pointer"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{c.likes}</span>
                    </button>
                  </div>
                  <p className="text-sm text-neutral-300">{c.message}</p>
                </div>
              ))}
              {comments.length === 0 && (
                <p className="text-sm text-neutral-500 text-center py-4">
                  Seja o primeiro a comentar!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
