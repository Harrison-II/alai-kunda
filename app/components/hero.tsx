"use client"

import Image from "next/image"

const Hero = () => {
    return (
        <section className="max-w-screen-2xl mx-auto px-8 mb-24 md:mb-48">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
                <div className="md:col-span-5 pb-12">
                    <span className="text-xs tracking-[0.3em] uppercase text-[#5d605c] mb-6 block">
                        The Bespoke Experience
                    </span>
                    <h1 className="text-6xl md:text-8xl leading-tight mb-8 tracking-tighter">
                        Alai Kunda
                    </h1>
                    <p className="text-lg md:text-xl tracking-wide text-primary-dim mb-4">
                        Dressmaker | Tailor | Bridal & Couture Specialist
                    </p>
                    <div className="h-px w-24 bg-[#e9e1dc] mb-8"></div>
                    <p className="text-[#5d605c] leading-relaxed max-w-sm mb-12">
                        8 years of experience in custom garments, bridal wear, alterations, and couture finishing.
                    </p>
                    <button className="bg-primary text-on-primary px-10 py-4 rounded-sm text-sm tracking-widest uppercase hover:opacity-90 transition-all shadow-sm">
                        View Portfolio
                    </button>
                </div>

                <div className="md:col-span-7 relative">
                    <div className="aspect-auto overflow-hidden bg-surface-container-low">
                        <Image
                            className="w-full h-full object-cover editorial-grayscale"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKxA5QCXyMuIRZ-a8ze6tWWKUuP1gajQmxNdU2qA-MGZOYP1egtI8MmdMVI72diFptsKsuqXuqVoV4GGh_LU8gDMB9zRuzfE5soo9ygWKq7IS7UHlcAaEXJmrX74uQ9bdMN1eAaIQrPzu5srPamUdHsH5UyEEdHqBjV74F2b21SQ4Ew6yqK06Ed9SnnkE52zJoURPShOuelXPntFLKvtajn8cTgx3Qx94ICHEDhRdb1neIS8hNwk1ETQpExNT8Qhfcxbw9ErKGXJA"
                            alt="Bespoke gown detail"
                            width={300}
                            height={600}
                            loading="eager"
                        />
                    </div>
                    <div className="absolute -bottom-12 -left-12 md:left-auto md:-right-12 bg-white p-10 max-w-xs hidden sm:block border border-outline-variant/10 shadow-sm">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#5d605c] mb-2">Heritage</p>
                        <p className="font-serif text-lg italic leading-snug">Founder & Lead Dressmaker — PurpleVintagebyAlai</p>
                    </div>
                </div>
            </div>
        </section>
    )
};

export default Hero;