import { adminPb } from "#lib/server/adminPocketbase.ts";
import { isAdmin } from "#lib/misc.ts";
import { DENIED } from "#lib/server/misc.ts";
import type { Report } from "#lib/types.ts";
import type { Actions, PageServerLoad } from "./$types";

export const load = (async () => {
    const reports = await adminPb.collection<Report>("5beam_reports").getFullList({
        sort: "-created",
        filter: "resolved = false"
    });

    return { reports };
}) satisfies PageServerLoad;

export const actions = {
    resolve: async ({ request, locals }) => {
        if (!isAdmin(locals.user)) return DENIED();

        const formData = await request.formData();
        const reportId = formData.get("reportId") as string;
        await adminPb.collection("5beam_reports").update(reportId, { resolved: true });
    },
    // TODO: Only works for levels currently
    delete: async ({ request, locals }) => {
        if (!isAdmin(locals.user)) return DENIED();

        const formData = await request.formData();
        const kindId = formData.get("kindId") as string;
        const reportId = formData.get("reportId") as string;
        await adminPb.collection("5beam_levels").delete(kindId);
        await adminPb.collection("5beam_reports").update(reportId, { resolved: true });
    }
} satisfies Actions;
