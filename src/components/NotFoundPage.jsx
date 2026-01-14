import { Link } from "react-router"

function NotFoundPage(){
    return(
        <section className="h-dvh flex flex-col items-center justify-center gap-5">
            <h1 className="text-5xl text-center">Ain't nothing here stranger</h1>
            <Link className="border-2 rounded p-2 cursor-pointer" to='/'>Go Back</Link>
        </section>
    )
}

export default NotFoundPage