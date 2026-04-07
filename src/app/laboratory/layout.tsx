import AppShell from '@/components/shared/AppShell';

export default function LaboratoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}