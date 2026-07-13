/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CaseStudy, ServiceItem } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'preventive',
    title: 'Preventive & Routine Services',
    category: 'routine',
    description: 'Reduce failures through structured maintenance programs designed for continuous, high-volume operation.',
    items: [
      'Scheduled Bi-Weekly Maintenance',
      'Regulatory Lift Certification & Safety Audits',
      'Advanced Performance & Ride Optimization',
      'Vibration Analysis & Noise Reduction',
      'Lubrication, Tension Tuning & Brake Profiling'
    ],
    ctaLabel: 'Request Maintenance Assessment'
  },
  {
    id: 'corrective',
    title: 'Corrective & Emergency Services',
    category: 'emergency',
    description: 'Rapid, rigorous technical intervention when your critical lift system requires immediate expertise.',
    items: [
      'Emergency Breakdown Response (Under 45 Mins)',
      'Advanced Root-Cause Fault Diagnostics',
      'Priority Passenger Rescue Systems',
      'Safety Gear & Governor Calibration',
      'Controller & Inverter Diagnostic Recovery'
    ],
    ctaLabel: 'Request Emergency Support'
  },
  {
    id: 'modernization',
    title: 'Technical & Modernization Services',
    category: 'modernization',
    description: 'Extend equipment lifespan, improve energy efficiency, and elevate safety through intelligent upgrades.',
    items: [
      'Full Microprocessor Controller Upgrades',
      'VVVF Drive Retrofits & Energy Regeneration',
      'Traction Machine Replacement & Sheave Re-grooving',
      'Car Enclosure & COP Styling Modernization',
      'Hydraulic-to-Traction Engineering Conversions'
    ],
    ctaLabel: 'Upgrade Assessment'
  }
];

export const SPECIALIZED_SOLUTIONS = [
  {
    id: 'modernization',
    title: 'Lift Modernization',
    description: 'Upgrade aging, unstable control systems to modern microprocessor and VVVF architectures. Cut energy consumption by up to 40% and eradicate recurrent controller glitches.',
    benefits: ['40% Energy Savings', 'Extended Lifespan (15+ Years)', 'Modern Safety Standards'],
    iconName: 'Cpu'
  },
  {
    id: 'high-rise',
    title: 'High-Rise Optimization',
    description: 'Custom engineering solutions for deep elevator shafts in commercial towers, hotels, and office complexes. Calibrated for maximum ride comfort, high speeds, and intense traffic management.',
    benefits: ['Zero-Vibration Calibration', 'Intelligent Traffic Dispatch', 'High-Speed Brake Tuning'],
    iconName: 'TrendingUp'
  },
  {
    id: 'residential',
    title: 'Residential & Luxury Home Lifts',
    description: 'Bespoke mobility systems designed for private residences, low-rise luxury estates, and duplexes. Quiet-glide technology combined with premium interior materials.',
    benefits: ['Ultra-Quiet Operation', 'Minimal Headroom & Pit Requirements', 'Custom Interior Options'],
    iconName: 'Home'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-1',
    title: 'Commercial Tower Reliability Recovery',
    subtitle: 'Lagos Island 15-Storey Headquarters',
    location: 'Marina, Lagos',
    industry: 'Commercial Office Tower',
    problem: 'Frequent, dangerous elevator shutdowns mid-travel, leading to massive tenant complaints, long lobby queues, and severe building operational disruption.',
    solution: 'Conducted systematic 12-point engineering diagnostics. Replaced an obsolete relay controller with a high-performance closed-loop VVVF system, re-tensioned hoist cables, and retuned the traction machine braking curve.',
    result: 'Completely eliminated unplanned elevator stoppages. Restored occupant trust, accelerated traffic dispatch times, and secured a 100% tenant satisfaction recovery rate.',
    downtimeBefore: '18 hours/week',
    downtimeAfter: '< 15 mins/month',
    performanceGain: '98% Reliability Boost'
  },
  {
    id: 'case-2',
    title: 'Hospital Lift Reliability Optimization',
    subtitle: 'Critical Care Multi-Bed Elevator',
    location: 'Wuse II, Abuja',
    industry: 'Healthcare / Multi-Specialty Medical Center',
    problem: 'Surgical and ICU patient transfer delays due to intermittent levelling failures, rough starting currents, and erratic door lock system faults.',
    solution: 'Designed and deployed an accelerated modernization of the door operator and levelling boards. Re-calibrated safety-gear mechanisms and integrated a backup automatic rescue device (ARD) to guarantee zero entrapments.',
    result: 'Achieved flawless sub-millimeter level landings. Guaranteed 100% uptime for medical emergency services and patient transport corridors.',
    downtimeBefore: '12 breakdowns/month',
    downtimeAfter: '0 breakdowns in 18 months',
    performanceGain: 'Perfect Precision Landing'
  },
  {
    id: 'case-3',
    title: 'Luxury Estate Modernization',
    subtitle: 'Residential High-Rise Block of Apartments',
    location: 'Ikoyi, Lagos',
    industry: 'Premium Residential Estate',
    problem: 'Loud mechanical screeching, high energy bills, and severe passenger cabin vibrations causing discomfort to luxury penthouse residents.',
    solution: 'Executed traction sheave re-alignment, installation of premium vibration-isolating guide shoes, and dynamic synthetic lubrication upgrade. Coupled with a smart standby energy management cycle.',
    result: 'Reduced cabin noise from 68dB to an almost silent 38dB. Slashed common-area electricity billing by 32% and delivered an ultra-smooth riding experience.',
    downtimeBefore: 'Frequent mechanical noise',
    downtimeAfter: 'Ultra-Quiet (38dB)',
    performanceGain: '32% Energy Slashed'
  }
];

