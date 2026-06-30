"use client";

import { Button } from "@/shared/components/Button/Button";
import { EmptyState } from "@/shared/components/EmptyState/EmptyState";
import { GlassCard } from "@/shared/components/GlassCard/GlassCard";
import { LoadingSkeleton } from "@/shared/components/LoadingSkeleton/LoadingSkeleton";
import { PageHeader } from "@/shared/components/PageHeader/PageHeader";
import { PageShell } from "@/shared/components/PageShell/PageShell";
import { TextArea } from "@/shared/components/TextInput/TextInput";
import { liquidGlassInset } from "@/shared/styles/liquidGlass.classes";
import { useSettingsPagePresenter } from "./useSettingsPagePresenter";

export function SettingsPage() {
  const p = useSettingsPagePresenter();
  if (!p.ready) return <PageShell><LoadingSkeleton /></PageShell>;
  return (
    <PageShell className="grid gap-8">
      <PageHeader
        description="Export, import, and clear local v1 data."
        eyebrow="Storage"
        title="Data settings"
      />
      {p.message ? (
        <div className={`rounded-2xl border border-mint-200/30 p-4 font-semibold text-mint-100 ${liquidGlassInset}`}>
          {p.message}
        </div>
      ) : null}
      <GlassCard>
        <GlassCard.Body className="grid gap-4">
          <h2 className="text-2xl font-black">Full app data</h2>
          <Button className="w-fit" onClick={p.exportAll}>Export full JSON</Button>
          <TextArea label="Import full JSON" onChange={(e) => p.setFullJson(e.target.value)} value={p.fullJson} />
          <Button className="w-fit" onClick={p.importAll}>Import full data</Button>
        </GlassCard.Body>
      </GlassCard>
      <GlassCard>
        <GlassCard.Body className="grid gap-4">
          <h2 className="text-2xl font-black">One course</h2>
          <TextArea label="Import one course JSON" onChange={(e) => p.setCourseJson(e.target.value)} value={p.courseJson} />
          <Button className="w-fit" onClick={p.importCourse}>Import course</Button>
          {p.courses.length ? (
            p.courses.map((course) => <CourseExport course={course} key={course.id} presenter={p} />)
          ) : (
            <EmptyState text="Create a course before exporting individual course or level data." title="No courses" />
          )}
        </GlassCard.Body>
      </GlassCard>
      <GlassCard>
        <GlassCard.Body className="grid gap-4">
          <h2 className="text-2xl font-black text-rose-100">Danger zone</h2>
          <p className="text-sm text-white/60">This permanently removes all courses, levels, and learning progress.</p>
          <Button className="w-fit" onClick={p.clearAll} tone="danger">Clear all local data</Button>
        </GlassCard.Body>
      </GlassCard>
    </PageShell>
  );
}

function CourseExport({ course, presenter }: { course: ReturnType<typeof useSettingsPagePresenter>["courses"][number]; presenter: ReturnType<typeof useSettingsPagePresenter> }) {
  return (
    <div className={`rounded-2xl p-4 ${liquidGlassInset}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-black">{course.title}</h3>
        <Button onClick={() => presenter.exportCourse(course.id)} tone="soft">Export course JSON</Button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {course.levels.map((level) => (
          <Button key={level.id} onClick={() => presenter.exportLevel(course.id, level.id)} tone="ghost">
            Export {level.title} TSV
          </Button>
        ))}
      </div>
    </div>
  );
}
