import React, { useState, useEffect } from 'react';
import beneficiaryService from '../../services/beneficiary.service';
import toast from 'react-hot-toast';

const BeneficiaryHome = () => {
  const [requestStatus, setRequestStatus] = useState(null);
  const [thanksMessage, setThanksMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statusData, thanksData] = await Promise.all([
          beneficiaryService.getRequestStatus().catch(() => null),
          beneficiaryService.getThanksMessage().catch(() => null)
        ]);
        setRequestStatus(statusData);
        if (thanksData && thanksData.message) {
          setThanksMessage(thanksData.message);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleApply = async () => {
    try {
      toast.loading('جاري تقديم الطلب...', { id: 'apply' });
      await beneficiaryService.applySupport({ title: 'طلب دعم جديد', amount: 5000 });
      toast.success('تم تقديم الطلب بنجاح', { id: 'apply' });
    } catch (error) {
      toast.error('فشل تقديم الطلب', { id: 'apply' });
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-[60vh]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Greeting */}
      <section className="mb-12">
        <div className="relative overflow-hidden rounded-3xl p-12 bg-primary text-on-primary shadow-xl">
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-display-lg text-display-lg mb-4">نحن هنا لنساندك</h2>
            <p className="font-body-lg text-body-lg opacity-90 mb-8">{thanksMessage || 'منصة الخير تضمن لك وصول المساعدات بكل كرامة وخصوصية. تابع طلباتك أو قدم طلباً جديداً بكل سهولة.'}</p>
            <button onClick={handleApply} className="bg-surface text-primary px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-lg">
              <span className="material-symbols-outlined">add_circle</span>
              تقديم طلب جديد
            </button>
          </div>
          <div className="absolute top-0 left-0 w-1/2 h-full">
            <img
              className="w-full h-full object-cover opacity-30 mix-blend-overlay"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4elpdhtM9IHElXj3un7CXperlzOgbFORSUQCbZ_S_gUYRstEW-rEDwxsb-wtmk49A4ydN98thHsmdP8bYy3suRP6ZYooKYVvAkUqiFzoruZHt81MRjiAKWXIT6_L1rYVDffUHEwcZUurh2C3SKXEkXbVxvJjD8GpP4j9rpsmgBMTL2B1h1GGYFlAiXIGBaxfiSxmZw4AJDSxAlN-GKCf6sSdZRufIJdqQndZthYUeQlqDPlT60U95aUhe6CJesQAcpnktnRNW-ni_"
              alt="Hope and security"
            />
          </div>
        </div>
      </section>

      {/* Request Status Stepper */}
      <section className="mb-12">
        <h3 className="font-headline-md text-headline-md text-on-surface mb-6 flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-4xl">pending_actions</span>
          حالة طلبك الحالي
        </h3>
        <div className="bg-surface/70 backdrop-blur-xl border border-outline-variant/30 rounded-3xl p-10 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <div>
              <span className="text-on-surface-variant">رقم الطلب: #{requestStatus?.id || 'AID-2024-8842'}</span>
              <h4 className="font-headline-sm text-headline-sm text-primary mt-1">{requestStatus?.title || 'ترميم منزل - أسرة أحمد'}</h4>
            </div>
            <div className="bg-primary-container/20 text-primary px-4 py-2 rounded-full font-bold">{requestStatus?.status || 'مكتمل بنسبة ٦٥٪'}</div>
          </div>
          <div className="relative flex items-center justify-between">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-surface-variant -translate-y-1/2 z-0"></div>
            <div className="absolute top-1/2 left-1/3 w-2/3 h-1 bg-primary -translate-y-1/2 z-0"></div>

            <Step icon="description" title="تحت المراجعة" date={requestStatus?.date || '١٢ مايو ٢٠٢٤'} active />
            <Step icon="verified" title="تم التحقق" date="١٥ مايو ٢٠٢٤" active={requestStatus?.status === 'مكتمل' || requestStatus?.status === 'مقبول'} />
            <Step icon="volunteer_activism" title="بدء التمويل" date="جاري الآن" current={requestStatus?.status === 'قيد التنفيذ' || !requestStatus} />
            <Step icon="task_alt" title="تم التنفيذ" date="قريباً" active={requestStatus?.status === 'مكتمل'} />
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <div className="grid grid-cols-12 gap-gutter">
        {/* Messaging Center */}
        <div className="col-span-12 lg:col-span-8 bg-surface/70 backdrop-blur-xl border border-outline-variant/30 rounded-3xl p-8 h-[500px] flex flex-col shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">chat_bubble</span>
              مركز المراسلة الآمن
            </h3>
            <span className="bg-error-container text-on-error-container px-3 py-1 rounded-lg text-sm font-bold">٢ رسائل جديدة</span>
          </div>
          <div className="flex-grow overflow-y-auto space-y-4 pr-2">
            <Message
              received
              sender="الجمعية الخيرية المركزية"
              text="السلام عليكم سيد أحمد، لقد تم قبول طلبكم المبدئي ونحتاج لتحديث صورة الهوية الوطنية."
              time="١٠:٣٠ صباحاً"
            />
            <Message
              sender="أنت"
              text="وعليكم السلام، شكراً جزيلاً. سأقوم برفع الوثائق المطلوبة الآن عبر قسم 'رفع المستندات'."
              time="١٠:٤٥ صباحاً"
            />
          </div>
          <div className="mt-6 flex gap-4">
            <input
              className="flex-grow bg-surface-container-low border-none rounded-2xl px-6 focus:ring-2 focus:ring-primary transition-all"
              placeholder="اكتب رسالتك هنا..."
              type="text"
            />
            <button className="bg-primary text-on-primary w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-primary/90 shadow-md">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>

        {/* Support Center */}
        <div className="col-span-12 lg:col-span-4 space-y-gutter">
          <div className="bg-secondary-container text-on-secondary-container rounded-3xl p-8 shadow-sm">
            <h3 className="font-headline-sm text-headline-sm mb-4">مركز الدعم</h3>
            <p className="opacity-80 mb-6">نحن معك في كل خطوة. إذا واجهت أي صعوبة، لا تتردد في التواصل معنا.</p>
            <div className="space-y-3">
              <button className="w-full bg-on-secondary-fixed text-on-primary-fixed-variant flex items-center justify-center gap-3 py-4 rounded-2xl font-bold hover:opacity-90 transition-opacity">
                <span className="material-symbols-outlined">call</span>
                اتصل بنا: ٨٠٠-١٢٣-٤٥٦
              </button>
              <button className="w-full bg-surface/50 text-on-surface flex items-center justify-center gap-3 py-4 rounded-2xl font-bold hover:bg-surface/80 transition-colors">
                <span className="material-symbols-outlined">help_center</span>
                الأسئلة الشائعة
              </button>
            </div>
          </div>
          <div className="bg-surface/70 backdrop-blur-xl border border-primary/10 rounded-3xl p-8 shadow-sm text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
              <span className="material-symbols-outlined text-3xl">verified_user</span>
            </div>
            <h4 className="font-headline-sm text-primary mb-2">خصوصيتك أولويتنا</h4>
            <p className="text-on-surface-variant text-sm">يتم تشفير جميع بياناتك ووثائقك وفق أعلى معايير الأمان العالمية لضمان راحتك وخصوصيتك.</p>
          </div>
        </div>
      </div>

      {/* Documents Upload Area */}
      <section className="mt-12">
        <h3 className="font-headline-md text-headline-md text-on-surface mb-6">المستندات والملفات</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <UploadCard title="إثبات الهوية" sub="PDF or JPG (Max 5MB)" />
          <UploadCard title="فاتورة الخدمات" sub="كهرباء أو مياه حديثة" />
          <UploadCard title="إضافة مستند آخر" sub="تقارير طبية أو أخرى" icon="add_circle" />
        </div>
      </section>
    </div>
  );
};

const Step = ({ icon, title, date, active, current }) => (
  <div className="relative z-10 flex flex-col items-center gap-3 group">
    <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 
      ${active ? 'bg-primary text-on-primary' : current ? 'bg-primary-container text-on-primary-container animate-pulse' : 'bg-surface-variant text-outline'}`}>
      <span className="material-symbols-outlined">{icon}</span>
    </div>
    <span className={`font-bold ${active || current ? 'text-on-surface' : 'text-outline'}`}>{title}</span>
    <span className="text-xs text-on-surface-variant">{date}</span>
  </div>
);

const Message = ({ sender, text, time, received }) => (
  <div className={`flex items-start gap-4 ${received ? '' : 'flex-row-reverse'}`}>
    {received && <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center shrink-0">
      <span className="material-symbols-outlined text-on-surface-variant">person</span>
    </div>}
    <div className={`rounded-2xl p-4 max-w-[80%] ${received ? 'bg-surface-container-high rounded-tr-none' : 'bg-primary text-on-primary rounded-tl-none'}`}>
      <p className={`text-sm font-bold mb-1 ${received ? 'text-on-surface-variant' : 'text-on-primary opacity-80'}`}>{sender}</p>
      <p className="font-body-md">{text}</p>
      <span className={`text-[10px] mt-2 block ${received ? 'text-outline' : 'text-on-primary-container text-left'}`}>{time}</span>
    </div>
  </div>
);

const UploadCard = ({ title, sub, icon = "upload_file" }) => (
  <div className="border-2 border-dashed border-outline-variant/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors group cursor-pointer">
    <span className="material-symbols-outlined text-4xl text-outline mb-3 group-hover:text-primary transition-colors">{icon}</span>
    <p className="font-bold text-on-surface">{title}</p>
    <p className="text-xs text-on-surface-variant mt-1">{sub}</p>
  </div>
);

export default BeneficiaryHome;
