// search-form.component.spec.ts
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { SearchFormComponent } from './search-form.component';

describe('SearchFormComponent (zoneless)', () => {
  let fixture: ComponentFixture<SearchFormComponent>;
  let component: SearchFormComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Component is standalone and already imports ReactiveFormsModule itself
      imports: [SearchFormComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchFormComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create and initialize the form with default values', async () => {
    expect(component).toBeTruthy();

    // Non-nullable controls, default empty strings
    const raw = component.form.getRawValue();
    expect(raw).toEqual({ keyword: '', postalCode: '' });

    // Controls should exist and be strings
    expect(typeof component.form.controls.keyword.value).toBe('string');
    expect(typeof component.form.controls.postalCode.value).toBe('string');
  });

  it('should emit submitted payload with current form values', async () => {
    // Arrange: set form values
    component.form.setValue({ keyword: 'rock', postalCode: '02134' });

    // Spy on the OutputEmitterRef.emit
    const emitSpy = spyOn(component.submitted, 'emit');

    // Act
    component.onSubmit();
    await fixture.whenStable();

    // Assert
    expect(emitSpy).toHaveBeenCalledOnceWith({ keyword: 'rock', postalCode: '02134' });
  });

  it('should handle empty strings as valid non-nullable values', async () => {
    component.form.setValue({ keyword: '', postalCode: '' });

    const emitSpy = spyOn(component.submitted, 'emit');
    component.onSubmit();
    await fixture.whenStable();

    expect(emitSpy).toHaveBeenCalledOnceWith({ keyword: '', postalCode: '' });
  });
});
