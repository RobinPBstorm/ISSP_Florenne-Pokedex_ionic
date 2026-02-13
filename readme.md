
# Avant de commencer

## Installer Node JS 

[Page d'accueil de node js pour aller le télécharger](https://nodejs.org/en)

**Node Js** va permet d'utiliser JavaScript hors d'un navigateur. 

Il s'accompagne de **npm** (compris lors de l'installation de node). npm donne l'accés à des bibliothéques de classes qui nous seront utile pour nos projet.

Pour tester que l'installation s'est bien passé:
```bash
node --version
npm --version
```

## Installer l'invite de commande Ionic

via npm nous allons installer la Command Line Interface d'ionic sur notre machine:

```bash
npm install -g @ionic/cli
```

on teste si l'installation s'est bien passé:

```bash
ionic --version
```

## Bonus: pour tester sur votre téléphone

Pour tester nos app, on peut soit voir dans un navigateur web, soit utiliser **Android Studio**: [ici](https://developer.android.com/studio?hl=fr)./
Avec android studio, nous pourrons mettre nos projet dans un smartphone virtuel ou relier nos appareil pour le tester en direct.


[page d'accueil du site d'android studio](https://developer.android.com/studio?hl=fr)

# Si vous importez le projet depuis git

Utiliser la commande, pour importer les dépendances:

```bash
npm install
```

Un dossier node_modules sera créé avec tous les fichiers

# Pour commencer

Dans le dossier qui accueil accueillera votre projet:

```bash
ionic start
```

Cette commande peut être suivi d'autre paramétre. /
Mais si nous le laissons vide, nous aurons des choix parmis différente question dans le prompt.

```
Use the app creation wizard? (Y/n)
```
Utiliser l'assistant de création d'application ?

Y => on est redigé sur le site d'ionic pour la création

<span style="color:red">
/!\ Cette option nécite de créer un compte sur le site ionic
</span>

```
Pick a framework!

? Framework: (Use arrow keys)
> Angular | https://angular.io 
  React   | https://reactjs.org 
  Vue     | https://vuejs.org 
```
*Prenez un framework!*

Nous avons ici le choix du framework JavaScript utiliser dans notre projet. /
Cela impactera la structure de celui-ci.

Dans cet exemple, j'ai choisi **Angular**.

```
? Project name: 
```
*nom du projet*

nous pouvons donner le nom de notre projet

```
? Starter template: (Use arrow keys)
> tabs         | A starting project with a simple tabbed interface 
  sidemenu     | A starting project with a side menu with navigation in the content area 
  blank        | A blank starter project 
  list         | A starting project with a list 
  my-first-app | A template for the "Build Your First App" tutorial 
```
*Template de démarrage: (utiliser les touches de fléche)*

Nous avons la possibilté de commencer avec une base.

Pour l'exemple, je suis partit d'un projet vide => blank.


**Si vous avez choisi Angular**

```
? Would you like to build your app with Standalone Components or NgModules? 

 (Use arrow keys)
> Standalone
  NgModules
```
*Voulez-vous créer votre application avec des composants en standalone ou via des modules?*

Pour simplifer le propos, Angular évolue beaucoup. /
Le standalone est l'option par défaut dans les nouveau projet angular. /
Cela implique de gére tous les imports des ressources dans chacun des fichiers.

Le standalone est mon choix ici.


Laissons le temps de la création de notre projet par ionic 


```
? Create free Ionic account? (y/N) 
```
*Créer un compte ionic gratuit ?*

Il nous propose de créer un compte ionic.

# Tester son app dans un navigateur

On lancer la commande:

```bash
ionic serve
```

Une fois lancée, ionic tente de compiler le projet./
Si la compilation s'est bien passée, alors il simulera un server avec le port 8100 par défaut et un onglet s'ouvera.

# Créer une page

Pour créer une nouvelle page, on peut utiliser ceci:

```bash
ionic generate page nom-dossier/nom-page
```

Si nom-dossier ne désigne pas encore dossier existant, il le créera./
Dans le cas d'un projet Angular, une page est composé au minimum de 3 fichiers:
 - un **.ts** qui contiendra la logique
 - un **.html** qui donnera la structure de la page
 - un **.scss** qui modifiera le style de cette page exclusivement

 Parfois, il peut être accompagné d'un fichier **.spec.ts**. /
 Ce fichier est utilisé pour des tests unitaires (création de test automatisé).

# Pour naviguer entre les pages

Si nous avons plus d'une page, nous allons devoir gérer la navigation entre elles.

D'abord, nous allons définir les routes dans **src/app/app.routes.ts**

```ts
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
```

Dans nos pages, nous devons importer ceci dans le fichier ts:
```ts
import { RouterLink, Router } from '@angular/router';
...

@Component({
  imports: [ RouterLink, ...],
  ...
})
```

Par exemple, on place lien sur chaque éléments de ma liste de pokémon:
```html
<!-- la route "pokemon/:id" est employé avec la valeur de pokemon.name comme id -->
<ion-item [routerLink]="['/pokemon', pokemon.name]">
  {{ pokemon.name | titlecase }}
</ion-item>
```

Un autre exemple, si je souhaite réaliser une navigation dans une fonction (dans le ts, on utilise router):
```ts
// injecte router dans notre composant dés sa création
constructor(
    private router: Router,
    ...
  ) {}

  onSwipeLeft() {
      // utilise la route "/pokemon/:id" avec pokemon.id - 1 comme id
      this.router.navigate(['/pokemon', this.pokemon.id - 1]);
  }
```

# Utiliser les composants UI de Ionic

Ionic posséde une liste de composant d'interface utilisateur prêt à l'emploi: [ici](https://ionicframework.com/docs/components)

Sur le site, on trouvera des exemples avec du code pour l'exploiter. /

<span style="color:red">
/!\ Pensez bien à import le composant dans le fichier ts.
Sinon le projet ne compilera pas
</span>

# Crée un service

Dans certains cas, nous centraliserons des éléments logiques quand elles touchent à plusieurs page./
Dans ce cas, on créera un service

```bash
ionic generate service nom-dossier/nom-service
```

Dans cet exemple, le service sert à lancer des requêtes HTTP à la pokeapi ([lien du site](https://pokeapi.co/))

Pour l'utiliser dans vos page, vous devrez l'importer et l'injecter via le constucteur.

```ts
// import du service
import { PokemonService } from '../../services/pokemon';
...

  // injection du service dans le constructeur
  constructor(
    private pokemonService: PokemonService,
    ...
  ) {}

  // exemple d'utilisation
  ngOnInit() {
      this.pokemonService.getPokemon(1) {
        ...
      }
  }
```

Dans le cas spécifique d'une requête HTTP, j'ai dû ajouter un import dans le main.ts:
```ts
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  providers: [
    ...
    provideHttpClient(),
    ...
  ],
});
```

# Créer un apk

Si le projet n'a pas encore de dossier android, on peut le généré avec cette commande:

```bash
ionic capacitor add android 
```

En cas de modification, nous mettrons à jour les fichiers dans le dossier android avec:

```bash
ionic capacitor sync android
```

Le plus simple pour la suite est d'utiliser **Android Studio**.\
Pour y envoyer notre projet, on peut utiliser la commande:
```bash
ionic capacitor open android
```

Une fois Android Studio lancé, on peut choisir **Build**, **Generate app Bundles or APKs**, **Generate APKs**

# Jouer avec les fonctionnalité native de notre téléphone

Avec Ionic, nous pouvons exploiter la capacité native de nos téléphone: [ici](https://ionicframework.com/docs/native)

Dans cette exemple, c'est **[Haptics](https://ionicframework.com/docs/native/haptics)** qui est utilisé./
Haptics exploitent les vibrations du téléphone.

Pour ce faire, il faut installer le package Haptics de capacitor:
```bash
npm install @capacitor/haptics
npx cap sync
```

Une fois l'installation faite, nous devons importer Haptics dans notre fichier ts:
```ts
// ImpactStyle sert pour certaine vibration mais toute les vibrations ne le nécessite pas
import { Haptics, ImpactStyle } from '@capacitor/haptics';
```

ensuite, nous pourrons le placer dans une fonction:
```ts
const hapticsVibrate = async () => {
  await Haptics.vibrate(200);
  
  // si aucun temps n'est indiqué, c'est 300milisecondes par défaut 
  await Haptics.vibrate();

};
```