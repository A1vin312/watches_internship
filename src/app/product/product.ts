import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from "../card/card";
import { NgClass } from "../../../node_modules/@angular/common/types/_common_module-chunk";
import { ApiService } from '../api-service';

@Component({
  selector: 'app-product',
  
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  data: any =[];

  constructor(private api: ApiService, private cdr: ChangeDetectorRef){}

  ngOnInit(){
    this.api.getAllProducts().subscribe((res:any)=>{
      this.data=res
      this.cdr.detectChanges()
    })

  }
















  // data: any=[
  //   // <!{
  //   // id: 1,
  //   // name: "Lap",
  //   // description: "Immersive Sound",
  //   // price: 2999,
  //   // image:"https://dellstatic.luroconnect.com/media/catalog/product/cache/74ae05ef3745aec30d7f5a287debd7f5/c/d/cda16250cto04rino-1.jpg"
  //   // },

  //   // {
  //   // id: 2,
  //   // name: "Lap2",
  //   // description: "Strong Immersive Sound",
  //   // price: 5999,
  //   // image:"https://dellstatic.luroconnect.com/media/catalog/product/cache/5f704e6aa33c3957984e2ef368cc77b5/s/3/s3225qs_main_img.png"
  //   // },

  //   // {
  //   // id: 3,
  //   // name: "Lap3",
  //   // description: " Very Strong Immersive Sound",
  //   // price: 7999,
  //   // image:"https://dellstatic.luroconnect.com/media/catalog/product/cache/5f704e6aa33c3957984e2ef368cc77b5/1/_/1_1__1.jpg"
  //   // }
  // ];
}
