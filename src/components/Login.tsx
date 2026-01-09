import { useState } from 'react';
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../lib/firebase";
import { Scale } from "lucide-react";

export function Login() {
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async () => {
        setError(null);
        try {
            await signInWithPopup(auth, googleProvider);
        } catch (error: any) {
            console.error("Login failed:", error);
            if (error.code === 'auth/configuration-not-found') {
                setError("Google Sign-In is disabled. Please enable it in Firebase Console > Authentication > Sign-in method.");
            } else if (error.code === 'auth/popup-closed-by-user') {
                setError("Sign-in cancelled.");
            } else {
                setError(error.message || "Login failed.");
            }
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-100 p-4">
            <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
                <div className="flex justify-center mb-6">
                    <div className="bg-indigo-600 p-3 rounded-lg">
                        <Scale className="w-8 h-8 text-white" />
                    </div>
                </div>

                {error && (
                    <div className="mb-6 p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-200 text-left">
                        <strong>Login Error:</strong> {error}
                    </div>
                )}

                <h1 className="text-2xl font-bold text-gray-900 mb-2">Saksham</h1>
                <p className="text-gray-600 mb-8">Judicial Transcription Assistant</p>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-left text-amber-800">
                    <p className="font-semibold mb-1">Restricted Access</p>
                    <p>This system is for authorized judicial use only. Please sign in to verify your identity.</p>
                </div>

                <button
                    onClick={handleLogin}
                    className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
                >
                    <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
                    Sign in with Google
                </button>
            </div>

            <p className="mt-8 text-center text-xs text-gray-400">
                &copy; 2026 Saksham Legal Tech. All rights reserved.
            </p>
        </div>
    );
}
