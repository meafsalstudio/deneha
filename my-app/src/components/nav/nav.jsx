"use client";
import React, { useState, useEffect } from 'react';
import logo from '../../assets/images/logo.webp';
import logoWhite from '../../assets/images/logo.webp';
import { Link, NavLink } from 'react-router-dom';
import { TfiClose } from "react-icons/tfi";
import { RiArrowRightFill } from "react-icons/ri";

const Nav = () => {
    const [isSidemenuOpen, setIsSidemenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (

        <>

            <nav className={scrolled ? 'navActive' : ''}>
                <div className="container">
                    <div className="navMain">
                        <div className="navCol1">
                            <Link to="/" className="navLogo">
                                <img src={scrolled ? logo : logoWhite} alt="" />
                            </Link>
                        </div>
                        <div className="navCol2">
                            <ul>
                                <li>
                                    <NavLink to="/" className={({ isActive }) => (isActive ? 'navLinkActive' : '')}>
                                        Home
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/about" className={({ isActive }) => (isActive ? 'navLinkActive' : '')}>
                                        About
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/services" className={({ isActive }) => (isActive ? 'navLinkActive' : '')}>
                                        Services
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/infrastructure" className={({ isActive }) => (isActive ? 'navLinkActive' : '')}>
                                        Infrastructure
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/partners" className={({ isActive }) => (isActive ? 'navLinkActive' : '')}>
                                        Partners
                                    </NavLink>
                                </li>
                            </ul>
                        </div>
                        <div className="navCol3">
                            <div className="navContact">
                                <Link to="/contact" className='primaryBtn'>
                                    <div className="textBtn">Contact Now</div>
                                    <div className="iconBtn"><RiArrowRightFill /></div>
                                </Link>
                            </div>
                            <div className="navBar" onClick={() => setIsSidemenuOpen(true)}>
                                <div className="navBarBox">
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <div className={`sidemenu ${isSidemenuOpen ? 'sidemenuActive' : ''}`}>
                <div className="sidemenuBox">
                    <div className="closeSidemenu" onClick={() => setIsSidemenuOpen(false)}>
                        <TfiClose />
                    </div>
                    <div className="sidemenuCol2">
                        <ul>
                            <li>
                                <NavLink to="/" className={({ isActive }) => (isActive ? 'navLinkActive' : '')} onClick={() => setIsSidemenuOpen(false)}>
                                    Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/about" className={({ isActive }) => (isActive ? 'navLinkActive' : '')} onClick={() => setIsSidemenuOpen(false)}>
                                    About
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/services" className={({ isActive }) => (isActive ? 'navLinkActive' : '')} onClick={() => setIsSidemenuOpen(false)}>
                                    Services
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/infrastructure" className={({ isActive }) => (isActive ? 'navLinkActive' : '')} onClick={() => setIsSidemenuOpen(false)}>
                                    Infrastructure
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/partners" className={({ isActive }) => (isActive ? 'navLinkActive' : '')} onClick={() => setIsSidemenuOpen(false)}>
                                    Partners
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                    <div className="sidemenuCol3">
                        <div className="navContact">
                            <Link to="/contact" onClick={() => setIsSidemenuOpen(false)} className='primaryBtn' style={{ justifyContent: 'space-between' }}>
                                <div className="textBtn">Contact Now</div>
                                <div className="iconBtn"><RiArrowRightFill /></div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default Nav;
