import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/back-button";
import { Morph, morphName } from "@/components/morph";
import { isGameTile } from "@/lib/game-phase";
import { loadEvent } from "../../../_event/load-event";
import { tilePage } from "../../../_event/sections";

export async function generateMetadata({ params }: PageProps<"/fixture/[id]/[tile]">): Promise<Metadata> {
  const { id, tile } = await params;
  const data = isGameTile(tile) ? await loadEvent(id) : null;
  if (!data || !isGameTile(tile)) return { title: "Game" };
  return { title: `${tilePage(tile, data).title}, ${data.ev.title}` };
}

/** One part of a game (who's in, the team, notes...): its tile on the game page grown into a page of its own. */
export default async function GameTilePage({ params }: PageProps<"/fixture/[id]/[tile]">) {
  const { id, tile } = await params;
  if (!isGameTile(tile)) notFound();
  const data = await loadEvent(id);
  if (!data?.isGame) notFound();
  const page = tilePage(tile, data);

  return (
    <>
      {/* the title on the page, like the Fitness hub's, with the way back beside it */}
      <header className="mb-6 flex items-center gap-3 md:mb-8">
        {/* back to this tile on the game page, not the top of it */}
        <BackButton
          href={`/fixture/${id}#${morphName.gameTile(id, tile)}`}
          to={data.ev.title}
          className="bg-white text-navy hover:bg-mist"
        />
        <h1 className="min-w-0 flex-1 text-6xl leading-[0.85] font-black text-red md:text-8xl">{page.title}</h1>
        {page.action}
      </header>
      {/* the tile on the game page grows into this card */}
      <Morph name={morphName.gameTile(id, tile)}>
        <section className="rounded-[28px] bg-white p-5 md:p-7">{page.body}</section>
      </Morph>
    </>
  );
}
