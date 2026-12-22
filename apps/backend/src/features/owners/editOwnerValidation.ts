const MIN_FIRST_NAME = 1;
const MAX_FIRST_NAME = 30;
const MIN_LAST_NAME = 1;
const MAX_LAST_NAME = 30;
const MIN_ADDRESS = 1;
const MAX_ADDRESS = 255;
const MIN_CITY = 1;
const MAX_CITY = 80;
const TELEPHONE_PATTERN = /^\d{10}$/;

export interface OwnerInput {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  telephone: string;
}

export function normalizeFirstName(value: unknown): string {
  if (value === undefined || value === null || value === '') {
    throw new Error('firstName is required');
  }

  if (typeof value !== 'string') {
    throw new Error('firstName must be a string');
  }

  const trimmed = value.trim();

  if (trimmed.length < MIN_FIRST_NAME) {
    throw new Error('firstName is required');
  }

  if (trimmed.length > MAX_FIRST_NAME) {
    throw new Error(`firstName must be at most ${MAX_FIRST_NAME} characters`);
  }

  return trimmed;
}

export function normalizeLastName(value: unknown): string {
  if (value === undefined || value === null || value === '') {
    throw new Error('lastName is required');
  }

  if (typeof value !== 'string') {
    throw new Error('lastName must be a string');
  }

  const trimmed = value.trim();

  if (trimmed.length < MIN_LAST_NAME) {
    throw new Error('lastName is required');
  }

  if (trimmed.length > MAX_LAST_NAME) {
    throw new Error(`lastName must be at most ${MAX_LAST_NAME} characters`);
  }

  return trimmed;
}

export function normalizeAddress(value: unknown): string {
  if (value === undefined || value === null || value === '') {
    throw new Error('address is required');
  }

  if (typeof value !== 'string') {
    throw new Error('address must be a string');
  }

  const trimmed = value.trim();

  if (trimmed.length < MIN_ADDRESS) {
    throw new Error('address is required');
  }

  if (trimmed.length > MAX_ADDRESS) {
    throw new Error(`address must be at most ${MAX_ADDRESS} characters`);
  }

  return trimmed;
}

export function normalizeCity(value: unknown): string {
  if (value === undefined || value === null || value === '') {
    throw new Error('city is required');
  }

  if (typeof value !== 'string') {
    throw new Error('city must be a string');
  }

  const trimmed = value.trim();

  if (trimmed.length < MIN_CITY) {
    throw new Error('city is required');
  }

  if (trimmed.length > MAX_CITY) {
    throw new Error(`city must be at most ${MAX_CITY} characters`);
  }

  return trimmed;
}

export function normalizeTelephone(value: unknown): string {
  if (value === undefined || value === null || value === '') {
    throw new Error('telephone is required');
  }

  if (typeof value !== 'string') {
    throw new Error('telephone must be a string');
  }

  if (!TELEPHONE_PATTERN.test(value)) {
    throw new Error('telephone must contain exactly 10 digits');
  }

  return value;
}

export function validateOwnerInput(body: unknown): OwnerInput {
  if (body === null || typeof body !== 'object') {
    throw new Error('Request body must be a JSON object');
  }

  const firstName = normalizeFirstName((body as Record<string, unknown>).firstName);
  const lastName = normalizeLastName((body as Record<string, unknown>).lastName);
  const address = normalizeAddress((body as Record<string, unknown>).address);
  const city = normalizeCity((body as Record<string, unknown>).city);
  const telephone = normalizeTelephone((body as Record<string, unknown>).telephone);

  return { firstName, lastName, address, city, telephone };
}
