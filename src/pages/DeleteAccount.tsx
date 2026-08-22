import React, { useState } from "react";
import { useInView } from "../hooks/useInView";
import PageMeta from "../components/PageMeta";
import { Trash2, Send, Check, AlertTriangle } from "lucide-react";

const WEB3FORMS_ACCESS_KEY = "4dff8070-2fdc-430c-9829-b03e3d08c775"; // Replace with your Web3Forms access key

export default function DeleteAccount() {
  const [sectionRef, inView] = useInView<HTMLDivElement>();
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [reason, setReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "🗑️ Account Deletion Request — Mikk",
          from_name: "Mikk Data Deletion",
          to: "contact@mikk.live",
          email: email,
          name: fullName || "Not provided",
          username_or_id: username || "Not provided",
          reason_for_deletion: reason || "No reason specified",
          message: `Account deletion request from ${email}.\n\nName: ${fullName || "N/A"}\nUsername/Account ID: ${username || "N/A"}\nReason: ${reason || "Not specified"}`,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
        setEmail("");
        setFullName("");
        setUsername("");
        setReason("");
      } else {
        setError("Something went wrong. Please try again or email us directly at contact@mikk.live");
      }
    } catch {
      setError("Network error. Please try again or email us directly at contact@mikk.live");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      ref={sectionRef}
      className={`pt-32 pb-24 px-6 md:px-14 flex flex-col items-center justify-center min-h-[90vh] transition-all duration-1000 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <PageMeta
        title="Delete Your Account — Mikk"
        description="Request deletion of your Mikk account and associated data. We process all requests within 30 days."
        canonical="https://mikk.live/delete-account"
      />
      <div className="max-w-[560px] w-full flex flex-col">

        {/* Header */}
        <div className="text-left mb-10">
          <span className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-brand-coral/80 block mb-3">
            DATA DELETION
          </span>
          <h1 className="font-serif text-4xl md:text-5.5xl text-brand-text tracking-tight mb-4">
            Delete your data.
          </h1>
          <p className="font-sans text-[14px] md:text-[15px] text-brand-muted leading-relaxed">
            We respect your right to privacy. Submit a deletion request below and we'll permanently remove your account and all associated data within 30 days.
          </p>
        </div>

        {/* What gets deleted */}
        <div className="flex flex-col border-t border-brand-text/10 mb-14">
          <div className="py-6 border-b border-brand-text/10">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-brand-coral/5 border border-brand-coral/20 mt-0.5">
                <AlertTriangle className="h-3.5 w-3.5 text-brand-coral/80" />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[11px] font-mono text-brand-muted/50 uppercase tracking-wider">
                  What happens when you delete
                </span>
                <ul className="text-sm text-brand-muted leading-relaxed space-y-1.5">
                  <li className="flex items-start gap-2">
                    <span className="text-brand-coral/60 mt-1">·</span>
                    <span>Your profile and account information will be permanently removed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-coral/60 mt-1">·</span>
                    <span>All conversation history and preferences will be erased</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-coral/60 mt-1">·</span>
                    <span>This action is irreversible — your data cannot be recovered</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-coral/60 mt-1">·</span>
                    <span>Processing takes up to 30 days from submission</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Deletion Request Form */}
        <div className="bg-brand-panel/40 border border-brand-text/5 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
          {isSubmitted ? (
            <div className="flex flex-col items-center text-center py-8 animate-fade-in">
              <div className="h-12 w-12 rounded-full bg-brand-coral/10 flex items-center justify-center mb-5 border border-brand-coral/30">
                <Check className="h-5 w-5 text-brand-coral" />
              </div>
              <h3 className="font-serif text-xl text-brand-text mb-2">Request received.</h3>
              <p className="font-sans text-xs md:text-sm text-brand-muted leading-relaxed max-w-sm">
                We've received your data deletion request. Your account and all associated data will be permanently removed within 30 days. You'll receive a confirmation email once the process is complete.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-6 text-xs text-brand-coral/80 hover:text-brand-coral transition-colors underline underline-offset-4 focus:outline-none"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex items-center gap-2 mb-2 border-b border-brand-text/5 pb-3">
                <Trash2 className="h-3.5 w-3.5 text-brand-coral/80" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-brand-muted">
                  Deletion Request Form
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-brand-muted/60">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="bg-brand-ink/50 text-brand-text placeholder-brand-muted/30 text-sm px-4 py-3 rounded-xl border border-brand-text/10 focus:border-brand-coral/50 focus:outline-none transition-all duration-300"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-brand-muted/60">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name (optional)"
                  className="bg-brand-ink/50 text-brand-text placeholder-brand-muted/30 text-sm px-4 py-3 rounded-xl border border-brand-text/10 focus:border-brand-coral/50 focus:outline-none transition-all duration-300"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-brand-muted/60">
                  Username or Account ID
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Your Mikk username or account ID or Day of creation"
                  className="bg-brand-ink/50 text-brand-text placeholder-brand-muted/30 text-sm px-4 py-3 rounded-xl border border-brand-text/10 focus:border-brand-coral/50 focus:outline-none transition-all duration-300"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-brand-muted/60">
                  Reason for deletion
                </label>
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Let us know why you're leaving (optional)"
                  className="bg-brand-ink/50 text-brand-text placeholder-brand-muted/30 text-sm px-4 py-3 rounded-xl border border-brand-text/10 focus:border-brand-coral/50 focus:outline-none transition-all duration-300 resize-none leading-relaxed"
                />
              </div>

              {error && (
                <p className="text-xs text-red-400/90 font-sans mt-1">{error}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting || !email.trim()}
                className="w-full mt-2 py-3.5 rounded-xl bg-brand-coral/10 hover:bg-brand-coral text-brand-coral hover:text-[#1c1613] border border-brand-coral/30 hover:border-transparent font-medium text-xs tracking-wider uppercase transition-all duration-500 ease-out flex items-center justify-center gap-2 disabled:opacity-30 disabled:hover:bg-brand-coral/10 disabled:hover:text-brand-coral disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-3 w-3 border-2 border-[#1c1613] border-t-transparent rounded-full animate-spin"></span>
                    Processing request...
                  </>
                ) : (
                  <>
                    <Send className="h-3 w-3" />
                    Submit deletion request
                  </>
                )}
              </button>

              <p className="text-[10px] text-brand-muted/40 text-center mt-1 font-sans leading-relaxed">
                By submitting, you confirm that you are the account owner. You can also email us directly at{" "}
                <a href="mailto:contact@mikk.live" className="text-brand-coral/60 hover:text-brand-coral transition-colors underline underline-offset-2">
                  contact@mikk.live
                </a>
              </p>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
