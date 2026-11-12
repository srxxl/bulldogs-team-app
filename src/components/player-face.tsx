import { cn } from "@/lib/cn";
import { Avatar } from "./avatar";

/**
 * A player's face as it looks on the team board: a light blue (powder) disc with navy initials (or their photo), ringed in white,
 * with their guernsey number in red over the bottom edge. Pass the number only where it helps find the player, as on a
 * team sheet (the board, the voting grid); in lists you read by name, leave it off so red stays the one accent.
 */
export function PlayerFace({
  name,
  image,
  number,
  size,
  className,
}: {
  name: string;
  image?: string | null;
  number?: number | null;
  /** Pixels across. The number scales with it. */
  size: number;
  className?: string;
}) {
  const numberPx = Math.round(size * 0.25 + 6);
  return (
    <span className={cn("board-face relative inline-grid shrink-0", className)}>
      <Avatar name={name} src={image} size={size} className="bg-powder text-navy ring-2 ring-white" />
      {number != null && (
        <span
          className="board-number"
          style={{
            fontSize: numberPx,
            bottom: -numberPx * 0.5,
            WebkitTextStrokeWidth: Math.max(2, numberPx / 5.5),
          }}
        >
          {number}
        </span>
      )}
    </span>
  );
}
