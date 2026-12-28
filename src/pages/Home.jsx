import InfoCard from '../components/InfoCard.jsx';

export default function Home() {
  return (
    <>
      <section className="intro">
        <h1>راهنمای CI/CD</h1>
        <p>این راهنما مسیر تغییر کد تا انتشار و بازیابی نسخه را توضیح می‌دهد. تنها پس از موفقیت تست‌ها، نسخه جدید منتشر می‌شود.</p>
      </section>
      <section className="card-grid" aria-label="موضوعات راهنما">
        <InfoCard
          title="یکپارچه‌سازی پیوسته"
          description="بررسی کیفیت کد، اجرای تست‌ها و ساخت خروجی قابل انتشار."
          to="/pipeline"
          linkLabel="مشاهده مراحل پایپ‌لاین"
        />
        <InfoCard
          title="استقرار و بازگشت"
          description="انتشار نسخه، بررسی آمادگی سرویس و بازگشت در صورت خطا."
          to="/deployment"
          linkLabel="مشاهده راهنمای استقرار"
        />
      </section>
    </>
  );
}
