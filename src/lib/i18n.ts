export type Locale = "en" | "ar" | "tr";

export interface Translation {
  // Common
  appName: string;
  dashboard: string;
  home: string;
  settings: string;
  profile: string;
  logout: string;
  login: string;
  register: string;
  save: string;
  cancel: string;
  delete: string;
  edit: string;
  add: string;
  search: string;
  filter: string;
  loading: string;
  noData: string;
  submit: string;
  back: string;
  next: string;
  welcome: string;
  
  // Auth
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  loginTitle: string;
  registerTitle: string;
  loginSubtitle: string;
  registerSubtitle: string;
  noAccount: string;
  hasAccount: string;
  
  // Roles
  admin: string;
  trainer: string;
  member: string;
  
  // Navigation
  members: string;
  trainers: string;
  subscriptions: string;
  plans: string;
  workouts: string;
  progress: string;
  gyms: string;
  
  // Admin Dashboard
  totalMembers: string;
  activeMembers: string;
  monthlyRevenue: string;
  expiringSubscriptions: string;
  totalTrainers: string;
  newMember: string;
  addTrainer: string;
  createPlan: string;
  pendingApprovals: string;
  
  // Trainer
  myMembers: string;
  workoutBuilder: string;
  createWorkout: string;
  assignedMembers: string;
  memberProgress: string;
  
  // Member
  myWorkouts: string;
  todaysWorkout: string;
  myProgress: string;
  mySubscription: string;
  weightTracking: string;
  addWeight: string;
  currentWeight: string;
  targetWeight: string;
  startingWeight: string;
  totalChange: string;
  bmiCalculator: string;
  calorieCalculator: string;
  markComplete: string;
  completed: string;
  
  // Workout
  exerciseName: string;
  sets: string;
  reps: string;
  weight: string;
  notes: string;
  restTime: string;
  addExercise: string;
  removeExercise: string;
  selectMember: string;
  selectDay: string;
  
  // Subscription
  subscribeTo: string;
  currentPlan: string;
  daysRemaining: string;
  subscriptionStatus: string;
  active: string;
  expired: string;
  pending: string;
  cancelled: string;
  activate: string;
  price: string;
  duration: string;
  perMonth: string;
  
  // Days
  saturday: string;
  sunday: string;
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  
  // Body Metrics
  height: string;
  bodyFat: string;
  bmi: string;
  calories: string;
  age: string;
  gender: string;
  male: string;
  female: string;
  activityLevel: string;
  sedentary: string;
  lightlyActive: string;
  moderatelyActive: string;
  veryActive: string;
  extraActive: string;
  underweight: string;
  normal: string;
  overweight: string;
  obese: string;
  
  // Landing
  heroTitle: string;
  heroSubtitle: string;
  getStarted: string;
  browseGyms: string;
  features: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  feature4Title: string;
  feature4Desc: string;
}

