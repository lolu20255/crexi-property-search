import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

const NAVIGATION_LINKS: NavigationLink[] = [
    { label: 'Search properties', path: '/properties' },
];

interface NavigationLink {
    label: string;
    path: string;
}

@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'block min-h-full',
    },
    imports: [MatButtonModule, MatIconModule, NgOptimizedImage, RouterModule],
    selector: 'crx-root',
    templateUrl: './app.component.html',
})
export class AppComponent {

    title = 'web';
    protected readonly navigationLinks = NAVIGATION_LINKS;
    protected readonly isMenuOpen = signal(false); // Only used below the md breakpoint, where links collapse.

    protected toggleMenu (): void {

        this.isMenuOpen.update((isOpen) => !isOpen);

    }

    protected closeMenu (): void {

        this.isMenuOpen.set(false);

    }

}
