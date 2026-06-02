import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Suspense } from "react";
import { swampHop } from "@/components/swamp-hop/swampHopConfig";
import SwampHopComponent from "@/components/swamp-hop/SwampHop";

export async function generateMetadata() {
    return {
        title: swampHop.title,
        description: swampHop.description,
    };
}

const PAD_GUIDE = [
    { name: "Golden Lily", effect: "Strongest bank growth on the path" },
    { name: "Stable Pad", effect: "Safe, steady multiplier" },
    { name: "Wobbly Pad", effect: "Lower multiplier — risky landing" },
    { name: "Murky Edge", effect: "Weakest safe pad" },
    { name: "Croc Snap", effect: "Full bust — you lose your entire bet" },
    {
        name: "Shrine Pad",
        effect: "Opens the Luma Shrine Bonus pick (see below)",
    },
] as const;

const LUMA_GUIDE = [
    {
        name: "Safe Luma",
        effect: "Guaranteed +15% on your current bank",
    },
    {
        name: "Wild Luma",
        effect: "+75% or −15% on your bank (50/50)",
    },
    {
        name: "Ancient Luma",
        effect: "3× bank surge, +40%, or no bonus (20% / 30% / 50%)",
    },
] as const;

const SwampHopPage: React.FC = () => {
    return (
        <div className="w-full max-w-6xl mx-auto">
            <div className="mb-4 sm:mb-6">
                <div className="flex items-center gap-3 mb-3">
                    <Image
                        src="/swamp-hop/card.png"
                        alt=""
                        width={52}
                        height={52}
                        className="rounded-xl ring-2 ring-[#ff6b00]/40 shadow-lg shadow-black/30"
                        priority
                    />
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                            {swampHop.title}
                        </h1>
                        <p className="text-sm text-[#a8c4a0] max-w-2xl mt-1">
                            {swampHop.description}
                        </p>
                    </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0a1412]/70">
                    <details className="group px-4 py-2 sm:px-5 sm:py-2.5">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 py-1 text-xs font-semibold uppercase tracking-wide text-[#6bbf3a] select-none [&::-webkit-details-marker]:hidden">
                            How to play
                            <ChevronDown className="h-4 w-4 shrink-0 text-[#6bbf3a]/80 transition-transform duration-200 group-open:rotate-180" />
                        </summary>
                        <div className="mt-3 mb-2 space-y-4">
                            <ol className="text-sm text-[#c8dcc4] space-y-1.5 list-decimal list-inside">
                                <li>
                                    Place a bet and choose how many hops you
                                    want to attempt (1–15).
                                </li>
                                <li>
                                    Tap{" "}
                                    <strong className="text-white">Hop</strong>{" "}
                                    to jump to the next lily pad. Each safe pad
                                    multiplies your{" "}
                                    <strong className="text-white">bank</strong>.
                                </li>
                                <li>
                                    Tap{" "}
                                    <strong className="text-white">
                                        Cash Out
                                    </strong>{" "}
                                    after your first hop to lock in your bank as
                                    payout.
                                </li>
                                <li>
                                    Only{" "}
                                    <strong className="text-white">
                                        Croc Snap
                                    </strong>{" "}
                                    ends the run with a full loss. Finish every
                                    hop without cashing out for a small treasure
                                    bonus (~6%).
                                </li>
                            </ol>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-[#6bbf3a] mb-2">
                                    Lily pads
                                </p>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-[#c8dcc4]">
                                    {PAD_GUIDE.map((pad) => (
                                        <li key={pad.name}>
                                            <span className="font-semibold text-white">
                                                {pad.name}:
                                            </span>{" "}
                                            {pad.effect}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-[#d4a017] mb-2">
                                    Luma Shrine Bonus
                                </p>
                                <p className="text-sm text-[#c8dcc4] mb-2">
                                    When you land on a Shrine Pad, the run
                                    pauses and you pick one Luma blessing. The
                                    bonus adjusts your bank on top of the Shrine
                                    hop — it{" "}
                                    <strong className="text-white">
                                        never busts your run
                                    </strong>
                                    . After you continue, hop again or cash out
                                    as normal.
                                </p>
                                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-sm text-[#c8dcc4]">
                                    {LUMA_GUIDE.map((luma) => (
                                        <li key={luma.name}>
                                            <span className="font-semibold text-white">
                                                {luma.name}:
                                            </span>{" "}
                                            {luma.effect}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </details>
                </div>
            </div>

            <Suspense
                fallback={
                    <div className="text-white/70">
                        Loading Froglings Swamp Hop...
                    </div>
                }
            >
                <SwampHopComponent game={swampHop} />
            </Suspense>
        </div>
    );
};

export default SwampHopPage;
