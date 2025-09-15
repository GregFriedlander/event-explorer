import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookmarkedEvents } from './bookmarked-events';
import { provideCoreStoreStubs, EventGridStubComponent } from 'src/testing';
import { provideZonelessChangeDetection } from '@angular/core';

describe('BookmarkedEvents', () => {
  let component: BookmarkedEvents;
  let fixture: ComponentFixture<BookmarkedEvents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookmarkedEvents, EventGridStubComponent],
      providers: [provideZonelessChangeDetection(), provideCoreStoreStubs()],
    }).compileComponents();

    fixture = TestBed.createComponent(BookmarkedEvents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
