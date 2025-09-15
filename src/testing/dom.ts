import { Component, EventEmitter, Input, Output } from '@angular/core';

// Lightweight child component stubs used by Search component tests.
// These mirror only the public surface needed by the Search template.

@Component({
  standalone: true,
  selector: 'app-search-form',
  template: '<ng-content></ng-content>',
})
export class SearchFormStubComponent {
  @Output() submitted = new EventEmitter<{ keyword: string; postalCode: string }>();
}

@Component({
  standalone: true,
  selector: 'app-results-header',
  template: '<ng-content></ng-content>',
})
export class ResultsHeaderStubComponent {
  @Input() keyword: string | undefined;
  @Input() zip: string | undefined;
  @Input() rangeLabel: string | undefined;
}

@Component({
  standalone: true,
  selector: 'app-pagination-controls',
  template: '<ng-content></ng-content>',
})
export class PaginationControlsStubComponent {
  @Input() pageNumber: number | undefined;
  @Input() totalPages: number | undefined;
  @Input() pageSize: number | undefined;
  @Output() prev = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();
  @Output() pageSizeChange = new EventEmitter<number>();
}

@Component({
  standalone: true,
  selector: 'app-event-grid',
  template: '<ng-content></ng-content>',
})
export class EventGridStubComponent {
  @Input() events: any[] | undefined;
  @Input() loading: boolean | undefined;
  @Output() openDetails = new EventEmitter<any>();
}

@Component({
  standalone: true,
  selector: 'app-bookmark-toggle',
  template: '<ng-content></ng-content>',
})
export class BookmarkToggleStubComponent {
  @Input() bookmarked: boolean | undefined;
  @Output() bookmarkedChange = new EventEmitter<boolean>();
}

