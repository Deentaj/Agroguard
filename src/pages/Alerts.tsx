import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Bell,
  BellOff,
  Bug,
  Thermometer,
  Droplets,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
  Trash2,
  Filter,
} from "lucide-react";

interface Alert {
  id: number;
  type: "pest" | "temperature" | "humidity" | "system";
  severity: "critical" | "warning" | "info";
  title: string;
  message: string;
  location: string;
  time: string;
  isRead: boolean;
}

const Alerts = () => {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: 1,
      type: "pest",
      severity: "critical",
      title: "Pest Outbreak Detected",
      message: "High concentration of aphids detected in Zone A. Immediate action recommended.",
      location: "Zone A - North Field",
      time: "2 min ago",
      isRead: false,
    },
    {
      id: 2,
      type: "temperature",
      severity: "warning",
      title: "Temperature Alert",
      message: "Temperature exceeding optimal range (32°C). Consider activating cooling systems.",
      location: "Zone C - Greenhouse",
      time: "15 min ago",
      isRead: false,
    },
    {
      id: 3,
      type: "humidity",
      severity: "info",
      title: "Humidity Normalizing",
      message: "Humidity levels returning to optimal range after irrigation cycle.",
      location: "Zone B - South Field",
      time: "1 hour ago",
      isRead: true,
    },
    {
      id: 4,
      type: "system",
      severity: "info",
      title: "Scheduled Maintenance",
      message: "Sensor calibration completed successfully for all zones.",
      location: "All Zones",
      time: "3 hours ago",
      isRead: true,
    },
    {
      id: 5,
      type: "pest",
      severity: "warning",
      title: "Pest Activity Increasing",
      message: "Whitefly population increasing near greenhouse entrance. Monitor closely.",
      location: "Zone C - Greenhouse",
      time: "5 hours ago",
      isRead: true,
    },
  ]);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "pest":
        return Bug;
      case "temperature":
        return Thermometer;
      case "humidity":
        return Droplets;
      default:
        return Bell;
    }
  };

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case "critical":
        return {
          badge: "bg-destructive/20 text-destructive border-destructive/30",
          icon: "bg-destructive/20 text-destructive",
        };
      case "warning":
        return {
          badge: "bg-accent/20 text-accent border-accent/30",
          icon: "bg-accent/20 text-accent",
        };
      default:
        return {
          badge: "bg-primary/20 text-primary border-primary/30",
          icon: "bg-primary/20 text-primary",
        };
    }
  };

  const markAsRead = (id: number) => {
    setAlerts(prev =>
      prev.map(alert => (alert.id === id ? { ...alert, isRead: true } : alert))
    );
  };

  const deleteAlert = (id: number) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const unreadCount = alerts.filter(a => !a.isRead).length;

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Alerts & Notifications</h1>
            <p className="text-muted-foreground mt-1">
              Stay informed about your farm's status
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setAlerts(prev => prev.map(a => ({ ...a, isRead: true })))}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark All Read
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Unread</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{unreadCount}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-destructive/20 flex items-center justify-center">
                  <Bell className="w-6 h-6 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Critical</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {alerts.filter(a => a.severity === "critical").length}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-destructive/20 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Warnings</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {alerts.filter(a => a.severity === "warning").length}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Today</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{alerts.length}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Bell className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts List */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="bg-muted/50 p-1">
            <TabsTrigger value="all" className="data-[state=active]:bg-background">
              All Alerts
            </TabsTrigger>
            <TabsTrigger value="unread" className="data-[state=active]:bg-background">
              Unread ({unreadCount})
            </TabsTrigger>
            <TabsTrigger value="critical" className="data-[state=active]:bg-background">
              Critical
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <AlertList
              alerts={alerts}
              getAlertIcon={getAlertIcon}
              getSeverityStyles={getSeverityStyles}
              markAsRead={markAsRead}
              deleteAlert={deleteAlert}
            />
          </TabsContent>

          <TabsContent value="unread">
            <AlertList
              alerts={alerts.filter(a => !a.isRead)}
              getAlertIcon={getAlertIcon}
              getSeverityStyles={getSeverityStyles}
              markAsRead={markAsRead}
              deleteAlert={deleteAlert}
            />
          </TabsContent>

          <TabsContent value="critical">
            <AlertList
              alerts={alerts.filter(a => a.severity === "critical")}
              getAlertIcon={getAlertIcon}
              getSeverityStyles={getSeverityStyles}
              markAsRead={markAsRead}
              deleteAlert={deleteAlert}
            />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

interface AlertListProps {
  alerts: Alert[];
  getAlertIcon: (type: string) => React.ElementType;
  getSeverityStyles: (severity: string) => { badge: string; icon: string };
  markAsRead: (id: number) => void;
  deleteAlert: (id: number) => void;
}

const AlertList = ({
  alerts,
  getAlertIcon,
  getSeverityStyles,
  markAsRead,
  deleteAlert,
}: AlertListProps) => {
  if (alerts.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <BellOff className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No alerts to display</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {alerts.map((alert) => {
            const Icon = getAlertIcon(alert.type);
            const styles = getSeverityStyles(alert.severity);

            return (
              <div
                key={alert.id}
                className={`p-6 hover:bg-muted/30 transition-colors ${
                  !alert.isRead ? "bg-primary/5" : ""
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl ${styles.icon} flex items-center justify-center shrink-0`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-foreground">{alert.title}</h4>
                          <Badge className={styles.badge}>{alert.severity}</Badge>
                          {!alert.isRead && (
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{alert.message}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {alert.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {alert.time}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {!alert.isRead && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => markAsRead(alert.id)}
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                          onClick={() => deleteAlert(alert.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default Alerts;
