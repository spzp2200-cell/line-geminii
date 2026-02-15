import img111 from '../assets/111.JPG'
import './About.css'

const companyInfo = [
    { label: '屋号', value: 'デジタルサポート' },
    { label: '代表者', value: '平岡 英士' },
    { label: '所在地', value: '〒164-0012 東京都中野区本町３丁目１５−２３' },
    { label: '連絡先', value: 'eijialex75@gmail.com' },
]

export default function About() {
    return (
        <section id="about" className="about section">
            <div className="container">
                <div className="fade-in">
                    <p className="section-subtitle">About Us</p>
                    <h2 className="section-title">私たちについて</h2>
                    <div className="section-divider" />
                </div>

                <div className="about__grid">
                    <div className="about__image-container fade-in">
                        <img
                            src={img111}
                            alt="Representative"
                            className="about__image"
                        />
                        <div className="about__image-deco"></div>
                    </div>

                    <div className="about__content fade-in fade-in-delay-1">
                        <div className="about__vision">
                            <h3 className="about__vision-title">ビジョンに込めた想い</h3>
                            <p className="about__vision-text">
                                私たちは『仕事楽しいを全ての人へ』というビジョンのもと、
                                テクノロジーの力で仕事をもっと楽しく、もっと豊かにすることを目指しています。
                            </p>
                            <p className="about__vision-text">
                                AIの急速な進化は、私たちの働き方を大きく変えようとしています。
                                しかし、新しい技術に対して不安を感じる方も少なくありません。
                                デジタルサポートは、そんな方々に寄り添い、
                                テクノロジーを「便利で身近なもの」に変えるお手伝いをします。
                            </p>
                            <p className="about__vision-text">
                                事業を始めたばかりの起業家の方には、AIを活用した業務効率化のご提案を。
                                企業の人材育成担当者の方には、最新のリスキリング研修プログラムを。
                                日々の暮らしでスマホの使い方に困っている方には、やさしい通信サポートを。
                                一人ひとりの「困った」に向き合い、最適な解決策をお届けいたします。
                            </p>
                        </div>

                        <div className="about__info">
                            <h3 className="about__info-title">会社概要</h3>
                            <table className="about__table">
                                <tbody>
                                    {companyInfo.map((item) => (
                                        <tr key={item.label} className="about__table-row">
                                            <th className="about__table-label">{item.label}</th>
                                            <td className="about__table-value">{item.value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
