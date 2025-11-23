'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import CartSheet from '@/components/CartSheet';
import MobileMenu from '@/components/MobileMenu';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function Navbar() {
    const router = useRouter();
    const [user, setUser] = useState<{ email: string; name: string } | null>(null);

    useEffect(() => {
        fetch('/api/auth/session')
            .then((res) => res.json())
            .then((data) => setUser(data.user));
    }, []);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        setUser(null);
        toast.success('Logged out successfully');
        router.push('/');
        router.refresh();
    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2">
                    <span className="text-xl font-light tracking-[0.3em]">RIMA</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link href="/shop" className="text-sm font-light tracking-wider hover:text-muted-foreground transition-colors">
                        COLLECTION
                    </Link>
                    <Link href="/shop?category=glasses" className="text-sm font-light tracking-wider hover:text-muted-foreground transition-colors">
                        GLASSES
                    </Link>
                    <Link href="/shop?category=accessories" className="text-sm font-light tracking-wider hover:text-muted-foreground transition-colors">
                        ACCESSORIES
                    </Link>
                </div>

                {/* Right Side Icons */}
                <div className="flex items-center gap-2">
                    {user ? (
                        <>
                            <span className="hidden md:block text-sm text-muted-foreground">
                                Hi, {user.name}
                            </span>
                            <Link href="/favorites" className="hidden md:block text-sm font-light tracking-wider hover:text-muted-foreground transition-colors">
                                FAVORITES
                            </Link>
                            <Link href="/account/orders" className="hidden md:block text-sm font-light tracking-wider hover:text-muted-foreground transition-colors">
                                ORDERS
                            </Link>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleLogout}
                                className="hidden md:flex text-sm font-light tracking-wider"
                            >
                                LOGOUT
                            </Button>
                        </>
                    ) : (
                        <Link href="/login" className="hidden md:block text-sm font-light tracking-wider hover:text-muted-foreground transition-colors">
                            LOGIN
                        </Link>
                    )}
                    <CartSheet />
                    <MobileMenu />
                </div>
            </div>
        </nav>
    );
}
