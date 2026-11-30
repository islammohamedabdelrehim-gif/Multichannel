export type ChannelId =
  | 'app'
  | 'ussd'
  | 'tobi-chat'
  | 'retail'
  | 'ivr'
  | 'tobi-voice'
  | 'live-call'
  | 'live-chat';

export interface ChannelTouchpoint {
  id: ChannelId;
  name: string;
  shortName: string;
  side: 'left' | 'right';
  yCenter: number;
}

export interface JourneyRecord {
  id: string;
  name: string;
  primaryChannel: ChannelId;
  channelLabel: string;
  contacts: string;
  completionRate: string;
  tnps: string;
  delta: string;
  positive: boolean;
}

export const UNIFIED_SUMMARY = {
  contacts: '1.4M',
  journeys: '493',
  tnps: '+56',
  resolutionRate: '84.2%',
};

export const LEFT_CHANNELS: ChannelTouchpoint[] = [
  { id: 'app', name: 'Ana Vodafone App', shortName: 'App', side: 'left', yCenter: 29 },
  { id: 'ussd', name: 'USSD', shortName: 'USSD', side: 'left', yCenter: 107 },
  { id: 'tobi-chat', name: 'TOBi Chat', shortName: 'TOBi Chat', side: 'left', yCenter: 185 },
  { id: 'retail', name: 'Retail', shortName: 'Retail', side: 'left', yCenter: 263 },
];

export const RIGHT_CHANNELS: ChannelTouchpoint[] = [
  { id: 'ivr', name: 'IVR', shortName: 'IVR', side: 'right', yCenter: 29 },
  { id: 'tobi-voice', name: 'TOBi Voice', shortName: 'TOBi Voice', side: 'right', yCenter: 107 },
  { id: 'live-call', name: 'Live Call', shortName: 'Live Call', side: 'right', yCenter: 185 },
  { id: 'live-chat', name: 'Live Chat', shortName: 'Live Chat', side: 'right', yCenter: 263 },
];

export const ALL_CHANNELS: ChannelTouchpoint[] = [...LEFT_CHANNELS, ...RIGHT_CHANNELS];

export type IntelligenceEngineId = 'speech-analytics' | 'tnps-voc' | 'fcr-repetition';

export interface IntelligenceEngine {
  id: IntelligenceEngineId;
  name: string;
  xCenter: number;
}

export const INTELLIGENCE_ENGINES: IntelligenceEngine[] = [
  { id: 'speech-analytics', name: 'Speech Analytics', xCenter: 105 },
  { id: 'tnps-voc', name: 'tNPS & VoC', xCenter: 330 },
  { id: 'fcr-repetition', name: 'FCR & Repetition', xCenter: 555 },
];

export const TOP_JOURNEYS: JourneyRecord[] = [
  {
    id: 'JRN-01',
    name: 'Flex Bundle Renewal & Balance Check',
    primaryChannel: 'app',
    channelLabel: 'Ana Vodafone App',
    contacts: '214,800',
    completionRate: '94.6%',
    tnps: '+68',
    delta: '+4.2',
    positive: true,
  },
  {
    id: 'JRN-02',
    name: 'Vodafone Cash Wallet Transfer',
    primaryChannel: 'ussd',
    channelLabel: 'USSD',
    contacts: '168,420',
    completionRate: '91.2%',
    tnps: '+54',
    delta: '+2.8',
    positive: true,
  },
  {
    id: 'JRN-03',
    name: 'Home DSL Speed & Line Diagnostics',
    primaryChannel: 'tobi-chat',
    channelLabel: 'TOBi Chat',
    contacts: '142,910',
    completionRate: '84.1%',
    tnps: '+59',
    delta: '+6.1',
    positive: true,
  },
  {
    id: 'JRN-04',
    name: 'Postpaid Bill Dispute & Invoice Breakdown',
    primaryChannel: 'ivr',
    channelLabel: 'IVR',
    contacts: '94,150',
    completionRate: '73.8%',
    tnps: '+36',
    delta: '-1.4',
    positive: false,
  },
  {
    id: 'JRN-05',
    name: 'Voice-Guided Plan Migration & Add-Ons',
    primaryChannel: 'tobi-voice',
    channelLabel: 'TOBi Voice',
    contacts: '87,640',
    completionRate: '87.4%',
    tnps: '+58',
    delta: '+4.9',
    positive: true,
  },
  {
    id: 'JRN-06',
    name: 'In-Store SIM Replacement & Biometric KYC',
    primaryChannel: 'retail',
    channelLabel: 'Retail',
    contacts: '76,300',
    completionRate: '92.4%',
    tnps: '+61',
    delta: '+3.3',
    positive: true,
  },
  {
    id: 'JRN-07',
    name: 'Enterprise Account Escalation & Retention',
    primaryChannel: 'live-call',
    channelLabel: 'Live Call',
    contacts: '64,450',
    completionRate: '88.1%',
    tnps: '+55',
    delta: '+2.4',
    positive: true,
  },
  {
    id: 'JRN-08',
    name: 'Roaming Pass & Real-Time Agent Support',
    primaryChannel: 'live-chat',
    channelLabel: 'Live Chat',
    contacts: '58,920',
    completionRate: '90.3%',
    tnps: '+60',
    delta: '+3.7',
    positive: true,
  },
];
