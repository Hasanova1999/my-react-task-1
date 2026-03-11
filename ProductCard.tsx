// 1. TYPESCRIPT INTERFACE: Məhsulun obyekt strukturunu təyin edirik
// Bu interface sayəsində səhv data göndərildikdə TypeScript bizə xəbərdarlıq edəcək
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  inStock: boolean; // Məhsul anbarlarda varmı? (true/false)
}
// 2. PROPS: UserCard komponenti üçün props tipini təyin edirik
interface ProductCardProps {
  product: Product; // Bütün product obyektini prop kimi qəbul edirik
}
// 3. KOMPONENT: Tək bir məhsulu göstərən kart komponenti
// Props olaraq yuxarıda təyin etdiyimiz tiplə (ProductCardProps) data qəbul edir
const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>{product.name}</h3>
      <p>Kateqoriya: {product.category}</p>
      {/* Cədvəl üzərində JavaScript ifadəsi yazmaq üçün {} istifadə edirik */}
      <p>
        Qiymət: <strong>{product.price.toFixed(2)} AZN</strong>
      </p>
      {/* 4. ŞƏRTİ RENDER (Conditional Rendering): Əgər inStock true-dursa yaşıl badge, deyilsə qırmızı badge göstəririk */}
      {product.inStock ? (
        <span
          style={{
            backgroundColor: "green",
            color: "white",
            padding: "5px",
            borderRadius: "4px",
          }}
        >
          Stokda var
        </span>
      ) : (
        <span
          style={{
            backgroundColor: "red",
            color: "white",
            padding: "5px",
            borderRadius: "4px",
          }}
        >
          Bitib
        </span>
      )}
    </div>
  );
};
export default ProductCard;

import React from "react";
import "./App.css"; // Əgər stil vermək istəsəniz CSS faylı əlavə edə bilərsiniz
import ProductCard, { type Product } from "./ProductCard";
// 5. ƏSAS KOMPONENT (Parent Component): Bütün tətbiqi idarə edir
function ProductList() {
  // Nümunə məlumat (Mock data) — Normal layihələrdə bu API-dən (backend-dən) gəlir
  // Array-in tipinin Product[] (Product array) olduğunu qeyd edirik
  const productsList: Product[] = [
    {
      id: 1,
      name: "MacBook Air M2",
      price: 2399,
      category: "Noutbuk",
      inStock: true,
    },
    {
      id: 2,
      name: "iPhone 15 Pro",
      price: 2599,
      category: "Smartfon",
      inStock: false,
    },
    {
      id: 3,
      name: "AirPods Pro 2",
      price: 549,
      category: "Qulaqlıq",
      inStock: true,
    },
    {
      id: 4,
      name: "Apple Watch Series 9",
      price: 899,
      category: "Ağıllı Saat",
      inStock: true,
    },
  ];
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Apple Məhsulları KataloQU</h1>
      <p>Cəmi məhsul: {productsList.length}</p>
      {/*
        6. SİYAHI RENDER (List Rendering):
        .map() metodu ilə Array içərisindəki hər bir elementi döndərik (dövr edirik)
        və hər biri üçün <ProductCard /> komponenti yaradırıq.
        DİQQƏT: Hər bir iterasiyada React sürətli işləyə bilsin deyə "key" prop-u vermək mütləqdir!
      */}
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}
      >
        {productsList.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}
export default ProductList;

import "./App.css";
import ProductList from "./layput/ProductList";
function App() {
  return (
    <>
      <ProductList />
    </>
  );
}
export default App;

