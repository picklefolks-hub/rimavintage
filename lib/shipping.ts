// Shipping carriers configuration
export const CARRIERS = {
    aras: {
        name: 'Aras Kargo',
        trackingUrl: 'https://www.araskargo.com.tr/takip/',
    },
    yurtici: {
        name: 'Yurtiçi Kargo',
        trackingUrl: 'https://www.yurticikargo.com/tr/online-servisler/gonderi-sorgula?code=',
    },
    mng: {
        name: 'MNG Kargo',
        trackingUrl: 'https://www.mngkargo.com.tr/track/',
    },
    ptt: {
        name: 'PTT Kargo',
        trackingUrl: 'https://gonderitakip.ptt.gov.tr/Track/Verify?q=',
    },
} as const;

export type CarrierKey = keyof typeof CARRIERS;

// Shipping status configuration
export const SHIPPING_STATUS = {
    preparing: {
        label: 'Hazırlanıyor',
        description: 'Siparişiniz kargoya hazırlanıyor',
        color: 'blue',
        emoji: '📦',
    },
    shipped: {
        label: 'Kargoya Verildi',
        description: 'Siparişiniz kargoya teslim edildi',
        color: 'purple',
        emoji: '🚚',
    },
    in_transit: {
        label: 'Dağıtımda',
        description: 'Siparişiniz size ulaşmak üzere',
        color: 'orange',
        emoji: '📍',
    },
    delivered: {
        label: 'Teslim Edildi',
        description: 'Siparişiniz teslim edildi',
        color: 'green',
        emoji: '✅',
    },
} as const;

export type ShippingStatusKey = keyof typeof SHIPPING_STATUS;

// Helper function to get tracking URL
export function getTrackingUrl(carrier: string, trackingNumber: string): string {
    const carrierConfig = CARRIERS[carrier as CarrierKey];
    if (!carrierConfig) return '#';
    return `${carrierConfig.trackingUrl}${trackingNumber}`;
}

// Helper function to get carrier name
export function getCarrierName(carrier: string): string {
    const carrierConfig = CARRIERS[carrier as CarrierKey];
    return carrierConfig?.name || carrier;
}

// Helper function to get shipping status info
export function getShippingStatusInfo(status: string) {
    return SHIPPING_STATUS[status as ShippingStatusKey] || SHIPPING_STATUS.preparing;
}
