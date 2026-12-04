
import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import "./FAQList.css";

const faqData = [
  {
    category: "Products & Quality",
    questions: [
      {
        question: "What makes The Gur Company products special?",
        answer:
          "Our products focus on natural jaggery sweetness and quality ingredients, offering a traditional alternative to refined sugar."
      },
      {
        question: "Are your products made with natural jaggery?",
        answer:
          "Yes, our products are made using jaggery as a natural sweetening ingredient. Please check individual product labels for details."
      },
      {
        question: "How should I store jaggery products?",
        answer:
          "Store your jaggery products in a cool, dry place in an airtight container to maintain their freshness."
      }
    ]
  },
  {
    category: "Orders & Payments",
    questions: [
      {
        question: "How can I place an order?",
        answer:
          "Browse our products, add your favourite items to the cart and proceed to checkout."
      },
      {
        question: "Which payment methods are accepted?",
        answer:
          "Available payment methods will be displayed during checkout."
      }
    ]
  },
  {
    category: "Shipping & Delivery",
    questions: [
      {
        question: "How long does delivery take?",
        answer:
          "Delivery timelines depend on your location and will be shared during the ordering process."
      },
      {
        question: "Can I track my order?",
        answer:
          "If order tracking is available, you will receive tracking details after your order is dispatched."
      }
    ]
  },
  {
    category: "Returns & Refunds",
    questions: [
      {
        question: "Can I return a product?",
        answer:
          "Please refer to our return and refund policy for eligibility and instructions."
      },
      {
        question: "What if I receive a damaged product?",
        answer:
          "Please contact our customer support with your order details and photographs of the damaged product."
      }
    ]
  }
];

const FAQAccordion = () => {
  const [activeQuestion, setActiveQuestion] = useState(null);

  const toggleQuestion = (id) => {
    setActiveQuestion(activeQuestion === id ? null : id);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">

        <div className="faq-section-heading">
          <span>GOT QUESTIONS?</span>
          <h2>We're Here to Help</h2>
          <p>
            Everything you need to know about shopping with
            The Gur Company.
          </p>
        </div>

        <div className="faq-content">
          {faqData.map((group, groupIndex) => (
            <div className="faq-group" key={group.category}>

              <h3 className="faq-category">
                {group.category}
              </h3>

              {group.questions.map((item, questionIndex) => {
                const id = `${groupIndex}-${questionIndex}`;
                const isOpen = activeQuestion === id;

                return (
                  <div className={`faq-item${isOpen ? " is-open" : ""}`} key={id}>
                    <button
                      type="button"
                      className={`faq-question ${isOpen ? "active" : ""}`}
                      onClick={() => toggleQuestion(id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${id}`}
                    >
                      <span>{item.question}</span>
                      <span className="faq-icon" aria-hidden="true">
                        <FaChevronDown />
                      </span>
                    </button>

                    <div
                      className={`faq-answer-collapse${isOpen ? " is-open" : ""}`}
                      id={`faq-answer-${id}`}
                      aria-hidden={!isOpen}
                    >
                      <div className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQAccordion;
