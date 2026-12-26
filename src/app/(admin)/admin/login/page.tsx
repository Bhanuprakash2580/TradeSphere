import type { Metadata } from "next";
import { AdminLogin } from "@/components/admin-login";

export const metadata: Metadata = {
  title: "Owner Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <section className="admin-login">
      <div>
        <p className="eyebrow">Private access</p>
        <h1>Owner console</h1>
        <p>Sign in with the authenticated owner account.</p>
      </div>
      <AdminLogin />
    </section>
  );
}
