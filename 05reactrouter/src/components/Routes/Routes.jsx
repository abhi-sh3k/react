import Home from '../Home/Home.jsx'
import About from '../About/About.jsx'
import Contact from '../Contact/Contact.jsx'
import UsersList from '../Users/UsersList.jsx'
import UsersDetail from '../Users/UsersDetail.jsx'

export default function Routes() {
    return (
        [
            {
                path: '',
                element: <Home />
            },
            {
                path: '/about',
                element: <About />
            },
            {
                path: '/contact',
                element: <Contact />
            },
            {
                path: '/users',
                element: <UsersList />
            },
            {
                path: '/users/:id',
                element: <UsersDetail />
            },
        ]
    )
}