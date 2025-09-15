import { Component, input } from '@angular/core';

@Component({
  selector: 'app-results-header',
  imports: [],
  templateUrl: './results-header.component.html',
  styleUrl: './results-header.component.scss'
})
export class ResultsHeaderComponent {
  keyword = input<string>('');
  zip = input<string>('');
  rangeLabel = input<string>('');
}
