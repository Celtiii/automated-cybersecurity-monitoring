import { useState } from 'react';
import { User, Bell, Shield, Key, Users, Mail } from 'lucide-react';
import Header from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

export default function Settings() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    criticalOnly: false,
    weeklyReport: true,
    scanComplete: true,
  });

  const handleSaveProfile = () => {
    toast({ title: 'Profile updated', description: 'Your changes have been saved.' });
  };

  const handleSaveNotifications = () => {
    toast({ title: 'Notification preferences updated' });
  };

  return (
    <div className="min-h-screen">
      <Header title="Settings" subtitle="Manage your account and preferences" />
      
      <div className="p-6 max-w-4xl">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="bg-secondary border border-border">
            <TabsTrigger value="profile" className="data-[state=active]:bg-card">
              <User className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-card">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="data-[state=active]:bg-card">
              <Shield className="w-4 h-4 mr-2" />
              Security
            </TabsTrigger>
            <TabsTrigger value="api" className="data-[state=active]:bg-card">
              <Key className="w-4 h-4 mr-2" />
              API
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <div className="glass-card rounded-xl p-6 gradient-border space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Profile Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Email</Label>
                    <Input 
                      value={user?.email || ''} 
                      disabled
                      className="mt-1 bg-secondary border-border"
                    />
                  </div>
                  <div>
                    <Label>Full Name</Label>
                    <Input 
                      defaultValue={user?.firstName || ''}
                      placeholder="John Doe"
                      className="mt-1 bg-secondary border-border"
                    />
                  </div>
                  <div>
                    <Label>Company</Label>
                    <Input 
                      placeholder="Acme Inc."
                      className="mt-1 bg-secondary border-border"
                    />
                  </div>
                  <div>
                    <Label>Role</Label>
                    <Input 
                      placeholder="Security Analyst"
                      className="mt-1 bg-secondary border-border"
                    />
                  </div>
                </div>
              </div>
              <Button onClick={handleSaveProfile} className="bg-gradient-to-r from-cyan-500 to-blue-600">
                Save Changes
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="notifications">
            <div className="glass-card rounded-xl p-6 gradient-border space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Email Notifications</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Email Alerts</p>
                      <p className="text-sm text-muted-foreground">Receive email notifications for security alerts</p>
                    </div>
                    <Switch 
                      checked={notifications.emailAlerts}
                      onCheckedChange={(c) => setNotifications({ ...notifications, emailAlerts: c })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Critical Alerts Only</p>
                      <p className="text-sm text-muted-foreground">Only notify for critical severity issues</p>
                    </div>
                    <Switch 
                      checked={notifications.criticalOnly}
                      onCheckedChange={(c) => setNotifications({ ...notifications, criticalOnly: c })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Weekly Report</p>
                      <p className="text-sm text-muted-foreground">Receive weekly security summary via email</p>
                    </div>
                    <Switch 
                      checked={notifications.weeklyReport}
                      onCheckedChange={(c) => setNotifications({ ...notifications, weeklyReport: c })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Scan Completion</p>
                      <p className="text-sm text-muted-foreground">Notify when scheduled scans complete</p>
                    </div>
                    <Switch 
                      checked={notifications.scanComplete}
                      onCheckedChange={(c) => setNotifications({ ...notifications, scanComplete: c })}
                    />
                  </div>
                </div>
              </div>
              <Button onClick={handleSaveNotifications} className="bg-gradient-to-r from-cyan-500 to-blue-600">
                Save Preferences
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="security">
            <div className="glass-card rounded-xl p-6 gradient-border space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Change Password</h3>
                <div className="space-y-4 max-w-md">
                  <div>
                    <Label>Current Password</Label>
                    <Input 
                      type="password"
                      placeholder="••••••••"
                      className="mt-1 bg-secondary border-border"
                    />
                  </div>
                  <div>
                    <Label>New Password</Label>
                    <Input 
                      type="password"
                      placeholder="••••••••"
                      className="mt-1 bg-secondary border-border"
                    />
                  </div>
                  <div>
                    <Label>Confirm New Password</Label>
                    <Input 
                      type="password"
                      placeholder="••••••••"
                      className="mt-1 bg-secondary border-border"
                    />
                  </div>
                  <Button className="bg-gradient-to-r from-cyan-500 to-blue-600">
                    Update Password
                  </Button>
                </div>
              </div>

              <div className="pt-6 border-t border-border">
                <h3 className="text-lg font-semibold mb-4">Two-Factor Authentication</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Add an extra layer of security to your account with 2FA.
                </p>
                <Button variant="outline">Enable 2FA</Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="api">
            <div className="glass-card rounded-xl p-6 gradient-border space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">API Access</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Use API keys to integrate SecureGuard with your applications and workflows.
                </p>
                
                <div className="bg-secondary/50 rounded-lg p-4 mb-4">
                  <Label className="text-muted-foreground">Your API Key</Label>
                  <div className="flex items-center gap-2 mt-2">
                    <Input 
                      value="sg_live_••••••••••••••••••••••••••"
                      disabled
                      className="bg-secondary border-border font-mono"
                    />
                    <Button variant="outline">Copy</Button>
                    <Button variant="outline" className="text-red-400 hover:text-red-300">
                      Regenerate
                    </Button>
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                  <p className="text-sm text-yellow-400">
                    <strong>Warning:</strong> Keep your API key secure. Do not share it publicly or commit it to version control.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-border">
                <h3 className="text-lg font-semibold mb-4">API Documentation</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Learn how to use the SecureGuard API to automate your security workflows.
                </p>
                <Button variant="outline">View Documentation</Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
