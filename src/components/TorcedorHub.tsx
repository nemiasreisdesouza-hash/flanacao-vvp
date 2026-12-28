import {
  ArrowLeftRight,
  CheckCircle2,
  Gamepad2,
  HelpCircle,
  RefreshCw,
  ShoppingCart,
  Trash2,
  Trophy,
  Users,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';

type HubMode = 'diretor' | 'escala' | 'quiz' | null;

interface Player {
  id: string;
  name: string;
  position: 'GOL' | 'DEF' | 'MEI' | 'ATA';
  rating: number;
  price: number; // milhões de euros
}

const MARKET_PLAYERS: Player[] = [
  { id: 'p1', name: 'Rossi', position: 'GOL', rating: 81, price: 8 },
  { id: 'p2', name: 'Matheus Cunha', position: 'GOL', rating: 76, price: 4 },
  { id: 'p3', name: 'Léo Ortiz', position: 'DEF', rating: 82, price: 11 },
  { id: 'p4', name: 'Léo Pereira', position: 'DEF', rating: 81, price: 9 },
  { id: 'p5', name: 'Wesley', position: 'DEF', rating: 79, price: 12 },
  { id: 'p6', name: 'Alex Sandro', position: 'DEF', rating: 80, price: 6 },
  { id: 'p7', name: 'Ayrton Lucas', position: 'DEF', rating: 78, price: 7 },
  { id: 'p8', name: 'Fabrício Bruno', position: 'DEF', rating: 79, price: 8 },
  { id: 'p9', name: 'Gerson', position: 'MEI', rating: 85, price: 22 },
  { id: 'p10', name: 'De la Cruz', position: 'MEI', rating: 84, price: 20 },
  { id: 'p11', name: 'Arrascaeta', position: 'MEI', rating: 86, price: 18 },
  { id: 'p12', name: 'Pulgar', position: 'MEI', rating: 80, price: 9 },
  { id: 'p13', name: 'Alcaraz', position: 'MEI', rating: 79, price: 14 },
  { id: 'p14', name: 'Pedro', position: 'ATA', rating: 85, price: 24 },
  { id: 'p15', name: 'Bruno Henrique', position: 'ATA', rating: 81, price: 8 },
  { id: 'p16', name: 'Luiz Araújo', position: 'ATA', rating: 80, price: 10 },
  { id: 'p17', name: 'Michael', position: 'ATA', rating: 79, price: 9 },
  { id: 'p18', name: 'Everton Cebolinha', position: 'ATA', rating: 80, price: 11 },
  { id: 'p19', name: 'Plata', position: 'ATA', rating: 79, price: 10 },
];

const INITIAL_BUDGET = 120; // €120M

const FORMATIONS: Record<string, { label: string; slots: string[] }> = {
  '4-3-3': {
    label: '4-3-3 Ofensivo',
    slots: ['GOL', 'LD', 'ZAG', 'ZAG', 'LE', 'VOL', 'MEI', 'MEI', 'PD', 'ATA', 'PE'],
  },
  '4-2-3-1': {
    label: '4-2-3-1 Equilibrado',
    slots: ['GOL', 'LD', 'ZAG', 'ZAG', 'LE', 'VOL', 'VOL', 'MD', 'MEI', 'ME', 'ATA'],
  },
  '4-4-2': {
    label: '4-4-2 Clássico',
    slots: ['GOL', 'LD', 'ZAG', 'ZAG', 'LE', 'VOL', 'MEI', 'MEI', 'MEI', 'ATA', 'ATA'],
  },
  '3-5-2': {
    label: '3-5-2 Pressão',
    slots: ['GOL', 'ZAG', 'ZAG', 'ZAG', 'ALD', 'VOL', 'MEI', 'MEI', 'ALE', 'ATA', 'ATA'],
  },
};

const QUIZ_QUESTIONS = [
  {
    q: 'Em que ano o Flamengo conquistou seu primeiro título da Libertadores?',
    options: ['1979', '1981', '1983', '1987'],
    answer: 1,
    tip: 'Com Zico comandando o time em Montevidéu contra o Cobreloa.',
  },
  {
    q: 'Quem marcou os dois gols da virada histórica na final da Libertadores de 2019?',
    options: ['Bruno Henrique', 'Arrascaeta', 'Gabigol', 'Everton Ribeiro'],
    answer: 2,
    tip: 'Foram dois gols nos minutos finais contra o River Plate em Lima.',
  },
  {
    q: 'Qual é o maior artilheiro da história do Flamengo?',
    options: ['Zico', 'Dida', 'Henrique Frade', 'Nunes'],
    answer: 0,
    tip: 'O Galinho de Quintino anotou mais de 500 gols com o Manto Sagrado.',
  },
  {
    q: 'Em que ano o Flamengo venceu o Mundial Interclubes no Japão contra o Liverpool?',
    options: ['1980', '1981', '1982', '1984'],
    answer: 1,
    tip: 'Vitória inesquecível por 3 a 0 em Tóquio!',
  },
  {
    q: 'Qual estádio é conhecido como a casa histórica da Nação Rubro-Negra?',
    options: ['Pacaembu', 'Maracanã', 'Mineirão', 'Beira-Rio'],
    answer: 1,
    tip: 'O Templo do Futebol no Rio de Janeiro.',
  },
];

export function TorcedorHub() {
  const [activeMode, setActiveMode] = useState<HubMode>(null);

  // --- Você é o Diretor state ---
  const [squadIds, setSquadIds] = useState<string[]>(['p1', 'p3', 'p9', 'p11', 'p14']);
  const [filterPos, setFilterPos] = useState<'TODOS' | 'GOL' | 'DEF' | 'MEI' | 'ATA'>('TODOS');

  const spent = useMemo(
    () =>
      MARKET_PLAYERS.filter((p) => squadIds.includes(p.id)).reduce(
        (sum, p) => sum + p.price,
        0
      ),
    [squadIds]
  );
  const budgetLeft = INITIAL_BUDGET - spent;
  const squadPlayers = useMemo(
    () => MARKET_PLAYERS.filter((p) => squadIds.includes(p.id)),
    [squadIds]
  );
  const avgRating = useMemo(() => {
    if (squadPlayers.length === 0) return 0;
    return Math.round(
      squadPlayers.reduce((s, p) => s + p.rating, 0) / squadPlayers.length
    );
  }, [squadPlayers]);

  const toggleBuySell = (player: Player) => {
    if (squadIds.includes(player.id)) {
      setSquadIds((prev) => prev.filter((id) => id !== player.id));
    } else if (budgetLeft >= player.price) {
      setSquadIds((prev) => [...prev, player.id]);
    }
  };

  // --- Você Escala state ---
  const [formation, setFormation] = useState<string>('4-3-3');
  const [lineup, setLineup] = useState<Record<number, string>>({
    0: 'Rossi',
    1: 'Wesley',
    2: 'Léo Ortiz',
    3: 'Léo Pereira',
    4: 'Alex Sandro',
    5: 'Pulgar',
    6: 'Gerson',
    7: 'Arrascaeta',
    8: 'Luiz Araújo',
    9: 'Pedro',
    10: 'Bruno Henrique',
  });
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);

  const assignPlayerToSlot = (playerName: string) => {
    if (selectedSlot === null) return;
    setLineup((prev) => ({ ...prev, [selectedSlot]: playerName }));
    setSelectedSlot(null);
  };

  // --- Jogos da Nação (Quiz) state ---
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showTip, setShowTip] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    if (idx === QUIZ_QUESTIONS[quizIndex].answer) {
      setScore((s) => s + 1);
    }
  };

  const nextQuestion = () => {
    if (quizIndex + 1 < QUIZ_QUESTIONS.length) {
      setQuizIndex((i) => i + 1);
      setSelectedAnswer(null);
      setShowTip(false);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowTip(false);
    setQuizFinished(false);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 pt-10 pb-2">
      {/* Header Central da Nação */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-1.5 h-6 bg-[#cc0000] rounded-full inline-block" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
            A vez é sua — <span className="text-[#ff2a2a]">Central da Nação</span>
          </h2>
        </div>
        <p className="text-sm text-neutral-400">
          Clique em uma experiência abaixo para jogar, escalar e comandar o Mengão!
        </p>
      </div>

      {/* 3 Interactive Cards (inspired by Paparazzo Rubro-Negro /torcedor) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        {/* Você é o Diretor */}
        <button
          onClick={() => setActiveMode(activeMode === 'diretor' ? null : 'diretor')}
          className={`group relative h-48 rounded-2xl overflow-hidden text-left border-2 transition cursor-pointer ${
            activeMode === 'diretor'
              ? 'border-[#ff2a2a] shadow-lg shadow-red-900/40'
              : 'border-neutral-800 hover:border-red-600/70'
          }`}
        >
          <img
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=80"
            alt="Você é o Diretor"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
          <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#cc0000] flex items-center justify-center shadow-md group-hover:scale-110 transition">
            <ArrowLeftRight className="w-4 h-4 text-white" />
          </div>
          <div className="relative z-10 h-full p-5 flex flex-col justify-end">
            <h3 className="font-display text-2xl font-bold text-white leading-none">
              Você é o Diretor
            </h3>
            <p className="text-xs text-neutral-300 mt-1.5">
              Compre, venda e monte seu elenco com €120M.
            </p>
          </div>
        </button>

        {/* Você Escala */}
        <button
          onClick={() => setActiveMode(activeMode === 'escala' ? null : 'escala')}
          className={`group relative h-48 rounded-2xl overflow-hidden text-left border-2 transition cursor-pointer ${
            activeMode === 'escala'
              ? 'border-[#ff2a2a] shadow-lg shadow-red-900/40'
              : 'border-neutral-800 hover:border-red-600/70'
          }`}
        >
          <img
            src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=900&q=80"
            alt="Você Escala"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
          <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#cc0000] flex items-center justify-center shadow-md group-hover:scale-110 transition">
            <Users className="w-4 h-4 text-white" />
          </div>
          <div className="relative z-10 h-full p-5 flex flex-col justify-end">
            <h3 className="font-display text-2xl font-bold text-white leading-none">
              Você Escala
            </h3>
            <p className="text-xs text-neutral-300 mt-1.5">
              Escolha a formação tática e os 11 titulares.
            </p>
          </div>
        </button>

        {/* Jogos da Nação */}
        <button
          onClick={() => setActiveMode(activeMode === 'quiz' ? null : 'quiz')}
          className={`group relative h-48 rounded-2xl overflow-hidden text-left border-2 transition cursor-pointer ${
            activeMode === 'quiz'
              ? 'border-[#ff2a2a] shadow-lg shadow-red-900/40'
              : 'border-neutral-800 hover:border-red-600/70'
          }`}
        >
          <img
            src="https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=900&q=80"
            alt="Jogos da Nação"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
          <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#cc0000] flex items-center justify-center shadow-md group-hover:scale-110 transition">
            <Gamepad2 className="w-4 h-4 text-white" />
          </div>
          <div className="relative z-10 h-full p-5 flex flex-col justify-end">
            <h3 className="font-display text-2xl font-bold text-white leading-none">
              Jogos da Nação
            </h3>
            <p className="text-xs text-neutral-300 mt-1.5">
              Teste sua memória no quiz e nas pistas do dia.
            </p>
          </div>
        </button>
      </div>

      {/* PANEL 1: VOCÊ É O DIRETOR */}
      {activeMode === 'diretor' && (
        <div className="rounded-2xl bg-[#121212] border border-red-900/60 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800 pb-4">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-white flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-red-500" />
                Você é o Diretor
              </h3>
              <p className="text-xs text-neutral-400">
                Gerencie seu orçamento de €{INITIAL_BUDGET}M para montar o elenco ideal
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="px-4 py-2 rounded-xl bg-black border border-neutral-800 text-center">
                <div className="text-[10px] uppercase text-neutral-400">Caixa Livre</div>
                <div className="font-display text-lg font-bold text-emerald-400">
                  €{budgetLeft}M
                </div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-black border border-neutral-800 text-center">
                <div className="text-[10px] uppercase text-neutral-400">Jogadores</div>
                <div className="font-display text-lg font-bold text-white">
                  {squadPlayers.length}
                </div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-black border border-neutral-800 text-center">
                <div className="text-[10px] uppercase text-neutral-400">Média OVR</div>
                <div className="font-display text-lg font-bold text-red-400">
                  {avgRating}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Market */}
            <div className="lg:col-span-2 space-y-3">
              <div className="flex flex-wrap gap-2">
                {(['TODOS', 'GOL', 'DEF', 'MEI', 'ATA'] as const).map((pos) => (
                  <button
                    key={pos}
                    onClick={() => setFilterPos(pos)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold uppercase cursor-pointer transition ${
                      filterPos === pos
                        ? 'bg-[#cc0000] text-white'
                        : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    }`}
                  >
                    {pos}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
                {MARKET_PLAYERS.filter(
                  (p) => filterPos === 'TODOS' || p.position === filterPos
                ).map((p) => {
                  const owned = squadIds.includes(p.id);
                  const canAfford = budgetLeft >= p.price;
                  return (
                    <div
                      key={p.id}
                      className="p-3 rounded-xl bg-black/70 border border-neutral-800 flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-600/20 text-red-400">
                            {p.position}
                          </span>
                          <span className="text-sm font-bold text-white">{p.name}</span>
                        </div>
                        <div className="text-xs text-neutral-400 mt-1">
                          OVR <strong className="text-white">{p.rating}</strong> • €{p.price}M
                        </div>
                      </div>
                      <button
                        onClick={() => toggleBuySell(p)}
                        disabled={!owned && !canAfford}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase cursor-pointer transition ${
                          owned
                            ? 'bg-neutral-800 hover:bg-red-900 text-red-400'
                            : canAfford
                            ? 'bg-[#cc0000] hover:bg-[#a30000] text-white'
                            : 'bg-neutral-900 text-neutral-600 cursor-not-allowed'
                        }`}
                      >
                        {owned ? 'Vender' : 'Contratar'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* My Squad */}
            <div className="p-4 rounded-xl bg-black/60 border border-neutral-800 space-y-3">
              <h4 className="font-display text-sm font-bold uppercase text-red-500">
                Seu Elenco Atual ({squadPlayers.length})
              </h4>
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {squadPlayers.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between text-xs bg-[#141414] px-3 py-2 rounded-lg border border-neutral-800"
                  >
                    <span>
                      <strong className="text-red-400 mr-2">{p.position}</strong>
                      {p.name}
                    </span>
                    <button
                      onClick={() => toggleBuySell(p)}
                      className="text-neutral-500 hover:text-red-400 cursor-pointer"
                      title="Vender"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                {squadPlayers.length === 0 && (
                  <p className="text-xs text-neutral-500">Nenhum jogador contratado ainda.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PANEL 2: VOCÊ ESCALA */}
      {activeMode === 'escala' && (
        <div className="rounded-2xl bg-[#121212] border border-red-900/60 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800 pb-4">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-red-500" />
                Você Escala o Mengão
              </h3>
              <p className="text-xs text-neutral-400">
                Escolha uma formação e clique em qualquer posição para trocar o titular
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(FORMATIONS).map(([key, f]) => (
                <button
                  key={key}
                  onClick={() => {
                    setFormation(key);
                    setSelectedSlot(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase cursor-pointer transition ${
                    formation === key
                      ? 'bg-[#cc0000] text-white'
                      : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 p-4 rounded-xl bg-gradient-to-br from-emerald-950/70 via-emerald-900/40 to-black border border-emerald-700/40">
              {FORMATIONS[formation].slots.map((slot, idx) => (
                <button
                  key={`${formation}-${idx}`}
                  onClick={() => setSelectedSlot(idx)}
                  className={`p-3 rounded-xl border text-center transition cursor-pointer ${
                    selectedSlot === idx
                      ? 'bg-[#cc0000] border-white text-white scale-105'
                      : 'bg-black/75 border-emerald-500/40 hover:border-red-500 text-white'
                  }`}
                >
                  <div className="text-[10px] font-black uppercase tracking-wider text-red-400">
                    {selectedSlot === idx ? 'ESCOLHENDO...' : slot}
                  </div>
                  <div className="text-sm font-bold mt-1 truncate">
                    {lineup[idx] || 'Selecionar'}
                  </div>
                </button>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-black/60 border border-neutral-800">
              <h4 className="font-display text-sm font-bold uppercase text-red-500 mb-3">
                {selectedSlot !== null
                  ? `Escolha o jogador para ${FORMATIONS[formation].slots[selectedSlot]}`
                  : 'Clique em uma posição no campo'}
              </h4>
              <div className="space-y-1.5 max-h-[260px] overflow-y-auto pr-1">
                {MARKET_PLAYERS.map((p) => (
                  <button
                    key={p.id}
                    disabled={selectedSlot === null}
                    onClick={() => assignPlayerToSlot(p.name)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between border transition ${
                      selectedSlot !== null
                        ? 'bg-[#141414] border-neutral-700 hover:border-red-500 cursor-pointer'
                        : 'bg-[#111] border-neutral-900 text-neutral-500 cursor-default'
                    }`}
                  >
                    <span>
                      <strong className="text-red-400 mr-2">{p.position}</strong>
                      {p.name}
                    </span>
                    <span className="text-neutral-500">OVR {p.rating}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PANEL 3: JOGOS DA NAÇÃO (QUIZ) */}
      {activeMode === 'quiz' && (
        <div className="rounded-2xl bg-[#121212] border border-red-900/60 p-6">
          {!quizFinished ? (
            <div className="max-w-2xl mx-auto space-y-5">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span className="font-display text-sm font-bold uppercase text-red-500">
                  Pergunta {quizIndex + 1} de {QUIZ_QUESTIONS.length}
                </span>
                <span>Pontuação: {score}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {QUIZ_QUESTIONS[quizIndex].q}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {QUIZ_QUESTIONS[quizIndex].options.map((opt, idx) => {
                  const isCorrect = idx === QUIZ_QUESTIONS[quizIndex].answer;
                  const isPicked = selectedAnswer === idx;
                  let style =
                    'bg-black border-neutral-700 hover:border-red-500 text-white';
                  if (selectedAnswer !== null) {
                    if (isCorrect)
                      style = 'bg-emerald-950/70 border-emerald-500 text-emerald-300';
                    else if (isPicked)
                      style = 'bg-red-950/70 border-red-500 text-red-300';
                    else style = 'bg-black/40 border-neutral-800 text-neutral-500';
                  }
                  return (
                    <button
                      key={opt}
                      onClick={() => handleAnswer(idx)}
                      className={`p-3.5 rounded-xl border text-left font-semibold text-sm flex items-center justify-between transition cursor-pointer ${style}`}
                    >
                      <span>{opt}</span>
                      {selectedAnswer !== null && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      )}
                      {selectedAnswer !== null && isPicked && !isCorrect && (
                        <XCircle className="w-4 h-4 text-red-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  onClick={() => setShowTip((v) => !v)}
                  className="text-xs text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                  {showTip ? QUIZ_QUESTIONS[quizIndex].tip : 'Ver pista do dia'}
                </button>
                {selectedAnswer !== null && (
                  <button
                    onClick={nextQuestion}
                    className="px-5 py-2 rounded-lg bg-[#cc0000] hover:bg-[#a30000] text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
                  >
                    {quizIndex + 1 < QUIZ_QUESTIONS.length
                      ? 'Próxima Pergunta'
                      : 'Ver Resultado'}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-8 space-y-4">
              <Trophy className="w-14 h-14 text-amber-400 mx-auto" />
              <h3 className="font-display text-3xl font-bold uppercase text-white">
                Você fez {score} de {QUIZ_QUESTIONS.length}!
              </h3>
              <p className="text-sm text-neutral-400">
                {score === QUIZ_QUESTIONS.length
                  ? 'Rubro-Negro raiz! Gabaritou o Quiz da Nação!'
                  : 'Boa, Nação! Tente novamente para gabaritar.'}
              </p>
              <button
                onClick={resetQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#cc0000] hover:bg-[#a30000] text-white font-bold text-sm uppercase cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Jogar Novamente
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
