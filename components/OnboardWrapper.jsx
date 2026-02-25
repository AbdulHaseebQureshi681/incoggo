"use client"
import React, { useEffect, useState } from 'react'
import { useSession } from "next-auth/react"
import { useRouter, usePathname } from 'next/navigation'
import useOnboardedStore from '@/store/onboarded'

const OnboardWrapper = ({ children }) => {
    const { data: session, status } = useSession()
    const router = useRouter()
    const pathname = usePathname()
    const { isOnboarded } = useOnboardedStore()
    const [checking, setChecking] = useState(true)

    // Pages that should skip the onboarding check
    const skipPages = ['/onboarding', '/login', '/api']

    useEffect(() => {
        // Don't check on excluded pages
        if (skipPages.some(p => pathname.startsWith(p))) {
            setChecking(false)
            return
        }

        // Wait for auth to resolve
        if (status === 'loading') return

        // Not logged in — nothing to check
        if (status !== 'authenticated' || !session?.user?.email) {
            setChecking(false)
            return
        }

        // Check onboarding status
        isOnboarded(session.user.email).then(onboarded => {
            if (!onboarded) {
                router.push('/onboarding')
            } else {
                setChecking(false)
            }
        }).catch(() => {
            setChecking(false)
        })
    }, [session?.user?.email, status, pathname])

    // Show nothing while we're checking (prevents flash of content before redirect)
    if (checking && !skipPages.some(p => pathname.startsWith(p))) {
        return null
    }

    return <>{children}</>
}

export default OnboardWrapper
