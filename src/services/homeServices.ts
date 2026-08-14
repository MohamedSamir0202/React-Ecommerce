import photo from "../assets/images/photo.png";
import banner from "../assets/images/banner.png";

export type Product = {
  id: number;
  img: string;
  title: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  isNew?: boolean;
};

export const products: Product[] = [
  {
    id: 1,
    img: photo,
    title: "Product 1",
    price: 100,
    oldPrice: 200,
    discount: 50,
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 2,
    img: banner,
    title: "Product 2",
    price: 100,
    oldPrice: 200,
    discount: 50,
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 3,
    img: photo,
    title: "Product 3",
    price: 100,
    oldPrice: 200,
    discount: 50,
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 4,
    img: banner,
    title: "Product 4",
    price: 100,
    oldPrice: 200,
    discount: 50,
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 5,
    img: photo,
    title: "Product 5",
    price: 100,
    oldPrice: 200,
    discount: 50,
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 6,
    img: banner,
    title: "Product 6",
    price: 100,
    oldPrice: 200,
    discount: 50,
    rating: 4.5,
    reviews: 100,
  },
];

export const productsNow: Product[] = [
  {
    id: 7,
    img: photo,
    title: "Product 7",
    price: 100,
    rating: 4.5,
    reviews: 100,
    isNew: false,
  },
  {
    id: 8,
    img: banner,
    title: "Product 8",
    price: 100,
    rating: 4.5,
    reviews: 100,
    isNew: false,
  },
  {
    id: 9,
    img: photo,
    title: "Product 9",
    price: 100,
    rating: 4.5,
    reviews: 100,
    isNew: true,
  },
  {
    id: 10,
    img: banner,
    title: "Product 10",
    price: 100,
    rating: 4.5,
    reviews: 100,
    isNew: false,
  },
  {
    id: 11,
    img: photo,
    title: "Product 11",
    price: 100,
    rating: 4.5,
    reviews: 100,
    isNew: true,
  },
  {
    id: 12,
    img: banner,
    title: "Product 12",
    price: 100,
    rating: 4.5,
    reviews: 100,
    isNew: false,
  },
  {
    id: 13,
    img: photo,
    title: "Product 13",
    price: 100,
    rating: 4.5,
    reviews: 100,
    isNew: true,
  },
  {
    id: 14,
    img: banner,
    title: "Product 14",
    price: 100,
    rating: 4.5,
    reviews: 100,
    isNew: false,
  },
];

export const bestSellingProducts: Product[] = [
  {
    id: 15,
    img: photo,
    title: "Product 15",
    price: 100,
    oldPrice: 200,
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 16,
    img: banner,
    title: "Product 16",
    price: 100,
    oldPrice: 200,
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 17,
    img: photo,
    title: "Product 17",
    price: 100,
    oldPrice: 200,
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 18,
    img: banner,
    title: "Product 18",
    price: 100,
    oldPrice: 200,
    rating: 4.5,
    reviews: 100,
  },
];