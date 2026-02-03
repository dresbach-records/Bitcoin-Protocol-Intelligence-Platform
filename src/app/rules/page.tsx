import { AuthGuard } from "@/components/auth/auth-guard";
import { RulesTable } from "@/components/rules/rules-table";
import { AppLayout } from "@/components/layout/app-layout";

export default function RulesPage() {
    return (
        <AuthGuard>
            <AppLayout>
                <div>
                    <RulesTable />
                </div>
            </AppLayout>
        </AuthGuard>
    );
}
