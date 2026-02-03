'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { db } from '@/firebase/config';
import { doc, getDoc, setDoc } from 'firebase/firestore';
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
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Loader } from 'lucide-react';
import { updateProfile } from 'firebase/auth';

export default function SettingsPage() {
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchUserProfile() {
      if (user) {
        const userDocRef = doc(db, 'users', user.uid);
        try {
            const docSnap = await getDoc(userDocRef);
            if (docSnap.exists()) {
              const data = docSnap.data();
              setName(data.name || user.displayName || '');
            } else {
              setName(user.displayName || '');
            }
        } catch (error) {
            console.error("Error fetching user profile:", error);
            setName(user.displayName || '');
        } finally {
            setLoading(false);
        }
      } else if (!authLoading) {
        setLoading(false);
      }
    }

    fetchUserProfile();
  }, [user, authLoading]);

  const handleProfileSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, { name }, { merge: true });
      await updateProfile(user, { displayName: name });
      toast({
        title: "Profile Updated",
        description: "Your changes have been saved successfully.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Could not update your profile.",
      });
    } finally {
      setSaving(false);
    }
  };
  
  if (authLoading || loading) {
    return (
       <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
        <PageHeader
          title="Settings"
          subtitle="Manage your account, security, and application settings."
        />
        <div className="space-y-8">
          <Card>
            <CardHeader>
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-4 w-64" />
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-10 w-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-10 w-full" />
              </div>
            </CardContent>
            <CardFooter>
                <Skeleton className="h-10 w-32" />
            </CardFooter>
          </Card>
        </div>
      </div>
    )
  }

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
              <Input 
                id="name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={saving}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={user?.email || ''} disabled />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleProfileSave} disabled={saving}>
              {saving && <Loader className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </CardFooter>
        </Card>

        {/* Security Settings - MOCKED for now */}
        <Card>
          <CardHeader>
            <CardTitle>Security</CardTitle>
            <CardDescription>
              Manage your password and API keys. (Functionality not yet implemented)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
               <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input id="current-password" type="password" disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" disabled />
              </div>
               <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <Input id="confirm-password" type="password" disabled />
              </div>
            </div>
             <Separator />
             <div className="space-y-4">
                 <Label>API Keys</Label>
                 <div className="flex items-center justify-between rounded-md border p-4">
                     <p className="text-sm font-mono text-muted-foreground">bpip_sk_..._abcd</p>
                     <Button variant="outline" size="sm" disabled>Revoke</Button>
                 </div>
                 <Button variant="secondary" disabled>Generate New API Key</Button>
             </div>
          </CardContent>
          <CardFooter>
            <Button disabled>Update Security Settings</Button>
          </CardFooter>
        </Card>

        {/* Notification Settings - MOCKED for now */}
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              Choose which alerts you want to receive. (Functionality not yet implemented)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-md border p-4">
              <div>
                <Label htmlFor="anomaly-alerts">Anomaly Detection Alerts</Label>
                <p className="text-sm text-muted-foreground">Receive email notifications for high-severity anomalies.</p>
              </div>
              <Switch id="anomaly-alerts" defaultChecked disabled />
            </div>
             <div className="flex items-center justify-between rounded-md border p-4">
              <div>
                <Label htmlFor="reorg-alerts">Re-org Alerts</Label>
                <p className="text-sm text-muted-foreground">Receive email notifications for any chain re-organization deeper than 1 block.</p>
              </div>
              <Switch id="reorg-alerts" defaultChecked disabled/>
            </div>
             <div className="flex items-center justify-between rounded-md border p-4">
              <div>
                <Label htmlFor="report-digest">Weekly Intelligence Digest</Label>
                <p className="text-sm text-muted-foreground">Receive a summary of protocol activity and health metrics every week.</p>
              </div>
              <Switch id="report-digest" disabled />
            </div>
          </CardContent>
           <CardFooter>
            <Button disabled>Save Notification Preferences</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
