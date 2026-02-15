import { Mail } from 'lucide-react'
import './Hero.css'

export default function Hero() {
    return (
        <section id="hero" className="hero">
            {/* Decorative elements */}
            <div className="hero__decoration hero__decoration--1" />
            <div className="hero__decoration hero__decoration--2" />
            <div className="hero__decoration hero__decoration--3" />

            <div className="hero__content container">
                <p className="hero__label">Digital Support</p>
                <h1 className="hero__title">
                    仕事楽しいを
                    <br />
                    <span className="hero__title-accent">全ての人へ</span>
                </h1>
                <p className="hero__subtitle">
                    AIコンサルティングから通信サポートまで、
                    <br className="hero__br-mobile" />
                    あなたのビジネスと暮らしに寄り添います。
                </p>
                <a href="mailto:eijialex75@gmail.com" className="hero__cta">
                    お問い合わせはこちら
                    <Mail size={18} className="hero__cta-icon" />
                </a>
            </div>

            <div className="hero__scroll-indicator">
                <span>Scroll</span>
                <div className="hero__scroll-line" />
            </div>
        </section>
    )
}
