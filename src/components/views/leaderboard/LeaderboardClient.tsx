import { PlaceHolderEmpytList } from "../../place-holder/EmptyNovels";
import { Leaderboard } from "./Leaderboard";
import { LeaderboardShortNovelResponse } from "@/src/lib/dtos/leaderboard-short-novels-dto";
import { SessionProps } from "@/src/types";
type Props = SessionProps & {
  novels: LeaderboardShortNovelResponse[];
};

const LeaderboardClient = ({ novels, session }: Props) => {
  return (
    <div className="mx-auto w-full  flex flex-col min-h-screen justify-between">
      {novels.length > 0 ? (
        <Leaderboard novels={novels} />
      ) : (
        <PlaceHolderEmpytList
          title="Leaderboard Novels not Set"
          description="Please Set the Leaderboards for short novels to see the leaderboard"
        />
      )}
    </div>
  );
};

export default LeaderboardClient;
