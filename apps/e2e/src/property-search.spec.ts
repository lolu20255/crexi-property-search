import { expect, Page, test } from '@playwright/test';

const PROPERTIES_API = '**/api/properties?*';
const DEFAULT_PAGE_SIZE = 24; // Mirrors @crexi/shared/models: the untagged e2e project fails Nx module boundaries.
const NETWORK_ERROR_MESSAGE = 'We could not reach the server. Check your connection and try again.';
const EMPTY_PAGE = { items: [], total: 0, page: 1, pageSize: DEFAULT_PAGE_SIZE };

/**
 * The first search request runs during SSR, out of reach of page.route. Starting on a detail page and
 * navigating back makes the browser issue the request, so its response can be mocked.
 */
async function openSearchViaClientNavigation (page: Page): Promise<void> {

    await page.goto('/properties/1');
    await waitForHydration(page);
    const searchRequest = page.waitForRequest(PROPERTIES_API); // Fails loudly if the mocked route is bypassed.
    await page.getByRole('link', { name: 'Back to search' }).click();
    await searchRequest;

}

/**
 * Angular strips the server-rendered `ngh` marker from a component once it hydrates (in dev and prod builds).
 * Before that, the router link has no click listener, so a click does a full SSR page load that skips page.route.
 */
async function waitForHydration (page: Page): Promise<void> {

    await expect(page.locator('crx-property-detail-page')).not.toHaveAttribute('ngh');

}

function resultCards (page: Page) {

    return page.getByRole('region', { name: 'Search results' }).getByRole('link');

}

test.describe('property search', () => {

    test('redirects the root to the search page and lists a full page of properties', async ({ page }) => {

        await page.goto('/');

        await expect(page).toHaveURL(/\/properties$/);
        await expect(page).toHaveTitle('Property Search | Crexi');
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('Property Search');
        await expect(page.getByText(/^[\d,]+ properties$/)).toBeVisible();
        await expect(resultCards(page)).toHaveCount(DEFAULT_PAGE_SIZE);

    });

    test('renders text in the self-hosted Inter font', async ({ page }) => {

        await page.goto('/properties');
        await expect(resultCards(page).first()).toBeVisible();

        const heading = page.getByRole('heading', { level: 1 });
        await expect(heading).toHaveCSS('font-family', /^"Inter Variable"/);
        expect(await page.evaluate(() => globalThis.document.fonts.check('16px "Inter Variable"'))).toBe(true);

    });

    test('opens the detail page when a property card is clicked', async ({ page }) => {

        await page.goto('/properties');
        const firstCard = resultCards(page).first();
        const href = await firstCard.getAttribute('href');
        const propertyId = href?.split('/').pop();

        await firstCard.click();

        await expect(page).toHaveURL(`/properties/${propertyId}`);
        await expect(page.getByText(`Property #${propertyId}`)).toBeVisible();

    });

    test('shows skeleton cards while results load', async ({ page }) => {

        let releaseResponse!: () => void;
        const responseGate = new Promise<void>((resolve) => {

            releaseResponse = resolve;

        });
        await page.route(PROPERTIES_API, async (route) => {

            await responseGate;
            await route.continue();

        });

        await openSearchViaClientNavigation(page);

        await expect(page.getByRole('list', { name: 'Loading properties' })).toBeVisible();
        releaseResponse();
        await expect(resultCards(page)).toHaveCount(DEFAULT_PAGE_SIZE);

    });

    test('shows the empty state when no properties match', async ({ page }) => {

        await page.route(PROPERTIES_API, (route) => route.fulfill({ json: EMPTY_PAGE }));

        await openSearchViaClientNavigation(page);

        await expect(page.getByRole('status')).toContainText('No properties found');
        await expect(resultCards(page)).toHaveCount(0);

    });

    test('shows an error with a working retry when the API is unreachable', async ({ page }) => {

        await page.route(PROPERTIES_API, (route) => route.abort('failed'));
        await openSearchViaClientNavigation(page);
        await expect(page.getByRole('alert')).toContainText(NETWORK_ERROR_MESSAGE);

        await page.unroute(PROPERTIES_API);
        await page.getByRole('button', { name: 'Retry' }).click();

        await expect(page.getByRole('alert')).toBeHidden();
        await expect(resultCards(page)).toHaveCount(DEFAULT_PAGE_SIZE);

    });

    test('shows a generic error when the API fails', async ({ page }) => {

        await page.route(PROPERTIES_API, (route) => route.fulfill({ status: 500, json: { message: 'boom' } }));

        await openSearchViaClientNavigation(page);

        await expect(page.getByRole('alert')).toContainText('Something went wrong while loading properties.');

    });

});
