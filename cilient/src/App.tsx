import Home from './Components/Home/Home'
import Login from './Components/Login/Login'
import Signup from './Components/Signup/Signup'
import ForgetPassword from './Components/ForgetPassword/ForgetPassword'
import Auth from './Utils/Auth'
import NotFound from './Components/Error/NotFound'

import 'bootstrap/dist/css/bootstrap.min.css';
import 'mdb-react-ui-kit/dist/css/mdb.min.css'; // thư viện ni thêm zo để sử dụng bên login

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Home />} />
        <Route element={<Auth />}>
          <Route path="/home" element={<Home />} />

        </Route>
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default App