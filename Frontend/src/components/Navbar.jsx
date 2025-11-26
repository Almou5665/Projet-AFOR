import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { token, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div>
          <Link to="/books">📚 Mini Bibliothèque</Link>
        </div>
        <div>
          {token ? (
            <>
              <Link to="/books">Livres</Link>
              <Link to="/books/add">Ajouter un livre</Link>
              <Link to="/categories">Catégories</Link>
              <button onClick={handleLogout} className="btn btn-secondary" style={{ marginLeft: '10px' }}>
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Connexion</Link>
              <Link to="/register">Inscription</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar

