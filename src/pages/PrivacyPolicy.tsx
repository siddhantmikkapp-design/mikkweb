import React from "react";
import { useInView } from "../hooks/useInView";
import PageMeta from "../components/PageMeta";
import { Shield } from "lucide-react";

export default function PrivacyPolicy() {
  const [sectionRef, inView] = useInView<HTMLDivElement>();

  return (
    <div
      ref={sectionRef}
      className={`pt-32 pb-24 px-6 md:px-14 flex flex-col items-center justify-start min-h-screen transition-all duration-1000 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <PageMeta
        title="Privacy Policy — Mikk"
        description="How Mikk collects, uses, stores, and protects your information. Read our full privacy policy."
        canonical="https://mikk.live/privacy-policy"
      />
      <div className="max-w-[680px] w-full flex flex-col">

        {/* Header */}
        <div className="text-left mb-10">
          <span className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-brand-coral/80 block mb-3">
            LEGAL
          </span>
          <h1 className="font-serif text-4xl md:text-5.5xl text-brand-text tracking-tight mb-4">
            Privacy Policy
          </h1>
          <div className="flex items-center gap-2 text-[11px] font-mono text-brand-muted/50 uppercase tracking-wider">
            <Shield className="h-3.5 w-3.5 text-brand-coral/60" />
            <span>Effective Date: August 22, 2026</span>
            <span className="text-brand-text/10">|</span>
            <span>Last Updated: December 11, 2026</span>
          </div>
        </div>

        {/* Content */}
        <div className="bg-brand-panel/40 border border-brand-text/5 rounded-2xl p-6 md:p-10 shadow-xl">
          <div className="prose-mikk flex flex-col gap-8 text-sm text-brand-muted leading-relaxed font-sans">

            <p>
              Mikk ("we," "us," "our") is developed and operated by MIKK LABS PRIVATE LIMITED. This Privacy Policy explains how we collect, use, store, and protect information when you use the Mikk mobile application (the "App"). Mikk lets you exchange text messages that are delivered by an animated 3D avatar with AI-generated voice, lip-sync, and facial animation.
            </p>
            <p>
              Mikk also offers mikk.ai, an AI-powered avatar you can chat with. mikk.ai is an artificial intelligence, not a human.
            </p>
            <p>
              By creating an account or using the App, you agree to the practices described in this Privacy Policy. If you do not agree, please do not use the App.
            </p>
            <p>
              Mikk is intended only for users who are 18 years of age or older. We do not knowingly permit anyone under 18 to use the App, and we use tools provided by Google Play to restrict access for users identified as minors.
            </p>

            {/* Section 1 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">1. Information We Collect</h2>
              <div className="flex flex-col gap-3">
                <p className="text-brand-text/80 font-medium text-xs font-mono uppercase tracking-wider">Information you provide:</p>
                <ul className="flex flex-col gap-2.5 ml-1">
                  <li className="flex items-start gap-2">
                    <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                    <span><strong className="text-brand-text">Name</strong> — collected when you create your account.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                    <span><strong className="text-brand-text">Gender</strong> — collected when you create your account, used to personalize your profile and avatar experience.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                    <span><strong className="text-brand-text">Date of birth</strong> — collected when you create your account, used solely to verify that you meet the minimum age requirement to use Mikk (18 years or older). We do not use your date of birth for any other purpose.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                    <span><strong className="text-brand-text">Chat messages</strong> — the text messages you send and receive within the App.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                    <span><strong className="text-brand-text">mikk.ai conversations</strong> — the messages you send to mikk.ai and the replies it generates.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                    <span><strong className="text-brand-text">Feedback and reports</strong> — your thumbs up/down ratings on mikk.ai replies, the reason you select if you report a reply, and any answers you give about your experience with the App.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                    <span><strong className="text-brand-text">Profile picture</strong> — if you choose to set a profile picture, you select an existing photo from your device's gallery through your device's native photo picker. Uploading a profile picture is optional, and Mikk does not access your camera to take one — you can only choose a photo that already exists on your device.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                    <span><strong className="text-brand-text">Your Mikk ID</strong>: every account has a unique Mikk ID. This ID is not publicly listed or searchable within the App at large — it is visible only to the specific people you choose to share it with (for example, by sending it to someone through another app or platform). Anyone who has your Mikk ID can search for you within Mikk and start a conversation. We recommend only sharing your ID with people you trust.</span>
                  </li>
                </ul>
                <p>
                  <strong className="text-brand-text">Information we do not collect:</strong> we do not collect device advertising identifiers, IP-based tracking/analytics data, microphone or camera data, or biometric data. We do not access your camera at any point — the profile picture feature only lets you select an existing image from your gallery. Mikk does not currently show third-party ads.
                </p>
              </div>
            </div>

            {/* Section 2 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">2. How We Use Your Information</h2>
              <ul className="flex flex-col gap-2.5 ml-1">
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">Name and gender</strong> — to set up and personalize your account and avatar experience.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">Date of birth</strong> — solely to confirm you are 18 or older before allowing account creation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">Chat messages</strong> — stored so your conversations persist across sessions and devices, and delivered only to the intended recipient.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">Profile picture</strong> — displayed to other users you communicate with as part of your profile.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">Text-to-speech processing</strong> — the text of your messages is sent to third-party AI providers (currently xAI's Grok and OpenAI) to prepare the text and generate the synthesized voice audio your avatar speaks with.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">mikk.ai messages</strong> — sent to our servers and to a third-party AI provider (currently OpenAI) to generate mikk.ai's replies.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">Feedback and reports</strong> — used to review reported replies, keep mikk.ai safe, and improve mikk.ai and the App.</span>
                </li>
              </ul>
              <p>We do not sell your personal data to any third party.</p>
            </div>

            {/* Section 3 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">3. Where Your Data Is Stored</h2>
              <p>
                Your account information, chat messages, profile picture, and feedback or report data are stored using Google Firebase (including Firestore/Realtime Database, Firebase Storage, and related Firebase infrastructure). Data is transmitted using industry-standard encryption (HTTPS/TLS).
              </p>
              <p>
                Real-time avatar data (voice audio and animation data) is relayed through servers hosted on Amazon Web Services (AWS). Our backend functions that generate mikk.ai replies run on Google Cloud Functions for Firebase.
              </p>
            </div>

            {/* Section 4 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">4. Third-Party Service Providers</h2>
              <p>We share limited data with the following categories of third parties, strictly to operate the App:</p>
              <ul className="flex flex-col gap-2.5 ml-1">
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">Google Firebase and Google Cloud Functions</strong> — store account data, chat data, profile pictures, and feedback data, run the backend that handles mikk.ai requests, and provide core app infrastructure.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">xAI (Grok)</strong> — receives the text of your messages to generate synthesized speech audio. We do not send your name, gender, or account identifiers to this provider beyond what is technically necessary to generate the requested audio.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">OpenAI</strong> — receives message text to prepare it for speech and to generate mikk.ai's replies. We do not send your name, gender, or account identifiers to this provider beyond what is technically necessary to provide the requested service.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">Amazon Web Services (AWS)</strong> — hosts the servers that relay real-time avatar data (voice audio and animation) between users.</span>
                </li>
              </ul>
              <p>
                We use these providers under their service terms to provide the requested service. We encourage you to review the privacy practices of these providers for further detail on how they handle data submitted to their systems.
              </p>
              <p>
                As Mikk grows, we may add or change service providers (for example, additional AI providers for voice or avatar rendering). We will update this policy to reflect any such changes.
              </p>
            </div>

            {/* Section 5 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">5. Avatars</h2>
              <p>
                The avatars currently available in Mikk are pre-made and provided by us — they are not generated from your personal photos, video, or likeness, and we do not use facial recognition or biometric identification to create them. This is separate from your profile picture, which is a photo you select from your gallery to represent your account, not to generate your avatar.
              </p>
            </div>

            {/* Section 6 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">6. mikk.ai and AI-Generated Content</h2>
              <p>
                mikk.ai is AI-generated and may be inaccurate or inappropriate. It is not a person and does not provide medical, legal, or mental-health advice. Please do not share sensitive information such as passwords or financial details in your conversations.
              </p>
              <p>
                If a mikk.ai reply is offensive, harmful, or otherwise inappropriate, you can report it from within the App using the thumbs-down button on the reply. We review reports to improve mikk.ai's safeguards.
              </p>
            </div>

            {/* Section 7 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">7. Data Retention and Deletion</h2>
              <p>
                We retain your account information and chat messages for as long as your account remains active, or as needed to provide the App's functionality.
              </p>
              {/* TODO: confirm how long mikk.ai conversations are kept (and whether Cloud Function logs store them), then make this sentence specific. */}
              <p>
                mikk.ai conversations are retained only as needed to provide the feature. Feedback and report data (ratings, selected reasons, and the related reply) are kept for as long as needed to review reports and improve mikk.ai.
              </p>
              <p>
                If you delete your account, we delete your associated personal data — name, gender, chat messages, mikk.ai conversations and feedback, profile picture, and Mikk ID — from our active systems, except where we are required to retain limited information to comply with law, resolve disputes, prevent fraud, or enforce our agreements.
              </p>
              <p className="text-brand-text/80 font-medium text-xs font-mono uppercase tracking-wider">To delete your account:</p>
              <ul className="flex flex-col gap-2.5 ml-1">
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">In-app:</strong> go to Account → Settings → Privacy & Safety → Delete Account.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-coral/60 mt-1 shrink-0">·</span>
                  <span><strong className="text-brand-text">Without the app:</strong> visit <a href="/delete-account" className="text-brand-coral/80 hover:text-brand-coral underline underline-offset-2 transition-colors">mikk.live/delete-account</a>, or email <a href="mailto:contact@mikk.live" className="text-brand-coral/80 hover:text-brand-coral underline underline-offset-2 transition-colors">contact@mikk.live</a> from your registered email with a deletion request.</span>
                </li>
              </ul>
            </div>

            {/* Section 8 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">8. Your Rights</h2>
              <p>
                Depending on your location, you may have rights to access, correct, or request deletion of your personal data, and to object to certain processing. To exercise these rights, contact us at <a href="mailto:contact@mikk.live" className="text-brand-coral/80 hover:text-brand-coral underline underline-offset-2 transition-colors">contact@mikk.live</a>. We currently operate primarily in India and aim to comply with applicable data protection law, including India's Digital Personal Data Protection Act, 2023. As we expand to additional regions, we will update this policy to reflect applicable regional rights (for example, GDPR or CCPA).
              </p>
            </div>

            {/* Section 9 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">9. Children's Privacy</h2>
              <p>
                Mikk is restricted to users 18 years of age and older. We do not knowingly collect personal data from anyone under 18. If we learn that we have inadvertently collected data from a user under 18, we will delete it promptly. If you believe a minor is using Mikk, please contact us at <a href="mailto:contact@mikk.live" className="text-brand-coral/80 hover:text-brand-coral underline underline-offset-2 transition-colors">contact@mikk.live</a>.
              </p>
            </div>

            {/* Section 10 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">10. Security</h2>
              <p>
                We use reasonable technical and organizational measures, including encrypted data transmission, to protect your information. No method of transmission or storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            {/* Section 11 */}
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">11. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Material changes will be reflected by updating the "Last Updated" date above and, where appropriate, through an in-app notice.
              </p>
            </div>

            {/* Section 12 */}
            <div className="flex flex-col gap-4 border-t border-brand-text/5 pt-8">
              <h2 className="font-serif text-xl text-brand-text tracking-tight">12. Contact Us</h2>
              <div className="flex flex-col gap-1">
                <span className="text-brand-text">MIKK LABS PRIVATE LIMITED</span>
                <span>Developer: Siddhant Singh</span>
                <span>Email: <a href="mailto:contact@mikk.live" className="text-brand-coral/80 hover:text-brand-coral underline underline-offset-2 transition-colors">contact@mikk.live</a></span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
