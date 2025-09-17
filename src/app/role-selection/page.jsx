"use client";
import { useUser, useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function RoleSelection() {
  const { isSignedIn } = useUser();
  const { user } = useClerk();
  const router = useRouter();

  if (!isSignedIn) return <div className="grid place-items-center h-screen">Loading...</div>;

  async function choose(role) {
    await user.update({ unsafeMetadata: { role } });  // ✅ use unsafeMetadata
    router.replace(role === "driver" ? "/driver/dashboard" : "/rider/dashboard");
  }

  return (
    <div className="grid place-items-center h-screen">
      <div className="p-8 bg-white rounded-2xl shadow w-[360px] space-y-4">
        <h1 className="text-xl font-semibold text-center">Choose your role</h1>
        <button
          onClick={() => choose("rider")}
          className="w-full py-2 rounded bg-blue-600 text-white"
        >
          I am a Rider
        </button>
        <button
          onClick={() => choose("driver")}
          className="w-full py-2 rounded bg-green-600 text-white"
        >
          I am a Driver
        </button>
      </div>
    </div>
  );
}
