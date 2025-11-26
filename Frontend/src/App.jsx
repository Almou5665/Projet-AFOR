import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import BookList from './pages/BookList'
import AddBook from './pages/AddBook'
import Categories from './pages/Categories'
import Navbar from './components/Navbar'
import { AuthProvider, useAuth } from './context/AuthContext'

const PrivateRoute = ({ children }) => {
  const { token } = useAuth()
  return token ? children : <Navigate to="/login" />
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route 
                path="/books" 
                element={
                  <PrivateRoute>
                    <BookList />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/books/add" 
                element={
                  <PrivateRoute>
                    <AddBook />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/categories" 
                element={
                  <PrivateRoute>
                    <Categories />
                  </PrivateRoute>
                } 
              />
              <Route path="/" element={<Navigate to="/books" />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App


