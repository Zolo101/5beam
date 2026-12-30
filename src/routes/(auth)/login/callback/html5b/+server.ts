import { redirect, type RequestHandler } from "@sveltejs/kit";
import { redirectURL_html5b } from "#lib/misc.ts";
import { createObjectSchema, parseFromUrlSearchParams } from "#lib/parse.ts";
import type { DiscordMeta, PocketbaseUser } from "#lib/types.ts";
import { html5bAuthRedirects } from "#lib/server/html5bAuth.ts";

const schema = createObjectSchema("code");
export const GET: RequestHandler = async ({ cookies, locals, url }) => {
    const { code } = parseFromUrlSearchParams(schema, url);
    const codeVerifier = cookies.get("discord_code_verifier");
    if (!codeVerifier) return redirect(308, "/");

    const { record, token } = (await locals.pb
        .collection("5beam_users")
        .authWithOAuth2Code("discord", code, codeVerifier, redirectURL_html5b)) as {
        meta: DiscordMeta;
        record: PocketbaseUser;
        token: string;
    };

    cookies.delete("discord_code_verifier", { path: "/" });
    const client = cookies.get("html5b_auth_client");
    cookies.delete("html5b_auth_client", { path: "/login/callback/html5b" });

    // big thanks to advertisers for ruining third party cookies

    const fivebeam_auth = encodeURIComponent(JSON.stringify({ record, token }));
    const returnURL = html5bAuthRedirects[client === "tylerosc" ? "tylerosc" : "coppersalts"];

    return new Response("", {
        status: 302,
        headers: {
            location: `${returnURL}?5beam_auth=${fivebeam_auth}`
            // location: `http://127.0.0.1:8080/authredirect.html?5beam_auth=${fivebeam_auth}`
        }
    });
};
