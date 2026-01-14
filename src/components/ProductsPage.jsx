import Header from "./Header";
import ProductsContainer from "./ProductsContainer";

function ProductsPage() {
  return (
    <section className="h-dvh flex w-full justify-center bg-[linear-gradient(90deg,rgba(94,209,255,1)0%,rgba(87,199,133,1)70%,rgba(237,221,83,1)100%)]">
      <Header />
      <ProductsContainer/>
    </section>
  );
}

export default ProductsPage;
