// results-header.component.spec.ts
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, provideZonelessChangeDetection } from '@angular/core';
import { By } from '@angular/platform-browser';
import { ResultsHeaderComponent } from './results-header.component';

@Component({
  template: ` <app-results-header [keyword]="keyword" [zip]="zip" [rangeLabel]="rangeLabel" /> `,
  imports: [ResultsHeaderComponent],
})
class HostComponent {
  keyword = 'rock';
  zip = '02134';
  rangeLabel = 'Showing 1–20 of 120';
}

describe('ResultsHeaderComponent (zoneless)', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(host).toBeTruthy();
  });

  it('should accept inputs from the host', async () => {
    const comp = fixture.debugElement.query(By.directive(ResultsHeaderComponent))
      .componentInstance as ResultsHeaderComponent;

    expect(comp.keyword()).toBe('rock');
    expect(comp.zip()).toBe('02134');
    expect(comp.rangeLabel()).toBe('Showing 1–20 of 120');
  });

  it('should render keyword, zip, and rangeLabel in the DOM', async () => {
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain('rock');
    expect(el.textContent).toContain('02134');
    expect(el.textContent).toContain('Showing 1–20 of 120');
  });
});
