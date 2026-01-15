import Header from "./Header";
import { useParams } from "react-router";
import products from "../products.json"

function ProductDetail(props) {
  const {id} = useParams()
  const product = products.find(product => product.id === Number(id))
  if (!product) {
    return <h2>Product not found</h2>
  }
  return (
    <section className="h-dvh flex w-full items-center justify-center bg-[linear-gradient(90deg,rgba(94,209,255,1)0%,rgba(87,199,133,1)70%,rgba(237,221,83,1)100%)]">
      <Header />
      <div>
        <img src={product.image} alt="product image" />
        <h1>{product.name}</h1>
        <p>{product.description}</p>
      </div>
    </section>
  );
}

export default ProductDetail;
