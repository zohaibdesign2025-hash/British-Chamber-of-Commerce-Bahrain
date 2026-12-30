import { ShieldCheck } from 'lucide-react';
import {
  BccbContentCard,
  InteriorFooter,
  PageIntroBand,
} from './InteriorTemplate';

interface PrivacyViewProps {
  onOpenSponsors: () => void;
}

export function PrivacyView({ onOpenSponsors }: PrivacyViewProps) {
  return (
    <div className="bg-white">
      <PageIntroBand
        title="Privacy Policy"
        eyebrow="BRITISH CHAMBER OF COMMERCE BAHRAIN"
        description="How the British Chamber of Commerce Bahrain handles your information."
        icon={<ShieldCheck className="w-5 h-5" aria-hidden="true" />}
      />

      <div className="px-4 pt-5">
        <BccbContentCard title="Privacy Policy">
          <p className="text-[13.5px] text-[#64748B] leading-relaxed">
            Our full privacy policy will be published here shortly. For any data
            protection enquiries, please contact{' '}
            <a
              href="mailto:info@britchambah.com"
              className="text-bccb-red font-semibold"
            >
              info@britchambah.com
            </a>
            .
          </p>
        </BccbContentCard>
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}
