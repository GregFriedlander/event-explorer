import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-form',
  imports: [ReactiveFormsModule],
  templateUrl: './search-form.component.html',
  styleUrl: './search-form.component.scss',
})
export class SearchFormComponent {
  submitted = output<{ keyword: string; postalCode: string }>();

  private fb = inject(FormBuilder);
  form = this.fb.group({
    keyword: this.fb.control('', { nonNullable: true }),
    postalCode: this.fb.control('', { nonNullable: true }),
  });

  onSubmit() {
    this.submitted.emit(this.form.getRawValue());
  }
}
