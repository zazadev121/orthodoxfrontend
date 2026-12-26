// Phones have no Kurmanji voice. Kurmanji is written much like Turkish, so the Turkish voice
// reads it once the letters that differ are respelled. It is an approximation.
const letters = { "ê": "e", "î": "i", "i": "ı", "û": "u", "x": "h", "q": "k", "w": "v" };

export const respell = (text) => text.normalize("NFC").toLowerCase().replace(/[êîiûxqw]/g, (c) => letters[c]).replace(/['’]/g, "");

// Short pieces: some phones cut off a long utterance halfway.
export function sentences(text, limit = 180) {
  const pieces = [];
  for (const sentence of text.match(/[^.!?;:]+[.!?;:]*/g) || []) {
    let piece = "";
    for (const word of sentence.trim().split(/\s+/)) {
      if (piece && piece.length + word.length >= limit) { pieces.push(piece); piece = ""; }
      piece = piece ? `${piece} ${word}` : word;
    }
    if (/\p{L}/u.test(piece)) pieces.push(piece);
  }
  return pieces;
}
