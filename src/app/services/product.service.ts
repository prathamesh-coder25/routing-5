import { Injectable } from '@angular/core';
import { Iproduct, Ires } from '../model/product';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
productArr: Array<Iproduct> = [
  {
  pname: 'Apple iPad Air',
  pid: '308',
  pstatus: 'Dispatched',
  canReturn: 1,
  image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300'
},
{
  pname: 'Logitech MX Master 3S Mouse',
  pid: '309',
  pstatus: 'In-Progress',
  canReturn: 1,
  image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300'
},
{
  pname: 'PlayStation 5 Console',
  pid: '310',
  pstatus: 'Delivered',
  canReturn: 0,
  image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=300'
}
]
  constructor() { }


  fetchProducts(): Observable<Iproduct[]>{
    return of(this.productArr)
  }

  fetchProductById(id:string){
    let productObj=this.productArr.find(p=>p.pid===id)!
    return of(productObj)

  }

  createProduct(product:Iproduct): Observable<Ires<Iproduct>> {
    this.productArr.unshift(product)

    return of ({
      msg : `The new product with id ${product.pid} is created successfully`,
      data : product
    })

  }

  updateProduct(product: Iproduct){
    let getIndex = this.productArr.findIndex(p => p.pid === product.pid)
    this.productArr[getIndex] = product
    return of ({
      msg : `The product with id ${product.pid} is updated successfully !!!`,
      data : product
    })

  }

  removeProduct(id:string): Observable<Ires<Iproduct>>{
    let getIndex = this.productArr.findIndex(p => p.pid === id)
    let product =  this.productArr.splice(getIndex, 1)
    return of ({
      msg : `The product with id  ${product[0].pid} is removed successfully !!!`,
      data : product[0]
    })

  }
}
