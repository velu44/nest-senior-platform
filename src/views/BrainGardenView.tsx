import { useState } from 'react';
import { BRAIN_GAMES, TRIVIA_QUESTIONS } from '@/data/mockData';
import { Card, PageHeader, Button } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';

type Screen = 'menu' | 'trivia' | 'memory' | 'word' | 'math';

export function BrainGardenView() {
  const [screen, setScreen] = useState<Screen>('menu');

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <PageHeader title="Brain Garden" subtitle="Gentle games to keep the mind nimble." icon="✦" />

      {screen === 'menu' && (
        <>
          <Card className="mb-6 !p-5 bg-gradient-to-br from-saffron-50 to-ivory-100 border-saffron-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-saffron-300 flex items-center justify-center shrink-0">
                <Icon name="Sparkles" size={24} className="text-white" />
              </div>
              <div>
                <h2 className="nest-title text-xl text-charcoal-300">A few minutes a day</h2>
                <p className="text-charcoal-100 text-sm">Play at your own pace. There are no wrong answers — just a gentle stretch for the mind.</p>
              </div>
            </div>
          </Card>
          <div className="grid sm:grid-cols-2 gap-4">
            {BRAIN_GAMES.map((game) => (
              <Card key={game.id} hover onClick={() => setScreen(game.type as Screen)} className="!p-6 flex items-center gap-4 animate-fade-up">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-terracotta-400 to-saffron-300 flex items-center justify-center shrink-0 shadow-warm">
                  <Icon name={game.icon} size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="nest-title text-xl text-charcoal-300">{game.title}</h3>
                  <p className="text-charcoal-100 text-sm">{game.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {screen === 'trivia' && <TriviaGame onBack={() => setScreen('menu')} />}
      {screen === 'memory' && <MemoryMatchGame onBack={() => setScreen('menu')} />}
      {screen === 'word' && <WordBloomGame onBack={() => setScreen('menu')} />}
      {screen === 'math' && <MathGame onBack={() => setScreen('menu')} />}
    </div>
  );
}

function GameShell({ title, onBack, children }: { title: string; onBack: () => void; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <button onClick={onBack} className="tap focus-ring w-11 h-11 rounded-xl bg-ivory-200 hover:bg-ivory-300 flex items-center justify-center text-charcoal-200" aria-label="Back to games">
          <Icon name="Sun" size={22} className="rotate-180" />
        </button>
        <h2 className="nest-title text-2xl text-charcoal-300">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function TriviaGame({ onBack }: { onBack: () => void }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = TRIVIA_QUESTIONS[idx];

  const pick = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.answer) setScore((s) => s + 1);
    setTimeout(() => {
      if (idx + 1 < TRIVIA_QUESTIONS.length) {
        setIdx(idx + 1);
        setSelected(null);
      } else {
        setDone(true);
      }
    }, 1400);
  };

  if (done) {
    return (
      <GameShell title="Quick Trivia" onBack={onBack}>
        <Card className="!p-8 text-center animate-scale-in">
          <div className="w-20 h-20 rounded-full bg-olive-100 flex items-center justify-center mx-auto mb-4">
            <Icon name="Sparkles" size={36} className="text-olive-400" />
          </div>
          <h3 className="nest-title text-2xl text-charcoal-300 mb-2">Well done!</h3>
          <p className="text-charcoal-100 mb-6">You got {score} out of {TRIVIA_QUESTIONS.length} right.</p>
          <div className="flex gap-3">
            <Button variant="secondary" fullWidth onClick={() => { setIdx(0); setSelected(null); setScore(0); setDone(false); }}>Play again</Button>
            <Button variant="primary" fullWidth onClick={onBack}>Back to games</Button>
          </div>
        </Card>
      </GameShell>
    );
  }

  return (
    <GameShell title="Quick Trivia" onBack={onBack}>
      <Card className="!p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-semibold text-charcoal-100">Question {idx + 1} of {TRIVIA_QUESTIONS.length}</span>
          <span className="text-sm font-semibold text-olive-500">Score: {score}</span>
        </div>
        <h3 className="nest-title text-2xl text-charcoal-300 mb-6">{q.q}</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {q.options.map((opt, i) => {
            const isCorrect = i === q.answer;
            const isPicked = selected === i;
            return (
              <button
                key={i}
                onClick={() => pick(i)}
                disabled={selected !== null}
                className={cn(
                  'tap focus-ring rounded-2xl p-5 border-2 text-left text-lg font-medium transition-all',
                  selected === null && 'border-ivory-300 bg-ivory-50 hover:border-terracotta-300',
                  selected !== null && isCorrect && 'border-olive-300 bg-olive-50 text-olive-500',
                  selected !== null && isPicked && !isCorrect && 'border-terracotta-300 bg-terracotta-50 text-terracotta-500',
                  selected !== null && !isCorrect && !isPicked && 'border-ivory-300 bg-ivory-50 opacity-50'
                )}
              >
                {opt}
                {selected !== null && isCorrect && <span className="float-right"><Icon name="ShieldCheck" size={20} /></span>}
              </button>
            );
          })}
        </div>
      </Card>
    </GameShell>
  );
}

function MemoryMatchGame({ onBack }: { onBack: () => void }) {
  const symbols = ['Jasmine', 'Mango', 'Kite', 'Lotus', 'Diya', 'Peacock'];
  const deck = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
  const [cards] = useState(deck);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  const flip = (i: number) => {
    if (flipped.length === 2 || flipped.includes(i) || matched.includes(cards[i])) return;
    const next = [...flipped, i];
    setFlipped(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      if (cards[next[0]] === cards[next[1]]) {
        setMatched((prev) => [...prev, cards[next[0]]]);
        setTimeout(() => setFlipped([]), 800);
      } else {
        setTimeout(() => setFlipped([]), 1200);
      }
    }
  };

  const won = matched.length === symbols.length;

  return (
    <GameShell title="Memory Match" onBack={onBack}>
      <Card className="!p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-semibold text-charcoal-100">Moves: {moves}</span>
          <span className="text-sm font-semibold text-olive-500">Pairs: {matched.length}/{symbols.length}</span>
        </div>
        {won && (
          <div className="rounded-2xl bg-olive-50 border-2 border-olive-300 p-4 mb-4 text-center animate-scale-in">
            <p className="nest-title text-xl text-olive-500">Lovely! You found all pairs in {moves} moves.</p>
          </div>
        )}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {cards.map((sym, i) => {
            const isFlipped = flipped.includes(i) || matched.includes(sym);
            return (
              <button
                key={i}
                onClick={() => flip(i)}
                disabled={isFlipped || won}
                className={cn(
                  'tap focus-ring aspect-square rounded-2xl flex items-center justify-center text-lg font-semibold transition-all duration-300',
                  isFlipped
                    ? matched.includes(sym) ? 'bg-olive-100 text-olive-500 border-2 border-olive-300' : 'bg-terracotta-50 text-terracotta-500 border-2 border-terracotta-200'
                    : 'bg-gradient-to-br from-terracotta-400 to-saffron-300 text-white shadow-warm hover:scale-105'
                )}
              >
                {isFlipped ? sym : <Icon name="Sparkles" size={20} />}
              </button>
            );
          })}
        </div>
      </Card>
    </GameShell>
  );
}

function WordBloomGame({ onBack }: { onBack: () => void }) {
  const letters = ['A', 'R', 'M', 'E', 'N', 'A', 'T'];
  const validWords = ['ARM', 'RAM', 'ART', 'ARE', 'TEA', 'EAR', 'RAT', 'MAT', 'TEN', 'NET', 'MAN', 'NAME', 'MEAN', 'TEAM', 'RATE', 'MATE', 'NEAT', 'TAME', 'RAMEN'];
  const [selected, setSelected] = useState<number[]>([]);
  const [found, setFound] = useState<Set<string>>(new Set());

  const currentWord = selected.map((i) => letters[i]).join('');

  const toggle = (i: number) => {
    if (selected.includes(i)) {
      setSelected(selected.filter((x) => x !== i));
    } else {
      setSelected([...selected, i]);
    }
  };

  const submit = () => {
    const word = currentWord;
    if (validWords.includes(word) && !found.has(word)) {
      setFound((prev) => new Set([...prev, word]));
    }
    setSelected([]);
  };

  return (
    <GameShell title="Word Bloom" onBack={onBack}>
      <Card className="!p-6">
        <div className="mb-4">
          <div className="min-h-[60px] flex items-center justify-center mb-4">
            <span className="text-3xl nest-title text-charcoal-300 tracking-widest">{currentWord || '—'}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {letters.map((l, i) => (
              <button
                key={i}
                onClick={() => toggle(i)}
                className={cn(
                  'tap focus-ring w-14 h-14 rounded-2xl text-2xl font-serif font-bold transition-all',
                  selected.includes(i) ? 'bg-terracotta-400 text-white shadow-warm scale-110' : 'bg-ivory-200 text-charcoal-300 hover:bg-ivory-300'
                )}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex gap-3 justify-center">
            <Button variant="secondary" size="md" onClick={() => setSelected([])}>Clear</Button>
            <Button variant="primary" size="md" onClick={submit} disabled={!currentWord}>Submit word</Button>
          </div>
        </div>
        <div className="border-t border-ivory-300/60 pt-4">
          <p className="text-sm font-semibold text-charcoal-100 mb-2">Words you found ({found.size}):</p>
          <div className="flex flex-wrap gap-2">
            {Array.from(found).map((w) => (
              <span key={w} className="rounded-full bg-olive-50 text-olive-500 px-3 py-1.5 text-sm font-bold animate-scale-in">{w}</span>
            ))}
            {found.size === 0 && <span className="text-charcoal-100 text-sm">Start spelling — tap letters above.</span>}
          </div>
        </div>
      </Card>
    </GameShell>
  );
}

function MathGame({ onBack }: { onBack: () => void }) {
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [a, setA] = useState(Math.floor(Math.random() * 20) + 1);
  const [b, setB] = useState(Math.floor(Math.random() * 20) + 1);
  const [ops] = useState<('+' | '-' | '×')[]>(['+', '-', '×']);
  const [op, setOp] = useState<'+' | '-' | '×'>('+');
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');

  const correct = op === '+' ? a + b : op === '-' ? a - b : a * b;

  const next = () => {
    setA(Math.floor(Math.random() * 20) + 1);
    setB(Math.floor(Math.random() * 20) + 1);
    setOp(ops[Math.floor(Math.random() * ops.length)]);
    setAnswer('');
    setFeedback('none');
    setRound((r) => r + 1);
  };

  const submit = () => {
    if (parseInt(answer) === correct) {
      setFeedback('correct');
      setScore((s) => s + 1);
    } else {
      setFeedback('wrong');
    }
    setTimeout(next, 1200);
  };

  return (
    <GameShell title="Number Garden" onBack={onBack}>
      <Card className="!p-8 text-center">
        <p className="text-sm font-semibold text-charcoal-100 mb-1">Round {round + 1} · Score: {score}</p>
        <div className="text-5xl nest-title text-charcoal-300 my-8 tracking-wide">
          {a} {op} {b} = ?
        </div>
        <input
          type="number"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          disabled={feedback !== 'none'}
          placeholder="Your answer"
          className="w-40 text-center text-3xl rounded-2xl border-2 border-ivory-300 bg-ivory-50 py-3 text-charcoal-300 focus-ring focus:border-terracotta-300 mx-auto block mb-4"
        />
        {feedback === 'correct' && <p className="text-olive-500 font-bold text-lg mb-3 animate-scale-in">That is right!</p>}
        {feedback === 'wrong' && <p className="text-terracotta-500 font-bold text-lg mb-3 animate-scale-in">The answer was {correct}</p>}
        {feedback === 'none' && <Button variant="primary" size="md" onClick={submit} disabled={!answer}>Check answer</Button>}
      </Card>
    </GameShell>
  );
}
