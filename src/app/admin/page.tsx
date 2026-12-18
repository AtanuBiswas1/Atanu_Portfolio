import { ChassisShell } from "@/components/ChassisShell";
import { AdminEditorClient } from "@/components/AdminEditorClient";
import { portfolioData } from "@/data/portfolio";

export default function AdminPage() {
  return (
    <ChassisShell>
      <AdminEditorClient initialData={portfolioData} />
    </ChassisShell>
  );
}
