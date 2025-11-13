import React from "react";

export default function FAQPage() {
  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-4">Frequently Asked Questions</h2>
      <p className="text-center text-muted mb-5">
        Find answers to the most common questions. If you still need help, feel free to contact our support team.
      </p>

      <div className="accordion" id="faqAccordion">
        {/* FAQ 1 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="faq1">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse1"
              aria-expanded="true"
              aria-controls="collapse1"
            >
              What is your return policy?
            </button>
          </h2>
          <div
            id="collapse1"
            className="accordion-collapse collapse show"
            aria-labelledby="faq1"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              We offer a 30-day return policy on most items. Items must be in their original condition with receipt.
            </div>
          </div>
        </div>

        {/* FAQ 2 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="faq2">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse2"
              aria-expanded="false"
              aria-controls="collapse2"
            >
              How long does shipping take?
            </button>
          </h2>
          <div
            id="collapse2"
            className="accordion-collapse collapse"
            aria-labelledby="faq2"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Standard shipping usually takes 5-7 business days. Express options are available at checkout.
            </div>
          </div>
        </div>

        {/* FAQ 3 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="faq3">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse3"
              aria-expanded="false"
              aria-controls="collapse3"
            >
              Do you offer international shipping?
            </button>
          </h2>
          <div
            id="collapse3"
            className="accordion-collapse collapse"
            aria-labelledby="faq3"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Yes, we ship worldwide! Delivery times and costs vary depending on the destination country.
            </div>
          </div>
        </div>

        {/* FAQ 4 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="faq4">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse4"
              aria-expanded="false"
              aria-controls="collapse4"
            >
              How can I contact customer support?
            </button>
          </h2>
          <div
            id="collapse4"
            className="accordion-collapse collapse"
            aria-labelledby="faq4"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              You can reach our support team 24/7 via live chat, email, or by calling +1 (555) 000-0000.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
