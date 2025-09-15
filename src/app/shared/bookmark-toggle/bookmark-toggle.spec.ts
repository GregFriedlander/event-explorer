import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { BookmarkToggle } from './bookmark-toggle';

describe('BookmarkToggle (zoneless)', () => {
  let fixture: ComponentFixture<BookmarkToggle>;
  let component: BookmarkToggle;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookmarkToggle],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(BookmarkToggle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create with default bookmarked=false', () => {
    expect(component).toBeTruthy();
    expect(component.bookmarked()).toBeFalse();
  });

  it('should toggle bookmarked state when toggle() is called', async () => {
    expect(component.bookmarked()).toBeFalse();

    component.toggle();
    await fixture.whenStable();
    expect(component.bookmarked()).toBeTrue();

    component.toggle();
    await fixture.whenStable();
    expect(component.bookmarked()).toBeFalse();
  });

  it('should notify subscribers when bookmarked changes', async () => {
    const values: boolean[] = [];
    const sub = component.bookmarked.subscribe((v) => values.push(v));

    component.toggle(); // false -> true
    component.toggle(); // true -> false
    await fixture.whenStable();

    sub.unsubscribe();

    expect(values).toEqual([true, false]);
  });
});
