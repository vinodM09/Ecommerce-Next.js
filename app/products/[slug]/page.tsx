import ProductActions from "./ProductActions";

interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  inventory: number;
  image?: string;
  category?: string;
}

async function getProduct(slug: string): Promise<Product> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/products/${slug}`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }

  return res.json();
}

export default async function ProductPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const product = await getProduct(slug);

  return (
    <main className="min-h-screen px-4 py-6 md:py-12">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <a
          href="/"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4 md:mb-8 transition-colors duration-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="font-medium">Back to products</span>
        </a>

        {/* Product Card */}
        <div className="glass rounded-2xl md:rounded-3xl overflow-hidden shadow-xl animate-scale-in">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Product Image */}
            <div className="relative aspect-square md:aspect-auto bg-gray-100 overflow-hidden">
              <img
                src={product.image || "https://via.placeholder.com/800x600?text=No+Image"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.category && (
                <div className="absolute top-3 md:top-6 left-3 md:left-6">
                  <span className="px-3 md:px-4 py-1.5 md:py-2 bg-white/90 backdrop-blur-sm text-xs md:text-sm font-semibold text-gray-800 rounded-full shadow-lg">
                    {product.category}
                  </span>
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="p-6 md:p-12 flex flex-col justify-between">
              <div>
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
                  {product.name}
                </h1>
                <p className="text-sm md:text-lg text-gray-600 leading-relaxed mb-4 md:mb-8 line-clamp-3 md:line-clamp-none">
                  {product.description}
                </p>

                {/* Price */}
                <div className="mb-4 md:mb-8">
                  <p className="text-xs md:text-sm text-gray-500 mb-1">Price</p>
                  <p className="text-3xl md:text-4xl font-bold text-gray-900">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </div>

                {/* Stock Info */}
                <div className="mb-6 md:mb-8 p-3 md:p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-sm md:text-base text-gray-700 font-medium">Availability</span>
                    <span className={`px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-semibold ${product.inventory > 0
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                      }`}>
                      {product.inventory > 0
                        ? `${product.inventory} in stock`
                        : 'Out of stock'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <ProductActions productId={product._id} productName={product.name} />

              {/* Meta Info - hidden on mobile */}
              <p className="text-xs text-gray-400 mt-4 md:mt-6 hidden md:block">Last updated 3 mins ago</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}