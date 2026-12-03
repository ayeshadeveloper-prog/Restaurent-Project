import { Navigate, Route, Routes } from 'react-router-dom'
import Login from "./login/Login"
import Register from "./register/Register"

const Auth = () => {
    return (
        <Routes>
            <Route index element={<Navigate to="login" replace />} />
            <Route path='login' element={<Login />} />
            <Route path='register' element={<Register />} />
        </Routes>
    )
}

export default Auth


