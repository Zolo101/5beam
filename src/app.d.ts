// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
// and what to do when importing types

// https://github.com/sveltejs/kit/issues/3766

import "@poppanator/sveltekit-svg/dist/svg.d.ts";
import "@sveltejs/enhanced-img";
import type { PrivateBaseUserV2 } from "#lib/types.ts";
import type Pocketbase from "pocketbase";

declare global {
    declare namespace App {
        interface Locals {
            user?: PrivateBaseUserV2;
            pb: Pocketbase;
        }
        interface PageData {
            user: PrivateBaseUserV2 | undefined;
            admin: boolean;
            loggedIn: boolean;
        }
    }
}
