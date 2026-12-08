import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Placeholder so search cards have a destination. Task 2 replaces it with the full detail page. */
@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [RouterLink],
    selector: 'crx-property-detail-page',
    template: `
        <a class="text-blue-700 underline" routerLink="/properties">Back to search</a>
        <p class="mt-4">Property #{{ id() }}</p>
    `,
})
export default class PropertyDetailPage {

    readonly id = input.required<string>(); // Bound from the :id route param via withComponentInputBinding.

}
