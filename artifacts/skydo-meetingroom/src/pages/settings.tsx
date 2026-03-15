import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";

export default function Settings() {
  const { user } = useAuth();
  const isSuperAdmin = user?.role === 'super_admin';
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1000);
  };

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Platform Settings</h1>
        <p className="text-muted-foreground mt-1">Configure global parameters and feature toggles.</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="mb-6 bg-muted/50 p-1 w-full justify-start overflow-x-auto">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="video">Video & Audio</TabsTrigger>
          <TabsTrigger value="chat">Chat & Emojis</TabsTrigger>
          {isSuperAdmin && (
            <>
              <TabsTrigger value="theme">Theme & Branding</TabsTrigger>
              <TabsTrigger value="meeting">Meeting Defaults</TabsTrigger>
            </>
          )}
        </TabsList>

        <TabsContent value="general">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>Basic platform configuration for the institution.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="siteName">Institution Name</Label>
                <Input id="siteName" defaultValue="Skydo University" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxDuration">Max Session Duration (minutes)</Label>
                <Input id="maxDuration" type="number" defaultValue="180" />
              </div>
              <div className="flex items-center justify-between border-t pt-4">
                <div className="space-y-0.5">
                  <Label>Allow Guest Access</Label>
                  <p className="text-sm text-muted-foreground">Allow users to join without logging in.</p>
                </div>
                <Switch defaultChecked={false} />
              </div>
            </CardContent>
            <CardFooter className="border-t pt-4 bg-muted/10">
              <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="video">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Video & Audio Features</CardTitle>
              <CardDescription>Control what presentation tools are available to staff.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Default Video Resolution</Label>
                <select className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm">
                  <option>720p (Standard)</option>
                  <option>1080p (HD)</option>
                  <option>480p (Data Saver)</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between border-t pt-4">
                <div className="space-y-0.5">
                  <Label>Virtual Backgrounds</Label>
                  <p className="text-sm text-muted-foreground">Allow "Slides as Virtual Background" feature.</p>
                </div>
                <Switch defaultChecked={true} />
              </div>

              <div className="flex items-center justify-between border-t pt-4">
                <div className="space-y-0.5">
                  <Label>Second Camera Support</Label>
                  <p className="text-sm text-muted-foreground">Allow document cameras alongside main video.</p>
                </div>
                <Switch defaultChecked={true} />
              </div>

              <div className="flex items-center justify-between border-t pt-4">
                <div className="space-y-0.5">
                  <Label>Auto-mute on Join</Label>
                  <p className="text-sm text-muted-foreground">Mute participants automatically upon entry.</p>
                </div>
                <Switch defaultChecked={true} />
              </div>
            </CardContent>
            <CardFooter className="border-t pt-4 bg-muted/10">
              <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="chat">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Communication Tools</CardTitle>
              <CardDescription>Configure in-meeting text and reaction capabilities.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable Chat Box</Label>
                  <p className="text-sm text-muted-foreground">Global toggle for text chat.</p>
                </div>
                <Switch defaultChecked={true} />
              </div>

              <div className="flex items-center justify-between border-t pt-4">
                <div className="space-y-0.5">
                  <Label>File Uploads in Chat</Label>
                  <p className="text-sm text-muted-foreground">Allow students and staff to upload attachments.</p>
                </div>
                <Switch defaultChecked={true} />
              </div>

              <div className="space-y-2 border-t pt-4">
                <Label>Max File Size (MB)</Label>
                <Input type="number" defaultValue="25" />
              </div>

              <div className="flex items-center justify-between border-t pt-4">
                <div className="space-y-0.5">
                  <Label>Emoji Reactions</Label>
                  <p className="text-sm text-muted-foreground">Allow floating emoji reactions during presentations.</p>
                </div>
                <Switch defaultChecked={true} />
              </div>
            </CardContent>
            <CardFooter className="border-t pt-4 bg-muted/10">
              <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {isSuperAdmin && (
          <TabsContent value="theme">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Branding & Theme</CardTitle>
                <CardDescription>Customize the visual appearance of the platform.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Primary Brand Color</Label>
                  <div className="flex gap-4 items-center">
                    <Input type="color" defaultValue="#1e3a8a" className="w-16 h-12 p-1" />
                    <code className="text-sm border p-2 rounded bg-muted">#1e3a8a (Navy)</code>
                  </div>
                </div>
                
                <div className="space-y-2 border-t pt-4">
                  <Label>Institution Logo</Label>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-muted border rounded-xl flex items-center justify-center">
                      <span className="text-xs font-bold">LOGO</span>
                    </div>
                    <Button variant="outline">Upload New Image</Button>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t pt-4 bg-muted/10">
                <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</Button>
              </CardFooter>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </MainLayout>
  );
}
