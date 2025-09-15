import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-pagination-controls',
  imports: [],
  templateUrl: './pagination-controls.component.html',
  styleUrl: './pagination-controls.component.scss',
})
export class PaginationControlsComponent {
  pageNumber = input.required<number>();
  totalPages = input.required<number>();
  pageSize = input.required<number>();

  prev = output<void>();
  next = output<void>();
  pageSizeChange = output<number>();
}
