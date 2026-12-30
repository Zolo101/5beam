import { getLevelById, getLevelpackById, getUserById } from "#lib/get.remote.ts";
import type { PageServerLoad } from "./$types";

export const load = (async () => {
    const level = await getLevelById("1fck6fch07q3m0i");
    const levelpack = await getLevelpackById("najny189ht21n9z");
    const exampleUser = await getUserById("m44nvxs3tjoqor0");
    return { level, levelpack, exampleUser };
}) satisfies PageServerLoad;
