import React, { useState } from "react";
import { Link } from 'react-router-dom'

export default function Navbar({ brand = "Brand", links = [], className = "", onLinkClick }) {
    const [open, setOpen] = useState(false);

    const handleLinkClick = (link) => {
        if (onLinkClick && !link.external) {
            try { onLinkClick(link); } catch (err) { /* ignore handler errors */ }
        }
        setOpen(false);
    };

    return (
        <nav className={`bg-white border-b border-gray-200 px-4 py-2 ${className}`} aria-label="Main navigation">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="font-semibold text-lg">{brand}</div>

                <div className="flex items-center gap-3">
                    <button
                        className="md:hidden p-1"
                        onClick={() => setOpen((s) => !s)}
                        aria-expanded={open}
                        aria-controls="nav-menu"
                        title="Toggle menu"
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                            <path d="M3 6h14M3 10h14M3 14h14" stroke="#111827" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                    </button>

                    <div id="nav-menu" className={`${open ? "block" : "hidden"} md:flex md:items-center gap-3`}>
                        {links && links.length > 0 ? (
                            links.map((link, idx) => {
                                const key = link.key ?? `${link.label}-${idx}`;
                                if (link.external) {
                                    return (
                                        <a
                                            key={key}
                                            href={link.to}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gray-900 px-2 py-1 rounded hover:bg-gray-100"
                                            onClick={() => setOpen(false)}
                                        >
                                            {link.label}
                                        </a>
                                    );
                                }
                                return (
                                    <Link
                                        key={key}
                                        to={link.to}
                                        className="text-gray-900 px-2 py-1 rounded hover:bg-gray-100"
                                        onClick={() => handleLinkClick(link)}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })
                        ) : (
                            <>
                                <Link to="/" className="text-gray-900 px-2 py-1 rounded hover:bg-gray-100" onClick={() => setOpen(false)}>Home</Link>
                                <Link to="/input" className="text-gray-900 px-2 py-1 rounded hover:bg-gray-100" onClick={() => setOpen(false)}>Tambah</Link>
                                <Link to="/tampilkan" className="text-gray-900 px-2 py-1 rounded hover:bg-gray-100" onClick={() => setOpen(false)}>Tampilkan</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
