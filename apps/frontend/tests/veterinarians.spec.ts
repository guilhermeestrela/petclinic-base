import { test, expect } from '@playwright/test';

const mockVeterinariansPage1 = {
  data: [
    { id: 1, firstName: 'James', lastName: 'Carter', specialties: ['general', 'radiology', 'surgery'] },
    { id: 2, firstName: 'Helen', lastName: 'Leary', specialties: ['radiology'] },
    { id: 3, firstName: 'Linda', lastName: 'Douglas', specialties: ['dermatology'] },
    { id: 4, firstName: 'Rafael', lastName: 'Ortega', specialties: ['cardiology'] },
    { id: 5, firstName: 'Henry', lastName: 'Stevens', specialties: ['cardiology'] },
  ],
  page: 1,
  pageSize: 5,
  totalItems: 10,
  totalPages: 2,
};

const mockVeterinariansPage2 = {
  data: [
    { id: 6, firstName: 'Shirley', lastName: 'Jones', specialties: ['dermatology'] },
    { id: 7, firstName: 'Michael', lastName: 'Sullivan', specialties: [] },
    { id: 8, firstName: 'Oscar', lastName: 'Winters', specialties: ['surgery'] },
    { id: 9, firstName: 'Sandra', lastName: 'Edwards', specialties: ['general'] },
    { id: 10, firstName: 'Emily', lastName: 'Clark', specialties: ['radiology', 'dermatology'] },
  ],
  page: 2,
  pageSize: 5,
  totalItems: 10,
  totalPages: 2,
};

function mockVeterinarians(page) {
  return page.route(/\/api\/v1\/veterinarians/, async (route) => {
    const url = new URL(route.request().url());
    const pageParam = url.searchParams.get('page');
    const responseBody = pageParam && pageParam !== '1' ? mockVeterinariansPage2 : mockVeterinariansPage1;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(responseBody),
    });
  });
}

test.describe('Veterinarians Page', () => {
  test('displays the veterinarians page title', async ({ page }) => {
    await mockVeterinarians(page);

    await page.goto('/veterinarians');

    await expect(page.getByText('Veterinarians')).toBeVisible();
  });

  test('shows loading state initially', async ({ page }) => {
    // Delay the API response to capture the loading state
    await page.route(/\/api\/v1\/veterinarians/, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockVeterinariansPage1),
      });
    });

    await page.goto('/veterinarians');

    await expect(page.getByText('Loading veterinarians...')).toBeVisible();
  });

  test('displays veterinarians in alphabetical order', async ({ page }) => {
    await mockVeterinarians(page);

    await page.goto('/veterinarians');

    // Wait for loading to complete
    await page.waitForSelector('text=James Carter');

    const veterinarians = await page.locator('h3').all();
    const names = await Promise.all(veterinarians.map((el) => el.textContent()));

    // First 5 should be in alphabetical order by last name
    expect(names[0]).toBe('James Carter');
    expect(names[1]).toBe('Helen Leary');
    expect(names[2]).toBe('Linda Douglas');
    expect(names[3]).toBe('Rafael Ortega');
    expect(names[4]).toBe('Henry Stevens');
  });

  test('displays specialties for each veterinarian', async ({ page }) => {
    await mockVeterinarians(page);

    await page.goto('/veterinarians');

    // Wait for content to load
    await page.waitForSelector('text=James Carter');

    // Use list items to avoid strict mode violation (multiple cards have "general")
    await expect(page.locator('li').filter({ hasText: 'general' }).first()).toBeVisible();
    await expect(page.locator('li').filter({ hasText: 'radiology' }).first()).toBeVisible();
    await expect(page.locator('li').filter({ hasText: 'surgery' }).first()).toBeVisible();
    await expect(page.locator('li').filter({ hasText: 'dermatology' }).first()).toBeVisible();
    await expect(page.locator('li').filter({ hasText: 'cardiology' }).first()).toBeVisible();
  });

  test('displays "No specialties listed" for veterinarians without specialties', async ({ page }) => {
    await mockVeterinarians(page);

    await page.goto('/veterinarians?page=2');

    await page.waitForSelector('text=No specialties listed');

    await expect(page.getByText('No specialties listed')).toBeVisible();
  });

  test('navigates to next page', async ({ page }) => {
    await mockVeterinarians(page);

    await page.goto('/veterinarians');

    // Wait for first page to load
    await page.waitForSelector('text=James Carter');

    // Click next page button
    await page.getByRole('button', { name: 'Next' }).click();

    // Wait for second page to load
    await page.waitForSelector('text=Shirley Jones');

    await expect(page.getByText('Shirley Jones')).toBeVisible();
  });

  test('disables next button on last page', async ({ page }) => {
    await mockVeterinarians(page);

    await page.goto('/veterinarians?page=2');

    // Wait for page to load
    await page.waitForSelector('text=Shirley Jones');

    const nextButton = page.getByRole('button', { name: 'Next' });
    await expect(nextButton).toBeDisabled();
  });

  test('disables previous button on first page', async ({ page }) => {
    await mockVeterinarians(page);

    await page.goto('/veterinarians');

    // Wait for page to load
    await page.waitForSelector('text=James Carter');

    const prevButton = page.getByRole('button', { name: 'Previous' });
    await expect(prevButton).toBeDisabled();
  });

  test('shows error message on API failure', async ({ page }) => {
    // Mock API failure
    await page.route(/\/api\/v1\/veterinarians/, async (route) => {
      await route.fulfill({
        status: 500,
        body: 'Internal Server Error',
      });
    });

    await page.goto('/veterinarians');

    await expect(page.getByText('An error occurred while loading veterinarians.')).toBeVisible();
  });
});
