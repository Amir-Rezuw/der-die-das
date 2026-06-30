"use client";

import type { FormEventHandler } from "react";
import { BulkImportModal } from "@/features/bulk-import/BulkImportModal";
import { Button } from "@/shared/components/Button/Button";
import { EmptyState } from "@/shared/components/EmptyState/EmptyState";
import { GlassCard } from "@/shared/components/GlassCard/GlassCard";
import { LoadingSkeleton } from "@/shared/components/LoadingSkeleton/LoadingSkeleton";
import { PageHeader } from "@/shared/components/PageHeader/PageHeader";
import { PageShell } from "@/shared/components/PageShell/PageShell";
import { StatCard } from "@/shared/components/StatCard/StatCard";
import { TextInput } from "@/shared/components/TextInput/TextInput";
import { useLevelDetailPagePresenter } from "./useLevelDetailPagePresenter";

export function LevelDetailPage() {
  const p = useLevelDetailPagePresenter();
  if (!p.ready) return <PageShell><LoadingSkeleton /></PageShell>;
  if (!p.course || !p.level) return <PageShell><EmptyState title="Level not found" text="This level may have been deleted." /></PageShell>;
  return (
    <PageShell className="grid gap-8">
      <Button className="w-fit" href={`/courses/${p.course.id}`} tone="ghost">Back to course</Button>
      <PageHeader
        actions={
          <>
            <Button href={p.learnHref}>Learn new</Button>
            <Button href={p.reviewHref} tone="soft">Review due</Button>
            <Button href={p.learnedReviewHref} tone="soft">Review learned</Button>
            {p.stats && p.stats.mistakes > 0 ? (
              <Button href={p.mistakesHref} tone="soft">Review mistakes</Button>
            ) : null}
            <Button href={p.practiceHref} tone="soft">Practice all</Button>
            <Button onClick={p.resetProgress} tone="danger">Reset progress</Button>
          </>
        }
        description={p.level.description || "Add German nouns and their articles."}
        eyebrow={p.course.title}
        title={p.level.title}
      />
      {p.stats ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
          <StatCard label="Words" value={p.stats.total} />
          <StatCard label="Learned" value={p.stats.learned} />
          <StatCard label="Due" value={p.stats.due} accent="text-gold-200" />
          <StatCard label="Mastered" value={p.stats.mastered} accent="text-violet-200" />
          <StatCard label="Mistakes" value={p.stats.mistakes} accent="text-rose-200" />
          <StatCard label="Accuracy" value={p.stats.accuracyLabel} />
        </div>
      ) : null}
      <GlassCard>
        <GlassCard.Header>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-black">Add card</h2>
            <Button tone="soft" onClick={() => p.setBulkOpen(true)}>Bulk add</Button>
          </div>
        </GlassCard.Header>
        <GlassCard.Body>
          <CardForm onSubmit={p.submitCard} />
          {p.error ? <p className="mt-3 font-semibold text-rose-200">{p.error}</p> : null}
        </GlassCard.Body>
      </GlassCard>
      {p.level.cards.length ? (
        <div className="grid gap-4">
          {p.level.cards.map((card) => (
            <GlassCard key={card.id}>
              <GlassCard.Body>
                {p.editingId === card.id ? (
                  <CardForm card={card} onSubmit={(e) => p.submitCard(e, card.id)} />
                ) : (
                  <CardRow card={card} onDelete={() => p.deleteCard(card.id)} onEdit={() => p.setEditingId(card.id)} />
                )}
              </GlassCard.Body>
            </GlassCard>
          ))}
        </div>
      ) : (
        <EmptyState title="No cards yet" text="Add one card manually or paste a batch from a spreadsheet." />
      )}
      <BulkImportModal existingNouns={p.existingNouns} onClose={() => p.setBulkOpen(false)} onImport={p.importCards} open={p.bulkOpen} />
    </PageShell>
  );
}

function CardForm({ card, onSubmit }: { card?: { noun: string; article: string; meaning?: string }; onSubmit: FormEventHandler<HTMLFormElement> }) {
  return (
    <form className="grid gap-4 md:grid-cols-[8rem_1fr_1fr_auto]" onSubmit={onSubmit}>
      <TextInput defaultValue={card?.article} label="Article" name="article" placeholder="der" required />
      <TextInput defaultValue={card?.noun} label="Noun" name="noun" placeholder="Kurs" required />
      <TextInput defaultValue={card?.meaning} label="Meaning" name="meaning" placeholder="course" />
      <Button className="self-end">{card ? "Save" : "Add"}</Button>
    </form>
  );
}

function CardRow({ card, onEdit, onDelete }: { card: { noun: string; article: string; learned?: boolean; meaning?: string; stats: { streak: number; mastered: boolean } }; onEdit: () => void; onDelete: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-sm font-bold uppercase tracking-widest text-mint-200">{card.article}</p>
        <h3 className="text-2xl font-black tracking-tight">{card.noun}</h3>
        <p className="text-white/60">{card.meaning || "No meaning"} · {card.learned ? "learned" : "new"} · streak {card.stats.streak} · {card.stats.mastered ? "mastered" : "learning"}</p>
      </div>
      <div className="flex gap-2">
        <Button tone="ghost" onClick={onEdit}>Edit</Button>
        <Button tone="danger" onClick={onDelete}>Delete</Button>
      </div>
    </div>
  );
}
