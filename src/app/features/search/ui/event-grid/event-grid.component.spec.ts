import { TestBed, ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Component, ComponentRef, provideZonelessChangeDetection } from '@angular/core';
import { EventGridComponent } from './event-grid.component';
import { EventCard } from '../../../../shared/event-card/event-card';

@Component({
  template: `
    <app-event-grid
      [events]="events"
      [loading]="loading"
      [skeletonCount]="skeletonCount"
      (openDetails)="onOpen($event)"
    >
      <ng-template let-e>
        <button class="bookmark">Bookmark {{ e.name }}</button>
      </ng-template>
    </app-event-grid>
  `,
  imports: [EventGridComponent],
})
class HostComponent {
  events = [{ id: '1', name: 'Event 1' }];
  loading = false;
  skeletonCount = 3;
  opened: any = null;

  onOpen(e: any) {
    this.opened = e;
  }
}

describe('EventGridComponent (zoneless)', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), ComponentRef],
      imports: [EventGridComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.autoDetectChanges();

    await fixture.whenStable(); // initial render
  });

  it('should create', () => {
    expect(host).toBeTruthy();
  });

  // TODO: Come back to this
  // Not understanding how to test this in a zoneless environment
  // it('should show skeletons when loading', async () => {
  //   // 1) Find the child component’s DebugElement
  //   const gridDE = fixture.debugElement.query(By.directive(EventGridComponent));

  //   // 2) Get its ComponentRef from the injector
  //   const gridRef = gridDE.injector.get(ComponentRef) as ComponentRef<EventGridComponent>;

  //   // 3) Drive inputs via setInput (zoneless-friendly)
  //   gridRef.setInput('skeletonCount', 3);
  //   gridRef.setInput('loading', true);

  //   // 4) Let Angular apply the new branch
  //   await fixture.whenStable();

  //   const el: HTMLElement = fixture.nativeElement;
  //   const skeletons = el.querySelectorAll('[data-testid="skeleton"]');
  //   expect(skeletons.length).toBe(3);
  // });

  it('should render event cards when not loading', async () => {
    host.loading = false;
    await fixture.whenStable();

    const cards = fixture.debugElement.queryAll(By.directive(EventCard));
    expect(cards.length).toBe(1);
  });

  it('should emit openDetails when a card is clicked', async () => {
    host.loading = false;
    await fixture.whenStable();

    const card = fixture.debugElement.query(By.directive(EventCard));
    card.triggerEventHandler('cardClick', host.events[0]);

    expect(host.opened).toEqual(host.events[0]);
  });

  it('should project actions template into each card', async () => {
    host.loading = false;
    await fixture.whenStable();

    const btn = fixture.nativeElement.querySelector('.bookmark');
    expect(btn).toBeTruthy();
    expect(btn.textContent).toContain('Bookmark Event 1');
  });
});
