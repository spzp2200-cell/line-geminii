import { useState } from 'react'
import { Send, Mail, CheckCircle } from 'lucide-react'
import './Contact.css'

const serviceOptions = [
    { value: '', label: 'お問い合わせ種別を選択してください' },
    { value: 'ai-consulting', label: 'AIコンサルティング' },
    { value: 'corporate-training', label: '法人向け研修支援' },
    { value: 'telecom-support', label: '通信サポート' },
    { value: 'healthcare', label: 'ヘルスケア' },
]

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        service: '',
        message: '',
    })
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [errors, setErrors] = useState({})

    const validate = () => {
        const newErrors = {}
        if (!formData.name.trim()) newErrors.name = 'お名前を入力してください'
        if (!formData.email.trim()) {
            newErrors.email = 'メールアドレスを入力してください'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = '正しいメールアドレスを入力してください'
        }
        if (!formData.phone.trim()) newErrors.phone = '電話番号を入力してください'
        if (!formData.service) newErrors.service = 'お問い合わせ種別を選択してください'
        if (!formData.message.trim()) newErrors.message = 'お問い合わせ内容を入力してください'
        return newErrors
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }))
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const newErrors = validate()
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }
        // Simulate submission
        setIsSubmitted(true)
    }

    if (isSubmitted) {
        return (
            <section id="contact" className="contact section">
                <div className="container">
                    <div className="contact__success fade-in visible">
                        <CheckCircle size={56} strokeWidth={1.2} className="contact__success-icon" />
                        <h3 className="contact__success-title">お問い合わせありがとうございます</h3>
                        <p className="contact__success-text">
                            内容を確認の上、2営業日以内にご連絡いたします。
                            <br />
                            しばらくお待ちくださいませ。
                        </p>
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section id="contact" className="contact section">
            <div className="container">
                <div className="fade-in">
                    <p className="section-subtitle">Contact</p>
                    <h2 className="section-title">お問い合わせ</h2>
                    <div className="section-divider" />
                    <p className="section-description">
                        ご質問やご相談がございましたら、お気軽にお問い合わせください。
                        <br />
                        内容を確認の上、担当者より折り返しご連絡いたします。
                    </p>
                </div>

                <div className="contact__wrapper">
                    <form className="contact__form fade-in" onSubmit={handleSubmit} noValidate>
                        <div className="contact__form-row">
                            <div className="contact__field">
                                <label htmlFor="contact-name" className="contact__label">
                                    お名前 <span className="contact__required">*</span>
                                </label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    name="name"
                                    className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                                    placeholder="山田 太郎"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                                {errors.name && <p className="contact__error">{errors.name}</p>}
                            </div>
                            <div className="contact__field">
                                <label htmlFor="contact-company" className="contact__label">
                                    会社名 <span className="contact__optional">（任意）</span>
                                </label>
                                <input
                                    id="contact-company"
                                    type="text"
                                    name="company"
                                    className="contact__input"
                                    placeholder="株式会社○○"
                                    value={formData.company}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="contact__form-row">
                            <div className="contact__field">
                                <label htmlFor="contact-email" className="contact__label">
                                    メールアドレス <span className="contact__required">*</span>
                                </label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    className={`contact__input ${errors.email ? 'contact__input--error' : ''}`}
                                    placeholder="example@email.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                                {errors.email && <p className="contact__error">{errors.email}</p>}
                            </div>
                            <div className="contact__field">
                                <label htmlFor="contact-phone" className="contact__label">
                                    電話番号 <span className="contact__required">*</span>
                                </label>
                                <input
                                    id="contact-phone"
                                    type="tel"
                                    name="phone"
                                    className={`contact__input ${errors.phone ? 'contact__input--error' : ''}`}
                                    placeholder="090-1234-5678"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                                {errors.phone && <p className="contact__error">{errors.phone}</p>}
                            </div>
                        </div>

                        <div className="contact__field">
                            <label htmlFor="contact-service" className="contact__label">
                                お問い合わせ種別 <span className="contact__required">*</span>
                            </label>
                            <select
                                id="contact-service"
                                name="service"
                                className={`contact__select ${errors.service ? 'contact__input--error' : ''}`}
                                value={formData.service}
                                onChange={handleChange}
                            >
                                {serviceOptions.map((option) => (
                                    <option key={option.value} value={option.value} disabled={option.value === ''}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                            {errors.service && <p className="contact__error">{errors.service}</p>}
                        </div>

                        <div className="contact__field">
                            <label htmlFor="contact-message" className="contact__label">
                                お問い合わせ内容 <span className="contact__required">*</span>
                            </label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows="6"
                                className={`contact__textarea ${errors.message ? 'contact__input--error' : ''}`}
                                placeholder="ご質問やご相談の内容をご記入ください"
                                value={formData.message}
                                onChange={handleChange}
                            />
                            {errors.message && <p className="contact__error">{errors.message}</p>}
                        </div>

                        <button type="submit" className="contact__submit">
                            <Send size={18} />
                            送信する
                        </button>
                    </form>

                    <div className="contact__info fade-in fade-in-delay-2">
                        <div className="contact__info-card">
                            <div className="contact__info-icon">
                                <Mail size={24} strokeWidth={1.5} />
                            </div>
                            <h4 className="contact__info-title">メールでのお問い合わせ</h4>
                            <p className="contact__info-text">
                                下記メールアドレスからも
                                <br />
                                お問い合わせいただけます。
                            </p>
                            <a href="mailto:eijialex75@gmail.com" className="contact__info-email">
                                eijialex75@gmail.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
