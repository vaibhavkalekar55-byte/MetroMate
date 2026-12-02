import type {
  GullyFixReport,
  GullyProblemType,
  HealthBadgeTier,
  LandmarkGuidePayload,
  Language,
  StationExitGate,
  StationHealthSummary,
} from '../types/metro';
import { PUNE_METRO_STATIONS, STATION_BY_ID } from './puneMetro';

// Severity weights used to compute each station's Last-Mile Health Score (out of 100)
export const GULLY_PROBLEM_PENALTY: Record<GullyProblemType, number> = {
  flooded_road: 16,
  poor_lighting: 15,
  no_crossing: 14,
  broken_footpath: 11,
  no_autos: 9,
};

export const GULLY_PROBLEM_TYPES: GullyProblemType[] = [
  'broken_footpath',
  'no_autos',
  'flooded_road',
  'poor_lighting',
  'no_crossing',
];

// 15 realistic pre-filled simulated last-mile reports across Pune Metro stations
export const INITIAL_GULLY_REPORTS: GullyFixReport[] = [
  {
    id: 'gf-01',
    stationId: 'vanaz',
    problemType: 'flooded_road',
    note: 'Knee-deep puddle forms right outside Exit 2 chai stall after evening rain.',
    reportedAt: '25 min ago',
    lat: 18.5125,
    lng: 73.8091,
    upvotes: 24,
    status: 'verified',
  },
  {
    id: 'gf-02',
    stationId: 'vanaz',
    problemType: 'broken_footpath',
    note: 'Loose paver blocks near Vanaz chowk petrol pump force commuters onto traffic lane.',
    reportedAt: '2 hrs ago',
    lat: 18.5096,
    lng: 73.8058,
    upvotes: 17,
    status: 'open',
  },
  {
    id: 'gf-03',
    stationId: 'vanaz',
    problemType: 'poor_lighting',
    note: 'Two streetlights off along the Paud Road side walk after 8 PM.',
    reportedAt: 'Yesterday',
    lat: 18.5131,
    lng: 73.8049,
    upvotes: 19,
    status: 'verified',
  },
  {
    id: 'gf-04',
    stationId: 'vanaz',
    problemType: 'no_crossing',
    note: 'Zebra crossing faded near MIT feeder bus stop — hard to cross during rush hour.',
    reportedAt: '2 days ago',
    lat: 18.5089,
    lng: 73.8102,
    upvotes: 14,
    status: 'open',
  },
  {
    id: 'gf-05',
    stationId: 'pcmc',
    problemType: 'no_autos',
    note: 'Metered autos refuse short rides toward Wakad Bridge between 6 PM and 8 PM.',
    reportedAt: '40 min ago',
    lat: 18.6261,
    lng: 73.7988,
    upvotes: 31,
    status: 'verified',
  },
  {
    id: 'gf-06',
    stationId: 'pcmc',
    problemType: 'flooded_road',
    note: 'Blocked stormwater drain near PCMC bus bay floods feeder boarding area.',
    reportedAt: '4 hrs ago',
    lat: 18.6295,
    lng: 73.8029,
    upvotes: 22,
    status: 'open',
  },
  {
    id: 'gf-07',
    stationId: 'pcmc',
    problemType: 'poor_lighting',
    note: 'Dark stretch under skywalk staircase towards Old Mumbai-Pune Highway.',
    reportedAt: 'Yesterday',
    lat: 18.6254,
    lng: 73.8035,
    upvotes: 15,
    status: 'open',
  },
  {
    id: 'gf-08',
    stationId: 'pcmc',
    problemType: 'broken_footpath',
    note: 'Utility trench left uncovered next to Exit 1 e-bike rack.',
    reportedAt: '3 days ago',
    lat: 18.6301,
    lng: 73.7991,
    upvotes: 11,
    status: 'open',
  },
  {
    id: 'gf-09',
    stationId: 'swargate',
    problemType: 'no_crossing',
    note: 'No pedestrian signal connecting metro Gate 2 to Swargate ST bus stand.',
    reportedAt: '1 hr ago',
    lat: 18.5034,
    lng: 73.8654,
    upvotes: 28,
    status: 'verified',
  },
  {
    id: 'gf-10',
    stationId: 'swargate',
    problemType: 'broken_footpath',
    note: 'Broken kerb and parked tempo blocking footpath near Jedhe Chowk.',
    reportedAt: '5 hrs ago',
    lat: 18.5002,
    lng: 73.8617,
    upvotes: 16,
    status: 'open',
  },
  {
    id: 'gf-11',
    stationId: 'swargate',
    problemType: 'flooded_road',
    note: 'Subway entry collects ankle-deep water during heavy Pune showers.',
    reportedAt: '2 days ago',
    lat: 18.5029,
    lng: 73.8612,
    upvotes: 20,
    status: 'verified',
  },
  {
    id: 'gf-12',
    stationId: 'ramwadi',
    problemType: 'no_autos',
    note: 'Long queue for shared autos to Viman Nagar & Kharadi after 7 PM.',
    reportedAt: '35 min ago',
    lat: 18.5582,
    lng: 73.9065,
    upvotes: 27,
    status: 'verified',
  },
  {
    id: 'gf-13',
    stationId: 'ramwadi',
    problemType: 'poor_lighting',
    note: 'Unlit footpath corner heading toward Nagar Road service lane.',
    reportedAt: 'Yesterday',
    lat: 18.5549,
    lng: 73.9022,
    upvotes: 13,
    status: 'open',
  },
  {
    id: 'gf-14',
    stationId: 'civil-court',
    problemType: 'broken_footpath',
    note: 'Narrow temporary barricades near interchange Gate 3 towards Shivajinagar.',
    reportedAt: '3 hrs ago',
    lat: 18.5331,
    lng: 73.8496,
    upvotes: 12,
    status: 'open',
  },
  {
    id: 'gf-15',
    stationId: 'mandai',
    problemType: 'no_crossing',
    note: 'Heavy market traffic with no marked crossing outside Mandai vegetable gate.',
    reportedAt: '6 hrs ago',
    lat: 18.5119,
    lng: 73.8578,
    upvotes: 18,
    status: 'open',
  },
];

