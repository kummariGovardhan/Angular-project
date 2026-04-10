import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductserviceService {

  constructor() { }
  products=[
    {productId:'1',
      productName:'paddy',
      productPrice:'2400',
      productModel:'number1',
      productImage:'https://thumbs.dreamstime.com/b/paddy-field-11870763.jpg?w=768'
    },
    {productId:'2',
      productName:'paddy',
      productPrice:'2400',
      productModel:'number1',
      productImage:'https://thumbs.dreamstime.com/b/paddy-field-11870763.jpg?w=768'
    },
    {productId:'3',
      productName:'paddy',
      productPrice:'2400',
      productModel:'number1',
      productImage:'https://thumbs.dreamstime.com/b/paddy-field-11870763.jpg?w=768'
    },
    {productId:'4',
      productName:'paddy',
      productPrice:'2400',
      productModel:'number1',
      productImage:'https://thumbs.dreamstime.com/b/paddy-field-11870763.jpg?w=768'
    },

  ]
  getProducts(){
    return of(this.products)
  }
  addproduct(obj:any){
    this.products.push(obj);
  }
  deleteProduct(ind:any){
    var index = this.products.findIndex(p=>p.productId==ind);
    console.log(this.products)
    if(index!=-1){
      this.products.splice(index,1)
      return "Successfully Deleted"
    }else{
      return "Something Went Wrong"
    }

}
 updateProduct(obj:any){
    var ind=this.products.findIndex((x:any)=>x.id==obj.id);
    if(ind!=-1){
      this.products.splice(ind,1,obj)
      return "Successfully Updated"
    }else{
      return "Oops Something Went Wrong"
    }
  }
cp:any=[];
cart(j:any){
  this.cp.push(j);

}
// cart1(){
//   console.log(this.cp)
//   return of(this.cp)
// }
}

