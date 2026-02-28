"use client";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useAuthStore } from "@/store/dashboardHandler";
import { toast } from "react-hot-toast";
import { Toaster } from "react-hot-toast";
import useOnboardedStore from "@/store/onboarded";
import {useChannelsStore} from "@/store/channels";

const Onboarding = () => {
  const { data: session, status, update: updateSession } = useSession();
  const { updateDashboard, updateUser, updatedUser } = useAuthStore();
  const router = useRouter();
  
  // Step state for multi-step form
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;
  const [checkingOnboarded, setCheckingOnboarded] = useState(true);
  const { updateOnboarded, isOnboarded, findDepartment, department } = useOnboardedStore();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    trigger,
    getValues
  } = useForm({
    defaultValues: {
      name:  '',
      email: updatedUser?.email || session?.user?.email || '',
      username: '',
      bio: updatedUser?.bio || session?.user?.bio || ''
    }
  });
  const {createChannel} = useChannelsStore()
  // Random username generator
  const generateRandomUsername = () => {
    const adjectives = [
      'Swift', 'Silent', 'Cosmic', 'Mystic', 'Urban', 'Digital', 'Neon', 'Shadow',
      'Cyber', 'Quantum', 'Arctic', 'Solar', 'Lunar', 'Electric', 'Phantom', 'Crimson',
      'Azure', 'Golden', 'Silver', 'Velvet', 'Thunder', 'Storm', 'Frost', 'Blaze'
    ];
    const nouns = [
      'Wolf', 'Phoenix', 'Dragon', 'Tiger', 'Eagle', 'Falcon', 'Panther', 'Viper',
      'Warrior', 'Ninja', 'Sage', 'Knight', 'Hunter', 'Raider', 'Ranger', 'Voyager',
      'Nomad', 'Rebel', 'Maverick', 'Legend', 'Hero', 'Champion', 'Master', 'Ace'
    ];
    
    const randomAdj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];
    const randomNum = Math.floor(Math.random() * 999);
    
    const username = `${randomAdj}${randomNoun}${randomNum}`;
    setValue('username', username);
    checkUsernameAvailability(username);
  };

  // Fetch user data on component mount
  useEffect(() => {
    if (session?.user?.email) {
      updateUser(session.user.email);
      findDepartment(session.user.email);
    }
  }, [session?.user?.email, updateUser]);

  // Update form when user data changes
  useEffect(() => {
    if (updatedUser) {
      reset({
        name: updatedUser.name,
        email: updatedUser.email,
        username: updatedUser.username,
        bio: updatedUser.bio
      });
    }
  }, [updatedUser, reset]);

  const [preview, setPreview] = useState(null);
  const [imgError, setImgError] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);
  const [bannerImgError, setBannerImgError] = useState(null);
  const [isPending, setIsPending] = useState(false);
  
  // Username availability check
  const [usernameStatus, setUsernameStatus] = useState(null); // null | 'checking' | 'available' | 'taken'
  const usernameCheckTimer = useRef(null);

  const checkUsernameAvailability = useCallback((username) => {
    // Clear any pending timer
    if (usernameCheckTimer.current) clearTimeout(usernameCheckTimer.current);

    // Reset if too short
    if (!username || username.trim().length < 3) {
      setUsernameStatus(null);
      return;
    }

    setUsernameStatus('checking');

    // Debounce: wait 500ms after the user stops typing
    usernameCheckTimer.current = setTimeout(async () => {
      try {
        const email = session?.user?.email || '';
        const res = await fetch(`/api/check-username?username=${encodeURIComponent(username.trim())}&email=${encodeURIComponent(email)}`);
        const data = await res.json();
        setUsernameStatus(data.available ? 'available' : 'taken');
      } catch {
        setUsernameStatus(null);
      }
    }, 500);
  }, [session?.user?.email]);

  // Step navigation functions
  const nextStep = async () => {
    // Validate current step before moving forward
    let fieldsToValidate = [];
    
    if (currentStep === 1) {
      fieldsToValidate = ['username'];
      
      // Block if username is taken or still checking
      if (usernameStatus === 'taken') {
        toast.error("That username is already taken. Please choose another.");
        return;
      }
      if (usernameStatus === 'checking') {
        toast.error("Still checking username availability, please wait...");
        return;
      }
    } else if (currentStep === 2) {
      // Images are optional, just check for errors
      if (imgError || bannerImgError) {
        toast.error("Please fix image errors before continuing");
        return;
      }
    }
    
    if (fieldsToValidate.length > 0) {
      const isValid = await trigger(fieldsToValidate);
      if (!isValid) return;
    }
    
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };
 

  // Redirect if not logged in
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // Check if user is already onboarded — redirect to home if so
  useEffect(() => {
    const checkOnboardingStatus = async () => {
      if (!session?.user?.email) return;
      try {
        const alreadyOnboarded = await isOnboarded(session.user.email);
        if (alreadyOnboarded) {
          router.push("/");
          return;
        }
      } catch (err) {
        console.error("Error checking onboarding status:", err);
      } finally {
        setCheckingOnboarded(false);
      }
    };
    if (status === "authenticated") {
      checkOnboardingStatus();
    }
  }, [session?.user?.email, status, isOnboarded, router]);
  // Revoke previous preview URL on change/unmount
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
      if (bannerPreview) URL.revokeObjectURL(bannerPreview);
    };
  }, [preview,bannerPreview]);
  const onSubmit = async (data) => {
    if (imgError || bannerImgError) return; // guard when image invalid
    setIsPending(true);
    
    console.log("Form data being submitted:", data); // Debug log
    
    try {
      // Update the dashboard — use username as the name
      await updateDashboard({
        name: data.username,
        email: data.email,
        username: data.username,
        profileImage: data.profileImage,
        bannerImage: data.bannerImage,
        bio: data.bio
      });

      // Mark user as onboarded
      await updateOnboarded(data.email || session?.user?.email);

      // Update the Stream Chat user so it uses the onboarding username
      await fetch('/api/chat/update-user', { method: 'POST' });

      // Create/join department channel with user as member
      const currentUserId = session?.user?.id || session?.user?._id;
      
      // Re-fetch department in case it wasn't loaded yet
      let dept = department;
      if (!dept) {
        dept = await findDepartment(data.email || session?.user?.email);
      }

      if (dept && currentUserId) {
        console.log("Creating/joining department channel:", dept);
        await createChannel({
          channelType: "messaging",
          channelId: dept,
          channelName: dept,
          members: [currentUserId],
          channelData: { description: `Department channel for ${dept}` }
        });
      } else {
        console.warn("Skipping channel creation — department:", dept, "userId:", currentUserId);
      }
      
      // Fetch updated user data
      await updateUser(data.email);

      // Refresh the NextAuth session so it picks up the new username from DB
      await updateSession();

      // Small delay to let SessionProvider propagate the refreshed session
      await new Promise((r) => setTimeout(r, 500));
      
      toast.success("Profile updated successfully");
      
      // Redirect to home page after onboarding
      router.push("/chat");
    } catch (err) {
      console.error("Profile update error:", err); // Debug log
      toast.error(err?.message || "Profile update failed");
    } finally {
      setIsPending(false);
    }
  };

const handleProfileImageChange = (e) => {
  const file = e.target.files?.[0];
  setImgError(null);
  if (!file) {
    if (preview) { URL.revokeObjectURL(preview); setPreview(null); }
    return;
  }

  // Size check (max 2MB)
  const maxSizeMB = 2;
  if (file.size > maxSizeMB * 1024 * 1024) {
    setImgError(`File too large! Max ${maxSizeMB}MB allowed.`);
    if (preview) { URL.revokeObjectURL(preview); setPreview(null); }
    return;
  }

  // Validate dimensions & ratio
  const objectUrl = URL.createObjectURL(file);
  const img = new Image();
  img.src = objectUrl;

  img.onload = () => {
    const { width, height } = img;
    const ratio = width / height;

    if (Math.abs(ratio - 1) > 0.01) {
      setImgError("Image must be square (1:1 ratio).");
      URL.revokeObjectURL(objectUrl);
      if (preview) { URL.revokeObjectURL(preview); setPreview(null); }
      return;
    }

    if (width < 100 || height < 100) {
      setImgError("Image must be at least 100x100px.");
      URL.revokeObjectURL(objectUrl);
      if (preview) { URL.revokeObjectURL(preview); setPreview(null); }
      return;
    }

    // Passed
    if (preview) URL.revokeObjectURL(preview);
    setPreview(objectUrl);
  };

  img.onerror = () => {
    setImgError("Invalid image file.");
    URL.revokeObjectURL(objectUrl);
    if (preview) { URL.revokeObjectURL(preview); setPreview(null); }
  };
}

const handleBannerImageChange = (e) => {
  const file = e.target.files?.[0];
  setBannerImgError(null);
  if (!file) {
    if (bannerPreview) { URL.revokeObjectURL(bannerPreview); setBannerPreview(null); }
    return;
  }

  // Size check (max 2MB)
  const maxSizeMB = 5;
  if (file.size > maxSizeMB * 1024 * 1024) {
    setBannerImgError(`File too large! Max ${maxSizeMB}MB allowed.`);
    if (bannerPreview) { URL.revokeObjectURL(bannerPreview); setBannerPreview(null); }
    return;
  }

  // Validate dimensions & ratio
  const objectUrl = URL.createObjectURL(file);
  const img = new Image();
  img.src = objectUrl;

  img.onload = () => {
    const { width, height } = img;
    const ratio = width / height;

    if (Math.abs(ratio - 4) > 0.01) {
      setBannerImgError("Image must be 4:1 ratio (e.g. 1200x300).");
      URL.revokeObjectURL(objectUrl);
    
      if (bannerPreview) {
        URL.revokeObjectURL(bannerPreview);
        setBannerPreview(null);
      }
      return;
    }
    // Enforce minimum dimensions
    const minW = 400, minH = 100;
    if (width < minW || height < minH) {
      setBannerImgError(`Image must be at least ${minW}x${minH}px.`);
      URL.revokeObjectURL(objectUrl);
      if (bannerPreview) {
        URL.revokeObjectURL(bannerPreview);
        setBannerPreview(null);
      }
      return;
    }
    


    // Passed
    if (bannerPreview) URL.revokeObjectURL(bannerPreview);
    setBannerPreview(objectUrl);
  };

  img.onerror = () => {
    setBannerImgError("Invalid image file.");
    URL.revokeObjectURL(objectUrl);
    if (bannerPreview) { URL.revokeObjectURL(bannerPreview); setBannerPreview(null); }
  };
}

  // Show loading while checking onboarding status or session
  if (status === "loading" || checkingOnboarded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground text-sm">Checking your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl space-y-8">
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    step === currentStep
                      ? 'bg-primary text-primary-foreground'
                      : step < currentStep
                      ? 'bg-primary/80 text-primary-foreground'
                      : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  {step < currentStep ? '✓' : step}
                </div>
                {step < totalSteps && (
                  <div
                    className={`w-12 h-1 mx-1 rounded ${
                      step < currentStep ? 'bg-primary' : 'bg-secondary'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Welcome & Username */}
          {currentStep === 1 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Header */}
              <div className="text-center space-y-2">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                  Welcome to INCOGGO 👋
                </h1>
                <p className="text-muted-foreground text-sm md:text-base">
                  Let&apos;s start by choosing your unique username. Make sure you keep it anonymous and avoid using personally identifiable information.
                </p>
              </div>

              {/* Form Card */}
              <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                <div className="p-6 md:p-8 space-y-6">
                  {/* Username Field */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium leading-none" htmlFor="username">
                        Username
                      </label>
                      <button
                        type="button"
                        onClick={generateRandomUsername}
                        className="text-xs px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors font-medium"
                      >
                        🎲 Generate Random
                      </button>
                    </div>
                    <input
                      id="username"
                      type="text"
                      placeholder="Choose a unique username"
                      className={`flex h-12 w-full rounded-md border px-4 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-background ${
                        usernameStatus === 'taken' ? 'border-destructive' : usernameStatus === 'available' ? 'border-green-500' : 'border-input'
                      }`}
                      {...register("username", {
                        required: { value: true, message: "Username is required" },
                        maxLength: { value: 100, message: "Username must be at most 100 characters long" },
                        minLength: { value: 3, message: "Username must be at least 3 characters long" },
                        onChange: (e) => checkUsernameAvailability(e.target.value),
                      })}
                    />
                    {/* Username availability indicator */}
                    {usernameStatus === 'checking' && (
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <span className="inline-block w-3 h-3 border-2 border-muted-foreground border-t-transparent rounded-full animate-spin" />
                        Checking availability...
                      </p>
                    )}
                    {usernameStatus === 'available' && (
                      <p className="text-sm text-green-500 font-medium">✓ Username is available</p>
                    )}
                    {usernameStatus === 'taken' && (
                      <p className="text-sm text-destructive font-medium">✗ Username is already taken</p>
                    )}
                    {errors.username?.message && (
                      <p className="text-sm font-medium text-destructive">{errors.username.message}</p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      This will be your unique identifier on INCOGGO
                    </p>
                  </div>

                  {/* Next Button */}
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={nextStep}
                      className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Profile & Banner Images */}
          {currentStep === 2 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Header */}
              <div className="text-center space-y-2">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                  Add Your Photos 📸
                </h1>
                <p className="text-muted-foreground text-sm md:text-base">
                  Upload a profile picture and banner to personalize your profile
                </p>
              </div>

              {/* Form Card */}
              <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                <div className="p-6 md:p-8 space-y-6">
                  {/* Profile Image Field */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none" htmlFor="profileImage">
                      Profile Image <span className="text-muted-foreground">(optional)</span>
                    </label>
                    <input
                      id="profileImage"
                      type="file"
                      accept="image/*"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:mr-4 file:px-4 file:py-1.5 file:rounded-md file:border-0 file:bg-primary file:text-primary-foreground file:text-sm file:font-medium file:hover:bg-primary/90"
                      {...register("profileImage", { onChange: handleProfileImageChange })}
                    />
                    <p className="text-xs text-muted-foreground">Square image (1:1), max 2MB</p>
                    {imgError && (
                      <p className="text-sm font-medium text-destructive">{imgError}</p>
                    )}
                    {preview && (
                      <div className="mt-3 flex justify-center">
                        <img src={preview} alt="Profile preview" className="h-32 w-32 rounded-full object-cover border-2 border-border shadow-lg" />
                      </div>
                    )}
                  </div>

                  {/* Banner Image Field */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none" htmlFor="bannerImage">
                      Banner Image <span className="text-muted-foreground">(optional)</span>
                    </label>
                    <input
                      id="bannerImage"
                      type="file"
                      accept="image/*"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:mr-4 file:px-4 file:py-1.5 file:rounded-md file:border-0 file:bg-primary file:text-primary-foreground file:text-sm file:font-medium file:hover:bg-primary/90"
                      {...register("bannerImage", { onChange: handleBannerImageChange })}
                    />
                    <p className="text-xs text-muted-foreground">4:1 ratio (e.g., 1200x300), max 5MB</p>
                    {bannerImgError && (
                      <p className="text-sm font-medium text-destructive">{bannerImgError}</p>
                    )}
                    {bannerPreview && (
                      <div className="mt-3">
                        <img src={bannerPreview} alt="Banner preview" className="h-32 w-full object-cover rounded-md border-2 border-border shadow-lg" />
                      </div>
                    )}
                  </div>

                  {/* Navigation Buttons */}
                  <div className="pt-4 flex gap-3">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/80 transition-all"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!!imgError || !!bannerImgError}
                      className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Bio & Complete */}
          {currentStep === 3 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Header */}
              <div className="text-center space-y-2">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                  Tell Us About You ✨
                </h1>
                <p className="text-muted-foreground text-sm md:text-base">
                  Write a short bio to let others know who you are
                </p>
              </div>

              {/* Form Card */}
              <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                <div className="p-6 md:p-8 space-y-6">
                  <p className="text-sm font-medium">Batch:</p>
                  <p className="text-sm text-muted-foreground">{department || 'Not set'}</p>
                </div>
                <form className="p-6 md:p-8 space-y-6" onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
                  {/* Bio Field */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none" htmlFor="bio">
                      Bio
                    </label>
                    <textarea
                      id="bio"
                      rows={6}
                      placeholder="Tell us about yourself, your interests, what you're passionate about..."
                      className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      {...register("bio", {
                        required: { value: true, message: "Bio is required" },
                        maxLength: { value: 1000, message: "Bio must be at most 1000 characters long" },
                        minLength: { value: 10, message: "Bio must be at least 10 characters long" },
                      })}
                    />
                    {errors.bio?.message && (
                      <p className="text-sm font-medium text-destructive">{errors.bio.message}</p>
                    )}
                    <p className="text-xs text-muted-foreground">10-1000 characters</p>
                  </div>

                  {/* Summary */}
                  <div className="rounded-md bg-secondary/50 p-4 space-y-2">
                    <h3 className="font-medium text-sm">Profile Summary</h3>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p><span className="font-medium text-foreground">Username:</span> {getValues('username') || 'Not set'}</p>
                      <p><span className="font-medium text-foreground">Profile Image:</span> {preview ? '✓ Uploaded' : 'Not uploaded'}</p>
                      <p><span className="font-medium text-foreground">Banner:</span> {bannerPreview ? '✓ Uploaded' : 'Not uploaded'}</p>
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="pt-4 flex gap-3">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/80 transition-all"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      disabled={isPending}
                      className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      {isPending ? "Setting up..." : "Complete Setup 🚀"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>
        <Toaster />
      </div>
    </>
  );
};

export default Onboarding;
