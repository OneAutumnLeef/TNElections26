import Link from "next/link";
import { BY_ELECTIONS, type ByElection } from "@/data/by-elections";
import { CONSTITUENCY_BY_ID, constituencySlug } from "@/data/constituencies";
import { partyColor } from "@/data/parties";
import { partyToAlliance } from "@/data/aggregate";
import { AllianceTag } from "@/components/data-display/AllianceTag";

const num = (n: number) => n.toLocaleString("en-IN");
const day = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** The by-election result for one seat, shown above its May 2026 result. */
export function ByElectionCard({ result }: { result: ByElection }) {
  const [winner, runnerUp] = result.candidates;
  const top = result.candidates.slice(0, 5);
  const rest = result.candidates.slice(5);
  const row = (c: ByElection["candidates"][number], i: number) => {
    const pct = (c.votes / result.totalVotes) * 100;
    return (
      <li key={`${c.name}-${i}`} className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-2.5 sm:grid-cols-[1fr_120px_90px]">
        <div className="min-w-0">
          <div className="truncate text-sm font-medium">{c.name}</div>
          <div className="text-[11px] font-medium" style={{ color: partyColor(c.party) }}>{c.party}</div>
        </div>
        <div className="relative hidden h-2 overflow-hidden rounded-sm bg-(--bg-overlay) sm:block">
          <div className="absolute inset-y-0 left-0" style={{ width: `${pct}%`, backgroundColor: partyColor(c.party) }} />
        </div>
        <div className="text-right text-sm tabular">
          {num(c.votes)}
          <div className="text-[10px] text-(--text-subtle)">{pct.toFixed(1)}%</div>
        </div>
      </li>
    );
  };

  return (
    <section className="card relative overflow-hidden" aria-labelledby="by-election">
      <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: partyColor(winner.party) }} />
      <div className="flex flex-wrap items-end justify-between gap-4 px-5 pb-4 pt-5 sm:px-7">
        <div>
          <h2 id="by-election" className="text-base font-semibold">By-election, October 2026</h2>
          <p className="mt-1 text-xs text-(--text-muted)">
            Polled {day(result.polledOn)}, counted {day(result.countedOn)}. This is the latest result for this seat.
          </p>
        </div>
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold" style={{ color: partyColor(winner.party) }}>{winner.party}</span>
            <AllianceTag id={partyToAlliance(winner.party)} size="sm" />
          </div>
          <div className="text-sm font-medium">{winner.name}</div>
          <div className="text-xs text-(--text-muted) tabular">Won by {num(winner.votes - runnerUp.votes)} votes</div>
        </div>
      </div>
      <ul className="divide-y divide-(--border) border-t border-(--border)">{top.map(row)}</ul>
      <details className="border-t border-(--border)">
        <summary className="cursor-pointer px-4 py-2.5 text-xs text-(--text-muted) hover:text-(--text)">
          Show the other {rest.length} lines, including NOTA
        </summary>
        <ul className="divide-y divide-(--border) border-t border-(--border)">{rest.map((c, i) => row(c, i + 5))}</ul>
      </details>
      <p className="border-t border-(--border) px-4 py-2.5 text-[11px] text-(--text-subtle)">
        {num(result.totalVotes)} votes counted. Source:{" "}
        <a href={result.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-(--text)">
          Election Commission of India
        </a>
      </p>
    </section>
  );
}

/** Says which count the totals are from, and links to the seats polled again since. */
export function ByElectionNote() {
  return (
    <p className="card px-4 py-3 text-xs leading-relaxed text-(--text-muted)">
      Totals on this site are from the general election counted on 4 May 2026. By-elections were held in October 2026 in{" "}
      {BY_ELECTIONS.map((b, i) => {
        const c = CONSTITUENCY_BY_ID[b.acNo];
        return (
          <span key={b.acNo}>
            {i > 0 && " and "}
            <Link href={`/constituency/${constituencySlug(c.name)}`} className="font-medium text-(--text) underline underline-offset-2">
              {c.name}
            </Link>{" "}
            (won by {b.candidates[0].party})
          </span>
        );
      })}
      .
    </p>
  );
}
