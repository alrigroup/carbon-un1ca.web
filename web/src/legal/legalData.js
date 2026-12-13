/*
 * Copyright (c) ALRIGROUP and its affiliates.
 *
 * This code is licensed under the ARGLR - ALRI GROUP LICENSE RESERVED
 * found in the LICENSE file in the root directory of this source tree
 * and at: https://github.com/alrigroup/licenses/tree/main
 */

export const LEGAL_VERSION = '2026.12.13-v1';
export const LEGAL_UPDATED_AT = '2026-12-13';
export const LEGAL_HASH = 'sha256:4c8a1f9e2b7d';

export const LEGAL_UI_COPY = {
  en: {
    back: 'Back to home',
    draftBadge: 'UN1CA CARBON • LEGAL NOTICE',
    versionLabel: 'Version',
    updatedLabel: 'Updated',
    tabs: {
      terms: 'Terms of Use',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
    },
    footer: {
      terms: 'Terms',
      privacy: 'Privacy',
      cookies: 'Cookies',
      manage: 'Manage cookies',
    },
    pill: {
      label: 'Cookies & Privacy',
      decline: 'Decline',
      accept: 'Accept',
      expandLabel: 'Cookie preferences',
      title: 'Cookie Settings',
      closeLabel: 'Close cookie settings',
      essentialTitle: 'Essential',
      essentialDesc: 'Required for security, site functionality, and saving your consent choice.',
      alwaysOn: 'Always On',
      analyticsTitle: 'Analytics',
      analyticsDesc: 'Disabled by default. Helps measure aggregate usage only after explicit opt-in.',
      marketingTitle: 'Marketing',
      marketingDesc: 'Disabled by default. Used only if explicitly enabled by you.',
      off: 'Off',
      on: 'On',
      save: 'Save choices',
    },
  },
};

export const LEGAL_DOCS = {
  en: {
    terms: {
      eyebrow: 'LEGAL / TERMS OF USE',
      title: 'Terms of Use',
      subtitle: 'UN1CA Carbon Official Portal (un1ca-carbon.alri.dev) — ALRI Development / ALRI Group',
      sections: [
        {
          id: 'scope',
          num: '01',
          title: 'Acceptance & Scope',
          paragraphs: [
            'By accessing un1ca-carbon.alri.dev or downloading software builds distributed for UN1CA Carbon, you agree to these Terms of Use published by ALRI Development, a division of ALRI Group.',
            'UN1CA Carbon is an independent custom ROM project based on One UI 9 and is not affiliated with, endorsed by, or sponsored by Samsung Electronics Co., Ltd.',
          ],
        },
        {
          id: 'flashing',
          num: '02',
          title: 'Device Modification & Risk',
          paragraphs: [
            'Unlocking bootloaders, flashing custom firmware, and modifying system partitions carry inherent technical risks. You proceed at your own sole responsibility.',
          ],
          bullets: [
            'Always create a full backup of your personal data and EFS/partition state before flashing.',
            'Bootloader unlocking may permanently trip hardware security fuses (e.g., Samsung Knox) and void manufacturer warranty.',
            'Verify SHA-256 checksums before installing any UN1CA Carbon package.',
          ],
        },
        {
          id: 'use',
          num: '03',
          title: 'Permitted Use & Security',
          paragraphs: [
            'You may browse documentation, release changelogs, and download official UN1CA Carbon builds for personal, non-commercial device use.',
          ],
          bullets: [
            'Do not attempt to bypass rate limits, authentication, or ARWS edge security controls.',
            'Do not mirror or redistribute modified UN1CA Carbon builds under the UN1CA Carbon or ALRI Development name without written permission.',
          ],
        },
        {
          id: 'ip',
          num: '04',
          title: 'Intellectual Property & Trademarks',
          paragraphs: [
            'UN1CA Carbon web assets, branding, build tooling, and original patches published by ALRI Development / ALRI Group remain protected under their respective licenses. Third-party trademarks (including Samsung, Galaxy, One UI, and Android) belong to their respective owners.',
          ],
        },
        {
          id: 'liability',
          num: '05',
          title: 'Disclaimer & Contact',
          paragraphs: [
            'All software and documentation on un1ca-carbon.alri.dev are provided "as is", without warranty of any kind, express or implied. For legal or licensing inquiries, contact ALRI Group Legal at privacy@alrigroup.com.',
          ],
        },
      ],
    },
    privacy: {
      eyebrow: 'LEGAL / PRIVACY POLICY',
      title: 'Privacy Policy',
      subtitle: 'How ALRI Group & ALRI Development handle technical data on un1ca-carbon.alri.dev',
      sections: [
        {
          id: 'controller',
          num: '01',
          title: 'Data Controller & DPO Contact',
          paragraphs: [
            'ALRI Group (operating ALRI Development and UN1CA Carbon) acts as Data Controller for technical data processed on un1ca-carbon.alri.dev in accordance with LGPD (Brazil Law 13.709/2018) and GDPR where applicable.',
            'Privacy & DPO contact channel: privacy@alrigroup.com.',
          ],
        },
        {
          id: 'data',
          num: '02',
          title: 'Data Collected',
          paragraphs: [
            'un1ca-carbon.alri.dev follows strict data minimization and collects no account credentials or device telemetry:',
          ],
          bullets: [
            'Edge security & request logs (IP address, user-agent, request trace ID) processed by ARWS/Cloudflare for DDoS mitigation and service availability.',
            'Local browser preferences (cookie consent record stored under alri_consent_v1).',
            'Zero third-party ad trackers, zero external CDN fonts, and zero hidden telemetry scripts.',
          ],
        },
        {
          id: 'basis',
          num: '03',
          title: 'Legal Basis & Retention',
          paragraphs: [
            'Technical security logs rely on legitimate interest (LGPD Art. 7, IX / GDPR Art. 6(1)(f)) and are retained for up to 30 days unless required for security incident investigation.',
            'Optional analytics or marketing processing occurs strictly upon explicit opt-in consent (LGPD Art. 7, I / GDPR Art. 6(1)(a)), revocable at any time.',
          ],
        },
        {
          id: 'rights',
          num: '04',
          title: 'Your Rights',
          paragraphs: [
            'You may request confirmation, access, correction, portability, or deletion of personal data, as well as withdraw consent at any time via "Manage cookies" in the footer.',
          ],
        },
      ],
    },
    cookies: {
      eyebrow: 'LEGAL / COOKIE POLICY',
      title: 'Cookie Policy',
      subtitle: 'Categories, storage keys, and consent controls on un1ca-carbon.alri.dev',
      sections: [
        {
          id: 'what',
          num: '01',
          title: 'How We Use Cookies & Local Storage',
          paragraphs: [
            'UN1CA Carbon uses minimal local storage strictly needed to keep un1ca-carbon.alri.dev functional and remember your privacy choices. All non-essential categories start turned OFF.',
          ],
        },
        {
          id: 'categories',
          num: '02',
          title: 'Cookie Categories',
          bullets: [
            'Essential (always active): alri_consent_v1 (stores your consent choice) and ARWS/Cloudflare edge security tokens.',
            'Analytics (opt-in, off by default): reserved for aggregate download and traffic metrics. No analytics script runs before you click Accept.',
            'Marketing (opt-in, off by default): inactive on this portal unless explicitly enabled.',
          ],
        },
        {
          id: 'manage',
          num: '03',
          title: 'Managing or Withdrawing Consent',
          paragraphs: [
            'You can refuse non-essential cookies with one click or update your preferences at any time using "Manage cookies" in the footer.',
          ],
        },
      ],
    },
  },
};
