import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Thermometer,
  Droplets,
  Bug,
  Bell,
  TrendingUp,
  TrendingDown,
  Activity,
  Zap,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const sensorData = [
  { time: "00:00", temperature: 22, humidity: 65 },
  { time: "04:00", temperature: 20, humidity: 70 },
  { time: "08:00", temperature: 24, humidity: 60 },
  { time: "12:00", temperature: 28, humidity: 55 },
  { time: "16:00", temperature: 26, humidity: 58 },
  { time: "20:00", temperature: 23, humidity: 62 },
  { time: "Now", temperature: 25, humidity: 60 },
];

const recentAlerts = [
  { id: 1, type: "warning", message: "High temperature detected in Zone A", time: "2 min ago" },
  { id: 2, type: "danger", message: "Pest activity detected near sensor #3", time: "15 min ago" },
  { id: 3, type: "info", message: "Humidity levels normalizing", time: "1 hour ago" },
];

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's an overview of your farm sensors.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Temperature</p>
                  <p className="text-3xl font-bold text-foreground mt-1">25°C</p>
                  <div className="flex items-center gap-1 mt-2 text-success text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>+2° from yesterday</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                  <Thermometer className="w-6 h-6 text-accent" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 gradient-accent" />
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Humidity</p>
                  <p className="text-3xl font-bold text-foreground mt-1">60%</p>
                  <div className="flex items-center gap-1 mt-2 text-muted-foreground text-sm">
                    <TrendingDown className="w-4 h-4" />
                    <span>-5% from yesterday</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Droplets className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 gradient-primary" />
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pest Activity</p>
                  <p className="text-3xl font-bold text-foreground mt-1">Low</p>
                  <div className="flex items-center gap-1 mt-2 text-success text-sm">
                    <Activity className="w-4 h-4" />
                    <span>2 detections today</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                  <Bug className="w-6 h-6 text-success" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-success" />
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Alerts</p>
                  <p className="text-3xl font-bold text-foreground mt-1">3</p>
                  <div className="flex items-center gap-1 mt-2 text-destructive text-sm">
                    <Zap className="w-4 h-4" />
                    <span>1 critical alert</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-destructive/20 flex items-center justify-center">
                  <Bell className="w-6 h-6 text-destructive" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-destructive" />
            </CardContent>
          </Card>
        </div>

        {/* Charts and Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Sensor Readings</CardTitle>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-muted-foreground">Temperature</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-muted-foreground">Humidity</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sensorData}>
                    <defs>
                      <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(38 92% 50%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(38 92% 50%)" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="humidGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(152 60% 35%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(152 60% 35%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(45 20% 88%)" />
                    <XAxis
                      dataKey="time"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "hsl(150 10% 45%)", fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "hsl(150 10% 45%)", fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(45 25% 96%)",
                        border: "1px solid hsl(45 20% 88%)",
                        borderRadius: "12px",
                        boxShadow: "0 4px 20px -4px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="temperature"
                      stroke="hsl(38 92% 50%)"
                      strokeWidth={2}
                      fill="url(#tempGradient)"
                    />
                    <Area
                      type="monotone"
                      dataKey="humidity"
                      stroke="hsl(152 60% 35%)"
                      strokeWidth={2}
                      fill="url(#humidGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Recent Alerts */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Alerts</CardTitle>
              <Link to="/alerts">
                <Button variant="ghost" size="sm" className="text-primary">
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        alert.type === "danger"
                          ? "bg-destructive"
                          : alert.type === "warning"
                          ? "bg-accent"
                          : "bg-primary"
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">{alert.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Link to="/sensors">
                <Button variant="outline">
                  <Thermometer className="w-4 h-4 mr-2" />
                  View Sensors
                </Button>
              </Link>
              <Link to="/pest-detection">
                <Button variant="outline">
                  <Bug className="w-4 h-4 mr-2" />
                  Check Pest Activity
                </Button>
              </Link>
              <Link to="/controls">
                <Button variant="outline">
                  <Zap className="w-4 h-4 mr-2" />
                  Device Controls
                </Button>
              </Link>
              <Link to="/alerts">
                <Button variant="outline">
                  <Bell className="w-4 h-4 mr-2" />
                  Manage Alerts
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
