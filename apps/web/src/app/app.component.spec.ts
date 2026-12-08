import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { RouterModule } from '@angular/router';

describe('AppComponent', () => {

    beforeEach(async () => {

        await TestBed.configureTestingModule({
            imports: [AppComponent, RouterModule.forRoot([])],
        }).compileComponents();

    });

    it('leaves the page heading to the routed page', () => {

        const fixture = TestBed.createComponent(AppComponent);
        fixture.detectChanges();
        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.querySelector('header a[href="/properties"]')?.textContent).toContain('CREXI Search');
        expect(compiled.querySelector('h1')).toBeNull();

    });

    it(`should have as title 'web'`, () => {

        const fixture = TestBed.createComponent(AppComponent);
        const app = fixture.componentInstance;
        expect(app.title).toEqual('web');

    });

    it('shows the CREXI Search brand', () => {

        const fixture = TestBed.createComponent(AppComponent);
        fixture.detectChanges();
        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.querySelector('header')?.textContent).toContain('CREXI Search');
        expect(compiled.querySelector('header img')?.getAttribute('src')).toContain('crexi-logo-icon.svg');

    });

    it('toggles the mobile menu', async () => {

        const fixture = TestBed.createComponent(AppComponent);
        fixture.detectChanges();
        const compiled = fixture.nativeElement as HTMLElement;
        const menuButton = compiled.querySelector<HTMLButtonElement>('button[aria-controls="mobile-menu"]');
        expect(compiled.querySelector('#mobile-menu')).toBeNull();

        menuButton?.click();
        await fixture.whenStable();

        expect(compiled.querySelector('#mobile-menu')).not.toBeNull();
        expect(menuButton?.getAttribute('aria-expanded')).toBe('true');

    });

});
