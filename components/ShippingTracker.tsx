'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getCarrierName, getTrackingUrl, getShippingStatusInfo } from '@/lib/shipping';
import { ExternalLink } from 'lucide-react';

interface ShippingTrackerProps {
    carrier: string;
    trackingNumber: string;
    shippingStatus: string;
    shippedAt?: Date | null;
    deliveredAt?: Date | null;
}

export default function ShippingTracker({
    carrier,
    trackingNumber,
    shippingStatus,
    shippedAt,
    deliveredAt,
}: ShippingTrackerProps) {
    const statusInfo = getShippingStatusInfo(shippingStatus);
    const trackingUrl = getTrackingUrl(carrier, trackingNumber);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <span>{statusInfo.emoji}</span>
                    <span>Kargo Bilgileri</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <p className="text-sm text-muted-foreground">Kargo Firması</p>
                    <p className="font-medium">{getCarrierName(carrier)}</p>
                </div>

                <div>
                    <p className="text-sm text-muted-foreground">Takip Numarası</p>
                    <a
                        href={trackingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-primary hover:underline inline-flex items-center gap-1"
                    >
                        {trackingNumber}
                        <ExternalLink className="h-4 w-4" />
                    </a>
                </div>

                <div>
                    <p className="text-sm text-muted-foreground">Durum</p>
                    <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full bg-${statusInfo.color}-500`} />
                        <p className="font-medium">{statusInfo.label}</p>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{statusInfo.description}</p>
                </div>

                {shippedAt && (
                    <div>
                        <p className="text-sm text-muted-foreground">Kargoya Verilme Tarihi</p>
                        <p className="font-medium">{new Date(shippedAt).toLocaleDateString('tr-TR')}</p>
                    </div>
                )}

                {deliveredAt && (
                    <div>
                        <p className="text-sm text-muted-foreground">Teslim Tarihi</p>
                        <p className="font-medium">{new Date(deliveredAt).toLocaleDateString('tr-TR')}</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
