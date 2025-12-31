import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bug,
  Camera,
  MapPin,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  TrendingUp,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const detectionData = [
  { day: "Mon", detections: 5 },
  { day: "Tue", detections: 8 },
  { day: "Wed", detections: 3 },
  { day: "Thu", detections: 12 },
  { day: "Fri", detections: 6 },
  { day: "Sat", detections: 2 },
  { day: "Sun", detections: 4 },
];

const pestTypes = [
  { name: "Aphids", value: 35, color: "hsl(152 60% 35%)" },
  { name: "Whiteflies", value: 25, color: "hsl(38 92% 50%)" },
  { name: "Caterpillars", value: 20, color: "hsl(0 72% 51%)" },
  { name: "Beetles", value: 15, color: "hsl(217 91% 60%)" },
  { name: "Others", value: 5, color: "hsl(150 10% 45%)" },
];

const recentDetections = [
  {
    id: 1,
    pest: "Aphid Colony",
    location: "Zone A - North Field",
    severity: "high",
    time: "10 min ago",
    status: "active",
  },
  {
    id: 2,
    pest: "Whitefly Infestation",
    location: "Zone C - Greenhouse",
    severity: "medium",
    time: "45 min ago",
    status: "monitoring",
  },
  {
    id: 3,
    pest: "Caterpillar Damage",
    location: "Zone B - South Field",
    severity: "low",
    time: "2 hours ago",
    status: "resolved",
  },
  {
    id: 4,
    pest: "Beetle Activity",
    location: "Zone A - North Field",
    severity: "medium",
    time: "3 hours ago",
    status: "active",
  },
];

const PestDetection = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Pest Detection</h1>
            <p className="text-muted-foreground mt-1">
              AI-powered pest monitoring and identification
            </p>
          </div>
          <Button variant="hero">
            <Camera className="w-4 h-4 mr-2" />
            Manual Scan
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Today's Detections</p>
                  <p className="text-3xl font-bold text-foreground mt-1">12</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                  <Bug className="w-6 h-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Threats</p>
                  <p className="text-3xl font-bold text-foreground mt-1">3</p>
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
                  <p className="text-sm text-muted-foreground">Resolved Today</p>
                  <p className="text-3xl font-bold text-foreground mt-1">8</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Detection Rate</p>
                  <p className="text-3xl font-bold text-foreground mt-1">98%</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Detection Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={detectionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(45 20% 88%)" />
                    <XAxis
                      dataKey="day"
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
                      }}
                    />
                    <Bar
                      dataKey="detections"
                      fill="hsl(152 60% 35%)"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pest Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pestTypes}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pestTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(45 25% 96%)",
                        border: "1px solid hsl(45 20% 88%)",
                        borderRadius: "12px",
                      }}
                      formatter={(value: number) => [`${value}%`, "Percentage"]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                {pestTypes.map((pest) => (
                  <div key={pest.name} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: pest.color }}
                    />
                    <span className="text-sm text-muted-foreground">{pest.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Detections */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Detections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentDetections.map((detection) => (
                <div
                  key={detection.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        detection.severity === "high"
                          ? "bg-destructive/20"
                          : detection.severity === "medium"
                          ? "bg-accent/20"
                          : "bg-success/20"
                      }`}
                    >
                      <Bug
                        className={`w-6 h-6 ${
                          detection.severity === "high"
                            ? "text-destructive"
                            : detection.severity === "medium"
                            ? "text-accent"
                            : "text-success"
                        }`}
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{detection.pest}</h4>
                      <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>{detection.location}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{detection.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      className={
                        detection.status === "active"
                          ? "bg-destructive/20 text-destructive border-destructive/30"
                          : detection.status === "monitoring"
                          ? "bg-accent/20 text-accent border-accent/30"
                          : "bg-success/20 text-success border-success/30"
                      }
                    >
                      {detection.status}
                    </Badge>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default PestDetection;
