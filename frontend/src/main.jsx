import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Login from './pages/Login'
import Register from './pages/Register'
import Employee from './pages/Employee'
import Manager from './pages/Manager'
import './styles.css'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<App/>}>
        <Route index element={<Login/>} />
        <Route path='register' element={<Register/>} />
        <Route path='employee' element={<Employee/>} />
        <Route path='manager' element={<Manager/>} />
      </Route>
    </Routes>
  </BrowserRouter>
);
