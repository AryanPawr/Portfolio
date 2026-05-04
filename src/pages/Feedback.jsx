import FeedbackForm from '../components/feedback/FeedbackForm.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';

export default function Feedback() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(52,211,153,0.12),transparent_28rem)]" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeader
            eyebrow="Feedback"
            title="Feedback Room"
            intro="I’m actively improving this portfolio and my projects. Feedback helps me make them sharper."
            tone="feedback"
          />
        </div>
      </section>
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <FeedbackForm />
      </section>
    </>
  );
}
