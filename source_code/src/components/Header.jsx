import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/333.jpg'
import './Header.css'

const navLinks = [
    { label: 'ホーム', href: '#hero' },
    { label: '私たちについて', href: '#about' },
    { label: '事業内容', href: '#services' },
    { label: 'お問い合わせ', href: '#contact' },
]

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileOpen, setIsMobileOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 60)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        if (isMobileOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
    }, [isMobileOpen])

    const handleNavClick = (e, href) => {
        e.preventDefault()
        setIsMobileOpen(false)
        const target = document.querySelector(href)
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
            <div className="header__inner container">
                <a href="#hero" className="header__logo" onClick={(e) => handleNavClick(e, '#hero')}>
                    <span className="header__logo-text">デジタルサポート</span>
                </a>

                <nav className={`header__nav ${isMobileOpen ? 'header__nav--open' : ''}`}>
                    <ul className="header__nav-list">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className="header__nav-link"
                                    onClick={(e) => handleNavClick(e, link.href)}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <button
                    className="header__hamburger"
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                    aria-label="メニュー"
                >
                    {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {isMobileOpen && (
                <div className="header__overlay" onClick={() => setIsMobileOpen(false)} />
            )}
        </header>
    )
}
