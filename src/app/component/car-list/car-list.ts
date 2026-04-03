import { Component } from '@angular/core';
import { CarService } from '../../services/car';
import { Car } from '../../car';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-car-list',
  imports: [RouterLink, CommonModule],
  templateUrl: './car-list.html',
  styleUrl: './car-list.css'
})
export class CarList {
  cars: Car[] = [];

  constructor(private carService: CarService) {}

  ngOnInit() {
    this.cars = this.carService.getCars();
  }

  deleteCar(id: number) {
    this.carService.deleteCar(id);
    this.cars = this.carService.getCars();
  }
}