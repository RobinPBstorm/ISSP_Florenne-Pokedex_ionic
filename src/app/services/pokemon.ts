import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  private api = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  /**
   * Permet d'aller récupèrer une liste de pokémon.
   * 
   * @param limit définit la taille de la liste (par défaut 20)
   * @param offset donne l'index de départ (0 par défaut)
   * @returns 
   */
  getPokemonList(limit = 20, offset = 0) {
    return this.http.get<any>(`${this.api}/pokemon?limit=${limit}&offset=${offset}`);
  }

  /**
   * permet de récupérer les informations d'un pokemon
   * 
   * @param id id ou nom du poikémon à rechercher
   * @returns 
   */
  getPokemon(id: string) {
    return this.http.get<any>(`${this.api}/pokemon/${id}`);
  }
}