"use client";

import React, { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqList: FAQItem[] = [
  {
    question: "How do I register new births or marriages into the Family Tree?",
    answer:
      "Contact the Secretariat with your branch identifier (which of the 16 primary children you descend from) along with full names, dates of birth, and parentage details. The genealogy committee updates records periodically.",
  },
  {
    question: "Where is the physical Sanni Abioye Family House located?",
    answer:
      "The ancestral family house is situated at Onagboro within the Ija Ofa and Gbagura section of Abeokuta, Ogun State.",
  },
  {
    question: "How can diaspora members participate in family welfare initiatives?",
    answer:
      "Diaspora coordinators in the United Kingdom, North America, and across West Africa liaise directly with the Secretariat on community projects, educational support, and reunions.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    branch: "General Inquiry",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [activeMap, setActiveMap] = useState<"secretariat" | "onagboro">("secretariat");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="contact-page">
      {/* 1. HERO BANNER */}
      <section className="contact-hero-banner">
        <span className="royal-badge">FAMILY SECRETARIAT</span>
        <h1>Contact the Sanni Abioye Family Secretariat</h1>
        <p>
          Inquiries regarding family registry records, genealogical documentation,
          reunion planning, and community welfare.
        </p>
      </section>

      <div className="contact-container">
        {/* 2. SPLIT LAYOUT: INFO & FORM */}
        <section className="contact-layout-split">
          {/* LEFT: SECRETARIAT & CHANNELS */}
          <div className="contact-info-card">
            <div>
              <span className="section-eyebrow">ADMINISTRATIVE OFFICE</span>
              <h3 style={{ fontSize: "1.7rem", marginBottom: "14px" }}>
                Secretariat Office
              </h3>

              <div className="secretariat-meta-box">
                <h4>Imperial and Conference Centre</h4>
                <p>
                  Quarry Road, Abeokuta, Ogun State, Nigeria.
                  <br />
                  Monday to Friday, 9:00 AM to 5:00 PM (WAT)
                </p>
              </div>

              {/* Direct Channels */}
              <div className="contact-chips-list">
                <a href="tel:+2348066664643" className="contact-channel-item">
                  <div className="channel-details">
                    <h5>Telephone</h5>
                    <p>+234 806 666 4643</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/2348066664643?text=Hello%20Sanni%20Abioye%20Family%20Secretariat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-item"
                >
                  <div className="channel-details">
                    <h5>WhatsApp</h5>
                    <p>Direct Message</p>
                  </div>
                </a>

                <a
                  href="mailto:pasanniabioye@gmail.com"
                  className="contact-channel-item"
                >
                  <div className="channel-details">
                    <h5>Email</h5>
                    <p>pasanniabioye@gmail.com</p>
                  </div>
                </a>
              </div>
            </div>

            {/* FAQs Accordion */}
            <div className="contact-faq-wrapper">
              <h4>Frequently Asked Questions</h4>
              {faqList.map((faq, idx) => (
                <div key={idx} className="faq-accordion-item">
                  <button
                    className="faq-question-btn"
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  >
                    <span>{faq.question}</span>
                    <span>{activeFaq === idx ? "-" : "+"}</span>
                  </button>
                  {activeFaq === idx && (
                    <div className="faq-answer-pane">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: CONTACT FORM */}
          <div className="contact-form-card">
            <span className="section-eyebrow">MESSAGE FORM</span>
            <h3>Send a Message</h3>
            <p>
              Please submit your inquiry or family tree update below.
            </p>

            {isSubmitted ? (
              <div
                style={{
                  background: "var(--gold-subtle)",
                  border: "1.5px solid var(--accent-gold)",
                  borderRadius: "16px",
                  padding: "36px 24px",
                  textAlign: "center",
                }}
              >
                <h4 style={{ fontSize: "1.4rem", color: "var(--primary-navy)", marginBottom: "8px" }}>
                  Message Received
                </h4>
                <p style={{ color: "#475569", lineHeight: 1.7, maxWidth: "460px", margin: "0 auto 20px" }}>
                  Thank you, <strong>{formData.name}</strong>. The Secretariat has received
                  your message regarding &quot;{formData.subject || formData.branch}&quot;
                  and will reply to {formData.email}.
                </p>
                <button
                  className="btn-primary-gold"
                  onClick={() => setIsSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row-dual">
                  <div className="form-group-luxury">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Alhaji Mustapha Abioye"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group-luxury">
                    <label htmlFor="branch">Family Branch or Affiliation</label>
                    <select
                      id="branch"
                      name="branch"
                      value={formData.branch}
                      onChange={handleChange}
                    >
                      <option value="General Inquiry">General Family Inquiry</option>
                      <option value="1st Branch: Surakatu">1st Branch - Surakatu</option>
                      <option value="2nd Branch: Abdulkareem">2nd Branch - Abdulkareem</option>
                      <option value="3rd Branch: Yinusa">3rd Branch - Yinusa</option>
                      <option value="4th Branch: Abdul Raheem">4th Branch - Abdul Raheem</option>
                      <option value="5th Branch: Sulayman">5th Branch - Sulayman</option>
                      <option value="6th Branch: Anifat">6th Branch - Anifat</option>
                      <option value="7th Branch: Ibraheem">7th Branch - Ibraheem</option>
                      <option value="8th Branch: Hassan">8th Branch - Hassan</option>
                      <option value="9th Branch: Afsat">9th Branch - Afsat</option>
                      <option value="10th Branch: Idris">10th Branch - Idris</option>
                      <option value="11th Branch: Nusirat">11th Branch - Nusirat</option>
                      <option value="12th Branch: Aishat">12th Branch - Aishat</option>
                      <option value="13th Branch: Taliat">13th Branch - Taliat</option>
                      <option value="14th Branch: Abibat">14th Branch - Abibat</option>
                      <option value="15th Branch: Saudat">15th Branch - Saudat</option>
                      <option value="16th Branch: Nurudeen">16th Branch - Nurudeen</option>
                      <option value="Diaspora / Allied Clan">Diaspora / In-Law / Allied</option>
                    </select>
                  </div>
                </div>

                <div className="form-row-dual">
                  <div className="form-group-luxury">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group-luxury">
                    <label htmlFor="phone">Telephone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+234 800 000 0000"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group-luxury">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="e.g. Genealogy Record Update"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group-luxury">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Please write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn-submit-luxury">
                  <span>Submit Message</span>
                </button>
              </form>
            )}
          </div>
        </section>

        {/* 3. MAP SECTION */}
        <section className="contact-map-suite">
          <div className="map-header-row">
            <div>
              <span className="section-eyebrow">LOCATION</span>
              <h3 style={{ fontSize: "1.45rem", margin: "4px 0" }}>
                Map and Addresses
              </h3>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                className={`branch-filter-btn ${activeMap === "secretariat" ? "active" : ""}`}
                onClick={() => setActiveMap("secretariat")}
              >
                Secretariat, Quarry Road
              </button>
              <button
                className={`branch-filter-btn ${activeMap === "onagboro" ? "active" : ""}`}
                onClick={() => setActiveMap("onagboro")}
              >
                Family House, Gbagura
              </button>
            </div>
          </div>

          <div className="map-frame-box">
            {activeMap === "secretariat" ? (
              <iframe
                title="Secretariat Abeokuta Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15830.435741697204!2d3.333333!3d7.150000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103a4c147743b593%3A0xc345f8fceba1a52!2sQuarry%20Rd%2C%20Abeokuta!5e0!3m2!1sen!2sng!4v1724101231309!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <iframe
                title="Gbagura Onagboro Abeokuta Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8470.98177544815!2d3.32822752174459!3d7.159808997117332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103a4c0425cabf99%3A0xc7a08d63f49e725f!2sGbagura%2C%20Abeokuta%20110101%2C%20Ogun%20State!5e0!3m2!1sen!2sng!4v1724101231309!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
