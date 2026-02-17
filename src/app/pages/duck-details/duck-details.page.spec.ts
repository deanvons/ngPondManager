import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DuckDetailsPage } from './duck-details.page';

describe('DuckDetailsPage', () => {
  let component: DuckDetailsPage;
  let fixture: ComponentFixture<DuckDetailsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DuckDetailsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DuckDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
