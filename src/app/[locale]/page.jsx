"use client"
import React, { useRef, useState } from 'react'; // <-- Make sure to import useState here
import "../landingPage.css";
import HomeEffect from './HomeEffect';
import { handleLogout } from "@/utils/functions/helperFunctions";
import ProfileMenuLandingPage from "./ProfileMenuLandingPage";
import { useTranslations } from "next-intl";
import { toLowerCase } from "@/utils";
import LandingPageTab from "./landing-page-tab-section/LandingPageTab";
import ReachOutForm from "./reach-out-section/ReachOutSection";
import Image from 'next/image';

const LandingPage = () => {
    const emailSectionRef = useRef();
    const emailRef = useRef(null);
    const t = useTranslations("landingPage");
    const currentYear = new Date().getFullYear();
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
        <>
        
        
        <div className="landing-page">
            <header className="header">
                <div className='container flex flex-nowrap justify-between'>
                    <div style={{ display: "flex", alignItems: "center" }} className="logo">
                        <img src="/flahybaseIcon.png" alt="FlahyRecovery" />
                        <p className='hidden md:block'><b>FLAHY</b>RECOVERY</p>
                    </div>
                        <ProfileMenuLandingPage onLogout={handleLogout} />
                </div>
            </header>

            <div className='top-banner'>
                <HomeEffect />              

                <div className="content">
                <img className="circle-bg" src="/bg-circle.png" alt="FlahyRecovery" />
                    <div className="container top-section justify-between !px-0">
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
                            <button onClick={handleRegisterClick} className="register-button">Register Interest</button>
                        </div>

                        <div className="image-section">
                            <div className="product-box">
                                <img src="/productImage.png" alt="FlahyRecovery Product" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='inner-content'>
                <LandingPageTab />
                <ReachOutForm />

                <footer className="footer !bg-[#2C3F4D] !py-0">
                    <div className="container flex justify-between items-center">
                        <div className='xl:block hidden'>
                            <Image
                                width={54}
                                height={44}
                                src='/images/logo-icon.svg'
                            />
                        </div>
                        <div className='footer-links'>
                            <ul className='flex items-center'>
                                <li className='py-7 px-8 border-r border-[#D8D8D8] border-solid'>
                                    <a href="" className='text-white font-medium'>About Us</a>
                                </li>
                                <li className='py-7 px-8 border-r border-[#D8D8D8] border-solid'>
                                    <a href="" className='text-white font-medium'>Waiver</a>
                                </li>
                                <li className='py-7 px-8 border-r border-[#D8D8D8] border-solid'>
                                    <a href="" className='text-white font-medium'>Privacy Policy</a>
                                </li>
                                <li className='py-7 px-8 border-r border-[#D8D8D8] border-solid'>
                                    <a href="" className='text-white font-medium'>Term & Conditions</a>
                                </li>
                                <li className='py-7 px-8 border-r border-[#D8D8D8] border-solid'>
                                    <a href="" className='text-white font-medium'>Sitemap</a>
                                </li>
                            </ul>
                        </div>
                        <div className=''>

                        </div>
                    </div>
                    {/* <div ref={emailSectionRef} className="email-section">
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
                    </div> */}
                    {/* <div className='alert-message'>
                        {error && <p className="error-message">{error}</p>}
                        {success && <p className="success-message">{success}</p>}
                    </div> */}
                </footer>
                <div className="footer-text">
                    <p className='text-[#425563] text-base'>2024 ©️ Flahybase. All Rights Reserved</p>
                </div>
            </div>
        
        </div>
    </>
    );
};

export default LandingPage;