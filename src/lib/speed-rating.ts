export type SpeedRatingSymbol = "L" | "M" | "N" | "Q" | "R" | "S" | "T" | "U" | "H" | "V" | "Z" | "W" | "Y" | "(Y)";

export class SpeedRating {
  static all: SpeedRating[] = [
    new SpeedRating("L", 75),
    new SpeedRating("M", 81),
    new SpeedRating("N", 87),
    new SpeedRating("Q", 99),
    new SpeedRating("R", 106),
    new SpeedRating("S", 112),
    new SpeedRating("T", 118),
    new SpeedRating("U", 124),
    new SpeedRating("H", 130),
    new SpeedRating("V", 149),
    new SpeedRating("Z", 149, true),
    new SpeedRating("W", 168),
    new SpeedRating("Y", 186),
    new SpeedRating("(Y)", 186, true)
  ];

  static buildLookupTable() {
    for (const speedRating of SpeedRating.all) {
      SpeedRating.allBySymbol[speedRating.symbol] = speedRating;
    }
  }

  static allBySymbol: Record<string, SpeedRating> = {};

  static fromSymbol(symbol: SpeedRatingSymbol) {
    return SpeedRating.allBySymbol[symbol];
  }

  symbol: SpeedRatingSymbol;
  maxMph: number;
  plus: boolean;

  constructor(symbol: SpeedRatingSymbol, maxMph: number, plus: boolean = false) {
    this.symbol = symbol;
    this.maxMph = maxMph;
    this.plus = plus;
  }

  isOverSpeed(mph: number) {
    if (mph > this.maxMph) {
      if (this.plus) {
        return "maybe";
      } else {
        return "true";
      }
    }
    return "false";
  }
}

SpeedRating.buildLookupTable();
