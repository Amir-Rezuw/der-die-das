import { Button } from "@/shared/components/Button/Button";
import { GlassCard } from "@/shared/components/GlassCard/GlassCard";
import { StatCard } from "@/shared/components/StatCard/StatCard";
import { TextArea, TextInput } from "@/shared/components/TextInput/TextInput";
import type { useCoursesPagePresenter } from "./useCoursesPagePresenter";

type Item = ReturnType<typeof useCoursesPagePresenter>["courseCards"][number];
type Presenter = ReturnType<typeof useCoursesPagePresenter>;

export function CourseSummary({ item, presenter }: { item: Item; presenter: Presenter }) {
  if (item.editing) {
    return (
      <form className="grid gap-4" onSubmit={(e) => presenter.updateCourse(e, item.course.id)}>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="Title" name="title" defaultValue={item.course.title} required />
          <TextArea label="Description" name="description" defaultValue={item.course.description} />
        </div>
        <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
          <Button type="submit">Save</Button>
          <Button tone="ghost" onClick={() => presenter.setEditingId(null)} type="button">Cancel</Button>
        </div>
      </form>
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{item.course.title}</h2>
          <p className="mt-1 max-w-2xl text-white/65">{item.course.description || "No description yet."}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button href={item.href}>Open</Button>
          <Button href={item.learnHref} tone="soft">Practice</Button>
          <Button href={item.reviewHref} tone="soft">Review</Button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <StatCard label="Words" value={item.stats.total} />
        <StatCard label="Learned" value={item.stats.learned} />
        <StatCard label="Due" value={item.stats.due} accent="text-gold-200" />
        <StatCard label="Mastered" value={item.stats.mastered} accent="text-violet-200" />
        <StatCard label="Accuracy" value={item.stats.accuracyLabel} />
      </div>
      <div className="flex gap-2 border-t border-white/10 pt-4">
        <Button tone="ghost" onClick={() => presenter.setEditingId(item.course.id)}>Edit</Button>
        <Button tone="danger" onClick={() => presenter.deleteCourse(item.course.id)}>Delete</Button>
      </div>
    </>
  );
}

export function CourseCard({ item, presenter }: { item: Item; presenter: Presenter }) {
  return (
    <GlassCard>
      <GlassCard.Body className="grid gap-5">
        <CourseSummary item={item} presenter={presenter} />
      </GlassCard.Body>
    </GlassCard>
  );
}
