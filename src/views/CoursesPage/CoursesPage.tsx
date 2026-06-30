"use client";

import { CreateItemForm } from "@/shared/components/CreateItemForm/CreateItemForm";
import { EmptyState } from "@/shared/components/EmptyState/EmptyState";
import { GlassCard } from "@/shared/components/GlassCard/GlassCard";
import { LoadingSkeleton } from "@/shared/components/LoadingSkeleton/LoadingSkeleton";
import { PageHeader } from "@/shared/components/PageHeader/PageHeader";
import { PageShell } from "@/shared/components/PageShell/PageShell";
import { SparkleIcon } from "@/shared/components/icons/SparkleIcon";
import { pillBadge } from "@/shared/styles/liquidGlass.classes";
import { CourseCard } from "./CourseSummary";
import { useCoursesPagePresenter } from "./useCoursesPagePresenter";

export function CoursesPage() {
  const p = useCoursesPagePresenter();
  if (!p.ready) {
    return (
      <PageShell>
        <LoadingSkeleton />
      </PageShell>
    );
  }

  return (
    <PageShell className="grid gap-8 lg:gap-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className={`${pillBadge} text-mint-100`}>
          <SparkleIcon className="size-3.5" />
          German article trainer
        </span>
      </div>

      <PageHeader
        description="Build article courses, organize levels, and train only the German article: der, die, or das."
        title="der-die-das"
      />

      <GlassCard>
        <GlassCard.Header>
          <h2 className="text-xl font-black sm:text-2xl">Create course</h2>
          <p className="mt-1 text-sm text-white/60">Start with a title and optional description.</p>
        </GlassCard.Header>
        <GlassCard.Body>
          <CreateItemForm
            descriptionPlaceholder="Food, school, daily life..."
            onSubmit={p.createCourse}
            submitLabel="Create course"
            titlePlaceholder="German A1 nouns"
          />
        </GlassCard.Body>
      </GlassCard>

      {p.hasCourses ? (
        <section className="grid gap-5">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white/45">Your courses</h2>
          {p.courseCards.map((item) => (
            <CourseCard key={item.course.id} item={item} presenter={p} />
          ))}
        </section>
      ) : (
        <EmptyState
          text="Create your first magical deck of German nouns and article choices."
          title="No courses yet"
        />
      )}
    </PageShell>
  );
}
