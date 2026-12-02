import type { CrowdLevel, Language } from '../types/metro';

export interface TranslationBundle {
  nav: {
    plan: string;
    map: string;
    crowd: string;
    pool: string;
    impact: string;
    planTripCta: string;
  };
  planner: {
    heading: string;
    subheading: string;
    destinationLabel: string;
    destinationPlaceholder: string;
    originLabel: string;
    arrivalLabel: string;
    weekday: string;
    weekend: string;
    searchCta: string;
    parsing: string;
    voiceStart: string;
    voiceListening: string;
    voiceUnsupported: string;
    tryExamples: string;
    aiUnderstood: string;
  };
  route: {
    title: string;
    departBy: string;
    arriveBy: string;
    totalTime: string;
    totalFare: string;
    metroLeg: string;
    interchangeAt: string;
    stops: string;
    directSameStation: string;
    lastMileTitle: string;
    walk: string;
    auto: string;
    bus: string;
    sharedPool: string;
    recommended: string;
    free: string;
    min: string;
    km: string;
    longWalkNote: string;
    purpleLine: string;
    aquaLine: string;
  };
  crowd: {
    title: string;
    estimateTag: string;
    disclaimer: string;
    overall: string;
    peakStation: string;
    levels: Record<CrowdLevel, string>;
    tips: {
      leaveLater: string;
      leaveEarlier: string;
      calmNow: string;
      weekendCalm: string;
    };
    applyShift: string;
    hourlyLabel: string;
  };
  pool: {
    title: string;
    subtitle: string;
    findPoolCta: string;
    refreshRiders: string;
    simulatedNotice: string;
    ridersFound: string;
    bestMatch: string;
    splitFare: string;
    soloFare: string;
    perPerson: string;
    saveEach: string;
    joinPool: string;
    joinedPool: string;
    leavePool: string;
    departIn: string;
    awayFromDrop: string;
    ridersCount: string;
    otherCommuters: string;
  };
  impact: {
    title: string;
    subtitle: string;
    costSaved: string;
    perPersonTrip: string;
    autosRemoved: string;
    offPuneRoads: string;
    co2Saved: string;
    perTrip: string;
    monthlyEstimate: string;
    vsSoloAuto: string;
    poolBoostActive: string;
    joinPoolPrompt: string;
  };
  map: {
    title: string;
    subtitle: string;
    purpleLegend: string;
    aquaLegend: string;
    interchangeLegend: string;
    poolRidersLegend: string;
    crowdOverlay: string;
    tapStationHint: string;
    setOrigin: string;
    setDestination: string;
  };
  safety: {
    title: string;
    toggleLabel: string;
    subtitleOff: string;
    subtitleOn: string;
    shareLiveBtn: string;
    regenerateLink: string;
    copyLink: string;
    copied: string;
    trackingActive: string;
    sosBtn: string;
    trustedContactLabel: string;
    scoresTitle: string;
    nightScoringLabel: string;
    dayScoringLabel: string;
    safetyLabel: string;
    tiers: {
      'Very High': string;
      High: string;
      Moderate: string;
      Caution: string;
    };
    notes: {
      verifiedPool: string;
      litBus: string;
      soloAutoDay: string;
      soloAutoNight: string;
      walkDay: string;
      walkNight: string;
    };
    sosModal: {
      badge: string;
      title: string;
      subtitle: string;
      contactNotified: string;
      locationShared: string;
      routeShared: string;
      trackingCode: string;
      safeCancelBtn: string;
      closeBtn: string;
    };
  };
  rewards: {
    title: string;
    subtitle: string;
    balanceLabel: string;
    pts: string;
    offPeakEligible: string;
    peakHoursNow: string;
    offPeakWindowNote: string;
    offPeakEarned: string;
    poolBonusEarned: string;
    joinPoolBonusHint: string;
    shiftOffPeakBtn: string;
    claimTripPtsBtn: string;
    claimedTripPts: string;
    nextRewardLabel: string;
    allUnlocked: string;
    ptsToGo: string;
    rewardsListTitle: string;
    redeemBtn: string;
    redeemedLabel: string;
    needMorePts: string;
    leaderboardTitle: string;
    youLabel: string;
    items: {
      coffee: { title: string; subtitle: string };
      fare10: { title: string; subtitle: string };
      freePool: { title: string; subtitle: string };
    };
  };
  auth: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneError: string;
    sendOtpBtn: string;
    useDemoNumber: string;
    otpHeading: string;
    otpSentTo: string;
    changeNumber: string;
    demoSmsLabel: string;
    autoFillOtp: string;
    verifyBtn: string;
    resendOtp: string;
    resendIn: string;
    invalidOtpError: string;
    otpLengthError: string;
    signOut: string;
    signedInAs: string;
    heroHeadline: string;
    heroPoints: string[];
  };
  account: {
    buttonLabel: string;
    title: string;
    verifiedCommuter: string;
    totalCo2Label: string;
    lifetimeLabel: string;
    lifetimePointsLabel: string;
    availableNow: string;
    savedTripsCount: string;
    puneMetroRides: string;
    currentTripLabel: string;
    saveCurrentTrip: string;
    saveTripShort: string;
    tripSaved: string;
    historyTitle: string;
    tripsUnit: string;
    emptyHistory: string;
    loadTripBtn: string;
    deleteTripAria: string;
    closeBtn: string;
  };
  rickshaw: {
    title: string;
    simulatedTag: string;
    landmarkLabel: string;
    fairFareLabel: string;
    phraseLabel: string;
    playBtn: string;
    stopBtn: string;
    fullScreenBtn: string;
    ttsUnsupported: string;
    fullScreenTitle: string;
    closeFullScreen: string;
    showDriverHint: string;
  };
  pulse: {
    label: string;
    simulatedEstimate: string;
    chips: {
      rain: string;
      festival: string;
      match: string;
      exam: string;
    };
    boostNote: string;
    shiftPulseBtn: string;
  };
  rescue: {
    title: string;
    simulatedTag: string;
    lastTrainIn: string;
    minUnit: string;
    missedHeadline: string;
    missedSub: string;
    lastBusLabel: string;
    poolOptionLabel: string;
    poolOptionSub: string;
    joinRescuePoolBtn: string;
    poolJoinedLabel: string;
    safetyNoteTitle: string;
    safetyNoteBody: string;
    enableSafeTripBtn: string;
    safeTripOnLabel: string;
    testLastTrainBtn: string;
  };
  samples: { label: string; query: string }[];
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    nav: {
      plan: 'Plan',
      map: 'Map',
      crowd: 'Crowd',
      pool: 'Pool',
      impact: 'Impact',
      planTripCta: 'Plan Trip',
    },
    planner: {
      heading: 'Plan your Pune Metro commute',
      subheading: 'Type or speak in English, Hindi, or Marathi.',
      destinationLabel: 'Where are you headed?',
      destinationPlaceholder: 'e.g. Hinjewadi, or "mala Hinjewadi la jaycha ahe"',
      originLabel: 'Boarding station',
      arrivalLabel: 'Reach by',
      weekday: 'Weekday',
      weekend: 'Weekend',
      searchCta: 'Find Route',
      parsing: 'Understanding...',
      voiceStart: 'Speak destination',
      voiceListening: 'Listening...',
      voiceUnsupported: 'Voice input is not supported in this browser.',
      tryExamples: 'Try asking:',
      aiUnderstood: 'Understood',
    },
    route: {
      title: 'Best Metro Route',
      departBy: 'Leave by',
      arriveBy: 'Arrive',
      totalTime: 'Total time',
      totalFare: 'Est. fare',
      metroLeg: 'Metro ride',
      interchangeAt: 'Switch line at',
      stops: 'stops',
      directSameStation: 'You are already at the nearest metro station.',
      lastMileTitle: 'Last-mile from',
      walk: 'Walk',
      auto: 'Auto',
      bus: 'PMPML Bus',
      sharedPool: 'Shared Auto Pool',
      recommended: 'Best fit',
      free: 'Free',
      min: 'min',
      km: 'km',
      longWalkNote: 'Long walk',
      purpleLine: 'Purple Line',
      aquaLine: 'Aqua Line',
    },
    crowd: {
      title: 'Station Crowd Forecast',
      estimateTag: 'Estimate',
      disclaimer: 'Estimated from typical Pune Metro time-of-day and weekday/weekend patterns.',
      overall: 'Route load',
      peakStation: 'Busiest stop',
      levels: {
        Low: 'Low',
        Medium: 'Medium',
        High: 'High',
      },
      tips: {
        leaveLater: 'Leave 15 min later for a calmer coach.',
        leaveEarlier: 'Leave 15 min earlier to beat the rush.',
        calmNow: 'Good timing — coaches are typically calm right now.',
        weekendCalm: 'Relaxed weekend flow — comfortable seating expected.',
      },
      applyShift: 'Shift arrival',
      hourlyLabel: 'Estimated daily crowd curve',
    },
    pool: {
      title: 'Last-Mile Auto Pool',
      subtitle: 'Share a metered auto from the exit gate with nearby Pune commuters.',
      findPoolCta: 'Find a pool',
      refreshRiders: 'Shuffle 8 riders',
      simulatedNotice: 'Simulated cohort of 8 nearby commuters for preview',
      ridersFound: '8 commuters matched into 3 shared auto groups',
      bestMatch: 'Closest group',
      splitFare: 'Split fare',
      soloFare: 'Solo auto',
      perPerson: '/ person',
      saveEach: 'save',
      joinPool: 'Join this pool',
      joinedPool: 'Pool joined',
      leavePool: 'Leave pool',
      departIn: 'Leaves in',
      awayFromDrop: 'from your drop',
      ridersCount: 'riders + you',
      otherCommuters: 'Other nearby groups',
    },
    impact: {
      title: 'Your Commute Impact',
      subtitle: 'Compared against a solo door-to-door auto ride across Pune.',
      costSaved: 'Cost saved',
      perPersonTrip: 'per person / trip',
      autosRemoved: 'Autos removed',
      offPuneRoads: 'fewer vehicles on road',
      co2Saved: 'CO₂ saved',
      perTrip: 'per trip (est.)',
      monthlyEstimate: 'Monthly commute (22 days)',
      vsSoloAuto: 'vs solo auto',
      poolBoostActive: 'Shared auto pool active — maximum savings & road relief.',
      joinPoolPrompt: 'Join a shared auto pool above to boost savings and remove more autos.',
    },
    map: {
      title: 'Pune Metro Network',
      subtitle: 'Tap any station to set origin or inspect crowd estimate.',
      purpleLegend: 'Purple Line',
      aquaLegend: 'Aqua Line',
      interchangeLegend: 'Interchange',
      poolRidersLegend: 'Pool riders',
      crowdOverlay: 'Crowd levels',
      tapStationHint: 'Selected station',
      setOrigin: 'Board here',
      setDestination: 'Go here',
    },
    safety: {
      title: 'Safe Trip',
      toggleLabel: 'Safe Trip',
      subtitleOff: 'Turn on live trip sharing, one-tap SOS, and night-aware last-mile safety scores.',
      subtitleOn: 'Live sharing, SOS alert, and last-mile safety scoring are active for this trip.',
      shareLiveBtn: 'Share live trip',
      regenerateLink: 'New link',
      copyLink: 'Copy link',
      copied: 'Copied',
      trackingActive: 'Live mock tracking link ready',
      sosBtn: 'SOS Alert',
      trustedContactLabel: 'Trusted contact',
      scoresTitle: 'Last-mile safety ranking',
      nightScoringLabel: 'Night scoring (8 PM – 6 AM)',
      dayScoringLabel: 'Daytime scoring',
      safetyLabel: 'Safety',
      tiers: {
        'Very High': 'Very High',
        High: 'High',
        Moderate: 'Moderate',
        Caution: 'Caution',
      },
      notes: {
        verifiedPool: 'Verified co-riders + shared gate pickup',
        litBus: 'Well-lit PMPML feeder on main corridor',
        soloAutoDay: 'Metered station stand auto (daytime)',
        soloAutoNight: 'Solo auto at night ranks below verified pool',
        walkDay: 'Daytime footpath route',
        walkNight: 'Low foot traffic after dark',
      },
      sosModal: {
        badge: 'Mock SOS Confirmation',
        title: 'Emergency alert sent',
        subtitle: 'A simulated alert with your active Pune Metro route and live location has been sent to your trusted contact.',
        contactNotified: 'Notified contact',
        locationShared: 'Last station / coordinates',
        routeShared: 'Active trip',
        trackingCode: 'Live tracking ID',
        safeCancelBtn: "I'm safe — cancel alert",
        closeBtn: 'Done',
      },
    },
    rewards: {
      title: 'Off-Peak Rewards',
      subtitle: 'Earn points by leaving outside peak hours (8–10 AM, 5–8 PM) and pooling.',
      balanceLabel: 'Points balance',
      pts: 'pts',
      offPeakEligible: 'Off-peak departure',
      peakHoursNow: 'Peak hours now',
      offPeakWindowNote: 'Peak: 8–10 AM & 5–8 PM',
      offPeakEarned: '+40 pts off-peak',
      poolBonusEarned: '+25 pts pool bonus',
      joinPoolBonusHint: 'Join a shared pool for +25 bonus pts',
      shiftOffPeakBtn: 'Shift to 10:30 AM (+40 pts)',
      claimTripPtsBtn: 'Claim trip points',
      claimedTripPts: 'Trip points claimed',
      nextRewardLabel: 'Next reward',
      allUnlocked: 'All rewards unlocked',
      ptsToGo: 'pts to go',
      rewardsListTitle: 'Redeem rewards',
      redeemBtn: 'Redeem',
      redeemedLabel: 'Redeemed',
      needMorePts: 'Need',
      leaderboardTitle: 'Pune Off-Peak Leaderboard',
      youLabel: 'You',
      items: {
        coffee: { title: 'Coffee Coupon', subtitle: 'Filter coffee or cold brew at station café' },
        fare10: { title: '10% Fare Discount', subtitle: 'Valid on your next Pune Metro QR ticket' },
        freePool: { title: 'Free Pool Ride', subtitle: '1 shared last-mile auto covered up to ₹60' },
      },
    },
    auth: {
      welcomeTitle: 'Sign in with your mobile number',
      welcomeSubtitle: 'Quick 6-digit OTP verification for verified shared auto pools and Safe Trip alerts.',
      nameLabel: 'Your name (optional)',
      namePlaceholder: 'e.g. Aarav Kulkarni',
      phoneLabel: 'Mobile number',
      phonePlaceholder: '98220 41209',
      phoneError: 'Enter a valid 10-digit Indian mobile number.',
      sendOtpBtn: 'Send OTP',
      useDemoNumber: 'Fill demo number',
      otpHeading: 'Enter 6-digit OTP',
      otpSentTo: 'Sent to',
      changeNumber: 'Change',
      demoSmsLabel: 'Demo SMS preview',
      autoFillOtp: 'Auto-fill OTP',
      verifyBtn: 'Verify & Continue',
      resendOtp: 'Resend OTP',
      resendIn: 'Resend in',
      invalidOtpError: 'That OTP does not match. Check the demo SMS code above and retry.',
      otpLengthError: 'Please enter all 6 digits of your OTP.',
      signOut: 'Sign out',
      signedInAs: 'Signed in as',
      heroHeadline: 'Smarter daily commutes across Pune Metro.',
      heroPoints: [
        'Purple & Aqua line routes with Civil Court interchange timing',
        'Station crowd estimates, calm-coach tips, and Safe Trip SOS',
        'Verified shared auto pools and off-peak commuter rewards',
      ],
    },
    account: {
      buttonLabel: 'My Account',
      title: 'My Account',
      verifiedCommuter: 'Verified Commuter',
      totalCo2Label: 'Total CO₂ saved',
      lifetimeLabel: 'across saved trips',
      lifetimePointsLabel: 'Lifetime points',
      availableNow: 'available now',
      savedTripsCount: 'Saved trips',
      puneMetroRides: 'Pune Metro commutes',
      currentTripLabel: 'Active planned commute',
      saveCurrentTrip: 'Save current trip',
      saveTripShort: 'Save trip',
      tripSaved: 'Saved',
      historyTitle: 'Saved trip history',
      tripsUnit: 'trips',
      emptyHistory: 'No saved trips yet. Save your active commute above to track lifetime CO₂ and points.',
      loadTripBtn: 'Load route',
      deleteTripAria: 'Delete saved trip',
      closeBtn: 'Close',
    },
    rickshaw: {
      title: 'Talk to driver',
      simulatedTag: 'Simulated data',
      landmarkLabel: 'Landmark drop',
      fairFareLabel: 'Fair fare range',
      phraseLabel: 'Ready-made Marathi phrase',
      playBtn: 'Play',
      stopBtn: 'Stop',
      fullScreenBtn: 'Show full screen',
      ttsUnsupported: 'Text-to-speech is not available in this browser.',
      fullScreenTitle: 'Show to auto driver',
      closeFullScreen: 'Close',
      showDriverHint: 'Hold your screen toward the rickshaw driver',
    },
    pulse: {
      label: 'Pune Pulse context',
      simulatedEstimate: 'Estimate · Simulated data',
      chips: {
        rain: 'Rain',
        festival: 'Festival (Ganeshotsav)',
        match: 'Match day',
        exam: 'Exam day',
      },
      boostNote: 'crowd boost',
      shiftPulseBtn: 'Leave earlier',
    },
    rescue: {
      title: 'Last Train Rescue',
      simulatedTag: 'Simulated data',
      lastTrainIn: 'Last train in',
      minUnit: 'min',
      missedHeadline: 'After last metro (10:00 PM)',
      missedSub: 'Switch to a late-night PMPML bus or verified shared auto pool below.',
      lastBusLabel: 'Last PMPML bus',
      poolOptionLabel: 'Late-night shared pool',
      poolOptionSub: 'verified riders heading your way',
      joinRescuePoolBtn: 'Join pool',
      poolJoinedLabel: 'Pool active',
      safetyNoteTitle: 'Night safety note',
      safetyNoteBody: 'Board from the well-lit station stand and share your live trip with a trusted contact.',
      enableSafeTripBtn: 'Turn on Safe Trip',
      safeTripOnLabel: 'Safe Trip active',
      testLastTrainBtn: 'Last train (9:48 PM)',
    },
    samples: [
      { label: 'mala Hinjewadi la jaycha ahe', query: 'mala Hinjewadi la jaycha ahe' },
      { label: 'Swargate to Viman Nagar 9:15 AM', query: 'Swargate to Viman Nagar by 9:15 AM' },
      { label: 'मुझे बाणेर जाना है 6 बजे तक', query: 'मुझे बाणेर जाना है 6 बजे तक' },
    ],
  },
  hi: {
    nav: {
      plan: 'योजना',
      map: 'मैप',
      crowd: 'भीड़',
      pool: 'पूल',
      impact: 'असर',
      planTripCta: 'रूट खोजें',
    },
    planner: {
      heading: 'पुणे मेट्रो सफर की योजना बनाएं',
      subheading: 'अंग्रेज़ी, हिंदी या मराठी में लिखें या बोलें।',
      destinationLabel: 'आपको कहाँ जाना है?',
      destinationPlaceholder: 'जैसे हिंजेवाड़ी, या "मुझे हिंजेवाड़ी जाना है 9 बजे तक"',
      originLabel: 'चढ़ने का स्टेशन',
      arrivalLabel: 'पहुँचने का समय',
      weekday: 'सप्ताह का दिन',
      weekend: 'वीकेंड',
      searchCta: 'रूट खोजें',
      parsing: 'समझ रहे हैं...',
      voiceStart: 'बोलकर बताएं',
      voiceListening: 'सुन रहे हैं...',
      voiceUnsupported: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है।',
      tryExamples: 'इन्हें आज़माएं:',
      aiUnderstood: 'समझा गया',
    },
    route: {
      title: 'सबसे अच्छा मेट्रो रूट',
      departBy: 'निकलने का समय',
      arriveBy: 'पहुँचें',
      totalTime: 'कुल समय',
      totalFare: 'अनुमानित किराया',
      metroLeg: 'मेट्रो सफर',
      interchangeAt: 'लाइन बदलें:',
      stops: 'स्टॉप',
      directSameStation: 'आप पहले से सबसे नज़दीकी मेट्रो स्टेशन पर हैं।',
      lastMileTitle: 'आगे का सफर:',
      walk: 'पैदल',
      auto: 'ऑटो',
      bus: 'पीएमपीएमएल बस',
      sharedPool: 'शेयर्ड ऑटो पूल',
      recommended: 'सुझाव',
      free: 'मुफ़्त',
      min: 'मि.',
      km: 'किमी',
      longWalkNote: 'लंबा पैदल रास्ता',
      purpleLine: 'पर्पल लाइन',
      aquaLine: 'एक्वा लाइन',
    },
    crowd: {
      title: 'स्टेशन भीड़ का अनुमान',
      estimateTag: 'अनुमान',
      disclaimer: 'समय और सप्ताह के दिन के पैटर्न पर आधारित अनुमान।',
      overall: 'रूट की भीड़',
      peakStation: 'सबसे व्यस्त स्टेशन',
      levels: {
        Low: 'कम',
        Medium: 'मध्यम',
        High: 'अधिक',
      },
      tips: {
        leaveLater: 'शांत कोच के लिए 15 मिनट बाद निकलें।',
        leaveEarlier: 'भीड़ से बचने के लिए 15 मिनट पहले निकलें।',
        calmNow: 'बढ़िया समय — अभी कोच आमतौर पर खाली रहते हैं।',
        weekendCalm: 'वीकेंड का आरामदायक समय — बैठने की जगह मिल सकती है।',
      },
      applyShift: 'समय बदलें',
      hourlyLabel: 'दिनभर की अनुमानित भीड़',
    },
    pool: {
      title: 'लास्ट-माइल ऑटो पूल',
      subtitle: 'नज़दीकी यात्रियों के साथ गेट से मीटर ऑटो शेयर करें।',
      findPoolCta: 'पूल खोजें',
      refreshRiders: '8 यात्री बदलें',
      simulatedNotice: 'प्रीव्यू के लिए 8 नज़दीकी यात्रियों का सिमुलेशन',
      ridersFound: '8 यात्रियों को 3 शेयर्ड ऑटो ग्रुप में जोड़ा गया',
      bestMatch: 'सबसे नज़दीकी ग्रुप',
      splitFare: 'शेयर किराया',
      soloFare: 'अकेले ऑटो',
      perPerson: '/ व्यक्ति',
      saveEach: 'बचत',
      joinPool: 'इस पूल से जुड़ें',
      joinedPool: 'पूल में शामिल',
      leavePool: 'पूल छोड़ें',
      departIn: 'प्रस्थान',
      awayFromDrop: 'आपके स्टॉप से',
      ridersCount: 'यात्री + आप',
      otherCommuters: 'अन्य नज़दीकी ग्रुप',
    },
    impact: {
      title: 'आपका सकारात्मक असर',
      subtitle: 'पुणे में अकेले डोर-टू-डोर ऑटो सफर की तुलना में।',
      costSaved: 'पैसे की बचत',
      perPersonTrip: 'प्रति व्यक्ति / ट्रिप',
      autosRemoved: 'ऑटो कम हुए',
      offPuneRoads: 'सड़क पर कम वाहन',
      co2Saved: 'CO₂ की बचत',
      perTrip: 'प्रति ट्रिप (अनुमान)',
      monthlyEstimate: 'मासिक सफर (22 दिन)',
      vsSoloAuto: 'अकेले ऑटो की तुलना में',
      poolBoostActive: 'शेयर्ड ऑटो पूल चालू — अधिकतम बचत और कम ट्रैफिक।',
      joinPoolPrompt: 'ज़्यादा बचत और कम ऑटो के लिए ऊपर शेयर्ड ऑटो पूल चुनें।',
    },
    map: {
      title: 'पुणे मेट्रो नेटवर्क',
      subtitle: 'स्टेशन चुनने या भीड़ देखने के लिए टैप करें।',
      purpleLegend: 'पर्पल लाइन',
      aquaLegend: 'एक्वा लाइन',
      interchangeLegend: 'इंटरचेंज',
      poolRidersLegend: 'पूल यात्री',
      crowdOverlay: 'भीड़ का स्तर',
      tapStationHint: 'चुना गया स्टेशन',
      setOrigin: 'यहाँ से चढ़ें',
      setDestination: 'यहाँ जाएं',
    },
    safety: {
      title: 'सेफ ट्रिप',
      toggleLabel: 'सेफ ट्रिप',
      subtitleOff: 'लाइव ट्रिप शेयरिंग, वन-टैप SOS और लास्ट-माइल सेफ्टी स्कोर चालू करें।',
      subtitleOn: 'लाइव शेयरिंग, SOS अलर्ट और लास्ट-माइल सेफ्टी स्कोर चालू हैं।',
      shareLiveBtn: 'लाइव ट्रिप शेयर करें',
      regenerateLink: 'नया लिंक',
      copyLink: 'लिंक कॉपी करें',
      copied: 'कॉपी हुआ',
      trackingActive: 'लाइव मॉक ट्रैकिंग लिंक तैयार है',
      sosBtn: 'SOS अलर्ट',
      trustedContactLabel: 'विश्वसनीय संपर्क',
      scoresTitle: 'लास्ट-माइल सुरक्षा रैंकिंग',
      nightScoringLabel: 'रात्रि सुरक्षा स्कोर (रात 8 – सुबह 6)',
      dayScoringLabel: 'दिन का सुरक्षा स्कोर',
      safetyLabel: 'सुरक्षा',
      tiers: {
        'Very High': 'सर्वोत्तम',
        High: 'उच्च',
        Moderate: 'मध्यम',
        Caution: 'सावधानी',
      },
      notes: {
        verifiedPool: 'वेरिफाइड सह-यात्री + स्टेशन गेट पिकअप',
        litBus: 'मुख्य मार्ग पर रोशनी वाली पीएमपीएमएल बस',
        soloAutoDay: 'स्टेशन स्टैंड से मीटर ऑटो (दिन में)',
        soloAutoNight: 'रात में अकेला ऑटो वेरिफाइड पूल से कम सुरक्षित',
        walkDay: 'दिन में पैदल मार्ग',
        walkNight: 'रात में कम चहल-पहल वाला पैदल मार्ग',
      },
      sosModal: {
        badge: 'मॉक SOS पुष्टि',
        title: 'आपातकालीन अलर्ट भेजा गया',
        subtitle: 'आपके सक्रिय पुणे मेट्रो रूट और लाइव लोकेशन के साथ सिमुलेटेड अलर्ट विश्वसनीय संपर्क को भेजा गया है।',
        contactNotified: 'सूचित संपर्क',
        locationShared: 'अंतिम स्टेशन / लोकेशन',
        routeShared: 'सक्रिय सफर',
        trackingCode: 'लाइव ट्रैकिंग आईडी',
        safeCancelBtn: 'मैं सुरक्षित हूँ — अलर्ट रद्द करें',
        closeBtn: 'बंद करें',
      },
    },
    rewards: {
      title: 'ऑफ-पीक रिवॉर्ड्स',
      subtitle: 'पीक समय (सुबह 8–10, शाम 5–8) के बाहर निकलकर और पूल करके पॉइंट्स कमाएं।',
      balanceLabel: 'पॉइंट्स बैलेंस',
      pts: 'पॉइंट्स',
      offPeakEligible: 'ऑफ-पीक प्रस्थान',
      peakHoursNow: 'अभी पीक समय है',
      offPeakWindowNote: 'पीक: सुबह 8–10 और शाम 5–8',
      offPeakEarned: '+40 पॉइंट्स ऑफ-पीक',
      poolBonusEarned: '+25 पॉइंट्स पूल बोनस',
      joinPoolBonusHint: '+25 बोनस पॉइंट्स के लिए शेयर्ड पूल से जुड़ें',
      shiftOffPeakBtn: 'सुबह 10:30 चुनें (+40 पॉइंट्स)',
      claimTripPtsBtn: 'ट्रिप पॉइंट्स क्लेम करें',
      claimedTripPts: 'ट्रिप पॉइंट्स जुड़ गए',
      nextRewardLabel: 'अगला रिवॉर्ड',
      allUnlocked: 'सभी रिवॉर्ड अनलॉक',
      ptsToGo: 'पॉइंट्स बाकी',
      rewardsListTitle: 'रिवॉर्ड रिडीम करें',
      redeemBtn: 'रिडीम करें',
      redeemedLabel: 'रिडीम किया गया',
      needMorePts: 'चाहिए',
      leaderboardTitle: 'पुणे ऑफ-पीक लीडरबोर्ड',
      youLabel: 'आप',
      items: {
        coffee: { title: 'कॉफी कूपन', subtitle: 'स्टेशन कैफे में फिल्टर कॉफी या कोल्ड ब्रू' },
        fare10: { title: '10% किराया छूट', subtitle: 'आपके अगले पुणे मेट्रो QR टिकट पर मान्य' },
        freePool: { title: 'मुफ़्त पूल राइड', subtitle: '₹60 तक 1 शेयर्ड लास्ट-माइल ऑटो मुफ़्त' },
      },
    },
    auth: {
      welcomeTitle: 'अपने मोबाइल नंबर से साइन इन करें',
      welcomeSubtitle: 'वेरिफाइड ऑटो पूल और सेफ ट्रिप अलर्ट के लिए तेज़ 6-अंकीय OTP सत्यापन।',
      nameLabel: 'आपका नाम (वैकल्पिक)',
      namePlaceholder: 'जैसे आरव कुलकर्णी',
      phoneLabel: 'मोबाइल नंबर',
      phonePlaceholder: '98220 41209',
      phoneError: 'कृपया सही 10-अंकीय मोबाइल नंबर दर्ज करें।',
      sendOtpBtn: 'OTP भेजें',
      useDemoNumber: 'डेमो नंबर भरें',
      otpHeading: '6-अंकीय OTP दर्ज करें',
      otpSentTo: 'भेजा गया',
      changeNumber: 'बदलें',
      demoSmsLabel: 'डेमो SMS प्रीव्यू',
      autoFillOtp: 'OTP भरें',
      verifyBtn: 'सत्यापित करें और आगे बढ़ें',
      resendOtp: 'OTP फिर भेजें',
      resendIn: 'फिर भेजें',
      invalidOtpError: 'OTP मेल नहीं खा रहा है। ऊपर दिया गया डेमो कोड जांचें।',
      otpLengthError: 'कृपया पूरे 6 अंकों का OTP दर्ज करें।',
      signOut: 'साइन आउट',
      signedInAs: 'लॉग इन:',
      heroHeadline: 'पुणे मेट्रो में रोज़ाना का स्मार्ट सफर।',
      heroPoints: [
        'सिविल कोर्ट इंटरचेंज के साथ पर्पल और एक्वा लाइन रूट',
        'स्टेशन भीड़ अनुमान, शांत कोच सुझाव और सेफ ट्रिप SOS',
        'वेरिफाइड शेयर्ड ऑटो पूल और ऑफ-पीक रिवॉर्ड्स',
      ],
    },
    account: {
      buttonLabel: 'मेरा अकाउंट',
      title: 'मेरा अकाउंट',
      verifiedCommuter: 'वेरिफाइड यात्री',
      totalCo2Label: 'कुल CO₂ बचत',
      lifetimeLabel: 'सेव ट्रिप्स में',
      lifetimePointsLabel: 'लाइफटाइम पॉइंट्स',
      availableNow: 'अभी उपलब्ध',
      savedTripsCount: 'सेव ट्रिप्स',
      puneMetroRides: 'पुणे मेट्रो सफर',
      currentTripLabel: 'सक्रिय प्लान किया गया सफर',
      saveCurrentTrip: 'मौजूदा ट्रिप सेव करें',
      saveTripShort: 'ट्रिप सेव करें',
      tripSaved: 'सेव हुआ',
      historyTitle: 'सेव किए गए सफर का इतिहास',
      tripsUnit: 'ट्रिप्स',
      emptyHistory: 'अभी कोई सेव ट्रिप नहीं है। लाइफटाइम CO₂ और पॉइंट्स ट्रैक करने के लिए ऊपर सेव करें।',
      loadTripBtn: 'रूट खोलें',
      deleteTripAria: 'सेव ट्रिप हटाएं',
      closeBtn: 'बंद करें',
    },
    rickshaw: {
      title: 'ड्राइवर से बात करें',
      simulatedTag: 'सिमुलेटेड डेटा',
      landmarkLabel: 'नज़दीकी लैंडमार्क',
      fairFareLabel: 'उचित किराया',
      phraseLabel: 'तैयार मराठी वाक्य',
      playBtn: 'सुनें',
      stopBtn: 'रोकें',
      fullScreenBtn: 'फुल स्क्रीन दिखाएं',
      ttsUnsupported: 'इस ब्राउज़र में टेक्स्ट-टू-स्पीच उपलब्ध नहीं है।',
      fullScreenTitle: 'ऑटो ड्राइवर को दिखाएं',
      closeFullScreen: 'बंद करें',
      showDriverHint: 'स्क्रीन ऑटो ड्राइवर की ओर दिखाएं',
    },
    pulse: {
      label: 'पुणे पल्स स्थिति',
      simulatedEstimate: 'अनुमान · सिमुलेटेड डेटा',
      chips: {
        rain: 'बारिश',
        festival: 'त्योहार (गणेशोत्सव)',
        match: 'मैच डे',
        exam: 'एग्ज़ाम डे',
      },
      boostNote: 'भीड़ वृद्धि',
      shiftPulseBtn: 'जल्दी निकलें',
    },
    rescue: {
      title: 'लास्ट ट्रेन रेस्क्यू',
      simulatedTag: 'सिमुलेटेड डेटा',
      lastTrainIn: 'आखिरी ट्रेन में',
      minUnit: 'मि.',
      missedHeadline: 'आखिरी मेट्रो (रात 10:00) के बाद',
      missedSub: 'नीचे दी गई आखिरी पीएमपीएमएल बस या वेरिफाइड शेयर्ड पूल चुनें।',
      lastBusLabel: 'आखिरी पीएमपीएमएल बस',
      poolOptionLabel: 'लेट-नाइट शेयर्ड पूल',
      poolOptionSub: 'वेरिफाइड यात्री आपकी दिशा में',
      joinRescuePoolBtn: 'पूल जुड़ें',
      poolJoinedLabel: 'पूल सक्रिय',
      safetyNoteTitle: 'रात्रि सुरक्षा नोट',
      safetyNoteBody: 'रोशनी वाले स्टेशन स्टैंड से ऑटो लें और लाइव ट्रिप विश्वसनीय संपर्क से शेयर करें।',
      enableSafeTripBtn: 'सेफ ट्रिप चालू करें',
      safeTripOnLabel: 'सेफ ट्रिप चालू है',
      testLastTrainBtn: 'आखिरी ट्रेन (9:48 PM)',
    },
    samples: [
      { label: 'मुझे हिंजेवाड़ी जाना है 9:30 बजे तक', query: 'मुझे हिंजेवाड़ी जाना है 9:30 बजे तक' },
      { label: 'स्वारगेट से विमान नगर 6 बजे', query: 'स्वारगेट से विमान नगर 6 बजे तक जाना है' },
      { label: 'mala Hinjewadi la jaycha ahe', query: 'mala Hinjewadi la jaycha ahe' },
    ],
  },
  mr: {
    nav: {
      plan: 'नियोजन',
      map: 'नकाशा',
      crowd: 'गर्दी',
      pool: 'पूल',
      impact: 'परिणाम',
      planTripCta: 'मार्ग शोधा',
    },
    planner: {
      heading: 'पुणे मेट्रो प्रवासाचे नियोजन करा',
      subheading: 'इंग्रजी, हिंदी किंवा मराठीत टाइप करा किंवा बोला.',
      destinationLabel: 'तुम्हाला कुठे जायचे आहे?',
      destinationPlaceholder: 'उदा. हिंजवडी, किंवा "mala Hinjewadi la jaycha ahe"',
      originLabel: 'चढण्याचे स्थानक',
      arrivalLabel: 'पोहोचण्याची वेळ',
      weekday: 'आठवड्याचा दिवस',
      weekend: 'वीकेंड',
      searchCta: 'मार्ग शोधा',
      parsing: 'समजून घेत आहे...',
      voiceStart: 'बोलून सांगा',
      voiceListening: 'ऐकत आहे...',
      voiceUnsupported: 'या ब्राउझरमध्ये व्हॉइस इनपुट उपलब्ध नाही.',
      tryExamples: 'हे वापरून पहा:',
      aiUnderstood: 'समजले',
    },
    route: {
      title: 'सर्वोत्तम मेट्रो मार्ग',
      departBy: 'निघण्याची वेळ',
      arriveBy: 'पोहोचा',
      totalTime: 'एकूण वेळ',
      totalFare: 'अंदाजे भाडे',
      metroLeg: 'मेट्रो प्रवास',
      interchangeAt: 'लाइन बदला:',
      stops: 'थांबे',
      directSameStation: 'तुम्ही आधीच सर्वात जवळच्या मेट्रो स्थानकावर आहात.',
      lastMileTitle: 'पुढील प्रवास:',
      walk: 'चालत',
      auto: 'रिक्षा',
      bus: 'पीएमपीएमएल बस',
      sharedPool: 'शेअर्ड रिक्षा पूल',
      recommended: 'योग्य पर्याय',
      free: 'मोफत',
      min: 'मि.',
      km: 'किमी',
      longWalkNote: 'लांब चालण्याचा मार्ग',
      purpleLine: 'पर्पल लाइन',
      aquaLine: 'अ‍ॅक्वा लाइन',
    },
    crowd: {
      title: 'स्थानकावरील गर्दीचा अंदाज',
      estimateTag: 'अंदाज',
      disclaimer: 'वेळ आणि आठवड्याच्या दिवसानुसार पुणे मेट्रोच्या गर्दीचा अंदाज.',
      overall: 'मार्गावरील गर्दी',
      peakStation: 'सर्वाधिक गर्दीचे स्थानक',
      levels: {
        Low: 'कमी',
        Medium: 'मध्यम',
        High: 'जास्त',
      },
      tips: {
        leaveLater: 'शांत डब्यासाठी १५ मिनिटे उशिरा निघा.',
        leaveEarlier: 'गर्दी टाळण्यासाठी १५ मिनिटे लवकर निघा.',
        calmNow: 'चांगली वेळ — सध्या डबे सहसा मोकळे असतात.',
        weekendCalm: 'वीकेंडची शांत वेळ — बसायला जागा मिळेल.',
      },
      applyShift: 'वेळ बदला',
      hourlyLabel: 'दिवसभराचा अंदाजे गर्दी आलेख',
    },
    pool: {
      title: 'लास्ट-माइल रिक्षा पूल',
      subtitle: 'जवळच्या पुणे प्रवाशांसोबत स्थानकाबाहेरून रिक्षा शेअर करा.',
      findPoolCta: 'पूल शोधा',
      refreshRiders: '८ प्रवासी बदला',
      simulatedNotice: 'प्रीव्ह्यूसाठी ८ जवळच्या प्रवाशांचे सिम्युलेशन',
      ridersFound: '८ प्रवाशांचे ३ शेअर्ड रिक्षा गट तयार झाले',
      bestMatch: 'सर्वात जवळचा गट',
      splitFare: 'वाटलेले भाडे',
      soloFare: 'एकटी रिक्षा',
      perPerson: '/ व्यक्ती',
      saveEach: 'बचत',
      joinPool: 'या पूलमध्ये सामील व्हा',
      joinedPool: 'पूलमध्ये सामील',
      leavePool: 'पूल सोडा',
      departIn: 'निघेल',
      awayFromDrop: 'तुमच्या ठिकाणापासून',
      ridersCount: 'प्रवासी + तुम्ही',
      otherCommuters: 'इतर जवळचे गट',
    },
    impact: {
      title: 'तुमचा सकारात्मक परिणाम',
      subtitle: 'पुण्यात एकट्याने रिक्षाने जाण्याच्या तुलनेत.',
      costSaved: 'पैशाची बचत',
      perPersonTrip: 'प्रति व्यक्ती / प्रवास',
      autosRemoved: 'रिक्षा कमी झाल्या',
      offPuneRoads: 'रस्त्यावरील वाहने कमी',
      co2Saved: 'CO₂ बचत',
      perTrip: 'प्रति प्रवास (अंदाज)',
      monthlyEstimate: 'मासिक प्रवास (२२ दिवस)',
      vsSoloAuto: 'एकट्या रिक्षाच्या तुलनेत',
      poolBoostActive: 'शेअर्ड रिक्षा पूल सुरू — सर्वाधिक बचत आणि कमी वाहतूक.',
      joinPoolPrompt: 'अधिक बचतीसाठी वरचा शेअर्ड रिक्षा पूल निवडा.',
    },
    map: {
      title: 'पुणे मेट्रो नकाशा',
      subtitle: 'स्थानक निवडण्यासाठी किंवा गर्दी पाहण्यासाठी टॅप करा.',
      purpleLegend: 'पर्पल लाइन',
      aquaLegend: 'अ‍ॅक्वा लाइन',
      interchangeLegend: 'इंटरचेंज',
      poolRidersLegend: 'पूल प्रवासी',
      crowdOverlay: 'गर्दीची पातळी',
      tapStationHint: 'निवडलेले स्थानक',
      setOrigin: 'येथून चढा',
      setDestination: 'येथे जा',
    },
    safety: {
      title: 'सेफ ट्रिप',
      toggleLabel: 'सेफ ट्रिप',
      subtitleOff: 'लाइव्ह ट्रिप शेअरिंग, वन-टॅप SOS आणि लास्ट-माइल सुरक्षा गुण सुरू करा.',
      subtitleOn: 'या प्रवासासाठी लाइव्ह शेअरिंग, SOS अलर्ट आणि सुरक्षा गुण सुरू आहेत.',
      shareLiveBtn: 'लाइव्ह ट्रिप शेअर करा',
      regenerateLink: 'नवीन लिंक',
      copyLink: 'लिंक कॉपी करा',
      copied: 'कॉपी झाले',
      trackingActive: 'मॉक लाइव्ह ट्रॅकिंग लिंक तयार आहे',
      sosBtn: 'SOS अलर्ट',
      trustedContactLabel: 'विश्वासार्ह संपर्क',
      scoresTitle: 'लास्ट-माइल सुरक्षा क्रमवारी',
      nightScoringLabel: 'रात्रीचे सुरक्षा गुण (रात्री ८ – सकाळी ६)',
      dayScoringLabel: 'दिवसाचे सुरक्षा गुण',
      safetyLabel: 'सुरक्षा',
      tiers: {
        'Very High': 'सर्वोच्च',
        High: 'उच्च',
        Moderate: 'मध्यम',
        Caution: 'दक्षता',
      },
      notes: {
        verifiedPool: 'पडताळलेले सहप्रवासी + स्थानक गेट पिकअप',
        litBus: 'मुख्य मार्गावरील पीएमपीएमएल फीडर बस',
        soloAutoDay: 'स्थानकाबाहेरील मीटर रिक्षा (दिवसा)',
        soloAutoNight: 'रात्री एकटी रिक्षा पडताळलेल्या पूलपेक्षा कमी सुरक्षित',
        walkDay: 'दिवसाचा चालण्याचा मार्ग',
        walkNight: 'रात्री कमी वर्दळीचा मार्ग',
      },
      sosModal: {
        badge: 'मॉक SOS पुष्टी',
        title: 'आणीबाणीचा अलर्ट पाठवला',
        subtitle: 'तुमचा सक्रिय पुणे मेट्रो मार्ग आणि लाइव्ह लोकेशनसह सिम्युलेटेड अलर्ट विश्वासार्ह संपर्कास पाठवला आहे.',
        contactNotified: 'सूचित संपर्क',
        locationShared: 'शेवटचे स्थानक / निर्देशांक',
        routeShared: 'सक्रिय प्रवास',
        trackingCode: 'लाइव्ह ट्रॅकिंग आयडी',
        safeCancelBtn: 'मी सुरक्षित आहे — अलर्ट रद्द करा',
        closeBtn: 'बंद करा',
      },
    },
    rewards: {
      title: 'ऑफ-पीक रिवॉर्ड्स',
      subtitle: 'गर्दीच्या वेळेबाहेर (सकाळी ८–१०, संध्या. ५–८) प्रवास करून आणि पूल जोडून गुण मिळवा.',
      balanceLabel: 'एकूण गुण',
      pts: 'गुण',
      offPeakEligible: 'ऑफ-पीक प्रस्थान',
      peakHoursNow: 'सध्या गर्दीची वेळ आहे',
      offPeakWindowNote: 'पीक वेळ: सकाळी ८–१० आणि संध्या. ५–८',
      offPeakEarned: '+४० गुण ऑफ-पीक',
      poolBonusEarned: '+२५ गुण पूल बोनस',
      joinPoolBonusHint: '+२५ बोनस गुणांसाठी शेअर्ड पूल निवडा',
      shiftOffPeakBtn: 'सकाळी १०:३० निवडा (+४० गुण)',
      claimTripPtsBtn: 'प्रवास गुण मिळवा',
      claimedTripPts: 'प्रवास गुण जमा झाले',
      nextRewardLabel: 'पुढील बक्षीस',
      allUnlocked: 'सर्व बक्षिसे अनलॉक',
      ptsToGo: 'गुण बाकी',
      rewardsListTitle: 'बक्षिसे रिडीम करा',
      redeemBtn: 'रिडीम करा',
      redeemedLabel: 'रिडीम झाले',
      needMorePts: 'हवेत',
      leaderboardTitle: 'पुणे ऑफ-पीक लीडरबोर्ड',
      youLabel: 'तुम्ही',
      items: {
        coffee: { title: 'कॉफी कूपन', subtitle: 'स्थानक कॅफेमध्ये फिल्टर कॉफी किंवा कोल्ड ब्रू' },
        fare10: { title: '१०% भाडे सूट', subtitle: 'तुमच्या पुढील पुणे मेट्रो QR तिकिटावर वैध' },
        freePool: { title: 'मोफत पूल राइड', subtitle: '₹६० पर्यंत १ शेअर्ड लास्ट-माइल रिक्षा मोफत' },
      },
    },
    auth: {
      welcomeTitle: 'मोबाईल नंबरने साइन इन करा',
      welcomeSubtitle: 'पडताळलेल्या रिक्षा पूल आणि सेफ ट्रिप अलर्टसाठी ६-अंकी OTP पडताळणी.',
      nameLabel: 'तुमचे नाव (ऐच्छिक)',
      namePlaceholder: 'उदा. आरव कुलकर्णी',
      phoneLabel: 'मोबाईल नंबर',
      phonePlaceholder: '98220 41209',
      phoneError: 'कृपया वैध १०-अंकी मोबाईल नंबर प्रविष्ट करा.',
      sendOtpBtn: 'OTP पाठवा',
      useDemoNumber: 'डेमो नंबर भरा',
      otpHeading: '६-अंकी OTP प्रविष्ट करा',
      otpSentTo: 'पाठवलेला नंबर',
      changeNumber: 'बदला',
      demoSmsLabel: 'डेमो SMS प्रीव्ह्यू',
      autoFillOtp: 'OTP भरा',
      verifyBtn: 'पडताळा आणि पुढे जा',
      resendOtp: 'पुन्हा OTP पाठवा',
      resendIn: 'पुन्हा पाठवा',
      invalidOtpError: 'हा OTP जुळत नाही. वरील डेमो SMS कोड तपासा.',
      otpLengthError: 'कृपया सर्व ६ अंकांचा OTP प्रविष्ट करा.',
      signOut: 'साइन आउट',
      signedInAs: 'लॉग इन:',
      heroHeadline: 'पुणे मेट्रोचा अधिक स्मार्ट रोजचा प्रवास.',
      heroPoints: [
        'दिवाणी न्यायालय इंटरचेंजसह पर्पल व अ‍ॅक्वा लाइन मार्ग',
        'स्थानक गर्दी अंदाज, शांत डबा टिप्स आणि सेफ ट्रिप SOS',
        'पडताळलेले शेअर्ड रिक्षा पूल आणि ऑफ-पीक रिवॉर्ड्स',
      ],
    },
    account: {
      buttonLabel: 'माझे खाते',
      title: 'माझे खाते',
      verifiedCommuter: 'पडताळलेला प्रवासी',
      totalCo2Label: 'एकूण CO₂ बचत',
      lifetimeLabel: 'जतन प्रवासांतून',
      lifetimePointsLabel: 'एकूण रिवॉर्ड गुण',
      availableNow: 'सध्या उपलब्ध',
      savedTripsCount: 'जतन प्रवास',
      puneMetroRides: 'पुणे मेट्रो प्रवास',
      currentTripLabel: 'सध्याचा नियोजित प्रवास',
      saveCurrentTrip: 'सध्याचा प्रवास जतन करा',
      saveTripShort: 'प्रवास जतन करा',
      tripSaved: 'जतन झाले',
      historyTitle: 'जतन प्रवासांचा इतिहास',
      tripsUnit: 'प्रवास',
      emptyHistory: 'अजून कोणताही प्रवास जतन केलेला नाही. एकूण CO₂ आणि गुण पाहण्यासाठी वर प्रवास जतन करा.',
      loadTripBtn: 'मार्ग उघडा',
      deleteTripAria: 'जतन प्रवास काढा',
      closeBtn: 'बंद करा',
    },
    rickshaw: {
      title: 'ड्रायव्हरशी बोला',
      simulatedTag: 'सिम्युलेटेड डेटा',
      landmarkLabel: 'जवळची खूण (लँडमार्क)',
      fairFareLabel: 'योग्य भाडे',
      phraseLabel: 'तयार मराठी वाक्य',
      playBtn: 'ऐका',
      stopBtn: 'थांबवा',
      fullScreenBtn: 'फुल स्क्रीन दाखवा',
      ttsUnsupported: 'या ब्राउझरमध्ये टेक्स्ट-टू-स्पीच उपलब्ध नाही.',
      fullScreenTitle: 'रिक्षा ड्रायव्हरला दाखवा',
      closeFullScreen: 'बंद करा',
      showDriverHint: 'स्क्रीन रिक्षा ड्रायव्हरकडे धरा',
    },
    pulse: {
      label: 'पुणे पल्स परिस्थिती',
      simulatedEstimate: 'अंदाज · सिम्युलेटेड डेटा',
      chips: {
        rain: 'पाऊस',
        festival: 'सण (गणेशोत्सव)',
        match: 'मॅच डे',
        exam: 'परीक्षा दिवस',
      },
      boostNote: 'गर्दी वाढ',
      shiftPulseBtn: 'लवकर निघा',
    },
    rescue: {
      title: 'लास्ट ट्रेन रेस्क्यू',
      simulatedTag: 'सिम्युलेटेड डेटा',
      lastTrainIn: 'शेवटची ट्रेन',
      minUnit: 'मि.',
      missedHeadline: 'शेवटच्या मेट्रोनंतर (रात्री १०:००)',
      missedSub: 'खालील शेवटची पीएमपीएमएल बस किंवा पडताळलेला शेअर्ड पूल निवडा.',
      lastBusLabel: 'शेवटची पीएमपीएमएल बस',
      poolOptionLabel: 'रात्रीचा शेअर्ड पूल',
      poolOptionSub: 'पडताळलेले प्रवासी तुमच्या दिशेने',
      joinRescuePoolBtn: 'पूल निवडा',
      poolJoinedLabel: 'पूल सक्रिय',
      safetyNoteTitle: 'रात्रीची सुरक्षा सूचना',
      safetyNoteBody: 'प्रकाश असलेल्या स्थानक स्टँडवरून रिक्षा घ्या आणि लाइव्ह ट्रिप शेअर करा.',
      enableSafeTripBtn: 'सेफ ट्रिप सुरू करा',
      safeTripOnLabel: 'सेफ ट्रिप सुरू आहे',
      testLastTrainBtn: 'शेवटची ट्रेन (9:48 PM)',
    },
    samples: [
      { label: 'mala Hinjewadi la jaycha ahe', query: 'mala Hinjewadi la jaycha ahe' },
      { label: 'मला वनाझवरून रामवाडीला जायचं आहे', query: 'मला वनाझवरून रामवाडीला जायचं आहे 9:30 पर्यंत' },
      { label: 'स्वारगेट ते कोथरूड संध्याकाळी ६ वाजता', query: 'स्वारगेट ते कोथरूड संध्याकाळी ६ वाजता' },
    ],
  },
};

export function getStationDisplayName(
  station: { name: string; nameHi: string; nameMr: string },
  lang: Language
): string {
  if (lang === 'hi') return station.nameHi;
  if (lang === 'mr') return station.nameMr;
  return station.name;
}
