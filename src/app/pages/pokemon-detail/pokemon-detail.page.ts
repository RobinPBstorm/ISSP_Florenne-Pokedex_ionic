import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Haptics } from '@capacitor/haptics';
import { arrowBackOutline } from 'ionicons/icons';
import { 
  IonButton,
  IonCard,
  IonCardContent,
  IonChip,
  IonContent, 
  IonHeader,
  IonIcon,
  IonItem,
  IonItemOptions, 
  IonItemSliding, 
  IonTitle, 
  IonToolbar 
} from '@ionic/angular/standalone';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PokemonService } from '../../services/pokemon';
import { TYPE_COLORS } from '../../shared/pokemon-colors';

@Component({
  selector: 'app-pokemon-detail',
  templateUrl: './pokemon-detail.page.html',
  styleUrls: ['./pokemon-detail.page.scss'],
  imports: [
    CommonModule,
    IonButton,
    IonCard,
    IonCardContent,
    IonChip,
    IonContent,
    IonHeader,
    IonIcon,
    IonItem,
    IonItemOptions,  
    IonItemSliding, 
    IonTitle,
    IonToolbar, 
    RouterLink
  ],
  standalone: true,
})
export class PokemonDetailPage implements OnInit {
  pokemon: any;
  mainColor = '#ffffff';
  TYPE_COLORS = TYPE_COLORS;
  
  arrowBackOutline = arrowBackOutline;

  constructor(
    private route: ActivatedRoute,
    private pokemonService: PokemonService,
    private router: Router,
  ) {}

  /**
   * Se déclenche à l'ouverture de cette page
   * 
   * Permet de charger les ressources
   */
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.pokemonService.getPokemon(id)
      .subscribe(res => {
        this.pokemon = res;
        console.log(this.pokemon);

        const mainType = res.types[0].type.name;
        this.mainColor = TYPE_COLORS[mainType] || '#ffffff';
      });
    }
  }
  /**
   * Joue le cri du pokémon et déclenche les vibrations sur téléphone
   */
  async scream() {
    if (this.pokemon?.cries?.latest) {
      const audio = new Audio(this.pokemon.cries.latest);
      audio.play();
    }
    await Haptics.vibrate();
  }
  /**
   * Navigue vers le pokémon précédent dans la liste
   */
  onSwipeLeft() {
      this.router.navigate(['/pokemon', this.pokemon.id - 1]);
  }
  /**
   * Navigue vers le pokémon suivant dans la liste
   */
  onSwipeRight() {
      this.router.navigate(['/pokemon', this.pokemon.id + 1]);
  }

}