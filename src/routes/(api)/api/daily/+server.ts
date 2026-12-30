import { OK } from "#lib/server/misc.ts";
import { getDaily } from "#lib/get.remote.ts";
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = async () => {
    return OK(await getDaily());
};
