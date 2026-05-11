import React, { useState, useEffect } from 'react';
import volunteeringService from '../../services/volunteering.service';
import toast from 'react-hot-toast';

const Volunteer = () => {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        const data = await volunteeringService.getAll();
        if (data && data.length > 0) {
          setOpportunities(data);
        } else {
          // Fallback static data
          setOpportunities([
            { id: 1, title: "تشجير الحي السكني", category: "بيئة", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ4I9JdVOwZWwjVQodA3JCOeAMCYsUwZ6qhw3-iVtc9BWVzY3lz2MCO_kBielvgXe6JHOCNAgYY5Ivj1SJxnaJV9T9Pt3DpEvoFi3WSjlmmFOOBviUexcQZyXI9Ni9yfrTl7uor5WXhjTebQlehQ6B2gpf3qq_QzahDymHXpfKaInjKIntrAZfJT4PEidcR6AtF0pFR57WepowWeVG1oX5irxFVV1KEPah4vhE2-Irk-KbPal3OUqxxMalhfe3Tqv5-5MwBLffLsUf", location: "الخرج - حي الهدا", date: "2024-05-20", hours: 4, seats: 15, icon: "park" },
            { id: 2, title: "توزيع وجبات إفطار", category: "إطعام", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVrD8k211qa-pXGKYTwTgtHMTIiFSu3jtnCroogbAGYHOlV0sRo1g6-ygQSUh79dimrGT2wXT4hZ9NgOcJf8aftfNM4BrjzvEJhBPgwslbrLmAfHkZFcp16rfo2LBaDlJhyTDrs9NZEP3ODrVV8HIoRYjULTdaj-vNWxroTeeKWUVeh-nef01k06FqpFKsa0LLSDtk1gACOt2oiAb4h9cS2DFL8cXpP2q51t1pFN6a42cgEMN-ViCqWEEBwm8egW7azJjI8c_k74eV", location: "الخرج - وسط المدينة", date: "2024-05-15", hours: 3, seats: 20, icon: "restaurant" },
            { id: 3, title: "تنظيم فعالية ثقافية", category: "ثقافة", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6j-RnYzsf-fiB2J1pN474Fp-i9B9m7OrqQ5BSGbJ7i496Oyn7IxFJX8JjNQ5-D-E8RAOVFQVMnoWPcNO4lac6RRp4pQ1PK6CbAGGavLZVEsk3MKyoFoWV3ng_7I29pm9D6PbhDxYRMvxiSNTJV0N7CvrHgGJGkkw6UVP9XXytxDY-AWgA7AFmHpCnbPea7zmMi6tQqqkN-Zi4h2A-w61SJ3txlnYkzCACYFofAOIdWUOCBW1wq1j-vzp6QlL7rhpasF-WSyXC-Nwv", location: "الخرج - المركز الثقافي", date: "2024-06-01", hours: 6, seats: 10, icon: "event" }
          ]);
        }
      } catch (error) {
        toast.error('فشل جلب الفرص التطوعية');
        setOpportunities([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOpportunities();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center min-h-[60vh]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
  }

  return (
    <div className="py-8 px-4">
      <div className="mb-12 text-center">
        <h2 className="font-display-lg text-display-lg text-primary mb-4">فرص تطوعية</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">كن جزءاً من التغيير الإيجابي في مجتمعك.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {opportunities.map(opp => (
          <VolunteerCard key={opp.id} {...opp} />
        ))}
      </div>
    </div>
  );
};

const VolunteerCard = ({ id, title, category, image, location, date, hours, seats, icon }) => {
  const [applying, setApplying] = useState(false);

  const handleApply = async () => {
    setApplying(true);
    try {
      await volunteeringService.apply(id);
      toast.success('تم التسجيل في الفرصة التطوعية بنجاح');
    } catch (error) {
      toast.error('حدث خطأ أثناء التسجيل');
    } finally {
      setApplying(false);
    }
  };

  return (
    <div className="bg-surface rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 group hover:-translate-y-2 transition-transform duration-500">
      <div className="relative h-48">
        <img src={image || "https://placehold.co/600x400/png"} alt={title} className="w-full h-full object-cover" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-label-caps font-semibold text-secondary">
          {category || 'عام'}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="material-symbols-outlined text-secondary">{icon || 'event'}</span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">{title}</h3>
        </div>
        
        <div className="space-y-3 mb-6">
          <Detail icon="location_on" text={location || 'غير محدد'} />
          <Detail icon="calendar_today" text={date ? new Date(date).toLocaleDateString('ar-SA') : 'تاريخ غير محدد'} />
          <Detail icon="schedule" text={`${hours || 0} ساعات`} />
          <Detail icon="groups" text={`${seats || 0} مقاعد متاحة`} />
        </div>

        <button 
          onClick={handleApply} 
          disabled={applying}
          className="w-full bg-secondary text-on-secondary py-3 rounded-xl font-bold hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
        >
          <span>{applying ? 'جاري التسجيل...' : 'تطوع الآن'}</span>
          <span className="material-symbols-outlined">send</span>
        </button>
      </div>
    </div>
  );
};

const Detail = ({ icon, text }) => (
  <div className="flex items-center gap-2 text-on-surface-variant">
    <span className="material-symbols-outlined text-sm">{icon}</span>
    <span className="font-body-md text-body-md">{text}</span>
  </div>
);

export default Volunteer;
