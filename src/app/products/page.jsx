import Product from "@/components/Product";

const getProducts = async () => {
  try {
    const res = await fetch("http://localhost:5000/products", {
      cache: "force-cache",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    return await res.json();
  } catch (err) {
    console.error(err);
    throw new Error("Failed to Fetch Products");
  }
};

const Products = async () => {
  const products = await getProducts();
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          All Products ({products.length})
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Products;
