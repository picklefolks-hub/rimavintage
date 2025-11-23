'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';

interface OrderFiltersProps {
    onFilterChange: (filters: {
        search: string;
        status: string;
        shippingStatus: string;
    }) => void;
}

const ORDER_STATUSES = [
    { value: 'all', label: 'All Statuses' },
    { value: 'pending', label: 'Pending' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
];

const SHIPPING_STATUSES = [
    { value: 'all', label: 'All Shipping' },
    { value: 'preparing', label: 'Preparing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'in_transit', label: 'In Transit' },
    { value: 'delivered', label: 'Delivered' },
];

export default function OrderFilters({ onFilterChange }: OrderFiltersProps) {
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('all');
    const [shippingStatus, setShippingStatus] = useState('all');

    const handleSearchChange = (value: string) => {
        setSearch(value);
        onFilterChange({ search: value, status, shippingStatus });
    };

    const handleStatusChange = (value: string) => {
        setStatus(value);
        onFilterChange({ search, status: value, shippingStatus });
    };

    const handleShippingStatusChange = (value: string) => {
        setShippingStatus(value);
        onFilterChange({ search, status, shippingStatus: value });
    };

    const handleClear = () => {
        setSearch('');
        setStatus('all');
        setShippingStatus('all');
        onFilterChange({ search: '', status: 'all', shippingStatus: 'all' });
    };

    const hasActiveFilters = search || status !== 'all' || shippingStatus !== 'all';

    return (
        <div className="flex flex-col md:flex-row gap-4 mb-6">
            {/* Search */}
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Search by order ID, customer name, or email..."
                    value={search}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10"
                />
            </div>

            {/* Status Filter */}
            <select
                value={status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="px-3 py-2 border rounded-md bg-background"
            >
                {ORDER_STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>
                        {s.label}
                    </option>
                ))}
            </select>

            {/* Shipping Status Filter */}
            <select
                value={shippingStatus}
                onChange={(e) => handleShippingStatusChange(e.target.value)}
                className="px-3 py-2 border rounded-md bg-background"
            >
                {SHIPPING_STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>
                        {s.label}
                    </option>
                ))}
            </select>

            {/* Clear Filters */}
            {hasActiveFilters && (
                <Button
                    variant="outline"
                    size="icon"
                    onClick={handleClear}
                    title="Clear filters"
                >
                    <X className="h-4 w-4" />
                </Button>
            )}
        </div>
    );
}
