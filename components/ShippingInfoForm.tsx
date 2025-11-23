'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CARRIERS, SHIPPING_STATUS } from '@/lib/shipping';
import { toast } from 'sonner';

interface ShippingInfoFormProps {
    orderId: number;
    currentShipping?: {
        carrier?: string | null;
        trackingNumber?: string | null;
        shippingStatus?: string | null;
    };
    onSave?: () => void;
}

export default function ShippingInfoForm({
    orderId,
    currentShipping,
    onSave,
}: ShippingInfoFormProps) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        shippingCarrier: currentShipping?.carrier || '',
        trackingNumber: currentShipping?.trackingNumber || '',
        shippingStatus: currentShipping?.shippingStatus || 'preparing',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch(`/api/orders/${orderId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error('Failed to update shipping info');

            toast.success('Kargo bilgisi güncellendi');
            onSave?.();
        } catch (error) {
            console.error(error);
            toast.error('Kargo bilgisi güncellenemedi');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 p-6 border rounded-lg">
            <h3 className="text-lg font-semibold">Kargo Bilgileri</h3>

            <div className="space-y-2">
                <label className="text-sm font-medium">Kargo Firması</label>
                <select
                    className="w-full px-3 py-2 border rounded-md"
                    value={formData.shippingCarrier}
                    onChange={(e) => setFormData({ ...formData, shippingCarrier: e.target.value })}
                    required
                >
                    <option value="">Seçiniz</option>
                    {Object.entries(CARRIERS).map(([key, carrier]) => (
                        <option key={key} value={key}>
                            {carrier.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Takip Numarası</label>
                <input
                    type="text"
                    className="w-full px-3 py-2 border rounded-md"
                    value={formData.trackingNumber}
                    onChange={(e) => setFormData({ ...formData, trackingNumber: e.target.value })}
                    placeholder="Takip numarasını girin"
                    required
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Kargo Durumu</label>
                <select
                    className="w-full px-3 py-2 border rounded-md"
                    value={formData.shippingStatus}
                    onChange={(e) => setFormData({ ...formData, shippingStatus: e.target.value })}
                >
                    {Object.entries(SHIPPING_STATUS).map(([key, status]) => (
                        <option key={key} value={key}>
                            {status.emoji} {status.label}
                        </option>
                    ))}
                </select>
            </div>

            <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Kaydediliyor...' : 'Kaydet'}
            </Button>
        </form>
    );
}
