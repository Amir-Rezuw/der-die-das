"use client";

import { Button } from "@/shared/components/Button/Button";
import { EmptyState } from "@/shared/components/EmptyState/EmptyState";
import { GlassCard } from "@/shared/components/GlassCard/GlassCard";
import { LoadingSkeleton } from "@/shared/components/LoadingSkeleton/LoadingSkeleton";
import { ProgressBar } from "@/shared/components/ProgressBar/ProgressBar";
import { StatCard } from "@/shared/components/StatCard/StatCard";
import { gradientTitle, liquidGlassInset } from "@/shared/styles/liquidGlass.classes";
import { useLearningSessionPresenter } from "./useLearningSessionPresenter";

export function LearningSession() {
  const p = useLearningSessionPresenter();
  if (!p.ready) return <main className="mx-auto max-w-4xl p-6"><LoadingSkeleton className="h-96" /></main>;
  if (p.introCard) return <IntroScreen presenter={p} />;
  if (!p.question && !p.complete) {
    return (
      <main className="mx-auto max-w-4xl p-6">
        <EmptyState text="This mode has no matching cards right now." title="Nothing to practice" />
        <Button className="mt-4" href={p.backHref}>Back</Button>
      </main>
    );
  }
  if (p.complete) return <ResultScreen presenter={p} />;
  return (
    <main className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-4xl content-center gap-6 p-4 sm:p-6">
      <GlassCard>
        <GlassCard.Body className="grid gap-7">
          <div className="flex flex-wrap justify-between gap-3 text-sm font-bold text-white/70">
            <span>Pick the correct article</span>
            <span>{p.roundTotal > 1 ? `Round ${p.roundNumber} / ${p.roundTotal} · ` : ""}{p.number} / {p.total}</span>
          </div>
          <ProgressBar value={p.progress} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatCard accent="text-gold-200" label="Streak" value={p.streak} />
            <StatCard label="Points" value={p.points} />
            <StatCard accent="text-violet-200" label="Mode" value={p.mode} />
            <StatCard label="Cards" value={p.total} />
          </div>
          <div className={`rounded-[1.5rem] p-10 text-center sm:p-12 ${liquidGlassInset}`}>
            <p className={`text-5xl font-black tracking-tight sm:text-7xl ${gradientTitle}`}>{p.question?.card.noun}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {p.question?.options.map((option) => (
              <Button
                className="min-h-20 text-3xl font-black sm:min-h-24 sm:text-4xl"
                disabled={p.answered}
                key={option}
                onClick={() => p.answer(option)}
                tone={option}
              >
                {option}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button disabled={p.answered} onClick={() => p.answer(null)} tone="ghost">I don&apos;t know</Button>
            {p.answered ? (
              <p className={p.correct ? "font-bold text-mint-200" : "font-bold text-rose-200"}>
                {p.correct ? "Correct." : `Wrong. Correct article: ${p.question?.card.article}`}
              </p>
            ) : null}
            <Button disabled={!p.answered} onClick={p.next}>Next</Button>
          </div>
        </GlassCard.Body>
      </GlassCard>
    </main>
  );
}

function IntroScreen({ presenter: p }: { presenter: ReturnType<typeof useLearningSessionPresenter> }) {
  const card = p.introCard;
  if (!card) return null;

  return (
    <main className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-4xl content-center gap-6 p-4 sm:p-6">
      <GlassCard>
        <GlassCard.Body className="grid gap-7">
          <div className="flex flex-wrap justify-between gap-3 text-sm font-bold text-white/70">
            <span>Study the article</span>
            <span>{p.roundTotal > 1 ? `Round ${p.roundNumber} / ${p.roundTotal} · ` : ""}{p.introNumber} / {p.introTotal}</span>
          </div>
          <ProgressBar value={p.progress} />
          <div className={`grid gap-4 rounded-[1.5rem] p-10 text-center sm:p-12 ${liquidGlassInset}`}>
            <p className="text-2xl font-black text-mint-200 sm:text-3xl">{card.article}</p>
            <p className={`text-5xl font-black tracking-tight sm:text-7xl ${gradientTitle}`}>{card.noun}</p>
            {card.meaning ? <p className="text-base font-semibold text-white/60">{card.meaning}</p> : null}
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Button disabled={!p.canGoToPreviousIntro} onClick={p.previousIntro} tone="soft">Previous noun</Button>
            <Button onClick={p.nextIntro}>{p.introNumber === p.introTotal ? "Start quiz" : "Continue"}</Button>
            <Button href={p.backHref} tone="ghost">Back to level</Button>
          </div>
        </GlassCard.Body>
      </GlassCard>
    </main>
  );
}

function ResultScreen({ presenter: p }: { presenter: ReturnType<typeof useLearningSessionPresenter> }) {
  return (
    <main className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-4xl content-center gap-6 p-4 sm:p-6">
      <GlassCard>
        <GlassCard.Body className="grid gap-6">
          <h1 className={`text-4xl font-black ${gradientTitle}`}>Session complete</h1>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
            <StatCard label="Accuracy" value={`${p.result.accuracy}%`} />
            <StatCard label="Correct" value={p.result.correct} />
            <StatCard accent="text-rose-200" label="Wrong" value={p.result.wrong} />
            <StatCard label="Words" value={p.result.words} />
            <StatCard accent="text-violet-200" label="Mastered" value={p.result.mastered} />
            <StatCard accent="text-gold-200" label="Points" value={p.result.points} />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={p.restart}>Restart session</Button>
            <Button href={p.backHref} tone="soft">Back</Button>
          </div>
        </GlassCard.Body>
      </GlassCard>
    </main>
  );
}
