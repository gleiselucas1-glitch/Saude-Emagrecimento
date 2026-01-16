
export interface Recipe {
  id: number;
  name: string;
  category: string;
  time: number;
  servings: number;
  ingredients: string[];
  instructions: string[];
  image: string;
}
