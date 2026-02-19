import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DuckFormPage } from './duck-form.page';

describe('DuckFormPage', () => {
  let component: DuckFormPage;
  let fixture: ComponentFixture<DuckFormPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DuckFormPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DuckFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
