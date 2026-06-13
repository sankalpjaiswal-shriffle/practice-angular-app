import { Component } from '@angular/core';
import { FoodService } from '../../services/food.service';

@Component({
  selector: 'app-food-component',
  templateUrl: './food-component.component.html',
  styleUrls: ['./food-component.component.css'],
})
export class FoodComponentComponent {
  constructor(private foodService: FoodService) {}

  foodItems = this.foodService.getFoodItems();
}
