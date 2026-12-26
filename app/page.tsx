import { ArrowLeft, ArrowUpRight, BookOpen, BriefcaseBusiness, Building2, CheckCircle2, ChevronDown, Compass, FileText, Globe2, Lightbulb, Mail, Menu, MessageSquareText, Mic2, MonitorSmartphone, Send, Sparkles, Target, Users, X } from "lucide-react";

const sections = [
  { id: "about", n: "01", title: "المسار والتجربة", desc: "محطات أكاديمية ومهنية وتجارب في الاقتصاد والرقمنة والإعلام وريادة الأعمال.", icon: BookOpen },
  { id: "vision", n: "02", title: "الرؤية والتصورات", desc: "تصورات حول مشاركة الشباب، والاقتصاد، والتحول الرقمي، والابتكار والتنمية.", icon: Compass },
  { id: "program", n: "03", title: "البرنامج والمقترحات", desc: "محاور وأهداف ومقترحات قابلة للنقاش والتطوير، مع توضيح آليات العمل.", icon: FileText },
  { id: "initiatives", n: "04", title: "المشاريع والمبادرات", desc: "التعريف بالمشاريع والتجارب العملية والمبادرات ذات الصلة بالشباب.", icon: Lightbulb },
];

const milestones = [
  ["التكوين الأكاديمي", "ليسانس في الاقتصاد الكمي، وماستر في الاقتصاد الرقمي – جامعة الجزائر 3."],
  ["التجربة الجامعية", "تجارب في التمثيل الجامعي، من بينها تمثيل جامعة الجزائر 3 وطلبة الاقتصاد الرقمي."],
  ["التجربة المهنية", "خبرات وتجارب في مؤسسات وشركات ذات نشاط تجاري وإنتاجي."],
  ["الإعلام والتواصل", "منشط ومقدم، ومهتم بالتعليق الصوتي وصناعة المحتوى والتواصل الإعلامي."],
  ["التنظيم والمشاركة", "المساهمة في تنظيم مسابقة الموجو لصحافة الموبايل."],
  ["الاقتصاد والأسواق", "اهتمام بتحليل الأسواق المالية وقراءة المؤشرات والتحولات الاقتصادية."],
  ["الابتكار وريادة الأعمال", "مؤسس مشروع Digital Minds Hub – مركز العقول الرقمية."],
  ["التطوير الرقمي", "تجارب في البرمجة وتطوير التطبيقات والتصميم والحلول الرقمية، ومنها تجارب في تطبيقات الذكاء الاصطناعي."],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#"><span className="brand-mark">AB</span><span><b>عبد النور بلحسين</b><small>المنصة الرسمية</small></span></a>
          <nav className="desktop-nav">
            <a href="#about">المسار</a><a href="#experience">المجالات</a><a href="#vision">الرؤية</a><a href="#program">البرنامج</a><a href="#initiatives">المبادرات</a><a href="#contact">تواصل</a>
          </nav>
          <a className="nav-cta" href="#contact">شارك بمقترحك <ArrowLeft size={16}/></a>
          <button className="mobile-menu" aria-label="القائمة"><Menu/></button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-grid"></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span></span> منصة التعريف بالمسار والرؤية والمشروع</div>
            <h1>مسارٌ من المعرفة،<br/><em>ورؤيةٌ نحو المشاركة.</em></h1>
            <p className="hero-lead">فضاء رقمي للتعريف بالتجربة الأكاديمية والمهنية، واستعراض الرؤية والتصورات والمقترحات المرتبطة بالترشح للمجلس الأعلى للشباب.</p>
            <div className="hero-actions"><a className="btn-primary" href="#about">اكتشف المسار <ArrowLeft size={17}/></a><a className="btn-ghost" href="#program">اطّلع على المشروع <ArrowUpRight size={17}/></a></div>
            <div className="hero-note"><span className="note-line"></span><span>المعرفة · المشاركة · المبادرة</span></div>
          </div>
          <div className="hero-visual hero-portrait">
            <div className="portrait-frame">
              <img src="/images/abdennour-belhocine.webp" alt="عبد النور بلحسين" />
              <div className="portrait-caption"><span>ABDENNOUR BELHOCINE</span><small>المسار · التجربة · الرؤية</small></div>
            </div>
            <div className="portrait-accent portrait-accent-one"></div>
            <div className="portrait-accent portrait-accent-two"></div>
            <div className="floating-card card-top"><span className="float-icon"><Target size={17}/></span><span><b>رؤية واضحة</b><small>تصورات ومقترحات</small></span></div>
            <div className="floating-card card-bottom"><span className="float-icon"><Users size={17}/></span><span><b>مساحة مفتوحة</b><small>للحوار والمشاركة</small></span></div>
          </div>
        </div>
        <div className="hero-bottom"><div className="container bottom-inner"><span>بوابة رقمية تفاعلية</span><span>العربية <Globe2 size={14}/></span><a href="#about">مرّر لاكتشاف المحتوى <ChevronDown size={15}/></a></div></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="container">
          <div className="section-kicker">01 / التعريف</div>
          <div className="intro-grid">
            <div><h2>تجارب متعددة،<br/><em>وتقاطعات تصنع الرؤية.</em></h2></div>
            <div className="intro-text"><p>تجمع هذه المنصة محطات من المسار الأكاديمي والمهني، وتجارب في مجالات الاقتصاد والرقمنة والإعلام وريادة الأعمال. وهي مساحة للتعريف بما تم إنجازه، وتقديم التصورات والمقترحات، وفتح المجال أمام التواصل وتبادل الأفكار.</p><a className="text-link" href="#timeline">تعرّف على المحطات <ArrowLeft size={16}/></a></div>
          </div>
          <div className="facts-row">
            <div className="fact"><span className="fact-icon"><BookOpen/></span><b>الاقتصاد</b><small>كمّي ورقمي</small></div>
            <div className="fact"><span className="fact-icon"><MonitorSmartphone/></span><b>الرقمنة</b><small>تطوير وحلول تقنية</small></div>
            <div className="fact"><span className="fact-icon"><Mic2/></span><b>الإعلام</b><small>تنشيط وتواصل</small></div>
            <div className="fact"><span className="fact-icon"><Lightbulb/></span><b>الابتكار</b><small>مبادرات وريادة أعمال</small></div>
          </div>
        </div>
      </section>

      <section className="timeline-section section-pad" id="timeline">
        <div className="container">
          <div className="section-head"><div><div className="section-kicker">01 / محطات المسار</div><h2>مسار يتشكل <em>بالتجربة.</em></h2></div><p>عرض موجز للمجالات والمحطات التي ساهمت في بناء التجربة وتوسيع زاوية النظر.</p></div>
          <div className="timeline">{milestones.map((m, i)=><div className="timeline-item" key={m[0]}><span className="timeline-num">0{i+1}</span><span className="timeline-dot"></span><div><h3>{m[0]}</h3><p>{m[1]}</p></div></div>)}</div>
        </div>
      </section>


      <section className="profile-details section-pad" id="experience">
        <div className="container">
          <div className="section-kicker">02 / المجالات والخبرات</div>
          <div className="section-head"><div><h2>مساحات عمل <em>متقاطعة.</em></h2></div><p>مجالات متكاملة تتقاطع فيها المعرفة الاقتصادية مع التكنولوجيا والتواصل والمبادرة.</p></div>
          <div className="profile-grid">
            <article><span>01</span><BriefcaseBusiness/><h3>الاقتصاد والأعمال</h3><p>تكوين في الاقتصاد الكمي والاقتصاد الرقمي، وتجارب مهنية في شركات تجارية وإنتاجية، واهتمام بتحليل الأسواق المالية.</p></article>
            <article><span>02</span><MonitorSmartphone/><h3>الرقمنة والتقنية</h3><p>البرمجة وتطوير التطبيقات وتصميم الواجهات والحلول الرقمية، مع تجارب عملية في توظيف أدوات الذكاء الاصطناعي.</p></article>
            <article><span>03</span><Mic2/><h3>الإعلام والتواصل</h3><p>التنشيط والتقديم والتعليق الصوتي، والمشاركة في الأنشطة الإعلامية والتنظيمية، ومنها مسابقة الموجو لصحافة الموبايل.</p></article>
            <article><span>04</span><Lightbulb/><h3>ريادة الأعمال</h3><p>تأسيس Digital Minds Hub – مركز العقول الرقمية، والعمل على أفكار ومبادرات مرتبطة بالابتكار والتحول الرقمي.</p></article>
          </div>
        </div>
      </section>

      <section className="recognition-section section-pad" id="recognition">
        <div className="container recognition-layout">
          <div><div className="section-kicker">03 / محطات ومخرجات</div><h2>من التجربة إلى <em>الإنجاز.</em></h2></div>
          <div className="recognition-content">
            <div className="recognition-item"><span className="recognition-mark">01</span><div><h3>Digital Minds Hub</h3><p>مشروع في مجال العقول الرقمية والحلول التقنية، بشعار: «قيادة التحول الرقمي نحو اقتصاد ذكي ومستدام».</p></div></div>
            <div className="recognition-item"><span className="recognition-mark">02</span><div><h3>شهادة مؤسسة ناشئة وبراءة اختراع</h3><p>أفاد صاحب المنصة بحصول المشروع على شهادة مؤسسة ناشئة ببراءة اختراع، صادرة في إطار وزارة التعليم العالي والبحث العلمي وحاضنة الأعمال بجامعة الجزائر 3. تُرفق الوثيقة الأصلية لإثبات التفاصيل قبل النشر.</p></div></div>
            <div className="recognition-item"><span className="recognition-mark">03</span><div><h3>التجارب الرقمية</h3><p>نماذج وتجارب في تطوير التطبيقات والمنصات الرقمية، بما فيها تجارب مرتبطة بتطبيقات الذكاء الاصطناعي.</p></div></div>
          </div>
        </div>
      </section>
\n      <section className="vision-section section-pad" id="vision">
        <div className="container vision-layout">
          <div><div className="section-kicker light">03 / الرؤية</div><h2>الشباب ليسوا<br/><em>موضوعًا للنقاش فقط،</em><br/>بل شركاء في صياغة الحلول.</h2></div>
          <div className="vision-side"><p>تنطلق الرؤية من أهمية الانتقال من عرض الانشغالات إلى فهمها، ومن تشخيص التحديات إلى بلورة مقترحات عملية، ومن المشاركة الشكلية إلى مساهمة قائمة على المعرفة والحوار والمسؤولية.</p><div className="vision-points"><span><CheckCircle2/> الإصغاء وفهم الأولويات</span><span><CheckCircle2/> تحويل الأفكار إلى مقترحات</span><span><CheckCircle2/> تشجيع المبادرة والابتكار</span><span><CheckCircle2/> تعزيز الشفافية والتواصل</span></div></div>
        </div>
      </section>

      <section className="program-section section-pad" id="program">
        <div className="container">
          <div className="section-head"><div><div className="section-kicker">04 / محتوى المنصة</div><h2>مساحات <em>للاطلاع والمشاركة.</em></h2></div><p>أقسام واضحة تتيح للزائر الانتقال من التعريف إلى فهم الرؤية، ثم الاطلاع على المقترحات والمبادرات.</p></div>
          <div className="section-cards">{sections.map((s)=><a className="section-card" href={`#${s.id}`} key={s.id}><div className="card-topline"><span>{s.n}</span><s.icon size={22}/></div><h3>{s.title}</h3><p>{s.desc}</p><span className="card-arrow"><ArrowLeft size={17}/></span></a>)}</div>
        </div>
      </section>

      <section className="initiative-section section-pad" id="initiatives">
        <div className="container initiative-box">
          <div className="initiative-art"><div className="art-ring"></div><div className="art-square">DMH<span>Digital Minds Hub</span></div><span className="art-caption">DIGITAL · IDEAS · FUTURE</span></div>
          <div className="initiative-copy"><div className="section-kicker">05 / المشاريع والمبادرات</div><h2>من الفكرة إلى<br/><em>المبادرة.</em></h2><p>مساحة لاستعراض التجارب والمشاريع، ومن بينها Digital Minds Hub – مركز العقول الرقمية، مع التعريف بأهدافها ومراحلها ومجالات أثرها.</p><a className="text-link" href="#contact">استفسر أو شارك بفكرة <ArrowLeft size={16}/></a></div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="container contact-layout">
          <div><div className="section-kicker light">06 / فضاء المشاركة</div><h2>صوتك ومقترحك<br/><em>جزء من الحوار.</em></h2><p>تتيح هذه المساحة إرسال الانشغالات والأفكار والمقترحات، للمساهمة في إثراء النقاش وتطوير التصورات.</p><div className="contact-meta"><Mail size={17}/> فضاء للتواصل وتبادل الأفكار</div></div>
          <form className="contact-form" action="mailto:contact@example.com" method="post" encType="text/plain">
            <label>الاسم الكامل<input name="name" placeholder="اكتب اسمك" required/></label>
            <label>البريد الإلكتروني<input name="email" type="email" placeholder="name@example.com" required/></label>
            <label>موضوع الرسالة<select name="subject"><option>مقترح أو فكرة</option><option>انشغال أو تساؤل</option><option>استفسار حول المنصة</option><option>تعاون أو مبادرة</option></select></label>
            <label>رسالتك<textarea name="message" rows={4} placeholder="اكتب رسالتك هنا..." required/></label>
            <button className="btn-primary form-submit" type="submit">إرسال الرسالة <Send size={16}/></button>
            <small className="form-hint">نسخة أولية: يلزم ربط النموذج بخدمة استقبال رسائل قبل النشر العام.</small>
          </form>
        </div>
      </section>

      <footer className="footer"><div className="container footer-inner"><a className="brand footer-brand" href="#"><span className="brand-mark">AB</span><span><b>عبد النور بلحسين</b><small>المنصة الرسمية</small></span></a><p>فضاء للتعريف، والحوار، والمشاركة المسؤولة.</p><span className="copyright">© {new Date().getFullYear()} جميع الحقوق محفوظة</span></div></footer>
    </main>
  );
}
