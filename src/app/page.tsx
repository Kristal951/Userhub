import AuthLayout from "@/components/layouts/RootLayout";
import ProtectedPagesHome from "./(protected)/page";

export default function Home() {
  return (
    <AuthLayout>
      <ProtectedPagesHome />
    </AuthLayout>
  );
}