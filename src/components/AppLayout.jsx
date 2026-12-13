import { Route, Routes } from 'react-router-dom'
import MainLayout from './chat/MainLayout'
import AuthLayout from './auth/AuthLayout'
import AuthSignin from './auth/AuthSignin'
import AuthSignup from './auth/AuthSignup'
import MainPage from './chat/MainPage'
import Profile from './profile/Profile'
import Chat from './chat/Chat/Chat'
import Error404 from './404/error404'
import NewChat from './new-chat/NewChat'

export function AppLayout() {
    return (
        <>
            <Routes>
                <Route path='/' element={<MainLayout />}>
                    <Route index element={<NewChat />} />
                </Route>
                <Route path='/chat/:id' element={<MainLayout />}>
                    <Route index element={<Chat />} />
                </Route>
                <Route path='/auth' element={<AuthLayout />}>
                    <Route index element={<AuthSignin />} />
                    <Route path='signin' element={<AuthSignin />} />
                    <Route path='signup' element={<AuthSignup />} />
                </Route>
                <Route path='/profile' element={<Profile />} />
                <Route path='/404' element={<Error404 />} />
            </Routes>
        </>
    )
}