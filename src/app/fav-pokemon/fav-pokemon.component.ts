import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PokemonService } from '../pokemon.service';

@Component({
  selector: 'app-fav-pokemon',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fav-pokemon.component.html',
  styleUrl: './fav-pokemon.component.css'
})
export class FavPokemonComponent {
  // Inject services directly
  private route = inject(ActivatedRoute);
  svc = inject(PokemonService);

  // Convert Route Data to a Signal without ngOnInit
  private routeData = signal(this.route.snapshot.data); 
  // For dynamic updates without ngOnInit, we use the route data directly:
  activeRegion = computed(() => this.route.snapshot.data['region'] || 'Kanto');

  // Filtering happens reactively
  filteredPokemon = computed(() => 
    this.svc.pokemonList().filter(p => p.region === this.activeRegion())
  );
}