export const translations: Record<Locale, Translation> = {
  en: {
    appName: "FitHub",
    dashboard: "Dashboard",
    home: "Home",
    settings: "Settings",
    profile: "Profile",
    logout: "Logout",
    login: "Login",
    register: "Register",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    add: "Add",
    search: "Search...",
    filter: "Filter",
    loading: "Loading...",
    noData: "No data found",
    submit: "Submit",
    back: "Back",
    next: "Next",
    welcome: "Welcome back",
    
    email: "Email",
    password: "Password",
    confirmPassword: "Confirm Password",
    fullName: "Full Name",
    loginTitle: "Welcome Back",
    registerTitle: "Join FitHub",
    loginSubtitle: "Sign in to your account to continue",
    registerSubtitle: "Create your account and start your fitness journey",
    noAccount: "Don't have an account?",
    hasAccount: "Already have an account?",
    
    admin: "Admin",
    trainer: "Trainer",
    member: "Member",
    
    members: "Members",
    trainers: "Trainers",
    subscriptions: "Subscriptions",
    plans: "Plans",
    workouts: "Workouts",
    progress: "Progress",
    gyms: "Gyms",
    
    totalMembers: "Total Members",
    activeMembers: "Active Members",
    monthlyRevenue: "Monthly Revenue",
    expiringSubscriptions: "Expiring Soon",
    totalTrainers: "Total Trainers",
    newMember: "New Member",
    addTrainer: "Add Trainer",
    createPlan: "Create Plan",
    pendingApprovals: "Pending Approvals",
    
    myMembers: "My Members",
    workoutBuilder: "Workout Builder",
    createWorkout: "Create Workout Plan",
    assignedMembers: "Assigned Members",
    memberProgress: "Member Progress",
    
    myWorkouts: "My Workouts",
    todaysWorkout: "Today's Workout",
    myProgress: "My Progress",
    mySubscription: "My Subscription",
    weightTracking: "Weight Tracking",
    addWeight: "Add Weight",
    currentWeight: "Current Weight",
    targetWeight: "Target Weight",
    startingWeight: "Starting Weight",
    totalChange: "Total Change",
    bmiCalculator: "BMI Calculator",
    calorieCalculator: "Calorie Calculator",
    markComplete: "Mark Complete",
    completed: "Completed",
    
    exerciseName: "Exercise Name",
    sets: "Sets",
    reps: "Reps",
    weight: "Weight (kg)",
    notes: "Notes",
    restTime: "Rest Time",
    addExercise: "Add Exercise",
    removeExercise: "Remove",
    selectMember: "Select Member",
    selectDay: "Select Day",
    
    subscribeTo: "Subscribe",
    currentPlan: "Current Plan",
    daysRemaining: "Days Remaining",
    subscriptionStatus: "Status",
    active: "Active",
    expired: "Expired",
    pending: "Pending",
    cancelled: "Cancelled",
    activate: "Activate",
    price: "Price",
    duration: "Duration",
    perMonth: "/month",
    
    saturday: "Saturday",
    sunday: "Sunday",
    monday: "Monday",
    tuesday: "Tuesday",
    wednesday: "Wednesday",
    thursday: "Thursday",
    friday: "Friday",
    
    height: "Height (cm)",
    bodyFat: "Body Fat %",
    bmi: "BMI",
    calories: "Calories",
    age: "Age",
    gender: "Gender",
    male: "Male",
    female: "Female",
    activityLevel: "Activity Level",
    sedentary: "Sedentary",
    lightlyActive: "Lightly Active",
    moderatelyActive: "Moderately Active",
    veryActive: "Very Active",
    extraActive: "Extra Active",
    underweight: "Underweight",
    normal: "Normal",
    overweight: "Overweight",
    obese: "Obese",
    
    heroTitle: "Transform Your Fitness Journey",
    heroSubtitle: "Join the best gyms, get personalized workout plans, and track your progress — all in one platform.",
    getStarted: "Get Started",
    browseGyms: "Browse Gyms",
    features: "Features",
    feature1Title: "Browse & Join Gyms",
    feature1Desc: "Discover the best gyms near you and subscribe to the one that fits your goals.",
    feature2Title: "Personal Workout Plans",
    feature2Desc: "Get customized training programs designed by professional trainers just for you.",
    feature3Title: "Track Your Progress",
    feature3Desc: "Monitor your weight, body fat, and BMI with beautiful interactive charts.",
    feature4Title: "Smart Analytics",
    feature4Desc: "AI-powered insights to help gym owners manage their business efficiently.",
  },

  ar: {
    appName: "فت هب",
    dashboard: "لوحة التحكم",
    home: "الرئيسية",
    settings: "الإعدادات",
    profile: "الملف الشخصي",
    logout: "تسجيل الخروج",
    login: "تسجيل الدخول",
    register: "إنشاء حساب",
    save: "حفظ",
    cancel: "إلغاء",
    delete: "حذف",
    edit: "تعديل",
    add: "إضافة",
    search: "بحث...",
    filter: "تصفية",
    loading: "جاري التحميل...",
    noData: "لا توجد بيانات",
    submit: "إرسال",
    back: "رجوع",
    next: "التالي",
    welcome: "مرحباً بعودتك",
    
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    confirmPassword: "تأكيد كلمة المرور",
    fullName: "الاسم الكامل",
    loginTitle: "مرحباً بعودتك",
    registerTitle: "انضم إلى فت هب",
    loginSubtitle: "سجل دخولك للمتابعة",
    registerSubtitle: "أنشئ حسابك وابدأ رحلتك الرياضية",
    noAccount: "ليس لديك حساب؟",
    hasAccount: "لديك حساب بالفعل؟",
    
    admin: "مدير",
    trainer: "مدرب",
    member: "عضو",
    
    members: "الأعضاء",
    trainers: "المدربين",
    subscriptions: "الاشتراكات",
    plans: "الخطط",
    workouts: "التمارين",
    progress: "التقدم",
    gyms: "الصالات",
    
    totalMembers: "إجمالي الأعضاء",
    activeMembers: "الأعضاء النشطين",
    monthlyRevenue: "الإيرادات الشهرية",
    expiringSubscriptions: "تنتهي قريباً",
    totalTrainers: "إجمالي المدربين",
    newMember: "عضو جديد",
    addTrainer: "إضافة مدرب",
    createPlan: "إنشاء خطة",
    pendingApprovals: "بانتظار الموافقة",
    
    myMembers: "أعضائي",
    workoutBuilder: "منشئ التمارين",
    createWorkout: "إنشاء جدول تمارين",
    assignedMembers: "الأعضاء المسندين",
    memberProgress: "تقدم العضو",
    
    myWorkouts: "تماريني",
    todaysWorkout: "تمرين اليوم",
    myProgress: "تقدمي",
    mySubscription: "اشتراكي",
    weightTracking: "متابعة الوزن",
    addWeight: "إضافة وزن",
    currentWeight: "الوزن الحالي",
    targetWeight: "الوزن المستهدف",
    startingWeight: "الوزن الابتدائي",
    totalChange: "التغيير الكلي",
    bmiCalculator: "حاسبة مؤشر كتلة الجسم",
    calorieCalculator: "حاسبة السعرات",
    markComplete: "تعليم كمكتمل",
    completed: "مكتمل",
    
    exerciseName: "اسم التمرين",
    sets: "مجموعات",
    reps: "تكرارات",
    weight: "الوزن (كغ)",
    notes: "ملاحظات",
    restTime: "وقت الراحة",
    addExercise: "إضافة تمرين",
    removeExercise: "حذف",
    selectMember: "اختر عضو",
    selectDay: "اختر اليوم",
    
    subscribeTo: "اشترك",
    currentPlan: "الخطة الحالية",
    daysRemaining: "الأيام المتبقية",
    subscriptionStatus: "الحالة",
    active: "نشط",
    expired: "منتهي",
    pending: "معلق",
    cancelled: "ملغي",
    activate: "تفعيل",
    price: "السعر",
    duration: "المدة",
    perMonth: "/شهر",
    
    saturday: "السبت",
    sunday: "الأحد",
    monday: "الاثنين",
    tuesday: "الثلاثاء",
    wednesday: "الأربعاء",
    thursday: "الخميس",
    friday: "الجمعة",
    
    height: "الطول (سم)",
    bodyFat: "نسبة الدهون %",
    bmi: "مؤشر كتلة الجسم",
    calories: "السعرات",
    age: "العمر",
    gender: "الجنس",
    male: "ذكر",
    female: "أنثى",
    activityLevel: "مستوى النشاط",
    sedentary: "قليل الحركة",
    lightlyActive: "نشاط خفيف",
    moderatelyActive: "نشاط متوسط",
    veryActive: "نشاط عالي",
    extraActive: "نشاط مكثف",
    underweight: "نقص وزن",
    normal: "طبيعي",
    overweight: "زيادة وزن",
    obese: "سمنة",
    
    heroTitle: "حوّل رحلتك الرياضية",
    heroSubtitle: "انضم لأفضل الصالات، احصل على خطط تمارين مخصصة، وتابع تقدمك — كل شيء في منصة واحدة.",
    getStarted: "ابدأ الآن",
    browseGyms: "تصفح الصالات",
    features: "المميزات",
    feature1Title: "تصفح وانضم للصالات",
    feature1Desc: "اكتشف أفضل الصالات القريبة منك واشترك في التي تناسب أهدافك.",
    feature2Title: "خطط تمارين شخصية",
    feature2Desc: "احصل على برامج تدريبية مخصصة من مدربين محترفين لك.",
    feature3Title: "تتبع تقدمك",
    feature3Desc: "راقب وزنك ونسبة الدهون ومؤشر كتلة الجسم برسوم بيانية تفاعلية.",
    feature4Title: "تحليلات ذكية",
    feature4Desc: "رؤى ذكية لمساعدة أصحاب الصالات على إدارة أعمالهم بكفاءة.",
  },

  tr: {
    appName: "FitHub",
    dashboard: "Kontrol Paneli",
    home: "Ana Sayfa",
    settings: "Ayarlar",
    profile: "Profil",
    logout: "Çıkış",
    login: "Giriş Yap",
    register: "Kayıt Ol",
    save: "Kaydet",
    cancel: "İptal",
    delete: "Sil",
    edit: "Düzenle",
    add: "Ekle",
    search: "Ara...",
    filter: "Filtrele",
    loading: "Yükleniyor...",
    noData: "Veri bulunamadı",
    submit: "Gönder",
    back: "Geri",
    next: "İleri",
    welcome: "Tekrar hoş geldin",
    
    email: "E-posta",
    password: "Şifre",
    confirmPassword: "Şifreyi Onayla",
    fullName: "Ad Soyad",
    loginTitle: "Tekrar Hoş Geldin",
    registerTitle: "FitHub'a Katıl",
    loginSubtitle: "Devam etmek için hesabınıza giriş yapın",
    registerSubtitle: "Hesabınızı oluşturun ve fitness yolculuğunuza başlayın",
    noAccount: "Hesabınız yok mu?",
    hasAccount: "Zaten hesabınız var mı?",
    
    admin: "Yönetici",
    trainer: "Antrenör",
    member: "Üye",
    
    members: "Üyeler",
    trainers: "Antrenörler",
    subscriptions: "Abonelikler",
    plans: "Planlar",
    workouts: "Antrenmanlar",
    progress: "İlerleme",
    gyms: "Spor Salonları",
    
    totalMembers: "Toplam Üye",
    activeMembers: "Aktif Üyeler",
    monthlyRevenue: "Aylık Gelir",
    expiringSubscriptions: "Süresi Dolacak",
    totalTrainers: "Toplam Antrenör",
    newMember: "Yeni Üye",
    addTrainer: "Antrenör Ekle",
    createPlan: "Plan Oluştur",
    pendingApprovals: "Bekleyen Onaylar",
    
    myMembers: "Üyelerim",
    workoutBuilder: "Antrenman Oluşturucu",
    createWorkout: "Antrenman Planı Oluştur",
    assignedMembers: "Atanan Üyeler",
    memberProgress: "Üye İlerlemesi",
    
    myWorkouts: "Antrenmanlarım",
    todaysWorkout: "Bugünün Antrenmanı",
    myProgress: "İlerlemem",
    mySubscription: "Aboneliğim",
    weightTracking: "Kilo Takibi",
    addWeight: "Kilo Ekle",
    currentWeight: "Mevcut Kilo",
    targetWeight: "Hedef Kilo",
    startingWeight: "Başlangıç Kilosu",
    totalChange: "Toplam Değişim",
    bmiCalculator: "VKİ Hesaplayıcı",
    calorieCalculator: "Kalori Hesaplayıcı",
    markComplete: "Tamamlandı İşaretle",
    completed: "Tamamlandı",
    
    exerciseName: "Egzersiz Adı",
    sets: "Set",
    reps: "Tekrar",
    weight: "Ağırlık (kg)",
    notes: "Notlar",
    restTime: "Dinlenme",
    addExercise: "Egzersiz Ekle",
    removeExercise: "Kaldır",
    selectMember: "Üye Seç",
    selectDay: "Gün Seç",
    
    subscribeTo: "Abone Ol",
    currentPlan: "Mevcut Plan",
    daysRemaining: "Kalan Gün",
    subscriptionStatus: "Durum",
    active: "Aktif",
    expired: "Süresi Dolmuş",
    pending: "Beklemede",
    cancelled: "İptal Edildi",
    activate: "Etkinleştir",
    price: "Fiyat",
    duration: "Süre",
    perMonth: "/ay",
    
    saturday: "Cumartesi",
    sunday: "Pazar",
    monday: "Pazartesi",
    tuesday: "Salı",
    wednesday: "Çarşamba",
    thursday: "Perşembe",
    friday: "Cuma",
    
    height: "Boy (cm)",
    bodyFat: "Vücut Yağı %",
    bmi: "VKİ",
    calories: "Kalori",
    age: "Yaş",
    gender: "Cinsiyet",
    male: "Erkek",
    female: "Kadın",
    activityLevel: "Aktivite Seviyesi",
    sedentary: "Hareketsiz",
    lightlyActive: "Hafif Aktif",
    moderatelyActive: "Orta Aktif",
    veryActive: "Çok Aktif",
    extraActive: "Aşırı Aktif",
    underweight: "Zayıf",
    normal: "Normal",
    overweight: "Fazla Kilolu",
    obese: "Obez",
    
    heroTitle: "Fitness Yolculuğunuzu Dönüştürün",
    heroSubtitle: "En iyi spor salonlarına katılın, kişiselleştirilmiş antrenman planları alın ve ilerlemenizi takip edin — hepsi tek platformda.",
    getStarted: "Başlayın",
    browseGyms: "Salonlara Göz At",
    features: "Özellikler",
    feature1Title: "Salonları Keşfet ve Katıl",
    feature1Desc: "Size en yakın spor salonlarını keşfedin ve hedeflerinize uyanı seçin.",
    feature2Title: "Kişisel Antrenman Planları",
    feature2Desc: "Profesyonel antrenörler tarafından size özel tasarlanmış eğitim programları alın.",
    feature3Title: "İlerlemenizi Takip Edin",
    feature3Desc: "Kilonuzu, vücut yağınızı ve VKİ'nizi güzel etkileşimli grafiklerle izleyin.",
    feature4Title: "Akıllı Analizler",
    feature4Desc: "Spor salonu sahiplerinin işlerini verimli yönetmelerine yardımcı olan akıllı içgörüler.",
  },
};

export function getTranslation(locale: Locale): Translation {
  return translations[locale] || translations.en;
}

export function isRTL(locale: Locale): boolean {
  return locale === "ar";
}

export const localeNames: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
  tr: "Türkçe",
};

export const localeFlags: Record<Locale, string> = {
  en: "🇬🇧",
  ar: "🇮🇶",
  tr: "🇹🇷",
};
