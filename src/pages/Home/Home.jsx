import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import campaignService from '../../services/campaign.service';
import cmsService from '../../services/cms.service';

const Home = () => {
  const navigate = useNavigate();
  const [campaigns, setCampaigns] = useState([]);
  const [stats, setStats] = useState({
    donations: '1.5M+',
    beneficiaries: '45K+',
    volunteers: '12K+',
    opportunities: '850+'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [campaignsData, cmsData] = await Promise.all([
          campaignService.getAll().catch(() => []),
          cmsService.getHomeContent().catch(() => null)
        ]);
        
        if (campaignsData && Array.isArray(campaignsData) && campaignsData.length > 0) {
          setCampaigns(campaignsData.slice(0, 3)); // Show top 3
        } else {
          // Fallback static data if API is empty or fails
          setCampaigns([
            { id: 1, title: 'كفالة أيتام القرى', description: 'توفير الرعاية الشاملة التعليمية والصحية للأيتام في المناطق النائية.', targetAmount: '100,000', progressPercentage: 75, category: 'إغاثة', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqy_AppZDMaoQ0a2AmOZ7wxYHU0MTD9MLpb_FksRnPSg8GdF9YtT6y2odwHEIBj2K-FHrhFulmuHlQLg9EFYNnFsGKMKfSZ8aYgzD9-MiqAVGY8fvvBC4pPpvvi_6cvIsCBWqfDHv-PZ57buarZtM1RyrzcKAwzAAtBtzS3zZg2G3-P1cI6wiHgSInGgHe5imNMG_c8rBfJH_Mfi4izTDbjtw2hHJhyZTR6kBtmXYHkdlgJMSPyjYrvXO4-j0G2U0xYGDSWsH2ExP4' },
            { id: 2, title: 'عمليات العيون المبصرة', description: 'إجراء عمليات سحب المياه البيضاء لإعادة البصر لكبار السن المحتاجين.', targetAmount: '50,000', progressPercentage: 40, category: 'صحة', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGIM4zfomnlS7rK98XXFVOmlNPCmkwIGMZpekA-9OKT5mAwVBZxfpe0gM86yfcXW5PGttkGSoTSx8uM-sI-9sijqLCdhllA0za04oZtbk2FMxzFWgwlnS3A_i__jkn9zYr-nIFsEPn7e4hXR2t9sbe9fhIMvnu57lKzm4NTvzPRAvsGhZH6reLsGmIUIoVVMSEN70RJNqI4jLNhdi28016eGjUD_PWgCYL-vZEUViJUjfsEf11trgKo01N95i5Hny4xRXW7j_rmGSz' },
            { id: 3, title: 'بناء مركز تنمية المهارات', description: 'تجهيز مركز لتدريب الشباب على المهارات التقنية الحديثة لتمكينهم في سوق العمل.', targetAmount: '200,000', progressPercentage: 90, category: 'تنمية', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApETYo7OIVtad3uvPkYFOplTlRDgw4HVQ6_ceusY9AO4pxSbzj75K8ar865IoqmMAnJQ59UaHeIQ5odmp-FbDYdScw3yDXNwulgATND77_7cBxL711GBqs2meXZtp94QR-kcEh-XYDHmerIX8MCaphTyXdUu5A85BQ0I5sovYrqkjkEd__zUU7ccFoYnNxljSxJjWdqhJ-oTlpASdQvq3JDqJb5HHa2wtgJ_Al7ACUzZLhVbwh5l_tei3WWhV5VGLAPzUDlhnqvrMq' }
          ]);
        }

        if (cmsData && cmsData.stats) {
          setStats(cmsData.stats);
        }
      } catch (error) {
        console.error('Error fetching home data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAction = () => {
    navigate('/login');
  };

  return (
    <div className="home-content">
      {/* Cinematic Hero Section */}
      <section className="relative w-full min-h-[819px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-black/40">
          <img 
            alt="Hero Background" 
            className="w-full h-full object-cover object-center" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQVZvHl4O5UJ50tw7ntexGO_ZuOiYVUX8turaScFg7mbYh_sNRfiV1Dj0P2_wocX23YIvRl6sL0JLar8iVAofnLxMrD2WqNWq6-x2kGzY5VpSfukOF6oI3CA-8x8i9Fhu5D0j-M7EoSSE8QGJPdhJ9R0asgTxPxBmdArWMrMOP0NA4Fl_LM8beSVmujobvba0DifI-J68KnZFTyMg4E6QIspV5AobLOnU6lANbthnTyRaLy7gG0N8ME_VzpaNrma5OUXePcjmsnwxy"
          />
        </div>
        <div className="relative z-10 text-center text-white px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto">
          <h1 className="font-display-xl text-display-xl mb-6 drop-shadow-lg">معاً نصنع الأمل ونغيّر الحياة</h1>
          <p className="font-body-lg text-body-lg mb-10 opacity-90 drop-shadow-md">انضم إلى أكبر مجتمع للعطاء في المنطقة. تبرع، تطوع، وكن جزءاً من التغيير الحقيقي.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={handleAction} className="bg-white text-primary px-8 py-4 rounded-full font-headline-sm text-headline-sm hover:bg-surface-container-low transition-all hover-lift shadow-lg">اكتشف الحملات</button>
            <button onClick={handleAction} className="bg-transparent border border-white text-white px-8 py-4 rounded-full font-headline-sm text-headline-sm hover:bg-white/10 transition-all">ابدأ التطوع</button>
          </div>
        </div>
      </section>

      {/* Live Impact Stats */}
      <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto -mt-20 relative z-20">
        <div className="glass-panel rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-gutter text-center soft-shadow">
          <div className="p-4 border-l border-outline-variant/30 last:border-0">
            <div className="font-display-lg text-display-lg text-primary mb-2">{stats.donations}</div>
            <div className="font-body-md text-body-md text-on-surface-variant">ريال تبرعات</div>
          </div>
          <div className="p-4 border-l border-outline-variant/30 last:border-0">
            <div className="font-display-lg text-display-lg text-primary mb-2">{stats.beneficiaries}</div>
            <div className="font-body-md text-body-md text-on-surface-variant">مستفيد</div>
          </div>
          <div className="p-4 border-l border-outline-variant/30 last:border-0">
            <div className="font-display-lg text-display-lg text-primary mb-2">{stats.volunteers}</div>
            <div className="font-body-md text-body-md text-on-surface-variant">متطوع</div>
          </div>
          <div className="p-4 border-l border-outline-variant/30 last:border-0">
            <div className="font-display-lg text-display-lg text-primary mb-2">{stats.opportunities}</div>
            <div className="font-body-md text-body-md text-on-surface-variant">فرصة نشطة</div>
          </div>
        </div>
      </section>

      {/* Urgent Campaigns Section */}
      <section className="py-section-padding px-margin-mobile md:px-margin-desktop bg-surface-container-low">
        <div className="max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display-lg text-display-lg text-on-surface mb-4">حملات عاجلة</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">ساهم في إحداث تأثير فوري لمن هم في أمس الحاجة.</p>
            </div>
            <button onClick={handleAction} className="hidden md:flex items-center text-primary font-label-caps text-label-caps hover:text-primary-container transition-colors">
              عرض الكل <span className="material-symbols-outlined mr-2">arrow_back</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {campaigns.map((campaign, index) => (
              <div key={campaign.id || index} className="bg-surface rounded-[24px] overflow-hidden soft-shadow hover-lift group text-right">
                <div className="relative h-64 overflow-hidden">
                  <img alt={campaign.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={campaign.imageUrl || "https://placehold.co/600x400/png"}/>
                  <span className="absolute top-4 right-4 bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full font-label-caps text-label-caps shadow-sm">{campaign.category || 'عام'}</span>
                </div>
                <div className="p-8">
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-2">{campaign.title}</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">{campaign.description}</p>
                  <div className="mb-4">
                    <div className="flex justify-between font-label-caps text-label-caps text-on-surface-variant mb-2">
                      <span>الهدف: {campaign.targetAmount} ريال</span>
                      <span>تم جمع {campaign.progressPercentage || 0}%</span>
                    </div>
                    <div className="w-full bg-surface-variant rounded-full h-2 overflow-hidden">
                      <div className="bg-primary h-2 rounded-full" style={{width: `${campaign.progressPercentage || 0}%`}}></div>
                    </div>
                  </div>
                  <button onClick={handleAction} className="w-full bg-primary-container text-on-primary-container py-3 rounded-xl font-headline-sm text-headline-sm hover:bg-primary hover:text-on-primary transition-colors">تبرع الآن</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
