import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Search } from './search';
import { provideCoreStoreStubs } from 'src/testing';
import {
  SearchFormStubComponent,
  ResultsHeaderStubComponent,
  PaginationControlsStubComponent,
  EventGridStubComponent,
  BookmarkToggleStubComponent,
} from 'src/testing';
import { provideZonelessChangeDetection } from '@angular/core';

describe('Search', () => {
  let component: Search;
  let fixture: ComponentFixture<Search>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        Search,
        // lightweight stubs for child components
        SearchFormStubComponent,
        ResultsHeaderStubComponent,
        PaginationControlsStubComponent,
        EventGridStubComponent,
        BookmarkToggleStubComponent,
      ],
      providers: [provideZonelessChangeDetection(), provideCoreStoreStubs()],
    }).compileComponents();

    fixture = TestBed.createComponent(Search);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
