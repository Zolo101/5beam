<script lang="ts">
    import type { Levelpack } from "#lib/types.ts";
    import { getPlaysShortString } from "#lib/misc.ts";
    import Button from "../Button.svelte";
    import UserComponent from "../UserComponent.svelte";
    import Levels from "#lib/assets/icons/Levels.svg?component";
    import Plays from "#lib/assets/icons/Plays.svg?component";
    import StarEnabled from "#lib/assets/icons/starEnabled.svg?component";

    const { data, glow = false }: { data: Levelpack | null; glow?: boolean } = $props();
</script>

{#if data === null}
    <div
        class:glow
        class="h-[192px] w-[350px] rounded-lg bg-zinc-700/20 p-2 text-sm text-neutral-50 shadow-sm outline-4 outline-white/10 backdrop-blur-xl backdrop-saturate-200 transition-all hover:outline-white/40"
    ></div>
{:else}
    {#snippet levelpackContent()}
        {@const { creator, id, modded, title, levels, plays, stars } = data}

        <div
            class:moddedLevelpack={modded}
            class:glow
            class="w-[350px] rounded-lg bg-zinc-700/20 p-2 text-sm text-neutral-50 shadow-sm outline-4 outline-white/10 backdrop-blur-xl backdrop-saturate-200 transition-all hover:outline-white/40"
        >
            <div class="flex w-full justify-center">
                <a href="/levelpack/{id}" aria-label="View {title}">
                    <enhanced:img
                        width="128"
                        height="128"
                        class="rounded-xs"
                        src="#lib/assets/box.png?w=128;256"
                        sizes="128px"
                        alt="Placeholder Thumbnail"
                    />
                </a>
            </div>
            <div class="flex h-7 justify-between gap-2">
                <p class="overflow-hidden text-xl text-ellipsis whitespace-nowrap">
                    {title}
                </p>
                <div class="my-1 **:h-6 **:text-sm!">
                    {#if !modded}
                        <Button
                            text="Play"
                            bg="#4bff5d"
                            href="https://coppersalts.github.io/HTML5b?levelpack={id}"
                            event="play-level"
                        />
                    {/if}
                </div>
            </div>
            <div class="flex justify-between gap-2">
                <div class="grow">
                    <UserComponent prefix="by" {creator} />
                </div>
                <div class="flex items-end gap-4 *:gap-1">
                    {#if levels}
                        <div class="flex items-end gap-1">
                            <Levels width="13" height="13" />
                            <p class="h-[15px] font-bold text-purple-400">
                                {getPlaysShortString(levels.length)}
                            </p>
                        </div>
                    {/if}
                    <div class="flex items-end gap-1">
                        <Plays width="13" height="13" />
                        <p class="h-[15px] font-bold text-green-500">
                            {getPlaysShortString(plays)}
                        </p>
                    </div>
                    <div class="flex items-end gap-1">
                        <StarEnabled width="15" height="15" />
                        <p class="h-[15px] font-bold text-yellow-500">
                            {getPlaysShortString(stars)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    {/snippet}

    {@render levelpackContent()}
{/if}
