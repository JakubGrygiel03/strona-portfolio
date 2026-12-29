import Link from "next/link";
import { reveal } from "@/lib/reveal";

export function ProcessTeaser() {
  return (
    <section className="bg-obsidian py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 sm:flex-row sm:items-end sm:justify-between" {...reveal()}>
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cobalt">Współpraca</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-heading sm:text-4xl">
            Przejrzysty proces. Oglądasz stronę na żywo, zanim podepniemy domenę.
          </h2>
          <p className="mt-4 text-base leading-7 text-body">
            Cztery kroki. Wiesz dokładnie, za co płacisz — bez niespodzianek w trakcie.
          </p>
        </div>
        <Link
          href="/jak-pracuje"
          className="inline-flex min-h-11 w-fit items-center rounded-xl bg-cobalt px-5 text-sm font-medium text-on-accent transition-transform duration-200 hover:bg-cobalt-glow active:scale-95"
        >
          Jak pracuję
        </Link>
      </div>
    </section>
  );
}
