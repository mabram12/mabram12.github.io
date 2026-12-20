// Minimal ID3v2 reader: title / artist / album from an MP3's tag, so imports get the right name.
const synchsafe = (b, i) => (b[i] << 21) | (b[i + 1] << 14) | (b[i + 2] << 7) | b[i + 3];
const be32 = (b, i) => ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0;

function decodeText(bytes) {
  const enc = bytes[0];
  const body = bytes.subarray(1);
  let s;
  if (enc === 0) s = new TextDecoder('latin1').decode(body);
  else if (enc === 1) s = new TextDecoder(body[0] === 0xfe ? 'utf-16be' : 'utf-16le').decode(body.subarray(2));
  else if (enc === 2) s = new TextDecoder('utf-16be').decode(body);
  else s = new TextDecoder('utf-8').decode(body);
  return s.replace(/\u0000.*$/s, '').trim();
}

export function parseId3(buf) {
  const b = new Uint8Array(buf);
  if (b.length < 10 || b[0] !== 0x49 || b[1] !== 0x44 || b[2] !== 0x33) return null;
  const ver = b[3];
  if (ver < 3 || ver > 4) return null;
  const size = synchsafe(b, 6);
  let i = 10;
  if (b[5] & 0x40) i += ver === 4 ? synchsafe(b, 10) : be32(b, 10) + 4; // extended header
  const end = Math.min(b.length, 10 + size);
  const out = {};
  const want = { TIT2: 'title', TPE1: 'artist', TALB: 'album' };
  while (i + 10 <= end) {
    const id = String.fromCharCode(b[i], b[i + 1], b[i + 2], b[i + 3]);
    if (!/^[A-Z0-9]{4}$/.test(id)) break;
    const fsz = ver === 4 ? synchsafe(b, i + 4) : be32(b, i + 4);
    if (fsz <= 0 || i + 10 + fsz > end) break;
    if (want[id]) out[want[id]] = decodeText(b.subarray(i + 10, i + 10 + fsz));
    i += 10 + fsz;
  }
  return out.title || out.artist ? out : null;
}

export async function readTags(file) {
  try { return parseId3(await file.slice(0, 262144).arrayBuffer()); } catch { return null; }
}
