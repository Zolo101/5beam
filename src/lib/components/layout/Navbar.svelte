<script lang="ts">
    import { fade, fly } from "svelte/transition";
    import Logo from "./Logo.svelte";
    import type { PocketbaseUser } from "#lib/types.ts";
    import { enhance } from "$app/forms";
    import { page } from "$app/state";

    import DefaultPFP from "#lib/assets/icons/defaultPFP.svg?component";
    import Dropdown from "#lib/assets/icons/dropdown.svg?component";

    let { user = $bindable() }: { user: PocketbaseUser | undefined } = $props();
    let { admin, loggedIn } = $derived(page.data);

    let dropdownOpen = $state(false);
    let mobileMenuOpen = $state(false);
</script>

<nav class="flex items-center justify-center bg-black p-1.5 text-neutral-100">
    <div class="container m-auto mx-5 flex h-24 grow items-center pt-2">
        <div class="flex flex-1 items-center justify-start">
            <Logo />
        </div>
        <section class="hidden items-center gap-5 text-3xl font-medium lg:flex">
            <a href="/discover">Discover</a>
            <span>•</span>
            {#if loggedIn}
                <a href="/upload">Upload</a>
            {:else}
                <form {@attach enhance()} method="POST" action="/login">
                    <button type="submit" class="cursor-pointer">Upload</button>
                </form>
            {/if}
            <span>•</span>
            <a href="https://discord.gg/Xm8xzhEFjy" target="_blank">Discuss</a>
        </section>
        <div
            class="list mb-1 hidden flex-1 flex-row items-center justify-end gap-3 text-xl lg:flex"
        >
            {#if loggedIn}
                <div class="relative flex items-center gap-2">
                    <button
                        onclick={() => (dropdownOpen = !dropdownOpen)}
                        class="flex items-center gap-2 rounded-sm bg-transparent! transition-colors"
                    >
                        <!-- TODO: make this a component, this is being used in the settings page -->
                        <!-- zelo: If you get a weird svg related error during development, its sveltekit-svg acting weird, comment this out then restart -->
                        {#if user?.record?.avatar}
                            <img src={user.record.avatar} alt="Profile" class="w-12 rounded-full" />
                        {:else}
                            <DefaultPFP aria-valuetext="Profile" class="h-12 w-12" />
                        {/if}
                        <Dropdown
                            width="20"
                            class={[
                                dropdownOpen ? "rotate-180" : "rotate-0",
                                "transition-transform"
                            ]}
                        />
                    </button>
                    {#if dropdownOpen}
                        <div
                            transition:fade={{ duration: 100 }}
                            class="dropdown absolute top-full right-0 z-10 mt-1 flex w-48 flex-col gap-1 rounded-sm bg-zinc-800 py-2 shadow-lg"
                        >
                            <div class="px-4">
                                <span class="text-center text-sm">{user?.record.username}</span>
                                {#if user?.record.roles}
                                    <span
                                        class="ml-2 rounded-full bg-red-700 px-2 text-xs font-bold text-white"
                                    >
                                        <!-- TODO: Why is it plural when its a string? -->
                                        {user?.record.roles}
                                    </span>
                                {/if}
                            </div>
                            <a
                                href="/user"
                                onclick={() => (dropdownOpen = false)}
                                class="px-4 py-2 text-neutral-100 transition-colors hover:bg-neutral-700"
                            >
                                Profile
                            </a>
                            <!-- <a
                                href="/stars"
                                onclick={() => (dropdownOpen = false)}
                                class="px-4 py-2 text-neutral-100 transition-colors hover:bg-neutral-700"
                            >
                                My Starred
                            </a> -->
                            {#if admin}
                                <a href="/reports" class="px-4 py-2">Reports</a>
                            {/if}
                            <!-- <a
                                href="/user/settings"
                                onclick={() => (dropdownOpen = false)}
                                class="px-4 py-2 text-neutral-100 transition-colors hover:bg-neutral-700"
                            >
                                Settings
                            </a> -->
                            <form method="POST" action="/logout" class="w-full">
                                <button
                                    type="submit"
                                    onclick={() => (dropdownOpen = false)}
                                    class="w-full px-4 py-2 text-left text-neutral-100 transition-colors hover:bg-neutral-700"
                                >
                                    Log Out
                                </button>
                            </form>
                        </div>
                    {/if}
                </div>
            {:else}
                <form {@attach enhance()} method="POST" action="/login">
                    <button
                        type="submit"
                        class="w-30 px-4 py-1 text-neutral-100 transition-colors hover:bg-neutral-700"
                    >
                        Log In
                    </button>
                </form>
            {/if}
        </div>

        <div class="flex flex-1 items-center justify-end lg:hidden">
            <button
                type="button"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
                class="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-zinc-800 transition-colors hover:bg-zinc-700"
            >
                <span class="sr-only">Open menu</span>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    class="h-6 w-6"
                >
                    <path d="M4 7h16" />
                    <path d="M4 12h16" />
                    <path d="M4 17h16" />
                </svg>
            </button>
        </div>
    </div>

    {#if mobileMenuOpen}
        <div transition:fade={{ duration: 120 }} class="fixed inset-0 z-40 lg:hidden">
            <button
                type="button"
                aria-label="Close navigation menu"
                class="absolute inset-0 h-full w-full bg-black/45"
                onclick={() => (mobileMenuOpen = false)}
            ></button>
            <div
                transition:fly={{ x: -320, duration: 220 }}
                class="relative flex h-full w-full flex-col gap-2 bg-zinc-900/50 p-5 text-3xl backdrop-blur-lg"
            >
                <div class="mb-2 flex items-center justify-end">
                    <button
                        type="button"
                        aria-label="Close navigation menu"
                        onclick={() => (mobileMenuOpen = false)}
                        class="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-zinc-800 transition-colors hover:bg-zinc-700"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            class="h-6 w-6"
                        >
                            <path d="M6 6l12 12" />
                            <path d="M18 6l-12 12" />
                        </svg>
                    </button>
                </div>

                <a
                    href="/discover"
                    onclick={() => (mobileMenuOpen = false)}
                    class="rounded-sm px-3 py-3 hover:bg-zinc-800"
                >
                    Discover
                </a>
                {#if loggedIn}
                    <a
                        href="/upload"
                        onclick={() => (mobileMenuOpen = false)}
                        class="rounded-sm px-3 py-3 hover:bg-zinc-800"
                    >
                        Upload
                    </a>
                {:else}
                    <form {@attach enhance()} method="POST" action="/login" class="w-full">
                        <button
                            type="submit"
                            onclick={() => (mobileMenuOpen = false)}
                            class="w-full rounded-sm px-3 py-3 text-left hover:bg-zinc-800"
                        >
                            Upload
                        </button>
                    </form>
                {/if}
                <a
                    href="https://discord.gg/Xm8xzhEFjy"
                    target="_blank"
                    rel="noreferrer"
                    onclick={() => (mobileMenuOpen = false)}
                    class="rounded-sm px-3 py-3 hover:bg-zinc-800"
                >
                    Discuss
                </a>

                <div class="my-2 h-px w-full bg-zinc-700"></div>

                {#if loggedIn}
                    <a
                        href="/user"
                        onclick={() => (mobileMenuOpen = false)}
                        class="rounded-sm px-3 py-3 hover:bg-zinc-800"
                    >
                        Profile
                    </a>
                    {#if admin}
                        <a
                            href="/reports"
                            onclick={() => (mobileMenuOpen = false)}
                            class="rounded-sm px-3 py-3 hover:bg-zinc-800"
                        >
                            Reports
                        </a>
                    {/if}
                    <form method="POST" action="/logout" class="w-full">
                        <button
                            type="submit"
                            onclick={() => (mobileMenuOpen = false)}
                            class="w-full rounded-sm px-3 py-3 text-left hover:bg-zinc-800"
                        >
                            Log Out
                        </button>
                    </form>
                {:else}
                    <form {@attach enhance()} method="POST" action="/login" class="w-full">
                        <button
                            type="submit"
                            onclick={() => (mobileMenuOpen = false)}
                            class="w-full rounded-sm px-3 py-3 text-left hover:bg-zinc-800"
                        >
                            Log In
                        </button>
                    </form>
                {/if}
            </div>
        </div>
    {/if}
</nav>

<style>
    /* nav {
        background: linear-gradient(
            rgba(255, 255, 255, 0.2),
            rgba(233, 233, 233, 0.2) 90%,
            rgba(255, 255, 255, 0)
        );
    } */

    .list {
        a,
        :global(button) {
            cursor: pointer;
            border-radius: 0.375rem;
            background: var(--color-zinc-800);
            color: var(--color-neutral-100);
            /* box-shadow: var(--tw-drop-shadow-2xl); */
            transition:
                color 0.2s,
                background-color 0.2s;
            /* @apply cursor-pointer rounded bg-neutral-800 px-4 py-1 text-neutral-100 drop-shadow-2xl transition-colors; */
        }

        a:hover,
        :global(button):hover {
            background: var(--color-zinc-700);
            /* @apply bg-neutral-900; */
        }
    }

    /* TODO: Inset rainbow? */
    /* .rainbow-outline {
        animation: rainbow-outline 10s linear infinite;
        --rainbow-outline-width: 3px;
        --rainbow-outline-blur: 0px;
    } */

    @keyframes rainbow-outline {
        0% {
            box-shadow:
                0 0 0 var(--rainbow-outline-width) #ff0000,
                0 0 var(--rainbow-outline-blur) var(--rainbow-outline-width) #ff0000;
        }
        16% {
            box-shadow:
                0 0 0 var(--rainbow-outline-width) #ff9900,
                0 0 var(--rainbow-outline-blur) var(--rainbow-outline-width) #ff9900;
        }
        33% {
            box-shadow:
                0 0 0 var(--rainbow-outline-width) #ffee00,
                0 0 var(--rainbow-outline-blur) var(--rainbow-outline-width) #ffee00;
        }
        50% {
            box-shadow:
                0 0 0 var(--rainbow-outline-width) #33ff00,
                0 0 var(--rainbow-outline-blur) var(--rainbow-outline-width) #33ff00;
        }
        66% {
            box-shadow:
                0 0 0 var(--rainbow-outline-width) #00aaff,
                0 0 var(--rainbow-outline-blur) var(--rainbow-outline-width) #00aaff;
        }
        83% {
            box-shadow:
                0 0 0 var(--rainbow-outline-width) #6600ff,
                0 0 var(--rainbow-outline-blur) var(--rainbow-outline-width) #6600ff;
        }
        100% {
            box-shadow:
                0 0 0 var(--rainbow-outline-width) #ff0000,
                0 0 var(--rainbow-outline-blur) var(--rainbow-outline-width) #ff0000;
        }
    }
</style>
