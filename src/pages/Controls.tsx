import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "../supabase.js";
import {
  Power,
  Droplets,
  Fan,
  Lightbulb,
  Thermometer,
  Bug,
  RefreshCw,
  Settings2,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface Device {
  id: number;
  name: string;
  type: string;
  icon: React.ElementType;
  status: boolean;
  zone: string;
  lastAction: string;
}

const iconMap = {
  Droplets,
  Fan,
  Lightbulb,
  Thermometer,
  Bug,
  Power,
};

const Controls = () => {
  const { toast } = useToast();
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);

  // Load devices from Supabase
  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("devices")
        .select("*")
        .eq("user_id", user.id);

      if (error) throw error;

      if (data && data.length > 0) {
        // Load from database
        const devicesWithIcons = data.map((device: any) => ({
          ...device,
          icon: iconMap[device.icon_name as keyof typeof iconMap] || Droplets,
        }));
        setDevices(devicesWithIcons);
      } else {
        // Initialize default devices if none exist
        await initializeDefaultDevices(user.id);
      }
    } catch (error) {
      console.error("Error loading devices:", error);
      toast({
        title: "Error",
        description: "Failed to load devices. Using defaults.",
        variant: "destructive",
      });
      // Fallback to local state
      setDevices(getDefaultDevices());
    } finally {
      setLoading(false);
    }
  };

  const getDefaultDevices = (): Device[] => [
    { id: 1, name: "Irrigation Pump A", type: "irrigation", icon: Droplets, status: true, zone: "Zone A", lastAction: "Turned on 2 hours ago" },
    { id: 2, name: "Irrigation Pump B", type: "irrigation", icon: Droplets, status: false, zone: "Zone B", lastAction: "Turned off 5 hours ago" },
    { id: 3, name: "Ventilation Fan 1", type: "ventilation", icon: Fan, status: true, zone: "Greenhouse", lastAction: "Running since 8:00 AM" },
    { id: 4, name: "Ventilation Fan 2", type: "ventilation", icon: Fan, status: false, zone: "Storage", lastAction: "Stopped 1 hour ago" },
    { id: 5, name: "Grow Lights", type: "lighting", icon: Lightbulb, status: true, zone: "Greenhouse", lastAction: "Auto mode - active" },
    { id: 6, name: "Heater Unit", type: "climate", icon: Thermometer, status: false, zone: "Greenhouse", lastAction: "Standby mode" },
    { id: 7, name: "Pest Repeller", type: "pest", icon: Bug, status: true, zone: "Zone A", lastAction: "Active - ultrasonic mode" },
    { id: 8, name: "Main Power", type: "power", icon: Power, status: true, zone: "All Zones", lastAction: "System operational" },
  ];

  const initializeDefaultDevices = async (userId: string) => {
    const defaultDevices = getDefaultDevices();
    
    const devicesToInsert = defaultDevices.map(device => ({
      user_id: userId,
      name: device.name,
      type: device.type,
      icon_name: device.icon.name,
      status: device.status,
      zone: device.zone,
      last_action: device.lastAction,
    }));

    const { data, error } = await supabase
      .from("devices")
      .insert(devicesToInsert)
      .select();

    if (error) {
      console.error("Error initializing devices:", error);
      setDevices(defaultDevices);
    } else if (data) {
      const devicesWithIcons = data.map((device: any) => ({
        ...device,
        icon: iconMap[device.icon_name as keyof typeof iconMap] || Droplets,
      }));
      setDevices(devicesWithIcons);
    }
  };

  const toggleDevice = async (id: number) => {
    const device = devices.find(d => d.id === id);
    if (!device) return;

    const newStatus = !device.status;
    const newLastAction = `${newStatus ? "Turned on" : "Turned off"} at ${new Date().toLocaleTimeString()}`;

    // Optimistic update
    setDevices(prev =>
      prev.map(d =>
        d.id === id ? { ...d, status: newStatus, lastAction: newLastAction } : d
      )
    );

    try {
      const { error } = await supabase
        .from("devices")
        .update({
          status: newStatus,
          last_action: newLastAction,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id);

      if (error) throw error;

      toast({
        title: newStatus ? "Device Turned On" : "Device Turned Off",
        description: `${device.name} has been ${newStatus ? "activated" : "deactivated"}.`,
      });
    } catch (error) {
      console.error("Error updating device:", error);
      // Revert on error
      setDevices(prev =>
        prev.map(d =>
          d.id === id ? { ...d, status: !newStatus } : d
        )
      );
      toast({
        title: "Error",
        description: "Failed to update device status.",
        variant: "destructive",
      });
    }
  };

  const bulkAction = async (type: string, newStatus: boolean, message: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const timestamp = new Date().toLocaleTimeString();
      const lastAction = `${message} at ${timestamp}`;

      const { error } = await supabase
        .from("devices")
        .update({
          status: newStatus,
          last_action: lastAction,
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", user.id)
        .eq("type", type);

      if (error) throw error;

      // Reload devices to reflect changes
      await loadDevices();

      toast({
        title: message,
        description: `All ${type} devices ${newStatus ? "activated" : "deactivated"}.`,
      });
    } catch (error) {
      console.error("Bulk action error:", error);
      toast({
        title: "Error",
        description: "Failed to perform bulk action.",
        variant: "destructive",
      });
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "irrigation":
        return "bg-primary/20 text-primary";
      case "ventilation":
        return "bg-muted text-muted-foreground";
      case "lighting":
        return "bg-accent/20 text-accent";
      case "climate":
        return "bg-destructive/20 text-destructive";
      case "pest":
        return "bg-success/20 text-success";
      case "power":
        return "bg-foreground/10 text-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const activeCount = devices.filter(d => d.status).length;
  const inactiveCount = devices.filter(d => !d.status).length;

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Device Controls</h1>
            <p className="text-muted-foreground mt-1">
              Manage and control all your IoT devices
            </p>
          </div>
          <Button variant="outline" onClick={loadDevices}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh Status
          </Button>
        </div>

        {/* System Status */}
        <Card className="border-primary/20">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-glow">
                  <Power className="w-7 h-7 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">System Status</h3>
                  <p className="text-muted-foreground">All devices operational</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-success">{activeCount}</p>
                  <p className="text-xs text-muted-foreground">Active</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-muted-foreground">{inactiveCount}</p>
                  <p className="text-xs text-muted-foreground">Inactive</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">{devices.length}</p>
                  <p className="text-xs text-muted-foreground">Total</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Device Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {devices.map((device) => (
            <Card
              key={device.id}
              className={`relative overflow-hidden transition-all duration-300 ${
                device.status ? "border-primary/30 shadow-soft" : "border-border/50"
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className={`w-10 h-10 rounded-xl ${getTypeColor(device.type)} flex items-center justify-center`}>
                    <device.icon className="w-5 h-5" />
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      device.status
                        ? "bg-success/10 text-success border-success/30"
                        : "bg-muted text-muted-foreground"
                    }
                  >
                    {device.status ? (
                      <span className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        ON
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <XCircle className="w-3 h-3" />
                        OFF
                      </span>
                    )}
                  </Badge>
                </div>
                <CardTitle className="text-base mt-3">{device.name}</CardTitle>
                <CardDescription>{device.zone}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground mb-4">{device.lastAction || device.last_action}</p>
                <div className="flex items-center justify-between">
                  <Button variant="ghost" size="sm" className="text-muted-foreground">
                    <Settings2 className="w-4 h-4 mr-1" />
                    Settings
                  </Button>
                  <Switch
                    checked={device.status}
                    onCheckedChange={() => toggleDevice(device.id)}
                  />
                </div>
              </CardContent>
              {device.status && (
                <div className="absolute bottom-0 left-0 right-0 h-1 gradient-primary" />
              )}
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Perform bulk actions on device groups</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                onClick={() => bulkAction("irrigation", true, "Irrigation Started")}
              >
                <Droplets className="w-4 h-4 mr-2" />
                Start All Irrigation
              </Button>
              <Button
                variant="outline"
                onClick={() => bulkAction("irrigation", false, "Irrigation Stopped")}
              >
                <Droplets className="w-4 h-4 mr-2" />
                Stop All Irrigation
              </Button>
              <Button
                variant="outline"
                onClick={() => bulkAction("ventilation", true, "Ventilation Activated")}
              >
                <Fan className="w-4 h-4 mr-2" />
                Activate Ventilation
              </Button>
              <Button
                variant="outline"
                onClick={() => bulkAction("lighting", false, "Night Mode")}
              >
                <Lightbulb className="w-4 h-4 mr-2" />
                Night Mode
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Controls;