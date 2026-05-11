import React from 'react';

const BeneficiaryHistory = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Header */}
      <div className="mb-10">
        <h2 className="font-display-lg text-display-lg text-primary mb-2">سجل طلبات المستفيدين</h2>
        <p className="font-body-lg text-on-surface-variant max-w-2xl">تتبع جميع طلبات الدعم الخاصة بك، واطلع على حالتها الحالية والقرارات الصادرة بشأنها في مكان واحد.</p>
      </div>

      {/* Stats Summary Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-12">
        <StatsCard 
          icon="article" 
          title="العدد الإجمالي" 
          value="٢٤" 
          desc="إجمالي الطلبات المقدمة" 
          color="bg-primary/10 text-primary" 
        />
        <StatsCard 
          icon="verified" 
          title="تمت الموافقة" 
          value="١٨" 
          desc="طلبات تم صرف الدعم لها" 
          color="bg-tertiary-container/20 text-tertiary" 
        />
        <StatsCard 
          icon="pending_actions" 
          title="تحت المراجعة" 
          value="٠٤" 
          desc="طلبات في انتظار القرار" 
          color="bg-secondary-container/30 text-secondary" 
        />
      </section>

      {/* Search and Filter */}
      <section className="mb-8">
        <div className="bg-surface p-6 rounded-xl border border-outline-variant/30 flex flex-col md:flex-row gap-4 items-end shadow-sm">
          <div className="flex-1 w-full space-y-2">
            <label className="font-label-caps text-label-caps text-on-surface-variant px-1">البحث برقم الطلب</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input 
                className="w-full pr-12 pl-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
                placeholder="مثال: #REQ-9021" 
                type="text"
              />
            </div>
          </div>
          <div className="w-full md:w-48 space-y-2">
            <label className="font-label-caps text-label-caps text-on-surface-variant px-1">التصنيف</label>
            <select className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none">
              <option>الكل</option>
              <option>سكن</option>
              <option>طبي</option>
              <option>تعليم</option>
            </select>
          </div>
          <div className="w-full md:w-48 space-y-2">
            <label className="font-label-caps text-label-caps text-on-surface-variant px-1">حالة الطلب</label>
            <select className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all">
              <option>الكل</option>
              <option>مكتمل</option>
              <option>تحت المراجعة</option>
              <option>مرفوض</option>
            </select>
          </div>
          <button className="w-full md:w-auto px-8 py-3.5 bg-primary text-white rounded-lg font-semibold hover:bg-primary-container transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">filter_list</span>
            تصفية النتائج
          </button>
        </div>
      </section>

      {/* Request History Table */}
      <section>
        <div className="bg-surface rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-surface-container-high/50 border-b border-outline-variant/30">
                  <th className="px-8 py-5 font-headline-sm text-sm font-bold text-primary">رقم الطلب</th>
                  <th className="px-8 py-5 font-headline-sm text-sm font-bold text-primary">تاريخ التقديم</th>
                  <th className="px-8 py-5 font-headline-sm text-sm font-bold text-primary">التصنيف</th>
                  <th className="px-8 py-5 font-headline-sm text-sm font-bold text-primary">حالة الطلب</th>
                  <th className="px-8 py-5 font-headline-sm text-sm font-bold text-primary">الإجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20">
                <TableRow 
                  id="#REQ-8902" 
                  date="١٢ مارس ٢٠٢٤" 
                  category="دعم طبي" 
                  icon="medical_services" 
                  status="تم الصرف" 
                  statusType="success" 
                />
                <TableRow 
                  id="#REQ-9014" 
                  date="٠٥ ابريل ٢٠٢٤" 
                  category="سكن وتعمار" 
                  icon="home" 
                  status="تحت المراجعة" 
                  statusType="pending" 
                />
                <TableRow 
                  id="#REQ-7741" 
                  date="٢٠ فبراير ٢٠٢٤" 
                  category="منحة تعليمية" 
                  icon="school" 
                  status="مكتمل" 
                  statusType="neutral" 
                />
                <TableRow 
                  id="#REQ-9220" 
                  date="١٨ ابريل ٢٠٢٤" 
                  category="معونة أسرية" 
                  icon="family_restroom" 
                  status="تم الرفض" 
                  statusType="error" 
                />
              </tbody>
            </table>
          </div>
          <div className="p-6 border-t border-outline-variant/20 flex justify-between items-center bg-surface-container-low/30">
            <span className="text-label-caps font-label-caps text-on-surface-variant">عرض ١٠ من أصل ٢٤ طلب</span>
            <div className="flex gap-2">
              <PaginationButton icon="chevron_right" />
              <button className="px-3 py-1 bg-primary text-white rounded font-bold">١</button>
              <button className="px-3 py-1 border border-outline-variant/50 rounded hover:bg-surface-container-high transition-colors">٢</button>
              <button className="px-3 py-1 border border-outline-variant/50 rounded hover:bg-surface-container-high transition-colors">٣</button>
              <PaginationButton icon="chevron_left" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const StatsCard = ({ icon, title, value, desc, color }) => (
  <div className="bg-surface/80 backdrop-blur-xl p-8 rounded-xl shadow-sm border border-outline-variant/10 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg ${color.split(' ')[0]}`}>
        <span className={`material-symbols-outlined text-3xl ${color.split(' ')[1]}`}>{icon}</span>
      </div>
      <span className="text-label-caps font-label-caps text-on-surface-variant">{title}</span>
    </div>
    <div className={`font-display-xl text-display-xl ${color.split(' ')[1]}`}>{value}</div>
    <p className="font-body-md text-on-surface-variant mt-2">{desc}</p>
  </div>
);

const TableRow = ({ id, date, category, icon, status, statusType }) => {
  const statusStyles = {
    success: "bg-tertiary/10 text-tertiary border-tertiary/20",
    pending: "bg-primary/10 text-primary border-primary/20",
    neutral: "bg-on-surface-variant/10 text-on-surface-variant border-outline-variant/30",
    error: "bg-error/10 text-error border-error/20"
  };

  return (
    <tr className="hover:bg-surface-container-low transition-colors group">
      <td className="px-8 py-6">
        <span className="font-body-md text-on-surface font-semibold">{id}</span>
      </td>
      <td className="px-8 py-6">
        <span className="font-body-md text-on-surface-variant">{date}</span>
      </td>
      <td className="px-8 py-6">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary text-sm">{icon}</span>
          <span className="font-body-md text-on-surface">{category}</span>
        </div>
      </td>
      <td className="px-8 py-6">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${statusStyles[statusType]}`}>
          {status}
        </span>
      </td>
      <td className="px-8 py-6">
        <div className="flex gap-2">
          {statusType !== 'pending' && (
            <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-all" title="تحميل القرار">
              <span className="material-symbols-outlined">download</span>
            </button>
          )}
          <button className="px-4 py-2 text-primary font-bold hover:bg-primary/5 rounded-lg transition-all text-sm border border-primary/20">
            التفاصيل
          </button>
        </div>
      </td>
    </tr>
  );
};

const PaginationButton = ({ icon }) => (
  <button className="p-2 border border-outline-variant/50 rounded hover:bg-surface-container-high transition-colors">
    <span className="material-symbols-outlined">{icon}</span>
  </button>
);

export default BeneficiaryHistory;
