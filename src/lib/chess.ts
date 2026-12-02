const CHESS_USERNAME = "abdosrad07";
const CHESS_URL = `https://www.chess.com/member/${CHESS_USERNAME}`;
const HEADERS = {
  "User-Agent": "abdourahim-digital-universe/1.0 (https://abdourahim-digital-universe.vercel.app)",
};

export type ChessMode = "rapid" | "blitz" | "bullet" | "daily" | "chess960";

export type ChessRating = {
  mode: ChessMode;
  rating: number;
  best: number | null;
  wins: number;
  losses: number;
  draws: number;
};

export type ChessStats = {
  username: string;
  url: string;
  countryCode: string | null;
  followers: number | null;
  joinedAt: string | null;
  lastOnlineAt: string | null;
  ratings: ChessRating[];
  totals: { games: number; wins: number; losses: number; draws: number };
};

type RawProfile = {
  username?: string;
  url?: string;
  country?: string;
  followers?: number;
  joined?: number;
  last_online?: number;
};

type RawEntry = {
  last?: { rating?: number };
  best?: { rating?: number };
  record?: { win?: number; loss?: number; draw?: number };
};

const MODE_SOURCES: { apiKey: string; mode: ChessMode }[] = [
  { apiKey: "chess_rapid", mode: "rapid" },
  { apiKey: "chess_blitz", mode: "blitz" },
  { apiKey: "chess_bullet", mode: "bullet" },
  { apiKey: "chess_daily", mode: "daily" },
  { apiKey: "chess960_daily", mode: "chess960" },
];

function toRating(stats: Record<string, RawEntry>, apiKey: string, mode: ChessMode) {
  const entry = stats[apiKey];
  const rating = entry?.last?.rating;

  if (typeof rating !== "number") {
    return null;
  }

  return {
    mode,
    rating,
    best: entry?.best?.rating ?? null,
    wins: entry?.record?.win ?? 0,
    losses: entry?.record?.loss ?? 0,
    draws: entry?.record?.draw ?? 0,
  };
}

function toIsoDate(seconds: number | undefined) {
  return typeof seconds === "number" ? new Date(seconds * 1000).toISOString() : null;
}

export async function getChessStats(): Promise<ChessStats | null> {
  try {
    const [profileResponse, statsResponse] = await Promise.all([
      fetch(`https://api.chess.com/pub/player/${CHESS_USERNAME}`, {
        headers: HEADERS,
        next: { revalidate: 1800 },
        signal: AbortSignal.timeout(8000),
      }),
      fetch(`https://api.chess.com/pub/player/${CHESS_USERNAME}/stats`, {
        headers: HEADERS,
        next: { revalidate: 1800 },
        signal: AbortSignal.timeout(8000),
      }),
    ]);

    if (!profileResponse.ok || !statsResponse.ok) {
      return null;
    }

    const profile = (await profileResponse.json()) as RawProfile;
    const rawStats = (await statsResponse.json()) as Record<string, RawEntry>;

    const ratings = MODE_SOURCES.map(({ apiKey, mode }) =>
      toRating(rawStats, apiKey, mode),
    ).filter((rating): rating is ChessRating => rating !== null);

    const totals = ratings.reduce(
      (sum, rating) => ({
        games: sum.games + rating.wins + rating.losses + rating.draws,
        wins: sum.wins + rating.wins,
        losses: sum.losses + rating.losses,
        draws: sum.draws + rating.draws,
      }),
      { games: 0, wins: 0, losses: 0, draws: 0 },
    );

    return {
      username: profile.username ?? CHESS_USERNAME,
      url: profile.url ?? CHESS_URL,
      countryCode: profile.country?.split("/").pop() ?? null,
      followers: profile.followers ?? null,
      joinedAt: toIsoDate(profile.joined),
      lastOnlineAt: toIsoDate(profile.last_online),
      ratings,
      totals,
    };
  } catch {
    return null;
  }
}
