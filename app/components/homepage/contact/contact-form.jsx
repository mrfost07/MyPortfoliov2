"use client";
import { isValidEmail } from "@/utils/check-email";
import axios from "axios";
import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { toast } from "react-toastify";

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

const inputClass =
  "form-control bg-transparent shadow-none tw-rounded-lg text-white tw-ps-7 tw-pe-13 tw-placeholder-text-neutral-100 focus-border-main-600 tw-h-18 focus-tw-placeholder-text-hidden tw-placeholder-transition-2";

export default function ContactForm() {
  const [error, setError] = useState({ email: false, required: false });
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState({ name: "", email: "", message: "" });
  const [captchaToken, setCaptchaToken] = useState(null);
  const recaptchaRef = useRef(null);

  const checkRequired = () => {
    if (userInput.email && userInput.message && userInput.name) {
      setError((e) => ({ ...e, required: false }));
    }
  };

  const handleSendMail = async (e) => {
    e.preventDefault();
    if (!userInput.email || !userInput.message || !userInput.name) {
      setError((e) => ({ ...e, required: true }));
      return;
    }
    if (error.email) return;
    if (SITE_KEY && !captchaToken) {
      toast.error("Please confirm you are not a robot.");
      return;
    }
    setError((e) => ({ ...e, required: false }));

    try {
      setIsLoading(true);
      await axios.post("/api/contact", { ...userInput, captchaToken });
      toast.success("Message sent successfully!");
      setUserInput({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Could not send your message. Please try again.");
    } finally {
      setIsLoading(false);
      // Tokens are single use — always get a fresh one for the next attempt.
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
    }
  };

  return (
    <form onSubmit={handleSendMail}>
      <div className="row">
        <div className="col-xl-12">
          <div className="position-relative tw-mb-7">
            <input
              type="text"
              maxLength="100"
              className={inputClass}
              placeholder="Your Name"
              value={userInput.name}
              onChange={(e) => setUserInput({ ...userInput, name: e.target.value })}
              onBlur={checkRequired}
            />
          </div>
        </div>

        <div className="col-xl-12">
          <div className="position-relative tw-mb-7">
            <input
              type="email"
              maxLength="100"
              className={inputClass}
              placeholder="Email Address"
              value={userInput.email}
              onChange={(e) => setUserInput({ ...userInput, email: e.target.value })}
              onBlur={() => {
                checkRequired();
                setError((e) => ({ ...e, email: !isValidEmail(userInput.email) }));
              }}
            />
            {error.email && (
              <p className="tw-text-sm text-main-two-600 tw-mt-2">Please provide a valid email.</p>
            )}
          </div>
        </div>

        <div className="col-xl-12">
          <div className="position-relative tw-mb-7">
            <textarea
              maxLength="500"
              className="form-control bg-transparent shadow-none tw-h-196-px tw-rounded-lg text-white tw-ps-7 tw-pe-13 tw-placeholder-text-neutral-100 focus-border-main-600 focus-tw-placeholder-text-hidden tw-placeholder-transition-2"
              placeholder="Message"
              value={userInput.message}
              onChange={(e) => setUserInput({ ...userInput, message: e.target.value })}
              onBlur={checkRequired}
            />
          </div>
        </div>

        {error.required && (
          <div className="col-xl-12">
            <p className="tw-text-sm text-main-two-600 tw-mb-4">All fields are required.</p>
          </div>
        )}

        {SITE_KEY && (
          <div className="col-xl-12">
            <div className="tw-mb-7">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={SITE_KEY}
                onChange={setCaptchaToken}
                onExpired={() => setCaptchaToken(null)}
                theme="dark"
              />
            </div>
          </div>
        )}

        <div className="col-xl-12">
          <div className="contact-button">
            <button
              type="submit"
              disabled={isLoading}
              className="tw-hover-btn bg-main-600 text-heading tw-text-xl fw-bold tw-py-4 tw-px-10 d-inline-flex justify-content-center w-100 hover-text-heading hover-bg-white tw-transition-3 tw-rounded-lg"
            >
              {isLoading ? "sending…" : "submit message"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
