import "./App.css";
import ProductCard from "./component/productCard";

function App() {
  return (
    <>
      <ProductCard
        name="Laptop"
        price="100000"
        img="https://picsum.photos/id/1/200/300"
      />

      <ProductCard
        name="Mobile phone"
        price="20000"
        img="https://picsum.photos/id/1/200/300"
      />

      <ProductCard
        name="watch"
        price="2500"
        img="https://picsum.photos/id/1/200/300"
      />
    </>
  );
}

export default App;
