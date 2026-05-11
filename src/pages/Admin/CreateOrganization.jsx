import React from 'react';

const CreateOrganization = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 p-12 max-w-5xl mx-auto">
      {/* Breadcrumbs */}
      <nav className="flex mb-8 gap-2 text-on-surface-variant font-body-md items-center">
        <a className="hover:text-primary transition-colors" href="#">المنظمات</a>
        <span className="material-symbols-outlined text-[16px]">chevron_left</span>
        <span className="text-primary font-semibold">إنشاء منظمة جديدة</span>
      </nav>

      {/* Form Card */}
      <section className="bg-surface-container-lowest rounded-[32px] p-10 shadow-sm border border-outline-variant relative overflow-hidden backdrop-blur-xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
        <header className="mb-10">
          <h2 className="text-headline-md font-headline-md text-primary mb-2">تسجيل منظمة جديدة</h2>
          <p className="text-on-surface-variant font-body-md opacity-80">يرجى إدخال التفاصيل الدقيقة للمنظمة لضمان عملية التحقق بسلاسة.</p>
        </header>
        
        <form className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="block text-on-surface font-semibold font-body-md mr-1">اسم المنظمة</label>
              <input className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-6 py-4 rounded-t-2xl transition-all text-body-md" placeholder="مثلاً: جمعية الأمل الخيرية" type="text" />
            </div>
            <div className="space-y-2">
              <label className="block text-on-surface font-semibold font-body-md mr-1">رقم الترخيص</label>
              <input className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-6 py-4 rounded-t-2xl transition-all text-body-md" placeholder="000-000-000" type="text" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-on-surface font-semibold font-body-md mr-1">وصف المنظمة</label>
            <textarea className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-6 py-4 rounded-t-2xl transition-all text-body-md resize-none" placeholder="اكتب نبذة عن رؤية المنظمة وأهدافها..." rows="4"></textarea>
          </div>

          <div className="space-y-4">
            <label className="block text-on-surface font-semibold font-body-md mr-1">ملفات الترخيص</label>
            <div className="group relative border-2 border-dashed border-outline-variant hover:border-primary rounded-[24px] p-12 transition-all cursor-pointer bg-surface-container-low/30 hover:bg-surface-container-low flex flex-col items-center justify-center text-center shadow-inner">
              <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
                <span className="material-symbols-outlined text-primary text-[32px]">cloud_upload</span>
              </div>
              <h3 className="text-headline-sm font-headline-sm text-on-surface mb-2">اسحب الملفات هنا أو اضغط للرفع</h3>
              <p className="text-on-surface-variant font-body-md max-w-sm opacity-70">
                يرجى إرفاق نسخة طبق الأصل من الترخيص الرسمي (PDF, JPG, PNG). الحد الأقصى للملف 10 ميجابايت.
              </p>
              <input className="absolute inset-0 opacity-0 cursor-pointer" type="file" />
            </div>
          </div>

          <div className="pt-8 flex items-center justify-end gap-4">
            <button className="px-8 py-3 rounded-full font-body-md text-on-surface hover:bg-surface-container-high transition-all" type="button">إلغاء</button>
            <button className="px-10 py-3 bg-gradient-to-r from-primary to-secondary text-on-primary rounded-full font-body-md font-semibold shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 transition-all flex items-center gap-2" type="submit">
              <span className="material-symbols-outlined">save</span>
              حفظ وإنشاء المنظمة
            </button>
          </div>
        </form>
      </section>

      {/* Decorative Visual Sidebar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <InfoCard icon="verified_user" title="تحقق آمن" desc="تتم مراجعة جميع الوثائق يدوياً لضمان النزاهة." color="bg-tertiary-fixed text-on-tertiary-fixed" />
        <InfoCard icon="speed" title="معالجة سريعة" desc="يستغرق تفعيل الحساب عادةً أقل من 24 ساعة عمل." color="bg-primary-fixed text-on-primary-fixed" />
        <InfoCard icon="support_agent" title="دعم فني" desc="فريقنا متاح لمساعدتك في أي استفسار قانوني." color="bg-secondary-fixed text-on-secondary-fixed" />
      </div>
    </div>
  );
};

const InfoCard = ({ icon, title, desc, color }) => (
  <div className="bg-surface-bright p-6 rounded-[24px] border border-outline-variant/30 flex gap-4 items-start shadow-sm hover:shadow-md transition-shadow">
    <div className={`p-3 rounded-xl shadow-sm ${color}`}>
      <span className="material-symbols-outlined">{icon}</span>
    </div>
    <div>
      <h4 className="font-headline-sm text-sm font-bold text-on-surface mb-1">{title}</h4>
      <p className="text-xs text-on-surface-variant leading-relaxed opacity-80">{desc}</p>
    </div>
  </div>
);

export default CreateOrganization;
