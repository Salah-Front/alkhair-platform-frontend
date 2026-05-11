import React, { useState, useEffect } from 'react';
import campaignService from '../../services/campaign.service';
import toast from 'react-hot-toast';

const Donor = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const data = await campaignService.getAll();
        if (data && data.length > 0) {
          setCampaigns(data);
        } else {
          // Fallback static data
          setCampaigns([
            { id: 1, title: "كفالة الأيتام", category: "رعاية اجتماعية", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ4I9JdVOwZWwjVQodA3JCOeAMCYsUwZ6qhw3-iVtc9BWVzY3lz2MCO_kBielvgXe6JHOCNAgYY5Ivj1SJxnaJV9T9Pt3DpEge40vUTTLyPdbtoZQZFb_3TGvjb5kaaHR1PUB4qaY1R1REUTmMYCNTvDrSYjH9xJb7Z0qSQJgKvH4Ubn0XBjheTPrqfXOwLYHSTJmPENA4V6uXuunj-bq1SprnjdhthuyYi2s00rFe8Nbh_d4TacLs511lIA5WA4rHqajj5b2Y_-4F0H6qBZmTQhsNXlSy6UmYFKVyNCKS-E-0ZSkknceYn6FrmE5MDNYpzLwRfe1Rge001mu-sGOD1Gf", raised: 75000, target: 100000, icon: "volunteer_activism" },
            { id: 2, title: "حفر آبار مياه", category: "تنمية مستدامة", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ4I9JdVOwZWwjVQodA3JCOeAMCYsUwZ6qhw3-iVtc9BWVzY3lz2MCO_kBielvgXe6JHOCNAgYY5Ivj1SJxnaJV9T9Pt3DpEvoFi3WSjlmmFOOBviUexcQZyXI9Ni9yfrTl7uor5WXhjTebQlehQ6B2gpf3qq_QzahDymHXpfKaInjKIntrAZfJT4PEidcR6AtF0pFR57WepowWeVG1oX5irxFVV1KEPah4vhE2-Irk-KbPal3OUqxxMalhfe3Tqv5-5MwBLffLsUf", raised: 45000, target: 60000, icon: "water_drop" },
            { id: 3, title: "علاج مرضى السرطان", category: "رعاية صحية", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVrD8k211qa-pXGKYTwTgtHMTIiFSu3jtnCroogbAGYHOlV0sRo1g6-ygQSUh79dimrGT2wXT4hZ9NgOcJf8aftfNM4BrjzvEJhBPgwslbrLmAfHkZFcp16rfo2LBaDlJhyTDrs9NZEP3ODrVV8HIoRYjULTdaj-vNWxroTeeKWUVeh-nef01k06FqpFKsa0LLSDtk1gACOt2oiAb4h9cS2DFL8cXpP2q51t1pFN6a42cgEMN-ViCqWEEBwm8egW7azJjI8c_k74eV", raised: 120000, target: 200000, icon: "medical_services" }
          ]);
        }
      } catch (error) {
        toast.error('فشل جلب الحملات');
        setCampaigns([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCampaigns();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center min-h-[60vh]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
  }

  return (
    <div className="py-8 px-4">
      <div className="mb-12 text-center">
        <h2 className="font-display-lg text-display-lg text-primary mb-4">حملات التبرع</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">ساهم معنا في رسم البسمة وتغيير الحياة.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {campaigns.map(campaign => (
          <DonationCard key={campaign.id} {...campaign} />
        ))}
      </div>
    </div>
  );
};

const DonationCard = ({ title, category, image, raised, target, icon }) => {
  const percentage = Math.min((raised / target) * 100, 100);

  return (
    <div className="bg-surface rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 group hover:-translate-y-2 transition-transform duration-500">
      <div className="relative h-48">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-label-caps font-semibold text-primary">
          {category}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="material-symbols-outlined text-primary">{icon}</span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">{title}</h3>
        </div>
        
        <div className="mb-6">
          <div className="flex justify-between text-body-md mb-2">
            <span className="text-on-surface-variant">المبلغ المجموع: {raised ? raised.toLocaleString() : 0} ريال</span>
            <span className="text-primary font-bold">{Math.round(percentage || 0)}%</span>
          </div>
          <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full transition-all duration-1000" style={{ width: `${percentage || 0}%` }}></div>
          </div>
          <div className="text-right mt-2 text-label-caps text-on-surface-variant">المستهدف: {target ? target.toLocaleString() : 0} ريال</div>
        </div>

        <button className="w-full bg-primary text-on-primary py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
          <span>تبرع الآن</span>
          <span className="material-symbols-outlined">favorite</span>
        </button>
      </div>
    </div>
  );
};

export default Donor;
