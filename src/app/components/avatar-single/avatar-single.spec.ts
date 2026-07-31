import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvatarSingle } from './avatar-single';

describe('AvatarSingle', () => {
  let component: AvatarSingle;
  let fixture: ComponentFixture<AvatarSingle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvatarSingle],
    }).compileComponents();

    fixture = TestBed.createComponent(AvatarSingle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
