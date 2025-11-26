import React, { useState, useEffect } from 'react'
import api from '../api/api'

const Categories = () => {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories')
      setCategories(response.data)
    } catch (err) {
      setError('Erreur lors du chargement des catégories')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await api.post('/categories', { name })
      setName('')
      fetchCategories()
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors de l\'ajout de la catégorie')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>Gestion des Catégories</h1>

      <div className="card" style={{ marginBottom: '30px' }}>
        <h2>Ajouter une catégorie</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom de la catégorie:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Ex: Roman, Histoire, Science..."
            />
          </div>
          {error && <div className="error">{error}</div>}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Ajout...' : 'Ajouter'}
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Liste des catégories</h2>
        {categories.length === 0 ? (
          <p>Aucune catégorie disponible.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {categories.map((category) => (
              <li
                key={category.id}
                style={{
                  padding: '10px',
                  marginBottom: '10px',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '5px'
                }}
              >
                {category.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default Categories


