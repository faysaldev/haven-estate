"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setUser } from "@/src/redux/features/auth/authSlice";
import {
  useGetProfilesQuery,
  useUpdateProfileMutation,
} from "@/src/redux/features/Buyer/buyers";
import { toast } from "sonner";
import {
  Settings,
  User,
  Mail,
  Phone,
  Bell,
  Save,
  ArrowLeft,
  Loader2,
  Shield,
  CheckCircle,
} from "lucide-react";

interface UserSettings {
  name: string;
  email: string;
  phone: string;
  notifications: boolean;
}

const GeneralSettingsPage = () => {
  const dispatch = useDispatch();
  const { data: profileData, isLoading } = useGetProfilesQuery({});
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
  const router = useRouter();
  const [draft, setFormData] = useState<UserSettings | null>(null);
  const formData = draft ?? {
    name: profileData?.name ?? "",
    email: profileData?.email ?? "",
    phone: profileData?.phoneNumber ?? "",
    notifications: profileData?.notifications ?? true,
  };

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [verificationCode, setVerificationCode] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    if (name === "email") setVerificationCode(null);
    setSaved(false);

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (formData.name.trim().length < 3 || formData.name.trim().length > 120) {
      newErrors.name = "Use 3 to 120 characters for your name";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (formData.phone.trim().length < 10 || formData.phone.trim().length > 32) {
      newErrors.phone = "Use 10 to 32 characters for your phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      try {
        const result = await updateProfile({
          ...(verificationCode ? { code: verificationCode } : {}),
          name: formData.name,
          email: formData.email,
          phoneNumber: formData.phone,
          notifications: formData.notifications,
        }).unwrap();

        if (result.data.verificationRequired) {
          setVerificationCode("");
          toast.info("Enter the code we sent to your new email to save changes.");
          return;
        }
        setVerificationCode(null);
        dispatch(setUser(result.data));
        toast.success("Settings updated successfully!");
        setSaved(true);
      } catch (error) {
        console.error("Failed to update profile:", error);
        toast.error("Failed to update settings. Please try again.");
      }
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#235C47] to-[#1a4a38] rounded-2xl p-8 text-white">
          <div className="relative z-10 flex items-center gap-4">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
              <Settings className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">Account Settings</h1>
              <p className="text-white/70 mt-1">Manage your account preferences</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#235C47]/10 p-8">
          <div className="flex flex-col items-center justify-center py-8">
            <Loader2 className="w-10 h-10 text-[#235C47] animate-spin mb-4" />
            <p className="text-[#235C47]/70">Loading profile data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#235C47] to-[#1a4a38] rounded-2xl p-8 text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />

        <div className="relative z-10 flex items-center gap-4">
          <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
            <Settings className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-sans font-bold">Account Settings</h1>
            <p className="text-white/70 mt-1">Manage your account preferences</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-[#235C47]/10 overflow-hidden">
            {/* Form Header */}
            <div className="p-6 border-b border-[#235C47]/10 bg-[#F9F7F6]">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#235C47]/10 rounded-xl">
                  <User className="w-5 h-5 text-[#235C47]" />
                </div>
                <div>
                  <h2 className="text-xl font-sans font-bold text-[#235C47]">Profile Information</h2>
                  <p className="text-sm text-[#235C47]/60">Update your personal details</p>
                </div>
              </div>
            </div>

            {/* Form Content */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-semibold text-[#235C47]">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#235C47]/50">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#235C47]/20 ${
                      errors.name
                        ? "border-red-400 focus:border-red-500"
                        : "border-[#235C47]/20 focus:border-[#235C47]"
                    }`}
                    placeholder="Enter your full name"
                  />
                </div>
                {errors.name && (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <span className="w-1 h-1 bg-red-500 rounded-full" />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-[#235C47]">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#235C47]/50">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled
                    className="w-full pl-12 pr-4 py-3 border-2 border-[#235C47]/10 rounded-xl bg-[#F9F7F6] text-[#235C47]/60 cursor-not-allowed"
                    placeholder="Enter your email address"
                  />
                </div>
                <p className="text-xs text-[#235C47]/50">Email cannot be changed</p>
              </div>

              {/* Phone Field */}
              <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm font-semibold text-[#235C47]">
                  Phone Number
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#235C47]/50">
                    <Phone className="w-5 h-5" />
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#235C47]/20 ${
                      errors.phone
                        ? "border-red-400 focus:border-red-500"
                        : "border-[#235C47]/20 focus:border-[#235C47]"
                    }`}
                    placeholder="Enter your phone number"
                  />
                </div>
                {errors.phone && (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <span className="w-1 h-1 bg-red-500 rounded-full" />
                    {errors.phone}
                  </p>
                )}
              </div>

              {verificationCode !== null && (
                <label className="block text-[#235C47]">
                  Code sent to {formData.email} (valid for 5 minutes)
                  <input required autoFocus autoComplete="one-time-code" inputMode="numeric"
                    maxLength={6} pattern="[0-9]{6}" value={verificationCode}
                    onChange={e => setVerificationCode(e.target.value)}
                    className="mt-2 block w-full rounded-xl border p-3" />
                  <button type="button" className="mt-2 underline" onClick={() => setVerificationCode(null)}>
                    Clear code and save again to request a new one
                  </button>
                </label>
              )}
              {/* Notifications Toggle */}
              <div className="p-4 bg-[#F9F7F6] rounded-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#235C47]/10 rounded-lg">
                      <Bell className="w-5 h-5 text-[#235C47]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#235C47]">Email Notifications</h3>
                      <p className="text-sm text-[#235C47]/60">
                        Receive updates about your activities
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="notifications"
                      aria-label="Email Notifications"
                      checked={formData.notifications}
                      onChange={handleInputChange}
                      className="sr-only peer"
                    />
                    <div className="w-12 h-6 bg-[#235C47]/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#235C47]"></div>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => router.push("/buyer")}
                  className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-[#235C47]/20 text-[#235C47] rounded-xl font-semibold hover:bg-[#235C47]/5 transition-all duration-300"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back to Dashboard
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    saved
                      ? "bg-green-500 text-white"
                      : "bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white hover:shadow-lg hover:shadow-[#235C47]/30"
                  } disabled:opacity-50`}
                >
                  {isUpdating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Saving...
                    </>
                  ) : saved ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Saved
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Account Status Card */}
          <div className="bg-white rounded-2xl border border-[#235C47]/10 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-100 rounded-xl">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-semibold text-[#235C47]">Account Status</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-[#F9F7F6] rounded-xl">
                <span className="text-sm text-[#235C47]/70">Email Verified</span>
                <span className="flex items-center gap-1 text-sm font-medium text-green-600">
                  <CheckCircle className="w-4 h-4" />
                  Yes
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#F9F7F6] rounded-xl">
                <span className="text-sm text-[#235C47]/70">Account Type</span>
                <span className="text-sm font-medium text-[#235C47]">Buyer</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#F9F7F6] rounded-xl">
                <span className="text-sm text-[#235C47]/70">Member Since</span>
                <span className="text-sm font-medium text-[#235C47]">
                  {new Date().toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Help Card */}
          <div className="bg-gradient-to-br from-[#235C47] to-[#1a4a38] rounded-2xl p-6 text-white">
            <h3 className="font-semibold mb-2">Need Help?</h3>
            <p className="text-white/70 text-sm mb-4">
              Contact our support team if you have any questions about your account.
            </p>
            <button
              onClick={() => router.push("/contact")}
              className="w-full py-2.5 bg-white/10 hover:bg-white/20 rounded-xl font-medium transition-colors"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneralSettingsPage;
