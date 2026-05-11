import React, { useState, useEffect } from 'react';
import adminService from '../../services/admin.service';
import toast from 'react-hot-toast';

const AdminHome = () => {
  const [stats, setStats] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [statsData, txData] = await Promise.all([
          adminService.getDashboardStats().catch(() => null),
          adminService.getDonations().catch(() => [])
        ]);
        setStats(statsData);
        setTransactions(Array.isArray(txData) ? txData.slice(0, 5) : []);
      } catch (error) {
        toast.error('فشل جلب بيانات لوحة التحكم');
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center min-h-[60vh]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Dashboard Headline */}
      <div className="mb-12">
        <h3 className="font-display-lg text-display-lg text-primary mb-2">لوحة التحكم الرئيسية</h3>
        <p className="font-body-lg text-on-surface-variant max-w-2xl">متابعة الأداء الحي للمنصة والنشاطات الخيرية الجارية عبر جميع القطاعات.</p>
      </div>

      {/* KPI Row: Bento Grid Style */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {/* Stat Card 1 */}
        <div className="bg-surface/80 backdrop-blur-xl p-8 rounded-3xl border border-outline-variant/30 shadow-sm group hover:-translate-y-1 transition-all">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-primary-fixed rounded-2xl text-primary">
              <span className="material-symbols-outlined">account_balance_wallet</span>
            </div>
            <span className="flex items-center text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-sm font-bold">
              +8%
              <span className="material-symbols-outlined text-sm mr-1">trending_up</span>
            </span>
          </div>
          <p className="font-headline-sm text-sm text-on-surface-variant opacity-80 mb-1">إجمالي التبرعات</p>
          <h4 className="font-display-xl text-[40px] text-primary">{stats?.totalDonations ? (stats.totalDonations / 1000).toFixed(1) + 'k' : '1.5M'} <span className="text-headline-sm">ر.س</span></h4>
        </div>

        {/* Stat Card 2 */}
        <div className="bg-surface/80 backdrop-blur-xl p-8 rounded-3xl border border-outline-variant/30 shadow-sm group hover:-translate-y-1 transition-all">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-secondary-fixed rounded-2xl text-secondary">
              <span className="material-symbols-outlined">group</span>
            </div>
            <span className="flex items-center text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-sm font-bold">
              +12%
              <span className="material-symbols-outlined text-sm mr-1">trending_up</span>
            </span>
          </div>
          <p className="font-headline-sm text-sm text-on-surface-variant opacity-80 mb-1">المستخدمين النشطين</p>
          <h4 className="font-display-xl text-[40px] text-secondary">{stats?.activeUsers !== undefined ? stats.activeUsers.toLocaleString() : '12,400'}</h4>
        </div>

        {/* Stat Card 3 (Urgent) */}
        <div className="bg-error-container/10 backdrop-blur-xl p-8 rounded-3xl border border-error/20 shadow-sm group hover:-translate-y-1 transition-all">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-error-container text-on-error-container rounded-2xl animate-pulse">
              <span className="material-symbols-outlined">priority_high</span>
            </div>
            <span className="flex items-center text-error font-bold">عاجل</span>
          </div>
          <p className="font-headline-sm text-sm text-on-error-container opacity-80 mb-1">الطلبات المعلقة</p>
          <h4 className="font-display-xl text-[40px] text-error">{stats?.pendingRequests !== undefined ? stats.pendingRequests : '45'}</h4>
        </div>
      </div>

      {/* Middle Section: Chart */}
      <div className="bg-surface/80 backdrop-blur-xl p-8 rounded-3xl border border-outline-variant/30 shadow-sm mb-12">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h4 className="font-headline-sm text-headline-sm text-on-surface mb-1">اتجاهات التبرعات الشهرية</h4>
            <p className="text-on-surface-variant text-sm">مقارنة الأداء المالي خلال الـ 6 أشهر الماضية</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg bg-surface-container-high text-sm font-bold text-on-surface hover:bg-surface-container-highest transition-colors">سنوي</button>
            <button className="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-bold shadow-md hover:opacity-90 transition-opacity">شهري</button>
          </div>
        </div>
        
        {/* Simulated Chart */}
        <div className="relative h-80 w-full flex items-end justify-between px-4 overflow-hidden">
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="border-b border-outline w-full h-0"></div>
            ))}
          </div>
          
          <ChartBar height="h-48" progress="h-32" label="يناير" />
          <ChartBar height="h-64" progress="h-40" label="فبراير" />
          <ChartBar height="h-52" progress="h-48" label="مارس" />
          <ChartBar height="h-80" progress="h-72" label="أبريل" />
          <ChartBar height="h-44" progress="h-36" label="مايو" />
          <ChartBar height="h-72" progress="h-64" label="يونيو" />
        </div>
      </div>

      {/* Bottom Section: Transactions Table */}
      <div className="bg-surface/80 backdrop-blur-xl rounded-3xl border border-outline-variant/30 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-outline-variant flex justify-between items-center">
          <h4 className="font-headline-sm text-headline-sm">أحدث المعاملات</h4>
          <button className="text-primary font-bold hover:underline">عرض الكل</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead className="bg-surface-container-low text-on-surface-variant">
              <tr>
                <th className="px-8 py-4 font-bold text-sm">رقم المعاملة</th>
                <th className="px-8 py-4 font-bold text-sm">المتبرع</th>
                <th className="px-8 py-4 font-bold text-sm">المبلغ</th>
                <th className="px-8 py-4 font-bold text-sm">الحالة</th>
                <th className="px-8 py-4 font-bold text-sm">التاريخ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {transactions.length > 0 ? (
                transactions.map((tx, idx) => (
                  <TransactionRow 
                    key={tx.id || idx}
                    id={`#TRX-${tx.id || 99000 + idx}`} 
                    name={tx.donorName || tx.userName || 'فاعل خير'} 
                    initial={(tx.donorName || tx.userName || 'ف').charAt(0)} 
                    amount={`${tx.amount} ر.س`} 
                    status={tx.status || 'مكتملة'} 
                    time={tx.date || tx.createdAt ? new Date(tx.date || tx.createdAt).toLocaleDateString('ar-SA') : 'منذ فترة'} 
                    color="bg-primary-fixed text-primary" 
                  />
                ))
              ) : (
                <>
                  <TransactionRow id="#TRX-99021" name="أحمد الشمري" initial="أ" amount="4,500 ر.س" status="مكتملة" time="منذ ساعتين" color="bg-primary-fixed text-primary" />
                  <TransactionRow id="#TRX-99022" name="سارة القحطاني" initial="س" amount="12,000 ر.س" status="مكتملة" time="منذ 4 ساعات" color="bg-secondary-fixed text-secondary" />
                  <TransactionRow id="#TRX-99023" name="خالد الغامدي" initial="خ" amount="850 ر.س" status="معلقة" time="منذ 5 ساعات" color="bg-tertiary-fixed text-tertiary" statusColor="bg-amber-100 text-amber-800" />
                  <TransactionRow id="#TRX-99024" name="مؤسسة العطاء" initial="م" amount="50,000 ر.س" status="مكتملة" time="أمس" color="bg-primary-fixed text-primary" />
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ChartBar = ({ height, progress, label }) => (
  <div className="flex flex-col items-center gap-2 z-10 w-12 group">
    <div className={`w-full bg-primary-container/10 rounded-t-xl ${height} relative overflow-hidden transition-all duration-500 group-hover:bg-primary-container/20`}>
      <div className={`absolute bottom-0 w-full bg-gradient-to-t from-primary to-primary-container ${progress} rounded-t-xl shadow-lg chart-line`}></div>
    </div>
    <span className="text-xs font-bold text-on-surface-variant opacity-70 group-hover:opacity-100 transition-opacity">{label}</span>
  </div>
);

const TransactionRow = ({ id, name, initial, amount, status, time, color, statusColor = "bg-emerald-100 text-emerald-800" }) => (
  <tr className="hover:bg-surface-container-low transition-colors group">
    <td className="px-8 py-6 font-mono text-sm text-on-surface-variant">{id}</td>
    <td className="px-8 py-6">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-sm ${color}`}>{initial}</div>
        <span className="font-bold text-on-surface">{name}</span>
      </div>
    </td>
    <td className="px-8 py-6 text-primary font-bold">{amount}</td>
    <td className="px-8 py-6">
      <span className={`px-4 py-1 rounded-full text-xs font-bold shadow-sm ${statusColor}`}>{status}</span>
    </td>
    <td className="px-8 py-6 text-on-surface-variant text-sm opacity-80">{time}</td>
  </tr>
);

export default AdminHome;
