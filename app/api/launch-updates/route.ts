import { handleLaunchUpdateSubmission } from "./launch-updates-service";

export async function POST(request: Request) {
  return handleLaunchUpdateSubmission(request);
}
