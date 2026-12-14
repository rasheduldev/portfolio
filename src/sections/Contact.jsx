import SectionHeading from '../components/SectionHeading'
import SocialLinks from '../components/SocialLinks'
import { profileData } from '../data/profile'
import { MessageSquare, MapPin, ArrowRight } from 'lucide-react'

export default function Contact() {
  const { contactInfo, socialLinks } = profileData

  const hasConfiguredContact =
    (contactInfo.email &&
      contactInfo.email.trim() !== '' &&
      !contactInfo.email.includes('example.com')) ||
    (contactInfo.phone && contactInfo.phone.trim() !== '') ||
    (contactInfo.whatsapp && contactInfo.whatsapp.trim() !== '') ||
    socialLinks.some(
      (s) => s.url && s.url.trim() !== '' && !s.url.includes('your-username')
    )

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-18 sm:scroll-mt-20 py-10 sm:py-14 lg:py-16 relative bg-[#F0F1E9] min-h-[calc(100vh-12rem)] flex flex-col justify-start"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          <SectionHeading
            id="contact-heading"
            title="Get In Touch"
            description="Have a question, project idea, or a Full-Stack Developer opportunity? Let's connect."
            className="mb-4 sm:mb-5"
          />

          <p className="text-[#657068] text-sm sm:text-base leading-relaxed mb-6">
            I am open to Full-Stack Web Developer roles and opportunities to build reliable, user-focused web applications. Reach out directly through any of the channels below:
          </p>

          {/* Configured Contact Channels: Email, GitHub, LinkedIn */}
          {hasConfiguredContact ? (
            <div className="space-y-4">
              <SocialLinks
                contactInfo={contactInfo}
                socialLinks={socialLinks}
                variant="cards"
              />

              {contactInfo.location && (
                <div className="flex items-center gap-2 pt-2 text-xs font-mono text-[#788078]">
                  <MapPin className="w-3.5 h-3.5 text-[#244B3B]" />
                  <span>Location: {contactInfo.location}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-white border border-dashed border-[#E4E5DC] text-center space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-full bg-[#E8F0E9] text-[#244B3B] flex items-center justify-center mx-auto">
                <MessageSquare className="w-5 h-5" />
              </div>
              <p className="text-base font-bold text-[#252D27]">
                Direct Contact Channels Opening Soon
              </p>
              <p className="text-sm text-[#657068] max-w-md mx-auto leading-relaxed">
                Direct messaging channels are currently being prepared. In the meantime, feel free to explore my selected projects.
              </p>
              <div className="pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#244B3B] hover:text-[#315F4B] hover:underline"
                >
                  <span>Explore Selected Projects</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
