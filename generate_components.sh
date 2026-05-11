#!/bin/bash

# Directory paths
USER_PAGES_DIR="src/pages/User"

# Ensure directory exists
mkdir -p "$USER_PAGES_DIR"

# 1. Create Campaigns.jsx
cat <<'COMPONENT_EOF' > "$USER_PAGES_DIR/Campaigns.jsx"
import React from 'react';

const Campaigns = () => {
  return (
    <div className="bg-background text-on-background font-body-md antialiased">
      <main>
        {/* Cinematic Hero */}
        <section className="relative h-[600px] w-full flex items-center justify-center overflow-hidden rounded-3xl mb-12">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Cinematic Hero Image" 
              className="w-full h-full object-cover object-center" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZ4I9JdVOwZWwjVQodA3JCOeAMCYsUwZ6qhw3-iVtc9BWVzY3lz2MCO_kBielvgXe6JHOCNAgYY5Ivj1SJxnaJV9T9Pt3DpEvoFi3WSjlmmFOOBviUexcQZyXI9Ni9yfrTl7uor5WXhjTebQlehQ6B2gpf3qq_QzahDymHXpfKaInjKIntrAZfJT4PEidcR6AtF0pFR57WepowWeVG1oX5irxFVV1KEPah4vhE2-Irk-KbPal3OUqxxMalhfe3Tqv5-5MwBLffLsUf"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-container-max mx-auto px-margin-desktop text-center">
            <h1 className="font-display-xl text-display-xl text-on-surface mb-6 drop-shadow-md">رحلة الأثر الإنساني</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto drop-shadow-sm">شاهد كيف يساهم عطاؤك في تغيير حياة الكثيرين نحو الأفضل. قصة نجاح تتجسد في كل خطوة.</p>
          </div>
        </section>

        {/* Before & After Comparison */}
        <section className="py-12 px-margin-desktop bg-surface-container-lowest rounded-3xl mb-12">
          <div className="max-w-container-max mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display-lg text-display-lg text-primary mb-4">قبل وبعد العطاء</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto">تأثير ملموس وواقع يتغير بفضل مساهماتكم الكريمة.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              {/* Before */}
              <div className="relative rounded-2xl overflow-hidden shadow-sm group">
                <img 
                  alt="Before" 
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVrD8k211qa-pXGKYTwTgtHMTIiFSu3jtnCroogbAGYHOlV0sRo1g6-ygQSUh79dimrGT2wXT4hZ9NgOcJf8aftfNM4BrjzvEJhBPgwslbrLmAfHkZFcp16rfo2LBaDlJhyTDrs9NZEP3ODrVV8HIoRYjULTdaj-vNWxroTeeKWUVeh-nef01k06FqpFKsa0LLSDtk1gACOt2oiAb4h9cS2DFL8cXpP2q51t1pFN6a42cgEMN-ViCqWEEBwm8egW7azJjI8c_k74eV"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <span className="font-label-caps text-label-caps text-white/90 bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">قبل</span>
                  <h3 className="font-headline-sm text-headline-sm text-white mt-2">واقع بحاجة لدعم</h3>
                </div>
              </div>
              {/* After */}
              <div className="relative rounded-2xl overflow-hidden shadow-sm group">
                <img 
                  alt="After" 
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6j-RnYzsf-fiB2J1pN474Fp-i9B9m7OrqQ5BSGbJ7i496Oyn7IxFJX8JjNQ5-D-E8RAOVFQVMnoWPcNO4lac6RRp4pQ1PK6CbAGGavLZVEsk3MKyoFoWV3ng_7I29pm9D6PbhDxYRMvxiSNTJV0N7CvrHgGJGkkw6UVP9XXytxDY-AWgA7AFmHpCnbPea7zmMi6tQqqkN-Zi4h2A-w61SJ3txlnYkzCACYFofAOIdWUOCBW1wq1j-vzp6QlL7rhpasF-WSyXC-Nwv"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary/80 to-transparent p-6">
                  <span className="font-label-caps text-label-caps text-primary-fixed bg-primary/40 px-3 py-1 rounded-full backdrop-blur-sm">بعد</span>
                  <h3 className="font-headline-sm text-headline-sm text-white mt-2">مستقبل مشرق بالأمل</h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Implementation Phases */}
        <section className="py-12 px-margin-desktop bg-surface-container-low rounded-3xl mb-12">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display-lg text-display-lg text-primary mb-4">مراحل التنفيذ</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">رحلة شفافة من التخطيط إلى الأثر المستدام.</p>
            </div>
            <div className="relative border-r-2 border-surface-variant pr-8 space-y-12">
              <Phase 
                icon="architecture" 
                title="التخطيط والدراسة" 
                description="نقوم بدراسة الاحتياجات بعناية وتصميم خطة محكمة لضمان وصول الدعم لمستحقيه بأفضل طريقة ممكنة." 
                active={true}
              />
              <Phase 
                icon="engineering" 
                title="التنفيذ الميداني" 
                description="تتحول الخطط إلى واقع ملموس عبر فرق العمل المتخصصة التي تضمن جودة التنفيذ في كل مرحلة." 
                active={true}
              />
              <Phase 
                icon="rocket_launch" 
                title="الإطلاق والمتابعة" 
                description="افتتاح المشروع ومتابعة أثره المستدام لضمان استمرارية الفائدة للمجتمع." 
                active={false}
              />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-12 px-margin-desktop bg-surface-bright rounded-3xl">
          <div className="max-w-container-max mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display-lg text-display-lg text-primary mb-4">رسائل من القلب</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">كلمات تعكس عمق الأثر الإنساني لعطائكم.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <TestimonialCard 
                quote="لم أكن أتخيل أن حياتي ستتغير بهذه السرعة، بفضل هذا المشروع، استطعت العودة للدراسة وبناء مستقبل أفضل."
                name="سارة أحمد"
                role="مستفيدة من المشروع التعليمي"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuABhoKEabkocq0X4LJC7ZxKSnM9rBBQLIUzOs2Op2dd4mGT8LATNG74IuEzIVm9W0DurEAvL0y1gmQ_EooptTaNCY7tNh8U2ewICt3Osx9P47Rtv1yDaD9h35RyqQUjTAqwRbo7ByiIOC60mClSEEjITmK44SzWPbSuXkNl-CI3IjJAkxBaFQlRp6-JEvG589B7KTFCLSqH2p9NRhwIOvK6ZYU7BAWJmtZv86FpBAPZp5WFPmcfnL7igAr8OKZnaxBbczSRjbwpEl2j"
              />
              <TestimonialCard 
                quote="رؤية السعادة في عيون الأطفال عند افتتاح المركز الجديد كانت لحظة لا تُنسى. فخور بكوني جزءاً من هذا الأثر."
                name="خالد محمود"
                role="متطوع ميداني"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuCC0VQ137EK3KYdT7uhFF3R5xgkEsS1KM25G-GzMMCPFx9ebL_wwV3hGfPJpAGGDZUVsB8XvXP5Tvp8QE2vrfbdjxvRd2170c9BBZrIbb0E4NaZxn-KJaF5cnjGyt7tMvLdhhWd6rb0atXPDdo7NlPk5d2hm-uCv7qy6dn665RcM2ROxfcwHYnA-plWccK4qXMoPe0pyKtrbLISIovGZcRFHmjvYpG9_8a5pXXzJwYkuSOVOX05cpTsSLSeCz7cAIoJ65qbHZ_Mq0Q1"
              />
              <TestimonialCard 
                quote="العطاء ليس مجرد أموال، بل هو منح الأمل لمن فقده. هذه المنصة وفرت لنا الشفافية والثقة لنساهم بكل طمأنينة."
                name="نورة العبدالله"
                role="متبرعة مستدامة"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuC9CEk-ykp-euk92dxRvO2oEvKW0XkXjWt-bosffKZzfF3AyOZr3MxXh1lZG2wnUbY47VkSp8L2HbbyW6YzvcdlP7bfP9Qtt_yP09ZeVxkpOBJ5ScGYfAPzogHMXDLSbjsZFg0ZeWojQLVbjDrAE6mr1isiylDnlcyusAeYkBKsArhHRpIJQ95-Lo76WZnnb6sXZl5js0yq4lq6_QJpFhzbs-HRDMscE0wx5nAi3wY3H4BpUgfDkzsw4RZkpAgdOkb5uRtKVOzU7ELu"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

const Phase = ({ icon, title, description, active }) => (
  <div className="relative">
    <div className={`absolute -right-[41px] top-1 w-6 h-6 rounded-full \${active ? 'bg-primary' : 'bg-outline'} flex items-center justify-center shadow-sm`}>
      {active && <div className="w-2 h-2 rounded-full bg-white"></div>}
    </div>
    <div className={`bg-surface p-8 rounded-xl border border-outline-variant/20 transition-all duration-300 \${active ? 'shadow-md hover:-translate-y-1' : 'opacity-70'}`}>
      <div className="flex items-center gap-4 mb-4">
        <span className={`material-symbols-outlined text-3xl \${active ? 'text-primary' : 'text-outline'}`}>{icon}</span>
        <h3 className={`font-headline-md text-headline-md \${active ? 'text-on-surface' : 'text-on-surface'}`}>{title}</h3>
      </div>
      <p className="font-body-md text-body-md text-on-surface-variant">{description}</p>
    </div>
  </div>
);

const TestimonialCard = ({ quote, name, role, image }) => (
  <div className="bg-surface rounded-2xl p-8 shadow-sm border border-outline-variant/10 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
    <div className="absolute -top-4 -right-4 text-primary/10">
      <span className="material-symbols-outlined text-[100px]">format_quote</span>
    </div>
    <p className="font-body-lg text-body-lg text-on-surface mb-8 relative z-10">"{quote}"</p>
    <div className="flex items-center gap-4">
      <img alt={name} className="w-14 h-14 rounded-full object-cover" src={image} />
      <div>
        <h4 className="font-headline-sm text-headline-sm text-on-surface">{name}</h4>
        <span className="font-body-md text-body-md text-on-surface-variant">{role}</span>
      </div>
    </div>
  </div>
);

export default Campaigns;
COMPONENT_EOF

# 2. Create Donor.jsx
cat <<'COMPONENT_EOF' > "$USER_PAGES_DIR/Donor.jsx"
import React from 'react';

const Donor = () => {
  const campaigns = [
    {
      id: 1,
      title: "كفالة الأيتام",
      category: "رعاية اجتماعية",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ4I9JdVOwZWwjVQodA3JCOeAMCYsUwZ6qhw3-iVtc9BWVzY3lz2MCO_kBielvgXe6JHOCNAgYY5Ivj1SJxnaJV9T9Pt3DpEge40vUTTLyPdbtoZQZFb_3TGvjb5kaaHR1PUB4qaY1R1REUTmMYCNTvDrSYjH9xJb7Z0qSQJgKvH4Ubn0XBjheTPrqfXOwLYHSTJmPENA4V6uXuunj-bq1SprnjdhthuyYi2s00rFe8Nbh_d4TacLs511lIA5WA4rHqajj5b2Y_-4F0H6qBZmTQhsNXlSy6UmYFKVyNCKS-E-0ZSkknceYn6FrmE5MDNYpzLwRfe1Rge001mu-sGOD1Gf",
      raised: 75000,
      target: 100000,
      icon: "volunteer_activism"
    },
    {
      id: 2,
      title: "حفر آبار مياه",
      category: "تنمية مستدامة",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ4I9JdVOwZWwjVQodA3JCOeAMCYsUwZ6qhw3-iVtc9BWVzY3lz2MCO_kBielvgXe6JHOCNAgYY5Ivj1SJxnaJV9T9Pt3DpEvoFi3WSjlmmFOOBviUexcQZyXI9Ni9yfrTl7uor5WXhjTebQlehQ6B2gpf3qq_QzahDymHXpfKaInjKIntrAZfJT4PEidcR6AtF0pFR57WepowWeVG1oX5irxFVV1KEPah4vhE2-Irk-KbPal3OUqxxMalhfe3Tqv5-5MwBLffLsUf",
      raised: 45000,
      target: 60000,
      icon: "water_drop"
    },
    {
      id: 3,
      title: "علاج مرضى السرطان",
      category: "رعاية صحية",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVrD8k211qa-pXGKYTwTgtHMTIiFSu3jtnCroogbAGYHOlV0sRo1g6-ygQSUh79dimrGT2wXT4hZ9NgOcJf8aftfNM4BrjzvEJhBPgwslbrLmAfHkZFcp16rfo2LBaDlJhyTDrs9NZEP3ODrVV8HIoRYjULTdaj-vNWxroTeeKWUVeh-nef01k06FqpFKsa0LLSDtk1gACOt2oiAb4h9cS2DFL8cXpP2q51t1pFN6a42cgEMN-ViCqWEEBwm8egW7azJjI8c_k74eV",
      raised: 120000,
      target: 200000,
      icon: "medical_services"
    }
  ];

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
            <span className="text-on-surface-variant">المبلغ المجموع: {raised.toLocaleString()} ريال</span>
            <span className="text-primary font-bold">{Math.round(percentage)}%</span>
          </div>
          <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full transition-all duration-1000" style={{ width: `\${percentage}%` }}></div>
          </div>
          <div className="text-right mt-2 text-label-caps text-on-surface-variant">المستهدف: {target.toLocaleString()} ريال</div>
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
COMPONENT_EOF

# 3. Create Volunteer.jsx
cat <<'COMPONENT_EOF' > "$USER_PAGES_DIR/Volunteer.jsx"
import React from 'react';

const Volunteer = () => {
  const opportunities = [
    {
      id: 1,
      title: "تشجير الحي السكني",
      category: "بيئة",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ4I9JdVOwZWwjVQodA3JCOeAMCYsUwZ6qhw3-iVtc9BWVzY3lz2MCO_kBielvgXe6JHOCNAgYY5Ivj1SJxnaJV9T9Pt3DpEvoFi3WSjlmmFOOBviUexcQZyXI9Ni9yfrTl7uor5WXhjTebQlehQ6B2gpf3qq_QzahDymHXpfKaInjKIntrAZfJT4PEidcR6AtF0pFR57WepowWeVG1oX5irxFVV1KEPah4vhE2-Irk-KbPal3OUqxxMalhfe3Tqv5-5MwBLffLsUf",
      location: "الخرج - حي الهدا",
      date: "2024-05-20",
      hours: 4,
      seats: 15,
      icon: "park"
    },
    {
      id: 2,
      title: "توزيع وجبات إفطار",
      category: "إطعام",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVrD8k211qa-pXGKYTwTgtHMTIiFSu3jtnCroogbAGYHOlV0sRo1g6-ygQSUh79dimrGT2wXT4hZ9NgOcJf8aftfNM4BrjzvEJhBPgwslbrLmAfHkZFcp16rfo2LBaDlJhyTDrs9NZEP3ODrVV8HIoRYjULTdaj-vNWxroTeeKWUVeh-nef01k06FqpFKsa0LLSDtk1gACOt2oiAb4h9cS2DFL8cXpP2q51t1pFN6a42cgEMN-ViCqWEEBwm8egW7azJjI8c_k74eV",
      location: "الخرج - وسط المدينة",
      date: "2024-05-15",
      hours: 3,
      seats: 20,
      icon: "restaurant"
    },
    {
      id: 3,
      title: "تنظيم فعالية ثقافية",
      category: "ثقافة",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6j-RnYzsf-fiB2J1pN474Fp-i9B9m7OrqQ5BSGbJ7i496Oyn7IxFJX8JjNQ5-D-E8RAOVFQVMnoWPcNO4lac6RRp4pQ1PK6CbAGGavLZVEsk3MKyoFoWV3ng_7I29pm9D6PbhDxYRMvxiSNTJV0N7CvrHgGJGkkw6UVP9XXytxDY-AWgA7AFmHpCnbPea7zmMi6tQqqkN-Zi4h2A-w61SJ3txlnYkzCACYFofAOIdWUOCBW1wq1j-vzp6QlL7rhpasF-WSyXC-Nwv",
      location: "الخرج - المركز الثقافي",
      date: "2024-06-01",
      hours: 6,
      seats: 10,
      icon: "event"
    }
  ];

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

const VolunteerCard = ({ title, category, image, location, date, hours, seats, icon }) => {
  return (
    <div className="bg-surface rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 group hover:-translate-y-2 transition-transform duration-500">
      <div className="relative h-48">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-label-caps font-semibold text-secondary">
          {category}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="material-symbols-outlined text-secondary">{icon}</span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">{title}</h3>
        </div>
        
        <div className="space-y-3 mb-6">
          <Detail icon="location_on" text={location} />
          <Detail icon="calendar_today" text={date} />
          <Detail icon="schedule" text={`\${hours} ساعات`} />
          <Detail icon="groups" text={`\${seats} مقاعد متاحة`} />
        </div>

        <button className="w-full bg-secondary text-on-secondary py-3 rounded-xl font-bold hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2">
          <span>تطوع الآن</span>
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
COMPONENT_EOF

echo "All components generated successfully in $USER_PAGES_DIR"
