"use client";
import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useAuthStore } from "@/store/dashboardHandler";
import { toast } from "react-hot-toast";
import { Toaster } from "react-hot-toast";
const Dashboard = () => {
  const { data: session } = useSession();
  const { updateDashboard, updateUser, updatedUser } = useAuthStore();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm({
    defaultValues: {
      name: updatedUser?.name || session?.user?.name || '',
      email: updatedUser?.email || session?.user?.email || '',
      username: updatedUser?.username || session?.user?.username || '',
      bio: updatedUser?.bio || session?.user?.bio || ''
    }
  });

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
  };

  // Fetch user data on component mount
  useEffect(() => {
    if (session?.user?.email) {
      updateUser(session.user.email);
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
  const [isPending,setIsPending] = useState(false);
 

useEffect(() => {
    if (!session) {
      router.push("/login");
    }
  }, [session, router]);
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
      // Update the dashboard first
      await updateDashboard({
        name: data.name,
        email: data.email,
        username: data.username,
        profileImage: data.profileImage,
        bannerImage: data.bannerImage,
        bio: data.bio
      });
      
      // Fetch updated user data
      await updateUser(data.email);
      
      toast.success("Profile updated successfully");
      
      // Refresh the page to update the session
      router.refresh();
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

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Complete Your Profile
          </h1>
          <p className="text-muted-foreground text-sm md:text-base">
            Set up your profile to get started on INCOGGO
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
          <form className="p-6 md:p-8 space-y-6" onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
          {/* Name Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              {...register("name", {
                required: { value: true, message: "Name is required" },
                maxLength: {
                  value: 100,
                  message: "Name must be at most 100 characters long",
                },
              })}
            />
            {errors.name?.message && (
              <p className="text-sm font-medium text-destructive">{errors.name.message}</p>
            )}
          </div>

        

          {/* Username Field */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="username">
                Username
              </label>
              <button
                type="button"
                onClick={generateRandomUsername}
                className="text-xs px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors font-medium"
              >
                Generate Random
              </button>
            </div>
            <input
              id="username"
              type="text"
              placeholder="Choose a unique username"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              {...register("username", {
                required: { value: true, message: "Username is required" },
                maxLength: {
                  value: 100,
                  message: "Username must be at most 100 characters long",
                },
                minLength: {
                  value: 3,
                  message: "Username must be at least 3 characters long",
                },
              })}
            />
            {errors.username?.message && (
              <p className="text-sm font-medium text-destructive">{errors.username.message}</p>
            )}
          </div>

          {/* Profile Image Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="profileImage">
              Profile Image
            </label>
            <input
              id="profileImage"
              type="file"
              accept="image/*"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 file:mr-4 file:px-4 file:py-1.5 file:rounded-md file:border-0 file:bg-primary file:text-primary-foreground file:text-sm file:font-medium file:hover:bg-primary/90"
              {...register("profileImage", { onChange: handleProfileImageChange })}
            />
            {imgError && (
              <p className="text-sm font-medium text-destructive">{imgError}</p>
            )}
            {errors.profileImage?.message && (
              <p className="text-sm font-medium text-destructive">{errors.profileImage.message}</p>
            )}
            {preview && (
              <div className="mt-3 flex justify-center">
                <img src={preview} alt="Profile preview" className="h-32 w-32 rounded-full object-cover border-2 border-border shadow-lg" />
              </div>
            )}
          </div>

          {/* Banner Image Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="bannerImage">
              Banner Image
            </label>
            <input
              id="bannerImage"
              type="file"
              accept="image/*"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 file:mr-4 file:px-4 file:py-1.5 file:rounded-md file:border-0 file:bg-primary file:text-primary-foreground file:text-sm file:font-medium file:hover:bg-primary/90"
              {...register("bannerImage", { onChange: handleBannerImageChange })}
            />
            {bannerImgError && (
              <p className="text-sm font-medium text-destructive">{bannerImgError}</p>
            )}
            {errors.bannerImage?.message && (
              <p className="text-sm font-medium text-destructive">{errors.bannerImage.message}</p>
            )}
            {bannerPreview && (
              <div className="mt-3">
                <img src={bannerPreview} alt="Banner preview" className="h-32 w-full object-cover rounded-md border-2 border-border shadow-lg" />
              </div>
            )}
          </div>

          {/* Bio Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="bio">
              Bio
            </label>
            <textarea
              id="bio"
              rows={5}
              placeholder="Tell us about yourself..."
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              {...register("bio", {
                required: { value: true, message: "Bio is required" },
                maxLength: {
                  value: 1000,
                  message: "Bio must be at most 1000 characters long",
                },
                minLength: {
                  value: 10,
                  message: "Bio must be at least 10 characters long",
                },
              })}
            />
            {errors.bio?.message && (
              <p className="text-sm font-medium text-destructive">{errors.bio.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isPending || !!imgError || !!bannerImgError}
              className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isPending ? "Updating Profile..." : "Complete Setup"}
            </button>
          </div>
        </form>
        </div>
      </div>
      <Toaster />
    </div>
  );
};

export default Dashboard;
