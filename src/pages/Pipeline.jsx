import InfoCard from '../components/InfoCard.jsx';

export default function Pipeline() {
  return (
    <>
      <section className="intro">
        <h1>مراحل پایپ‌لاین</h1>
        <p>هر تغییر باید پیش از انتشار از بررسی‌های کیفیت عبور کند.</p>
      </section>
      <div className="card-grid">
        <InfoCard title="Lint و تست‌ها" description="بررسی قواعد کد و اجرای تست‌های واحد و یکپارچه." />
        <InfoCard title="Build" description="ساخت خروجی از همان نسخه‌ای که تست‌ها را گذرانده است." />
        <InfoCard title="Publish" description="انتشار خروجی با شناسه نسخه برای ردیابی تغییرات." />
      </div>
    </>
  );
}
