const CHOSUNG_LIST = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ',
  'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];

const CHOSUNG_ONLY_RE = /^[ㄱ-ㅎ]+$/;

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/\s+/g, '');
}

function extractChosung(text) {
  let result = '';
  for (const ch of String(text || '')) {
    const code = ch.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      const index = Math.floor((code - 0xac00) / 588);
      result += CHOSUNG_LIST[index];
    } else if (!/\s/.test(ch)) {
      result += ch.toLowerCase();
    }
  }
  return result;
}

function parsePlayerRange(playersStr) {
  if (!playersStr) return null;
  const nums = String(playersStr).match(/\d+/g);
  if (!nums || nums.length === 0) return null;
  const min = Number(nums[0]);
  const max = nums.length >= 2 ? Number(nums[1]) : min;
  return { min, max };
}

function parseRequestedPlayerCount(token) {
  const m = token.match(/^(\d+)(?:인|명)?$/);
  if (!m) return null;
  const n = Number(m[1]);
  return Number.isFinite(n) && n > 0 ? n : null;
}

function matchesToken(game, rawToken) {
  const token = normalize(rawToken);
  if (!token) return true;

  const candidates = [
    game.title,
    game.players,
    ...(Array.isArray(game.aliases) ? game.aliases : []),
  ].filter(Boolean);

  // 1. Direct normalized substring match (handles English, Korean, spacing differences)
  if (candidates.some((field) => normalize(field).includes(token))) {
    return true;
  }

  // 2. Korean chosung search (e.g. "ㅅㄱㅌ" -> "시계탑", "ㅎㅂㄴ" -> "한밤늑")
  if (CHOSUNG_ONLY_RE.test(token)) {
    if (candidates.some((field) => extractChosung(field).includes(token))) {
      return true;
    }
  }

  // 3. Player count range match (e.g. "8인", "8명", "8")
  const requestedCount = parseRequestedPlayerCount(token);
  if (requestedCount !== null) {
    const range = parsePlayerRange(game.players);
    if (range && requestedCount >= range.min && requestedCount <= range.max) {
      return true;
    }
  }

  return false;
}

export function filterGames(games, query) {
  const trimmed = String(query || '').trim();
  if (!trimmed) return games;

  // Support multi-word AND queries (e.g. "마피아 8인" -> Mafia games playable by 8)
  const tokens = trimmed.split(/\s+/).filter(Boolean);
  return games.filter((game) => tokens.every((token) => matchesToken(game, token)));
}
