'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function OrderConfirmationPage() {
    const router = useRouter();

    return (
        <div className="container py-16">
            <div className="max-w-2xl mx-auto text-center">
                <Card>
                    <CardContent className="pt-12 pb-12">
                        <div className="flex justify-center mb-6">
                            <CheckCircle className="h-16 w-16 text-green-600" />
                        </div>

                        <h1 className="text-3xl font-light tracking-wider mb-4">
                            ORDER CONFIRMED
                        </h1>

                        <p className="text-muted-foreground mb-8">
                            Thank you for your purchase! We've received your order and will send you a confirmation email shortly.
                        </p>

                        <div className="space-y-4 mb-8 text-sm text-left bg-muted p-6 rounded-md">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Order Number:</span>
                                <span className="font-medium">#{Math.floor(Math.random() * 1000000)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Estimated Delivery:</span>
                                <span className="font-medium">3-5 Business Days</span>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Button variant="outline" className="flex-1" asChild>
                                <Link href="/shop">CONTINUE SHOPPING</Link>
                            </Button>
                            <Button className="flex-1" asChild>
                                <Link href="/">BACK TO HOME</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
