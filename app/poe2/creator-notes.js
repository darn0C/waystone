export const noteLimit = 600;
export const guideLinkPrefix = '#guide=';
export const viewedGuideKey = 'waystone:poe2:viewed-guide:v1';
const maxLinkSize = 24000;
const maxGuideBytes = 350000;

export function noteStorageKey(act, zoneId) {
  return 'waystone:poe2:act-' + act + ':note:v1:' + zoneId;
}

export function normalizeNote(value) {
  if (typeof value !== 'string' || value.length > noteLimit) return null;
  return value.trim() || null;
}

export function parseGuide(data, zones) {
  if (!Array.isArray(data) || data.length !== 2 || data[0] !== 1 || !Array.isArray(data[1])) return null;
  if (data[1].length === 0 || data[1].length > zones.size) return null;

  const notes = new Map();
  for (const entry of data[1]) {
    if (!Array.isArray(entry) || entry.length !== 3) return null;
    const [act, zoneId, value] = entry;
    const text = normalizeNote(value);
    if (!Number.isInteger(act) || typeof zoneId !== 'string' || !text) return null;

    const key = noteStorageKey(act, zoneId);
    if (!zones.has(key) || notes.has(key)) return null;
    notes.set(key, text);
  }
  return notes;
}

export async function encodeGuide(entries) {
  const input = new Blob([JSON.stringify([1, entries])]).stream();
  const compressed = await new Response(input.pipeThrough(new CompressionStream('deflate'))).arrayBuffer();
  if (compressed.byteLength > maxLinkSize * 3 / 4) return null;

  const binary = String.fromCharCode(...new Uint8Array(compressed));
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

export async function decodeGuide(payload, zones) {
  if (payload.length > maxLinkSize || !/^[\w-]+$/.test(payload)) return null;

  try {
    const binary = atob(payload.replaceAll('-', '+').replaceAll('_', '/'));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    let size = 0;
    const limit = new TransformStream({
      transform(chunk, controller) {
        size += chunk.length;
        if (size > maxGuideBytes) throw new Error('Guide exceeds size limit');
        controller.enqueue(chunk);
      },
    });
    const stream = new Blob([bytes]).stream()
      .pipeThrough(new DecompressionStream('deflate'))
      .pipeThrough(limit);
    return parseGuide(await new Response(stream).json(), zones);
  } catch {
    return null;
  }
}
