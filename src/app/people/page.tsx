import Link from "next/link"
import { cn } from "@/lib/utils"

export default function PeoplePage() {
  return (
    <main className="min-h-screen px-6 py-12 max-w-4xl mx-auto">
      
      <h1
        className={cn(
          "scroll-m-20 text-4xl text-green-500 font-bold tracking-tight mb-6"
        )}
      >
        The People of the Kingdom
      </h1>

      <p className="mb-6 text-muted-foreground">
        These are the citizens who lived under the rule of the Joke Tax.
        Each one had a story, and every story had a punchline.
      </p>

      <ul className="list-disc pl-6 space-y-2 mb-10">
        <li>The Accountant – counted laughs before they escaped</li>
        <li>The Bard – licensed joke distributor</li>
        <li>The Rebel Comic – told jokes off the record</li>
        <li>The King – laughed last, always</li>
      </ul>

      <Link
        href="/"
        className="inline-block rounded-lg border px-6 py-3 hover:bg-muted transition"
      >
        ← Back to Home
      </Link>

    </main>
  )
}
