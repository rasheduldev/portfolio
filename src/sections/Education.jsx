import SectionHeading from '../components/SectionHeading'
import { educationList } from '../data/education'
import { GraduationCap, MapPin, Calendar, BookOpen, Award } from 'lucide-react'

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-18 sm:scroll-mt-20 py-10 sm:py-14 lg:py-16 relative bg-[#F0F1E9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="education-heading"
          title="Education & Certifications"
          description="Academic background and full-stack web engineering training."
        />

        <div className="max-w-3xl space-y-5">
          {educationList.map((item) => (
            <div
              key={item.id}
              className="group p-5 sm:p-6 rounded-2xl bg-white border border-[#E4E5DC] hover:border-[#244B3B]/40 transition-all shadow-xs relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E4E5DC]">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#E8F0E9] text-[#244B3B] border border-[#E4E5DC] shrink-0">
                    {item.type === 'Certification' ? (
                      <Award className="w-5 h-5" />
                    ) : (
                      <GraduationCap className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#252D27] group-hover:text-[#244B3B] transition-colors">
                      {item.institution}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-sm font-medium text-[#244B3B]">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{item.studyArea}</span>
                    </div>
                  </div>
                </div>

                {item.session && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F0E9] border border-[#E4E5DC] text-xs font-mono text-[#244B3B] self-start sm:self-auto font-medium">
                    <Calendar className="w-3.5 h-3.5 text-[#244B3B]" />
                    <span>{item.session}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 space-y-3">
                {item.description && (
                  <p className="text-sm text-[#657068] leading-relaxed">
                    {item.description}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#788078]">
                  {item.location && (
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#244B3B]" />
                      <span>{item.location}</span>
                    </div>
                  )}

                  {item.status && (
                    <div className="flex items-center gap-1.5 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#244B3B]" />
                      <span>{item.status}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
