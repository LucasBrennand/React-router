import Nav from "./Nav"
import Logo from "./Logo"

function Header(){
    return(
        <header className="absolute top-0 z-50 flex w-full items-center justify-around border-b border-gray-300 bg-white/30 backdrop-blur-md">
            <Logo/>
            <Nav/>
        </header>
    )
}

export default Header