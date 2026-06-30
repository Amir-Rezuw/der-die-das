# AGENTS.md

# Project Rules for `der-die-das`

These rules are mandatory for every code change in this repository.

## 1. Project Stack

This project uses:

* Next.js 16
* React 19
* TypeScript
* Bun
* Tailwind CSS
* App Router
* localStorage for v1 persistence

Do not replace the stack.

Never use:

* npm
* pnpm
* yarn
* Vite
* Pages Router

Use Bun only:

```bash
bun install
bun add <package>
bun dev
bun run lint
bun run build
```

Only add new dependencies when absolutely necessary.

---

## 2. Product Goal

This app is a Memrise Community-style learning app for German noun articles.

The learner sees a German noun and must choose the correct article.

Example:

```text
Question: Kurs
Options: der / die / das
Correct: der
```

The learner answers the article only.

Never make the learner answer the full noun phrase.

---

## 3. Critical Quiz Rules

These rules must never be broken.

Answer options must always be exactly:

```ts
["der", "die", "das"]
```

Rules:

* Always show only the noun as the question.
* Always show exactly three answer buttons.
* Options must be `der`, `die`, and `das`.
* Shuffle option order every question.
* Never generate duplicate options.
* Never use nouns as answer options.
* Never show answers like `der Kurs` or `die Stunde`.
* Correct answer must come from the card data.
* Invalid articles must be rejected.

Allowed articles:

```ts
type Article = "der" | "die" | "das";
```

---

## 4. Architecture Rules

Use strict Presenter/Container Pattern.

`.tsx` files are view files only.

Allowed inside `.tsx` files:

* JSX/TSX
* Tailwind class names
* Rendering props
* Calling a sibling presenter hook
* Mapping already-prepared view models

Forbidden inside `.tsx` files:

* business logic
* calculations
* parsing
* validation
* answer checking
* review scheduling
* localStorage access
* data fetching
* complex derived state
* side effects

Every `.tsx` file that needs logic must have a sibling presenter hook.

Example:

```text
CourseDetailPage.tsx
useCourseDetailPagePresenter.ts
```

All logic must live in:

* hooks
* services
* repositories
* utilities
* factories
* guards

---

## 5. File Size Rule

Every file must be maximum 150 lines.

If a file gets close to 150 lines, split it.

Do not create:

* giant components
* giant hooks
* giant services
* giant utility files

Prefer small focused files.

---

## 6. Code Quality Rules

Follow:

* DRY
* SOLID
* SRP
* OCP
* ISP
* DIP

Rules:

* No duplicated logic.
* No duplicated long Tailwind class structures.
* Extract reusable UI.
* Extract reusable logic.
* Prefer pure functions.
* Keep types strict.
* Avoid `any`.
* Use meaningful names.
* Avoid comments unless explaining a non-obvious decision.

---

## 7. localStorage Rules

Use localStorage only through abstractions.

Never access localStorage inside `.tsx`.

Create and use:

```ts
interface StorageService {
  getItem<T>(key: string): T | null;
  setItem<T>(key: string, value: T): void;
  removeItem(key: string): void;
}
```

Also use a repository abstraction for courses.

Requirements:

* protect against invalid JSON
* protect against empty storage
* protect against corrupted storage
* avoid hydration issues
* read client data only after client is ready
* app must not crash on bad localStorage data

---

## 8. Data Model Rules

Use these core types or close equivalents:

```ts
export type Article = "der" | "die" | "das";

export type CardStats = {
  timesSeen: number;
  timesCorrect: number;
  timesWrong: number;
  streak: number;
  mastered: boolean;
  lastSeenAt?: string;
  nextReviewAt?: string;
};

export type Card = {
  id: string;
  noun: string;
  article: Article;
  meaning?: string;
  createdAt: string;
  updatedAt: string;
  stats: CardStats;
};

export type Level = {
  id: string;
  title: string;
  description?: string;
  cards: Card[];
  createdAt: string;
  updatedAt: string;
};

export type Course = {
  id: string;
  title: string;
  description?: string;
  levels: Level[];
  createdAt: string;
  updatedAt: string;
};
```

---

## 9. Bulk Import Rules

Bulk import must support both formats:

```text
der	Kurs
die	Stunde
das	Kind
```

and:

```text
Kurs	der
Stunde	die
Kind	das
```

Parser requirements:

* support tab delimiter
* support comma delimiter
* trim whitespace
* ignore empty lines
* normalize articles to lowercase
* detect which column is the article
* reject invalid articles
* reject empty nouns
* detect duplicate nouns inside the level
* detect duplicate nouns inside pasted input
* show preview before import
* never crash on malformed input

---

## 10. Review Algorithm Rules

Use this simple spaced repetition system:

* New card starts as unlearned.
* Correct answer increases streak.
* Wrong answer resets streak.
* If streak >= 3, mark as mastered.

Set `nextReviewAt`:

