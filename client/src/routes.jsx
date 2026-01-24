import App from './App.jsx'
import Chat from '../pages/chatPage.jsx'
import RequireAuth from '../components/RequireAuth.jsx'
import Login from '../pages/loginPage.jsx'
import Register from '../pages/registerPage.jsx'

const routes = [
  {
    path: '/',
    element: <App />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    element: <RequireAuth />,
    children: [
      {
        path: '/chat',
        element: <Chat />,
      },
    ],
  },
]

export default routes
