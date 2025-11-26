const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authenticateToken = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// Get all books
router.get('/', async (req, res) => {
  try {
    const books = await prisma.book.findMany({
      include: {
        category: true,
        borrower: {
          select: {
            id: true,
            email: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(books);
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get a single book
router.get('/:id', async (req, res) => {
  try {
    const book = await prisma.book.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        category: true,
        borrower: {
          select: {
            id: true,
            email: true
          }
        }
      }
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json(book);
  } catch (error) {
    console.error('Error fetching book:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create a book
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, author, categoryId } = req.body;

    if (!title || !author || !categoryId) {
      return res.status(400).json({ error: 'Title, author, and categoryId are required' });
    }

    // Verify category exists
    const category = await prisma.category.findUnique({
      where: { id: parseInt(categoryId) }
    });

    if (!category) {
      return res.status(400).json({ error: 'Category not found' });
    }

    const book = await prisma.book.create({
      data: {
        title,
        author,
        categoryId: parseInt(categoryId)
      },
      include: {
        category: true
      }
    });

    res.status(201).json(book);
  } catch (error) {
    console.error('Error creating book:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a book
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const bookId = parseInt(req.params.id);

    const book = await prisma.book.findUnique({
      where: { id: bookId }
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    await prisma.book.delete({
      where: { id: bookId }
    });

    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Borrow a book
router.post('/:id/borrow', authenticateToken, async (req, res) => {
  try {
    const bookId = parseInt(req.params.id);
    const userId = req.user.userId;

    const book = await prisma.book.findUnique({
      where: { id: bookId }
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    if (book.isBorrowed) {
      return res.status(400).json({ error: 'Book is already borrowed' });
    }

    const updatedBook = await prisma.book.update({
      where: { id: bookId },
      data: {
        isBorrowed: true,
        borrowedBy: userId
      },
      include: {
        category: true,
        borrower: {
          select: {
            id: true,
            email: true
          }
        }
      }
    });

    res.json({
      message: 'Book borrowed successfully',
      book: updatedBook
    });
  } catch (error) {
    console.error('Error borrowing book:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Return a book
router.post('/:id/return', authenticateToken, async (req, res) => {
  try {
    const bookId = parseInt(req.params.id);
    const userId = req.user.userId;

    const book = await prisma.book.findUnique({
      where: { id: bookId }
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    if (!book.isBorrowed) {
      return res.status(400).json({ error: 'Book is not borrowed' });
    }

    if (book.borrowedBy !== userId) {
      return res.status(403).json({ error: 'You can only return books you borrowed' });
    }

    const updatedBook = await prisma.book.update({
      where: { id: bookId },
      data: {
        isBorrowed: false,
        borrowedBy: null
      },
      include: {
        category: true
      }
    });

    res.json({
      message: 'Book returned successfully',
      book: updatedBook
    });
  } catch (error) {
    console.error('Error returning book:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

