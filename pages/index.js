import PageShell from '@/components/PageShell';
import Hero from '@/components/Hero';
import InsightSection from '@/components/InsightSection';
import StatsGrid from '@/components/StatsGrid';
import PolicyCallouts from '@/components/PolicyCallouts';
import ActionChecklist from '@/components/ActionChecklist';
import { advantages, disadvantages, stats, policySignals } from '@/data/insights';

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <StatsGrid stats={stats} />
      <InsightSection
        id="advantages"
        overline="Opportunities"
        title="Advantages of adopting AI across Indian education."
        description="AI unlocks personalised learning, accessibility, and operational intelligence when deployments consider India’s linguistic, socio-economic, and infrastructure diversity."
        items={advantages}
      />
      <InsightSection
        id="challenges"
        overline="Risks & constraints"
        title="Critical disadvantages and guardrails to address early."
        description="Without structural fixes around infrastructure, governance, and teacher enablement, AI risks amplifying inequality and trust deficits in the Indian education system."
        items={disadvantages}
      />
      <PolicyCallouts items={policySignals} />
      <ActionChecklist />
    </PageShell>
  );
}
