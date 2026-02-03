import { AuthGuard } from "@/components/auth/auth-guard";
import { RulesTable } from "@/components/rules/rules-table";

export default function RulesPage() {
    return (
        <AuthGuard>
            <div>
                <RulesTable />
            </div>
        </AuthGuard>
    );
}
