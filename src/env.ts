import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
    ADMIN_EMAIL_PB: { static: true },
    ADMIN_PASSWORD_PB: { static: true }
});
