import { Component } from '@angular/core';

@Component({
  selector: 'app-all-pro',
  templateUrl: './all-pro.component.html',
  styleUrls: ['./all-pro.component.css']
})
export class AllProComponent {




products: any = [
  {
    id: 1,
    name: "Comfy Chair",
    description: "Soft and cozy chair perfect for living room.",
    price: 299.0,
    image:
      "https://images.pexels.com/photos/271795/pexels-photo-271795.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 2,
    name: "Clean Chair",
    description: "Minimalist chair with elegant wooden legs.",
    price: 149.0,
    image:
      "https://images.pexels.com/photos/776656/pexels-photo-776656.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 3,
    name: "Special Plant",
    description: "Indoor plant to freshen up your space.",
    price: 99.0,
    image:
      "https://images.pexels.com/photos/5699665/pexels-photo-5699665.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 4,
    name: "Modern Sofa",
    description: "Sleek 3-seater sofa with soft cushions.",
    price: 499.0,
    image:
      "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 5,
    name: "Wooden Table",
    description: "Sturdy wooden dining table for family meals.",
    price: 299.0,
    image:
      "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 6,
    name: "Office Chair",
    description: "Ergonomic office chair with adjustable height.",
    price: 199.0,
    image:
      "https://images.pexels.com/photos/4348404/pexels-photo-4348404.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 7,
    name: "Night Lamp",
    description: "Decorative lamp with warm lighting.",
    price: 49.0,
    image:
      "https://images.pexels.com/photos/112811/pexels-photo-112811.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 8,
    name: "Wall Clock",
    description: "Modern wall clock with elegant design.",
    price: 35.0,
    image:
      "https://images.pexels.com/photos/212296/pexels-photo-212296.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 9,
    name: "Coffee Table",
    description: "Small coffee table for living room setup.",
    price: 89.0,
    image:
      "https://images.pexels.com/photos/1866145/pexels-photo-1866145.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 10,
    name: "Bookshelf",
    description: "Tall wooden bookshelf for your books and decor.",
    price: 159.0,
    image:
      "data:image/jpeg;base64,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",
  },
  {
    id: 11,
    name: "Recliner Chair",
    description: "Comfortable recliner for relaxing evenings.",
    price: 399.0,
    image:
      "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 12,
    name: "Plant Pot",
    description: "Stylish pot for indoor plants.",
    price: 29.0,
    image:
      "https://images.pexels.com/photos/450035/pexels-photo-450035.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 13,
    name: "Dining Chair",
    description: "Elegant chair for your dining table.",
    price: 79.0,
    image:
      "https://images.pexels.com/photos/2589191/pexels-photo-2589191.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 14,
    name: "Floor Rug",
    description: "Soft floor rug with modern patterns.",
    price: 120.0,
    image:
      "https://images.pexels.com/photos/276671/pexels-photo-276671.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
];


}
