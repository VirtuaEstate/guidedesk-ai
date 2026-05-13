import Link from "next/link";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center bg-[#f7f4ee] px-6 py-16 text-[#17201c]">
      <section className="mx-auto w-full max-w-xl space-y-6">
        <Link href="/" className="text-sm font-medium text-[#4d5a52]">
          Torna alla home
        </Link>
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#6d756f]">
            Beta privata
          </p>
          <h1 className="text-4xl font-semibold leading-tight">
            Signup GuideDesk AI
          </h1>
          <p className="text-lg leading-8 text-[#4d5a52]">
            Qui collegheremo il flusso di registrazione e raccolta lead per i
            primi utenti dell&apos;MVP.
          </p>
        </div>
      </section>
    </main>
  );
}
