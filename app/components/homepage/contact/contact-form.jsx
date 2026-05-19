"use client";
import { isValidEmail } from "@/utils/check-email";
import axios from "axios";
import { useState } from "react";
import { TbMailForward } from "react-icons/tb";
import { toast } from "react-toastify";

const inputClass =
  "w-full bg-[var(--bg-surface)] border border-[var(--border)] rounded-lg px-4 py-2.5 text-sm text-[var(--fg)] placeholder-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none transition-colors duration-200";

export default function ContactForm() {
  const [error, setError] = useState({ email: false, required: false });
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState({ name: "", email: "", message: "" });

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
    setError((e) => ({ ...e, required: false }));

    try {
      setIsLoading(true);
      await axios.post(`${process.env.NEXT_PUBLIC_APP_URL}/api/contact`, userInput);
      toast.success("Message sent successfully!");
      setUserInput({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error(err?.response?.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <p className="text-[var(--fg-muted)] text-sm leading-relaxed">
        {"Have a question or want to work together? I'm open to opportunities that align with my skills and interests."}
      </p>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-[var(--fg-muted)] uppercase tracking-wide">Name</label>
          <input className={inputClass} type="text" maxLength="100" placeholder="Your name"
            value={userInput.name}
            onChange={(e) => setUserInput({ ...userInput, name: e.target.value })}
            onBlur={checkRequired} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-[var(--fg-muted)] uppercase tracking-wide">Email</label>
          <input className={inputClass} type="email" maxLength="100" placeholder="your@email.com"
            value={userInput.email}
            onChange={(e) => setUserInput({ ...userInput, email: e.target.value })}
            onBlur={() => {
              checkRequired();
              setError((e) => ({ ...e, email: !isValidEmail(userInput.email) }));
            }} />
          {error.email && <p className="text-xs text-red-400">Please provide a valid email.</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-[var(--fg-muted)] uppercase tracking-wide">Message</label>
          <textarea className={inputClass} maxLength="500" rows="5" placeholder="Your message…"
            value={userInput.message}
            onChange={(e) => setUserInput({ ...userInput, message: e.target.value })}
            onBlur={checkRequired} />
        </div>

        {error.required && <p className="text-xs text-red-400">All fields are required.</p>}

        <button
          onClick={handleSendMail}
          disabled={isLoading}
          className="self-start inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white transition-opacity duration-200 disabled:opacity-60"
          style={{ background: "var(--grad-cta)" }}
        >
          {isLoading ? "Sending…" : <><span>Send Message</span><TbMailForward size={18} /></>}
        </button>
      </div>
    </div>
  );
}
