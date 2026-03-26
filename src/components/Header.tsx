import { Link } from "react-router-dom"
import logo from "../assets/logo.jpeg"

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full h-40 flex justify-around items-center bg-white shadow-xl z-50">

            <Link to="/">
                <img className="w-35 h-35 rounded-full" src={logo} alt="Logo StilCor" />
            </Link>

            <nav className="w-2/4 h-full">
                <ul className="w-full h-full flex justify-around items-center">

                    <li>
                        <Link to="/" className="hover:text-[#9e5809] font-semibold">Home</Link>
                    </li>

                    <li>
                        <Link to="/empresa" className="hover:text-[#9e5809] font-semibold">Empresa</Link>
                    </li>

                    <li>
                        <Link to="/portfolio" className="hover:text-[#9e5809] font-semibold">Portfólio</Link>
                    </li>

                    <li>
                        <Link to="/downloads" className="hover:text-[#9e5809] font-semibold">Downloads</Link>
                    </li>

                    <li>
                        <Link to="/contato" className="hover:text-[#9e5809] font-semibold">Contato</Link>
                    </li>

                    <li>
                        <Link to="/orcamento">
                            <button className="bg-[#c96e07] w-40 h-8
                            cursor-pointer rounded-lg hover:bg-[#9e5809] text-white transition">
                                Fazer orçamento
                            </button>
                        </Link>
                    </li>

                </ul>
            </nav>

        </header>
    )
}