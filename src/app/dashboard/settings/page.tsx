import { PageHeader } from '@/components/dashboard/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';

export default function SettingsPage() {
  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      <PageHeader
        title="Settings"
        subtitle="Manage your account, security, and application settings."
      />

      <div className="space-y-8">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>
              This is your public-facing information.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" defaultValue="Jane Doe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="user@example.com" disabled />
            </div>
          </CardContent>
          <CardFooter>
            <Button>Save Changes</Button>
          </CardFooter>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Security</CardTitle>
            <CardDescription>
              Manage your password and API keys.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
               <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input id="current-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <Input id="confirm-password" type="password" />
              </div>
            </div>
             <Separator />
             <div className="space-y-4">
                 <Label>API Keys</Label>
                 <div className="flex items-center justify-between rounded-md border p-4">
                     <p className="text-sm font-mono text-muted-foreground">bpip_sk_..._abcd</p>
                     <Button variant="outline" size="sm">Revoke</Button>
                 </div>
                 <Button variant="secondary">Generate New API Key</Button>
             </div>
          </CardContent>
          <CardFooter>
            <Button>Update Security Settings</Button>
          </CardFooter>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              Choose which alerts you want to receive.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-md border p-4">
              <div>
                <Label htmlFor="anomaly-alerts">Anomaly Detection Alerts</Label>
                <p className="text-sm text-muted-foreground">Receive email notifications for high-severity anomalies.</p>
              </div>
              <Switch id="anomaly-alerts" defaultChecked />
            </div>
             <div className="flex items-center justify-between rounded-md border p-4">
              <div>
                <Label htmlFor="reorg-alerts">Re-org Alerts</Label>
                <p className="text-sm text-muted-foreground">Receive email notifications for any chain re-organization deeper than 1 block.</p>
              </div>
              <Switch id="reorg-alerts" defaultChecked />
            </div>
             <div className="flex items-center justify-between rounded-md border p-4">
              <div>
                <Label htmlFor="report-digest">Weekly Intelligence Digest</Label>
                <p className="text-sm text-muted-foreground">Receive a summary of protocol activity and health metrics every week.</p>
              </div>
              <Switch id="report-digest" />
            </div>
          </CardContent>
           <CardFooter>
            <Button>Save Notification Preferences</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
