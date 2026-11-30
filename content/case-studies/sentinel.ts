import type { CaseStudy, Evidence } from './types'
import figTimeline from '../work/sentinel/fig-timeline.png'
import figDetection from '../work/sentinel/fig-detection.png'
import figIncident from '../work/sentinel/fig-incident.png'
import figAlert from '../work/sentinel/fig-alert.png'
import figResolved from '../work/sentinel/fig-resolved.png'

const REPO = 'https://github.com/salahudeenmatine/microsoft-sentinel-soc-investigation'
const file = (path: string) => `${REPO}/blob/main/${path}`

/**
 * Screenshots come straight from the repository's screenshots/ folder and keep
 * its numbering. Only screenshot 10 was edited (personal email redacted).
 */
export const evidence = {
  timeline: {
    src: figTimeline,
    reportFigure: 3,
    figureLabel: 'Screenshot',
    dark: false,
    alt: 'Log Analytics query filtering OktaV2_CL to the mirage account. Six rows: session start at 10:43:55, then super-admin grant, API token creation, SMS MFA deactivation for Priya Sharma, reset of all MFA factors for the CEO and a new TOTP enrolment by 10:47:55, all from 198.51.100.42.',
    caption:
      'Every event from the mirage account, in order. After the login, five sensitive actions follow in three minutes, all from the same IP address. Dates are DD/MM/YYYY, so 02/10/2026 is 2 October.',
    highlights: [{ top: 67, height: 29.5 }],
  },
  detection: {
    src: figDetection,
    reportFigure: 6,
    figureLabel: 'Screenshot',
    dark: false,
    alt: 'The deployed rolling-window KQL query in Log Analytics, returning one row for mirage with TotalActions 5 and UniqueActions 5.',
    caption: 'The deployed rolling-window query returning all five actions for the mirage account.',
    highlights: [],
  },
  incident: {
    src: figIncident,
    reportFigure: 8,
    figureLabel: 'Screenshot',
    dark: false,
    alt: 'Microsoft Sentinel incident page: ID 1, Suspicious Okta Privileged Activity, High severity, Active and Unassigned. The incident graph links the mirage account to IP 198.51.100.42.',
    caption:
      'Incident #1 as Sentinel created it on 3 November, before triage, with the account and IP entities mapped by the rule.',
    highlights: [],
  },
  alert: {
    src: figAlert,
    reportFigure: 9,
    figureLabel: 'Screenshot',
    dark: false,
    alt: 'The alert row produced by the analytics rule, showing the mirage account, IP 198.51.100.42, TotalActions 5 and UniqueActions 5.',
    caption: 'The alert the rule raised: one actor, one IP, five actions of five different types.',
    highlights: [],
  },
  resolved: {
    src: figResolved,
    reportFigure: 10,
    figureLabel: 'Screenshot',
    dark: false,
    alt: 'The same incident after triage, marked Resolved and classified as a True alert. A personal email address is redacted.',
    caption: 'After triage: classified as a true alert and resolved on 5 November. My personal email is redacted in this one screenshot.',
    highlights: [],
  },
} satisfies Record<string, Evidence>

