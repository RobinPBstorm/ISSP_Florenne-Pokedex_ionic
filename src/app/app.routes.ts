import { Routes } from '@angular/router';

// définition des routes
export const routes: Routes = [
  // première route
  {
    // chemin
    path: 'pokemon',
    // composant/page à charger
    loadComponent: () =>
      import('./pages/pokemon-list/pokemon-list.page')
        .then(m => m.PokemonListPage)
  },
  // deuxiéme route
  {
    // ce chemin fonctionne avec un id non définit
    // pokemon/1 ou pokemon/pikachu correspond à cette route
    path: 'pokemon/:id',
    loadComponent: () =>
      import('./pages/pokemon-detail/pokemon-detail.page')
        .then(m => m.PokemonDetailPage)
  },
  // redirection pour l'allumage/première connection
  {
    path: '',
    redirectTo: 'pokemon',
    pathMatch: 'full',
  },
];