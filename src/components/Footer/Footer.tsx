import { FC } from 'react';

const Footer: FC = () => (
    <footer className="bg-surface py-24 border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-8">
            <nav className="flex flex-wrap justify-center gap-8">
                <a href="#" className="text-on-surface-variant hover:text-primary font-label-md transition-colors">
                    About Us
                </a>
                <a href="#" className="text-on-surface-variant hover:text-primary font-label-md transition-colors">
                    Terms of Service
                </a>
                <a href="#" className="text-on-surface-variant hover:text-primary font-label-md transition-colors">
                    Privacy Policy
                </a>
            </nav>
        </div>
    </footer>
);

export default Footer;