export const sentinel: CaseStudy = {
  slug: 'sentinel',
  title: 'Microsoft Sentinel SOC investigation',
  standfirst:
    'I ingested simulated Okta logs into Microsoft Sentinel, traced an admin account that granted itself super-admin and tampered with other users’ MFA in three minutes, wrote a KQL rule to catch that pattern, and triaged the incident it generated. The data came from Microsoft’s Sentinel Training Lab, not a live attack.',
  description:
    'A Microsoft Sentinel lab: Okta log ingestion, a KQL investigation, a rolling-window detection rule checked against five test cases, and triage of the incident it generated.',
  type: 'lab',
  meta: [
    { label: 'Platform', value: 'Microsoft Sentinel, Log Analytics, Entra ID' },
    { label: 'Data', value: '36 simulated Okta events (Sentinel Training Lab)' },
    { label: 'Date', value: 'November 2026' },
    { label: 'My role', value: 'Ingestion, investigation queries, analysis and triage. AI-guided; see “How I worked”' },
  ],
  links: [
    { label: 'View the repository', href: REPO },
    { label: 'Read the incident report', href: file('report/incident-report.md') },
    { label: 'Read the Tier 1 triage note', href: file('report/tier1-triage-note.md') },
  ],
  sourceNote:
    'This page is based on the public repository, which also holds every query, the test files, the sanitised rule export and all ten screenshots.',

  sections: [
    {
      id: 'at-a-glance',
      title: 'At a glance',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Data:** 36 events in `OktaV2_CL`, 9 Okta event types.',
            '**Main finding:** one account performed 5 different sensitive actions in 3 minutes.',
            '**Detection:** a rolling five-minute KQL rule, checked against five positive and negative test cases.',
            '**Result in Sentinel:** 1 alert and Incident #1, with account and IP entities.',
            '**Triage:** High severity, classified as a true alert and resolved.',
          ],
        },
        { kind: 'figure', figure: 'incident' },
      ],
    },
    {
      id: 'pipeline',
      title: 'Getting the logs in',
      blocks: [
        {
          kind: 'p',
          text: 'I converted the training lab’s Okta CSV to JSON and sent it through the Azure Monitor Logs Ingestion API: a Data Collection Endpoint, a Data Collection Rule with a transform, and an Entra app registration with only the permission it needed. The events landed in a Log Analytics table, `OktaV2_CL`, that Sentinel could query.',
        },
        {
          kind: 'p',
          text: 'The simulated activity happened on 2 October 2026 and I ingested it on 2 November, so I used `OriginalEventTime` for the investigation timeline and `TimeGenerated` for the rule’s lookback.',
          note: {
            label: 'Clean-up',
            text: 'After exporting the evidence I deleted the client secret, app registration and resource group. Azure CLI confirmed nothing was left running.',
          },
        },
      ],
    },
    {
      id: 'investigation',
      title: 'Investigation',
      blocks: [
        {
          kind: 'p',
          text: 'My first lead was a successful reset of the CEO’s MFA factors. The actor was `mirage@pkwork.onmicrosoft.com`, from `198.51.100.42`. That address is in the reserved TEST-NET-2 range, so I treated it as a lab IP rather than running reputation checks on it.',
        },
        {
          kind: 'p',
          text: 'Pulling every event for that account showed the sequence: a login, then a super-admin role grant to itself, an API token, an SMS MFA factor deactivated for another user, all MFA factors reset for the CEO, and a new TOTP device enrolled. Five sensitive actions between 10:44:55 and 10:47:55.',
        },
        { kind: 'figure', figure: 'timeline' },
        {
          kind: 'p',
          text: 'One user, Priya, had 13 events from 13 different IPs. It looked suspicious until I checked the others: every account except mirage changed IP on every event. That was a quirk of the dataset, not a signal, so I kept IP diversity out of the detection.',
          note: {
            label: 'Judgement call',
            text: 'The training data labels the token “Backdoor API Token”. My detection ignores labels like that and looks only at event types, outcomes and timing.',
          },
        },
      ],
    },
    {
      id: 'detection',
      title: 'Building the detection',
      blocks: [
        {
          kind: 'p',
          text: 'I wanted to catch a cluster of sensitive actions, not fire every time an admin changed an MFA factor. The condition: three or more different successful sensitive event types from the same actor and IP within five minutes.',
        },
        {
          kind: 'p',
          text: 'My first fixed-window version, `bin(OriginalEventTime, 5m)`, found 4 actions instead of 5. The 10:44:55 event fell into the 10:40–10:45 bucket and the other four into 10:45–10:50. Rebuilding it as a rolling window, with every event as a possible start, picked up all five. A later revision lost its lower time bound; I spotted that and put it back.',
        },
        {
          kind: 'code',
          label: 'queries/04-detection-deployed.kql (core)',
          code: `Sensitive
| project ActorUsername, SrcIpAddr, WindowStart = OriginalEventTime
| join kind=inner (Sensitive) on ActorUsername, SrcIpAddr
| where OriginalEventTime >= WindowStart
    and OriginalEventTime <= WindowStart + 5m
| summarize TotalActions = count(),
            UniqueActions = dcount(EventOriginalType)
    by ActorUsername, SrcIpAddr, WindowStart
| where UniqueActions >= 3`,
        },
        { kind: 'figure', figure: 'detection' },
        {
          kind: 'list',
          heading: 'Test cases',
          items: [
            'mirage’s recorded activity, five-minute window: **5 actions, 5 types (match)**.',
            'Same activity, 20-second window: **no match**.',
            'Three different actions spread over 14 minutes: **no match**.',
            'Three different actions within 3 minutes: **3 actions, 3 types (match)**.',
            'Three identical actions within 3 minutes: **no match**.',
          ],
          note: {
            label: 'Limit',
            tone: 'limit',
            text: 'The tests use `datatable()` and copy the rule’s logic rather than calling the deployed rule. The test files were rebuilt afterwards from recorded inputs and results.',
          },
        },
      ],
    },
    {
      id: 'triage',
      title: 'Alert and triage',
      blocks: [
        {
          kind: 'p',
          text: 'I deployed the query as a scheduled analytics rule with High severity and account and IP entity mapping. On 3 November it generated one alert and Incident #1, showing `TotalActions = 5` and `UniqueActions = 5`.',
        },
        { kind: 'figure', figure: 'alert' },
        {
          kind: 'p',
          text: 'I reviewed the alert, wrote the investigation note and the recommended response for a real incident (revoke sessions, reset the affected users’ MFA), classified it as a true alert and resolved it on 5 November. No action was taken against real accounts, and I disabled the rule once I had the result.',
        },
        { kind: 'figure', figure: 'resolved' },
      ],
    },
    {
      id: 'limits',
      title: 'Limits',
      blocks: [
        {
          kind: 'list',
          items: [
            '36 events are far too few to establish normal behaviour or a detection rate, and some event messages give the scenario away.',
            'Requiring the same IP could miss an actor who switches networks.',
            'Duplicate timestamps can inflate `TotalActions`, and legitimate admin work could match the rule.',
            'The logs don’t show how mirage got in, whether the admin rights lasted, whether the token was used or whether any data was taken.',
          ],
        },
        {
          kind: 'p',
          text: '**How I worked.** This was an AI-guided project. I wrote the investigation queries, with AI correcting my mistakes along the way, and made the analysis and triage calls. The rolling-window detection and much of the documentation were developed with AI help.',
        },
      ],
    },
  ],
}
