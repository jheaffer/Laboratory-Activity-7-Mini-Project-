import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonService } from '../pokemon.service';

@Component({
  selector: 'app-pokemon-mart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemart.component.html',
  styleUrl: './pokemart.component.css'
})
export class PokemonMartComponent {
  svc = inject(PokemonService);
}