export const WHY_AGORO = [
  {
    title: 'We Fix What Others Cannot',
    description: 'Where standard service companies suggest expensive complete replacements, our engineering-led approach diagnoses root-causes and solves complex faults.'
  },
  {
    title: 'Multi-Brand Lift Expertise',
    description: 'Comprehensive technical competence spanning Otis, Schindler, Kone, ThyssenKrupp, Sigma, and modern Asian/European controllers.'
  },
  {
    title: 'Engineering-Led Diagnostics',
    description: 'We do not rely on guesswork. We use high-precision accelerometers, thermal imaging, and protocol analysis tools to diagnose internal faults.'
  },
  {
    title: 'Faster Technical Response',
    description: 'Our Lagos and Abuja emergency technical teams are strategically stationed for fast response to prevent prolonged building downtime.'
  },
  {
    title: 'Cost-Efficient Parts Sourcing',
    description: 'Direct relationships with international component manufacturers allow us to procure certified OEM parts at major discounts without delays.'
  },
  {
    title: 'Long-Term Partnerships',
    description: 'Over 95% of our clients renew their annual preventive maintenance agreements, trusting our transparent and safe corporate systems.'
  }
];

export const INDUSTRIES = [
  {
    name: 'Hospitals & Medical Centers',
    description: 'Critical patient transfer lifts, emergency stretchers, and high-duty hygiene-focused cabins require absolute zero-downtime reliability.',
    uptimeStandard: '99.99% Uptime Guarantee'
  },
  {
    name: 'Commercial Towers & Offices',
    description: 'High-speed high-traffic vertical transit where elevator delays directly cause corporate performance loss and lobby congestions.',
    uptimeStandard: 'Accelerated Peak Dispatch'
  },
  {
    name: 'Residential Estates & Towers',
    description: 'Providing safe, comfortable, and silent mobility to families, ensuring children and elderly residents have steady access.',
    uptimeStandard: 'Ultra-Quiet Ride Comfort'
  },
  {
    name: 'Hotels & Hospitality',
    description: 'Smooth, aesthetically premium lift service reflecting the building’s five-star standard, with zero tolerance for mechanical jerks.',
    uptimeStandard: 'Ambient Ride Profiling'
  },
  {
    name: 'Government Facilities',
    description: 'Heavy-duty infrastructure built to withstand massive transit volumes, focusing on absolute durability and strict security compliance.',
    uptimeStandard: 'Industrial Load Calibrated'
  }
];
