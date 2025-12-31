import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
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

const Controls = () => {
  const { toast } = useToast();
  const [devices, setDevices] = useState<Device[]>([
    { id: 1, name: "Irrigation Pump A", type: "irrigation", icon: Droplets, status: true, zone: "Zone A", lastAction: "Turned on 2 hours ago" },
    { id: 2, name: "Irrigation Pump B", type: "irrigation", icon: Droplets, status: false, zone: "Zone B", lastAction: "Turned off 5 hours ago" },
    { id: 3, name: "Ventilation Fan 1", type: "ventilation", icon: Fan, status: true, zone: "Greenhouse", lastAction: "Running since 8:00 AM" },
    { id: 4, name: "Ventilation Fan 2", type: "ventilation", icon: Fan, status: false, zone: "Storage", lastAction: "Stopped 1 hour ago" },
    { id: 5, name: "Grow Lights", type: "lighting", icon: Lightbulb, status: true, zone: "Greenhouse", lastAction: "Auto mode - active" },
    { id: 6, name: "Heater Unit", type: "climate", icon: Thermometer, status: false, zone: "Greenhouse", lastAction: "Standby mode" },
    { id: 7, name: "Pest Repeller", type: "pest", icon: Bug, status: true, zone: "Zone A", lastAction: "Active - ultrasonic mode" },
    { id: 8, name: "Main Power", type: "power", icon: Power, status: true, zone: "All Zones", lastAction: "System operational" },
  ]);

  const toggleDevice = (id: number) => {
    setDevices(prev =>
      prev.map(device =>
        device.id === id ? { ...device, status: !device.status } : device
      )
    );
    const device = devices.find(d => d.id === id);
    toast({
      title: device?.status ? "Device Turned Off" : "Device Turned On",
      description: `${device?.name} has been ${device?.status ? "deactivated" : "activated"}.`,
    });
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
          <Button variant="outline">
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
                  <p className="text-2xl font-bold text-success">6</p>
                  <p className="text-xs text-muted-foreground">Active</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-muted-foreground">2</p>
                  <p className="text-xs text-muted-foreground">Inactive</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">8</p>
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
                <p className="text-xs text-muted-foreground mb-4">{device.lastAction}</p>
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
                onClick={() =>
                  toast({ title: "Irrigation Started", description: "All irrigation pumps activated." })
                }
              >
                <Droplets className="w-4 h-4 mr-2" />
                Start All Irrigation
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast({ title: "Irrigation Stopped", description: "All irrigation pumps deactivated." })
                }
              >
                <Droplets className="w-4 h-4 mr-2" />
                Stop All Irrigation
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast({ title: "Ventilation Activated", description: "All fans running at full speed." })
                }
              >
                <Fan className="w-4 h-4 mr-2" />
                Activate Ventilation
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast({ title: "Night Mode", description: "All grow lights dimmed for night cycle." })
                }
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
