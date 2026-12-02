import type { GullyProblemType, Language } from '../types/metro';

export interface ExtendedCopy {
  bikeLabel: string;
  gullyNavLabel: string;
  theme: {
    light: string;
    dark: string;
    toggleAria: string;
  };
  landmarks: {
    title: string;
    subtitle: string;
    exitLabel: string;
    readAloud: string;
    stopReading: string;
    convertGemini: string;
    loadingLabel: string;
    offlineBadge: string;
    geminiBadge: string;
    walkTimeUnit: string;
    simulatedTag: string;
    ttsUnsupported: string;
  };
  gullyFix: {
    title: string;
    subtitle: string;
    simulatedTag: string;
    reportBtn: string;
    reportsTab: string;
    insightsTab: string;
    healthScoreLabel: string;
    openIssuesUnit: string;
    allStations: string;
    modalTitle: string;
    modalSub: string;
    stationLabel: string;
    problemTypeLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    submitBtn: string;
    cancelBtn: string;
    authoritiesTitle: string;
    authoritiesSubtitle: string;
    authoritiesNote: string;
    topIssuesTitle: string;
    stationRankingTitle: string;
    worstToBest: string;
    mapPinToggle: string;
    statusGreen: string;
    statusYellow: string;
    statusRed: string;
    problems: Record<GullyProblemType, string>;
  };
  demo: {
    playBtn: string;
    playingLabel: string;
    stepOf: string;
    nextBtn: string;
    skipBtn: string;
    finishBtn: string;
    summaryBadge: string;
    summaryTitle: string;
    summarySubtitle: string;
    savedRupeesLabel: string;
    savedMinutesLabel: string;
    replayBtn: string;
    closeBtn: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
}

export const EXTENDED_COPY: Record<Language, ExtendedCopy> = {
  en: {
    bikeLabel: 'E-Bike',
    gullyNavLabel: 'Gully Fix',
    theme: {
      light: 'Light',
      dark: 'Dark',
      toggleAria: 'Toggle light and dark theme',
    },
    landmarks: {
      title: 'Landmark Navigator',
      subtitle: 'Walking directions the way Pune locals give them.',
      exitLabel: 'Station exit',
      readAloud: 'Read aloud',
      stopReading: 'Stop audio',
      convertGemini: 'Refresh with Gemini',
      loadingLabel: 'Converting map steps into local Pune landmarks...',
      offlineBadge: 'Offline demo guide · Simulated data',
      geminiBadge: 'Gemini local landmarks · Simulated data',
      walkTimeUnit: 'min walk',
      simulatedTag: 'Simulated data',
      ttsUnsupported: 'Text-to-speech is not available in this browser.',
    },
    gullyFix: {
      title: 'Gully Fix',
      subtitle: 'Crowdsourced last-mile issues and station health scores.',
      simulatedTag: 'Simulated data',
      reportBtn: 'Report a last-mile problem',
      reportsTab: 'Reports',
      insightsTab: 'Insights for authorities',
      healthScoreLabel: 'Last-Mile Health Score',
      openIssuesUnit: 'open reports',
      allStations: 'All stations',
      modalTitle: 'Report a last-mile problem',
      modalSub: 'Flag a footpath, lighting, crossing, flooding, or auto issue near any station.',
      stationLabel: 'Metro station',
      problemTypeLabel: 'Problem type',
      noteLabel: 'Optional note (landmark or gate)',
      notePlaceholder: 'e.g. Waterlogging outside Exit 2 near chai stall after rain',
      submitBtn: 'Submit report',
      cancelBtn: 'Cancel',
      authoritiesTitle: 'Insights for authorities',
      authoritiesSubtitle: 'Stations ranked worst to best by Last-Mile Health Score.',
      authoritiesNote: 'Data like this could help Pune Metro and PMC prioritize fixes.',
      topIssuesTitle: 'Top 3 network issues',
      stationRankingTitle: 'Station Health Ranking',
      worstToBest: 'Worst to best',
      mapPinToggle: 'Gully Fix pins',
      statusGreen: 'Healthy',
      statusYellow: 'Needs care',
      statusRed: 'Urgent',
      problems: {
        broken_footpath: 'Broken footpath',
        no_autos: 'No autos available',
        flooded_road: 'Flooded road',
        poor_lighting: 'Poor lighting',
        no_crossing: 'No crossing',
      },
    },
    demo: {
      playBtn: "Play Priya's story",
      playingLabel: "Priya's Morning Commute",
      stepOf: 'of',
      nextBtn: 'Next',
      skipBtn: 'Exit',
      finishBtn: 'See savings',
      summaryBadge: "Priya's Commute Summary · Simulated data",
      summaryTitle: 'Smart commute complete',
      summarySubtitle: 'By switching to Pune Metro, sharing a verified auto pool, and following local landmarks from Exit 2:',
      savedRupeesLabel: 'saved today',
      savedMinutesLabel: 'minutes saved',
      replayBtn: 'Replay story',
      closeBtn: 'Explore MetroMate',
      steps: [
        {
          title: 'Priya plans Vanaz to Kothrud',
          description: 'She sets her arrival time and checks the live glowing Aqua Line diagram.',
        },
        {
          title: 'Rain hits Pune Pulse',
          description: 'The crowd gauge climbs — Priya shifts 15 minutes earlier for a calmer coach.',
        },
        {
          title: 'Shared pool & Safe Trip',
          description: '3 verified commuters join her auto pool and Safe Trip turns on its shield.',
        },
        {
          title: 'Local Landmark Navigator',
          description: 'Exit 2 guides Priya past the chai stall and petrol pump — no street jargon.',
        },
        {
          title: 'Gully Fix & Off-Peak Rewards',
          description: 'Priya checks Vanaz station health score and claims off-peak + pool bonus points.',
        },
      ],
    },
  },
  hi: {
    bikeLabel: 'ई-बाइक',
    gullyNavLabel: 'गली फिक्स',
    theme: {
      light: 'लाइट',
      dark: 'डार्क',
      toggleAria: 'लाइट और डार्क थीम बदलें',
    },
    landmarks: {
      title: 'लैंडमार्क नेविगेटर',
      subtitle: 'पुणे के स्थानीय लोगों की तरह आसान पैदल दिशा-निर्देश।',
      exitLabel: 'स्टेशन एग्ज़िट',
      readAloud: 'सुनें',
      stopReading: 'रोकें',
      convertGemini: 'Gemini से अपडेट करें',
      loadingLabel: 'मैप स्टेप्स को स्थानीय लैंडमार्क में बदला जा रहा है...',
      offlineBadge: 'ऑफलाइन डेमो गाइड · सिमुलेटेड डेटा',
      geminiBadge: 'Gemini लोकल लैंडमार्क · सिमुलेटेड डेटा',
      walkTimeUnit: 'मि. पैदल',
      simulatedTag: 'सिमुलेटेड डेटा',
      ttsUnsupported: 'इस ब्राउज़र में टेक्स्ट-टू-स्पीच उपलब्ध नहीं है।',
    },
    gullyFix: {
      title: 'गली फिक्स',
      subtitle: 'लास्ट-माइल समस्याएं और स्टेशन हेल्थ स्कोर।',
      simulatedTag: 'सिमुलेटेड डेटा',
      reportBtn: 'लास्ट-माइल समस्या रिपोर्ट करें',
      reportsTab: 'रिपोर्ट्स',
      insightsTab: 'अधिकारियों के लिए इनसाइट्स',
      healthScoreLabel: 'लास्ट-माइल हेल्थ स्कोर',
      openIssuesUnit: 'खुली रिपोर्ट्स',
      allStations: 'सभी स्टेशन',
      modalTitle: 'लास्ट-माइल समस्या रिपोर्ट करें',
      modalSub: 'किसी भी स्टेशन के पास फुटपाथ, लाइटिंग, क्रॉसिंग, जलभराव या ऑटो की समस्या बताएं।',
      stationLabel: 'मेट्रो स्टेशन',
      problemTypeLabel: 'समस्या का प्रकार',
      noteLabel: 'अतिरिक्त नोट (वैकल्पिक)',
      notePlaceholder: 'जैसे एग्ज़िट 2 चाय स्टॉल के पास बारिश में पानी भरना',
      submitBtn: 'रिपोर्ट सबमिट करें',
      cancelBtn: 'रद्द करें',
      authoritiesTitle: 'अधिकारियों के लिए इनसाइट्स',
      authoritiesSubtitle: 'लास्ट-माइल हेल्थ स्कोर के अनुसार सबसे खराब से सबसे अच्छे स्टेशन।',
      authoritiesNote: 'Data like this could help Pune Metro and PMC prioritize fixes.',
      topIssuesTitle: 'शीर्ष 3 नेटवर्क समस्याएं',
      stationRankingTitle: 'स्टेशन हेल्थ रैंकिंग',
      worstToBest: 'सबसे खराब से बेहतर',
      mapPinToggle: 'गली फिक्स पिन',
      statusGreen: 'अच्छा',
      statusYellow: 'ध्यान चाहिए',
      statusRed: 'तुरंत सुधार',
      problems: {
        broken_footpath: 'टूटा फुटपाथ',
        no_autos: 'ऑटो उपलब्ध नहीं',
        flooded_road: 'सड़क पर पानी',
        poor_lighting: 'कम रोशनी',
        no_crossing: 'क्रॉसिंग नहीं',
      },
    },
    demo: {
      playBtn: 'प्रिया की कहानी चलाएं',
      playingLabel: 'प्रिया का सुबह का सफर',
      stepOf: 'में से',
      nextBtn: 'आगे',
      skipBtn: 'बंद करें',
      finishBtn: 'बचत देखें',
      summaryBadge: 'प्रिया का सफर सारांश · सिमुलेटेड डेटा',
      summaryTitle: 'स्मार्ट सफर पूरा हुआ',
      summarySubtitle: 'पुणे मेट्रो, वेरिफाइड शेयर्ड ऑटो पूल और एग्ज़िट 2 लैंडमार्क गाइड से:',
      savedRupeesLabel: 'आज की बचत',
      savedMinutesLabel: 'मिनट बचे',
      replayBtn: 'फिर चलाएं',
      closeBtn: 'MetroMate देखें',
      steps: [
        {
          title: 'प्रिया वनाज से कोथरूड चुनती हैं',
          description: 'एक्वा लाइन डायग्राम पर लाइव ट्रेन और सबसे तेज़ रूट दिखता है।',
        },
        {
          title: 'पुणे पल्स में बारिश अलर्ट',
          description: 'भीड़ गेज बढ़ता है — शांत कोच के लिए 15 मिनट पहले निकलती हैं।',
        },
        {
          title: 'शेयर्ड पूल और सेफ ट्रिप',
          description: '3 यात्री पूल में जुड़ते हैं और सेफ ट्रिप शील्ड सक्रिय होती है।',
        },
        {
          title: 'लोकल लैंडमार्क नेविगेटर',
          description: 'एग्ज़िट 2 से चाय टपरी और पेट्रोल पंप के रास्ते आसान पैदल गाइड।',
        },
        {
          title: 'गली फिक्स और ऑफ-पीक रिवॉर्ड्स',
          description: 'स्टेशन हेल्थ स्कोर देखकर प्रिया ऑफ-पीक पॉइंट्स क्लेम करती हैं।',
        },
      ],
    },
  },
  mr: {
    bikeLabel: 'ई-बाईक',
    gullyNavLabel: 'गल्ली फिक्स',
    theme: {
      light: 'लाइट',
      dark: 'डार्क',
      toggleAria: 'लाइट आणि डार्क थीम बदला',
    },
    landmarks: {
      title: 'लँडमार्क नेव्हिगेटर',
      subtitle: 'पुणेकरांच्या पद्धतीने सोप्या खुणांसह चालण्याचा मार्ग.',
      exitLabel: 'स्थानक एक्झिट',
      readAloud: 'ऐका',
      stopReading: 'थांबवा',
      convertGemini: 'Gemini ने अपडेट करा',
      loadingLabel: 'नकाशा पायऱ्या स्थानिक पुणे खुणांमध्ये बदलत आहेत...',
      offlineBadge: 'ऑफलाइन डेमो गाइड · सिम्युलेटेड डेटा',
      geminiBadge: 'Gemini स्थानिक खुणा · सिम्युलेटेड डेटा',
      walkTimeUnit: 'मि. चालत',
      simulatedTag: 'सिम्युलेटेड डेटा',
      ttsUnsupported: 'या ब्राउझरमध्ये टेक्स्ट-टू-स्पीच उपलब्ध नाही.',
    },
    gullyFix: {
      title: 'गल्ली फिक्स',
      subtitle: 'लास्ट-माइल तक्रारी आणि स्थानक हेल्थ स्कोअर.',
      simulatedTag: 'सिम्युलेटेड डेटा',
      reportBtn: 'लास्ट-माइल समस्या नोंदवा',
      reportsTab: 'तक्रारी',
      insightsTab: 'प्रशासनासाठी इनसाइट्स',
      healthScoreLabel: 'लास्ट-माइल हेल्थ स्कोअर',
      openIssuesUnit: 'नोंदवलेल्या समस्या',
      allStations: 'सर्व स्थानके',
      modalTitle: 'लास्ट-माइल समस्या नोंदवा',
      modalSub: 'स्थानकाजवळील फुटपाथ, दिवे, क्रॉसिंग, पाणी साचणे किंवा रिक्षांची समस्या कळवा.',
      stationLabel: 'मेट्रो स्थानक',
      problemTypeLabel: 'समस्येचा प्रकार',
      noteLabel: 'अतिरिक्त टीप (ऐच्छिक)',
      notePlaceholder: 'उदा. एक्झिट २ चहाच्या टपरीजवळ पावसात पाणी साचते',
      submitBtn: 'तक्रार सबमिट करा',
      cancelBtn: 'रद्द करा',
      authoritiesTitle: 'प्रशासनासाठी इनसाइट्स',
      authoritiesSubtitle: 'लास्ट-माइल हेल्थ स्कोअरनुसार सर्वात वाईट ते उत्तम स्थानकांची क्रमवारी.',
      authoritiesNote: 'Data like this could help Pune Metro and PMC prioritize fixes.',
      topIssuesTitle: 'प्रमुख ३ नेटवर्क समस्या',
      stationRankingTitle: 'स्थानक हेल्थ क्रमवारी',
      worstToBest: 'वाईट ते उत्तम',
      mapPinToggle: 'गल्ली फिक्स पिन्स',
      statusGreen: 'उत्तम',
      statusYellow: 'सुधारणा हवी',
      statusRed: 'तातडीची गरज',
      problems: {
        broken_footpath: 'तुटलेला फुटपाथ',
        no_autos: 'रिक्षा उपलब्ध नाहीत',
        flooded_road: 'रस्त्यावर पाणी',
        poor_lighting: 'कमी प्रकाश',
        no_crossing: 'क्रॉसिंग नाही',
      },
    },
    demo: {
      playBtn: 'प्रियाची गोष्ट पहा',
      playingLabel: 'प्रियाचा सकाळचा प्रवास',
      stepOf: 'पैकी',
      nextBtn: 'पुढे',
      skipBtn: 'बाहेर पडा',
      finishBtn: 'बचत पहा',
      summaryBadge: 'प्रियाच्या प्रवासाचा सारांश · सिम्युलेटेड डेटा',
      summaryTitle: 'स्मार्ट प्रवास पूर्ण झाला',
      summarySubtitle: 'पुणे मेट्रो, शेअर्ड रिक्षा पूल आणि एक्झिट २ लँडमार्क मार्गदर्शनाने:',
      savedRupeesLabel: 'आजची बचत',
      savedMinutesLabel: 'मिनिटे वाचली',
      replayBtn: 'पुन्हा पहा',
      closeBtn: 'MetroMate वापरा',
      steps: [
        {
          title: 'प्रिया वनाझ ते कोथरूड निवडते',
          description: 'अ‍ॅक्वा लाइन डायग्रामवर अ‍ॅनिमेटेड ट्रेन आणि अचूक मार्ग दिसतो.',
        },
        {
          title: 'पुणे पल्समध्ये पावसाचा इशारा',
          description: 'गर्दी गेज वाढतो — शांत डब्यासाठी १५ मिनिटे लवकर निघते.',
        },
        {
          title: 'शेअर्ड पूल आणि सेफ ट्रिप',
          description: '३ प्रवासी पूलमध्ये येतात आणि सेफ ट्रिप सुरक्षा ढाल सुरू होते.',
        },
        {
          title: 'स्थानिक लँडमार्क नेव्हिगेटर',
          description: 'एक्झिट २ पासून चहाची टपरी आणि पेट्रोल पंपाच्या खुणांनी सोपा मार्ग.',
        },
        {
          title: 'गल्ली फिक्स आणि ऑफ-पीक रिवॉर्ड्स',
          description: 'स्थानक हेल्थ स्कोअर पाहून प्रिया ऑफ-पीक पॉइंट्स मिळवते.',
        },
      ],
    },
  },
};
