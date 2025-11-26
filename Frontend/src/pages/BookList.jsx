import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api/api'

const BookList = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    try {
      const response = await api.get('/books')
      setBooks(response.data)
    } catch (err) {
      setError('Erreur lors du chargement des livres')
    } finally {
      setLoading(false)
    }
  }

  const handleBorrow = async (bookId) => {
    try {
      await api.post(`/books/${bookId}/borrow`)
      fetchBooks()
    } catch (err) {
      alert(err.response?.data?.error || 'Erreur lors de l\'emprunt')
    }
  }

  const handleReturn = async (bookId) => {
    try {
      await api.post(`/books/${bookId}/return`)
      fetchBooks()
    } catch (err) {
      alert(err.response?.data?.error || 'Erreur lors du retour')
    }
  }

  const handleDelete = async (bookId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce livre ?')) {
      return
    }
    try {
      await api.delete(`/books/${bookId}`)
      fetchBooks()
    } catch (err) {
      alert(err.response?.data?.error || 'Erreur lors de la suppression')
    }
  }

  if (loading) return <div className="card">Chargement...</div>
  if (error) return <div className="card error">{error}</div>

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Liste des Livres</h1>
        <Link to="/books/add" className="btn btn-primary">
          + Ajouter un livre
        </Link>
      </div>

      {books.length === 0 ? (
        <div className="card">
          <p>Aucun livre disponible. <Link to="/books/add">Ajoutez-en un !</Link></p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {books.map((book) => (
            <div key={book.id} className="card">
              <h3>{book.title}</h3>
              <p><strong>Auteur:</strong> {book.author}</p>
              <p><strong>Catégorie:</strong> {book.category.name}</p>
              <p>
                <strong>Statut:</strong>{' '}
                {book.isBorrowed ? (
                  <span className="badge badge-danger">
                    Emprunté par {book.borrower?.email || 'Utilisateur'}
                  </span>
                ) : (
                  <span className="badge badge-success">Disponible</span>
                )}
              </p>
              <div style={{ marginTop: '15px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {!book.isBorrowed ? (
                  <button
                    onClick={() => handleBorrow(book.id)}
                    className="btn btn-success"
                  >
                    Emprunter
                  </button>
                ) : book.borrowedBy === user?.id ? (
                  <button
                    onClick={() => handleReturn(book.id)}
                    className="btn btn-secondary"
                  >
                    Retourner
                  </button>
                ) : null}
                <button
                  onClick={() => handleDelete(book.id)}
                  className="btn btn-danger"
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default BookList


