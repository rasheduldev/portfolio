export default function SectionHeading({
  subtitle,
  title,
  description,
  align = 'left',
  id,
  className = '',
}) {
  const isCenter = align === 'center'

  return (
    <div
      className={`mb-8 sm:mb-10 ${
        isCenter ? 'text-center max-w-2xl mx-auto' : 'text-left max-w-3xl'
      } ${className}`}
    >
      {subtitle && (
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F0E9] border border-[#E4E5DC] text-xs font-semibold tracking-wider text-[#244B3B] uppercase mb-3 ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#244B3B]" aria-hidden="true" />
          <span>{subtitle}</span>
        </div>
      )}

      <h2
        id={id}
        className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#252D27] leading-[1.2] mb-3"
      >
        {title}
      </h2>

      {description && (
        <p className="text-sm sm:text-base text-[#657068] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
