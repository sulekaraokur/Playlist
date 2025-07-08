import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePlaylistDialog } from './create-playlist-dialog';

describe('CreatePlaylistDialog', () => {
  let component: CreatePlaylistDialog;
  let fixture: ComponentFixture<CreatePlaylistDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatePlaylistDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatePlaylistDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
