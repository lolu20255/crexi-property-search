import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { PropertySearchStore } from '../data-access/property-search.store';
import { PropertyCardComponent } from '../property-card/property-card.component';

const SKELETON_CARD_COUNT = 8;
const PRIORITY_IMAGE_COUNT = 8; // Two rows on wide screens: on a tall viewport the LCP image can sit in row two.

@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'block',
    },
    imports: [MatButtonModule, PropertyCardComponent],
    providers: [PropertySearchStore],
    selector: 'crx-property-search-page',
    templateUrl: './property-search.page.html',
})
export default class PropertySearchPage {

    protected readonly skeletonCards = Array.from({ length: SKELETON_CARD_COUNT }, (_, index) => index);
    protected readonly priorityImageCount = PRIORITY_IMAGE_COUNT;
    protected readonly store = inject(PropertySearchStore);
    protected readonly resultCountLabel = computed(() => { // Blank unless results show, so the live region stays quiet.

        if (!this.store.hasResults()) {

            return '';

        }
        const total = this.store.total();
        return `${total.toLocaleString('en-US')} ${total === 1 ? 'property' : 'properties'}`;

    });

}
