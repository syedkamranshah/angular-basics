import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextableDropdownComponent } from './textable-dropdown.component';

describe('TextableDropdownComponent', () => {
  let component: TextableDropdownComponent;
  let fixture: ComponentFixture<TextableDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextableDropdownComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextableDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
