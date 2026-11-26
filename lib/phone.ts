/** Оставляет только цифры из строки. */
export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

/**
 * Приводит телефон к виду +7XXXXXXXXXX.
 * Принимает +7..., 8..., 7..., с пробелами, скобками и дефисами.
 * Неполный номер с «+» (например +7700700213) отклоняется.
 */
export function normalizePhone(value: string): string | null {
  const trimmed = value.trim();
  let digits = digitsOnly(trimmed);

  if (trimmed.includes("+")) {
    if (digits.length === 11 && digits.startsWith("8")) {
      digits = `7${digits.slice(1)}`;
    }
    if (digits.length === 11 && digits.startsWith("7")) {
      return `+${digits}`;
    }
    return null;
  }

  if (digits.length === 11 && digits.startsWith("8")) {
    digits = `7${digits.slice(1)}`;
  } else if (digits.length === 10) {
    digits = `7${digits}`;
  }

  if (digits.length === 11 && digits.startsWith("7")) {
    return `+${digits}`;
  }

  return null;
}

export function isValidPhone(value: string): boolean {
  const normalized = normalizePhone(value);
  return normalized !== null && /^\+7\d{10}$/.test(normalized);
}

/**
 * Маска ввода +7 XXX XXX-XX-XX.
 * Ведущая 7/8 в цифрах = код страны.
 * Вставка 10 цифр без «+» = национальный номер.
 */
export function formatPhoneInput(value: string): string {
  const hasPlus = value.includes("+");
  let digits = digitsOnly(value).slice(0, 11);

  if (!digits) {
    return "";
  }

  if (digits.length === 11 && digits.startsWith("8")) {
    digits = `7${digits.slice(1)}`;
  }

  let national: string;
  if (digits.length === 11 && digits.startsWith("7")) {
    national = digits.slice(1);
  } else if (!hasPlus && digits.length === 10) {
    national = digits;
  } else if (digits.startsWith("7") || digits.startsWith("8")) {
    national = digits.slice(1, 11);
  } else {
    national = digits.slice(0, 10);
  }

  let result = "+7";

  if (national.length > 0) {
    result += ` ${national.slice(0, 3)}`;
  }
  if (national.length > 3) {
    result += ` ${national.slice(3, 6)}`;
  }
  if (national.length > 6) {
    result += `-${national.slice(6, 8)}`;
  }
  if (national.length > 8) {
    result += `-${national.slice(8, 10)}`;
  }

  return result;
}
