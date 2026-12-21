const PAGE_SIZE = 5;
const MIN_PAGE = 1;
const MAX_PAGE = 10000;

export function normalizeLastNamePrefix(value: unknown): string {
  if (value === undefined || value === null || value === '') {
    return '';
  }

  if (typeof value !== 'string') {
    throw new Error('lastNamePrefix must be a string');
  }

  return value.trim();
}

export function validatePage(value: unknown): number {
  if (value === undefined || value === null || value === '') {
    return MIN_PAGE;
  }

  if (typeof value !== 'string') {
    throw new Error('page must be a string');
  }

  const parsed = Number(value);

  if (!Number.isInteger(parsed)) {
    throw new Error('page must be an integer');
  }

  if (parsed < MIN_PAGE) {
    return MIN_PAGE;
  }

  if (parsed > MAX_PAGE) {
    return MIN_PAGE;
  }

  return parsed;
}
