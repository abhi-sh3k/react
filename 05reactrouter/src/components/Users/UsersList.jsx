import { Link } from "react-router"

function UsersList() {
    return (
        <>
            <h1 className='text-center text-orange-700 text-2xl m-5'>Users</h1>
            <ol className="m-5 text-center">
                <li key={1}>
                    <Link to="/users/1" className="text-gray-500 hover:text-blue-500 hover:underline">
                        User 1
                    </Link>
                </li>
                <li key={2}>
                    <Link to="/users/2" className="text-gray-500 hover:text-blue-500 hover:underline">
                        User 2
                    </Link>
                </li>
                <li key={3}>
                    <Link to="/users/3" className="text-gray-500 hover:text-blue-500 hover:underline">
                        User 3
                    </Link>
                </li>
            </ol>
        </>
    )
}

export default UsersList