type RecordData = Record<string, unknown> & {
    expand?: Record<string, RecordData | RecordData[]>;
    items?: RecordData[];
};

// Preserve the list envelope for PocketBase's getList and getFullList methods.
export function clean(data: RecordData | RecordData[] | null) {
    if (data == null) return null;
    if (Array.isArray(data)) return data.map(cleanObject);
    if (Array.isArray(data.items)) {
        data.items = data.items.map(cleanObject);
        return data;
    }
    return cleanObject(data);
}

// removes the weird "expand" properties
function cleanObject(obj: RecordData): RecordData {
    // TODO: Figure out why getUserLevelpacks & getUserByDiscordId gives undefined objects
    if (obj === undefined) {
        console.trace("WARNING: undefined in cleanObject()");
        return {};
    }

    delete obj.collectionId;
    delete obj.collectionName;

    for (const [key, value] of Object.entries(obj.expand ?? {})) {
        obj[key] = Array.isArray(value) ? value.map(cleanObject) : cleanObject(value);
    }
    delete obj.expand;

    return obj;
}
