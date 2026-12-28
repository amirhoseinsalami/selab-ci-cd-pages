import InfoCard from '../components/InfoCard.jsx';

export default function Deployment() {
  return (
    <>
      <section className="intro">
        <h1>استقرار و بازگشت</h1>
        <p>نسخه منتشرشده باید پیش از دریافت ترافیک آماده خدمت‌رسانی باشد.</p>
      </section>
      <div className="card-grid">
        <InfoCard title="شناسه نسخه" description="تگ SHA در رجیستری به شناسایی نسخه متناظر با یک کامیت کمک می‌کند." />
        <InfoCard title="Readiness" description="بررسی آمادگی نمونه جدید پیش از انتقال ترافیک به آن." />
        <InfoCard title="Rollback" description="در صورت شکست استقرار، بازگشت به نسخه سالم قبلی با حفظ داده‌ها." />
      </div>
    </>
  );
}
