import { Routes } from "@angular/router";
import { CarList } from "./component/car-list/car-list";
import { AddCar } from "./component/add-car/add-car";
export const routes:Routes=[
{path:'', component:CarList},
{path:'add',component:AddCar}
];
