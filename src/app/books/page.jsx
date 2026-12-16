
import BookCard from './../../components/BookCard';






const getBooks = async () => {
  try {
    const res = await fetch("http://localhost:5000/books");

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    return await res.json();
  } catch (err) {
    console.error(err);
    throw new Error("Failed to Fetch Products");
  }
};

const Books = async () => {
  const books = await getBooks();

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-6 mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Explore Our Library
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Showing {books.length} curated titles across fiction, science, and
              design
            </p>
          </div>

          {/* Static Filter / Sort Bar UI */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-600">
              Total Collection: {books.length} Books
            </span>
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Books;
