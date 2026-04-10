import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductserviceService } from '../service/productservice.service';

@Component({
  selector: 'app-addproducts',
  templateUrl: './addproducts.component.html',
  styleUrl: './addproducts.component.css'
})
export class AddproductsComponent {

  productForm:FormGroup=new FormGroup({});
  constructor(private fb: FormBuilder,private service:ProductserviceService){
    this.productForm=this.fb.group({
      productId:['',Validators.required],
      productName:['',Validators.required],
      productPrice:['',Validators.required],
      productModel:['',Validators.required],
      productImage:['',Validators.required]

    });
  }



addNow(){
  this.service.addproduct(this.productForm.value);
}
}

