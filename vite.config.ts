import tailwindcss from "@tailwindcss/vite";
import adapter from "@sveltejs/adapter-netlify";
import { enhancedImages } from "@sveltejs/enhanced-img";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import devtoolsJson from "vite-plugin-devtools-json";
import svg from "@poppanator/sveltekit-svg";
import { defineConfig } from "vitest/config";
import { protectedDomains } from "#lib/server/origins.ts";

export default defineConfig({
    plugins: [
        tailwindcss(),
        enhancedImages(),
        sveltekit({
            adapter: adapter({ edge: true }),
            preprocess: vitePreprocess(),
            compilerOptions: { experimental: { async: true } },
            experimental: { remoteFunctions: true },
            inspector: true,
            csrf: { trustedOrigins: protectedDomains }
        }),
        devtoolsJson(),
        svg({
            svgoOptions: {
                plugins: [
                    {
                        name: "prefixIds"
                    }
                ]
            }
        })
    ],
    test: {
        globals: true,
        environment: "node"
    }
});
