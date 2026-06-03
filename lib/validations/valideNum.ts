import {
  CardInfo,
  CardNetwork,
  CardValidationInput,
  CardValidationResult,
  ValidationError,
} from "@/types/carte.types";

const valideCarte = (cartNumber: any) => {
  //verification
};

export const luhnCheck = (digits: string): boolean => {
  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i]!, 10);

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
};

const sanitizeDigits = (input: string): string => input.replace(/\D/g, "");

/**
 * Masque le numéro de carte : seuls les 4 derniers chiffres sont visibles.
 * Ex : "4111111111111111" → "•••• •••• •••• 1111"
 */
const maskCardNumber = (digits: string): string => {
  const last4 = digits.slice(-4);
  const groups = Math.ceil((digits.length - 4) / 4);
  return `${"•••• ".repeat(groups).trim()} ${last4}`;
};

/**
 * Vérifie si un numéro commence par un préfixe (chaîne) ou
 * appartient à un intervalle numérique [min, max].
 */
const matchesPrefix = (
  digits: string,
  prefix: string | [number, number],
): boolean => {
  if (typeof prefix === "string") {
    return digits.startsWith(prefix);
  }
  const [min, max] = prefix;
  const len = String(min).length;
  const segment = parseInt(digits.slice(0, len), 10);
  return segment >= min && segment <= max;
};

interface NetworkRule {
  name: CardNetwork;
  /** Préfixes acceptés (chaînes ou intervalles) */
  prefixes: Array<string | [number, number]>;
  lengths: number[];
  cvvLength: number;
}

const NETWORK_RULES: readonly NetworkRule[] = Object.freeze([
  {
    name: "American Express",
    prefixes: ["34", "37"],
    lengths: [15],
    cvvLength: 4,
  },
  {
    name: "Mastercard",
    prefixes: [[2221, 2720], "51", "52", "53", "54", "55"],
    lengths: [16],
    cvvLength: 3,
  },
  {
    name: "Visa",
    prefixes: ["4"],
    lengths: [13, 16, 19],
    cvvLength: 3,
  },
  {
    name: "Discover",
    prefixes: [
      "6011",
      [622126, 622925],
      "644",
      "645",
      "646",
      "647",
      "648",
      "649",
      "65",
    ],
    lengths: [16, 19],
    cvvLength: 3,
  },
  {
    name: "UnionPay",
    prefixes: ["62"],
    lengths: [16, 17, 18, 19],
    cvvLength: 3,
  },
  {
    name: "JCB",
    prefixes: [[3528, 3589]],
    lengths: [16, 17, 18, 19],
    cvvLength: 3,
  },
  {
    name: "Maestro",
    prefixes: ["6304", "6759", "6761", "6762", "6763"],
    lengths: [12, 13, 14, 15, 16, 17, 18, 19],
    cvvLength: 3,
  },
  {
    name: "Mir",
    prefixes: [[2200, 2204]],
    lengths: [16],
    cvvLength: 3,
  },
]);

export const detectNetwork = (digits: string): NetworkRule | null => {
  for (const rule of NETWORK_RULES) {
    for (const prefix of rule.prefixes) {
      if (matchesPrefix(digits, prefix)) return rule;
    }
  }
  return null;
};

const validateNumber = (
  raw: string,
): { digits: string; rule: NetworkRule | null; errors: ValidationError[] } => {
  const errors: ValidationError[] = [];

  if (!raw || raw.trim() === "") {
    errors.push({
      field: "number",
      code: "EMPTY_NUMBER",
      message: "Le numéro de carte est requis.",
    });
    return { digits: "", rule: null, errors };
  }

  if (/[^0-9\s\-]/.test(raw)) {
    errors.push({
      field: "number",
      code: "INVALID_CHARACTERS",
      message: "Le numéro de carte ne doit contenir que des chiffres.",
    });
    return { digits: "", rule: null, errors };
  }

  const digits = sanitizeDigits(raw);
  const rule = detectNetwork(digits);

  // Validation de la longueur
  const validLengths = rule?.lengths ?? [13, 14, 15, 16, 17, 18, 19];
  if (!validLengths.includes(digits.length)) {
    errors.push({
      field: "number",
      code: "INVALID_LENGTH",
      message: `Longueur invalide (${digits.length} chiffres). Attendu : ${validLengths.join(" ou ")}.`,
    });
    return { digits, rule, errors };
  }
  if (!luhnCheck(digits)) {
    errors.push({
      field: "number",
      code: "LUHN_FAILED",
      message:
        "Le numéro de carte est invalide (échec de la somme de contrôle).",
    });
  }

  return { digits, rule, errors };
};

