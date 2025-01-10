"use client";
import React, { useRef, useState } from "react"; // <-- Make sure to import useState here
import "./landingPage.css";
import HomeEffect from "./HomeEffect";
import { handleLogout } from "@/utils/functions/helperFunctions";
import ProfileMenuLandingPage from "./ProfileMenuLandingPage";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { toLowerCase } from "@/utils";
import LandingPageTab from "./landing-page-tab-section/LandingPageTab";
import ReachOutForm from "./reach-out-section/ReachOutSection";

const LandingPage = () => {
  const emailSectionRef = useRef();
  const emailRef = useRef(null);
  const t = useTranslations("landingPage");
  const [email, setEmail] = useState(""); // Track email input
  const [loading, setLoading] = useState(false); // Track submission state
  const [error, setError] = useState(""); // Track error message
  const [success, setSuccess] = useState(""); // Track success message
  // Email validation regex pattern
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleRegisterClick = () => {
    if (emailRef.current) {
      emailRef.current.scrollIntoView({ behavior: "smooth" });
      emailRef.current.focus();
    }
    if (emailSectionRef.current) {
      emailSectionRef.current.classList.add("focussed");
    }
  };

  const handleSubmit = async () => {
    setError(""); // Clear any previous error
    setSuccess(""); // Clear any previous success

    // Validate email format
    if (!email || !emailPattern.test(email)) {
      setError(t("footer.errorMessage"));
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://api-flahyrecovery.lusites.xyz/show-interest",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }), // Sending email as JSON payload
        }
      );

      if (response.ok) {
        setSuccess(t("footer.successMessage"));
        setEmail(""); // Clear the input after successful submission
      } else {
        const errorData = await response.json();
        setError(errorData.message || t("footer.errorMessage"));
      }
    } catch (error) {
      setError(t("footer.errorMessage"));
    } finally {
      setLoading(false);
    }
  };

  const footerItems = [
    { label: 'Waiver', link: '#' },
    { label: 'Privacy Policy', link: '#' },
    { label: 'Terms & Conditions', link: '#' },
    { label: 'Sitemap', link: '#' }
  ];

  return (
    <div>
      <div className="coming-soon-main">
        <HomeEffect />
        <div className="landing-page">
          <header className="header">
            <div className="container flex justify-between items-center gap-2">
              <div className="logo">
                <Image className="hidden sm:inline" src="/images/flahybase-logo.svg" alt="FlahyRecovery" width={258} height={50} />
                <Image
                  src="/images/logo-icon.svg"
                  alt="Logo"
                  width={41}
                  height={36}
                  className="logo-icon min-w-[41px] inline sm:hidden"
                />
              </div>
              <ProfileMenuLandingPage onLogout={handleLogout} />
            </div>
          </header>

          <div className="content">
            <Image
              className="circle-bg"
              src="/images/bg-circle.png"
              alt="FlahyRecovery"
              width={20}
              height={20}
            />
            <div className="container coming-soon">
              <div className="text-section">
                <h1>{t("content.comingSoon")}</h1>
                <h2>
                  {t.rich("content.precisionWithAI", {
                    highlight: <span className="highlight">AI</span>,
                  })}
                </h2>
                <p>
                  <span>
                    {t("content.descriptionSpan")}
                  </span>{" "}
                  {t("content.description")}
                </p>
                <button onClick={handleRegisterClick} className="register-button">
                  {t("content.registerInterest")}
                </button>
              </div>

              <div className="image-section">
                <div className="product-box">
                  <Image src="/productImage.png" alt="FlahyRecovery Product" width={500} height={100} />
                </div>
              </div>
            </div>
          </div>
          <LandingPageTab />
          <ReachOutForm />
          <footer className="footer">
            <div class="flex flex-wrap justify-center gap-4 bg-[#425563]">
              {footerItems.map((item, index) => {
                return (
                  <a href={item.link} key={index} className={`block p-2 text-center hover:text-blue-600 transition-colors duration-300 text-white ${index !== footerItems.length - 1 ? 'border-r border-gray-700' : ''}`}>
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* <p>{t("footer.description")}</p>
          <div ref={emailSectionRef} className="email-section">
            <input
              ref={emailRef}
              type="email"
              placeholder={t("footer.emailPlaceholder")}
              className="email-input"
              value={email}
              onChange={(e) => setEmail(toLowerCase(e.target.value))} // Update email state on change
            />
            <button
              className="submit-button"
              onClick={handleSubmit}
              disabled={loading} // Disable button while loading
            >
              {loading ? t("footer.submitButton.loading") : t("footer.submitButton.default")}
            </button>
          </div>
          <div className="alert-message">
            {error && <p className="error-message">{error}</p>}
            {success && <p className="success-message">{success}</p>}
          </div> */}
            <div className="footer-text">
              <p>
                2024 © Flahy. All Rights Reserved

              </p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
