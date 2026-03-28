"use client"

import Image from "next/image";

interface ServiceCardProps {
    number: string,
    title: string,
    desc: string,
    img: string,
    offset?: boolean

}

const Services = () => {
    return (
        <section id="services" className="bg-surface-container-low py-24 md:py-32">
            <div className="max-w-screen-2xl mx-auto px-8">
                <div className="flex flex-col md:flex-row justify-between items-baseline mb-24">
                    <h2 className="text-4xl md:text-6xl font-serif tracking-tight max-w-xl">
                        Precision in every stitch, elegance in every seam.
                    </h2>
                    <p className="text-xs tracking-widest uppercase text-[#5d605c] mt-4 md:mt-0">Refined Craftsmanship</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <ServiceCard
                        number="01"
                        title="Custom Garments"
                        img="https://lh3.googleusercontent.com/aida-public/AB6AXuCI2WXo_N_KV3uEcNxHk5vuC_XF_0syjECGofCWmiwSt5UoRnpSXbQWGxC181YfnatsEYfJEkWeHeEdwrySfjMb2O7rwPKPQKZh7gFi99rKBcw7O1tpGpKzRZ-OaNQo05OXyfudYfyGEGoJXX_3ktHEtSyNsEgQybTEuYwCRMx2XYWEiiNXf4EBY3YRx5CbGBVa-TA3zp2Sfr5b6lvA99KQQ-fgSQj3-CsaTHVYLoLbaAVWDSmKXruuGahrYFQJAatTWiKeskIEewU"
                        desc="Made-to-measure pieces that celebrate the unique architecture of the individual form."
                    />
                    <ServiceCard
                        number="02"
                        title="Bridal & Couture"
                        img="https://lh3.googleusercontent.com/aida-public/AB6AXuDva1-24JpSPnsPr7G6Z4IqYu-RYHkQIzh1HG9M51uqiJH-ikd1euR5Yavx8yi5SoFTVrL2ZYcld_PrnlDMULkndZdkWdcWb6Gk3vefpR0nkSCDyBR70VfhFsKbwufjlHH_ONmfo5DNm6bihPiwR8gW_Xk3UaaYmRGAp8Ng3T2cKRuyLrpF6B4m2EJcOuDyjF3Nw42RntZySAoF-Y1B84AWOsqpd1hdN4YNvPe4Fu697hGHUIT0WNWAxBOVajRQjqAw_RF9YuZ6on4"
                        desc="Heirloom-quality gowns and couture finishing designed for the most significant moments."
                        offset
                    />
                    <ServiceCard
                        number="03"
                        title="Master Alterations"
                        img="https://lh3.googleusercontent.com/aida-public/AB6AXuCQEgAdFbapfaHxsytcdfDmiDJclsFi8lY-ut4kFNnX6VrTSX1APfY52Axv2s5EEuD6ZtE7za2R37X7cGQ-bUikGUFzMRq6Y9ZjmgkptMkWzjdBrzhcpMZswfpQwPOuYDtYE5s1I2Fem14EpfHK_vuo4LA27xjCs7O64clIiVQT82KONmJh82uzO1w-on20AULgHziBOR0Ih0zP8P0OH0FXHTaj65rYX_kmIu4d69JeGbtvehRSsn_Z991PoWq904CWazMUJhKF0HM"
                        desc="Precision adjustments that transform existing silhouettes into perfect-fit masterpieces."
                    />
                </div>
            </div>
        </section>
    )
};

function ServiceCard({ number, title, desc, img, offset = false }: ServiceCardProps) {
    return (
        <div className={`group ${offset ? 'md:pt-24' : ''}`}>
            <div className="aspect-square bg-white mb-6 overflow-hidden">
                <Image
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={img}
                    alt={title}
                    width={150}
                    height={200}
                />
            </div>
            <p className="text-[10px] tracking-widest uppercase text-[#797b78] mb-2">{number} / Detail</p>
            <h3 className="text-2xl font-serif mb-4">{title}</h3>
            <p className="text-[#5d605c] text-sm leading-relaxed">{desc}</p>
        </div>
    );
};

export default Services;