import books from "./books.js";
import { nanoid } from "nanoid";

export const createBook = (req, res) => {
  const id = nanoid(16);
  const {
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
  } = req.body;
  const finished = pageCount === readPage ? true : false;
  const insertedAt = new Date().toISOString();
  const updatedAt = insertedAt;
  const newBook = {
    id,
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    finished,
    reading,
    insertedAt,
    updatedAt,
  };

  if (!name) {
    return res.status(400).json({
      status: "fail",
      message: "Gagal menambahkan buku. Mohon isi nama buku",
    });
  }

  if (readPage > pageCount) {
    return res.status(400).json({
      status: "fail",
      message:
        "Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount",
    });
  }

  books.push(newBook);
  return res.status(201).json({
    status: "success",
    message: "Buku berhasil ditambahkan",
    data: {
      bookId: id,
    },
  });
};

export const getBooks = (req, res) => {
  const { name, reading, finished } = req.query;
  const mapBook = (b) => {
    return { id: b.id, name: b.name, publisher: b.publisher };
  };

  if (name !== undefined) {
    const booksByName = books.filter((b) =>
      b.name.toLowerCase().includes(name.toLowerCase()),
    );
    const allBooksByName = booksByName.map(mapBook);
    return res.json({
      status: "success",
      data: { books: allBooksByName },
    });
  }

  if (reading !== undefined) {
    const booksByReading = books.filter(
      (b) => Number(b.reading) === Number(reading),
    );
    const allBooksByReading = booksByReading.map(mapBook);
    return res.json({
      status: "success",
      data: { books: allBooksByReading },
    });
  }

  if (finished !== undefined) {
    const booksByFinished = books.filter(
      (b) => Number(b.finished) === Number(finished),
    );
    const allBooksByFinished = booksByFinished.map(mapBook);
    return res.json({
      status: "success",
      data: { books: allBooksByFinished },
    });
  }
  const allBooks = books.map(mapBook);

  return res.json({
    status: "success",
    data: { books: allBooks },
  });
};

export const getBookById = (req, res) => {
  const { bookId } = req.params;
  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return res.status(404).json({
      status: "fail",
      message: "Buku tidak ditemukan",
    });
  }

  return res.json({
    status: "success",
    data: { book },
  });
};

export const editBookById = (req, res) => {
  const {
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
  } = req.body;
  const { bookId } = req.params;
  const updatedAt = new Date().toISOString();
  const bookIndex = books.findIndex((b) => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({
      status: "fail",
      message: "Gagal memperbarui buku. Id tidak ditemukan",
    });
  }

  if (!name) {
    return res.status(400).json({
      status: "fail",
      message: "Gagal memperbarui buku. Mohon isi nama buku",
    });
  }

  if (readPage > pageCount) {
    return res.status(400).json({
      status: "fail",
      message:
        "Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount",
    });
  }

  books[bookIndex] = {
    ...books[bookIndex],
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
    updatedAt,
  };

  return res.json({
    status: "success",
    message: "Buku berhasil diperbarui",
  });
};

export const deleteBookById = (req, res) => {
  const { bookId } = req.params;
  const bookIndex = books.findIndex((b) => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({
      status: "fail",
      message: "Buku gagal dihapus. Id tidak ditemukan",
    });
  }

  books.splice(bookIndex, 1);

  return res.json({
    status: "success",
    message: "Buku berhasil dihapus",
  });
};
