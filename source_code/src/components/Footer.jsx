import './Footer.css'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__content">
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <span className="footer__logo-icon">DS</span>
                            <span className="footer__logo-text">デジタルサポート</span>
                        </div>
                        <p className="footer__vision">仕事楽しいを全ての人へ</p>
                    </div>

                    <div className="footer__links">
                        <a href="#hero" className="footer__link">ホーム</a>
                        <a href="#about" className="footer__link">私たちについて</a>
                        <a href="#services" className="footer__link">事業内容</a>
                        <a href="#contact" className="footer__link">お問い合わせ</a>
                    </div>
                </div>

                <div className="footer__divider" />

                <div className="footer__bottom">
                    <p className="footer__copyright">
                        &copy; {currentYear} デジタルサポート All Rights Reserved.
                    </p>
                    <p className="footer__address">
                        〒164-0012 東京都中野区本町３丁目１５−２３
                    </p>
                </div>
            </div>
        </footer>
    )
}
