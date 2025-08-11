import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Found from './pages/Found';
import Lost from './pages/Lost';
import Posts from './pages/Posts';
import Settings from './pages/Settings';
import UserDetails from './pages/users';
import Layout from './components/Layout';
import PostItem from './pages/postItemScreen';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <Routes>
        {/* Public Route - Login */}
        <Route path="/" element={<Login setAuth={setIsAuthenticated} />} />

        {/* Private Routes */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <Layout setAuth={setIsAuthenticated}>
                <Dashboard />
              </Layout>
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/found"
          element={
            isAuthenticated ? (
              <Layout setAuth={setIsAuthenticated}>
                <Found />
              </Layout>
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/lost"
          element={
            isAuthenticated ? (
              <Layout setAuth={setIsAuthenticated}>
                <Lost />
              </Layout>
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/posts"
          element={
            isAuthenticated ? (
              <Layout setAuth={setIsAuthenticated}>
                <Posts />
              </Layout>
            ) : (
              <Navigate to="/" />
            )
          }
        />
        {/* New Route for PostItem */}
        <Route
          path="/post-item"
          element={
            isAuthenticated ? (
              <Layout setAuth={setIsAuthenticated}>
                <PostItem />
              </Layout>
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/users"
          element={
            isAuthenticated ? (
              <Layout setAuth={setIsAuthenticated}>
                <UserDetails />
              </Layout>
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/settings"
          element={
            isAuthenticated ? (
              <Layout setAuth={setIsAuthenticated}>
                <Settings />
              </Layout>
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Routes>
    </Router>
  );
}
