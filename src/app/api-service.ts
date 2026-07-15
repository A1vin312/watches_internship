import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient){}
  getAllProducts(){
    return this.http.get("http://localhost:3000/watches")
  }

  getproductDetails(id: any){
    return this.http.get(`http://localhost:3000/watches/${id}`)
  }
}
