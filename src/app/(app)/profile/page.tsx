"use client";

import { Camera, Mail, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ProfilePage() {
  return (
    <div className="space-y-7">
      <PageHeader
        title="Profile"
        description="Manage your personal information and security."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Summary card */}
        <Card className="lg:col-span-1">
          <CardContent className="flex flex-col items-center p-6 text-center">
            <div className="relative">
              <Avatar className="size-24 text-2xl">
                <AvatarFallback>AT</AvatarFallback>
              </Avatar>
              <button
                onClick={() => toast.info("Photo upload is a placeholder")}
                className="gradient-brand shadow-soft absolute right-0 bottom-0 grid size-8 place-items-center rounded-full text-white"
                aria-label="Change photo"
              >
                <Camera className="size-4" />
              </button>
            </div>
            <h3 className="mt-4 text-lg font-semibold">Ava Thompson</h3>
            <p className="text-muted-foreground text-sm">Chief Operating Officer</p>
            <Badge variant="success" className="mt-3">
              <ShieldCheck className="size-3" /> Verified · 2FA on
            </Badge>
            <div className="bg-muted/50 text-muted-foreground mt-5 flex w-full items-center justify-center gap-2 rounded-xl p-3 text-sm">
              <Mail className="size-4" /> ava@northwind.co
            </div>
          </CardContent>
        </Card>

        {/* Details */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Personal information</CardTitle>
              <CardDescription>Update your details and preferences.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>First name</Label>
                <Input defaultValue="Ava" />
              </div>
              <div className="space-y-2">
                <Label>Last name</Label>
                <Input defaultValue="Thompson" />
              </div>
              <div className="space-y-2">
                <Label>Company</Label>
                <Input defaultValue="Northwind Trading" />
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Input defaultValue="Chief Operating Officer" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" defaultValue="ava@northwind.co" />
              </div>
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Select defaultValue="pst">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pst">(GMT-8) Pacific Time</SelectItem>
                    <SelectItem value="est">(GMT-5) Eastern Time</SelectItem>
                    <SelectItem value="gmt">(GMT+0) London</SelectItem>
                    <SelectItem value="cet">(GMT+1) Central Europe</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end sm:col-span-2">
                <Button onClick={() => toast.success("Profile saved")}>
                  Save changes
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Password</CardTitle>
              <CardDescription>
                Change your password regularly to stay secure.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label>Current password</Label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <Label>New password</Label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <Label>Confirm new password</Label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="flex justify-end sm:col-span-2">
                <Button
                  variant="secondary"
                  onClick={() => toast.success("Password updated")}
                >
                  Update password
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
