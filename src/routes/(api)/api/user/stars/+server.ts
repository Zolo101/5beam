import type { RequestHandler } from "@sveltejs/kit";
import { getUserAllStarredItems } from "#lib/get.remote.ts";
import { MY_BAD, BAD, OK } from "#lib/server/misc.ts";
import { createObjectSchema, parseFromUrlSearchParams } from "#lib/parse.ts";

const schema = createObjectSchema("id", "type");
export const GET: RequestHandler = async ({ url }) => {
    try {
        const { id, type } = parseFromUrlSearchParams(schema, url);

        try {
            return OK(await getUserAllStarredItems({ id, type }));
        } catch {
            return MY_BAD();
        }
    } catch {
        return BAD();
    }
};
