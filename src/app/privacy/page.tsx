import { PageIntro } from "@/components/layout/page-intro";

export default function PrivacyPage() {
  return (
    <PageIntro kicker="Legal" title="Privacy policy">
      <p>Elegantie processes account, order, and browsing data to fulfil purchases, personalise the store, and keep the service secure. We use Supabase for authentication and Stripe for payments. We do not sell personal data.</p>
      <p>You may request access, correction, or deletion of your data by writing to privacy@elegantie.com.</p>
    </PageIntro>
  );
}
