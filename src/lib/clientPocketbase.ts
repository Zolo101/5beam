import Pocketbase from "pocketbase";
import { clean } from "#lib/server/get.ts";
import {
    type Character,
    type Daily,
    type Level,
    type Levelpack,
    type LevelpackStarred,
    type LevelStarred,
    type User,
    type WeeklyChallenge
} from "./types";

/** CLIENT ONLY! Use Locals for server pocketbase
 * @deprecated We should be using the API instead
 */
export const clientPb = new Pocketbase("https://cdn.zelo.dev");

/** @deprecated We should be using the API instead */
export const usersV2 = clientPb.collection<User>("5beam_users_public");
/** @deprecated We should be using the API instead */
export const levels = clientPb.collection<Level>("5beam_levels");
/** @deprecated We should be using the API instead */
export const trendingLevels = clientPb.collection<Level>("5beam_trending_levels");
/** @deprecated We should be using the API instead */
export const trendingLevelpacks = clientPb.collection<Levelpack>("5beam_trending_levelpacks");
/** @deprecated We should be using the API instead */
export const levelpacks = clientPb.collection<Levelpack>("5beam_levelpacks");

/** @deprecated We should be using the API instead */
export const levelStars = clientPb.collection<LevelStarred>("5beam_level_stars");
/** @deprecated We should be using the API instead */
export const levelpackStars = clientPb.collection<LevelpackStarred>("5beam_levelpack_stars");

/** @deprecated We should be using the API instead */
export const characters = clientPb.collection<Character>("5beam_characters");

/** @deprecated We should be using the API instead */
export const dailyies = clientPb.collection<Daily>("5beam_daily");
/** @deprecated We should be using the API instead */
export const weeklies = clientPb.collection<WeeklyChallenge>("5beam_weekly_challenges");

// Not a good feature, it just causes issues with multiple requests being made in the same collection
// clientPb.autoCancellation(false);

clientPb.afterSend = (_, data) => clean(data);
