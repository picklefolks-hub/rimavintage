'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

export default function MobileMenu() {
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle className="text-xl font-light tracking-[0.3em]">RIMA</SheetTitle>
                </SheetHeader>

                <nav className="flex flex-col gap-6 mt-8">
                    <Link
                        href="/shop"
                        className="text-lg font-light tracking-wider hover:text-muted-foreground transition-colors"
                        onClick={() => setOpen(false)}
                    >
                        COLLECTION
                    </Link>
                    <Link
                        href="/shop?category=glasses"
                        className="text-lg font-light tracking-wider hover:text-muted-foreground transition-colors"
                        onClick={() => setOpen(false)}
                    >
                        GLASSES
                    </Link>
                    <Link
                        href="/shop?category=accessories"
                        className="text-lg font-light tracking-wider hover:text-muted-foreground transition-colors"
                        onClick={() => setOpen(false)}
                    >
                        ACCESSORIES
                    </Link>
                </nav>
            </SheetContent>
        </Sheet>
    );
}
