import { Component } from '@angular/core';
import { ProductserviceService } from '../service/productservice.service';

@Component({
  selector: 'app-veiwproduct',
  templateUrl: './veiwproduct.component.html',
  styleUrl: './veiwproduct.component.css'
})
export class VeiwproductComponent {
  constructor(private service:ProductserviceService){}
  products:any;
  ngOnInit(){
    this.service.getProducts().subscribe((res:any)=>{
      this.products=res;
    })
  }

}
