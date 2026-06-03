export type CardNetwork =
  | "Visa"
  | "Mastercard"
  | "American Express"
  | "Discover"
  | "UnionPay"
  | "JCB"
  | "Maestro"
  | "Mir"
  | "Unknown";

export type ValidationErrorCode =
  | "EMPTY_NUMBER"
  | "INVALID_CHARACTERS"
  | "INVALID_LENGTH"
  | "LUHN_FAILED"
  | "EMPTY_EXPIRY"
  | "INVALID_EXPIRY_FORMAT"
  | "CARD_EXPIRED"
  | "INVALID_MONTH"
  | "EMPTY_CVV"
  | "INVALID_CVV_FORMAT"
  | "CVV_LENGTH_MISMATCH";

export interface ValidationError {
  field: "number" | "expiry" | "cvv";
  code: ValidationErrorCode;
  message: string;
}

export interface CardInfo {
  network: CardNetwork;
  /** Longueur(s) valide(s) du numéro selon le réseau */
  validLengths: number[];
  /** Longueur attendue du CVV */
  cvvLength: number;
  /** Format d'affichage masqué */
  maskedNumber: string;
}

export interface CardValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  card: CardInfo | null;
}

export interface CardValidationInput {
  /** Numéro de carte (espaces et tirets tolérés) */
  number: string;
  /** MM/YY ou MM/YYYY */
  expiry: string;
  /** Code de vérification */
  cvv: string;
}
