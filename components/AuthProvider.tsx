'use client';

import { ReactNode } from 'react';

// Temporarily disabled NextAuth to fix errors
// Will re-enable after proper configuration
export default function AuthProvider({ children }: { children: ReactNode }) {
    return <>{children}</>;
}
