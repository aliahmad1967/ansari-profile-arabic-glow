import React from 'react';
import Layout from '../components/Layout'; // Assuming Layout component handles overall page structure
import { useBooks, Book, ReadingStatus } from '../contexts/BooksContext'; // Import useBooks, Book type, and ReadingStatus

const BooksPage: React.FC = () => {
  const { books, addBook, updateBookStatus, updateBookRating, updateBookCoverImage } = useBooks(); // Get books, addBook, updateBookStatus, updateBookRating, and updateBookCoverImage function from context

  // Placeholder function to add a sample book for testing
  const handleAddSampleBook = () => {
    const sampleTitle = `Sample Book ${books.length + 1}`;
    addBook({ title: sampleTitle });
  };

  return (
    <Layout>
      <section className="py-12 section-container">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">كتبي</h1>
          {/* Button to add a sample book, for testing purposes */}
          <button
            onClick={handleAddSampleBook}
            className="px-4 py-2 bg-ansari-green text-white rounded hover:bg-ansari-green-dark transition-colors"
          >
            إضافة كتاب تجريبي
          </button>
        </div>

        {books.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-xl text-gray-400">قائمة كتبك فارغة. أضف بعض الكتب لتبدأ!</p>
            {/* You can add a more prominent "Add Book" button or guide here later */}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book: Book) => (
              <div key={book.id} className="p-4 border rounded-lg shadow-lg bg-ansari-lightgray flex flex-col justify-between text-right"> {/* Added text-right */}
                <div>
                  <h2 className="text-2xl font-semibold text-ansari-black mb-2">{book.title}</h2>
                  {/* Status display with conditional styling */}
                  <div className={`mt-1 ${
                    book.status === 'Completed' ? 'text-green-500' :
                    book.status === 'Reading' ? 'text-blue-500' :
                    'text-gray-500'
                  }`}>
                    <p>الحالة: {book.status === "Not Started" ? "لم تبدأ" : book.status === "Reading" ? "تقرأ حالياً" : "مكتملة"}</p>
                  </div>

                  {/* Rating display */}
                  <div className="mt-2">
                    <p className="text-gray-500">التقييم: {book.rating > 0 ? `${book.rating}/5 نجوم` : 'لم تقيّم'}</p>
                  </div>
                </div>

                {/* Status dropdown */}
                <div className="mt-4"> {/* Added mt-4 for spacing from title/details for better visual separation */}
                  <label htmlFor={`status-${book.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                    تغيير الحالة:
                  </label>
                  <select
                    id={`status-${book.id}`}
                    value={book.status}
                    onChange={(e) => updateBookStatus(book.id, e.target.value as ReadingStatus)}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-ansari-green focus:border-ansari-green sm:text-sm rounded-md bg-white text-ansari-black"
                  >
                    <option value="Not Started">لم تبدأ</option>
                    <option value="Reading">تقرأ حالياً</option>
                    <option value="Completed">مكتملة</option>
                  </select>
                </div>

                {/* Rating dropdown */}
                <div className="mt-2">
                  <label htmlFor={`rating-${book.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                    تغيير التقييم:
                  </label>
                  <select
                    id={`rating-${book.id}`}
                    value={book.rating}
                    onChange={(e) => updateBookRating(book.id, parseInt(e.target.value, 10))}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-ansari-green focus:border-ansari-green sm:text-sm rounded-md bg-white text-ansari-black"
                  >
                    <option value="0">لم تقيّم</option>
                    <option value="1">1 نجمة</option>
                    <option value="2">2 نجوم</option>
                    <option value="3">3 نجوم</option>
                    <option value="4">4 نجوم</option>
                    <option value="5">5 نجوم</option>
                  </select>
                </div>

                {/* Cover Image Display and Upload */}
                <div className="mt-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-1">غلاف الكتاب:</h3>
                  {book.coverImage ? (
                    <img src={book.coverImage} alt={`غلاف ${book.title}`} className="w-full h-48 object-contain rounded-md border mb-2" />
                  ) : (
                    <div className="w-full h-48 flex items-center justify-center bg-gray-200 rounded-md border text-gray-400 mb-2">
                      لا يوجد غلاف
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          if (reader.result) { // Ensure reader.result is not null
                            updateBookCoverImage(book.id, reader.result as string);
                          }
                        };
                        reader.readAsDataURL(file);
                      }
                      e.target.value = ''; // Clear input value
                    }}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:ml-0 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-ansari-green file:text-white hover:file:bg-ansari-green-dark cursor-pointer"
                  />
                </div>
                {/* More book details will be added here */}
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
};

export default BooksPage;
