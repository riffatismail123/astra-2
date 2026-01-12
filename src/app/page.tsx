import Link from "next/link"
import { cn } from "@/lib/utils"

export default function Page() {
  return (
    <main className="min-h-screen px-6 py-12 flex flex-col items-center">
      
      <h1
        className={cn(
          "scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl mb-4"
        )}
      >
        The Joke Tax Chronicles
      </h1>

      <p className="max-w-2xl text-center text-muted-foreground mb-8">
        Once upon a time, in a kingdom ruled by paperwork and deadlines,
        laughter was taxed and jokes were carefully audited.
      </p>

      <section className="max-w-3xl space-y-4 mb-10">
        <h2 className="scroll-m-20 border-b pb-2 text-3xl text-green-500 font-semibold tracking-tight">
          The People of the Kingdom
        </h2>

        <p>
          The people lived in harmony, paying their joke taxes on time and
          filing punchlines in triplicate. Humor was serious business.
        </p>

        <p>
          Only the bravest comedians dared to challenge the system, risking
          audits and fines for a single laugh.
        </p>
      </section>

      <Link
        href="/people"
        className="rounded-lg bg-black text-white px-6 py-3 hover:bg-black/80 transition"
      >
        Meet the People →
      </Link>

    </main>
  )
}
