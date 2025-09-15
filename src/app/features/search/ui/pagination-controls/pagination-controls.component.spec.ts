// pagination-controls.component.spec.ts
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, provideZonelessChangeDetection } from '@angular/core';
import { By } from '@angular/platform-browser';
import { PaginationControlsComponent } from './pagination-controls.component';

@Component({
  template: `
    <app-pagination-controls
      [pageNumber]="pageNumber"
      [totalPages]="totalPages"
      [pageSize]="pageSize"
      (prev)="onPrev()"
      (next)="onNext()"
      (pageSizeChange)="onPageSizeChange($event)"
    />
  `,
  imports: [PaginationControlsComponent],
})
class HostComponent {
  pageNumber = 1;
  totalPages = 5;
  pageSize = 20;

  prevCalled = false;
  nextCalled = false;
  lastSize: number | null = null;

  onPrev() {
    this.prevCalled = true;
  }
  onNext() {
    this.nextCalled = true;
  }
  onPageSizeChange(size: number) {
    this.lastSize = size;
  }
}

describe('PaginationControlsComponent (zoneless)', () => {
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

  it('should render inputs correctly', async () => {
    await fixture.whenStable();
    const comp = fixture.debugElement.query(By.directive(PaginationControlsComponent))
      .componentInstance as PaginationControlsComponent;

    expect(comp.pageNumber()).toBe(1);
    expect(comp.totalPages()).toBe(5);
    expect(comp.pageSize()).toBe(20);
  });

  it('should emit prev when triggered', async () => {
    const comp = fixture.debugElement.query(By.directive(PaginationControlsComponent))
      .componentInstance as PaginationControlsComponent;

    comp.prev.emit();
    await fixture.whenStable();
    expect(host.prevCalled).toBeTrue();
  });

  it('should emit next when triggered', async () => {
    const comp = fixture.debugElement.query(By.directive(PaginationControlsComponent))
      .componentInstance as PaginationControlsComponent;

    comp.next.emit();
    await fixture.whenStable();
    expect(host.nextCalled).toBeTrue();
  });

  it('should emit pageSizeChange with new size', async () => {
    const comp = fixture.debugElement.query(By.directive(PaginationControlsComponent))
      .componentInstance as PaginationControlsComponent;

    comp.pageSizeChange.emit(50);
    await fixture.whenStable();
    expect(host.lastSize).toBe(50);
  });
});
