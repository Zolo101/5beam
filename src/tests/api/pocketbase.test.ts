import { expect, it } from "vitest";
import { clean } from "#lib/server/get.ts";

it("preserves PocketBase pagination while expanding nested level records", () => {
    const result = clean({
        page: 1,
        totalItems: 1,
        items: [
            {
                id: "pack",
                levels: ["level"],
                expand: {
                    levels: [
                        {
                            id: "level",
                            collectionId: "levels",
                            creator: "user",
                            expand: { creator: { id: "user", collectionName: "users" } }
                        }
                    ]
                }
            }
        ]
    });

    expect(result).toEqual({
        page: 1,
        totalItems: 1,
        items: [{ id: "pack", levels: [{ id: "level", creator: { id: "user" } }] }]
    });
});
