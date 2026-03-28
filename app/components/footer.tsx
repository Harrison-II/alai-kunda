"use client"

const Footer = () => {

    const links = ['Privacy Policy', 'Terms of Service', 'Press Inquiry']

    return (
        <footer className="bg-surface-container-low w-full py-12 px-8 text-center">
            <div className="bg-[#e9e1dc] h-px w-1/2 mx-auto mb-8"></div>
            <div className="text-lg font-serif mb-4">The Couture Atelier</div>
            <div className="flex justify-center space-x-8 mb-8">
                {links.map((link) => (
                    <a key={link} href="#" className="text-[10px] tracking-widest uppercase text-[#5d605c] hover:text-primary">
                        {link}
                    </a>
                ))}
            </div>
            <div className="text-[10px] tracking-widest uppercase text-primary">
                © 2024 The Couture Atelier. All Rights Reserved.
            </div>
        </footer>
    )
};

export default Footer;