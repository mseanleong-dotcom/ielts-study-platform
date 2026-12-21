import type { Metadata } from "next";
import { ProfileView } from "@/components/ProfileView";

export const metadata: Metadata = { title: "My profile · Mr Seanie" };

export default function ProfilePage() {
  return <ProfileView />;
}
