import { useParams } from "react-router";

function UsersDetail() {
    const { id } = useParams();

    return (
        <>
            <h1 className='text-center text-orange-700 text-2xl m-5'>Users Detail</h1>
            <p className="text-center">User ID: {id}</p>
        </>
    )
}

export default UsersDetail