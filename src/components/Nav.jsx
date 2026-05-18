import { FaCode } from 'react-icons/fa';
import { AiOutlineClose } from 'react-icons/ai';
import { HiMenuAlt1 } from 'react-icons/hi';
import { useState } from 'react';

function Nav() {

    const [toggle, setToggle] = useState(false);

    const openMenu = () => {
        setToggle(true);
    };

    const closeMenu = () => {
        setToggle(false);
    };
    

    return (
        <>
            {/* Navbar */}
            <div className="flex items-center justify-between p-10 lg:flex-row">

                {/* Logo */}
                <div>
                    <a
                        href="#home"
                        className="text-white font-mono text-3xl tracking-wider flex items-center"
                    >
                        <FaCode />
                        ANAY
                    </a>
                </div>

                {/* Desktop Menu */}
                <div className="space-x-4">

                    <div className='hidden lg:block space-x-2'>

                        <a
                            href="#projects"
                            className="text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl"
                        >
                            Projects
                        </a>

                        <a
                            href="#testimonials"
                            className="text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl"
                        >
                            Testimonials
                        </a>

                    </div>

                    {/* Mobile Menu Icon */}
                    <div className='block lg:hidden'>

                        {
                            toggle ? (
                                <AiOutlineClose
                                    onClick={closeMenu}
                                    size={30}
                                    className="text-white cursor-pointer hover:scale-110 transition"
                                />
                            ) : (
                                <HiMenuAlt1
                                    onClick={openMenu}
                                    size={30}
                                    className="text-white cursor-pointer hover:scale-110 transition"
                                />
                            )
                        }

                    </div>

                </div>
            </div>

            {/* Mobile Menu */}
            {
                toggle && (
                    <div className='px-10 pb-5 lg:hidden'>

                        <ul className='space-y-4'>

                            <li>
                                <a
                                    href="#projects"
                                    onClick={closeMenu}
                                    className='text-white text-xl'
                                >
                                    Projects
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#testimonials"
                                    onClick={closeMenu}
                                    className='text-white text-xl'
                                >
                                    Testimonials
                                </a>
                            </li>

                        </ul>

                    </div>
                )
            }
        </>
    );
}

export default Nav;