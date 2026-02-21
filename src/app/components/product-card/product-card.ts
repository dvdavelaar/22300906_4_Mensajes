//Archivo Controlador (MVC)
import { Component, Input } from '@angular/core';
import { Product } from '../../models/producto';

@Component({
  selector: 'app-product-card', //Para la etiqueta <app-product-card>
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css'],
})
export class ProductCardComponent {
  @Input({required:true})product!:Product;
}