export function scoreToHealthTier(score: number): HealthBadgeTier {
  if (score >= 75) return 'green';
  if (score >= 50) return 'yellow';
  return 'red';
}

export function computeStationHealthSummaries(
  reports: GullyFixReport[]
): StationHealthSummary[] {
  return PUNE_METRO_STATIONS.map((station) => {
    const stationReports = reports.filter((r) => r.stationId === station.id);
    const totalPenalty = stationReports.reduce(
      (sum, r) => sum + GULLY_PROBLEM_PENALTY[r.problemType],
      0
    );
    const score = Math.max(18, Math.min(100, 100 - totalPenalty));

    const counts: Partial<Record<GullyProblemType, number>> = {};
    for (const r of stationReports) {
      counts[r.problemType] = (counts[r.problemType] ?? 0) + 1;
    }

    let topProblem: GullyProblemType | null = null;
    let maxCount = 0;
    for (const type of GULLY_PROBLEM_TYPES) {
      const c = counts[type] ?? 0;
      if (c > maxCount) {
        maxCount = c;
        topProblem = type;
      }
    }

    return {
      station,
      score,
      tier: scoreToHealthTier(score),
      openCount: stationReports.length,
      topProblem,
    };
  });
}

export function computeTopNetworkIssues(
  reports: GullyFixReport[]
): { type: GullyProblemType; count: number; sharePercent: number }[] {
  const counts = GULLY_PROBLEM_TYPES.map((type) => ({
    type,
    count: reports.filter((r) => r.problemType === type).length,
  }));
  const total = Math.max(1, reports.length);
  return counts
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
    .map((item) => ({
      ...item,
      sharePercent: Math.round((item.count / total) * 100),
    }));
}

