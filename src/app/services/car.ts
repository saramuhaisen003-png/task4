import { Injectable } from '@angular/core';
import{Car} from '../car';
@Injectable({
  providedIn: 'root',
})
export class CarService {
cars: Car[]= [];

getCars(){
return this.cars;
}

addCar(car:Car){
this.cars.push(car);
}
deleteCar(id:number){
this.cars =this.cars.filter(c=>c.id !==id);
}
}
