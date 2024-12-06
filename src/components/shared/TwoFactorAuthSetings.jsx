import { twoFaSettings } from '@/actions/login';
import { Switch } from '@/ui/buttons/SwitchToggle';
import { getCookieInClient } from '@/utils/functions/getCookieInClient';
import React, { useState } from 'react'
import { toast } from 'react-toastify';

export default function TwoFactorAuthSettings() {
    const isAuthenticated = JSON.parse(getCookieInClient("user") || null);
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(isAuthenticated?.two_fa_enabled);
    const [isLoading, setIsLoading] = useState(false);

    const handleToggle2FA = async () => {
        setTwoFactorEnabled((prev) => !prev);
        setIsLoading(true)

        try {
            const response = await twoFaSettings(twoFactorEnabled)
            if (response.errors) {
                setTwoFactorEnabled((prev) => !prev);
                toast.error(response.errors[0].message)
                return;
            }
            toast.success(response.message)

        } catch (err) {
            setTwoFactorEnabled((prev) => !prev);
            toast.error(err.message)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="container py-10 px-4">
            <div className="bg-white rounded-lg w-full max-w-2xl">
                <div className="px-6">
                    <div className="flex items-start justify-start gap-5 flex-col py-2">
                        <div className="space-y-0.5">
                            <h3 className="text-base font-medium text-gray-900">{`${twoFactorEnabled ? "Disable" : "Enable"} Two-Factor Authentication`}</h3>
                            <p className="text-sm text-gray-500">
                                {twoFactorEnabled
                                    ? "2FA is currently enabled for your account."
                                    : "Protect your account with 2FA."}
                            </p>

                        </div>
                        <Switch
                            checked={twoFactorEnabled}
                            onClick={handleToggle2FA}
                            aria-label="Toggle two-factor authentication"
                            isLoading={isLoading}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

