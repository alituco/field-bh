import { handleGames } from "./games-service";

export async function GET(request: Request) {
  return handleGames(request);
}
