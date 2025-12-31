import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Leaf,
  MapPin,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const temperatureData = [
  { time: "00:00", value: 22, min: 18, max: 26 },
  { time: "03:00", value: 20, min: 16, max: 24 },
  { time: "06:00", value: 19, min: 15, max: 23 },
  { time: "09:00", value: 24, min: 20, max: 28 },
  { time: "12:00", value: 28, min: 24, max: 32 },
  { time: "15:00", value: 27, min: 23, max: 31 },
  { time: "18:00", value: 25, min: 21, max: 29 },
  { time: "21:00", value: 23, min: 19, max: 27 },
];

const humidityData = [
  { time: "00:00", value: 65 },
  { time: "03:00", value: 70 },
  { time: "06:00", value: 75 },
  { time: "09:00", value: 60 },
  { time: "12:00", value: 55 },
  { time: "15:00", value: 50 },
  { time: "18:00", value: 58 },
  { time: "21:00", value: 62 },
];

const sensors = [
  { id: 1, name: "Zone A - North Field", status: "online", temp: 25, humidity: 60, light: 850 },
  { id: 2, name: "Zone B - South Field", status: "online", temp: 27, humidity: 55, light: 920 },
  { id: 3, name: "Zone C - Greenhouse", status: "warning", temp: 32, humidity: 80, light: 600 },
  { id: 4, name: "Zone D - Storage", status: "online", temp: 18, humidity: 45, light: 100 },
];

const Sensors = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Sensor Data</h1>
          <p className="text-muted-foreground mt-1">
            Real-time monitoring of all your IoT sensors
          </p>
        </div>

        {/* Sensor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {sensors.map((sensor) => (
            <Card key={sensor.id} className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">{sensor.name}</span>
                  </div>
                  <Badge
                    variant={sensor.status === "online" ? "default" : "secondary"}
                    className={
                      sensor.status === "online"
                        ? "bg-success/20 text-success border-success/30"
                        : "bg-accent/20 text-accent border-accent/30"
                    }
                  >
                    {sensor.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <Thermometer className="w-5 h-5 text-accent mx-auto mb-1" />
                    <p className="text-lg font-bold text-foreground">{sensor.temp}°</p>
                    <p className="text-xs text-muted-foreground">Temp</p>
                  </div>
                  <div className="text-center">
                    <Droplets className="w-5 h-5 text-primary mx-auto mb-1" />
                    <p className="text-lg font-bold text-foreground">{sensor.humidity}%</p>
                    <p className="text-xs text-muted-foreground">Humidity</p>
                  </div>
                  <div className="text-center">
                    <Sun className="w-5 h-5 text-warning mx-auto mb-1" />
                    <p className="text-lg font-bold text-foreground">{sensor.light}</p>
                    <p className="text-xs text-muted-foreground">Lux</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <Tabs defaultValue="temperature" className="space-y-6">
          <TabsList className="bg-muted/50 p-1">
            <TabsTrigger value="temperature" className="data-[state=active]:bg-background">
              <Thermometer className="w-4 h-4 mr-2" />
              Temperature
            </TabsTrigger>
            <TabsTrigger value="humidity" className="data-[state=active]:bg-background">
              <Droplets className="w-4 h-4 mr-2" />
              Humidity
            </TabsTrigger>
            <TabsTrigger value="soil" className="data-[state=active]:bg-background">
              <Leaf className="w-4 h-4 mr-2" />
              Soil Moisture
            </TabsTrigger>
            <TabsTrigger value="wind" className="data-[state=active]:bg-background">
              <Wind className="w-4 h-4 mr-2" />
              Wind Speed
            </TabsTrigger>
          </TabsList>

          <TabsContent value="temperature">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Thermometer className="w-5 h-5 text-accent" />
                  Temperature Trends (24h)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={temperatureData}>
                      <defs>
                        <linearGradient id="tempAreaGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(38 92% 50%)" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="hsl(38 92% 50%)" stopOpacity={0} />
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
                        domain={[10, 40]}
                        tickFormatter={(value) => `${value}°C`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(45 25% 96%)",
                          border: "1px solid hsl(45 20% 88%)",
                          borderRadius: "12px",
                        }}
                        formatter={(value: number) => [`${value}°C`, "Temperature"]}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="hsl(38 92% 50%)"
                        strokeWidth={3}
                        fill="url(#tempAreaGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="humidity">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-primary" />
                  Humidity Trends (24h)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={humidityData}>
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
                        domain={[0, 100]}
                        tickFormatter={(value) => `${value}%`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(45 25% 96%)",
                          border: "1px solid hsl(45 20% 88%)",
                          borderRadius: "12px",
                        }}
                        formatter={(value: number) => [`${value}%`, "Humidity"]}
                      />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="hsl(152 60% 35%)"
                        strokeWidth={3}
                        dot={{ fill: "hsl(152 60% 35%)", strokeWidth: 0, r: 4 }}
                        activeDot={{ r: 6, strokeWidth: 0 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="soil">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-success" />
                  Soil Moisture Levels
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {sensors.map((sensor) => (
                    <div key={sensor.id} className="p-4 rounded-xl bg-muted/50">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-medium text-foreground">{sensor.name}</span>
                        <span className="text-lg font-bold text-primary">
                          {Math.floor(Math.random() * 30) + 40}%
                        </span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full gradient-primary rounded-full transition-all duration-500"
                          style={{ width: `${Math.floor(Math.random() * 30) + 40}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="wind">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wind className="w-5 h-5 text-muted-foreground" />
                  Wind Speed Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Wind className="w-16 h-16 text-muted-foreground mx-auto mb-4 animate-pulse" />
                  <p className="text-2xl font-bold text-foreground">12 km/h</p>
                  <p className="text-muted-foreground">Current wind speed</p>
                  <p className="text-sm text-muted-foreground mt-2">Direction: North-East</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Sensors;
