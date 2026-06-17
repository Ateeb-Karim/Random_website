import React from "react";
import { Link, NavLink } from 'react-router'

export default function Header() {


    return (
        <>
            <header className="shadow sticky z-50 top-0">
                <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
                    <div className="flex flex-wrap justify-between items-center mx-auto max-w-7xl">
                        <Link to="/" className="flex items-center" >
                            <img src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png" className="mx-3 h-12" alt="logo" />
                        </Link>
                        <div className="w-full md:block md:w-auto">
                            <ul className="flex flex-col mt-4 md:flex-row md:space-x-8 md:mt-0 md:text-sm md:font-medium">
                                {["Home", "About", "Contact"].map((item) => (
                                    <li key={item}>
                                        <NavLink
                                            to={item === "Home" ? "/" : `/${item}`}
                                            className={({ isActive }) => (
                                                `${isActive ? "text-orange-700" : "text-gray-700"} block py-2 pr-4 pl-3 duration-200 border-b border-gray-100 hover:bg-gray-50 `
                                            )}
                                        >
                                            {item}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex items-center lg:order-2">
                            <button type="button" className="text-gray-800 hover:bg-orange-500 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-none"
                            >
                                Sign in
                            </button>
                        </div>
                    </div>
                </nav>
            </header>
        </>
    )
}