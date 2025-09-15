// event-card.spec.ts
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { By } from '@angular/platform-browser';
import { EventCard } from './event-card';

@Component({
  // Host so we can supply a TemplateRef and bind inputs/outputs
  template: `
    <app-event-card [event]="event" [actionsTpl]="actions" (cardClick)="onOpen()"></app-event-card>

    <ng-template #actions let-e>
      <button class="proj-btn">Bookmark {{ e.name }}</button>
    </ng-template>
  `,
  imports: [EventCard],
})
class HostComponent {
  event: any = { id: '1', name: 'Hello World' };
  opened = false;
  onOpen() {
    this.opened = true;
  }
}

describe('EventCard (zoneless)', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent], // Host imports EventCard
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  function articleEl(): HTMLElement {
    return fixture.nativeElement.querySelector('article') as HTMLElement;
  }

  it('should create', () => {
    expect(host).toBeTruthy();
    // root of EventCard template is <article>, should exist
    expect(articleEl()).toBeTruthy();
  });

  it('should emit cardClick when clicked', async () => {
    articleEl().click();
    await fixture.whenStable();
    expect(host.opened).toBeTrue();
  });

  it('should emit and prevent default on keydown.space', async () => {
    // reset
    host.opened = false;

    const ev = new KeyboardEvent('keydown', {
      key: ' ',
      code: 'Space',
      bubbles: true,
      cancelable: true,
    });

    articleEl().dispatchEvent(ev);
    await fixture.whenStable();

    // default should be prevented and open emitted
    expect(ev.defaultPrevented).toBeTrue();
    expect(host.opened).toBeTrue();
  });

  it('should render projected actions template with event context', async () => {
    fixture.detectChanges(); // render the ng-template content
    await fixture.whenStable();

    const btn = fixture.debugElement.query(By.css('.proj-btn'))?.nativeElement as HTMLButtonElement;
    expect(btn).toBeTruthy();
    expect(btn.textContent?.trim()).toContain('Bookmark Hello World');
  });
});
