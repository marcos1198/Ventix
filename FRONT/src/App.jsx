import { Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/login'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import { UserContextProvider } from './context/UserContext'
import { Toaster } from 'react-hot-toast'
function App() {
  return (
    <UserContextProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />}></Route>
          <Route path="/Register" element={<Register />}></Route>
          <Route path="/Login" element={<Login />}></Route>
          <Route path="/ForgetPassword" element={<ForgotPassword />}></Route>
          <Route
            path="/resetPassword/:id/:token"
            element={<ResetPassword />}
          ></Route>
        </Route>
      </Routes>
      <Toaster />
    </UserContextProvider>
  )
}

export default App
