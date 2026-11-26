import { QuickActions } from "@/components/actions/QuickActions";
import { ProfileHeader } from "@/components/header/ProfileHeader";
import { MobileShell } from "@/components/layout/MobileShell";
import { LeadForm } from "@/components/lead/LeadForm";
import { ServicesList } from "@/components/services/ServicesList";
import { BRAND } from "@/lib/constants";

export default function Home() {
  return (
    <MobileShell>
      <ProfileHeader />
      <QuickActions />
      <div className="h-px w-full bg-[var(--border)]" aria-hidden />
      <ServicesList />
      <div className="h-px w-full bg-[var(--border)]" aria-hidden />
      <LeadForm />
      <footer className="pb-1 pt-2 text-center text-xs text-[var(--muted)]">
        © {BRAND.name}, 2026
      </footer>
    </MobileShell>
  );
}
