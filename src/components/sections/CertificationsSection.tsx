"use client";

export function CertificationsSection() {
  return (
    <section className="py-16 md:py-20 bg-white px-6 md:px-16">
      <div className="max-w-[1280px] mx-auto text-center">
        <p className="text-xs font-semibold text-[#E8590C] tracking-widest uppercase mb-3">Quality Assured</p>
        <h2 className="font-serif text-[#111111] text-2xl sm:text-3xl md:text-4xl mb-12">EN ISO 9001:2008 Certified Company</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="w-[200px] h-[280px] rounded-[20px] overflow-hidden border border-[#E5E5E5] shadow-lg hover:shadow-xl transition-shadow duration-300">
            <img src="https://www.starpressworks.com/images/certificate.jpg" alt="ISO 9001:2008 Certificate" className="w-full h-full object-cover" />
          </div>
          <div className="max-w-md text-left">
            <h3 className="font-serif text-[#111111] text-xl mb-4">Quality Assurance</h3>
            <p className="text-[#555555] text-sm leading-relaxed mb-4">Each product is subjected to strict quality control measures to ensure that only the best in terms of quality and design reaches the market.</p>
            <p className="text-[#555555] text-sm leading-relaxed mb-4">We believe that our clients know us for the quality that we provide and are fully aware of our responsibility of catering to their needs.</p>
            <div className="flex flex-wrap gap-3">
              <span className="text-xs font-medium text-[#1E3A5F] bg-[#1E3A5F]/10 px-3 py-1.5 rounded-full">Zero Defect Goal</span>
              <span className="text-xs font-medium text-[#1E3A5F] bg-[#1E3A5F]/10 px-3 py-1.5 rounded-full">Asbestos Free Since 2008</span>
              <span className="text-xs font-medium text-[#E8590C] bg-[#E8590C]/10 px-3 py-1.5 rounded-full">ISO 9001:2008</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
