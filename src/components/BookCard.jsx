import Link from "next/link";

const BookCard = ({ book }) => {
  const {
    id,
    slug,
    title,
    author,
    thumbnailImage,
    shortSummary,
    genres,
    rating,
    pricing,
    publicationDetails,
  } = book;

  const hasDiscount =
    pricing?.discountPrice !== null && pricing?.discountPrice < pricing?.price;
  const savings = hasDiscount
    ? (pricing.price - pricing.discountPrice).toFixed(2)
    : null;

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* Cover Image & Badges */}
      <div className="relative h-64 w-full overflow-hidden bg-slate-100">
        <img
          src={thumbnailImage}
          alt={title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Discount Badge */}
        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow">
            Save ${savings}
          </span>
        )}

        {/* Stock Pill */}
        {pricing?.inStock ? (
          <span className="absolute top-3 right-3 bg-emerald-500/90 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
            In Stock ({pricing.stockCount})
          </span>
        ) : (
          <span className="absolute top-3 right-3 bg-slate-800/90 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
            Out of Stock
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Genre Tags */}
        <div className="flex flex-wrap gap-1.5 mb-2.5">
          {genres?.slice(0, 2).map((genre, index) => (
            <span
              key={index}
              className={`text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                index === 0
                  ? "text-indigo-600 bg-indigo-50"
                  : "text-slate-600 bg-slate-100"
              }`}
            >
              {genre}
            </span>
          ))}
        </div>

        {/* Title & Author */}
        <h2 className="text-lg font-bold text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
          {title}
        </h2>
        <p className="text-sm text-slate-500 font-medium mt-0.5">
          by {author?.name}
        </p>

        {/* Short Summary */}
        <p className="text-sm text-slate-600 mt-3 line-clamp-2 flex-1">
          {shortSummary}
        </p>

        {/* Rating Row */}
        <div className="flex items-center gap-1.5 mt-4 pt-3 border-t border-slate-100">
          <span className="text-amber-400 text-base">★</span>
          <span className="text-sm font-bold text-slate-800">
            {rating?.average}
          </span>
          <span className="text-xs text-slate-400">
            ({rating?.count?.toLocaleString()} reviews)
          </span>
          <span className="ml-auto text-xs text-slate-400">
            {publicationDetails?.pages} pgs
          </span>
        </div>

        {/* Price & View Details Button */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-baseline gap-2">
            {hasDiscount ? (
              <>
                <span className="text-xl font-extrabold text-slate-900">
                  ${pricing.discountPrice.toFixed(2)}
                </span>
                <span className="text-sm text-slate-400 line-through">
                  ${pricing.price.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-xl font-extrabold text-slate-900">
                ${pricing?.price?.toFixed(2)}
              </span>
            )}
          </div>

          <Link
            href={`/books/${slug || id}`}
            className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-600 transition-colors"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
