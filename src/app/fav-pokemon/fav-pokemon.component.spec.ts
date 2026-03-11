import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavPokemonComponent } from './fav-pokemon.component';

describe('FavPokemonComponent', () => {
  let component: FavPokemonComponent;
  let fixture: ComponentFixture<FavPokemonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavPokemonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FavPokemonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
