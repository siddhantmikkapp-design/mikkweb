
import React from "react";
import { useInView } from "../hooks/useInView";
import PageMeta from "../components/PageMeta";
import { FileText } from "lucide-react";

export default function TermsOfService() {
  const [sectionRef, inView] = useInView<HTMLDivElement>();

  return (
    <div
      ref={sectionRef}
      className={`pt-32 pb-24 px-6 md:px-14 flex flex-col items-center justify-start min-h-screen transition-all duration-1000 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <PageMeta
        title="Terms of Service — Mikk"
        description="Terms of Service for Mikk — the messaging app with animated 3D avatars and AI-generated voice."
        canonical="https://mikk.live/terms-of-service"
      />
      <div className="max-w-[680px] w-full flex flex-col">

        {/* Header */}
        <div className="text-left mb-10">
          <span className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-brand-coral/80 block mb-3">
            LEGAL
          </span>
          <h1 className="font-serif text-4xl md:text-5.5xl text-brand-text tracking-tight mb-4">
            Terms of Service
          </h1>
          <div className="flex items-center gap-2 text-[11px] font-mono text-brand-muted/50 uppercase tracking-wider">
            <FileText className="h-3.5 w-3.5 text-brand-coral/60" />
            <span>Effective Date: August 22, 2026</span>
            <span className="text-brand-text/10">|</span>
            <span>Last Updated: December 11, 2026</span>
          </div>
        </div>

        {/* Content */}
        <div className="bg-brand-panel/40 border border-brand-text/5 rounded-2xl p-6 md:p-10 shadow-xl">
          <div className="prose-mikk flex flex-col gap-8 text-sm text-brand-muted leading-relaxed font-sans">

            {/* Section 1 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">1. Acceptance of Terms</h2>
              <p>
                These Terms of Service ("Terms") govern your access to and use of the Mikk mobile application ("Mikk," "App," "Service"), provided by MIKK LABS PRIVATE LIMITED ("Company," "we," "us," "our"). By creating an account or using Mikk, you agree to be bound by these Terms. If you do not agree, do not use the App.
              </p>
            </div>

            {/* Section 2 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">2. Eligibility</h2>
              <p>
                Mikk is available only to individuals who are 18 years of age or older. By using Mikk, you confirm that you are at least 18 years old. We collect your date of birth at signup solely to verify this eligibility requirement. We also use age-related tools provided by Google Play to restrict access by users identified as minors, and we reserve the right to suspend or terminate any account we believe belongs to a user under 18.
              </p>
            </div>

            {/* Section 3 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">3. Account Registration</h2>
              <p>
                To use Mikk, you must create an account by providing certain information, such as your name, gender, and date of birth (used solely to verify you meet the minimum age requirement). You are responsible for:
              </p>
              <ul className="flex flex-col gap-2.5 ml-1">
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span>Providing accurate information.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span>Keeping your account credentials confidential.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span>All activity that occurs under your account.</span>
                </li>
              </ul>
              <p>
                You will be assigned a unique Mikk ID. Anyone who has your Mikk ID can search for you within the App and initiate a conversation with you. You are responsible for deciding who you share your Mikk ID with.
              </p>
            </div>

            {/* Section 4 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">4. How Mikk Works</h2>
              <p>
                Mikk lets you exchange typed text messages with another user. Your messages are delivered through an animated 3D avatar using AI-generated voice (text-to-speech), lip-sync, and facial animation. Avatars currently available in the App are pre-made avatars provided by Mikk — you do not upload your own photo, video, or likeness to generate an avatar.
              </p>
              <p>
                Mikk also offers mikk.ai, an AI-powered avatar that you can chat with. See Section 5.
              </p>
            </div>

            {/* Section 5 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">5. mikk.ai (AI Feature)</h2>
              <p>
                mikk.ai is an artificial intelligence, not a human being. Its replies are generated automatically and may be inaccurate, incomplete, or inappropriate. mikk.ai does not provide medical, legal, financial, or mental-health advice, and it is not a substitute for professional help or for real human support. If you are in crisis or need urgent help, please contact a qualified professional or local emergency services.
              </p>
              <p>
                Your messages to mikk.ai are processed by us and by third-party AI service providers in order to generate replies and voice. Please do not share passwords, financial details, or other sensitive information in your conversations. You may rate mikk.ai's replies, report replies that are offensive or inappropriate, and share feedback, and we may use that feedback to improve mikk.ai and the App.
              </p>
              <p>
                We may change, limit, or discontinue mikk.ai at any time.
              </p>
            </div>

            {/* Section 6 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">6. Acceptable Use</h2>
              <p>You agree not to use Mikk to:</p>
              <ul className="flex flex-col gap-2.5 ml-1">
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span>Harass, threaten, abuse, defame, or impersonate any person.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span>Send unlawful, obscene, hateful, or sexually exploitative content, including any content involving minors.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span>Attempt to contact, groom, or exploit anyone under the age of 18.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span>Spam, solicit, advertise, or share another user's Mikk ID without their consent.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span>Attempt to misuse mikk.ai, including trying to generate harmful, unlawful, or sexually exploitative content, or to bypass its safeguards.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span>Attempt to reverse-engineer, scrape, or interfere with the App or its infrastructure.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span>Violate any applicable law.</span>
                </li>
              </ul>
              <p>
                We reserve the right to investigate reported violations, remove content, and suspend or terminate accounts that violate these Terms, at our discretion.
              </p>
            </div>

            {/* Section 7 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">7. Content and Reporting</h2>
              <p>
                You are solely responsible for the messages you send. Mikk provides an in-app reporting feature so you can flag abusive, offensive, or otherwise inappropriate messages or user behavior. You can also report offensive or inappropriate mikk.ai replies in the App using the thumbs-down button on the reply. We review reports to inform our moderation and enforcement decisions.
              </p>
            </div>

            {/* Section 8 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">8. Intellectual Property</h2>
              <p>
                Mikk, including its software, avatars, branding, and design, is owned by MIKK LABS PRIVATE LIMITED and protected by applicable intellectual property laws. You are granted a limited, non-exclusive, non-transferable, revocable license to use the App for personal, non-commercial purposes in accordance with these Terms. You retain ownership of the text messages you write, but you grant us a limited license to process, store, and transmit that text — including sending it to third-party providers such as our text-to-speech and AI service providers — solely to operate the App's features.
              </p>
            </div>

            {/* Section 9 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">9. Account Deletion and Termination</h2>
              <p>
                You may delete your account at any time via Account → Settings → Privacy & Safety → Delete Account within the App, by visiting <a href="https://mikk.live/delete-account" className="text-brand-coral/80 hover:text-brand-coral underline underline-offset-2 transition-colors">mikk.live/delete-account</a>, or by emailing <a href="mailto:contact@mikk.live" className="text-brand-coral/80 hover:text-brand-coral underline underline-offset-2 transition-colors">contact@mikk.live</a>. We may suspend or terminate your account if you violate these Terms, or as required by law.
              </p>
            </div>

            {/* Section 10 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">10. Disclaimers</h2>
              <p>
                Mikk is provided "as is" and "as available," without warranties of any kind, express or implied. We do not guarantee that the App will be uninterrupted, error-free, or completely secure. AI-generated voice, lip-sync, and animation may not always perfectly reflect your intended tone or message.
              </p>
              <p>
                mikk.ai's responses are AI-generated and provided without any guarantee of accuracy, suitability, or reliability. You use them at your own risk.
              </p>
            </div>

            {/* Section 11 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">11. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, MIKK LABS PRIVATE LIMITED shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the App, including damages resulting from the conduct of other users and damages resulting from your reliance on mikk.ai's responses.
              </p>
            </div>

            {/* Section 12 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">12. Indemnification</h2>
              <p>
                You agree to indemnify and hold harmless MIKK LABS PRIVATE LIMITED and its officers, employees, and affiliates from any claims, damages, or expenses arising from your violation of these Terms or misuse of the App.
              </p>
            </div>

            {/* Section 13 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">13. Governing Law</h2>
              <p>
                These Terms are governed by the laws of India. Any disputes arising from these Terms or your use of Mikk shall be subject to the exclusive jurisdiction of the courts located in India.
              </p>
            </div>

            {/* Section 14 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">14. Changes to These Terms</h2>
              <p>
                We may revise these Terms from time to time. Continued use of Mikk after changes take effect constitutes your acceptance of the updated Terms.
              </p>
            </div>

            {/* Section 15 */}
            <div className="flex flex-col gap-4 border-t border-brand-text/5 pt-8">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">15. Contact Us</h2>
              <div className="flex flex-col gap-1">
                <span className="text-brand-text">MIKK LABS PRIVATE LIMITED</span>
                <span>Developer: Siddhant Singh</span>
                <span>Email: <a href="mailto:contact@mikk.live" className="text-brand-coral/80 hover:text-brand-coral underline underline-offset-2 transition-colors">contact@mikk.live</a></span>
                <span>Read: <a href="https://mikk.live/privacy-policy" className="text-brand-coral/80 hover:text-brand-coral underline underline-offset-2 transition-colors">Privacy Policy</a></span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
