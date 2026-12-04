
import { useEffect, useState } from "react"
import { getJSON } from "../api/client"
import { ShoppingBag, Star } from "lucide-react"

function ProductSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="h-48 bg-slate-200" />
      <div className="space-y-3 p-4">
        <div className="h-4 rounded bg-slate-200" />
        <div className="h-4 w-1/2 rounded bg-slate-200" />
        <div className="h-5 w-1/3 rounded bg-slate-200" />
      </div>
    </div>
  )
}

export default function ProductsGrid() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getJSON(
          "https://dummyjson.com/products?limit=12"
        )
        setProducts([...data.products].reverse())
      } catch (err) {
        setError(err.message || "Unable to load products.")
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
          <ShoppingBag size={22} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Product Explorer
          </h2>
          <p className="text-sm text-slate-500">
            Products fetched from DummyJSON
          </p>
        </div>
      </div>

      {loading && (
        <div
          role="status"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {Array.from({ length: 12 }, (_, index) => (
            <ProductSkeleton key={index} />
          ))}
          <span className="sr-only">Loading products...</span>
        </div>
      )}

      {error && (
        <div role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map(({ id, title, price, thumbnail, rating }) => (
            <article
              key={id}
              className="overflow-hidden rounded-2xl border border-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-48 items-center justify-center bg-slate-50 p-4">
                <img
                  src={thumbnail}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="space-y-3 p-4">
                <h3 className="line-clamp-2 min-h-12 font-semibold text-slate-800">
                  {title}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-emerald-700">
                    ${price}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-amber-600">
                    <Star size={15} fill="currentColor" />
                    {rating}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
