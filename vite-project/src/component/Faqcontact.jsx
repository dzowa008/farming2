import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
// Assuming "../styles/faqcontact.css" contains the provided custom CSS
import "../styles/faqcontact.css" 

const FAQContact = () => {
  // State to track which accordion item is currently open (by index).
  // 0 means the first item is open by default, -1 or null means none are open.
  const [activeIndex, setActiveIndex] = useState(0); 

  const faqs = [
    {
      id: 1,
      question: "What are the ideal temperature and humidity conditions for strawberry farming?",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis."
    },
    {
      id: 2,
      question: "What are the common diseases and pests that affect strawberry plants?",
      answer: "The common diseases include powdery mildew, gray mold (Botrytis), and angular leaf spot. Common pests are spider mites, aphids, and lygus bugs. Proper sanitation and regulated humidity are key for prevention."
    },
    {
      id: 3,
      question: "What are the government initiatives in the agriculture sector?",
      answer: "Government initiatives often focus on subsidies for farm equipment, promoting sustainable farming practices (like organic certification), crop insurance schemes, and investments in agricultural research and development."
    },
    {
      id: 4,
      question: "How can we adapt agriculture to the impacts of climate change?",
      answer: "Adaptations include cultivating drought-resistant crop varieties, implementing precision irrigation techniques (like drip systems), practicing conservation tillage, and diversifying crops to manage seasonal volatility."
    },
    {
      id: 5,
      question: "What can be done to reduce greenhouse gas emissions from agriculture?",
      answer: "Reducing emissions involves improving manure management (anaerobic digestion), optimizing fertilizer use (reducing nitrous oxide), and adopting soil health practices like cover cropping and reduced tillage to sequester carbon."
    },
  ];

  const handleToggle = (index) => {
    // If the clicked item is already open, close it (set to null), otherwise open the clicked item.
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section py-5">
      <div className="container">
        <p className="contact-link">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-right me-1" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
          </svg>
          Contact Us Now
        </p>
        <h1 className="faq-heading mb-4">Happy to Answer All Your Questions</h1>

        <div className="accordion custom-accordion" id="faqAccordion">
          
          {faqs.map((faq, index) => {
            const isItemOpen = activeIndex === index;

            return (
              <div 
                className={`accordion-item custom-accordion-item ${isItemOpen ? 'open' : ''}`} 
                key={faq.id}
              >
                <h2 className="accordion-header" id={`heading${faq.id}`}>
                  <button
                    className={`accordion-button custom-accordion-button ${isItemOpen ? 'active-question' : 'collapsed'}`}
                    type="button"
                    onClick={() => handleToggle(index)}
                    // The data-bs-toggle and data-bs-target are kept for Bootstrap's JS functionality, 
                    // but the visual state is controlled by React classes for a seamless look.
                    data-bs-toggle="collapse"
                    data-bs-target={`#collapse${faq.id}`}
                    aria-expanded={isItemOpen}
                    aria-controls={`collapse${faq.id}`}
                  >
                    <span className="question-number">{`0${faq.id}.`}</span> {faq.question}
                  </button>
                </h2>
                <div 
                  id={`collapse${faq.id}`} 
                  className={`accordion-collapse collapse ${isItemOpen ? 'show' : ''}`} 
                  aria-labelledby={`heading${faq.id}`} 
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body custom-accordion-body">
                    {faq.answer}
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

export default FAQContact;