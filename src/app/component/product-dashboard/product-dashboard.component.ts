import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Iproduct } from 'src/app/model/product';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {
 products: Array<Iproduct> = []
  constructor(
    private _productService: ProductService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this._productService.fetchProducts()
      .subscribe({
        next: data => {
          this.products = data
          if (this.products.length > 0) {
            this._router.navigate(['/product',
              this.products[0].pid
            ]);
          }
        },
        error: err => {
          console.log(err)
        }
      })
  }

  trackByProductId(index: number, product: Iproduct): string {
    return product.pid;


  }

}
