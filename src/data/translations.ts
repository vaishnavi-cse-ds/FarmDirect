import type { Language, OrderStatus, ProduceCategory, QualityGrade } from '../types/farmdirect';

export const SPLASH_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBxysOdGo9Fd-IDebiZOjj9tGnGsCTaVKOsrQ1aQXEV9EJ_w-DzHxmcOPQ2F7lQdcwBYJbouetVxIaI99Oyxg6jH1RJjS4ISHqxx15etXnq0vbMjvHp0XEXzTf7MWCV-B1Eky9rAC2isVvmhP9SlmWA3_CNx376Lsxhl6C1DY7WDhrbNhrl80MM4prOcLHxoedazlmzG6__Sz-mQaSCDrXTNncVb8e1SnvpHGvg1V3Jn8uI1fch3Mph-VzZuTAknvc';

interface TranslationBundle {
  brand: string;
  tagline: string;
  loadingMandi: string;
  enterMarket: string;
  navMarketplace: string;
  navMandi: string;
  navSell: string;
  navOrders: string;
  navLogin: string;
  navAccount: string;
  basket: string;
  loginTitle: string;
  loginSubtitle: string;
  chooseRoleLabel: string;
  roleBuyer: string;
  roleBuyerDesc: string;
  roleFarmer: string;
  roleFarmerDesc: string;
  continueWithGoogle: string;
  signingIn: string;
  continueAsGuest: string;
  loginHighlight1: string;
  loginHighlight2: string;
  loginHighlight3: string;
  loginPopupBlocked: string;
  accountTitle: string;
  accountSubtitle: string;
  accountEmailLabel: string;
  accountRoleLabel: string;
  displayNameLabel: string;
  saveProfile: string;
  profileSaved: string;
  signOut: string;
  signInRequiredTitle: string;
  signInRequiredSellDesc: string;
  signInRequiredOrderDesc: string;
  signInNow: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  statFarmers: string;
  statAvgSavings: string;
  statHarvestWindow: string;
  searchPlaceholder: string;
  sortLabel: string;
  sortLowestPrice: string;
  sortHighestStock: string;
  sortName: string;
  allCategories: string;
  categories: Record<ProduceCategory, string>;
  grades: Record<QualityGrade, string>;
  perKg: string;
  mandiRetail: string;
  saveDirect: string;
  farmerLabel: string;
  minOrder: string;
  inStock: string;
  addToBasket: string;
  addedToBasket: string;
  viewDetails: string;
  close: string;
  harvestOrigin: string;
  qualityNotes: string;
  quantityKg: string;
  noProduceMatch: string;
  clearFilters: string;
  mandiTitle: string;
  mandiSubtitle: string;
  mandiSearchPlaceholder: string;
  allMarkets: string;
  cropCol: string;
  yardCol: string;
  modalCol: string;
  rangeCol: string;
  farmDirectCol: string;
  trend24hCol: string;
  arrivalsCol: string;
  sevenDayTrend: string;
  priceAlertLabel: string;
  setAlertBtn: string;
  alertSaved: string;
  removeAlert: string;
  quintalUnit: string;
  tonnesUnit: string;
  sellTitle: string;
  sellSubtitle: string;
  cropNameEnLabel: string;
  cropNameTeLabel: string;
  varietyLabel: string;
  categoryLabel: string;
  gradeLabel: string;
  pricePerKgLabel: string;
  availableKgLabel: string;
  minOrderKgLabel: string;
  farmerNameLabel: string;
  phoneLabel: string;
  districtLabel: string;
  villageLabel: string;
  descriptionLabel: string;
  publishListing: string;
  listingPublished: string;
  mandiBenchmarkHint: string;
  myActiveListings: string;
  noUserListings: string;
  removeListing: string;
  ordersTitle: string;
  ordersSubtitle: string;
  noOrders: string;
  browseMarket: string;
  orderNumber: string;
  paymentUpi: string;
  paymentCod: string;
  fulfillmentDelivery: string;
  fulfillmentHub: string;
  advanceStatus: string;
  orderStatuses: Record<OrderStatus, string>;
  basketTitle: string;
  basketEmpty: string;
  subtotal: string;
  logisticsFee: string;
  freeDeliveryNote: string;
  freeLabel: string;
  totalPayable: string;
  buyerNameLabel: string;
  deliveryAddressLabel: string;
  paymentMethodLabel: string;
  fulfillmentLabel: string;
  placeOrder: string;
  orderConfirmedMsg: string;
  themeLight: string;
  themeDark: string;
  replaySplash: string;
  footerTagline: string;
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    brand: 'FarmDirect',
    tagline: 'Connecting Farmers Directly to Buyers',
    loadingMandi: 'Loading fresh mandi prices...',
    enterMarket: 'Enter Marketplace',
    navMarketplace: 'Marketplace',
    navMandi: 'Mandi Rates',
    navSell: 'Sell Harvest',
    navOrders: 'Orders',
    navLogin: 'Login',
    navAccount: 'Account',
    basket: 'Basket',
    loginTitle: 'Sign in to FarmDirect',
    loginSubtitle:
      'Access your regional grower listings, live mandi alerts, and direct farm-gate orders from any device.',
    chooseRoleLabel: 'Select how you trade on FarmDirect',
    roleBuyer: 'Buyer / Wholesaler',
    roleBuyerDesc: 'Source Grade A produce at farm-gate rates',
    roleFarmer: 'Farmer / FPO',
    roleFarmerDesc: 'Publish harvest lots directly to buyers',
    continueWithGoogle: 'Continue with Google',
    signingIn: 'Signing in...',
    continueAsGuest: 'Browse Marketplace as Guest',
    loginHighlight1: 'Zero middleman fees with direct farm-gate pricing',
    loginHighlight2: 'Daily APMC mandi rate benchmarks & price alerts',
    loginHighlight3: 'Full English and తెలుగు bilingual trade flow',
    loginPopupBlocked: 'Sign-in was cancelled or blocked by the browser. Please allow popups and try again.',
    accountTitle: 'Your FarmDirect Account',
    accountSubtitle: 'Manage your grower or buyer profile details synced with your account.',
    accountEmailLabel: 'Verified Google Email',
    accountRoleLabel: 'Account Role',
    displayNameLabel: 'Full Name / FPO Name',
    saveProfile: 'Save Profile',
    profileSaved: 'Profile details saved to your account.',
    signOut: 'Sign Out',
    signInRequiredTitle: 'Sign in to continue',
    signInRequiredSellDesc:
      'Sign in with Google on the Login page as a Farmer or Buyer to publish and manage live harvest listings.',
    signInRequiredOrderDesc:
      'Sign in with Google to place direct farm-gate orders and save your receipts to your account.',
    signInNow: 'Go to Login Page',
    heroEyebrow: 'Direct Farm-Gate Harvests · Andhra & Telangana',
    heroTitle: 'Fresh harvests straight from regional farms',
    heroSubtitle:
      'Compare live APMC mandi modal rates, reserve verified Grade A produce at farm-gate prices, and pay farmers directly with zero middleman markup.',
    heroPrimaryCta: 'Browse Fresh Harvests',
    heroSecondaryCta: 'Check Live Mandi Rates',
    statFarmers: '148 Active Growers',
    statAvgSavings: '22% Avg Buyer Savings',
    statHarvestWindow: 'Same-Day Farm Dispatch',
    searchPlaceholder: 'Search crops, villages, or farmers...',
    sortLabel: 'Sort',
    sortLowestPrice: 'Lowest Price',
    sortHighestStock: 'Highest Stock',
    sortName: 'Crop Name (A–Z)',
    allCategories: 'All Harvests',
    categories: {
      vegetables: 'Vegetables',
      fruits: 'Fruits',
      grains: 'Grains & Rice',
      spices: 'Spices',
    },
    grades: {
      'Grade A': 'Grade A',
      Organic: 'Organic',
      'Export Quality': 'Export Quality',
    },
    perKg: '/kg',
    mandiRetail: 'Mandi retail',
    saveDirect: 'Save',
    farmerLabel: 'Grower',
    minOrder: 'Min order',
    inStock: 'Available',
    addToBasket: 'Add to Basket',
    addedToBasket: 'In Basket',
    viewDetails: 'Inspect Lot',
    close: 'Close',
    harvestOrigin: 'Harvest Origin',
    qualityNotes: 'Lot & Quality Notes',
    quantityKg: 'Quantity (kg)',
    noProduceMatch: 'No harvests match your current filter.',
    clearFilters: 'Reset Filters',
    mandiTitle: 'Live APMC Mandi Prices',
    mandiSubtitle:
      'Daily wholesale auction rates across major regional market yards, compared directly with FarmDirect farm-gate listings.',
    mandiSearchPlaceholder: 'Filter by crop or market yard...',
    allMarkets: 'All Market Yards',
    cropCol: 'Commodity & Variety',
    yardCol: 'Market Yard',
    modalCol: 'Modal Rate',
    rangeCol: 'Min – Max',
    farmDirectCol: 'FarmDirect Avg',
    trend24hCol: '24h Change',
    arrivalsCol: 'Arrivals',
    sevenDayTrend: '7-Day Modal Price Trend',
    priceAlertLabel: 'Target alert (₹/quintal)',
    setAlertBtn: 'Set Alert',
    alertSaved: 'Alert active',
    removeAlert: 'Clear',
    quintalUnit: '/qtl',
    tonnesUnit: 't',
    sellTitle: 'List Your Farm Harvest',
    sellSubtitle:
      'Publish produce directly to regional buyers and wholesalers. Live APMC benchmark rates help you price competitively.',
    cropNameEnLabel: 'Crop Name (English)',
    cropNameTeLabel: 'Crop Name (Telugu - Optional)',
    varietyLabel: 'Variety',
    categoryLabel: 'Category',
    gradeLabel: 'Quality Grade',
    pricePerKgLabel: 'Farm-Gate Price (₹/kg)',
    availableKgLabel: 'Available Quantity (kg)',
    minOrderKgLabel: 'Minimum Order (kg)',
    farmerNameLabel: 'Farmer / FPO Name',
    phoneLabel: 'Contact Phone',
    districtLabel: 'District',
    villageLabel: 'Village / Mandal',
    descriptionLabel: 'Harvest & Packing Notes',
    publishListing: 'Publish Harvest Listing',
    listingPublished: 'Your harvest listing is now live in the Marketplace.',
    mandiBenchmarkHint: 'Regional mandi reference',
    myActiveListings: 'Your Published Farm Listings',
    noUserListings: 'You have not published any custom harvest lots yet.',
    removeListing: 'Remove Lot',
    ordersTitle: 'Direct Orders & Receipts',
    ordersSubtitle: 'Track farm-gate packing, regional transit, and itemized buyer receipts.',
    noOrders: 'No orders placed yet. Browse fresh harvests to place your first direct order.',
    browseMarket: 'Browse Marketplace',
    orderNumber: 'Order',
    paymentUpi: 'UPI Direct Transfer',
    paymentCod: 'Cash on Delivery',
    fulfillmentDelivery: 'Farm-to-Door Delivery',
    fulfillmentHub: 'Regional Mandi Hub Pickup',
    advanceStatus: 'Update Next Stage',
    orderStatuses: {
      placed: 'Order Placed',
      packed: 'Harvested & Packed',
      transit: 'In Transit',
      delivered: 'Delivered',
    },
    basketTitle: 'Your Direct Basket',
    basketEmpty: 'Your basket is empty. Add fresh farm lots from the Marketplace.',
    subtotal: 'Farm-Gate Subtotal',
    logisticsFee: 'Cold-Chain Logistics',
    freeDeliveryNote: 'Free logistics on orders ₹1,500+',
    freeLabel: 'Free',
    totalPayable: 'Total Payable',
    buyerNameLabel: 'Buyer / Business Name',
    deliveryAddressLabel: 'Delivery Address or Hub Point',
    paymentMethodLabel: 'Payment Method',
    fulfillmentLabel: 'Fulfillment',
    placeOrder: 'Confirm Direct Order',
    orderConfirmedMsg: 'Order confirmed! View live fulfillment status in Orders.',
    themeLight: 'Light',
    themeDark: 'Dark',
    replaySplash: 'View Splash Screen',
    footerTagline: 'FarmDirect · Direct Agricultural Trade Platform',
  },
  te: {
    brand: 'ఫార్మ్‌డైరెక్ట్',
    tagline: 'రైతులను కొనుగోలుదారులతో నేరుగా కలపడం',
    loadingMandi: 'తాజా మార్కెట్ ధరలు లోడ్ అవుతున్నాయి...',
    enterMarket: 'మార్కెట్‌లోకి వెళ్ళండి',
    navMarketplace: 'మార్కెట్',
    navMandi: 'మండి ధరలు',
    navSell: 'పంట అమ్మకం',
    navOrders: 'ఆర్డర్లు',
    navLogin: 'లాగిన్',
    navAccount: 'ఖాతా',
    basket: 'బుట్ట',
    loginTitle: 'ఫార్మ్‌డైరెక్ట్‌లో సైన్ ఇన్ చేయండి',
    loginSubtitle:
      'మీ పొలం పంటలు, మండి ధర అలర్ట్లు మరియు ఆర్డర్లను ఎక్కడి నుండైనా నిర్వహించడానికి సైన్ ఇన్ చేయండి.',
    chooseRoleLabel: 'మీ పాత్రను ఎంచుకోండి',
    roleBuyer: 'కొనుగోలుదారు / వ్యాపారి',
    roleBuyerDesc: 'పొలం ధరలకే నాణ్యమైన పంటలు కొనండి',
    roleFarmer: 'రైతు / రైతు సంఘం (FPO)',
    roleFarmerDesc: 'మీ పంటను కొనుగోలుదారులకు నేరుగా అమ్మండి',
    continueWithGoogle: 'Google తో కొనసాగండి',
    signingIn: 'సైన్ ఇన్ అవుతోంది...',
    continueAsGuest: 'అతిథిగా మార్కెట్ చూడండి',
    loginHighlight1: 'మధ్యవర్తులు లేకుండా నేరుగా పొలం ధరలు',
    loginHighlight2: 'రోజువారీ APMC మండి ధరలు & అలర్ట్లు',
    loginHighlight3: 'పూర్తి ఇంగ్లీష్ మరియు తెలుగు భాషా సౌకర్యం',
    loginPopupBlocked: 'సైన్-ఇన్ రద్దు చేయబడింది లేదా బ్రౌజర్ బ్లాక్ చేసింది. దయచేసి మళ్లీ ప్రయత్నించండి.',
    accountTitle: 'మీ ఫార్మ్‌డైరెక్ట్ ఖాతా',
    accountSubtitle: 'మీ ఖాతాలో సేవ్ చేసిన రైతు లేదా కొనుగోలుదారు వివరాలను నవీకరించండి.',
    accountEmailLabel: 'ధృవీకరించబడిన Google ఇమెయిల్',
    accountRoleLabel: 'ఖాతా పాత్ర',
    displayNameLabel: 'పూర్తి పేరు / FPO పేరు',
    saveProfile: 'వివరాలు సేవ్ చేయండి',
    profileSaved: 'మీ ఖాతా వివరాలు సేవ్ చేయబడ్డాయి.',
    signOut: 'సైన్ అవుట్',
    signInRequiredTitle: 'కొనసాగడానికి సైన్ ఇన్ చేయండి',
    signInRequiredSellDesc:
      'కొత్త పంటలను మార్కెట్‌లో నమోదు చేయడానికి దయచేసి లాగిన్ పేజీలో Google తో సైన్ ఇన్ చేయండి.',
    signInRequiredOrderDesc:
      'ఆర్డర్లు చేయడానికి మరియు మీ రసీదులను భద్రపరచడానికి దయచేసి Google తో సైన్ ఇన్ చేయండి.',
    signInNow: 'లాగిన్ పేజీకి వెళ్ళండి',
    heroEyebrow: 'నేరుగా పొలం నుండి · ఆంధ్ర & తెలంగాణ',
    heroTitle: 'ప్రాంతీయ పొలాల నుండి నేరుగా తాజా పంటలు',
    heroSubtitle:
      'రోజువారీ APMC మండి ధరలను సరిపోల్చండి, మధ్యవర్తులు లేకుండా నేరుగా రైతుల నుండి నాణ్యమైన పంటలను తక్కువ ధరలకు కొనుగోలు చేయండి.',
    heroPrimaryCta: 'తాజా పంటలు చూడండి',
    heroSecondaryCta: 'మండి ధరలు చూడండి',
    statFarmers: '148 మంది క్రియాశీల రైతులు',
    statAvgSavings: 'కొనుగోలుదారులకు సగటున 22% ఆదా',
    statHarvestWindow: 'అదే రోజు పొలం నుండి రవాణా',
    searchPlaceholder: 'పంటలు, గ్రామాలు లేదా రైతుల కోసం వెతకండి...',
    sortLabel: 'వరుస',
    sortLowestPrice: 'తక్కువ ధర',
    sortHighestStock: 'ఎక్కువ నిల్వ',
    sortName: 'పంట పేరు (A–Z)',
    allCategories: 'అన్ని పంటలు',
    categories: {
      vegetables: 'కూరగాయలు',
      fruits: 'పండ్లు',
      grains: 'ధాన్యాలు & బియ్యం',
      spices: 'సుగంధ ద్రవ్యాలు',
    },
    grades: {
      'Grade A': 'గ్రేడ్ A',
      Organic: 'సేంద్రీయ (ఆర్గానిక్)',
      'Export Quality': 'ఎగుమతి నాణ్యత',
    },
    perKg: '/కిలో',
    mandiRetail: 'మండి రిటైల్',
    saveDirect: 'ఆదా',
    farmerLabel: 'రైతు',
    minOrder: 'కనీస ఆర్డర్',
    inStock: 'అందుబాటులో',
    addToBasket: 'బుట్టలో వేయండి',
    addedToBasket: 'బుట్టలో ఉంది',
    viewDetails: 'వివరాలు చూడండి',
    close: 'మూసివేయండి',
    harvestOrigin: 'పంట ప్రాంతం',
    qualityNotes: 'నాణ్యత & పంట వివరాలు',
    quantityKg: 'పరిమాణం (కిలోలు)',
    noProduceMatch: 'మీ ఫిల్టర్‌కు సరిపోయే పంటలు లేవు.',
    clearFilters: 'ఫిల్టర్లు తొలగించండి',
    mandiTitle: 'ప్రత్యక్ష APMC మండి ధరలు',
    mandiSubtitle:
      'ప్రధాన మార్కెట్ యార్డులలో రోజువారీ హోల్‌సేల్ ధరలు మరియు ఫార్మ్‌డైరెక్ట్ పొలం ధరల పోలిక.',
    mandiSearchPlaceholder: 'పంట లేదా మార్కెట్ యార్డ్ వెతకండి...',
    allMarkets: 'అన్ని మార్కెట్ యార్డులు',
    cropCol: 'పంట & రకం',
    yardCol: 'మార్కెట్ యార్డ్',
    modalCol: 'మోడల్ ధర',
    rangeCol: 'కనిష్ట – గరిష్ట',
    farmDirectCol: 'ఫార్మ్‌డైరెక్ట్ ధర',
    trend24hCol: '24గం మార్పు',
    arrivalsCol: 'రాక',
    sevenDayTrend: '7 రోజుల మోడల్ ధర ధోరణి',
    priceAlertLabel: 'ధర అలర్ట్ (₹/క్వింటాల్)',
    setAlertBtn: 'అలర్ట్ పెట్టండి',
    alertSaved: 'అలర్ట్ అమలులో ఉంది',
    removeAlert: 'తొలగించు',
    quintalUnit: '/క్విం',
    tonnesUnit: 'టన్నులు',
    sellTitle: 'మీ పంటను నేరుగా అమ్మండి',
    sellSubtitle:
      'ప్రాంతీయ కొనుగోలుదారులకు మీ పంటను నేరుగా నమోదు చేయండి. APMC ధరలు సరైన ధర నిర్ణయించడానికి సహాయపడతాయి.',
    cropNameEnLabel: 'పంట పేరు (ఇంగ్లీష్‌లో)',
    cropNameTeLabel: 'పంట పేరు (తెలుగులో - ఐచ్ఛికం)',
    varietyLabel: 'రకం',
    categoryLabel: 'వర్గం',
    gradeLabel: 'నాణ్యత గ్రేడ్',
    pricePerKgLabel: 'పొలం ధర (₹/కిలో)',
    availableKgLabel: 'అందుబాటులో ఉన్న పరిమాణం (కిలోలు)',
    minOrderKgLabel: 'కనీస ఆర్డర్ (కిలోలు)',
    farmerNameLabel: 'రైతు / FPO పేరు',
    phoneLabel: 'ఫోన్ నంబర్',
    districtLabel: 'జిల్లా',
    villageLabel: 'గ్రామం / మండలం',
    descriptionLabel: 'పంట & ప్యాకింగ్ వివరాలు',
    publishListing: 'పంటను ప్రచురించండి',
    listingPublished: 'మీ పంట వివరాలు మార్కెట్‌లో నమోదయ్యాయి.',
    mandiBenchmarkHint: 'ప్రాంతీయ మండి సూచన ధర',
    myActiveListings: 'మీరు నమోదు చేసిన పంటలు',
    noUserListings: 'మీరు ఇంకా కొత్త పంటలను నమోదు చేయలేదు.',
    removeListing: 'తొలగించు',
    ordersTitle: 'నేరుగా ఆర్డర్లు & రసీదులు',
    ordersSubtitle: 'పొలం వద్ద ప్యాకింగ్, రవాణా స్థితి మరియు బిల్లు వివరాలను ట్రాక్ చేయండి.',
    noOrders: 'ఇంకా ఆర్డర్లు లేవు. పంటలు కొనుగోలు చేయడానికి మార్కెట్‌ను చూడండి.',
    browseMarket: 'మార్కెట్ చూడండి',
    orderNumber: 'ఆర్డర్',
    paymentUpi: 'UPI నేరుగా చెల్లింపు',
    paymentCod: 'డెలివరీ వద్ద నగదు',
    fulfillmentDelivery: 'నేరుగా ఇంటికి డెలివరీ',
    fulfillmentHub: 'ప్రాంతీయ మండి హబ్ పికప్',
    advanceStatus: 'తదుపరి దశకు మార్చు',
    orderStatuses: {
      placed: 'ఆర్డర్ నమోదైంది',
      packed: 'కోత & ప్యాకింగ్ పూర్తి',
      transit: 'రవాణాలో ఉంది',
      delivered: 'డెలివరీ పూర్తయింది',
    },
    basketTitle: 'మీ కొనుగోలు బుట్ట',
    basketEmpty: 'మీ బుట్ట ఖాళీగా ఉంది. మార్కెట్ నుండి తాజా పంటలను ఎంచుకోండి.',
    subtotal: 'పొలం ధర మొత్తం',
    logisticsFee: 'రవాణా ఛార్జీ',
    freeDeliveryNote: '₹1,500+ ఆర్డర్లకు ఉచిత రవాణా',
    freeLabel: 'ఉచితం',
    totalPayable: 'మొత్తం చెల్లించాల్సినది',
    buyerNameLabel: 'కొనుగోలుదారు / వ్యాపార పేరు',
    deliveryAddressLabel: 'డెలివరీ చిరునామా లేదా హబ్',
    paymentMethodLabel: 'చెల్లింపు విధానం',
    fulfillmentLabel: 'డెలివరీ విధానం',
    placeOrder: 'ఆర్డర్ నిర్ధారించండి',
    orderConfirmedMsg: 'ఆర్డర్ నిర్ధారించబడింది! ఆర్డర్ల విభాగంలో స్థితిని చూడండి.',
    themeLight: 'లైట్',
    themeDark: 'డార్క్',
    replaySplash: 'స్ప్లాష్ స్క్రీన్ చూడండి',
    footerTagline: 'ఫార్మ్‌డైరెక్ట్ · రైతు-కొనుగోలుదారు ప్రత్యక్ష వ్యాపార వేదిక',
  },
};
