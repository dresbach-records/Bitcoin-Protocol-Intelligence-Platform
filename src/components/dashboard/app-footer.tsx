import { Separator } from "@/components/ui/separator";
import { Circle } from "lucide-react";

export function AppFooter() {
    return (
        <footer className="flex h-10 items-center justify-between border-t bg-background px-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <Circle className="h-2.5 w-2.5 fill-green-500 text-green-500" />
                    <span>System Status: Operational</span>
                </div>
                <Separator orientation="vertical" className="h-4" />
                <div className="flex items-center gap-2">
                    <span>Node Sync: 100%</span>
                </div>
                 <Separator orientation="vertical" className="h-4" />
                 <div className="flex items-center gap-2">
                    <span>Data Freshness: Real-time</span>
                </div>
            </div>
            <div>
                <span>v0.1.0 (build: 20240726)</span>
            </div>
        </footer>
    );
}
