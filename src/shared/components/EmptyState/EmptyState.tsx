import { Button } from "../Button/Button";
import { SparkleIcon } from "../icons/SparkleIcon";
import { liquidGlass, liquidGlassShine } from "@/shared/styles/liquidGlass.classes";

type Props = { title: string; text: string; actionLabel?: string; onAction?: () => void };

export function EmptyState({ title, text, actionLabel, onAction }: Props) {
  return (
    <div className={`relative grid place-items-center rounded-[1.75rem] border border-dashed border-white/25 px-6 py-14 text-center sm:py-16 ${liquidGlass}`}>
      <div aria-hidden className={liquidGlassShine} />
      <div className="relative z-[1]">
        <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full border border-violet-200/25 bg-gradient-to-br from-violet-500/35 to-mint-300/15 text-violet-100 shadow-[0_10px_30px_rgba(124,58,237,0.28),inset_0_1px_0_rgba(255,255,255,0.3)]">
          <SparkleIcon className="size-7" />
        </div>
        <h3 className="text-xl font-black sm:text-2xl">{title}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/65 sm:text-base">{text}</p>
        {actionLabel ? <Button className="mt-6" onClick={onAction}>{actionLabel}</Button> : null}
      </div>
    </div>
  );
}
