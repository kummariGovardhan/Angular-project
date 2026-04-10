import { Component } from '@angular/core';
import { ProductserviceService } from '../service/productservice.service';

@Component({
  selector: 'app-manage',
  templateUrl: './manage.component.html',
  styleUrl: './manage.component.css'
})
export class ManageComponent {
constructor(private t:ProductserviceService){}
products:any;
    ngOnInit(){
     this.t.getProducts().subscribe((res)=>{
      this.products=res;
     })
    }
    result:any;
    deleteNow(ind:any){
      this.result = this.t.deleteProduct(ind);
     
      alert(this.result)
    }
    dummy={
      id:'',
      name:'',
      price:'',
      description:'',
      image:'',
      category:''
    };
    updateNow(obj:any){
      this .dummy=obj;
      console.log(this.dummy)

    }
    updateProductNow(){
      this.result=this.t.updateProduct(this.dummy)
      alert(this.result)
    }
   
}
