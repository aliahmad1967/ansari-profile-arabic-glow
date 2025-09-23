import React, { createContext, useState, ReactNode } from 'react';

// Define the ReadingStatus type
export type ReadingStatus = 'Not Started' | 'Reading' | 'Completed';

// Define the Book type
export interface Book {
  id: string;
  title: string;
  status: ReadingStatus;
  rating: number;
  coverImage?: string; // New field, optional
}

// Define the shape of the context data
interface BooksContextType {
  books: Book[];
  addBook: (book: Omit<Book, 'id' | 'status' | 'rating' | 'coverImage'>) => void; // Modified
  updateBookStatus: (id: string, status: ReadingStatus) => void;
  updateBookRating: (id: string, rating: number) => void;
  updateBookCoverImage: (id: string, imageDataUrl: string) => void; // New function
  // deleteBook: (id: string) => void; // Will add later
}

// Create the context with a default undefined value
export const BooksContext = createContext<BooksContextType | undefined>(undefined);

// Create the provider component
interface BooksProviderProps {
  children: ReactNode;
}

export const BooksProvider: React.FC<BooksProviderProps> = ({ children }) => {
  const [books, setBooks] = useState<Book[]>([]);

  const addBook = (bookData: Omit<Book, 'id' | 'status' | 'rating' | 'coverImage'>) => {
    const newBook: Book = {
      ...bookData,
      id: new Date().toISOString(), // Simple ID generation
      status: 'Not Started', // Default status
      rating: 0, // Default rating
      coverImage: '', // Default to empty string
    };
    setBooks(prevBooks => [...prevBooks, newBook]);
  };

  const updateBookStatus = (id: string, status: ReadingStatus) => {
    setBooks(prevBooks =>
      prevBooks.map(book =>
        book.id === id ? { ...book, status } : book
      )
    );
  };

  const updateBookRating = (id: string, rating: number) => {
    setBooks(prevBooks =>
      prevBooks.map(book =>
        book.id === id ? { ...book, rating: rating } : book
      )
    );
  };

  const updateBookCoverImage = (id: string, imageDataUrl: string) => {
    setBooks(prevBooks =>
      prevBooks.map(book =>
        book.id === id ? { ...book, coverImage: imageDataUrl } : book
      )
    );
  };

  return (
    <BooksContext.Provider value={{ books, addBook, updateBookStatus, updateBookRating, updateBookCoverImage }}> {/* Added updateBookCoverImage */}
      {children}
    </BooksContext.Provider>
  );
};

// Custom hook to use the BooksContext
export const useBooks = () => {
  const context = React.useContext(BooksContext);
  if (context === undefined) {
    throw new Error('useBooks must be used within a BooksProvider');
  }
  return context;
};
