import React from 'react';

const ViewRequests = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-[1400px] mx-auto p-8">
      <header className="mb-8">
        <h2 className="font-headline-md text-headline-md text-on-background mb-2">مراجعة طلبات المستفيدين</h2>
        <p className="text-body-lg text-on-surface-variant">لديك 12 طلباً بانتظار المراجعة والتدقيق اليوم.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Pending Requests Table Section */}
        <section className="lg:col-span-5 bg-surface-container-lowest rounded-3xl shadow-sm overflow-hidden border border-outline-variant">
          <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/30">
            <h3 className="font-headline-sm text-headline-sm">الطلبات المعلقة</h3>
            <span className="bg-primary-container text-on-primary-fixed-variant px-4 py-1 rounded-full text-label-caps font-bold shadow-sm">12 طلب</span>
          </div>
          <div className="overflow-y-auto max-h-[700px] custom-scrollbar">
            <table className="w-full text-right border-collapse">
              <thead className="bg-surface-container-low text-on-surface-variant font-label-caps text-sm sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-6 py-4 font-bold">المستفيد</th>
                  <th className="px-6 py-4 font-bold">الفئة</th>
                  <th className="px-6 py-4 font-bold">التاريخ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                <RequestItem name="فاطمة علي" id="#RE-9021" category="طبية" catColor="bg-tertiary-fixed text-on-tertiary-fixed-variant" date="24 مايو 2024" active initial="ف" />
                <RequestItem name="محمد حسن" id="#RE-8842" category="تعليمية" catColor="bg-surface-variant text-on-surface-variant" date="23 مايو 2024" initial="م" />
                <RequestItem name="سارة محمود" id="#RE-8710" category="سكنية" catColor="bg-surface-variant text-on-surface-variant" date="22 مايو 2024" initial="س" />
                <RequestItem name="ياسين إبراهيم" id="#RE-8655" category="غذاء" catColor="bg-surface-variant text-on-surface-variant" date="22 مايو 2024" initial="ي" />
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed View Area */}
        <section className="lg:col-span-7 space-y-8">
          <div className="bg-surface/80 backdrop-blur-xl rounded-3xl shadow-lg border border-outline-variant overflow-hidden">
            {/* Detail Header */}
            <div className="p-8 bg-gradient-to-l from-primary/10 to-transparent border-b border-outline-variant flex justify-between items-start">
              <div className="flex gap-6 items-center">
                <img className="w-20 h-20 rounded-2xl object-cover shadow-md border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiS36Z7fuoGAsVE3xXSc19Z2q7plJbPnZsjcciPTW92-Ss545peLSmekIf2u_ZnpFA_6MlRJcsYLnXT_m9UTyxdt-nwkhR-llGnhYk1lu9bMPN0rYlDGF3mvYbn23px869QRXuh8qlJi6Qe5DRtPv2tfUd_xP5PmXWf1tFWgsHJkFwmo5jgFHeTySurMhaWD4Fsdwk3sUrqywh3MnuAFc7KhrSuefmm3YHoPUd0r3xy-3FzvQs0aPk_2-6tJQAtgWeiRQk-EZuSE6v" alt="Fatima Ali" />
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-background">فاطمة علي</h3>
                  <p className="text-body-md text-on-surface-variant opacity-80">أرملة، 34 عاماً • الرياض، المملكة العربية السعودية</p>
                  <div className="flex gap-2 mt-3">
                    <span className="flex items-center gap-1 text-xs font-bold text-primary bg-primary-fixed px-3 py-1 rounded-md shadow-sm">
                      <span className="material-symbols-outlined text-sm">verified</span> هوية محققة
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold text-error bg-error-container/20 px-3 py-1 rounded-md shadow-sm animate-pulse">
                      <span className="material-symbols-outlined text-sm">priority_high</span> طلب عاجل
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-left">
                <p className="text-label-caps text-on-surface-variant mb-1 opacity-70">تاريخ تقديم الطلب</p>
                <p className="font-bold text-body-md text-on-surface">24 مايو 2024 (منذ يومين)</p>
              </div>
            </div>

            {/* Personal Data & Reason */}
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h4 className="font-bold text-body-lg text-primary mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined">description</span> سبب الطلب
                </h4>
                <div className="bg-surface-container-low/50 p-6 rounded-2xl border border-outline-variant/10">
                  <p className="text-body-md text-on-surface leading-relaxed italic">
                    "تحتاج ابنتي الصغرى إلى عملية جراحية عاجلة في القلب. لقد استنفدت جميع المدخرات في الفحوصات الأولية والأدوية. المشفى طلب دفعة أولى لإجراء العملية في أقرب وقت ممكن لضمان استقرار حالتها الصحية."
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <h4 className="font-bold text-body-lg text-primary mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined">info</span> بيانات إضافية
                </h4>
                <div className="grid grid-cols-2 gap-6">
                  <DataItem label="عدد التابعين" value="3 أطفال" />
                  <DataItem label="الدخل الشهري" value="2,500 ر.س" color="text-error" />
                  <div className="col-span-2">
                    <DataItem label="نوع المسكن" value="إيجار (15,000 ر.س/سنوياً)" />
                  </div>
                </div>
              </div>
            </div>

            {/* Documents Section */}
            <div className="px-8 pb-8">
              <h4 className="font-bold text-body-lg text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined">attachment</span> المستندات المرفقة
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <DocThumb label="بطاقة الهوية" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnozY3Af3dFVcWzRwitfhRwisnl6VxH7b7dB639AqTHbWPCUC1HyiA3flghzRhrmDPD06yxLEh4TM2z8S1gkmtOxofvbaWdTkPTCETq-Szac9ABu2-LozSl3OOCka0rLa112FARinFdUsF_HRFp4EDTXqvQkh5x9lEldQ99oPFL0EjYDEYjD4Z7gKqQWByBKh4kN8XpJS-ngT-0aa7o7HeNWj2Di1gHH91QXUFUxecVlQrU_LpU6wX0VnIK0-MvLDcTaiGI05H7YKm" />
                <DocThumb label="التقرير الطبي" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArji9SbSzWcy153_Luh55FNTYnUtIDidxagUNQJiWnxL9RWxpN3PXmKxdDn9PZPYlD18Ep_bB7s4_wnCdo3F6PL-JX7bk8LHsvZ7oUVgoog70wUzurDudx_1BxGK-Ji4LthMMD9M33bUMn3Q6rERMy0EkzOWmP0hmHBX9NLZOKA2jidHL-39-ytFMWRHgxt8LdThE9PJaciFCWXM8wq9YYDG2gX--H5ub7D3X7VO614aga2-4Nf0NLUBvSK-jZ5MONwfXUa2z9xbG2" />
                <DocThumb label="كشف الحساب" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6haG7qO7Wu6xjTWdaXmWGKNbyOx-MKe8RohHaFePrHARmE75AHQPlUccVMVTRPYdf7yGy5Xts1Kw6ebQanuoyG072Iix_MIcqlDwnqZyISDGKpvsAowtsMRKnhrt1bJl3sCk4e25-ZOhEsC6sAlJEv2vgPote60lb6-Kk1BBWm-yBImZdRmVHy89az-2pYOtWhsrwYBms2PK-kQgtz1bwNMuArFgvonoAlC2N-D-eYxEtxZ94etvqPyjNkSwm0-vybdkFdjvirnyj" />
              </div>
            </div>

            {/* Actions Footer */}
            <div className="p-8 bg-surface-container-high/50 flex flex-col sm:flex-row gap-4 justify-between items-center border-t border-outline-variant">
              <div className="flex gap-3">
                <button className="px-8 py-3 bg-error text-on-error rounded-2xl font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-md">
                  <span className="material-symbols-outlined">block</span> رفض الطلب
                </button>
                <button className="px-8 py-3 bg-surface-container-lowest text-on-surface-variant border border-outline-variant rounded-2xl font-bold flex items-center gap-2 hover:bg-surface-container-high transition-all">
                  <span className="material-symbols-outlined">edit</span> طلب نواقص
                </button>
              </div>
              <button className="w-full sm:w-auto px-12 py-4 bg-gradient-to-l from-emerald-600 to-blue-600 text-white rounded-2xl font-bold text-body-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-xl shadow-emerald-600/20">
                <span className="material-symbols-outlined">check_circle</span> اعتماد الطلب النهائي
              </button>
            </div>
          </div>

          {/* Timeline / Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
            <div className="p-6 bg-surface-container-lowest rounded-3xl border border-outline-variant shadow-sm">
              <h5 className="font-bold text-body-md mb-4 flex items-center gap-2 text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">history</span> السجل السابق
              </h5>
              <div className="space-y-4 opacity-80">
                <HistoryItem label="طلب سلة غذائية" status="مكتمل" color="bg-emerald-100 text-emerald-800" />
                <HistoryItem label="دعم إيجار 2023" status="مكتمل" color="bg-emerald-100 text-emerald-800" />
              </div>
            </div>
            <div className="p-6 bg-surface-container-lowest rounded-3xl border border-outline-variant shadow-sm">
              <h5 className="font-bold text-body-md mb-4 flex items-center gap-2 text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">psychology</span> ملاحظات المدقق
              </h5>
              <p className="text-sm text-on-surface-variant italic leading-relaxed opacity-90">
                "تم التحقق من بيانات الهوية عبر الربط الحكومي. التقرير الطبي حديث وصادر من جهة معتمدة."
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const RequestItem = ({ name, id, category, catColor, date, initial, active }) => (
  <tr className={`hover:bg-primary/5 cursor-pointer transition-colors ${active ? 'bg-primary/5 border-r-4 border-primary' : ''}`}>
    <td className="px-6 py-5">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-sm ${active ? 'bg-secondary-container text-primary' : 'bg-surface-container-high text-on-surface-variant'}`}>{initial}</div>
        <div>
          <p className="font-bold text-body-md text-on-surface">{name}</p>
          <p className="text-xs text-on-surface-variant opacity-60">ID: {id}</p>
        </div>
      </div>
    </td>
    <td className="px-6 py-5">
      <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${catColor}`}>{category}</span>
    </td>
    <td className="px-6 py-5 text-on-surface-variant text-sm opacity-80">{date}</td>
  </tr>
);

const DataItem = ({ label, value, color = "text-on-surface" }) => (
  <div>
    <p className="text-xs text-on-surface-variant uppercase font-bold tracking-wider opacity-60">{label}</p>
    <p className={`font-bold text-body-md ${color}`}>{value}</p>
  </div>
);

const DocThumb = ({ label, src }) => (
  <div className="group relative overflow-hidden rounded-xl border border-outline-variant aspect-video cursor-pointer hover:border-primary transition-all shadow-sm">
    <img className="w-full h-full object-cover" src={src} alt={label} />
    <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
      <span className="material-symbols-outlined text-white text-3xl">zoom_in</span>
    </div>
    <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2 text-white text-[10px] text-center font-bold uppercase tracking-widest">{label}</div>
  </div>
);

const HistoryItem = ({ label, status, color }) => (
  <div className="flex items-center justify-between">
    <span className="text-sm font-semibold text-on-surface">{label}</span>
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded shadow-sm ${color}`}>{status}</span>
  </div>
);

export default ViewRequests;
