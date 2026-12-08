import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Paginated, PropertySummary } from '@crexi/shared/models';
import { Observable, of, throwError } from 'rxjs';
import { PropertiesApiService } from '../data-access/properties-api.service';
import PropertySearchPage from './property-search.page';

const PROPERTY: PropertySummary = {
    id: 7,
    name: 'Harbor Point Plaza',
    address: '100 Main St',
    city: 'Austin',
    state: 'TX',
    zip: '78701',
    propertyType: 'retail',
    price: 990000,
    thumbnailUrl: null,
    listedAt: '2026-11-01T00:00:00.000Z',
};

describe('PropertySearchPage', () => {

    const search = vi.fn<() => Observable<Paginated<PropertySummary>>>();

    function render (): HTMLElement {

        TestBed.configureTestingModule({
            imports: [PropertySearchPage],
            providers: [provideRouter([]), { provide: PropertiesApiService, useValue: { search } }],
        });
        const fixture = TestBed.createComponent(PropertySearchPage);
        fixture.detectChanges();
        return fixture.nativeElement as HTMLElement;

    }

    beforeEach(() => search.mockReset());

    it('renders the result count and one card per property', () => {

        search.mockReturnValue(of({ items: [PROPERTY], total: 300, page: 1, pageSize: 24 }));

        const element = render();

        expect(element.textContent).toContain('300 properties');
        expect(element.querySelectorAll('crx-property-card')).toHaveLength(1);

    });

    it('renders an empty state when there are no listings', () => {

        search.mockReturnValue(of({ items: [], total: 0, page: 1, pageSize: 24 }));

        expect(render().textContent).toContain('No properties found');

    });

    it('renders an error with a retry button that reloads', () => {

        search.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 500 })));
        const element = render();
        const retryButton = element.querySelector<HTMLButtonElement>('[role="alert"] button');

        retryButton?.click();

        expect(retryButton?.textContent).toContain('Retry');
        expect(search).toHaveBeenCalledTimes(2);

    });

});
