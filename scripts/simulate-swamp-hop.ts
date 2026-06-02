/**
 * Monte Carlo RTP check for Swamp Hop balance.
 * Run: npx tsx scripts/simulate-swamp-hop.ts
 */
import { randomBytes } from "../lib/games";
import { bytesToHex, Hex } from "viem";
import {
    swampHop,
    APPROX_HOUSE_EDGE_PERCENT,
    LumaChoiceId,
} from "../components/swamp-hop/swampHopConfig";
import {
    applyHopToBank,
    applyLumaBonusToBank,
    applyTreasureBonus,
    precomputeHopSequence,
    resolveLumaBonusOutcome,
} from "../components/swamp-hop/swampHopLogic";

const RUNS = 100_000;
const BET = 10;
const MAX_HOPS = 10;

type Strategy = "cashout_1" | "cashout_3" | "max_hops";
type LumaStrategy = LumaChoiceId;

function applyShrineLumaBonus(
    bank: number,
    gameId: bigint,
    userRandomWord: Hex,
    hopIndex: number,
    lumaChoice: LumaStrategy
): number {
    const result = resolveLumaBonusOutcome(
        gameId,
        userRandomWord,
        hopIndex,
        lumaChoice
    );
    return applyLumaBonusToBank(bank, result.factor, BET);
}

function simulateRun(
    strategy: Strategy,
    lumaChoice: LumaStrategy,
    gameId: bigint,
    userRandomWord: Hex
): number {
    const sequence = precomputeHopSequence(
        swampHop.payouts,
        gameId,
        userRandomWord,
        MAX_HOPS
    );

    let bank = BET;
    let cashOutAfter = MAX_HOPS;

    if (strategy === "cashout_1") {
        cashOutAfter = 1;
    } else if (strategy === "cashout_3") {
        cashOutAfter = 3;
    }

    for (let i = 0; i < MAX_HOPS; i++) {
        const hop = sequence[i];
        if (hop.isCroc) {
            return 0;
        }

        bank = applyHopToBank(bank, BET, hop);

        if (hop.isShrine) {
            bank = applyShrineLumaBonus(
                bank,
                gameId,
                userRandomWord,
                hop.hopIndex,
                lumaChoice
            );
        }

        if (i + 1 === cashOutAfter) {
            return bank;
        }
    }

    return applyTreasureBonus(bank);
}

function runStrategy(strategy: Strategy, lumaChoice: LumaStrategy): void {
    let totalPayout = 0;
    let busts = 0;
    let sessionWins = 0;

    for (let i = 0; i < RUNS; i++) {
        const gameId = BigInt(bytesToHex(new Uint8Array(randomBytes(32))));
        const userRandomWord = bytesToHex(new Uint8Array(randomBytes(32))) as Hex;
        const payout = simulateRun(strategy, lumaChoice, gameId, userRandomWord);
        totalPayout += payout;
        if (payout === 0) {
            busts += 1;
        }
        if (payout > BET) {
            sessionWins += 1;
        }
    }

    const rtp = (totalPayout / (RUNS * BET)) * 100;
    const bustRate = (busts / RUNS) * 100;
    const winRate = (sessionWins / RUNS) * 100;
    const tag = `${strategy}_${lumaChoice}`;

    console.log(
        `${tag.padEnd(18)} RTP: ${rtp.toFixed(2)}%  bust: ${bustRate.toFixed(1)}%  win: ${winRate.toFixed(1)}%  avg: ${(totalPayout / RUNS).toFixed(2)} APE`
    );
}

console.log(
    `Swamp Hop simulation (${RUNS.toLocaleString()} runs, bet ${BET} APE, max ${MAX_HOPS} hops, Luma on Shrine)`
);
console.log(`Configured approximate house edge: ~${APPROX_HOUSE_EDGE_PERCENT}%`);
console.log("---");
for (const s of ["cashout_1", "cashout_3", "max_hops"] as Strategy[]) {
    runStrategy(s, "safe");
}
console.log("--- (Ancient Luma upper bound)");
for (const s of ["cashout_1", "cashout_3", "max_hops"] as Strategy[]) {
    runStrategy(s, "ancient");
}
