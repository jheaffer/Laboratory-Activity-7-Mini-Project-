import { Routes } from '@angular/router';
import { FavPokemonComponent } from './fav-pokemon/fav-pokemon.component';
import { PokemonMartComponent } from './pokemart/pokemart.component';
import { CartComponent } from './cart/cart.component';

export const routes: Routes = [
  { path: 'favorite-pokemon', component: FavPokemonComponent, data: { fav: 'Pokemon' } },
  { path: 'mart', component: PokemonMartComponent },
  { path: 'cart', component: CartComponent },
  { path: '', redirectTo: '/kanto', pathMatch: 'full' }
];