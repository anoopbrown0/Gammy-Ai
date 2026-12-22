import React from "react";
import LucideIcon from "./LucideIcon";
import { Habit } from "../types";
import { TimeOfDayScene } from "./TimeOfDayScene";

interface MetricCardsProps {
  successRate: number;
  monthlyAchievement: number;
  habitScore: number;
  currentStreak: number;
  longestStreak: number;
  activeHabitsCount: number;
  isDark?: boolean;
  habits: Habit[];
  currentDay?: number;
}

export const MetricCards: React.FC<MetricCardsProps> = ({
  successRate,
  monthlyAchievement,
  habitScore,
  currentStreak,
  longestStreak,
  activeHabitsCount,
  isDark = false,
  habits = [],
  currentDay = 20,
}) => {
  // Today's success rate is calculated dynamically based on the selected currentDay (index = currentDay - 1)
  const todayIndex = currentDay - 1;
  const todayCompleted = habits.filter(h => h.days[todayIndex] === "completed").length;
  const todaySuccessRate = habits.length > 0 
    ? Math.round((todayCompleted / habits.length) * 100) 
    : 0;

  // Monthly success rate across all 31 days
  let totalMonthCompleted = 0;
  let totalMonthPossible = habits.length * 31;
  habits.forEach(h => {
    h.days.forEach(day => {
      if (day === "completed") {
        totalMonthCompleted++;
      }
    });
  });
  const monthlySuccessRate = totalMonthPossible > 0 
    ? Math.round((totalMonthCompleted / totalMonthPossible) * 100) 
    : 0;

  // Cleanly removed manual image/video upload & slideshow customization
  // Card 3 now renders a live time-of-day animated sky scene.

  // Concentric circular progress showing both Month and Today rates
  const ConcentricProgress: React.FC<{ outerPct: number; innerPct: number; outerColor: string; innerColor: string }> = ({
    outerPct,
    innerPct,
    outerColor,
    innerColor,
  }) => {
    // Outer ring (Month)
    const outerRadius = 15;
    const outerCircumference = outerRadius * 2 * Math.PI;
    const outerStrokeDashoffset = outerCircumference - (Math.min(outerPct, 100) / 100) * outerCircumference;

    // Inner ring (Today)
    const innerRadius = 10;
    const innerCircumference = innerRadius * 2 * Math.PI;
    const innerStrokeDashoffset = innerCircumference - (Math.min(innerPct, 100) / 100) * innerCircumference;

    return (
      <div className="relative flex items-center justify-center select-none w-10 h-10 sm:w-12 sm:h-12 shrink-0">
        <svg className="transform -rotate-90 w-10 h-10 sm:w-12 sm:h-12" viewBox="0 0 36 36">
          {/* Outer Track */}
          <circle
            className={isDark ? "text-slate-800/40" : "text-slate-100"}
            strokeWidth={3}
            stroke="currentColor"
            fill="transparent"
            r={outerRadius}
            cx={18}
            cy={18}
          />
          {/* Outer Progress (Month) */}
          <circle
            strokeWidth={3}
            strokeDasharray={outerCircumference}
            strokeDashoffset={outerStrokeDashoffset}
            strokeLinecap="round"
            stroke={outerColor}
            fill="transparent"
            r={outerRadius}
            cx={18}
            cy={18}
            className="transition-all duration-500 ease-out"
          />
          {/* Inner Track */}
          <circle
            className={isDark ? "text-slate-800/40" : "text-slate-100"}
            strokeWidth={3}
            stroke="currentColor"
            fill="transparent"
            r={innerRadius}
            cx={18}
            cy={18}
          />
          {/* Inner Progress (Today) */}
          <circle
            strokeWidth={3}
            strokeDasharray={innerCircumference}
            strokeDashoffset={innerStrokeDashoffset}
            strokeLinecap="round"
            stroke={innerColor}
            fill="transparent"
            r={innerRadius}
            cx={18}
            cy={18}
            className="transition-all duration-500 ease-out"
          />
        </svg>
      </div>
    );
  };

  // Helper to color monthly calendar activity cells based on average daily completion rate
  const getCellColor = (dayIdx: number) => {
    const completed = habits.filter(h => h.days[dayIdx] === "completed").length;
    const activeHabits = habits.filter(h => h.days[dayIdx] !== "locked").length;
    
    if (activeHabits === 0) {
      return isDark ? "bg-slate-900/40 border-slate-800/50" : "bg-slate-50 border-slate-200/20";
    }
    
    const rate = completed / activeHabits;
    if (rate === 0) {
      return isDark ? "bg-slate-800/40 border-slate-700/30" : "bg-slate-100/60 border-slate-200/40";
    } else if (rate <= 0.35) {
      return isDark ? "bg-purple-950/40 border-purple-900/25 text-purple-400" : "bg-purple-50 border-purple-100 text-purple-600";
    } else if (rate <= 0.7) {
      return isDark ? "bg-purple-850/40 border-purple-700/25 text-purple-300" : "bg-purple-200/80 border-purple-300/60 text-purple-700";
    } else {
      return isDark ? "bg-purple-600/60 border-purple-500/30 text-white shadow-[0_0_8px_rgba(139,92,246,0.15)]" : "bg-purple-500 border-purple-600 text-white";
    }
  };

  // SVG circular progress component with responsive sizes
  const CircularProgress: React.FC<{ percentage: number; color: string }> = ({
    percentage,
    color,
  }) => {
    const radius = 15;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="relative flex items-center justify-center select-none w-8 h-8 sm:w-10 sm:h-10 shrink-0">
        <svg className="transform -rotate-90 w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 36 36">
          <circle
            className={isDark ? "text-slate-800/60" : "text-slate-100"}
            strokeWidth={3.5}
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx={18}
            cy={18}
          />
          <circle
            strokeWidth={3.5}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            stroke={color}
            fill="transparent"
            r={radius}
            cx={18}
            cy={18}
            className="transition-all duration-500 ease-out"
          />
        </svg>
      </div>
    );
  };

  // Clean minimal card surface styling
  const cardBgClass = isDark
    ? "bg-[#131823] border border-slate-800 shadow-sm text-slate-100 transition-colors"
    : "bg-white border border-slate-200 shadow-sm text-slate-900 transition-colors";

  return (
    <div 
      id="sabit-metrics-container"
      className="relative mb-6 transition-all duration-300"
    >
      <div 
        id="sabit-metrics-grid"
        className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 items-stretch"
      >
        {/* CARD 1: Success Analytic */}
        <div 
          className={`col-span-1 rounded-2xl p-2.5 sm:p-4 md:p-5 border transition-all duration-300 flex flex-col justify-between min-h-[75px] sm:min-h-[140px] md:h-[160px] group/card ${cardBgClass}`}
        >
          {/* Mobile view: Monthly Success Rate */}
          <div className="flex sm:hidden flex-col justify-between h-full py-0.5 min-w-0">
            <div className="flex items-center gap-1 min-w-0">
              <div className={`p-1 rounded-md shrink-0 ${isDark ? "bg-emerald-950/80 text-emerald-400 border border-emerald-800/50" : "bg-emerald-50 text-emerald-600 border border-emerald-100"}`}>
                <LucideIcon name="TrendingUp" size={11} strokeWidth={2.4} />
              </div>
              <span className={`text-[9px] font-black uppercase tracking-wider truncate ${isDark ? "text-white" : "text-slate-950"}`}>
                Success Analytic
              </span>
            </div>
            <div className="text-xl font-black tracking-tight text-emerald-600 dark:text-emerald-400 mt-1">
              {monthlySuccessRate}%
            </div>
            <span className="text-[9px] text-slate-700 dark:text-slate-200 font-bold truncate">Monthly Rate</span>
          </div>

          {/* Desktop view: Full breakdown focusing on full month */}
          <div className="hidden sm:flex flex-col justify-between h-full min-w-0">
            <div className="flex items-center justify-between gap-1 mb-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <div className={`p-1 rounded-md shrink-0 ${isDark ? "bg-emerald-950/80 text-emerald-400 border border-emerald-800/50" : "bg-emerald-50 text-emerald-600 border border-emerald-100"}`}>
                  <LucideIcon name="TrendingUp" size={12} strokeWidth={2.4} />
                </div>
                <span className={`text-[11px] font-black uppercase tracking-wider truncate ${isDark ? "text-white" : "text-slate-950"}`}>
                  Success Analytic
                </span>
              </div>
              <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-full leading-none shrink-0 ${
                isDark ? "text-emerald-300 bg-emerald-950/90 border border-emerald-700/60" : "text-emerald-800 bg-emerald-100 border border-emerald-300"
              }`}>
                Full Month
              </span>
            </div>

            <div className="flex items-center justify-between gap-1.5 my-1">
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <div className="flex items-baseline gap-1">
                  <h3 className={`text-2xl font-black tracking-tight leading-none ${isDark ? "text-emerald-400" : "text-emerald-600"}`}>
                    {monthlySuccessRate}%
                  </h3>
                  <span className="text-[10px] text-slate-700 dark:text-slate-200 font-bold truncate">31-Day Rate</span>
                </div>

                <div className="flex items-center justify-between gap-1 text-[10px] font-bold text-slate-800 dark:text-slate-200">
                  <span>{totalMonthCompleted} / {totalMonthPossible} ticks</span>
                </div>
              </div>

              <div className="shrink-0 flex items-center justify-center pl-0.5">
                <CircularProgress percentage={monthlySuccessRate} color="#10B981" />
              </div>
            </div>

            <div className="flex items-center gap-1 text-[9px] text-slate-700 dark:text-slate-300 font-bold pt-1 border-t border-slate-500/20">
              <LucideIcon name="Calendar" size={10} className="text-emerald-500" strokeWidth={2.4} />
              <span>Full month completion index</span>
            </div>
          </div>
        </div>

        {/* CARD 2: Today's Achievement */}
        <div 
          className={`col-span-1 rounded-2xl p-2.5 sm:p-4 md:p-5 border transition-all duration-300 flex flex-col justify-between min-h-[75px] sm:min-h-[140px] md:h-[160px] group/card ${cardBgClass}`}
        >
          {/* Mobile view: Focus specifically on Today */}
          <div className="flex sm:hidden flex-col justify-between h-full py-0.5 min-w-0">
            <div className="flex items-center gap-1 min-w-0">
              <div className={`p-1 rounded-md shrink-0 ${isDark ? "bg-purple-950/80 text-purple-300 border border-purple-800/50" : "bg-purple-50 text-purple-600 border border-purple-100"}`}>
                <LucideIcon name="Award" size={11} strokeWidth={2.4} />
              </div>
              <span className={`text-[9px] font-black uppercase tracking-wider truncate ${isDark ? "text-white" : "text-slate-950"}`}>
                Achievement
              </span>
            </div>
            <div className="text-xl font-black tracking-tight text-purple-600 dark:text-purple-300 mt-1">
              {todaySuccessRate}%
            </div>
            <span className="text-[9px] text-slate-700 dark:text-slate-200 font-bold truncate">Today's Focus</span>
          </div>

          {/* Desktop view: Focused specifically on Today's achievements */}
          <div className="hidden sm:flex flex-col justify-between h-full min-w-0">
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1 min-w-0">
                  <div className={`p-1 rounded-md shrink-0 ${isDark ? "bg-purple-950/80 text-purple-300 border border-purple-800/50" : "bg-purple-50 text-purple-600 border border-purple-100"}`}>
                    <LucideIcon name="Award" size={12} strokeWidth={2.4} />
                  </div>
                  <span className={`text-[11px] font-black uppercase tracking-wider truncate ${isDark ? "text-white" : "text-slate-950"}`}>
                    Achievement
                  </span>
                </div>
                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-full leading-none shrink-0 ${
                  isDark ? "text-purple-300 bg-purple-950/90 border border-purple-700/60" : "text-purple-800 bg-purple-100 border border-purple-300"
                }`}>
                  Today
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 mt-0.5">
                <h3 className={`text-2xl font-black tracking-tight leading-none ${isDark ? "text-purple-300" : "text-purple-700"}`}>
                  {todaySuccessRate}%
                </h3>
                <span className="text-[10px] text-slate-700 dark:text-slate-200 font-bold truncate">{todayCompleted} of {habits.length} Done</span>
              </div>
            </div>

            {/* Today's Achievement Progress Bar */}
            <div className="mt-1.5 pt-1.5 border-t border-slate-500/20 flex flex-col gap-1">
              <div className="flex items-center justify-between text-[9px] font-bold text-slate-800 dark:text-slate-200">
                <span>Today's Target</span>
                <span className="font-black text-purple-600 dark:text-purple-300">{todayCompleted}/{habits.length} Habits</span>
              </div>
              <div className="w-full bg-slate-300 dark:bg-slate-700 h-2 rounded-full overflow-hidden p-0.5">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(0, todaySuccessRate))}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* CARD 3: Live Time-of-Day Animated Scene */}
        <TimeOfDayScene isDark={isDark} />
      </div>
    </div>
  );
};

export default MetricCards;
