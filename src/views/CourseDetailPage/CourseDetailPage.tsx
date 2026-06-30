"use client";

import type { FormEventHandler } from "react";
import { CreateItemForm } from "@/shared/components/CreateItemForm/CreateItemForm";
import { Button } from "@/shared/components/Button/Button";
import { EmptyState } from "@/shared/components/EmptyState/EmptyState";
import { GlassCard } from "@/shared/components/GlassCard/GlassCard";
import { LoadingSkeleton } from "@/shared/components/LoadingSkeleton/LoadingSkeleton";
import { PageHeader } from "@/shared/components/PageHeader/PageHeader";
import { PageShell } from "@/shared/components/PageShell/PageShell";
import { StatCard } from "@/shared/components/StatCard/StatCard";
import { useCourseDetailPagePresenter } from "./useCourseDetailPagePresenter";

export function CourseDetailPage() {
  const p = useCourseDetailPagePresenter();
  if (!p.ready) return <PageShell><LoadingSkeleton /></PageShell>;
  if (!p.course) return <PageShell><EmptyState title="Course not found" text="This course may have been deleted." /></PageShell>;
  return (
    <PageShell className="grid gap-8">
      <Button className="w-fit" href="/courses" tone="ghost">Back to courses</Button>
      <PageHeader
        actions={
          <>
            <Button href={p.courseLearnHref}>Practice course</Button>
            <Button href={p.courseReviewHref} tone="soft">Review due</Button>
            {p.courseStats && p.courseStats.mistakes > 0 ? (
              <Button href={p.courseMistakesHref} tone="soft">Review mistakes</Button>
            ) : null}
          </>
        }
        description={p.course.description || "Organize this course into levels."}
        eyebrow="Course"
        title={p.course.title}
      />
      <GlassCard>
        <GlassCard.Header>
          <h2 className="text-xl font-black sm:text-2xl">Create level</h2>
          <p className="mt-1 text-sm text-white/60">Group nouns into a level you can practice separately.</p>
        </GlassCard.Header>
        <GlassCard.Body>
          <CreateItemForm
            descriptionField="textarea"
            descriptionPlaceholder="School nouns"
            onSubmit={p.submitLevel}
            submitLabel="Create level"
            titlePlaceholder="Level 1"
          />
        </GlassCard.Body>
      </GlassCard>
      {p.hasLevels ? (
        <div className="grid gap-5">
          {p.levels.map((item) => (
            <GlassCard key={item.level.id}>
              <GlassCard.Body className="grid gap-5">
                {item.editing ? <LevelForm level={item.level} onSubmit={(e) => p.submitLevel(e, item.level.id)} /> : <LevelSummary item={item} presenter={p} />}
              </GlassCard.Body>
            </GlassCard>
          ))}
        </div>
      ) : (
        <EmptyState title="No levels yet" text="Create a level, then add nouns like Kurs, Stunde, and Kind." />
      )}
    </PageShell>
  );
}

function LevelForm({ level, onSubmit }: { level?: { title: string; description?: string }; onSubmit: FormEventHandler<HTMLFormElement> }) {
  return (
    <CreateItemForm
      descriptionDefault={level?.description}
      descriptionField="textarea"
      descriptionPlaceholder="School nouns"
      onSubmit={onSubmit}
      submitLabel={level ? "Save level" : "Create level"}
      titleDefault={level?.title}
      titlePlaceholder="Level 1"
    />
  );
}

function LevelSummary({ item, presenter }: { item: ReturnType<typeof useCourseDetailPagePresenter>["levels"][number]; presenter: ReturnType<typeof useCourseDetailPagePresenter> }) {
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-mint-200/90">Level {item.index + 1}</p>
          <h2 className="text-3xl font-black tracking-tight">{item.level.title}</h2>
          <p className="text-white/65">{item.level.description || "No description yet."}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button href={item.href}>Open</Button>
          <Button href={item.learnHref} tone="soft">Learn new</Button>
          <Button href={item.reviewHref} tone="soft">Review</Button>
          <Button href={item.learnedReviewHref} tone="soft">Review learned</Button>
          <Button href={item.practiceHref} tone="soft">Practice</Button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <StatCard label="Words" value={item.stats.total} />
        <StatCard label="Learned" value={item.stats.learned} />
        <StatCard label="Due" value={item.stats.due} accent="text-gold-200" />
        <StatCard label="Mastered" value={item.stats.mastered} accent="text-violet-200" />
        <StatCard label="Accuracy" value={item.stats.accuracyLabel} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button tone="ghost" onClick={() => presenter.moveLevel(item.level.id, -1)}>Move up</Button>
        <Button tone="ghost" onClick={() => presenter.moveLevel(item.level.id, 1)}>Move down</Button>
        <Button tone="ghost" onClick={() => presenter.setEditingId(item.level.id)}>Edit</Button>
        <Button tone="danger" onClick={() => presenter.removeLevel(item.level.id)}>Delete</Button>
      </div>
    </>
  );
}
