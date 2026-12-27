/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import {
  Building2,
  Calendar,
  MessageSquare,
  Eye,
  TrendingUp,
  Activity,
  BarChart3,
  Clock,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  useGetDashboardStatsQuery,
  useGetRecentActivitiesQuery,
  useGetTopPropertiesViewQuery,
} from "@/src/redux/features/Admin/Dashboard/dashboardApi";
import { useAppSelector } from "@/src/redux/hooks";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";

const Dashboard = () => {
  const user = useAppSelector(selectCurrentUser);
  const {
    data: dashboardStats,
    isLoading: statsLoading,
    isError: statsError,
  } = useGetDashboardStatsQuery({});
  const {
    data: recentActivity,
    isLoading: activityLoading,
    isError: activityError,
  } = useGetRecentActivitiesQuery({});
  const {
    data: topProperties,
    isLoading: propertiesLoading,
    isError: propertiesError,
  } = useGetTopPropertiesViewQuery({});

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  // Handle loading states
  if (statsLoading || activityLoading || propertiesLoading) {
    return (
      <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
        {/* Welcome Section Skeleton */}
        <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-white/20 rounded w-32" />
            <div className="h-10 bg-white/20 rounded w-64" />
            <div className="h-4 bg-white/10 rounded w-96" />
          </div>
        </div>

        {/* Stats Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-haven-navy/10 animate-pulse">
              <div className="flex items-center justify-between">
                <div className="space-y-3 flex-1">
                  <div className="h-4 bg-haven-deep/10 rounded w-24" />
                  <div className="h-8 bg-haven-deep/10 rounded w-16" />
                </div>
                <div className="w-14 h-14 bg-haven-deep/10 rounded-2xl" />
              </div>
            </div>
          ))}
        </div>

        {/* Loading indicator */}
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-haven-navy animate-spin" />
          <span className="ml-3 text-haven-muted">Loading dashboard data...</span>
        </div>
      </div>
    );
  }

  // Handle error states
  if (statsError || activityError || propertiesError) {
    return (
      <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
        {/* Welcome Section */}
        <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">
          <h1 className="text-3xl md:text-4xl font-sans font-bold">Dashboard</h1>
          <p className="text-white/95 mt-2">Haven Estate Admin Panel</p>
        </div>

        {/* Error State */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-red-700 mb-2">Error Loading Data</h3>
          <p className="text-red-600">
            Unable to load dashboard data. Please try refreshing the page.
          </p>
        </div>
      </div>
    );
  }

  // Stats data
  const stats = [
    {
      title: "Total Properties",
      value: dashboardStats?.totalProperties || 0,
      icon: Building2,
      trend: "+12%",
      trendUp: true,
      gradient: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Scheduled Viewings",
      value: dashboardStats?.totalScheduleViewings || 0,
      icon: Calendar,
      trend: "+8%",
      trendUp: true,
      gradient: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      title: "Info Requests",
      value: dashboardStats?.totalInfoRequests || 0,
      icon: MessageSquare,
      trend: "+15%",
      trendUp: true,
      gradient: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50",
      iconColor: "text-amber-600",
    },
    {
      title: "Total Impressions",
      value: dashboardStats?.totalImpressions || 0,
      icon: Eye,
      trend: "+25%",
      trendUp: true,
      gradient: "from-haven-action to-haven-navy",
      bgColor: "bg-haven-deep/5",
      iconColor: "text-haven-navy",
    },
  ];

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Welcome Section */}
      <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-white/95 text-sm font-medium mb-1">{getGreeting()}</p>
            <h1 className="text-3xl md:text-4xl font-sans font-bold mb-2">
              Welcome back, {user?.name?.split(" ")[0] || "Admin"}!
            </h1>
            <p className="text-white/95 max-w-xl">
              Here&apos;s what&apos;s happening with your properties today.
            </p>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
            <BarChart3 className="w-5 h-5 text-white/80" />
            <div>
              <p className="text-xs text-white/90">Today&apos;s Date</p>
              <p className="text-sm font-semibold text-white">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 border border-haven-navy/10 hover:shadow-lg hover:shadow-haven-navy/5 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-haven-muted font-medium mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-haven-navy">
                    {typeof stat.value === "number" && stat.value >= 1000
                      ? `${(stat.value / 1000).toFixed(1)}k`
                      : stat.value}
                  </p>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className={`w-4 h-4 ${stat.trendUp ? "text-green-500" : "text-red-500"}`} />
                    <span className={`text-sm font-medium ${stat.trendUp ? "text-green-500" : "text-red-500"}`}>
                      {stat.trend}
                    </span>
                    <span className="text-xs text-haven-navy/40">vs last month</span>
                  </div>
                </div>
                <div className={`p-4 rounded-2xl ${stat.bgColor}`}>
                  <Icon className={`w-7 h-7 ${stat.iconColor}`} />
                </div>
              </div>

              {/* Bottom gradient line */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
            </div>
          );
        })}
      </div>

      {/* Two-column layout for Top Properties and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="border border-haven-navy/10 bg-white rounded-2xl overflow-hidden shadow-none">
          <CardHeader className="border-b border-haven-navy/10 bg-haven-mist">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-haven-deep/10 rounded-xl">
                <Activity className="w-5 h-5 text-haven-navy" />
              </div>
              <CardTitle className="text-xl font-sans text-haven-navy">
                Recent Activity
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {recentActivity?.slice(0, 5).map((activity: any) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 p-4 bg-haven-mist rounded-xl hover:bg-haven-deep/5 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-haven-deep/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-haven-action" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-haven-navy">
                          {activity.action}
                        </p>
                        <p className="text-sm text-haven-muted mt-0.5 line-clamp-1">
                          {activity.details}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs font-medium text-haven-muted">{activity.user}</p>
                        <div className="flex items-center gap-1 text-xs text-haven-navy/40 mt-0.5">
                          <Clock className="w-3 h-3" />
                          {new Date(activity.timestamp).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {(!recentActivity || recentActivity.length === 0) && (
                <div className="text-center py-8 text-haven-muted">
                  No recent activity
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Top Properties by Views */}
        <Card className="border border-haven-navy/10 bg-white rounded-2xl overflow-hidden shadow-none">
          <CardHeader className="border-b border-haven-navy/10 bg-haven-mist">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-haven-deep/10 rounded-xl">
                <Eye className="w-5 h-5 text-haven-navy" />
              </div>
              <CardTitle className="text-xl font-sans text-haven-navy">
                Top Properties by Views
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {topProperties?.slice(0, 5).map((property: any, index: number) => (
                <div
                  key={property._id}
                  className="flex items-center gap-4 p-3 bg-haven-mist rounded-xl hover:bg-haven-deep/5 transition-colors"
                >
                  <div className="relative">
                    <Image
                      src={property.image || "/cta.jpg"}
                      alt={property.title}
                      className="w-16 h-16 rounded-xl object-cover"
                      width={64}
                      height={64}
                    />
                    <div className="absolute -top-2 -left-2 w-6 h-6 bg-haven-action rounded-lg flex items-center justify-center text-white text-xs font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-haven-navy truncate">
                      {property.title}
                    </p>
                    <p className="text-sm text-haven-muted truncate">
                      {property.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-haven-navy">
                      <Eye className="w-4 h-4 text-haven-muted" />
                      <p className="text-xl font-bold">
                        {property.numberOfViews || 0}
                      </p>
                    </div>
                    <p className="text-xs text-haven-muted">views</p>
                  </div>
                </div>
              ))}
              {(!topProperties || topProperties.length === 0) && (
                <div className="text-center py-8 text-haven-muted">
                  No properties data
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
