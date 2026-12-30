import type { PageServerLoad } from "./$types";
import { getUserById } from "#lib/get.remote.ts";
import { redirect } from "@sveltejs/kit";

export const load = (async ({ locals }) => {
    if (!locals.user) redirect(302, "/");
    const dbUser = await getUserById(locals.user.record.id);

    const url = dbUser ? `/user/${dbUser.id}` : `/`;
    throw redirect(302, url);
}) satisfies PageServerLoad;
