import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Trophy, TrendingUp, Award, Star } from "lucide-react";
import { Progress } from "../components/ui/progress";
import { Link } from "react-router";
import { toast } from "sonner";

type ActivityStatus = "approved" | "pending" | "rejected";

type PerformanceResponse = {
  totalScore: number;
  averageScore: number;
  highestScore: number;
  categoryPerformance: Array<{
    category: string;
    score: number;
    activities?: number;
  }>;
  activityScores: Array<{
    _id: string;
    title: string;
    category: string;
    activity_date: string;
    score: number;
    auditorComments?: string;
  }>;
  insights: {
    title: string;
    message: string;
  };
  totalContribution: string;
};

export function ScoreEvaluationPage() {
  const [performance, setPerformance] = useState<PerformanceResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPerformance = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please login to view your performance.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("https://greenhouse-backend-kvyr.onrender.com/api/activity/performance", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Failed to load performance data.");
        }

        setPerformance(data);
      } catch (err: any) {
        console.error("Performance fetch error:", err);
        setError(err.message || "Unable to load performance data.");
      } finally {
        setLoading(false);
      }
    };

    fetchPerformance();
  }, []);

  const totalScore = performance?.totalScore ?? 0;
  const averageScore = performance?.averageScore ?? 0;
  const highestScore = performance?.highestScore ?? 0;
  const categoryPerformance = performance?.categoryPerformance ?? [];
  const activityScores = performance?.activityScores ?? [];
  const insights = performance?.insights;
  const totalContribution = performance?.totalContribution ?? "0 approved activities contributing to campus sustainability";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900">Scores & Evaluation</h1>
        <p className="text-sm text-gray-600 mt-1">Track your performance and activity scores</p>
      </div>

      {loading && (
        <Card className="bg-white">
          <CardContent className="text-center py-12 text-gray-600">Loading performance data...</CardContent>
        </Card>
      )}

      {error && !loading && (
        <Card className="bg-red-50 border border-red-200">
          <CardContent className="text-center py-8 text-red-700">{error}</CardContent>
        </Card>
      )}

      {!loading && !error && (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-gradient-to-br from-[#388E3C] to-[#2E7D32] text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-100">Total Score</p>
                    <p className="text-4xl mt-2">{totalScore}</p>
                  </div>
                  <div className="h-14 w-14 rounded-full bg-white/20 flex items-center justify-center">
                    <Trophy className="h-7 w-7" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Average Score</p>
                    <p className="text-4xl mt-2 text-gray-900">{averageScore}</p>
                  </div>
                  <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center">
                    <TrendingUp className="h-7 w-7 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Highest Score</p>
                    <p className="text-4xl mt-2 text-gray-900">{highestScore}</p>
                  </div>
                  <div className="h-14 w-14 rounded-full bg-orange-100 flex items-center justify-center">
                    <Star className="h-7 w-7 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Category-wise Performance</CardTitle>
            </CardHeader>
            <CardContent>
              {categoryPerformance.length === 0 ? (
                <p className="text-sm text-gray-500">No category performance data available yet.</p>
              ) : (
                <div className="space-y-4">
                  {categoryPerformance.map((category) => {
                    const percentage = Math.min(Math.max(category.score, 0), 100);
                    return (
                      <div key={category.category} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-900">{category.category}</p>
                            <p className="text-xs text-gray-500">{category.activities ?? 0} activities</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg text-[#388E3C]">{category.score}</p>
                            <p className="text-xs text-gray-500">avg score</p>
                          </div>
                        </div>
                        <Progress value={percentage} className="h-2" />
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#388E3C]" />
                Activity-wise Scores
              </CardTitle>
            </CardHeader>
            <CardContent>
              {activityScores.length === 0 ? (
                <div className="text-center py-12">
                  <Award className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No activity scores available yet.</p>
                  <p className="text-sm text-gray-400 mt-1">Wait for your activities to be evaluated.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {activityScores.map((activity) => (
                    <Link
                      key={activity._id}
                      to={`/dashboard/activity/${activity._id}`}
                      className="block p-4 rounded-lg border border-gray-200 hover:border-[#388E3C] hover:shadow-md transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="text-gray-900">{activity.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-gray-500">{activity.category}</span>
                            <span className="text-xs text-gray-400">•</span>
                            <span className="text-xs text-gray-500">{new Date(activity.activity_date).toLocaleDateString()}</span>
                          </div>
                          {activity.auditorComments && (
                            <p className="text-sm text-gray-600 mt-2 italic">"{activity.auditorComments}"</p>
                          )}
                        </div>
                        <div className="text-center ml-4">
                          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-[#388E3C] to-[#2E7D32] flex items-center justify-center text-white">
                            <div>
                              <p className="text-2xl">{activity.score}</p>
                            </div>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Score</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-[#388E3C]">
            <CardHeader>
              <CardTitle>Performance Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="h-4 w-4 text-[#388E3C]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">{insights?.title ?? "Performance Overview"}</p>
                    <p className="text-sm text-gray-600">{insights?.message ?? "Your performance summary is being calculated."}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Trophy className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">Total Contribution</p>
                    <p className="text-sm text-gray-600">{totalContribution}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
