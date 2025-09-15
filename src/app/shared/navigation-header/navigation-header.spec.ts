// navigation-header.spec.ts
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { NavigationEnd, provideRouter, Router, RouterOutlet, Routes } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { NavigationHeader } from './navigation-header';
import { firstValueFrom, filter } from 'rxjs';

@Component({ template: 'Events Page', standalone: true })
class EventsPage {}

@Component({ template: 'Bookmarks Page', standalone: true })
class BookmarksPage {}

const routes: Routes = [
  { path: '', component: EventsPage },
  { path: 'bookmarks', component: BookmarksPage },
];

// Root app shell so clicks in the header actually navigate the <router-outlet>
@Component({
  standalone: true,
  imports: [NavigationHeader, RouterOutlet],
  template: `
    <app-navigation-header></app-navigation-header>
    <router-outlet></router-outlet>
  `,
})
class RootHost {}

describe('NavigationHeader (zoneless)', () => {
  let harness: RouterTestingHarness;
  let fixture: ComponentFixture<RootHost>;
  let location: Location;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RootHost],
      providers: [provideZonelessChangeDetection(), provideRouter(routes)],
    }).compileComponents();

    // Boot the harness (wires up router + stabilization helpers)
    harness = await RouterTestingHarness.create();
    location = TestBed.inject(Location);

    // Render our root app shell
    fixture = TestBed.createComponent(RootHost);
    await fixture.whenStable(); // wait for initial navigation
  });

  it('renders the two nav links', async () => {
    const el = fixture.nativeElement as HTMLElement;
    const links = el.querySelectorAll('a');
    expect(links.length).toBe(2);
    expect(links[0].textContent).toContain('Events');
    expect(links[1].textContent).toContain('Bookmarks');
  });

  it('applies active class on "/"', async () => {
    // ensure we are on root
    await harness.navigateByUrl('/');
    const el = fixture.nativeElement as HTMLElement;
    const eventsLink = el.querySelectorAll('a')[0] as HTMLElement;

    // routerLinkActive classes should be present
    expect(eventsLink.className).toContain('text-blue-600');
    expect(eventsLink.className).toContain('border-b-2');
  });

  it('navigates to /bookmarks when clicking Bookmarks link', async () => {
    const el = fixture.nativeElement as HTMLElement;
    const bookmarksLink = el.querySelectorAll('a')[1] as HTMLAnchorElement;

    const router = TestBed.inject(Router);
    bookmarksLink.click();
    await firstValueFrom(router.events.pipe(filter((e) => e instanceof NavigationEnd)));
    await fixture.whenStable();

    expect(location.path()).toBe('/bookmarks');
  });
});
