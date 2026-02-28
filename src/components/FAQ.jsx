import { useState } from 'react';
import { faqData } from '../data/faq';

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="faq" id="faq">
            <div className="container">
                <div className="section-header">
                    <span className="section-header__badge">支援與解答</span>
                    <h2 className="section-header__title">常見 QA 問答區</h2>
                    <p className="section-header__desc">一站式解答您對產品與方案的所有疑問。</p>
                </div>

                <div className="faq__list">
                    {faqData.map((item, index) => {
                        const isActive = activeIndex === index;
                        return (
                            <div
                                key={index}
                                className={`faq__item ${isActive ? 'faq__item--active' : ''}`}
                            >
                                <button
                                    className="faq__question"
                                    onClick={() => toggleAccordion(index)}
                                    aria-expanded={isActive}
                                    aria-controls={`faq-answer-${index}`}
                                >
                                    <span>{item.question}</span>
                                    <svg
                                        className={`faq__icon ${isActive ? 'faq__icon--active' : ''}`}
                                        width="24" height="24" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                    >
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </button>
                                <div
                                    id={`faq-answer-${index}`}
                                    className="faq__answer-wrapper"
                                    aria-hidden={!isActive}
                                    style={{
                                        maxHeight: isActive ? '500px' : '0'
                                    }}
                                >
                                    <div className="faq__answer">
                                        {item.answer}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
