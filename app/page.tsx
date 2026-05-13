import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center bg-[#f7f4ee] px-6 py-16 text-[#17201c]">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#6d756f]">
          GuideDesk AI
        </p>
        <div className="max-w-3xl space-y-6">
          <h1 className="text-5xl font-semibold leading-tight sm:text-6xl">
            Il desk operativo AI per trasformare richieste in azioni guidate.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-[#4d5a52]">
            Un MVP essenziale per validare onboarding, raccolta bisogni e
            flussi guidati con assistenza AI.
          </p>
        </div>
        <div>
          <Link
            href="/signup"
            className="inline-flex h-12 items-center justify-center rounded-md bg-[#20362d] px-6 text-sm font-semibold text-white transition hover:bg-[#2c4a3e] focus:outline-none focus:ring-2 focus:ring-[#20362d] focus:ring-offset-2"
          >
            Entra nella beta
          </Link>
        </div>
      </section>
    </main>
  );
}
