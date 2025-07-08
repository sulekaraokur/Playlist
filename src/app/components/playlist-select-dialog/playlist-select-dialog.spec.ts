import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaylistSelectDialogComponent } from './playlist-select-dialog';

describe('PlaylistSelectDialog', () => {
  let component: PlaylistSelectDialogComponent;
  let fixture: ComponentFixture<PlaylistSelectDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlaylistSelectDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlaylistSelectDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
