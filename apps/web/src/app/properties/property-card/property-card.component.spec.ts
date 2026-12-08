import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PropertySummary } from '@crexi/shared/models';
import { PropertyCardComponent } from './property-card.component';

const PROPERTY: PropertySummary = {
    id: 42,
    name: 'Harbor Point Plaza',
    address: '100 Main St',
    city: 'Austin',
    state: 'TX',
    zip: '78701',
    propertyType: 'mixed_use',
    price: 1250000,
    thumbnailUrl: 'https://picsum.photos/seed/42/800/600',
    listedAt: '2026-11-01T00:00:00.000Z',
};

describe('PropertyCardComponent', () => {

    let fixture: ComponentFixture<PropertyCardComponent>;

    function render (property: PropertySummary): HTMLElement {

        fixture.componentRef.setInput('property', property);
        fixture.detectChanges();
        return fixture.nativeElement as HTMLElement;

    }

    beforeEach(async () => {

        await TestBed.configureTestingModule({
            imports: [PropertyCardComponent],
            providers: [provideRouter([])],
        }).compileComponents();
        fixture = TestBed.createComponent(PropertyCardComponent);

    });

    it('renders the name, full address, price and type label', () => {

        const text = render(PROPERTY).textContent ?? '';

        expect(text).toContain('Harbor Point Plaza');
        expect(text).toContain('100 Main St, Austin, TX 78701');
        expect(text).toContain('$1,250,000');
        expect(text).toContain('Mixed Use');

    });

    it('shows "Unpriced" when the listing has no price', () => {

        const text = render({ ...PROPERTY, price: null }).textContent ?? '';

        expect(text).toContain('Unpriced');
        expect(text).not.toContain('$');

    });

    it('links the whole card to the property detail page', () => {

        const link = render(PROPERTY).querySelector('a');

        expect(link?.getAttribute('href')).toBe('/properties/42');
        expect(link?.getAttribute('aria-label')).toContain('Harbor Point Plaza');

    });

    it('renders the thumbnail with descriptive alt text', () => {

        const image = render(PROPERTY).querySelector('img');

        expect(image?.getAttribute('alt')).toBe('Photo of Harbor Point Plaza');

    });

    it('shows a placeholder instead of an image when there is no thumbnail', () => {

        const element = render({ ...PROPERTY, thumbnailUrl: null });

        expect(element.querySelector('img')).toBeNull();
        expect(element.textContent).toContain('No photo available');

    });

});
