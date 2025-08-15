import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  products = [
  { image: 'assets/pot.avif', alt: 'Clay pot' },
  { image: 'assets/sofa.avif', alt: 'Modern sofa'},
  { image: 'assets/sofacushion.avif', alt: 'Cushion on sofa'},
  { image: 'assets/ss.avif', alt: 'Side stool'}
];

}
