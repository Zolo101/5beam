import type { RequestHandler } from "@sveltejs/kit";
import { getLevelpacks, getLevels } from "#lib/get.remote.ts";
import { MY_BAD, BAD, OK } from "#lib/server/misc.ts";
import { createObjectSchema, parseFromUrlSearchParams } from "#lib/parse.ts";

const schema = createObjectSchema("page", "type", "sort", "featured", "mod", "amount");
export const GET: RequestHandler = async ({ url }) => {
    try {
        const { page, type, sort, featured, mod, amount } = parseFromUrlSearchParams(schema, url);
        try {
            const getFunc = type === 0 ? getLevels : getLevelpacks;
            return OK(await getFunc({ page, sortCode: sort, featured, mod, amount }));
        } catch {
            return MY_BAD();
        }
    } catch {
        return BAD();
    }
};
