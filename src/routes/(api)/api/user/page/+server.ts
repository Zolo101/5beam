import type { RequestHandler } from "@sveltejs/kit";
import { getUserLevelpacks, getUserLevels } from "#lib/get.remote.ts";
import { MY_BAD, BAD, OK } from "#lib/server/misc.ts";
import { createObjectSchema, parseFromUrlSearchParams } from "#lib/parse.ts";

const schema = createObjectSchema("id", "page", "type", "sort", "featured", "mod", "amount");
export const GET: RequestHandler = async ({ url }) => {
    try {
        const { id, page, type, sort, featured, mod, amount } = parseFromUrlSearchParams(
            schema,
            url
        );

        try {
            const getFunc = type ? getUserLevelpacks : getUserLevels;
            return OK(await getFunc({ id, page, sortCode: sort, featured, amount, mod }));
        } catch {
            return MY_BAD();
        }
    } catch {
        return BAD();
    }
};
