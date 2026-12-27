"use client";
import Link from "next/link";
import { Calendar, MessageSquare, Building2, ArrowRight, Clock, Activity } from "lucide-react";
import { useGetBuyerRecentActivitiesQuery } from "@/src/redux/features/Buyer/buyers";
import { useAppSelector } from "@/src/redux/hooks";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";

const DashboardHome = () => {
  const { data: recentActivities, isLoading } = useGetBuyerRecentActivitiesQuery({});
  const user = useAppSelector(selectCurrentUser);

  const quickActions = [
    {
      title: "Schedule Viewing",
      description: "Book a time to view a property",
      icon: Calendar,
      path: "/buyer/schedule-viewing",
      gradient: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Request Info",
      description: "Get more information about a property",
      icon: MessageSquare,
      path: "/buyer/request-info",
      gradient: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      title: "My Bookings",
      description: "View your property bookings",
      icon: Building2,
      path: "/buyer/bookings",
      gradient: "from-haven-action to-haven-navy",
      bgColor: "bg-haven-deep/5",
      iconColor: "text-haven-navy",
    },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Welcome Section */}
      <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">

        <div className="relative z-10">
          <p className="text-white/95 text-sm font-medium mb-1">{getGreeting()}</p>
          <h1 className="text-3xl md:text-4xl font-sans font-bold mb-2">
            Welcome back, {user?.name?.split(" ")[0] || "User"}!
          </h1>
          <p className="text-white/95 max-w-xl">
            Manage your property viewings, information requests, and bookings all in one place.
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-sans font-bold text-haven-navy mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                href={action.path}
                className="group relative bg-white rounded-2xl border border-haven-navy/10 p-6 hover:shadow-lg hover:shadow-haven-navy/5 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${action.bgColor}`}>
                    <Icon className={`w-6 h-6 ${action.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-haven-navy mb-1 group-hover:text-haven-navy transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-haven-muted">
                      {action.description}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-haven-navy/30 group-hover:text-haven-navy group-hover:translate-x-1 transition-all" />
                </div>

                {/* Bottom gradient line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${action.gradient} rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl border border-haven-navy/10 overflow-hidden">
        <div className="p-6 border-b border-haven-navy/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-haven-deep/5 rounded-xl">
              <Activity className="w-5 h-5 text-haven-navy" />
            </div>
            <h2 className="text-xl font-sans font-bold text-haven-navy">Recent Activity</h2>
          </div>
          <span className="text-xs text-haven-muted bg-haven-deep/5 px-3 py-1 rounded-full">
            Last 30 days
          </span>
        </div>

        <div className="p-6">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-start gap-4 animate-pulse">
                  <div className="w-10 h-10 bg-haven-deep/10 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-haven-deep/10 rounded w-1/3" />
                    <div className="h-3 bg-haven-deep/5 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : recentActivities?.length > 0 ? (
            <div className="space-y-4">
              {recentActivities?.slice(0, 5).map(
                (activity: {
                  id: string;
                  action: string;
                  user: string;
                  timestamp: string;
                  details: string;
                }) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-4 p-4 bg-haven-mist rounded-xl hover:bg-haven-deep/5 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-haven-deep/10 flex items-center justify-center flex-shrink-0 group-hover:bg-haven-deep/20 transition-colors">
                      <div className="w-2.5 h-2.5 rounded-full bg-haven-action" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-semibold text-haven-navy truncate">
                            {activity.action}
                          </h3>
                          <p className="text-sm text-haven-muted mt-0.5 line-clamp-2">
                            {activity.details}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-haven-muted whitespace-nowrap">
                          <Clock className="w-3.5 h-3.5" />
                          {new Date(activity.timestamp).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-haven-deep/5 flex items-center justify-center mb-4">
                <Activity className="w-8 h-8 text-haven-navy/30" />
              </div>
              <p className="text-haven-muted font-medium">No recent activities</p>
              <p className="text-sm text-haven-navy/40 mt-1">
                Start by scheduling a viewing or requesting information
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