* correct streak 1: +10 minutes
* correct streak 2: +1 day
* correct streak 3: +3 days
* mastered: +7 days
* wrong: +2 minutes

A card is due when:

```ts
!nextReviewAt || nextReviewAt <= now
```

---

## 11. Learning Session Rules

Learning session must support:

* one noun at a time
* three article options
* shuffled answer order
* progress bar
* points
* streak
* correct/wrong feedback
* “I don’t know” button
* result screen

Keyboard shortcuts:

* `1` = first option
* `2` = second option
* `3` = third option
* `Enter` = next after answer
* `Space` = next after answer

The session must work with:

* zero cards
* one card
* many cards

Zero cards must show an empty state, not crash.

---

## 12. Practice Modes

Support:

* Learn New Words
* Review Due Words
* Practice Whole Level
* Practice Whole Course

Rules:

* Learn New Words uses cards with `timesSeen === 0`.
* Review Due Words uses due cards only.
* Whole Level uses all level cards.
* Whole Course uses all cards from all course levels.
* Empty modes must show friendly empty states.

---

## 13. UI Rules

Use Tailwind CSS.

Design direction:

* fantasy
* playful
* polished
* modern
* glassmorphism
* responsive
* smooth transitions
* not childish
* not boring admin UI

Use this palette:

```css
:root {
  --color-bg: #111827;
  --color-purple: #7C3AED;
  --color-violet: #A78BFA;
  --color-mint: #5EEAD4;
  --color-gold: #FBBF24;
  --color-rose: #FB7185;
  --color-glass: rgba(255,255,255,0.12);
  --color-glass-border: rgba(255,255,255,0.22);
}
```

Use:

* blurred glass cards
* semi-transparent panels
* soft borders
* gradients
* glowing buttons
* rounded corners
* hover states
* active states
* magical empty states

Avoid duplicated long class strings.

Extract components like:

* `Button`
* `GlassCard`
* `Modal`
* `ProgressBar`
* `StatCard`
* `EmptyState`
* `TextInput`

---

## 14. Compound Component Rules

Use Compound Components Pattern for complex UI.

Good examples:

```tsx
<Modal>
  <Modal.Header />
  <Modal.Body />
  <Modal.Footer />
</Modal>
```

Use this for:

* Modal
* Tabs
* Form
* GlassCard
* StatCard

---

## 15. Route Rules

Use Next.js App Router.

Route files must only compose page components.

Do not put business logic in route files.

Suggested routes:

```text
src/app/
  page.tsx
  courses/
    page.tsx
  courses/[courseId]/
    page.tsx
  courses/[courseId]/learn/
    page.tsx
  courses/[courseId]/levels/[levelId]/
    page.tsx
  courses/[courseId]/levels/[levelId]/learn/
    page.tsx
  settings/
    page.tsx
```

---

## 16. Data Management Rules

Settings page must support:

* export full app data as JSON
* import full app data from JSON
* export one course as JSON
* import one course from JSON
* export one level as TSV
* clear all local data with confirmation

Import rules:

* validate JSON shape before saving
* reject invalid data
* show helpful errors
* never overwrite existing data without confirmation
* never crash on malformed JSON

---

## 17. Bug Prevention Checklist

Before finishing, verify:

App startup:

* works with empty localStorage
* works with valid localStorage
* works with invalid localStorage
* no hydration errors
* works after refresh

Courses:

* create works
* edit works
* delete works
* empty state works
* stats update after learning

Levels:

* create works
* edit works
* delete works
* reorder works
* empty state works

Cards:

* manual create works
* edit works
* delete works
* invalid article rejected
* empty noun rejected
* duplicate noun detected

Bulk import:

* tab import works
* comma import works
* article/noun order works
* noun/article order works
* invalid rows do not crash
* duplicate rows are shown
* preview is accurate
* only valid rows are imported

Learning:

* zero cards does not crash
* one card works
* many cards work
* options are always `der`, `die`, `das`
* options are never duplicated
* correct answer works
* wrong answer works
* “I don’t know” works
* keyboard shortcuts work
* result screen is accurate
* stats persist after refresh

Review:

* correct answer updates streak
* wrong answer resets streak
* mastered after streak >= 3
* `nextReviewAt` is correct
* due review count is correct

Responsive UI:

* desktop works
* tablet works
* mobile works
* modals fit small screens
* no major layout overflow

---

## 18. Quality Gates

Before marking the task complete, run:

```bash
bun run lint
bun run build
```

Fix all lint errors.
Fix all build errors.

Also verify:

* every file is under 150 lines
* `.tsx` files have no business logic
* no localStorage access inside `.tsx`
* quiz options are always exactly `der`, `die`, `das`
* duplicate answer options cannot appear

Only finish when lint and build pass.

---

## 19. Final Response Requirements

When done, report:

* what was built
* files/folders changed
* commands run
* whether lint passed
* whether build passed
* known remaining minor issues
* how to run locally
