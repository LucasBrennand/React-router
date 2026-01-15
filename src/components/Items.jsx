import { Link } from "react-router";
import products from "../products.json";

function Items() {
  return (
    <div className="grid grid-cols-3 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="border p-4 rounded hover:cursor-pointer hover:scale-110 duration-100"
        >
          <Link key={product.id} to={`/products/${product.id}`}>
            <img
              src={product.image}
              alt={product.name}
              className="h-40 w-full object-cover"
            />
            <h1 className="text-xl font-bold">{product.name}</h1>
            <p>{product.description}</p>
            <p className="font-semibold">${product.price}</p>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Items;
