import './Services.css'

const services = [
    {
        number: '01',
        title: 'AIコンサルティング',
        target: '一人起業家・小規模事業者向け',
        description:
            'AIを活用した業務効率化のコンサルティングや、お客様のビジネスに最適なAIツールの選定・構築をサポートします。「AIを使ってみたいけど、何から始めればいいかわからない」という方に、分かりやすくご提案いたします。',
        keywords: ['業務効率化', 'AI構築支援', 'ツール選定'],
        gradient: 'linear-gradient(135deg, #E8D5D8 0%, #F5E6EA 50%, #FAF0F2 100%)',
    },
    {
        number: '02',
        title: '法人向け研修支援',
        target: '企業担当者向け',
        description:
            'リスキリング補助金を活用した企業向けAI研修の導入をサポートいたします。助成金申請の代行から研修プログラムの企画・実施まで、ワンストップでお手伝いします。社員のDXスキル向上を実現します。',
        keywords: ['リスキリング補助金', '企業研修', 'DX推進'],
        gradient: 'linear-gradient(135deg, #D4C4C7 0%, #E8D5D8 50%, #F5E6EA 100%)',
    },
    {
        number: '03',
        title: '通信サポート',
        target: '一般消費者向け',
        description:
            'スマホの使い方を基礎から学べるスマホスクールの開催や、お客様に最適な格安SIMプランの診断、SIMカードの切り替え作業までトータルでサポートします。毎月の通信費を大幅に節約しましょう。',
        keywords: ['スマホスクール', 'SIM診断', '通信費削減'],
        gradient: 'linear-gradient(135deg, #D4A89A 0%, #E8D5D8 50%, #FAF0F2 100%)',
    },
    {
        number: '04',
        title: 'ヘルスケア',
        target: '一般消費者向け',
        description:
            '日々の健康管理やアンチエイジング（老化予防）に関するアドバイスをお届けします。いつまでも元気に、イキイキと過ごしていただくための生活習慣の改善をサポートいたします。',
        keywords: ['健康管理', 'アンチエイジング', '生活改善'],
        gradient: 'linear-gradient(135deg, #C4A6AB 0%, #D4C4C7 50%, #F5E6EA 100%)',
    },
]

export default function Services() {
    return (
        <section id="services" className="services section">
            <div className="container">
                <div className="fade-in">
                    <p className="section-subtitle">Services</p>
                    <h2 className="section-title">事業内容</h2>
                    <div className="section-divider" />
                    <p className="section-description">
                        4つの事業を柱に、ビジネスの成長から日々の暮らしまで、
                        幅広くサポートいたします。
                    </p>
                </div>

                <div className="services__grid">
                    {services.map((service, index) => (
                        <article
                            key={service.title}
                            className={`services__card fade-in fade-in-delay-${index + 1}`}
                        >
                            <div
                                className="services__card-header"
                                style={{ background: service.gradient }}
                            >
                                <span className="services__card-number">{service.number}</span>
                                <div className="services__card-header-deco" />
                            </div>
                            <div className="services__card-body">
                                <div className="services__card-badge">{service.target}</div>
                                <h3 className="services__card-title">{service.title}</h3>
                                <p className="services__card-description">{service.description}</p>
                                <div className="services__card-keywords">
                                    {service.keywords.map((kw) => (
                                        <span key={kw} className="services__card-keyword">
                                            {kw}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
