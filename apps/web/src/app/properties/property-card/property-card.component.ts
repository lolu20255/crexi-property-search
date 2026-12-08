import { formatCurrency, NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, LOCALE_ID } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { PropertySummary } from '@crexi/shared/models';
import { formatPropertyType, PropertyTypeLabelPipe } from '../pipes/property-type-label.pipe';

const UNPRICED_LABEL = 'Unpriced';

@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'block h-full',
    },
    imports: [MatCardModule, NgOptimizedImage, PropertyTypeLabelPipe, RouterLink],
    selector: 'crx-property-card',
    templateUrl: './property-card.component.html',
})
export class PropertyCardComponent {

    readonly property = input.required<PropertySummary>();
    readonly priority = input(false); // Only above-the-fold cards should preload their image.
    private readonly locale = inject(LOCALE_ID);
    readonly fullAddress = computed(() => {

        const { address, city, state, zip } = this.property();
        return `${address}, ${city}, ${state} ${zip}`;

    });
    readonly priceLabel = computed(() => {

        const price = this.property().price;
        if (price === null) {

            return UNPRICED_LABEL;

        }
        return formatCurrency(price, this.locale, '$', 'USD', '1.0-0');

    });
    readonly accessibleLabel = computed(() => {

        const property = this.property();
        const typeLabel = formatPropertyType(property.propertyType);
        return `${property.name}, ${typeLabel}, ${this.fullAddress()}, ${this.priceLabel()}`;

    });

}
