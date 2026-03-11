import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PokemartComponent } from './pokemart.component'; 
import { PokemonService } from '../pokemon.service'; // Check if this path is correct

describe('PokemartComponent', () => { // Must match line 3
  let component: PokemartComponent; // Must match line 3
  let fixture: ComponentFixture<PokemartComponent>; // Must match line 3

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemartComponent], // Must match line 3
      providers: [
        PokemonService,
        provideRouter([])
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PokemartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});