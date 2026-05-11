#!/bin/bash

# Component: AdminHome.jsx
cat <<EOF > src/pages/Admin/AdminHome.jsx
import React from 'react';

const AdminHome = () => {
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
          <h4 className="font-display-xl text-[40px] text-primary">1.5M <span className="text-headline-sm">ر.س</span></h4>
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
          <h4 className="font-display-xl text-[40px] text-secondary">12,400</h4>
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
          <h4 className="font-display-xl text-[40px] text-error">45</h4>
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
              <TransactionRow id=\"#TRX-99021\" name=\"أحمد الشمري\" initial=\"أ\" amount=\"4,500 ر.س\" status=\"مكتملة\" time=\"منذ ساعتين\" color=\"bg-primary-fixed text-primary\" />
              <TransactionRow id=\"#TRX-99022\" name=\"سارة القحطاني\" initial=\"س\" amount=\"12,000 ر.س\" status=\"مكتملة\" time=\"منذ 4 ساعات\" color=\"bg-secondary-fixed text-secondary\" />
              <TransactionRow id=\"#TRX-99023\" name=\"خالد الغامدي\" initial=\"خ\" amount=\"850 ر.س\" status=\"معلقة\" time=\"منذ 5 ساعات\" color=\"bg-tertiary-fixed text-tertiary\" statusColor=\"bg-amber-100 text-amber-800\" />
              <TransactionRow id=\"#TRX-99024\" name=\"مؤسسة العطاء\" initial=\"م\" amount=\"50,000 ر.س\" status=\"مكتملة\" time=\"أمس\" color=\"bg-primary-fixed text-primary\" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ChartBar = ({ height, progress, label }) => (
  <div className=\"flex flex-col items-center gap-2 z-10 w-12 group\">
    <div className={\`w-full bg-primary-container/10 rounded-t-xl \${height} relative overflow-hidden transition-all duration-500 group-hover:bg-primary-container/20\`}>
      <div className={\`absolute bottom-0 w-full bg-gradient-to-t from-primary to-primary-container \${progress} rounded-t-xl shadow-lg chart-line\`}></div>
    </div>
    <span className=\"text-xs font-bold text-on-surface-variant opacity-70 group-hover:opacity-100 transition-opacity\">{label}</span>
  </div>
);

const TransactionRow = ({ id, name, initial, amount, status, time, color, statusColor = \"bg-emerald-100 text-emerald-800\" }) => (
  <tr className=\"hover:bg-surface-container-low transition-colors group\">
    <td className=\"px-8 py-6 font-mono text-sm text-on-surface-variant\">{id}</td>
    <td className=\"px-8 py-6\">
      <div className=\"flex items-center gap-3\">
        <div className={\`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-sm \${color}\`}>{initial}</div>
        <span className=\"font-bold text-on-surface\">{name}</span>
      </div>
    </td>
    <td className=\"px-8 py-6 text-primary font-bold\">{amount}</td>
    <td className=\"px-8 py-6\">
      <span className={\`px-4 py-1 rounded-full text-xs font-bold shadow-sm \${statusColor}\`}>{status}</span>
    </td>
    <td className=\"px-8 py-6 text-on-surface-variant text-sm opacity-80\">{time}</td>
  </tr>
);

export default AdminHome;
EOF

# Component: UserManagement.jsx
cat <<EOF > src/pages/Admin/UserManagement.jsx
import React from 'react';

const UserManagement = () => {
  return (
    <div className=\"animate-in fade-in slide-in-from-bottom-4 duration-700\">
      {/* Page Header */}
      <div className=\"flex justify-between items-end mb-12\">
        <div>
          <h2 className=\"font-display-lg text-display-lg text-on-background mb-2\">إدارة المستخدمين</h2>
          <p className=\"font-body-lg text-body-lg text-on-surface-variant\">إدارة وتتبع الأدوار وحالات النشاط لمجتمع العطاء الخاص بك.</p>
        </div>
        <div className=\"flex gap-4\">
          <button className=\"px-6 py-3 bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md font-bold rounded-xl flex items-center gap-2 hover:bg-surface-container-high transition-all shadow-sm\">
            <span className=\"material-symbols-outlined\">file_download</span>
            تصدير البيانات
          </button>
          <button className=\"px-6 py-3 bg-primary text-on-primary font-body-md font-bold rounded-xl flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-all\">
            <span className=\"material-symbols-outlined\">person_add</span>
            إضافة مستخدم
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className=\"grid grid-cols-1 md:grid-cols-4 gap-6 mb-12\">
        <StatCard icon=\"group\" title=\"إجمالي المستخدمين\" value=\"12,482\" change=\"+12%\" color=\"bg-primary-container/20 text-primary\" />
        <StatCard icon=\"volunteer_activism\" title=\"المتطوعون النشطون\" value=\"3,120\" change=\"+5%\" color=\"bg-tertiary-container/20 text-tertiary\" />
        <StatCard icon=\"favorite\" title=\"المتبرعون الجدد\" value=\"842\" change=\"+18%\" color=\"bg-secondary-container/20 text-secondary\" />
        <StatCard icon=\"person_off\" title=\"المستخدمون المعلقون\" value=\"14\" change=\"\" color=\"bg-error-container/20 text-error\" />
      </div>

      {/* User Data Table */}
      <div className=\"bg-surface/80 backdrop-blur-xl rounded-3xl border border-outline-variant/30 shadow-sm overflow-hidden\">
        <div className=\"px-8 py-6 border-b border-outline-variant flex justify-between items-center bg-white/30\">
          <h4 className=\"font-headline-sm text-headline-sm text-on-surface\">قائمة الأعضاء</h4>
          <div className=\"flex items-center gap-2\">
            <button className=\"p-2 hover:bg-surface-container-high rounded-lg text-on-surface-variant transition-colors\">
              <span className=\"material-symbols-outlined\">filter_list</span>
            </button>
            <button className=\"p-2 hover:bg-surface-container-high rounded-lg text-on-surface-variant transition-colors\">
              <span className=\"material-symbols-outlined\">sort</span>
            </button>
          </div>
        </div>
        <div className=\"overflow-x-auto\">
          <table className=\"w-full text-right\">
            <thead>
              <tr className=\"bg-surface-container-low/50 text-on-surface-variant border-b border-outline-variant\">
                <th className=\"px-8 py-4 font-label-caps text-label-caps\">اسم المستخدم</th>
                <th className=\"px-8 py-4 font-label-caps text-label-caps\">البريد الإلكتروني</th>
                <th className=\"px-8 py-4 font-label-caps text-label-caps\">الدور</th>
                <th className=\"px-8 py-4 font-label-caps text-label-caps\">تاريخ الانضمام</th>
                <th className=\"px-8 py-4 font-label-caps text-label-caps text-center\">الحالة</th>
                <th className=\"px-8 py-4 font-label-caps text-label-caps text-left\">الإجراءات</th>
              </tr>
            </thead>
            <tbody className=\"divide-y divide-outline-variant/30\">
              <UserRow name=\"أحمد منصور\" id=\"#4920\" email=\"ahmed.m@example.com\" role=\"متبرع\" date=\"12 أكتوبر 2023\" active img=\"https://lh3.googleusercontent.com/aida-public/AB6AXuDuQ6vDl-GBkQvtbo1VJvhg23k0mnjeBIvg2SwVwkcr-TF0YZ2uNitkFJqKSY2p8GElkAIB1kpdm740aV4E5sGzNBSy1wKW3b9p69-17OhLeI9Bv_345BQZWsbRT0_Nyge6t9VFwf4JR5TbB6sBzEGkaWpr1Bfbqfk_5oGfvZIXWoNIdu7vWTGNOFmvYAHZP6NHGzR_cD7Lv6eR1PTyrc8Pqx9moKDFuc2Nrh0vrB55UF5Dr5UfxxjDrRn0LG6F-FemXq319Q_2znKn\" />
              <UserRow name=\"سارة راشد\" id=\"#4921\" email=\"sara.r@example.com\" role=\"متطوع\" roleColor=\"bg-tertiary-container/20 text-tertiary\" date=\"05 نوفمبر 2023\" active img=\"https://lh3.googleusercontent.com/aida-public/AB6AXuAwmP7W2qjS-cdFluKe1KTKqs2UuFn22_YVgIJOSpYF7rjL8fYSkTCjV-cY_fxjpJgBV-cDX1WfxaF_GkKzJJCZgVi_8Ar9bLjBkz_BBZvA6YJalvIJUJ14Ru4xc_D0a779q8WRwDdXjUPqpwIeIoxJnhpmDioaHBhI63hvTaTB6j8fRUKAgByn3Z8uLM81nh-WO_gKT9mkeaB3nDZl7-TyAtBfRO7PVfu7mEPWzpetNPmtm29msd41OJ9YTCZ1QEYW86lhSVKQr8YU\" />
              <UserRow name=\"خالد العمر\" id=\"#4922\" email=\"khaled.a@example.com\" role=\"متبرع\" date=\"18 نوفمبر 2023\" active={false} img=\"https://lh3.googleusercontent.com/aida-public/AB6AXuBthxEvaHrv7ewGV2DV5kMEavjwEgGhhe0ShyNEZw3etuCpGCAtUw2rEK0Je-CTEImUhzzdUe6vx67ivd8C5HAlJiHPipLcL4I37UObRQt0oH5kFZGxKhRkTAUMG40CaVBmh15PEq-UfFqgc2I8Ua5ODvvPLf07RJE8SUr43GWcvY470NH-MemyV_XnwXlWwLtULhgerqs9aDvHHlCjr8dtZlYxl3cYSUBRBTC66G9Mi-AFKYq1jMsxDuGA-xKNGPfcw_VExFSPiuVI\" />
              <UserRow name=\"ليلى يوسف\" id=\"#4923\" email=\"layla.y@example.com\" role=\"متطوع\" roleColor=\"bg-tertiary-container/20 text-tertiary\" date=\"01 ديسمبر 2023\" active img=\"https://lh3.googleusercontent.com/aida-public/AB6AXuBjlRwHlBuBAGr2pFIFo_Dy4G10PD3ob_B6QHzNDeYeuKm_vGYAFgD4Bm6rX5r88Ez3NnFk5RSbj6sBciK0pJLjMQfjes3zHQg_uGM9AD2IRp70mrwwtEBoyqDjImL-3xvLeswhhC2bhmGCXdQ2f0ik5nWsTZU0MLNK1OAmu-HVcx2xH0FJ3pGrjweLa-bpA_2vsuphIjcLJOpLY7UEhSMkOmE-ANIvkRhhJpj9v4SFuQGNgTwJ5Xouv7EMso10w0BS9OqI3hmJsYK5\" />
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className=\"px-8 py-6 border-t border-outline-variant bg-white/30 flex justify-between items-center\">
          <p className=\"font-body-md text-on-surface-variant opacity-70\">عرض 1-10 من أصل 12,482 مستخدم</p>
          <div className=\"flex items-center gap-2\">
            <button className=\"p-2 rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-high disabled:opacity-30 transition-all\"><span className=\"material-symbols-outlined\">chevron_right</span></button>
            <button className=\"w-10 h-10 rounded-lg bg-primary text-on-primary font-bold shadow-md\">1</button>
            <button className=\"w-10 h-10 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all\">2</button>
            <button className=\"w-10 h-10 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all\">3</button>
            <span className=\"mx-1 text-on-surface-variant\">...</span>
            <button className=\"w-10 h-10 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all\">120</button>
            <button className=\"p-2 rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-high transition-all\"><span className=\"material-symbols-outlined\">chevron_left</span></button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value, change, color }) => (
  <div className=\"bg-surface/70 backdrop-blur-xl p-6 rounded-2xl border border-outline-variant/30 shadow-sm hover:shadow-md transition-all\">
    <div className=\"flex justify-between items-start mb-4\">
      <div className={\`p-3 rounded-xl \${color}\`}>
        <span className=\"material-symbols-outlined\">{icon}</span>
      </div>
      {change && <span className=\"text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs font-bold shadow-sm\">{change}</span>}
    </div>
    <p className=\"font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider mb-1 opacity-70\">{title}</p>
    <h3 className=\"font-headline-sm text-headline-sm text-on-surface\">{value}</h3>
  </div>
);

const UserRow = ({ name, id, email, role, date, active, img, roleColor = \"bg-primary-container/20 text-primary\" }) => (
  <tr className=\"hover:bg-primary-container/5 transition-colors group\">
    <td className=\"px-8 py-5\">
      <div className=\"flex items-center gap-4\">
        <img alt={name} className=\"w-10 h-10 rounded-full object-cover border border-outline-variant shadow-sm\" src={img} />
        <div>
          <p className=\"font-body-md font-bold text-on-background group-hover:text-primary transition-colors\">{name}</p>
          <p className=\"text-xs text-on-surface-variant opacity-60\">ID: {id}</p>
        </div>
      </div>
    </td>
    <td className=\"px-8 py-5 font-body-md text-on-surface-variant opacity-80\">{email}</td>
    <td className=\"px-8 py-5\">
      <span className={\`inline-flex items-center px-4 py-1 rounded-full text-xs font-bold \${roleColor}\`}>{role}</span>
    </td>
    <td className=\"px-8 py-5 font-body-md text-on-surface-variant opacity-80\">{date}</td>
    <td className=\"px-8 py-5 text-center\">
      <div className=\"flex justify-center\">
        <label className=\"relative inline-flex items-center cursor-pointer\">
          <input checked={active} className=\"sr-only peer\" type=\"checkbox\" readOnly />
          <div className=\"w-11 h-6 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary shadow-inner\"></div>
        </label>
      </div>
    </td>
    <td className=\"px-8 py-5 text-left\">
      <button className=\"p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-full transition-all\">
        <span className=\"material-symbols-outlined\">more_vert</span>
      </button>
    </td>
  </tr>
);

export default UserManagement;
EOF

# Component: CreateOrganization.jsx
cat <<EOF > src/pages/Admin/CreateOrganization.jsx
import React from 'react';

const CreateOrganization = () => {
  return (
    <div className=\"animate-in fade-in slide-in-from-bottom-4 duration-700 p-12 max-w-5xl mx-auto\">
      {/* Breadcrumbs */}
      <nav className=\"flex mb-8 gap-2 text-on-surface-variant font-body-md items-center\">
        <a className=\"hover:text-primary transition-colors\" href=\"#\">المنظمات</a>
        <span className=\"material-symbols-outlined text-[16px]\">chevron_left</span>
        <span className=\"text-primary font-semibold\">إنشاء منظمة جديدة</span>
      </nav>

      {/* Form Card */}
      <section className=\"bg-surface-container-lowest rounded-[32px] p-10 shadow-sm border border-outline-variant relative overflow-hidden backdrop-blur-xl\">
        <div className=\"absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary\"></div>
        <header className=\"mb-10\">
          <h2 className=\"text-headline-md font-headline-md text-primary mb-2\">تسجيل منظمة جديدة</h2>
          <p className=\"text-on-surface-variant font-body-md opacity-80\">يرجى إدخال التفاصيل الدقيقة للمنظمة لضمان عملية التحقق بسلاسة.</p>
        </header>
        
        <form className=\"space-y-8\">
          <div className=\"grid grid-cols-1 md:grid-cols-2 gap-8\">
            <div className=\"space-y-2\">
              <label className=\"block text-on-surface font-semibold font-body-md mr-1\">اسم المنظمة</label>
              <input className=\"w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-6 py-4 rounded-t-2xl transition-all text-body-md\" placeholder=\"مثلاً: جمعية الأمل الخيرية\" type=\"text\" />
            </div>
            <div className=\"space-y-2\">
              <label className=\"block text-on-surface font-semibold font-body-md mr-1\">رقم الترخيص</label>
              <input className=\"w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-6 py-4 rounded-t-2xl transition-all text-body-md\" placeholder=\"000-000-000\" type=\"text\" />
            </div>
          </div>

          <div className=\"space-y-2\">
            <label className=\"block text-on-surface font-semibold font-body-md mr-1\">وصف المنظمة</label>
            <textarea className=\"w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-6 py-4 rounded-t-2xl transition-all text-body-md resize-none\" placeholder=\"اكتب نبذة عن رؤية المنظمة وأهدافها...\" rows=\"4\"></textarea>
          </div>

          <div className=\"space-y-4\">
            <label className=\"block text-on-surface font-semibold font-body-md mr-1\">ملفات الترخيص</label>
            <div className=\"group relative border-2 border-dashed border-outline-variant hover:border-primary rounded-[24px] p-12 transition-all cursor-pointer bg-surface-container-low/30 hover:bg-surface-container-low flex flex-col items-center justify-center text-center shadow-inner\">
              <div className=\"w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm\">
                <span className=\"material-symbols-outlined text-primary text-[32px]\">cloud_upload</span>
              </div>
              <h3 className=\"text-headline-sm font-headline-sm text-on-surface mb-2\">اسحب الملفات هنا أو اضغط للرفع</h3>
              <p className=\"text-on-surface-variant font-body-md max-w-sm opacity-70\">
                يرجى إرفاق نسخة طبق الأصل من الترخيص الرسمي (PDF, JPG, PNG). الحد الأقصى للملف 10 ميجابايت.
              </p>
              <input className=\"absolute inset-0 opacity-0 cursor-pointer\" type=\"file\" />
            </div>
          </div>

          <div className=\"pt-8 flex items-center justify-end gap-4\">
            <button className=\"px-8 py-3 rounded-full font-body-md text-on-surface hover:bg-surface-container-high transition-all\" type=\"button\">إلغاء</button>
            <button className=\"px-10 py-3 bg-gradient-to-r from-primary to-secondary text-on-primary rounded-full font-body-md font-semibold shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 transition-all flex items-center gap-2\" type=\"submit\">
              <span className=\"material-symbols-outlined\">save</span>
              حفظ وإنشاء المنظمة
            </button>
          </div>
        </form>
      </section>

      {/* Decorative Visual Sidebar */}
      <div className=\"grid grid-cols-1 md:grid-cols-3 gap-6 mt-12\">
        <InfoCard icon=\"verified_user\" title=\"تحقق آمن\" desc=\"تتم مراجعة جميع الوثائق يدوياً لضمان النزاهة.\" color=\"bg-tertiary-fixed text-on-tertiary-fixed\" />
        <InfoCard icon=\"speed\" title=\"معالجة سريعة\" desc=\"يستغرق تفعيل الحساب عادةً أقل من 24 ساعة عمل.\" color=\"bg-primary-fixed text-on-primary-fixed\" />
        <InfoCard icon=\"support_agent\" title=\"دعم فني\" desc=\"فريقنا متاح لمساعدتك في أي استفسار قانوني.\" color=\"bg-secondary-fixed text-on-secondary-fixed\" />
      </div>
    </div>
  );
};

const InfoCard = ({ icon, title, desc, color }) => (
  <div className=\"bg-surface-bright p-6 rounded-[24px] border border-outline-variant/30 flex gap-4 items-start shadow-sm hover:shadow-md transition-shadow\">
    <div className={\`p-3 rounded-xl shadow-sm \${color}\`}>
      <span className=\"material-symbols-outlined\">{icon}</span>
    </div>
    <div>
      <h4 className=\"font-headline-sm text-sm font-bold text-on-surface mb-1\">{title}</h4>
      <p className=\"text-xs text-on-surface-variant leading-relaxed opacity-80\">{desc}</p>
    </div>
  </div>
);

export default CreateOrganization;
EOF

# Component: ViewRequests.jsx
cat <<EOF > src/pages/Admin/ViewRequests.jsx
import React from 'react';

const ViewRequests = () => {
  return (
    <div className=\"animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-[1400px] mx-auto p-8\">
      <header className=\"mb-8\">
        <h2 className=\"font-headline-md text-headline-md text-on-background mb-2\">مراجعة طلبات المستفيدين</h2>
        <p className=\"text-body-lg text-on-surface-variant\">لديك 12 طلباً بانتظار المراجعة والتدقيق اليوم.</p>
      </header>

      <div className=\"grid grid-cols-1 lg:grid-cols-12 gap-8 items-start\">
        {/* Pending Requests Table */}
        <section className=\"lg:col-span-5 bg-surface-container-lowest rounded-3xl shadow-sm overflow-hidden border border-outline-variant\">
          <div className=\"p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/30\">
            <h3 className=\"font-headline-sm text-headline-sm\">الطلبات المعلقة</h3>
            <span className=\"bg-primary-container text-on-primary-fixed-variant px-4 py-1 rounded-full text-label-caps font-bold shadow-sm\">12 طلب</span>
          </div>
          <div className=\"overflow-y-auto max-h-[700px] custom-scrollbar\">
            <table className=\"w-full text-right border-collapse\">
              <thead className=\"bg-surface-container-low text-on-surface-variant font-label-caps text-sm sticky top-0 z-10 shadow-sm\">
                <tr>
                  <th className=\"px-6 py-4 font-bold\">المستفيد</th>
                  <th className=\"px-6 py-4 font-bold\">الفئة</th>
                  <th className=\"px-6 py-4 font-bold\">التاريخ</th>
                </tr>
              </thead>
              <tbody className=\"divide-y divide-outline-variant/30\">
                <RequestItem name=\"فاطمة علي\" id=\"#RE-9021\" category=\"طبية\" catColor=\"bg-tertiary-fixed text-on-tertiary-fixed-variant\" date=\"24 مايو 2024\" active initial=\"ف\" />
                <RequestItem name=\"محمد حسن\" id=\"#RE-8842\" category=\"تعليمية\" catColor=\"bg-surface-variant text-on-surface-variant\" date=\"23 مايو 2024\" initial=\"م\" />
                <RequestItem name=\"سارة محمود\" id=\"#RE-8710\" category=\"سكنية\" catColor=\"bg-surface-variant text-on-surface-variant\" date=\"22 مايو 2024\" initial=\"س\" />
                <RequestItem name=\"ياسين إبراهيم\" id=\"#RE-8655\" category=\"غذاء\" catColor=\"bg-surface-variant text-on-surface-variant\" date=\"22 مايو 2024\" initial=\"ي\" />
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed View Area */}
        <section className=\"lg:col-span-7 space-y-8\">
          <div className=\"bg-surface/80 backdrop-blur-xl rounded-3xl shadow-lg border border-outline-variant overflow-hidden\">
            {/* Detail Header */}
            <div className=\"p-8 bg-gradient-to-l from-primary/10 to-transparent border-b border-outline-variant flex justify-between items-start\">
              <div className=\"flex gap-6 items-center\">
                <img className=\"w-20 h-20 rounded-2xl object-cover shadow-md border-2 border-white\" src=\"https://lh3.googleusercontent.com/aida-public/AB6AXuCiS36Z7fuoGAsVE3xXSc19Z2q7plJbPnZsjcciPTW92-Ss545peLSmekIf2u_ZnpFA_6MlRJcsYLnXT_m9UTyxdt-nwkhR-llGnhYk1lu9bMPN0rYlDGF3mvYbn23px869QRXuh8qlJi6Qe5DRtPv2tfUd_xP5PmXWf1tFWgsHJkFwmo5jgFHeTySurMhaWD4Fsdwk3sUrqywh3MnuAFc7KhrSuefmm3YHoPUd0r3xy-3FzvQs0aPk_2-6tJQAtgWeiRQk-EZuSE6v\" alt=\"Fatima Ali\" />
                <div>
                  <h3 className=\"font-headline-sm text-headline-sm text-on-background\">فاطمة علي</h3>
                  <p className=\"text-body-md text-on-surface-variant opacity-80\">أرملة، 34 عاماً • الرياض، المملكة العربية السعودية</p>
                  <div className=\"flex gap-2 mt-3\">
                    <span className=\"flex items-center gap-1 text-xs font-bold text-primary bg-primary-fixed px-3 py-1 rounded-md shadow-sm\">
                      <span className=\"material-symbols-outlined text-sm\">verified</span> هوية محققة
                    </span>
                    <span className=\"flex items-center gap-1 text-xs font-bold text-error bg-error-container/20 px-3 py-1 rounded-md shadow-sm animate-pulse\">
                      <span className=\"material-symbols-outlined text-sm\">priority_high</span> طلب عاجل
                    </span>
                  </div>
                </div>
              </div>
              <div className=\"text-left\">
                <p className=\"text-label-caps text-on-surface-variant mb-1 opacity-70\">تاريخ تقديم الطلب</p>
                <p className=\"font-bold text-body-md text-on-surface\">24 مايو 2024 (منذ يومين)</p>
              </div>
            </div>

            {/* Personal Data & Reason */}
            <div className=\"p-8 grid grid-cols-1 md:grid-cols-2 gap-10\">
              <div>
                <h4 className=\"font-bold text-body-lg text-primary mb-4 flex items-center gap-2\">
                  <span className=\"material-symbols-outlined text-sm\">description</span> سبب الطلب
                </h4>
                <div className=\"bg-surface-container-low/50 p-6 rounded-2xl border border-outline-variant/10\">
                  <p className=\"text-body-md text-on-surface leading-relaxed italic\">
                    \"تحتاج ابنتي الصغرى إلى عملية جراحية عاجلة في القلب. لقد استنفدت جميع المدخرات في الفحوصات الأولية والأدوية. المشفى طلب دفعة أولى لإجراء العملية في أقرب وقت ممكن لضمان استقرار حالتها الصحية.\"
                  </p>
                </div>
              </div>
              <div className=\"space-y-6\">
                <h4 className=\"font-bold text-body-lg text-primary mb-4 flex items-center gap-2\">
                  <span className=\"material-symbols-outlined text-sm\">info</span> بيانات إضافية
                </h4>
                <div className=\"grid grid-cols-2 gap-6\">
                  <DataItem label=\"عدد التابعين\" value=\"3 أطفال\" />
                  <DataItem label=\"الدخل الشهري\" value=\"2,500 ر.س\" color=\"text-error\" />
                  <div className=\"col-span-2\">
                    <DataItem label=\"نوع المسكن\" value=\"إيجار (15,000 ر.س/سنوياً)\" />
                  </div>
                </div>
              </div>
            </div>

            {/* Documents Section */}
            <div className=\"px-8 pb-8\">
              <h4 className=\"font-bold text-body-lg text-primary mb-4 flex items-center gap-2\">
                <span className=\"material-symbols-outlined text-sm\">attachment</span> المستندات المرفقة
              </h4>
              <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-4\">
                <DocThumb label=\"بطاقة الهوية\" src=\"https://lh3.googleusercontent.com/aida-public/AB6AXuCnozY3Af3dFVcWzRwitfhRwisnl6VxH7b7dB639AqTHbWPCUC1HyiA3flghzRhrmDPD06yxLEh4TM2z8S1gkmtOxofvbaWdTkPTCETq-Szac9ABu2-LozSl3OOCka0rLa112FARinFdUsF_HRFp4EDTXqvQkh5x9lEldQ99oPFL0EjYDEYjD4Z7gKqQWByBKh4kN8XpJS-ngT-0aa7o7HeNWj2Di1gHH91QXUFUxecVlQrU_LpU6wX0VnIK0-MvLDcTaiGI05H7YKm\" />
                <DocThumb label=\"التقرير الطبي\" src=\"https://lh3.googleusercontent.com/aida-public/AB6AXuArji9SbSzWcy153_Luh55FNTYnUtIDidxagUNQJiWnxL9RWxpN3PXmKxdDn9PZPYlD18Ep_bB7s4_wnCdo3F6PL-JX7bk8LHsvZ7oUVgoog70wUzurDudx_1BxGK-Ji4LthMMD9M33bUMn3Q6rERMy0EkzOWmP0hmHBX9NLZOKA2jidHL-39-ytFMWRHgxt8LdThE9PJaciFCWXM8wq9YYDG2gX--H5ub7D3X7VO614aga2-4Nf0NLUBvSK-jZ5MONwfXUa2z9xbG2\" />
                <DocThumb label=\"كشف الحساب\" src=\"https://lh3.googleusercontent.com/aida-public/AB6AXuD6haG7qO7Wu6xjTWdaXmWGKNbyOx-MKe8RohHaFePrHARmE75AHQPlUccVMVTRPYdf7yGy5Xts1Kw6ebQanuoyG072Iix_MIcqlDwnqZyISDGKpvsAowtsMRKnhrt1bJl3sCk4e25-ZOhEsC6sAlJEv2vgPote60lb6-Kk1BBWm-yBImZdRmVHy89az-2pYOtWhsrwYBms2PK-kQgtz1bwNMuArFgvonoAlC2N-D-eYxEtxZ94etvqPyjNkSwm0-vybdkFdjvirnyj\" />
              </div>
            </div>

            {/* Actions Footer */}
            <div className=\"p-8 bg-surface-container-high/50 flex flex-col sm:flex-row gap-4 justify-between items-center border-t border-outline-variant\">
              <div className=\"flex gap-3\">
                <button className=\"px-8 py-3 bg-error text-on-error rounded-2xl font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-md\">
                  <span className=\"material-symbols-outlined text-sm\">block</span> رفض الطلب
                </button>
                <button className=\"px-8 py-3 bg-surface-container-lowest text-on-surface-variant border border-outline-variant rounded-2xl font-bold flex items-center gap-2 hover:bg-surface-container-high transition-all\">
                  <span className=\"material-symbols-outlined text-sm\">edit</span> طلب نواقص
                </button>
              </div>
              <button className=\"w-full sm:w-auto px-12 py-4 bg-gradient-to-l from-emerald-600 to-blue-600 text-white rounded-2xl font-bold text-body-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-xl shadow-emerald-600/20\">
                <span className=\"material-symbols-outlined text-sm\">check_circle</span> اعتماد الطلب النهائي
              </button>
            </div>
          </div>

          {/* Timeline / Notes */}
          <div className=\"grid grid-cols-1 md:grid-cols-2 gap-6 pb-12\">
            <div className=\"p-6 bg-surface-container-lowest rounded-3xl border border-outline-variant shadow-sm\">
              <h5 className=\"font-bold text-body-md mb-4 flex items-center gap-2 text-on-surface-variant\">
                <span className=\"material-symbols-outlined text-sm\">history</span> السجل السابق
              </h5>
              <div className=\"space-y-4 opacity-80\">
                <HistoryItem label=\"طلب سلة غذائية\" status=\"مكتمل\" color=\"bg-emerald-100 text-emerald-800\" />
                <HistoryItem label=\"دعم إيجار 2023\" status=\"مكتمل\" color=\"bg-emerald-100 text-emerald-800\" />
              </div>
            </div>
            <div className=\"p-6 bg-surface-container-lowest rounded-3xl border border-outline-variant shadow-sm\">
              <h5 className=\"font-bold text-body-md mb-4 flex items-center gap-2 text-on-surface-variant\">
                <span className=\"material-symbols-outlined text-sm\">psychology</span> ملاحظات المدقق
              </h5>
              <p className=\"text-sm text-on-surface-variant italic leading-relaxed opacity-90\">
                \"تم التحقق من بيانات الهوية عبر الربط الحكومي. التقرير الطبي حديث وصادر من جهة معتمدة.\"
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const RequestItem = ({ name, id, category, catColor, date, initial, active }) => (
  <tr className={\`hover:bg-primary/5 cursor-pointer transition-colors \${active ? 'bg-primary/5 border-r-4 border-primary' : ''}\`}>
    <td className=\"px-6 py-5\">
      <div className=\"flex items-center gap-3\">
        <div className={\`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-sm \${active ? 'bg-secondary-container text-primary' : 'bg-surface-container-high text-on-surface-variant'}\`}>{initial}</div>
        <div>
          <p className=\"font-bold text-body-md text-on-surface\">{name}</p>
          <p className=\"text-xs text-on-surface-variant opacity-60\">ID: {id}</p>
        </div>
      </div>
    </td>
    <td className=\"px-6 py-5\">
      <span className={\`px-3 py-1 rounded-full text-xs font-bold shadow-sm \${catColor}\`}>{category}</span>
    </td>
    <td className=\"px-6 py-5 text-on-surface-variant text-sm opacity-80\">{date}</td>
  </tr>
);

const DataItem = ({ label, value, color = \"text-on-surface\" }) => (
  <div>
    <p className=\"text-xs text-on-surface-variant uppercase font-bold tracking-wider opacity-60\">{label}</p>
    <p className={\`font-bold text-body-md \${color}\`}>{value}</p>
  </div>
);

const DocThumb = ({ label, src }) => (
  <div className=\"group relative overflow-hidden rounded-xl border border-outline-variant aspect-video cursor-pointer hover:border-primary transition-all shadow-sm\">
    <img className=\"w-full h-full object-cover\" src={src} alt={label} />
    <div className=\"absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center\">
      <span className=\"material-symbols-outlined text-white text-3xl\">zoom_in</span>
    </div>
    <div className=\"absolute bottom-0 left-0 right-0 bg-black/60 p-2 text-white text-[10px] text-center font-bold uppercase tracking-widest\">{label}</div>
  </div>
);

const HistoryItem = ({ label, status, color }) => (
  <div className=\"flex items-center justify-between\">
    <span className=\"text-sm font-semibold text-on-surface\">{label}</span>
    <span className={\`text-[10px] font-bold px-2 py-0.5 rounded shadow-sm \${color}\`}>{status}</span>
  </div>
);

export default ViewRequests;
EOF

# Component: TransactionHistory.jsx
cat <<EOF > src/pages/Admin/TransactionHistory.jsx
import React from 'react';

const TransactionHistory = () => {
  return (
    <div className=\"animate-in fade-in slide-in-from-bottom-4 duration-700 p-margin-desktop space-y-10\">
      {/* Summary Stats */}
      <section className=\"grid grid-cols-1 md:grid-cols-4 gap-6\">
        <StatsTile label=\"إجمالي حجم اليوم\" value=\"42,850\" sub=\"ر.س\" trend=\"12%+ مقارنة بالأمس\" icon=\"trending_up\" color=\"text-primary\" />
        <StatsTile label=\"المعاملات الناجحة\" value=\"312\" progress={94} />
        <StatsTile label=\"العمليات المعلقة\" value=\"14\" subLabel=\"تتطلب مراجعة يدوية\" color=\"text-tertiary\" />
        <StatsTile label=\"متوسط القيمة\" value=\"137\" sub=\"ر.س\" subLabel=\"لكل عملية تبرع\" theme=\"dark\" />
      </section>

      {/* Ledger Table */}
      <section className=\"bg-surface/80 backdrop-blur-xl rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden\">
        <div className=\"p-8 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-lowest\">
          <div>
            <h3 className=\"font-headline-sm text-headline-sm text-on-surface\">سجل المعاملات المالية</h3>
            <p className=\"text-on-surface-variant text-sm opacity-70\">عرض شامل لكافة التحويلات المالية عبر المنصة</p>
          </div>
          <div className=\"flex gap-3\">
            <button className=\"flex items-center gap-2 px-6 py-2 border border-outline-variant rounded-xl hover:bg-surface-container-high transition-all text-sm font-bold shadow-sm\">
              <span className=\"material-symbols-outlined text-sm\">filter_list</span> تصفية
            </button>
            <button className=\"flex items-center gap-2 px-6 py-2 bg-primary text-on-primary rounded-xl shadow-lg hover:opacity-90 transition-all text-sm font-bold\">
              <span className=\"material-symbols-outlined text-sm\">download</span> تصدير البيانات
            </button>
          </div>
        </div>
        <div className=\"overflow-x-auto\">
          <table className=\"w-full text-right border-collapse\">
            <thead>
              <tr className=\"bg-surface-container-low/50 border-b border-outline-variant/30\">
                <th className=\"px-8 py-5 font-label-caps text-xs text-on-surface-variant uppercase tracking-widest\">معرف المعاملة</th>
                <th className=\"px-8 py-5 font-label-caps text-xs text-on-surface-variant uppercase tracking-widest\">التاريخ والوقت</th>
                <th className=\"px-8 py-5 font-label-caps text-xs text-on-surface-variant uppercase tracking-widest\">المبلغ (SAR)</th>
                <th className=\"px-8 py-5 font-label-caps text-xs text-on-surface-variant uppercase tracking-widest\">المرسل</th>
                <th className=\"px-8 py-5 font-label-caps text-xs text-on-surface-variant uppercase tracking-widest\">المستفيد</th>
                <th className=\"px-8 py-5 font-label-caps text-xs text-on-surface-variant uppercase tracking-widest text-center\">الحالة</th>
                <th className=\"px-8 py-5\"></th>
              </tr>
            </thead>
            <tbody className=\"divide-y divide-outline-variant/10\">
              <LedgerRow id=\"#TRX-98241\" date=\"14 أكتوبر 2023\" time=\"10:45 صباحاً\" amount=\"1,250.00\" sender=\"أحمد منصور\" recipient=\"جمعية الأمل الخيرية\" status=\"ناجحة\" statusType=\"success\" initial=\"أ\" />
              <LedgerRow id=\"#TRX-98242\" date=\"14 أكتوبر 2023\" time=\"09:12 صباحاً\" amount=\"450.00\" sender=\"سارة القحطاني\" recipient=\"صندوق الإغاثة العاجلة\" status=\"فاشلة\" statusType=\"error\" initial=\"س\" />
              <LedgerRow id=\"#TRX-98243\" date=\"13 أكتوبر 2023\" time=\"11:30 مساءً\" amount=\"2,100.00\" sender=\"محمد فيصل\" recipient=\"مركز الملك سلمان\" status=\"ناجحة\" statusType=\"success\" initial=\"م\" />
              <LedgerRow id=\"#TRX-98244\" date=\"13 أكتوبر 2023\" time=\"08:20 مساءً\" amount=\"75.00\" sender=\"نورة العتيبي\" recipient=\"دعم التعليم المباشر\" status=\"ناجحة\" statusType=\"success\" initial=\"ن\" />
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className=\"px-8 py-5 bg-surface-container-low/20 border-t border-outline-variant/20 flex justify-between items-center\">
          <div className=\"flex gap-2\">
            <button className=\"w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant text-primary font-bold bg-primary-fixed shadow-sm\">1</button>
            <button className=\"w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant hover:bg-surface-container-high transition-all text-xs font-bold\">2</button>
            <button className=\"w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant hover:bg-surface-container-high transition-all text-xs font-bold\">3</button>
            <span className=\"px-2 self-center text-on-surface-variant opacity-50\">...</span>
            <button className=\"w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant hover:bg-surface-container-high transition-all text-xs font-bold\">12</button>
          </div>
          <span className=\"text-sm text-on-surface-variant opacity-70\">عرض 1-10 من أصل 124 معالجة</span>
        </div>
      </section>

      {/* Bottom Illustration & AI Reports Section */}
      <section className=\"grid grid-cols-1 lg:grid-cols-2 gap-8 pb-24\">
        <div className=\"bg-surface/50 backdrop-blur-xl p-10 rounded-[32px] border border-outline-variant/30 flex flex-col items-center justify-center text-center overflow-hidden relative shadow-sm group\">
          <div className=\"absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity\"></div>
          <div className=\"relative z-10\">
            <div className=\"w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto shadow-inner\">
              <span className=\"material-symbols-outlined text-4xl text-primary\">shield</span>
            </div>
            <h4 className=\"font-headline-sm text-headline-sm mb-3\">أمن المعاملات</h4>
            <p className=\"text-on-surface-variant max-w-sm opacity-80\">كافة المعاملات مشفرة ومحمية بمعايير الأمان العالمية لضمان وصول التبرعات لمستحقيها بكل أمان.</p>
          </div>
        </div>
        <div className=\"p-10 rounded-[32px] bg-primary text-on-primary overflow-hidden relative shadow-xl shadow-primary/20 flex flex-col justify-between group\">
          <div className=\"relative z-10\">
            <h4 className=\"font-headline-sm text-headline-sm mb-4\">تقارير الذكاء الاصطناعي</h4>
            <p className=\"opacity-90 max-w-sm mb-8 leading-relaxed\">يمكنك الآن إنشاء تقارير تحليلية متقدمة لأنماط التبرع الشهرية باستخدام أدوات التحليل الذكي المدمجة.</p>
          </div>
          <button className=\"w-fit px-8 py-4 bg-white text-primary rounded-2xl font-bold flex items-center gap-3 shadow-lg hover:scale-105 active:scale-95 transition-all\">
            <span className=\"material-symbols-outlined text-sm\">auto_awesome</span>
            بدء التحليل الذكي
          </button>
          <div className=\"absolute -bottom-10 -left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700\"></div>
        </div>
      </section>
    </div>
  );
};

const StatsTile = ({ label, value, sub, trend, icon, progress, subLabel, color = \"text-on-surface\", theme = \"light\" }) => (
  <div className={\`p-8 rounded-[24px] border border-outline-variant/30 shadow-sm flex flex-col gap-2 transition-all hover:shadow-md \${theme === 'dark' ? 'bg-primary text-on-primary border-primary/20 shadow-primary/20' : 'bg-surface/70 backdrop-blur-xl text-on-surface'}\`}>
    <span className={\`text-xs font-label-caps \${theme === 'dark' ? 'text-on-primary/70' : 'text-on-surface-variant'} uppercase tracking-widest\`}>{label}</span>
    <div className=\"flex items-baseline gap-2\">
      <span className={\`font-display-lg text-headline-md \${color} \${theme === 'dark' ? 'text-white' : ''}\`}>{value}</span>
      {sub && <span className={\`text-sm font-bold \${theme === 'dark' ? 'text-white/80' : 'text-on-surface-variant'}\`}>{sub}</span>}
    </div>
    {trend && (
      <div className=\"flex items-center gap-1 text-emerald-600 text-xs mt-2 font-bold\">
        <span className=\"material-symbols-outlined text-sm font-bold\">{icon}</span>
        <span>{trend}</span>
      </div>
    )}
    {progress && (
      <div className=\"w-full bg-surface-container h-1.5 rounded-full mt-4 overflow-hidden shadow-inner\">
        <div className=\"bg-primary h-full rounded-full transition-all duration-1000\" style={{ width: \`\${progress}%\` }}></div>
      </div>
    )}
    {subLabel && <p className={\`text-xs mt-2 font-medium \${theme === 'dark' ? 'text-white/70' : 'text-on-surface-variant'}\`}>{subLabel}</p>}
  </div>
);

const LedgerRow = ({ id, date, time, amount, sender, recipient, status, statusType, initial }) => {
  const statusColors = {
    success: \"bg-emerald-100 text-emerald-800 border-emerald-200\",
    error: \"bg-error-container text-on-error-container border-error/20\"
  };

  return (
    <tr className=\"hover:bg-surface-container-low transition-colors group\">
      <td className=\"px-8 py-6\">
        <span className=\"text-sm font-mono text-primary font-bold opacity-80 group-hover:opacity-100 transition-opacity\">{id}</span>
      </td>
      <td className=\"px-8 py-6\">
        <div className=\"flex flex-col\">
          <span className=\"text-sm font-bold text-on-surface\">{date}</span>
          <span className=\"text-xs text-on-surface-variant opacity-60\">{time}</span>
        </div>
      </td>
      <td className=\"px-8 py-6\">
        <span className=\"text-sm font-bold text-on-surface tracking-tight\">{amount}</span>
      </td>
      <td className=\"px-8 py-6\">
        <div className=\"flex items-center gap-3\">
          <div className=\"w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-[10px] font-bold text-primary shadow-sm border border-white\">{initial}</div>
          <span className=\"text-sm font-medium text-on-surface\">{sender}</span>
        </div>
      </td>
      <td className=\"px-8 py-6\">
        <span className=\"text-sm text-on-surface-variant opacity-80\">{recipient}</span>
      </td>
      <td className=\"px-8 py-6 text-center\">
        <span className={\`px-4 py-1 rounded-full text-xs font-bold border shadow-sm \${statusColors[statusType]}\`}>{status}</span>
      </td>
      <td className=\"px-8 py-6 text-left\">
        <button className=\"p-2 opacity-0 group-hover:opacity-100 transition-all hover:bg-surface-container-high rounded-lg text-on-surface-variant\">
          <span className=\"material-symbols-outlined text-sm\">more_vert</span>
        </button>
      </td>
    </tr>
  );
};

export default TransactionHistory;
EOF

# Component: UserReports.jsx
cat <<EOF > src/pages/Admin/UserReports.jsx
import React from 'react';

const UserReports = () => {
  return (
    <div className=\"animate-in fade-in slide-in-from-bottom-4 duration-700 p-margin-desktop space-y-10\">
      {/* Page Header */}
      <div className=\"mb-8\">
        <h2 className=\"font-display-lg text-display-lg text-primary mb-2\">التقارير التحليلية</h2>
        <p className=\"font-body-lg text-on-surface-variant opacity-80\">تحليل البيانات والذكاء الاصطناعي لدعم اتخاذ القرار وتحسين كفاءة العطاء.</p>
      </div>

      {/* Report Summary Cards */}
      <div className=\"grid grid-cols-1 md:grid-cols-3 gap-8\">
        <ReportCard title=\"تقرير النمو السنوي\" desc=\"تحليل مقارن للتبرعات والمتطوعين خلال العام الحالي.\" icon=\"analytics\" />
        <ReportCard title=\"تحليل التأثير الجغرافي\" desc=\"توزيع المساعدات والمستفيدين حسب المناطق الجغرافية.\" icon=\"map\" />
        <ReportCard title=\"كفاءة العمليات\" desc=\"قياس سرعة معالجة الطلبات وتحقيق أهداف المنظمة.\" icon=\"speed\" />
      </div>

      {/* AI Intelligence Section */}
      <section className=\"mt-12 p-12 rounded-[40px] bg-gradient-to-br from-primary to-secondary text-on-primary overflow-hidden relative shadow-2xl\">
        <div className=\"relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center\">
          <div>
            <div className=\"inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6 backdrop-blur-md border border-white/20\">
              <span className=\"material-symbols-outlined text-sm animate-pulse\">auto_awesome</span>
              <span className=\"text-xs font-bold uppercase tracking-widest\">مدعوم بالذكاء الاصطناعي</span>
            </div>
            <h3 className=\"font-display-lg text-headline-md mb-6 leading-tight\">اكتشف رؤى أعمق حول مجتمع العطاء الخاص بك</h3>
            <p className=\"text-lg opacity-90 mb-10 leading-relaxed font-light\">
              تستخدم منصة الكرامة أحدث خوارزميات الذكاء الاصطناعي لتحليل سلوك المتبرعين، وتوقع احتياجات المستفيدين، وتقديم توصيات ذكية لتحسين توزيع الموارد.
            </p>
            <div className=\"flex gap-4\">
              <button className=\"px-10 py-4 bg-white text-primary rounded-2xl font-bold flex items-center gap-3 shadow-lg hover:scale-105 active:scale-95 transition-all\">
                إنشاء تقرير ذكي الآن
              </button>
              <button className=\"px-10 py-4 bg-white/10 text-white border border-white/30 rounded-2xl font-bold flex items-center gap-3 backdrop-blur-md hover:bg-white/20 transition-all\">
                عرض النماذج السابقة
              </button>
            </div>
          </div>
          <div className=\"relative\">
            <div className=\"bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 shadow-2xl relative z-10\">
              <div className=\"space-y-6\">
                <ReportPreviewItem label=\"نمو التبرعات\" percent=\"+24%\" color=\"bg-emerald-400\" />
                <ReportPreviewItem label=\"رضا المستفيدين\" percent=\"92%\" color=\"bg-blue-400\" />
                <ReportPreviewItem label=\"نشاط المتطوعين\" percent=\"+15%\" color=\"bg-amber-400\" />
                <div className=\"pt-6 border-t border-white/10 flex justify-between items-center\">
                  <span className=\"text-sm opacity-60\">تحديث: منذ 5 دقائق</span>
                  <span className=\"material-symbols-outlined text-white/40\">refresh</span>
                </div>
              </div>
            </div>
            {/* Decorative Orbs */}
            <div className=\"absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse\"></div>
            <div className=\"absolute -bottom-20 -left-20 w-48 h-48 bg-secondary-container/20 rounded-full blur-3xl\"></div>
          </div>
        </div>
      </section>

      {/* Export Section */}
      <section className=\"bg-surface-container-lowest rounded-3xl border border-outline-variant p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm mt-12\">
        <div className=\"flex items-center gap-4\">
          <div className=\"w-14 h-14 bg-primary-fixed rounded-2xl flex items-center justify-center text-primary shadow-inner\">
            <span className=\"material-symbols-outlined text-3xl\">picture_as_pdf</span>
          </div>
          <div>
            <h4 className=\"font-bold text-on-surface\">تصدير جميع البيانات المجمعة</h4>
            <p className=\"text-sm text-on-surface-variant opacity-70\">بصيغة Excel أو PDF أو CSV للفترة المحددة.</p>
          </div>
        </div>
        <button className=\"w-full md:w-auto px-10 py-4 bg-surface-container-high text-on-surface rounded-2xl font-bold hover:bg-surface-container-highest transition-all border border-outline-variant/30\">
          تنزيل التقرير الكامل
        </button>
      </section>
    </div>
  );
};

const ReportCard = ({ title, desc, icon }) => (
  <div className=\"bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group\">
    <div className=\"w-14 h-14 bg-surface-container-low rounded-2xl flex items-center justify-center text-on-surface-variant mb-6 group-hover:bg-primary group-hover:text-on-primary transition-all shadow-inner\">
      <span className=\"material-symbols-outlined text-3xl transition-transform group-hover:scale-110\">{icon}</span>
    </div>
    <h4 className=\"font-headline-sm text-headline-sm mb-2 group-hover:text-primary transition-colors\">{title}</h4>
    <p className=\"text-on-surface-variant text-sm opacity-80 leading-relaxed\">{desc}</p>
    <button className=\"mt-8 text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all text-sm\">
      تحميل التقرير <span className=\"material-symbols-outlined text-sm\">arrow_left</span>
    </button>
  </div>
);

const ReportPreviewItem = ({ label, percent, color }) => (
  <div className=\"space-y-2\">
    <div className=\"flex justify-between items-end\">
      <span className=\"text-sm font-bold opacity-80\">{label}</span>
      <span className=\"text-lg font-display-lg\">{percent}</span>
    </div>
    <div className=\"w-full bg-white/10 h-2 rounded-full overflow-hidden shadow-inner\">
      <div className={\`h-full rounded-full \${color} shadow-lg\`} style={{ width: percent.includes('+') ? percent.replace('+', '') : percent }}></div>
    </div>
  </div>
);

export default UserReports;
EOF

echo \"All Admin Dashboard components have been successfully created.\"
