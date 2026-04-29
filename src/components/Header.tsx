import { Link, NavLink } from "react-router-dom"
import logo from "../assets/logo.jpeg"

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full h-40 flex justify-around items-center bg-white shadow-xl z-50">

            <Link to="/">
                <img
                    className="w-35 h-35 rounded-full"
                    src={logo}
                    alt="Logo StilCor"
                />
            </Link>

            <nav className="w-2/4 h-full">
                <ul className="w-full h-full flex justify-around items-center">

                    <li>
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-[#9e5809] font-bold"
                                    : "font-semibold hover:text-[#9e5809]"
                            }
                        >
                            Home
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/empresa"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-[#9e5809] font-bold"
                                    : "font-semibold hover:text-[#9e5809]"
                            }
                        >
                            Empresa
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/portfolio"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-[#9e5809] font-bold"
                                    : "font-semibold hover:text-[#9e5809]"
                            }
                        >
                            Portfólio
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/downloads"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-[#9e5809] font-bold"
                                    : "font-semibold hover:text-[#9e5809]"
                            }
                        >
                            Downloads
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/contato"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-[#9e5809] font-bold"
                                    : "font-semibold hover:text-[#9e5809]"
                            }
                        >
                            Contato
                        </NavLink>
                    </li>

                    <li>
                        <Link to="/orcamento">
                            <button
                                className="bg-[#c96e07] w-40 h-8 cursor-pointer rounded-lg hover:bg-[#9e5809] text-white transition"
                            >
                                Fazer orçamento
                            </button>
                        </Link>
                    </li>

                </ul>
            </nav>

        </header>
    )
}