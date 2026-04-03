import { Component } from '@angular/core';
import { CarService } from '../../services/car';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-car',
  imports: [FormsModule],
  templateUrl: './add-car.html',
  styleUrl: './add-car.css'
})
export class AddCar {

  name: string = '';
  model: string = '';

  constructor(private carService: CarService, private router: Router) {}

  addCar() {
    const newCar = {
      id: Date.now(),
      name: this.name,
      model: this.model
    };

    this.carService.addCar(newCar);
    this.router.navigate(['/']);
  }
}
