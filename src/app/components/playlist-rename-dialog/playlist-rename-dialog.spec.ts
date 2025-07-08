import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaylistRenameDialog } from './playlist-rename-dialog';

describe('PlaylistRenameDialog', () => {
  let component: PlaylistRenameDialog;
  let fixture: ComponentFixture<PlaylistRenameDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlaylistRenameDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlaylistRenameDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
