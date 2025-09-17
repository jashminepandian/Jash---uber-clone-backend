"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function AfterLoginContent() {
  const { user, isSignedIn } = useUser();
  const router = useRouter();
  const params = useSearchParams();

  useEffect(() => {
    async function setRoleAndRedirect() {
      if (isSignedIn && user) {
        const role = params.get("role");

        if (role) {
          // Save role in Clerk metadata
          await user.update({ unsafeMetadata: { role } });
        }

        // Redirect based on role
        if (role === "driver") {
          router.replace("/driver/dashboard");
        } else if (role === "rider") {
          router.replace("/rider/dashboard");
        } else {
          router.replace("/role-selection"); // fallback
        }
      }
    }

    setRoleAndRedirect();
  }, [isSignedIn, user, params, router]);

  return (
    <div className="min-h-screen flex items-center justify-center text-white bg-black">
      <p className="text-lg">⏳ Redirecting you to your dashboard...</p>
    </div>
  );
}
