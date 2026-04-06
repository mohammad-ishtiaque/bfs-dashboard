import React from 'react';
import StatisticCard from '../../components/charts/StatisticCard';
import Reports from '../report/Reports';
import { useNavigate } from 'react-router-dom';
import { useGetDashboardQuery } from '../../RTK/dashboard/dashboardApi';


const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: dashboardData } = useGetDashboardQuery();
  return (
    <div className="">
      <h1 className="text-2xl font-bold py-4">Overview</h1>

      {/* Overview Statistic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
        <StatisticCard label="Total Users" value={dashboardData?.data?.stats?.totalUsers?.toLocaleString() || 0} />
        <StatisticCard label="Active Users" value={dashboardData?.data?.stats?.activeUsers?.toLocaleString() || 0} />
        <StatisticCard label="Total Posts" value={dashboardData?.data?.stats?.totalPosts?.toLocaleString() || 0} />
      </div>

      {/* Recent Reports */}
      <div className='flex justify-between items-center mb-3'>
        <h2 className="text-xl font-bold">Recent Reports</h2>
        <button className='flex items-center gap-2 text-[#09BDC1] cursor-pointer hover:underline' onClick={() => navigate('/report')}>
          View All
        </button>
      </div>
      <Reports limit={6} />
    </div>
  );
};

export default DashboardPage;
