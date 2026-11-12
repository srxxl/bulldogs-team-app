import { FIELD_SLOTS, sideways } from "@/lib/positions";
import { GROUND_LABEL_ROOM, GROUND_M, GroundLines } from "./ground-lines";

const W = GROUND_M.width;
const H = GROUND_M.height;
const SIDE = GROUND_LABEL_ROOM;
const PAD = 4;

/** A player on the mini ground: their initials, and their guernsey number if they have one. */
export type MiniPlayer = { initials: string; number: number | null };

/**
 * The team board in miniature, styled like the big board: the whiteboard ground (GroundLines) with a powder face per
 * picked position, white-ringed, with the player's initials and their guernsey number in red over the bottom edge.
 * Your spot gets a red ring round it. Empty spots are dashed rings.
 */
export function MiniGround({
  id,
  players,
  mine,
  className,
}: {
  /** Unique on the page: names the ground's clip. */
  id: string;
  /** By slot id, for the spots with someone in them. */
  players: Record<string, MiniPlayer>;
  /** Your slot, if you're on the ground. */
  mine?: string;
  className?: string;
}) {
  const at = (s: { x: number; y: number }) => {
    const p = sideways(s);
    return { cx: p.x * W, cy: p.y * H };
  };
  // about the size of a face on the big board, against the same ground
  const r = 7.6;
  return (
    <svg viewBox={`${-SIDE} ${-PAD} ${W + SIDE * 2} ${H + PAD * 2}`} className={className} aria-hidden>
      <GroundLines id={id} />
      {FIELD_SLOTS.map((s) => {
        const { cx, cy } = at(s);
        const player = players[s.id];
        if (!player)
          return (
            <circle
              key={s.id}
              cx={cx}
              cy={cy}
              r={r - 1}
              fill="none"
              className="stroke-navy/40"
              strokeWidth={1}
              strokeDasharray="2 1.6"
            />
          );
        return (
          <g key={s.id}>
            {s.id === mine && <circle cx={cx} cy={cy} r={r + 2} fill="none" className="stroke-red" strokeWidth={1.6} />}
            <circle cx={cx} cy={cy} r={r} className="fill-powder stroke-white" strokeWidth={1.2} />
            <text
              x={cx}
              y={cy + 2.2}
              textAnchor="middle"
              className="fill-navy"
              style={{ font: "800 6.6px var(--font-display)" }}
            >
              {player.initials}
            </text>
            {player.number != null && (
              <text
                x={cx}
                y={cy + r + 2.4}
                textAnchor="middle"
                className="fill-red stroke-white"
                strokeWidth={1.6}
                paintOrder="stroke fill"
                style={{ font: "900 6.4px var(--font-display)" }}
              >
                {player.number}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
