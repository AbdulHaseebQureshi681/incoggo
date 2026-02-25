"use client"
import { useEffect, useState } from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import { useRouter, useSearchParams } from 'next/navigation'
import LoadingSpinner from '@/components/LoadingSpinner'
import useOnboardedStore from "@/store/onboarded";
import { MessageSquare, Shield, Users, Sparkles } from 'lucide-react'

const Login = () => {
    const { data: session, status } = useSession()
    const { onboarded } = useOnboardedStore()
    const router = useRouter()
    const searchParams = useSearchParams()
    const [error, setError] = useState(null)
    const [isSigningIn, setIsSigningIn] = useState(false)
    
    useEffect(() => {
        const errorParam = searchParams.get('error')
        if (errorParam) {
            setError(errorParam)
        }
    }, [searchParams])
    
    useEffect(() => {
        if(session){
            if(!onboarded){
                router.push("/onboarding")
            }
            else{
                router.push("/")
            }
        }
    }, [session, router])

    if (status === "loading") {
        return <LoadingSpinner text="Checking session..." />;
    }

    const handleSignIn = () => {
        setIsSigningIn(true)
        signIn('google')
    }
    
    return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
        {/* Subtle background gradient orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        
        <div className="w-full max-w-md space-y-8 relative z-10">
            
            {/* Logo & Branding */}
            <div className="text-center space-y-3">
                <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <MessageSquare className="w-8 h-8 text-primary" />
                    </div>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                    Welcome to INCOGGO
                </h1>
                <p className="text-muted-foreground text-sm md:text-base max-w-sm mx-auto">
                    Air University&apos;s exclusive anonymous platform. Sign in with your student email to get started.
                </p>
            </div>

            {/* Main Card */}
            <div className="rounded-xl border border-border bg-card shadow-lg">
                <div className="p-6 md:p-8 space-y-6">
                    
                    {/* Error Message */}
                    {error && (
                        <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                            <p className="text-destructive text-sm text-center">
                                {error === 'OAuthSignin' && 'Error connecting to Google. Please check your internet connection and try again.'}
                                {error === 'OAuthCallback' && 'Error during Google authentication. Please try again.'}
                                {error === 'OAuthCreateAccount' && 'Could not create account. Please try again.'}
                                {error === 'Configuration' && 'Server configuration error. Please contact support.'}
                                {!['OAuthSignin', 'OAuthCallback', 'OAuthCreateAccount', 'Configuration'].includes(error) && 'An error occurred. Please try again.'}
                            </p>
                        </div>
                    )}

                    {/* Sign In Button */}
                    <button
                        onClick={handleSignIn}
                        disabled={isSigningIn}
                        className="w-full flex items-center justify-center gap-3 px-6 py-3.5 rounded-lg border border-border bg-background hover:bg-accent transition-all duration-200 text-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                        {isSigningIn ? (
                            <>
                                <div className="w-5 h-5 border-2 border-muted-foreground border-t-transparent rounded-full animate-spin" />
                                <span>Connecting...</span>
                            </>
                        ) : (
                            <>
                                <svg className="h-5 w-5 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="-0.5 0 48 48">
                                    <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                                        <g transform="translate(-401.000000, -860.000000)">
                                            <g transform="translate(401.000000, 860.000000)">
                                                <path d="M9.82727273,24 C9.82727273,22.4757333 10.0804318,21.0144 10.5322727,19.6437333 L2.62345455,13.6042667 C1.08206818,16.7338667 0.213636364,20.2602667 0.213636364,24 C0.213636364,27.7365333 1.081,31.2608 2.62025,34.3882667 L10.5247955,28.3370667 C10.0772273,26.9728 9.82727273,25.5168 9.82727273,24" fill="#FBBC05" />
                                                <path d="M23.7136364,10.1333333 C27.025,10.1333333 30.0159091,11.3066667 32.3659091,13.2266667 L39.2022727,6.4 C35.0363636,2.77333333 29.6954545,0.533333333 23.7136364,0.533333333 C14.4268636,0.533333333 6.44540909,5.84426667 2.62345455,13.6042667 L10.5322727,19.6437333 C12.3545909,14.112 17.5491591,10.1333333 23.7136364,10.1333333" fill="#EB4335" />
                                                <path d="M23.7136364,37.8666667 C17.5491591,37.8666667 12.3545909,33.888 10.5322727,28.3562667 L2.62345455,34.3946667 C6.44540909,42.1557333 14.4268636,47.4666667 23.7136364,47.4666667 C29.4455,47.4666667 34.9177955,45.4314667 39.0249545,41.6181333 L31.5177727,35.8144 C29.3995682,37.1488 26.7323182,37.8666667 23.7136364,37.8666667" fill="#34A853" />
                                                <path d="M46.1454545,24 C46.1454545,22.6133333 45.9318182,21.12 45.6113636,19.7333333 L23.7136364,19.7333333 L23.7136364,28.8 L36.3181818,28.8 C35.6879545,31.8912 33.9724545,34.2677333 31.5177727,35.8144 L39.0249545,41.6181333 C43.3393409,37.6138667 46.1454545,31.6490667 46.1454545,24" fill="#4285F4" />
                                            </g>
                                        </g>
                                    </g>
                                </svg>
                                <span>Continue with Google</span>
                            </>
                        )}
                    </button>

                    {/* Divider */}
                    <div className="flex items-center gap-3">
                        <div className="h-px flex-1 bg-border" />
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">campus only</span>
                        <div className="h-px flex-1 bg-border" />
                    </div>

                    {/* Info Text */}
                    <p className="text-center text-xs text-muted-foreground">
                        Only <span className="font-semibold text-foreground">@students.au.edu.pk</span> emails are accepted
                    </p>
                </div>
            </div>

            {/* Feature Pills */}
            <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col items-center gap-2 p-3 rounded-lg bg-card/50 border border-border/50">
                    <Shield className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground text-center">Anonymous</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 rounded-lg bg-card/50 border border-border/50">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground text-center">Campus Only</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 rounded-lg bg-card/50 border border-border/50">
                    <Sparkles className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground text-center">Free Forever</span>
                </div>
            </div>

            {/* Footer note */}
            <p className="text-center text-xs text-muted-foreground/60">
                By signing in, you agree to keep it respectful ✌️
            </p>
        </div>
    </div>
    )
}

export default Login