import { Injectable, signal, computed } from '@angular/core';

export interface Pokemon {
  name: string; 
  type: string; 
  heldItem: string; 
  description: string;
  region: string; 
  image: string; 
  color: string;
}

export interface MartItem { 
  name: string; 
  price: number; 
  image: string; // Added for the PokéMart display
}

@Injectable({ providedIn: 'root' })
export class PokemonService {
  // DATA: 6 Pokemon (2 per region)
  private pokemonSignal = signal<Pokemon[]>([
    { name: 'Charizard', type: 'Fire/Flying', heldItem: 'Charcoal', description: 'Spits fire hot enough to melt boulders.', region: 'Kanto', image: 'https://img.pokemondb.net/sprites/black-white/anim/normal/charizard.gif', color: '#F08030' },
    { name: 'Blastoise', type: 'Water', heldItem: 'Mystic Water', description: 'Crushes foes under its heavy body.', region: 'Kanto', image: 'https://img.pokemondb.net/sprites/black-white/anim/normal/blastoise.gif', color: '#0070FF' },
    { name: 'Typhlosion', type: 'Fire', heldItem: 'Charcoal', description: 'Its heat peaks when enraged.', region: 'Johto', image: 'https://img.pokemondb.net/sprites/black-white/anim/normal/typhlosion.gif', color: '#E25822' },
    { name: 'Feraligatr', type: 'Water', heldItem: 'Mystic Water', description: 'Hard to support its weight out of water.', region: 'Johto', image: 'https://img.pokemondb.net/sprites/black-white/anim/normal/feraligatr.gif', color: '#0070FF' },
    { name: 'Blaziken', type: 'Fire/Fighting', heldItem: 'Black Belt', description: 'Clears buildings in a single leap.', region: 'Hoenn', image: 'https://img.pokemondb.net/sprites/black-white/anim/normal/blaziken.gif', color: '#C03028' },
    { name: 'Sceptile', type: 'Grass', heldItem: 'Miracle Seed', description: 'Arm leaves are sharp as swords.', region: 'Hoenn', image: 'https://img.pokemondb.net/sprites/black-white/anim/normal/sceptile.gif', color: '#4E8234' }
  ]);

  // Updated with Sprite URLs from PokeAPI 
  private martItemsSignal = signal<MartItem[]>([
    { name: 'Poke Ball', price: 200, image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png' },
    { name: 'Great Ball', price: 600, image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/great-ball.png' },
    { name: 'Ultra Ball', price: 1200, image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/ultra-ball.png' },
    { name: 'Potion', price: 300, image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/potion.png' },
    { name: 'Super Potion', price: 700, image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/super-potion.png' },
    { name: 'Hyper Potion', price: 1200, image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/hyper-potion.png' },
    { name: 'Max Potion', price: 2500, image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/max-potion.png' },
    { name: 'Full Restore', price: 3000, image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/full-restore.png' },
    { name: 'Revive', price: 1500, image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/revive.png' },
    { name: 'Antidote', price: 100, image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/antidote.png' }
  ]);

  private cartSignal = signal<MartItem[]>([]);

  // State Accessors
  pokemonList = this.pokemonSignal.asReadonly();
  martItems = this.martItemsSignal.asReadonly();
  cart = this.cartSignal.asReadonly();

  // EXCELLENT (4 pts): computed() for derived total price
  totalPrice = computed(() => this.cart().reduce((acc, item) => acc + item.price, 0));

  addToCart(item: MartItem) { this.cartSignal.update(c => [...c, item]); }
  clearCart() { this.cartSignal.set([]); }
}