// Build standard street-style steps to pass into Gemini for conversion
export function buildStandardMapSteps(
  stationId: string,
  exitGate: StationExitGate,
  destinationName: string
): string[] {
  const station = STATION_BY_ID[stationId];
  const stName = station?.name ?? 'Metro Station';
  return [
    `Exit ${stName} Metro Station via ${exitGate} staircase onto the main feeder road.`,
    `Walk 180 meters along the service road toward the nearest junction signal.`,
    `Turn at the main chowk and continue straight for 250 meters past the commercial block.`,
    `Cross to the opposite side to reach ${destinationName}.`,
  ];
}

// Pre-written offline fallback landmark guides for 3 flagship Pune demo routes (EN / HI / MR)
type DemoRouteKey = 'vanaz-kothrud' | 'pcmc-hinjewadi' | 'ramwadi-viman';

const OFFLINE_DEMO_GUIDES: Record<
  DemoRouteKey,
  Record<
    Language,
    {
      walkMinutes: number;
      summaryByExit: Record<StationExitGate, string>;
      steps: { landmark: string; instruction: string; distanceNote: string }[];
    }
  >
> = {
  'vanaz-kothrud': {
    en: {
      walkMinutes: 6,
      summaryByExit: {
        'Exit 1':
          'Take Exit 1 past the e-bike dock, turn right at the chai stall near Vanaz chowk, walk past the HP petrol pump, and the building is right opposite the SBI bank.',
        'Exit 2':
          'Take Exit 2, turn left at the chai stall near Vanaz chowk, walk past the petrol pump, and the building is opposite the bank.',
        'Exit 3':
          'Take Exit 3 near the PMPML feeder bay, cross by the medical store at Vanaz chowk, walk past the petrol pump, and look opposite the SBI bank.',
      },
      steps: [
        {
          landmark: 'Chai stall at Vanaz Chowk',
          instruction: 'Step out of the exit gate and turn left right beside the busy cutting-chai stall.',
          distanceNote: '90 m · 1 min',
        },
        {
          landmark: 'HP Petrol Pump on Paud Road',
          instruction: 'Keep walking straight on the shaded footpath past the petrol pump entrance.',
          distanceNote: '180 m · 2 min',
        },
        {
          landmark: 'Ganesh Medical & Bakery corner',
          instruction: 'Stay on the left past the bakery smell and watch for the yellow signboard.',
          distanceNote: '120 m · 2 min',
        },
        {
          landmark: 'Opposite SBI Bank',
          instruction: 'Your destination entrance is directly opposite the SBI Bank ATM gate.',
          distanceNote: '70 m · 1 min',
        },
      ],
    },
    hi: {
      walkMinutes: 6,
      summaryByExit: {
        'Exit 1':
          'एग्ज़िट 1 से ई-बाइक स्टैंड के पास निकलें, वनाज चौक की चाय टपरी से दाएं मुड़ें, पेट्रोल पंप पार करें — इमारत बैंक के ठीक सामने है।',
        'Exit 2':
          'एग्ज़िट 2 लें, वनाज चौक के पास चाय की टपरी से बाएं मुड़ें, पेट्रोल पंप से आगे चलें और इमारत बैंक के ठीक सामने मिलेगी।',
        'Exit 3':
          'एग्ज़िट 3 से बस स्टॉप के पास निकलें, मेडिकल स्टोर से सड़क पार करें, पेट्रोल पंप से आगे बढ़ें — इमारत बैंक के सामने है।',
      },
      steps: [
        {
          landmark: 'वनाज चौक चाय की टपरी',
          instruction: 'गेट से बाहर निकलते ही चाय की टपरी के पास से बाएं मुड़ें।',
          distanceNote: '90 मी · 1 मि.',
        },
        {
          landmark: 'पौड रोड पेट्रोल पंप',
          instruction: 'फुटपाथ पर सीधे चलते हुए पेट्रोल पंप को पार करें।',
          distanceNote: '180 मी · 2 मि.',
        },
        {
          landmark: 'मेडिकल और बेकरी कॉर्नर',
          instruction: 'बेकरी के कोने से सीधे आगे बढ़ें, पीला बोर्ड दिखेगा।',
          distanceNote: '120 मी · 2 मि.',
        },
        {
          landmark: 'बैंक के ठीक सामने',
          instruction: 'एसबीआई बैंक के एटीएम के बिल्कुल सामने आपकी इमारत है।',
          distanceNote: '70 मी · 1 मि.',
        },
      ],
    },
    mr: {
      walkMinutes: 6,
      summaryByExit: {
        'Exit 1':
          'एक्झिट १ मधून ई-बाईक स्टँडजवळून बाहेर पडा, वनाझ चौकातील चहाच्या टपरीवरून उजवीकडे वळा, पेट्रोल पंपापुढे चाला — इमारत बँकेच्या समोर आहे.',
        'Exit 2':
          'एक्झिट २ घ्या, वनाझ चौकाजवळच्या चहाच्या टपरीवरून डावीकडे वळा, पेट्रोल पंपापुढे चाला आणि इमारत बँकेच्या अगदी समोर आहे.',
        'Exit 3':
          'एक्झिट ३ मधून बस स्टॉपजवळ या, मेडिकल स्टोअरजवळून रस्ता ओलांडा, पेट्रोल पंपापुढे गेल्यावर बँकेच्या समोर इमारत दिसेल.',
      },
      steps: [
        {
          landmark: 'वनाझ चौकातील चहाची टपरी',
          instruction: 'एक्झिट गेटमधून बाहेर पडून चहाच्या टपरीपासून डावीकडे वळा.',
          distanceNote: '९० मी · १ मि.',
        },
        {
          landmark: 'पौड रोड पेट्रोल पंप',
          instruction: 'फुटपाथवरून सरळ चालत पेट्रोल पंपाच्या पुढे जा.',
          distanceNote: '१८० मी · २ मि.',
        },
        {
          landmark: 'मेडिकल आणि बेकरी कोपरा',
          instruction: 'बेकरीच्या कोपऱ्यावरून सरळ पुढे चाला.',
          distanceNote: '१२० मी · २ मि.',
        },
        {
          landmark: 'बँकेच्या अगदी समोर',
          instruction: 'एसबीआय बँकेच्या अगदी समोर तुमचे ठिकाण आहे.',
          distanceNote: '७० मी · १ मि.',
        },
      ],
    },
  },
  'pcmc-hinjewadi': {
    en: {
      walkMinutes: 5,
      summaryByExit: {
        'Exit 1':
          'Take Exit 1 past the metro ticket kiosk, walk straight to the vada pav corner near PCMC signal, cross by the HDFC bank, and board the Hinjewadi shuttle right beside the temple arch.',
        'Exit 2':
          'Take Exit 2, turn right at the vada pav stall near PCMC chowk, walk past the bus depot gate, and the Hinjewadi shared pickup is opposite the HDFC bank.',
        'Exit 3':
          'Take Exit 3 onto the shaded service lane, walk past the fruit market stalls, and meet the Hinjewadi shared auto stand opposite HDFC bank.',
      },
      steps: [
        {
          landmark: 'Vada Pav corner near PCMC signal',
          instruction: 'Walk down the ramp and head straight toward the corner vada pav & juice stall.',
          distanceNote: '100 m · 1 min',
        },
        {
          landmark: 'PMPML Feeder Bay Arch',
          instruction: 'Pass the yellow feeder bus shelter keeping the metro pillar on your right.',
          distanceNote: '140 m · 2 min',
        },
        {
          landmark: 'HDFC Bank glass corner',
          instruction: 'Walk past the ATM queue at HDFC Bank to reach the main pickup bay.',
          distanceNote: '110 m · 1 min',
        },
        {
          landmark: 'Hinjewadi Phase 1 Pickup Stand',
          instruction: 'Shared autos and IT shuttle vans line up right under the green awning.',
          distanceNote: '60 m · 1 min',
        },
      ],
    },
    hi: {
      walkMinutes: 5,
      summaryByExit: {
        'Exit 1':
          'एग्ज़िट 1 से टिकट काउंटर के पास निकलें, पीसीएमसी सिग्नल के वड़ा पाव कॉर्नर पर सीधे चलें, एचडीएफसी बैंक के सामने हिंजेवाड़ी शटल स्टैंड मिलेगा।',
        'Exit 2':
          'एग्ज़िट 2 लें, पीसीएमसी चौक के वड़ा पाव स्टॉल से दाएं मुड़ें, बस डिपो गेट पार करें और हिंजेवाड़ी पिकअप पॉइंट बैंक के सामने है।',
        'Exit 3':
          'एग्ज़िट 3 से सर्विस लेन में चलें, फल मार्केट स्टॉल के आगे बढ़ें और एचडीएफसी बैंक के सामने शेयर ऑटो स्टैंड पर पहुँचें।',
      },
      steps: [
        {
          landmark: 'पीसीएमसी सिग्नल वड़ा पाव कॉर्नर',
          instruction: 'सीढ़ियों से उतरकर सीधे वड़ा पाव और जूस कॉर्नर की ओर चलें।',
          distanceNote: '100 मी · 1 मि.',
        },
        {
          landmark: 'पीएमपीएमएल फीडर बस स्टॉप',
          instruction: 'मेट्रो पिलर के साथ पीले बस शेल्टर को पार करें।',
          distanceNote: '140 मी · 2 मि.',
        },
        {
          landmark: 'एचडीएफसी बैंक कॉर्नर',
          instruction: 'बैंक एटीएम के सामने से आगे बढ़कर मुख्य स्टैंड तक पहुँचें।',
          distanceNote: '110 मी · 1 मि.',
        },
        {
          landmark: 'हिंजेवाड़ी फेज 1 पिकअप स्टैंड',
          instruction: 'हरे शेड के नीचे शेयर ऑटो और शटल वैन खड़ी मिलेंगी।',
          distanceNote: '60 मी · 1 मि.',
        },
      ],
    },
    mr: {
      walkMinutes: 5,
      summaryByExit: {
        'Exit 1':
          'एक्झिट १ मधून बाहेर पडा, पीसीएमसी सिग्नलच्या वडापाव कॉर्नरकडे सरळ चाला, एचडीएफसी बँकेच्या समोर हिंजवडी शटल स्टँड आहे.',
        'Exit 2':
          'एक्झिट २ घ्या, पीसीएमसी चौकातील वडापाव गाडीवरून उजवीकडे वळा, बस डेपो गेटपुढे चाला — हिंजवडी पिकअप बँकेच्या समोर आहे.',
        'Exit 3':
          'एक्झिट ३ मधून सर्व्हिस लेनने जा, फळ बाजारापुढे एचडीएफसी बँकेसमोर शेअर्ड रिक्षा स्टँड दिसेल.',
      },
      steps: [
        {
          landmark: 'पीसीएमसी सिग्नल वडापाव कॉर्नर',
          instruction: 'पायऱ्यांवरून खाली उतरून वडापाव आणि ज्यूस स्टॉलकडे सरळ चाला.',
          distanceNote: '१०० मी · १ मि.',
        },
        {
          landmark: 'पीएमपीएमएल फीडर बस थांबा',
          instruction: 'मेट्रो पिलरच्या बाजूने पिवळ्या बस शेडपुढे जा.',
          distanceNote: '१४० मी · २ मि.',
        },
        {
          landmark: 'एचडीएफसी बँक कोपरा',
          instruction: 'बँकेच्या एटीएमसमोरून पुढे मुख्य पिकअप लेनकडे चाला.',
          distanceNote: '११० मी · १ मि.',
        },
        {
          landmark: 'हिंजवडी फेज १ पिकअप स्टँड',
          instruction: 'हिरव्या शेडखाली शेअर्ड रिक्षा आणि शटल व्हॅन उभ्या असतात.',
          distanceNote: '६० मी · १ मि.',
        },
      ],
    },
  },
  'ramwadi-viman': {
    en: {
      walkMinutes: 7,
      summaryByExit: {
        'Exit 1':
          'Take Exit 1 toward Nagar Road, turn left at the flower vendor near Ramwadi octroi naka, walk past the IndianOil petrol pump, and Datta Mandir chowk is right beside the bakery.',
        'Exit 2':
          'Take Exit 2, turn left at the coconut water stall by Ramwadi chowk, walk past the petrol pump, and Viman Nagar lane starts opposite the Axis Bank.',
        'Exit 3':
          'Take Exit 3 near the feeder stand, cut past the pharmacy corner, walk past the petrol pump, and turn in opposite Axis Bank.',
      },
      steps: [
        {
          landmark: 'Coconut water stall at Ramwadi Chowk',
          instruction: 'Step out onto the Nagar Road footpath and turn left past the coconut stall.',
          distanceNote: '110 m · 2 min',
        },
        {
          landmark: 'IndianOil Petrol Pump',
          instruction: 'Continue straight past the petrol pump driveway and metro pillar 42.',
          distanceNote: '210 m · 2 min',
        },
        {
          landmark: 'Axis Bank & Bakery junction',
          instruction: 'Take the shaded lane right opposite Axis Bank heading toward Datta Mandir.',
          distanceNote: '150 m · 2 min',
        },
        {
          landmark: 'Viman Nagar Datta Mandir corner',
          instruction: 'You will spot the temple arch and café strip right ahead on your left.',
          distanceNote: '90 m · 1 min',
        },
      ],
    },
    hi: {
      walkMinutes: 7,
      summaryByExit: {
        'Exit 1':
          'एग्ज़िट 1 से नगर रोड की ओर निकलें, रामवाड़ी नाका के फूल वाले से बाएं मुड़ें, पेट्रोल पंप पार करें और दत्त मंदिर चौक बेकरी के पास है।',
        'Exit 2':
          'एग्ज़िट 2 लें, रामवाड़ी चौक के नारियल पानी स्टॉल से बाएं मुड़ें, पेट्रोल पंप से आगे चलें और विमान नगर की गली एक्सिस बैंक के सामने शुरू होती है।',
        'Exit 3':
          'एग्ज़िट 3 से फीडर स्टैंड के पास निकलें, मेडिकल कॉर्नर पार करें, पेट्रोल पंप से आगे बढ़कर एक्सिस बैंक के सामने मुड़ें।',
      },
      steps: [
        {
          landmark: 'रामवाड़ी चौक नारियल पानी स्टॉल',
          instruction: 'नगर रोड फुटपाथ पर निकलें और नारियल पानी स्टॉल से बाएं मुड़ें।',
          distanceNote: '110 मी · 2 मि.',
        },
        {
          landmark: 'इंडियनऑयल पेट्रोल पंप',
          instruction: 'पेट्रोल पंप को पार करते हुए सीधे चलते रहें।',
          distanceNote: '210 मी · 2 मि.',
        },
        {
          landmark: 'एक्सिस बैंक और बेकरी मोड़',
          instruction: 'एक्सिस बैंक के ठीक सामने वाली छायादार गली में मुड़ें।',
          distanceNote: '150 मी · 2 मि.',
        },
        {
          landmark: 'विमान नगर दत्त मंदिर कॉर्नर',
          instruction: 'बाईं ओर मंदिर का गेट और कैफे लाइन दिखेगी।',
          distanceNote: '90 मी · 1 मि.',
        },
      ],
    },
    mr: {
      walkMinutes: 7,
      summaryByExit: {
        'Exit 1':
          'एक्झिट १ मधून नगर रोडकडे या, रामवाडी नाक्यावरील फुलवाल्यापासून डावीकडे वळा, पेट्रोल पंपापुढे चाला — दत्त मंदिर चौक बेकरीशेजारी आहे.',
        'Exit 2':
          'एक्झिट २ घ्या, रामवाडी चौकातील शहाळे गाडीवरून डावीकडे वळा, पेट्रोल पंपापुढे चाला आणि अ‍ॅक्सिस बँकेसमोर विमान नगरची लेन सुरू होते.',
        'Exit 3':
          'एक्झिट ३ मधून फीडर स्टँडजवळून बाहेर पडा, मेडिकल कोपऱ्यावरून पेट्रोल पंपापुढे अ‍ॅक्सिस बँकेसमोर वळा.',
      },
      steps: [
        {
          landmark: 'रामवाडी चौक शहाळे स्टॉल',
          instruction: 'नगर रोड फुटपाथवर उतरून शहाळे गाडीपासून डावीकडे वळा.',
          distanceNote: '११० मी · २ मि.',
        },
        {
          landmark: 'इंडियनऑईल पेट्रोल पंप',
          instruction: 'पेट्रोल पंपापुढे सरळ चालत राहा.',
          distanceNote: '२१० मी · २ मि.',
        },
        {
          landmark: 'अ‍ॅक्सिस बँक आणि बेकरी वळण',
          instruction: 'अ‍ॅक्सिस बँकेच्या समोरच्या सावलीच्या गल्लीत वळा.',
          distanceNote: '१५० मी · २ मि.',
        },
        {
          landmark: 'विमान नगर दत्त मंदिर कोपरा',
          instruction: 'डाव्या बाजूला मंदिराची कमान आणि कॅफे दिसेल.',
          distanceNote: '९० मी · १ मि.',
        },
      ],
    },
  },
};

