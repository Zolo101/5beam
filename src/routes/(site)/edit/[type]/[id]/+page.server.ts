import { getLevelById, getLevelpackByIdWithLevels } from "#lib/get.remote.ts";
import type { PageServerLoad } from "./$types";

export const load = (async ({ params }) => {
    const { type, id } = params;
    switch (type) {
        case "level": {
            const level = await getLevelById(id);
            return { thing: { type: "level" as const, item: level } };
        }

        case "levelpack": {
            const levelpack = await getLevelpackByIdWithLevels(id);
            return { thing: { type: "levelpack" as const, item: levelpack } };
        }

        // case "playlist": {
        //     const level = await getLevelById(id);
        //     return { type: "level", item: level };
        // }

        default:
            throw new Error("Invalid type");
    }
}) satisfies PageServerLoad;
