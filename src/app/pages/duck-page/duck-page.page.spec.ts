import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DuckPagePage } from './duck-page.page';

describe('DuckPagePage', () => {
  let component: DuckPagePage;
  let fixture: ComponentFixture<DuckPagePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DuckPagePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DuckPagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
