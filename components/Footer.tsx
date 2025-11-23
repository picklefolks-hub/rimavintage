import Link from 'next/link';
import { Instagram, Facebook } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t bg-background">
            <div className="container py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-light tracking-[0.3em]">RIMA</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Premium vintage eyewear crafted with strength and elegance.
                        </p>
                    </div>

                    {/* Collections */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium tracking-wider">COLLECTIONS</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/shop" className="hover:text-foreground transition-colors">All Products</Link></li>
                            <li><Link href="/shop?category=glasses" className="hover:text-foreground transition-colors">Glasses</Link></li>
                            <li><Link href="/shop?category=accessories" className="hover:text-foreground transition-colors">Accessories</Link></li>
                        </ul>
                    </div>

                    {/* Visit Us */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium tracking-wider">VISIT US</h4>
                        <address className="text-sm text-muted-foreground not-italic leading-relaxed">
                            Serdar-ı Ekrem Cad., No:45<br />
                            Şahkulu Mah., Beyoğlu<br />
                            İstanbul, Turkey
                        </address>
                    </div>

                    {/* Social */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium tracking-wider">FOLLOW US</h4>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Rima Vintage. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