const validateExpiry = (raw: string): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!raw || raw.trim() === "") {
    errors.push({
      field: "expiry",
      code: "EMPTY_EXPIRY",
      message: "La date d'expiration est requise.",
    });
    return errors;
  }

  const match = raw.match(/^(\d{2})\/(\d{2}|\d{4})$/);
  if (!match) {
    errors.push({
      field: "expiry",
      code: "INVALID_EXPIRY_FORMAT",
      message: "Format invalide. Utilisez MM/YY ou MM/YYYY.",
    });
    return errors;
  }

  const month = parseInt(match[1]!, 10);
  const yearRaw = match[2]!;
  const year =
    yearRaw.length === 2 ? 2000 + parseInt(yearRaw, 10) : parseInt(yearRaw, 10);

  if (month < 1 || month > 12) {
    errors.push({
      field: "expiry",
      code: "INVALID_MONTH",
      message: "Le mois doit être compris entre 01 et 12.",
    });
    return errors;
  }
  // Comparaison au premier jour du mois suivant
  const now = new Date();
  const expiryDate = new Date(year, month, 1); // 1er du mois suivant
  const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  if (expiryDate <= startOfCurrentMonth) {
    errors.push({
      field: "expiry",
      code: "CARD_EXPIRED",
      message: "La carte est expirée.",
    });
  }

  return errors;
};

const validateCVV = (
  raw: string,
  rule: NetworkRule | null,
): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!raw || raw.trim() === "") {
    errors.push({
      field: "cvv",
      code: "EMPTY_CVV",
      message: "Le CVV est requis.",
    });
    return errors;
  }

  if (!/^\d+$/.test(raw)) {
    errors.push({
      field: "cvv",
      code: "INVALID_CVV_FORMAT",
      message: "Le CVV ne doit contenir que des chiffres.",
    });
    return errors;
  }

  const expectedLength = rule?.cvvLength;
  if (expectedLength !== undefined && raw.length !== expectedLength) {
    errors.push({
      field: "cvv",
      code: "CVV_LENGTH_MISMATCH",
      message: `Le CVV ${rule!.name} doit comporter exactement ${expectedLength} chiffres (${raw.length} fourni).`,
    });
  } else if (!expectedLength && raw.length !== 3 && raw.length !== 4) {
    errors.push({
      field: "cvv",
      code: "CVV_LENGTH_MISMATCH",
      message: "Le CVV doit comporter 3 ou 4 chiffres.",
    });
  }

  return errors;
};

export const validateBankCard = (
  input: CardValidationInput,
): CardValidationResult => {
  const allErrors: ValidationError[] = [];

  // 1. Numéro de carte
  const { digits, rule, errors: numberErrors } = validateNumber(input.number);
  allErrors.push(...numberErrors);

  // 2. Date d'expiration
  allErrors.push(...validateExpiry(input.expiry));

  // 3. CVV
  allErrors.push(...validateCVV(input.cvv, rule));

  // 4. Construction du résultat
  const isValid = allErrors.length === 0;

  const card: CardInfo | null =
    digits.length > 0
      ? {
          network: rule?.name ?? "Unknown",
          validLengths: rule?.lengths ?? [],
          cvvLength: rule?.cvvLength ?? 3,
          maskedNumber: maskCardNumber(digits),
        }
      : null;

  return { isValid, errors: allErrors, card };
};
