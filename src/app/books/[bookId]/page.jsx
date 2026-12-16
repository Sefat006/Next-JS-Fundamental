import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
    try {
        const res = await fetch("http://localhost:5000/books");

        if (!res.ok) {
        return [];
        }

        const books = await res.json();

        return books.slice(0, 5).map((book) => ({
        bookId: book.slug || book.id,
        }));
    } catch (err) {
        console.error("Failed to generate static params for books:", err);
        return [];
    }
}

const BookDetails = async ({ params }) => {
    const { bookId } = await params;

    const res = await fetch(`http://localhost:5000/books/${bookId}`, {
        cache: "no-store",
    });

    if (!res.ok) {
        notFound();
    }

    const book = await res.json();

    const {
        id,
        slug,
        title,
        subtitle,
        author,
        coverImage,
        fullDescription,
        genres,
        tags,
        rating,
        pricing,
        publicationDetails,
        formats,
        sampleExcerpt,
        awards,
        reviews,
    } = book;

    const hasDiscount =
        pricing?.discountPrice !== null &&
        pricing?.discountPrice !== undefined &&
        pricing?.discountPrice < pricing?.price;

    return (
        <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Back Link */}
                <div className="mb-6">
                    <Link
                        href="/books"
                        className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
                    >
                        ← Back to All Books
                    </Link>
                </div>

                {/* Main Book Showcase */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8">
                        {/* Left Column: Cover Image */}
                        <div className="lg:col-span-4">
                            <div className="aspect-[3/4] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                                <img
                                src={coverImage}
                                alt={title}
                                className="h-full w-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Right Column: Info, Pricing, Formats & Description */}
                        <div className="lg:col-span-8 flex flex-col justify-between">
                        <div>
                            {/* Genres */}
                            <div className="flex flex-wrap gap-2 mb-3">
                            {genres?.map((genre, idx) => (
                                <span
                                key={idx}
                                className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full"
                                >
                                {genre}
                                </span>
                            ))}
                            </div>

                            {/* Title & Subtitle */}
                            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                            {title}
                            </h1>
                            {subtitle && (
                            <p className="mt-1.5 text-lg text-slate-500 font-medium">
                                {subtitle}
                            </p>
                            )}

                            {/* Author & Rating Row */}
                            <div className="flex flex-wrap items-center gap-4 mt-4 pb-5 border-b border-slate-100">
                            <span className="text-sm font-semibold text-slate-800">
                                By {author?.name}
                                {author?.nationality ? ` (${author.nationality})` : ""}
                            </span>
                            <span className="text-slate-300">•</span>
                            <div className="flex items-center gap-1.5">
                                <span className="text-amber-400 text-base">★</span>
                                <span className="text-sm font-bold text-slate-900">
                                {rating?.average}
                                </span>
                                <span className="text-xs text-slate-500">
                                ({rating?.count?.toLocaleString()} ratings)
                                </span>
                            </div>
                            </div>

                            {/* Pricing & Stock */}
                            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/70">
                            <div className="flex items-baseline gap-3">
                                {hasDiscount ? (
                                <>
                                    <span className="text-3xl font-extrabold text-slate-900">
                                    ${pricing.discountPrice.toFixed(2)}
                                    </span>
                                    <span className="text-base text-slate-400 line-through">
                                    ${pricing.price.toFixed(2)}
                                    </span>
                                    <span className="text-xs font-semibold bg-rose-100 text-rose-700 px-2.5 py-0.5 rounded-full">
                                    Save $
                                    {(pricing.price - pricing.discountPrice).toFixed(2)}
                                    </span>
                                </>
                                ) : (
                                <span className="text-3xl font-extrabold text-slate-900">
                                    ${pricing?.price?.toFixed(2)}
                                </span>
                                )}
                            </div>

                            <div>
                                {pricing?.inStock ? (
                                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                                    In Stock ({pricing.stockCount} available)
                                </span>
                                ) : (
                                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
                                    Out of Stock
                                </span>
                                )}
                            </div>
                            </div>

                            {/* Available Formats */}
                            {formats?.length > 0 && (
                            <div className="mt-5">
                                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                                Available Formats
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                {formats.map((format, idx) => (
                                    <span
                                    key={idx}
                                    className="text-xs font-medium text-slate-700 bg-white border border-slate-300 px-3 py-1.5 rounded-lg"
                                    >
                                    {format}
                                    </span>
                                ))}
                                </div>
                            </div>
                            )}

                            {/* Full Description */}
                            <div className="mt-6">
                            <h2 className="text-base font-bold text-slate-900 mb-2">
                                Synopsis
                            </h2>
                            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                                {fullDescription}
                            </p>
                            </div>

                            {/* Sample Excerpt */}
                            {sampleExcerpt && (
                            <blockquote className="mt-6 border-l-4 border-indigo-500 bg-indigo-50/40 p-4 rounded-r-xl">
                                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
                                Sample Excerpt
                                </p>
                                <p className="text-sm italic text-slate-700">
                                &ldquo;{sampleExcerpt}&rdquo;
                                </p>
                            </blockquote>
                            )}
                        </div>

                        {/* Tags & Awards */}
                        <div className="mt-6 pt-5 border-t border-slate-100 space-y-3">
                            {tags?.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-xs font-semibold text-slate-500 mr-1">
                                Tags:
                                </span>
                                {tags.map((tag, idx) => (
                                <span
                                    key={idx}
                                    className="text-xs text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md"
                                >
                                    #{tag}
                                </span>
                                ))}
                            </div>
                            )}

                            {awards?.length > 0 && (
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-semibold text-amber-700">
                                Awards:
                                </span>
                                {awards.map((award, idx) => (
                                <span
                                    key={idx}
                                    className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md"
                                >
                                    🏆 {award}
                                </span>
                                ))}
                            </div>
                            )}
                        </div>
                        </div>
                    </div>
                </div>

                {/* Lower Grid: Author Bio, Publication Specs & Rating Breakdown */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
                {/* Author Bio */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-slate-900 mb-3">
                        About the Author
                        </h2>
                        <p className="text-sm font-semibold text-indigo-600 mb-2">
                        {author?.name}
                        </p>
                        <p className="text-sm leading-relaxed text-slate-600">
                        {author?.bio}
                        </p>
                    </div>

                {/* Publication Details */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-slate-900 mb-3">
                        Publication Details
                        </h2>
                        <dl className="divide-y divide-slate-100 text-sm">
                        <div className="py-2 flex justify-between">
                            <dt className="text-slate-500">Publisher</dt>
                            <dd className="font-medium text-slate-900">
                            {publicationDetails?.publisher}
                            </dd>
                        </div>
                        <div className="py-2 flex justify-between">
                            <dt className="text-slate-500">Published</dt>
                            <dd className="font-medium text-slate-900">
                            {publicationDetails?.publishedDate}
                            </dd>
                        </div>
                        <div className="py-2 flex justify-between">
                            <dt className="text-slate-500">Edition</dt>
                            <dd className="font-medium text-slate-900">
                            {publicationDetails?.edition}
                            </dd>
                        </div>
                        <div className="py-2 flex justify-between">
                            <dt className="text-slate-500">Pages</dt>
                            <dd className="font-medium text-slate-900">
                            {publicationDetails?.pages}
                            </dd>
                        </div>
                        <div className="py-2 flex justify-between">
                            <dt className="text-slate-500">Language</dt>
                            <dd className="font-medium text-slate-900">
                            {publicationDetails?.language}
                            </dd>
                        </div>
                        <div className="py-2 flex justify-between">
                            <dt className="text-slate-500">ISBN-13</dt>
                            <dd className="font-medium text-slate-900">
                            {publicationDetails?.isbn13}
                            </dd>
                        </div>
                        <div className="py-2 flex justify-between">
                            <dt className="text-slate-500">Dimensions</dt>
                            <dd className="font-medium text-slate-900">
                            {publicationDetails?.dimensions}
                            </dd>
                        </div>
                        <div className="py-2 flex justify-between">
                            <dt className="text-slate-500">Weight</dt>
                            <dd className="font-medium text-slate-900">
                            {publicationDetails?.weightGrams} g
                            </dd>
                        </div>
                        </dl>
                    </div>

                {/* Rating Breakdown */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-slate-900 mb-3">
                        Rating Breakdown
                        </h2>
                        <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-3xl font-extrabold text-slate-900">
                            {rating?.average}
                        </span>
                        <span className="text-sm text-slate-500">
                            out of 5 ({rating?.count?.toLocaleString()} reviews)
                        </span>
                        </div>

                        <div className="space-y-2.5">
                        {[5, 4, 3, 2, 1].map((star) => {
                            const starCount = rating?.breakdown?.[star] ?? 0;
                            const percentage = rating?.count
                            ? Math.round((starCount / rating.count) * 100)
                            : 0;

                            return (
                            <div key={star} className="flex items-center gap-3 text-xs">
                                <span className="w-10 font-semibold text-slate-700">
                                {star} ★
                                </span>
                                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-amber-400 rounded-full"
                                    style={{ width: `${percentage}%` }}
                                />
                                </div>
                                <span className="w-14 text-right text-slate-500">
                                {starCount.toLocaleString()}
                                </span>
                            </div>
                            );
                        })}
                        </div>
                    </div>
                </div>

                {/* Reader Reviews */}
                {reviews?.length > 0 && (
                <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-slate-900 mb-4">
                    Reader Reviews ({reviews.length})
                    </h2>
                    <div className="divide-y divide-slate-100">
                    {reviews.map((rev) => (
                        <div key={rev.reviewId} className="py-4 first:pt-0 last:pb-0">
                            <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-slate-900">
                                    {rev.user}
                                </span>
                                <span className="text-xs font-semibold text-amber-500">
                                    {"★".repeat(rev.rating)}
                                </span>
                                </div>
                                <span className="text-xs text-slate-400">{rev.date}</span>
                            </div>
                        <p className="text-sm text-slate-600">{rev.comment}</p>
                        </div>
                    ))}
                    </div>
                </div>
                )}

                {/* Hidden reference anchor if needed */}
                <span className="hidden" data-book-id={id} data-book-slug={slug} />
            </div>
        </div>
    );
};

export default BookDetails;
