"use client"

const CTA = () => {
    return (
        <section id="contact" className="py-24 md:py-32 text-center">
            <div className="max-w-3xl mx-auto px-8">
                <p className="text-xs tracking-[0.4em] uppercase text-[#5d605c] mb-8">Begin Your Journey</p>
                <h2 className="text-5xl md:text-7xl font-serif mb-12 italic">Let&apos;s create something timeless.</h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                    <button className="bg-primary text-on-primary px-12 py-5 rounded-sm text-sm tracking-widest uppercase hover:opacity-90 transition-all">
                        Book Appointment
                    </button>
                    <a className="text-sm tracking-widest uppercase border-b border-[#dbd3ce] pb-1 hover:border-primary transition-colors" href="#">
                        View Portfolio
                    </a>
                </div>
            </div>
        </section>
    )
};

export default CTA;