export function resolveDemoRouteKey(
  stationId: string,
  destinationName: string
): DemoRouteKey | null {
  const lower = destinationName.toLowerCase();
  if (stationId === 'vanaz' || lower.includes('kothrud') || lower.includes('baner')) {
    return 'vanaz-kothrud';
  }
  if (stationId === 'pcmc' || lower.includes('hinjewadi') || lower.includes('wakad')) {
    return 'pcmc-hinjewadi';
  }
  if (
    stationId === 'ramwadi' ||
    lower.includes('viman') ||
    lower.includes('kharadi') ||
    lower.includes('airport')
  ) {
    return 'ramwadi-viman';
  }
  return null;
}

export function buildOfflineLandmarkGuide(
  stationId: string,
  exitGate: StationExitGate,
  destinationName: string,
  language: Language
): LandmarkGuidePayload {
  const demoKey = resolveDemoRouteKey(stationId, destinationName);
  if (demoKey) {
    const preset = OFFLINE_DEMO_GUIDES[demoKey][language];
    return {
      stationId,
      exitGate,
      destinationName,
      language,
      summaryParagraph: preset.summaryByExit[exitGate],
      steps: preset.steps,
      walkMinutes: preset.walkMinutes,
      source: 'offline-demo',
    };
  }

  const station = STATION_BY_ID[stationId];
  const stName =
    language === 'hi'
      ? station?.nameHi ?? 'स्टेशन'
      : language === 'mr'
        ? station?.nameMr ?? 'स्थानक'
        : station?.name ?? 'Metro Station';

  if (language === 'mr') {
    return {
      stationId,
      exitGate,
      destinationName,
      language,
      summaryParagraph: `${exitGate} मधून ${stName} स्थानकाबाहेर पडा, चौकातील चहाच्या टपरीवरून डावीकडे वळा, पेट्रोल पंपापुढे सरळ चाला आणि ${destinationName} बँकेच्या समोर दिसेल.`,
      walkMinutes: 6,
      source: 'offline-demo',
      steps: [
        {
          landmark: `${stName} चौक चहाची टपरी`,
          instruction: `${exitGate} मधून बाहेर पडून चहाच्या टपरीवरून डावीकडे वळा.`,
          distanceNote: '१०० मी · १ मि.',
        },
        {
          landmark: 'मुख्य रस्त्यावरील पेट्रोल पंप',
          instruction: 'फुटपाथवरून सरळ चालत पेट्रोल पंपापुढे जा.',
          distanceNote: '१९० मी · २ मि.',
        },
        {
          landmark: 'मेडिकल आणि बेकरी कोपरा',
          instruction: 'बेकरीच्या कोपऱ्यावरून मुख्य चौकाकडे सरळ राहा.',
          distanceNote: '१३० मी · २ मि.',
        },
        {
          landmark: `${destinationName} (बँकेसमोर)`,
          instruction: `राष्ट्रीय बँकेच्या एटीएमसमोर तुमचे ठिकाण ${destinationName} आहे.`,
          distanceNote: '८० मी · १ मि.',
        },
      ],
    };
  }

  if (language === 'hi') {
    return {
      stationId,
      exitGate,
      destinationName,
      language,
      summaryParagraph: `${stName} के ${exitGate} से बाहर निकलें, चौक की चाय टपरी से बाएं मुड़ें, पेट्रोल पंप पार करें और ${destinationName} बैंक के ठीक सामने मिलेगा।`,
      walkMinutes: 6,
      source: 'offline-demo',
      steps: [
        {
          landmark: `${stName} चौक चाय टपरी`,
          instruction: `${exitGate} से बाहर निकलकर चाय की टपरी के पास से बाएं मुड़ें।`,
          distanceNote: '100 मी · 1 मि.',
        },
        {
          landmark: 'मुख्य रोड पेट्रोल पंप',
          instruction: 'सीधे फुटपाथ पर चलते हुए पेट्रोल पंप को पार करें।',
          distanceNote: '190 मी · 2 मि.',
        },
        {
          landmark: 'मेडिकल और बेकरी कॉर्नर',
          instruction: 'बेकरी कॉर्नर से सीधे आगे बढ़ें।',
          distanceNote: '130 मी · 2 मि.',
        },
        {
          landmark: `${destinationName} (बैंक के सामने)`,
          instruction: `बैंक के एटीएम के ठीक सामने ${destinationName} स्थित है।`,
          distanceNote: '80 मी · 1 मि.',
        },
      ],
    };
  }

  return {
    stationId,
    exitGate,
    destinationName,
    language,
    summaryParagraph: `Take ${exitGate} out of ${stName}, turn left at the chai stall near the chowk, walk past the petrol pump, and ${destinationName} is right opposite the bank.`,
    walkMinutes: 6,
    source: 'offline-demo',
    steps: [
      {
        landmark: `Chai stall near ${stName} Chowk`,
        instruction: `Step out of ${exitGate} and turn left right beside the corner chai stall.`,
        distanceNote: '100 m · 1 min',
      },
      {
        landmark: 'Main Road Petrol Pump',
        instruction: 'Walk straight along the shaded footpath past the petrol pump entrance.',
        distanceNote: '190 m · 2 min',
      },
      {
        landmark: 'Medical & Bakery Corner',
        instruction: 'Continue straight past the pharmacy and bakery signboard.',
        distanceNote: '130 m · 2 min',
      },
      {
        landmark: `Opposite the Bank (${destinationName})`,
        instruction: `Look right across from the bank ATM gate to reach ${destinationName}.`,
        distanceNote: '80 m · 1 min',
      },
    ],
  };
}
