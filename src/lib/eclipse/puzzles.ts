/** Mate-in-one positions. Any move that delivers checkmate counts as solved (checked by the rules library). */
export const PUZZLES = [
  { id: "m1-back-rank", fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1" },
  { id: "m1-queen-box", fen: "7k/5Q2/6K1/8/8/8/8/8 w - - 0 1" },
  { id: "m1-black-rook", fen: "3r2k1/8/8/8/8/8/5PPP/6K1 b - - 0 1" },
  { id: "m1-smothered", fen: "6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1" },
  { id: "m1-scholar", fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4" },
] as const;
