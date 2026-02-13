import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonItem,
  IonList,
  IonTitle, 
  IonToolbar 
} from '@ionic/angular/standalone';
import { RouterLink, Router } from '@angular/router';
import { PokemonService } from '../../services/pokemon';

@Component({
  selector: 'app-pokemon-list',
  templateUrl: './pokemon-list.page.html',
  styleUrls: ['./pokemon-list.page.scss'],
  imports: [ 
    CommonModule, 
    FormsModule, 
    IonContent, 
    IonHeader, 
    IonInfiniteScroll, 
    IonInfiniteScrollContent, 
    IonItem, 
    IonList, 
    IonTitle, 
    IonToolbar, 
    RouterLink
  ],
  standalone: true,
})
export class PokemonListPage implements OnInit {

  pokemons: any[] = [];
  offset = 0;

  constructor(private pokemonService: PokemonService) {}

  /**
   * Se déclenche à l'ouverture de cette page
   * 
   * Permet de charger les ressources
   */
  ngOnInit() {
    this.loadPokemon();
  }

  /**
   * Fait appel au PokemonService pour récupérer une liste de pokemon
   * 
   * @param event événement optionnel qui déclenche cette fonction (ici le scroll de la page)
   */
  loadPokemon(event?: any) {
    this.pokemonService.getPokemonList(20, this.offset)
      .subscribe((res: any) => {
        this.pokemons = [...this.pokemons, ...res.results];
        this.offset += 20;
        if (event) event.target.complete();
      });
  }
}