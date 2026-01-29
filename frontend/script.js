const base_url = 'http://127.0.0.1:8000';




// Application State
const AppState = {
    currentUser: null,
    isLoggedIn: false,
    diseases: [
        {
            id: 1,
            name_key: 'influenza',
            symptoms: ['fever', 'headache', 'cough', 'fatigue'],
            description_key: 'influenza_desc',
            treatment_key: 'influenza_treatment'
        },
        {
            id: 2,
            name_key: 'common_cold',
            symptoms: ['cough', 'sore_throat'],
            description_key: 'common_cold_desc',
            treatment_key: 'common_cold_treatment'
        },
        {
            id: 3,
            name_key: 'migraine',
            symptoms: ['headache', 'nausea', 'dizziness'],
            description_key: 'migraine_desc',
            treatment_key: 'migraine_treatment'
        },
        {
            id: 4,
            name_key: 'gastritis',
            symptoms: ['nausea', 'vomiting', 'abdominal_pain'],
            description_key: 'gastritis_desc',
            treatment_key: 'gastritis_treatment'
        },
        {
            id: 5,
            name_key: 'allergic_rhinitis',
            symptoms: ['sore_throat', 'cough'],
            description_key: 'allergic_rhinitis_desc',
            treatment_key: 'allergic_rhinitis_treatment'
        },
        {
            id: 6,
            name_key: 'asthma',
            symptoms: ['cough', 'shortness_breath', 'chest_tightness'],
            description_key: 'asthma_desc',
            treatment_key: 'asthma_treatment'
        },
        {
            id: 7,
            name_key: 'diabetes',
            symptoms: ['fatigue', 'frequent_urination', 'thirst'],
            description_key: 'diabetes_desc',
            treatment_key: 'diabetes_treatment'
        },
        {
            id: 8,
            name_key: 'hypertension',
            symptoms: ['headache', 'dizziness', 'vision_problems'],
            description_key: 'hypertension_desc',
            treatment_key: 'hypertension_treatment'
        },
        {
            id: 9,
            name_key: 'arthritis',
            symptoms: ['joint_pain', 'swelling', 'stiffness'],
            description_key: 'arthritis_desc',
            treatment_key: 'arthritis_treatment'
        },
        {
            id: 10,
            name_key: 'anemia',
            symptoms: ['fatigue', 'pale_skin', 'dizziness', 'shortness_breath'],
            description_key: 'anemia_desc',
            treatment_key: 'anemia_treatment'
        },
        {
            id: 11,
            name_key: 'pneumonia',
            symptoms: ['fever', 'cough', 'shortness_breath', 'chest_pain'],
            description_key: 'pneumonia_desc',
            treatment_key: 'pneumonia_treatment'
        },
        {
            id: 12,
            name_key: 'bronchitis',
            symptoms: ['cough', 'fatigue', 'shortness_breath', 'fever'],
            description_key: 'bronchitis_desc',
            treatment_key: 'bronchitis_treatment'
        }
    ]
};


// نظام الترجمة
const Translation = {
    currentLanguage: 'en',

    translations: {
        en: {
            // Navigation
            'home': 'Home',
            'about': 'About',
            'symptoms': 'Check Symptoms',
            'diseases': 'Diseases',
            'contact': 'Contact',
            'login': 'Login',
            'logout': 'Logout',

            // Hero Section
            'heroTitle': 'Welcome to Smart Doctor',
            'heroSubtitle': 'Your trusted partner for medical consultations and symptom analysis',
            'checkSymptoms': 'Check Symptoms',
            'getStarted': 'Get Started',

            // Features
            'ourServices': 'Our Services',
            'symptomChecker': 'Symptom Checker',
            'symptomCheckerDesc': 'Get preliminary diagnosis based on your symptoms',
            'diseaseDatabase': 'Disease Database',
            'diseaseDatabaseDesc': 'Comprehensive information about various diseases',
            'expertConsultations': 'Expert Consultations',
            'expertConsultationsDesc': 'Connect with certified medical professionals',

            // About Page
            'aboutTitle': 'About Smart Doctor',
            'ourMission': 'Our Mission',
            'ourMissionText': 'To provide accessible and reliable medical information to everyone, empowering individuals to make informed decisions about their health.',
            'whatWeOffer': 'What We Offer',

            // Symptoms Page
            'symptomTitle': 'Symptom Checker',
            'symptomSubtitle': 'Select your symptoms to get a preliminary analysis',
            'generalSymptoms': 'General Symptoms',
            'respiratorySymptoms': 'Respiratory Symptoms',
            'digestiveSymptoms': 'Digestive Symptoms',
            'analyzeSymptoms': 'Analyze Symptoms',
            'analysisResults': 'Analysis Results',
            'selectedSymptoms': 'Selected Symptoms',
            'possibleConditions': 'Possible Conditions',
            'match': 'match',
            'description': 'Description',
            'treatment': 'Treatment',
            'consultDoctor': 'This is a preliminary analysis. Please consult a healthcare professional for accurate diagnosis.',
            // عناوين التصنيفات الجديدة
            'neurologicalSymptoms': 'Neurological Symptoms',
            'dermatologicalSymptoms': 'Dermatological Symptoms',
            'urologicalSymptoms': 'Urological Symptoms',

            // ترجمة أعراض التصنيفات الجديدة
            'seizures': 'Seizures',
            'tremors': 'Tremors',
            'numbness': 'Numbness',
            'tingling': 'Tingling',
            'memory_loss': 'Memory Loss',
            'confusion': 'Confusion',
            'balance_problems': 'Balance Problems',
            'itching': 'Itching',
            'hives': 'Hives',
            'eczema': 'Eczema',
            'acne': 'Acne',
            'psoriasis': 'Psoriasis',
            'skin_discoloration': 'Skin Discoloration',
            'dry_skin': 'Dry Skin',
            'excessive_sweating': 'Excessive Sweating',
            'painful_urination': 'Painful Urination',
            'blood_in_urine': 'Blood in Urine',
            'urinary_incontinence': 'Urinary Incontinence',
            'urgency': 'Urinary Urgency',
            'hesitancy': 'Urinary Hesitancy',
            'nocturia': 'Nocturia',
            'kidney_pain': 'Kidney Pain',
            'bladder_pain': 'Bladder Pain',

            // Diseases Page
            'diseasesTitle': 'Disease Database',
            'searchDiseases': 'Search diseases...',
            'search': 'Search',
            'localDatabase': 'Local Database',
            'medicalDatabase': 'Medical Database',
            'searching': 'Searching medical databases...',
            'noResults': 'No results found',
            'getMoreInfo': 'Get More Info',
            'apiNote': 'This information is from public medical databases. Please consult a doctor for accurate diagnosis.',

            // Contact Page
            'contactTitle': 'Contact Us',
            'contactSubtitle': 'Get in touch with our medical team',
            'fullName': 'Full Name',
            'emailAddress': 'Email Address',
            'subject': 'Subject',
            'selectSubject': 'Select Subject',
            'medicalConsultation': 'Medical Consultation',
            'technicalSupport': 'Technical Support',
            'feedback': 'Feedback',
            'other': 'Other',
            'message': 'Message',
            'sendMessage': 'Send Message',

            // Auth
            'loginTitle': 'Login to Your Account',
            'createAccount': 'Create New Account',
            'password': 'Password',
            'confirmPassword': 'Confirm Password',
            'phoneNumber': 'Phone Number',
            'dontHaveAccount': 'Don\'t have an account?',
            'signUpHere': 'Sign up here',
            'alreadyHaveAccount': 'Already have an account?',

            // Symptoms
            'aiAnalysis': 'AI-powered symptom analysis',
            'comprehensiveDatabase': 'Comprehensive disease database',
            'secureConsultations': 'Secure medical consultations',
            'healthMonitoring': 'Health monitoring tools',
            'headache': 'Headache',
            'fever': 'Fever',
            'fatigue': 'Fatigue',
            'dizziness': 'Dizziness',
            'cough': 'Cough',
            'shortnessBreath': 'Shortness of Breath',
            'sore_throat': 'Sore Throat',
            'nausea': 'Nausea',
            'vomiting': 'Vomiting',
            'diarrhea': 'Diarrhea',
            'abdominal_pain': 'Abdominal Pain',
            'chest_tightness': 'Chest Tightness',
            'frequent_urination': 'Frequent Urination',
            'thirst': 'Excessive Thirst',
            'vision_problems': 'Vision Problems',
            'joint_pain': 'Joint Pain',
            'swelling': 'Swelling',
            'stiffness': 'Stiffness',
            'pale_skin': 'Pale Skin',
            'chest_pain': 'Chest Pain',
            'shortness_breath': 'Shortness of Breath',

            // الأعراض الجديدة
            'muscle_aches': 'Muscle Aches',
            'red_eyes': 'Red Eyes',
            'skin_rash': 'Skin Rash',
            'joint_swelling': 'Joint Swelling',
            'increased_thirst': 'Increased Thirst',
            'loss_of_appetite': 'Loss of Appetite',
            'night_sweats': 'Night Sweats',
            'tinnitus': 'Tinnitus (Ringing in Ears)',
            'hand_tremors': 'Hand Tremors',
            'limb_numbness': 'Limb Numbness',
            'difficulty_concentrating': 'Difficulty Concentrating',
            'light_sensitivity': 'Light Sensitivity',
            'panic_attacks': 'Panic Attacks',
            'facial_numbness': 'Facial Numbness',
            'speech_difficulty': 'Speech Difficulty',
            'sudden_high_blood_pressure': 'Sudden High Blood Pressure',
            'hair_loss': 'Hair Loss',
            'urine_discoloration': 'Urine Discoloration',
            'vomiting_blood': 'Vomiting Blood',
            'swollen_lymph_nodes': 'Swollen Lymph Nodes',
            'severe_skin_itching': 'Severe Skin Itching',
            'temporary_facial_paralysis': 'Temporary Facial Paralysis',
            'difficulty_opening_mouth': 'Difficulty Opening Mouth',
            'persistent_cold_extremities': 'Persistent Cold Extremities',
            'bluish_skin_discoloration': 'Bluish Skin Discoloration',
            'rapid_heartbeat': 'Rapid Heartbeat',
            'severe_uterine_cramps': 'Severe Uterine Cramps',
            'black_stool': 'Black Stool',
            'blurred_vision': 'Blurred Vision',
            'unexplained_skin_ulcers': 'Unexplained Skin Ulcers',
            'sudden_loss_of_balance': 'Sudden Loss of Balance',
            'involuntary_muscle_twitching': 'Involuntary Muscle Twitching',
            'coffee_ground_vomiting': 'Coffee-ground Vomiting',
            'gum_bleeding': 'Gum Bleeding',
            'mouth_ulcers': 'Mouth Ulcers',
            'chronic_bad_breath': 'Chronic Bad Breath',
            'reduced_sense_of_smell': 'Reduced Sense of Smell',
            'frequent_nosebleeds': 'Frequent Nosebleeds',
            'periorbital_swelling': 'Periorbital Swelling (Swelling around Eyes)',
            'dry_cough': 'Dry Cough',
            'runny_nose': 'Runny Nose',
            'sneezing': 'Sneezing',
            'shortness_of_breath': 'Shortness of Breath',
            'abdominal_cramps': 'Abdominal Cramps',
            'abdominal_bloating': 'Abdominal Bloating',

            // Diseases and Descriptions
            'influenza': 'Influenza (Flu)',
            'common_cold': 'Common Cold',
            'migraine': 'Migraine',
            'gastritis': 'Gastritis',
            'allergic_rhinitis': 'Allergic Rhinitis',
            'asthma': 'Asthma',
            'diabetes': 'Diabetes',
            'hypertension': 'High Blood Pressure',
            'arthritis': 'Arthritis',
            'anemia': 'Anemia',
            'pneumonia': 'Pneumonia',
            'bronchitis': 'Bronchitis',

            'influenza_desc': 'A viral infection that attacks your respiratory system',
            'influenza_treatment': 'Rest, fluids, antiviral medications if caught early',
            'common_cold_desc': 'Viral infection of the upper respiratory tract',
            'common_cold_treatment': 'Rest, hydration, over-the-counter cold medications',
            'migraine_desc': 'A headache that can cause severe throbbing pain',
            'migraine_treatment': 'Pain relievers, rest in dark room, preventive medications',
            'gastritis_desc': 'Inflammation of the stomach lining',
            'gastritis_treatment': 'Antacids, antibiotics if H. pylori is present, diet changes',
            'allergic_rhinitis_desc': 'Allergic response to specific allergens',
            'allergic_rhinitis_treatment': 'Antihistamines, nasal sprays, allergen avoidance',
            'asthma_desc': 'A condition in which airways narrow and swell',
            'asthma_treatment': 'Inhalers, avoiding triggers, medications',
            'diabetes_desc': 'Chronic condition that affects blood sugar levels',
            'diabetes_treatment': 'Insulin, diet control, exercise',
            'hypertension_desc': 'Condition of elevated blood pressure in arteries',
            'hypertension_treatment': 'Lifestyle changes, medications, diet',
            'arthritis_desc': 'Inflammation of one or more joints',
            'arthritis_treatment': 'Pain relievers, physical therapy, exercise',
            'anemia_desc': 'Condition with lack of enough healthy red blood cells',
            'anemia_treatment': 'Iron supplements, diet changes, vitamin B12',
            'pneumonia_desc': 'Infection that inflames air sacs in one or both lungs',
            'pneumonia_treatment': 'Antibiotics, rest, fluids',
            'bronchitis_desc': 'Inflammation of the bronchial tubes',
            'bronchitis_treatment': 'Rest, fluids, cough medicine',


            // الأمراض الجديدة
            'allergy': 'Allergy',
            'rheumatoid_arthritis': 'Rheumatoid Arthritis',
            'type_2_diabetes': 'Type 2 Diabetes',
            'depression': 'Depression',
            'otitis_media': 'Otitis Media',
            'parkinsons_disease': "Parkinson's Disease",
            'irritable_bowel_syndrome': 'Irritable Bowel Syndrome',
            'cluster_headache': 'Cluster Headache',
            'hepatitis_a': 'Hepatitis A',
            'lupus': 'Lupus',
            'multiple_sclerosis': 'Multiple Sclerosis',
            'gout': 'Gout',
            'hyperthyroidism': 'Hyperthyroidism',
            'meningitis': 'Meningitis',
            'acute_kidney_failure': 'Acute Kidney Failure',
            'lyme_disease': 'Lyme Disease',
            'bells_palsy': "Bell's Palsy",
            'raynauds_syndrome': "Raynaud's Syndrome",
            'acute_pancreatitis': 'Acute Pancreatitis',
            'endometriosis': 'Endometriosis',
            'autoimmune_hepatitis': 'Autoimmune Hepatitis',
            'optic_neuritis': 'Optic Neuritis',
            'crohns_disease': "Crohn's Disease",
            'guillain_barre_syndrome': 'Guillain-Barré Syndrome',
            'bleeding_peptic_ulcer': 'Bleeding Peptic Ulcer',
            'gingivitis': 'Gingivitis',
            'chronic_sinusitis': 'Chronic Sinusitis',
            'severe_hypertension': 'Severe Hypertension',
            'long_covid': 'Long COVID',
            'severe_seasonal_allergy': 'Severe Seasonal Allergy',


            // أوصاف الأمراض الجديدة
            'allergy_desc': 'Hypersensitivity reaction to normally harmless substances',
            'allergy_treatment': 'Antihistamines, avoiding allergens, immunotherapy',
            'allergy_prevention': 'Avoid known allergens, keep environment clean',

            'rheumatoid_arthritis_desc': 'Chronic autoimmune disorder affecting joints',
            'rheumatoid_arthritis_treatment': 'Anti-inflammatory drugs, physical therapy, disease-modifying drugs',
            'rheumatoid_arthritis_prevention': 'No known prevention, early treatment important',

            'type_2_diabetes_desc': 'Metabolic disorder with insulin resistance',
            'type_2_diabetes_treatment': 'Oral medications, insulin, lifestyle changes',
            'type_2_diabetes_prevention': 'Healthy diet, regular exercise, weight management',

            'depression_desc': 'Mood disorder causing persistent sadness',
            'depression_treatment': 'Therapy, antidepressants, lifestyle changes',
            'depression_prevention': 'Stress management, social support, healthy lifestyle',

            'otitis_media_desc': 'Middle ear infection, common in children',
            'otitis_media_treatment': 'Antibiotics, pain relievers, ear drops',
            'otitis_media_prevention': 'Avoid smoking, practice good hygiene, vaccinations',

            'parkinsons_disease_desc': 'Progressive nervous system disorder',
            'parkinsons_disease_treatment': 'Medications, therapy, surgical options',
            'parkinsons_disease_prevention': 'No known prevention, early diagnosis helpful',

            'irritable_bowel_syndrome_desc': 'Disorder affecting large intestine',
            'irritable_bowel_syndrome_treatment': 'Diet changes, stress management, medications',
            'irritable_bowel_syndrome_prevention': 'Manage stress, identify trigger foods',

            'cluster_headache_desc': 'Severe headaches occurring in cyclical patterns',
            'cluster_headache_treatment': 'Oxygen therapy, triptans, preventive medications',
            'cluster_headache_prevention': 'Avoid triggers, maintain regular sleep schedule',

            'hepatitis_a_desc': 'Liver inflammation caused by Hepatitis A virus',
            'hepatitis_a_treatment': 'Rest, hydration, avoiding alcohol',
            'hepatitis_a_prevention': 'Vaccination, good hygiene, safe food practices',

            'lupus_desc': 'Autoimmune disease affecting multiple organs',
            'lupus_treatment': 'Anti-inflammatory drugs, immunosuppressants, lifestyle changes',
            'lupus_prevention': 'Sun protection, regular medical checkups',

            'multiple_sclerosis_desc': 'Nervous system disease affecting brain and spinal cord',
            'multiple_sclerosis_treatment': 'Disease-modifying therapies, symptom management',
            'multiple_sclerosis_prevention': 'No known prevention, vitamin D may help',

            'gout_desc': 'Form of arthritis with sudden severe pain',
            'gout_treatment': 'NSAIDs, colchicine, corticosteroids',
            'gout_prevention': 'Low-purine diet, hydration, weight management',

            'hyperthyroidism_desc': 'Overactive thyroid gland',
            'hyperthyroidism_treatment': 'Anti-thyroid medications, radioactive iodine, surgery',
            'hyperthyroidism_prevention': 'Regular thyroid checks, iodine moderation',

            'meningitis_desc': 'Inflammation of brain and spinal cord membranes',
            'meningitis_treatment': 'Antibiotics, antivirals, supportive care',
            'meningitis_prevention': 'Vaccinations, good hygiene, avoiding close contact',

            'acute_kidney_failure_desc': 'Sudden loss of kidney function',
            'acute_kidney_failure_treatment': 'Treating underlying cause, dialysis, medications',
            'acute_kidney_failure_prevention': 'Stay hydrated, manage blood pressure, avoid nephrotoxic drugs',

            'lyme_disease_desc': 'Bacterial infection from tick bites',
            'lyme_disease_treatment': 'Antibiotics, early treatment crucial',
            'lyme_disease_prevention': 'Tick avoidance, protective clothing, insect repellent',

            'bells_palsy_desc': 'Temporary facial paralysis',
            'bells_palsy_treatment': 'Corticosteroids, eye protection, physical therapy',
            'bells_palsy_prevention': 'Manage stress, maintain good immunity',

            'raynauds_syndrome_desc': 'Blood vessel disorder affecting extremities',
            'raynauds_syndrome_treatment': 'Vasodilators, avoiding cold, stress management',
            'raynauds_syndrome_prevention': 'Keep warm, avoid tobacco, manage stress',

            'acute_pancreatitis_desc': 'Sudden pancreas inflammation',
            'acute_pancreatitis_treatment': 'Fasting, IV fluids, pain management',
            'acute_pancreatitis_prevention': 'Limit alcohol, healthy diet, gallstone management',

            'endometriosis_desc': 'Uterine tissue growing outside uterus',
            'endometriosis_treatment': 'Pain medication, hormone therapy, surgery',
            'endometriosis_prevention': 'No known prevention, early diagnosis important',

            'autoimmune_hepatitis_desc': 'Liver inflammation from immune system attack',
            'autoimmune_hepatitis_treatment': 'Immunosuppressants, corticosteroids',
            'autoimmune_hepatitis_prevention': 'Regular monitoring, avoid liver toxins',

            'optic_neuritis_desc': 'Inflammation of optic nerve',
            'optic_neuritis_treatment': 'Corticosteroids, vision therapy',
            'optic_neuritis_prevention': 'Manage underlying conditions',

            'crohns_disease_desc': 'Chronic inflammatory bowel disease',
            'crohns_disease_treatment': 'Anti-inflammatory drugs, immunosuppressants, surgery',
            'crohns_disease_prevention': 'No known prevention, diet management helps',

            'guillain_barre_syndrome_desc': 'Rare autoimmune nerve disorder',
            'guillain_barre_syndrome_treatment': 'Plasmapheresis, IVIG, supportive care',
            'guillain_barre_syndrome_prevention': 'No known prevention, treat infections promptly',

            'bleeding_peptic_ulcer_desc': 'Open sore in stomach or intestine with bleeding',
            'bleeding_peptic_ulcer_treatment': 'Endoscopy, medications, blood transfusion',
            'bleeding_peptic_ulcer_prevention': 'Avoid NSAIDs, manage stress, treat H. pylori',

            'gingivitis_desc': 'Gum inflammation',
            'gingivitis_treatment': 'Professional cleaning, improved oral hygiene',
            'gingivitis_prevention': 'Regular brushing, flossing, dental checkups',

            'chronic_sinusitis_desc': 'Long-term sinus inflammation',
            'chronic_sinusitis_treatment': 'Nasal irrigation, corticosteroids, antibiotics',
            'chronic_sinusitis_prevention': 'Avoid allergens, manage allergies, stay hydrated',

            'severe_hypertension_desc': 'Dangerously high blood pressure',
            'severe_hypertension_treatment': 'Emergency medications, hospitalization',
            'severe_hypertension_prevention': 'Regular monitoring, medication adherence, lifestyle changes',

            'long_covid_desc': 'Persistent symptoms after COVID-19 infection',
            'long_covid_treatment': 'Symptom management, rehabilitation, supportive care',
            'long_covid_prevention': 'COVID-19 vaccination, early treatment',

            'severe_seasonal_allergy_desc': 'Intense allergic reaction to seasonal allergens',
            'severe_seasonal_allergy_treatment': 'Allergy shots, medications, allergen avoidance',
            'severe_seasonal_allergy_prevention': 'Monitor pollen counts, keep windows closed, air purifiers',


            'api_disease_desc': 'Medical condition information from global health databases',
            'api_treatment': 'Consult healthcare professional for proper diagnosis and treatment',
            'searchError': 'Search failed. Please try again.',
            'viewAllDiseases': 'View All Diseases',
            'noResultsFor': 'No results found for',
            'tryDifferentKeywords': 'Try different keywords or check spelling',
            'foundResults': 'Found',
            'resultsFor': 'results for',
            'browseAllDiseases': 'Browse All Diseases',
            'apiDatabase': 'Medical Database'
        },

        ar: {
            // Navigation
            'home': 'الرئيسية',
            'about': 'حول',
            'symptoms': 'فحص الأعراض',
            'diseases': 'الأمراض',
            'contact': 'اتصل بنا',
            'login': 'تسجيل الدخول',
            'logout': 'تسجيل الخروج',

            // Hero Section
            'heroTitle': 'مرحباً بكم في الطبيب الذكي',
            'heroSubtitle': 'شريككم الموثوق للاستشارات الطبية وتحليل الأعراض',
            'checkSymptoms': 'فحص الأعراض',
            'getStarted': 'ابدأ الآن',

            // Features
            'ourServices': 'خدماتنا',
            'symptomChecker': 'فحص الأعراض',
            'symptomCheckerDesc': 'احصل على تشخيص أولي بناءً على أعراضك',
            'diseaseDatabase': 'قاعدة الأمراض',
            'diseaseDatabaseDesc': 'معلومات شاملة عن الأمراض المختلفة',
            'expertConsultations': 'استشارات الخبراء',
            'expertConsultationsDesc': 'تواصل مع متخصصين طبيين معتمدين',

            // About Page
            'aboutTitle': 'حول الطبيب الذكي',
            'ourMission': 'مهمتنا',
            'ourMissionText': 'توفير معلومات طبية موثوقة ومتاحة للجميع، لتمكين الأفراد من اتخاذ قرارات مستنيرة بشأن صحتهم.',
            'whatWeOffer': 'ما نقدمه',

            // Symptoms Page
            'symptomTitle': 'فحص الأعراض',
            'symptomSubtitle': 'اختر الأعراض التي تشعر بها للحصول على تحليل أولي',
            'generalSymptoms': 'الأعراض العامة',
            'respiratorySymptoms': 'أعراض الجهاز التنفسي',
            'digestiveSymptoms': 'أعراض الجهاز الهضمي',
            'analyzeSymptoms': 'تحليل الأعراض',
            'analysisResults': 'نتائج التحليل',
            'selectedSymptoms': 'الأعراض المختارة',
            'possibleConditions': 'الحالات المحتملة',
            'match': 'تطابق',
            'description': 'الوصف',
            'treatment': 'العلاج',
            'consultDoctor': 'هذا تحليل أولي. يرجى استشارة أخصائي رعاية صحية للتشخيص الدقيق.',
            // عناوين التصنيفات الجديدة بالعربية
            'neurologicalSymptoms': 'أعراض عصبية',
            'dermatologicalSymptoms': 'أعراض جلدية',
            'urologicalSymptoms': 'أعراض بولية',

            // ترجمة أعراض التصنيفات الجديدة بالعربية
            'seizures': 'نوبات',
            'tremors': 'رعشات',
            'numbness': 'خدر',
            'tingling': 'وخز',
            'memory_loss': 'فقدان الذاكرة',
            'confusion': 'ارتباك',
            'balance_problems': 'مشاكل التوازن',
            'itching': 'حكة',
            'hives': 'شرى',
            'eczema': 'إكزيما',
            'acne': 'حب الشباب',
            'psoriasis': 'صدفية',
            'skin_discoloration': 'تغير لون الجلد',
            'dry_skin': 'جفاف الجلد',
            'excessive_sweating': 'تعرق مفرط',
            'painful_urination': 'ألم أثناء التبول',
            'blood_in_urine': 'دم في البول',
            'urinary_incontinence': 'سلس البول',
            'urgency': 'الحاجة الملحة للتبول',
            'hesitancy': 'تردد في التبول',
            'nocturia': 'تبول ليلي',
            'kidney_pain': 'ألم الكلى',
            'bladder_pain': 'ألم المثانة',
            // Diseases Page
            'diseasesTitle': 'قاعدة بيانات الأمراض',
            'searchDiseases': 'ابحث عن الأمراض...',
            'search': 'بحث',
            'localDatabase': 'قاعدة البيانات المحلية',
            'medicalDatabase': 'قاعدة البيانات الطبية',
            'searching': 'جاري البحث في قواعد البيانات الطبية...',
            'noResults': 'لم يتم العثور على نتائج',
            'getMoreInfo': 'الحصول على مزيد من المعلومات',
            'apiNote': 'هذه المعلومات من قواعد البيانات الطبية العامة. يرجى استشارة الطبيب للتشخيص الدقيق.',

            // Contact Page
            'contactTitle': 'اتصل بنا',
            'contactSubtitle': 'تواصل مع فريقنا الطبي',
            'fullName': 'الاسم الكامل',
            'emailAddress': 'البريد الإلكتروني',
            'subject': 'الموضوع',
            'selectSubject': 'اختر الموضوع',
            'medicalConsultation': 'استشارة طبية',
            'technicalSupport': 'دعم فني',
            'feedback': 'ملاحظات',
            'other': 'أخرى',
            'message': 'الرسالة',
            'sendMessage': 'إرسال الرسالة',

            // Auth
            'loginTitle': 'تسجيل الدخول إلى حسابك',
            'createAccount': 'إنشاء حساب جديد',
            'password': 'كلمة المرور',
            'confirmPassword': 'تأكيد كلمة المرور',
            'phoneNumber': 'رقم الهاتف',
            'dontHaveAccount': 'ليس لديك حساب؟',
            'signUpHere': 'سجل هنا',
            'alreadyHaveAccount': 'لديك حساب بالفعل؟',

            // Symptoms
            'aiAnalysis': 'تحليل الأعراض بالذكاء الاصطناعي',
            'comprehensiveDatabase': 'قاعدة بيانات شاملة للأمراض',
            'secureConsultations': 'استشارات طبية آمنة',
            'healthMonitoring': 'أدوات مراقبة الصحة',
            'headache': 'صداع',
            'fever': 'حرارة',
            'fatigue': 'إرهاق',
            'dizziness': 'دوخة',
            'cough': 'سعال',
            'shortnessBreath': 'ضيق في التنفس',
            'sore_throat': 'ألم في الحلق',
            'nausea': 'غثيان',
            'vomiting': 'قيء',
            'diarrhea': 'إسهال',
            'abdominal_pain': 'ألم في البطن',
            'chest_tightness': 'ضيق في الصدر',
            'frequent_urination': 'كثرة التبول',
            'thirst': 'عطش شديد',
            'vision_problems': 'مشاكل في الرؤية',
            'joint_pain': 'ألم في المفاصل',
            'swelling': 'تورم',
            'stiffness': 'تيبس',
            'pale_skin': 'شحوب الجلد',
            'chest_pain': 'ألم في الصدر',
            'shortness_breath': 'ضيق في التنفس',

            // الأعراض الجديدة
            'muscle_aches': 'آلام عضلية',
            'red_eyes': 'احمرار العينين',
            'skin_rash': 'طفح جلدي',
            'joint_swelling': 'تورم في المفاصل',
            'increased_thirst': 'زيادة العطش',
            'loss_of_appetite': 'فقدان الشهية',
            'night_sweats': 'تعرق ليلي',
            'tinnitus': 'طنين الأذن',
            'hand_tremors': 'رعشة في اليدين',
            'limb_numbness': 'تنميل الأطراف',
            'difficulty_concentrating': 'صعوبة التركيز',
            'light_sensitivity': 'حساسية للضوء',
            'panic_attacks': 'نوبات هلع',
            'facial_numbness': 'خدر في الوجه',
            'speech_difficulty': 'صعوبة النطق',
            'sudden_high_blood_pressure': 'ارتفاع ضغط الدم المفاجئ',
            'hair_loss': 'تساقط الشعر',
            'urine_discoloration': 'تغير لون البول',
            'vomiting_blood': 'تقيؤ الدم',
            'swollen_lymph_nodes': 'تورم العقد الليمفاوية',
            'severe_skin_itching': 'حكة جلدية شديدة',
            'temporary_facial_paralysis': 'شلل مؤقت في الوجه',
            'difficulty_opening_mouth': 'صعوبة في فتح الفم',
            'persistent_cold_extremities': 'برودة الأطراف الدائمة',
            'bluish_skin_discoloration': 'تغير لون الجلد إلى الأزرق',
            'rapid_heartbeat': 'تسارع ضربات القلب',
            'severe_uterine_cramps': 'تقلصات الرحم الشديدة',
            'black_stool': 'تغير لون البراز إلى الأسود',
            'blurred_vision': 'رؤية ضبابية',
            'unexplained_skin_ulcers': 'تقرحات جلدية غير مبررة',
            'sudden_loss_of_balance': 'فقدان التوازن المفاجئ',
            'involuntary_muscle_twitching': 'ارتعاش العضلات اللاإرادي',
            'coffee_ground_vomiting': 'تقيؤ القهوة المطحونة',
            'gum_bleeding': 'نزيف اللثة',
            'mouth_ulcers': 'تقرحات الفم',
            'chronic_bad_breath': 'رائحة فم كريهة مزمنة',
            'reduced_sense_of_smell': 'انخفاض حاسة الشم',
            'frequent_nosebleeds': 'نزيف أنفي متكرر',
            'periorbital_swelling': 'تورم حول العينين',
            'dry_cough': 'سعال جاف',
            'runny_nose': 'سيلان الأنف',
            'sneezing': 'عطاس',
            'shortness_of_breath': 'ضيق تنفس',
            'abdominal_cramps': 'تشنّج في البطن',
            'abdominal_bloating': 'انتفاخ البطن',

            // Diseases and Descriptions
            'influenza': 'الإنفلونزا',
            'common_cold': 'نزلات البرد',
            'migraine': 'الصداع النصفي',
            'gastritis': 'التهاب المعدة',
            'allergic_rhinitis': 'حساسية الأنف',
            'asthma': 'الربو',
            'diabetes': 'مرض السكري',
            'hypertension': 'ضغط الدم المرتفع',
            'arthritis': 'التهاب المفاصل',
            'anemia': 'فقر الدم',
            'pneumonia': 'التهاب الرئة',
            'bronchitis': 'التهاب الشعب الهوائية',

            'influenza_desc': 'عدوى فيروسية تهاجم الجهاز التنفسي',
            'influenza_treatment': 'الراحة، السوائل، الأدوية المضادة للفيروسات إذا تم اكتشافها مبكراً',
            'common_cold_desc': 'عدوى فيروسية في الجهاز التنفسي العلوي',
            'common_cold_treatment': 'الراحة، الترطيب، أدوية البرد التي لا تستلزم وصفة طبية',
            'migraine_desc': 'صداع يسبب ألماً نابضاً شديداً',
            'migraine_treatment': 'مسكنات الألم، الراحة في غرفة مظلمة، أدوية وقائية',
            'gastritis_desc': 'التهاب بطانة المعدة',
            'gastritis_treatment': 'مضادات الحموضة، المضادات الحيوية إذا كانت بكتيريا الملوية البوابية موجودة، تغييرات في النظام الغذائي',
            'allergic_rhinitis_desc': 'استجابة تحسسية لمسببات الحساسية المحددة',
            'allergic_rhinitis_treatment': 'مضادات الهيستامين، بخاخات الأنف، تجنب مسببات الحساسية',
            'asthma_desc': 'حالة تضيق فيها الممرات الهوائية وتتورم',
            'asthma_treatment': 'بخاخات، تجنب المحفزات، أدوية',
            'diabetes_desc': 'حالة مزمنة تؤثر على مستويات السكر في الدم',
            'diabetes_treatment': 'الأنسولين، التحكم في النظام الغذائي، التمارين',
            'hypertension_desc': 'حالة ارتفاع ضغط الدم في الشرايين',
            'hypertension_treatment': 'تغييرات نمط الحياة، الأدوية، النظام الغذائي',
            'arthritis_desc': 'التهاب في واحد أو أكثر من المفاصل',
            'arthritis_treatment': 'مسكنات الألم، العلاج الطبيعي، التمارين',
            'anemia_desc': 'حالة نقص خلايا الدم الحمراء الصحية',
            'anemia_treatment': 'مكملات الحديد، تغييرات النظام الغذائي، فيتامين ب12',
            'pneumonia_desc': 'عدوى تسبب التهاب الأكياس الهوائية في إحدى الرئتين أو كليهما',
            'pneumonia_treatment': 'المضادات الحيوية، الراحة، السوائل',
            'bronchitis_desc': 'التهاب في الشعب الهوائية',
            'bronchitis_treatment': 'الراحة، السوائل، دواء السعال',

            // الأمراض الجديدة
            'allergy': 'حساسية',
            'rheumatoid_arthritis': 'التهاب المفاصل الروماتويدي',
            'type_2_diabetes': 'مرض السكري من النوع الثاني',
            'depression': 'الاكتئاب',
            'otitis_media': 'التهاب الأذن الوسطى',
            'parkinsons_disease': 'مرض باركنسون',
            'irritable_bowel_syndrome': 'متلازمة القولون العصبي',
            'cluster_headache': 'الصداع العنقودي',
            'hepatitis_a': 'التهاب الكبد الوبائي أ',
            'lupus': 'الذئبة الحمراء',
            'multiple_sclerosis': 'التصلب المتعدد',
            'gout': 'النقرس',
            'hyperthyroidism': 'فرط نشاط الغدة الدرقية',
            'meningitis': 'التهاب السحايا',
            'acute_kidney_failure': 'الفشل الكلوي الحاد',
            'lyme_disease': 'مرض لايم',
            'bells_palsy': 'شلل بيل',
            'raynauds_syndrome': 'متلازمة رينود',
            'acute_pancreatitis': 'التهاب البنكرياس الحاد',
            'endometriosis': 'انتباذ بطانة الرحم',
            'autoimmune_hepatitis': 'التهاب الكبد المناعي الذاتي',
            'optic_neuritis': 'التهاب العصب البصري',
            'crohns_disease': 'داء كرون',
            'guillain_barre_syndrome': 'متلازمة غيلان باريه',
            'bleeding_peptic_ulcer': 'قرحة هضمية نازفة',
            'gingivitis': 'التهاب اللثة',
            'chronic_sinusitis': 'التهاب الجيوب الأنفية المزمن',
            'severe_hypertension': 'ارتفاع ضغط الدم الشديد',
            'long_covid': 'كوفيد طويل الأمد',
            'severe_seasonal_allergy': 'حساسية موسمية شديدة',


            // أوصاف الأمراض الجديدة
            'allergy_desc': 'تفاعل فرط الحساسية تجاه مواد غير ضارة عادة',
            'allergy_treatment': 'مضادات الهيستامين، تجنب مسببات الحساسية، العلاج المناعي',
            'allergy_prevention': 'تجنب مسببات الحساسية المعروفة، الحفاظ على نظافة البيئة',

            'rheumatoid_arthritis_desc': 'اضطراب مناعي ذاتي مزمن يؤثر على المفاصل',
            'rheumatoid_arthritis_treatment': 'أدوية مضادة للالتهاب، علاج طبيعي، أدوية معدلة للمرض',
            'rheumatoid_arthritis_prevention': 'لا يوجد وقاية معروفة، العلاج المبكر مهم',

            'type_2_diabetes_desc': 'اضطراب أيضي مع مقاومة للأنسولين',
            'type_2_diabetes_treatment': 'أدوية فموية، أنسولين، تغييرات في نمط الحياة',
            'type_2_diabetes_prevention': 'نظام غذائي صحي، تمارين منتظمة، إدارة الوزن',

            'depression_desc': 'اضطراب مزاجي يسبب حزناً مستمراً',
            'depression_treatment': 'علاج نفسي، مضادات اكتئاب، تغييرات في نمط الحياة',
            'depression_prevention': 'إدارة الإجهاد، دعم اجتماعي، نمط حياة صحي',

            'otitis_media_desc': 'عدوى الأذن الوسطى، شائعة لدى الأطفال',
            'otitis_media_treatment': 'مضادات حيوية، مسكنات للألم، قطرات أذن',
            'otitis_media_prevention': 'تجنب التدخين، ممارسة النظافة الجيدة، التطعيمات',

            'parkinsons_disease_desc': 'اضطراب تدريجي في الجهاز العصبي',
            'parkinsons_disease_treatment': 'أدوية، علاج طبيعي، خيارات جراحية',
            'parkinsons_disease_prevention': 'لا يوجد وقاية معروفة، التشخيص المبكر مفيد',

            'irritable_bowel_syndrome_desc': 'اضطراب يؤثر على الأمعاء الغليظة',
            'irritable_bowel_syndrome_treatment': 'تغييرات غذائية، إدارة الإجهاد، أدوية',
            'irritable_bowel_syndrome_prevention': 'إدارة الإجهاد، تحديد الأطعمة المحفزة',

            'cluster_headache_desc': 'صداع شديد يحدث في أنماط دورية',
            'cluster_headache_treatment': 'علاج بالأكسجين، تريبتانات، أدوية وقائية',
            'cluster_headache_prevention': 'تجنب المحفزات، الحفاظ على جدول نوم منتظم',

            'hepatitis_a_desc': 'التهاب الكبد الناجم عن فيروس التهاب الكبد أ',
            'hepatitis_a_treatment': 'راحة، ترطيب، تجنب الكحول',
            'hepatitis_a_prevention': 'تطعيم، نظافة جيدة، ممارسات غذائية آمنة',

            'lupus_desc': 'مرض مناعي ذاتي يؤثر على أعضاء متعددة',
            'lupus_treatment': 'أدوية مضادة للالتهاب، مثبطات المناعة، تغييرات في نمط الحياة',
            'lupus_prevention': 'حماية من الشمس، فحوصات طبية منتظمة',

            'multiple_sclerosis_desc': 'مرض عصبي يؤثر على الدماغ والنخاع الشوكي',
            'multiple_sclerosis_treatment': 'علاجات معدلة للمرض، إدارة الأعراض',
            'multiple_sclerosis_prevention': 'لا يوجد وقاية معروفة، فيتامين د قد يساعد',

            'gout_desc': 'شكل من التهاب المفاصل مع ألم شديد مفاجئ',
            'gout_treatment': 'مضادات التهاب غير ستيرويدية، كولشيسين، كورتيكوستيرويدات',
            'gout_prevention': 'نظام غذائي قليل البيورين، ترطيب، إدارة الوزن',

            'hyperthyroidism_desc': 'فرط نشاط الغدة الدرقية',
            'hyperthyroidism_treatment': 'أدوية مضادة للغدة الدرقية، يود مشع، جراحة',
            'hyperthyroidism_prevention': 'فحوصات درقية منتظمة، الاعتدال في اليود',

            'meningitis_desc': 'التهاب أغشية الدماغ والنخاع الشوكي',
            'meningitis_treatment': 'مضادات حيوية، مضادات فيروسات، رعاية داعمة',
            'meningitis_prevention': 'تطعيمات، نظافة جيدة، تجنب الاتصال الوثيق',

            'acute_kidney_failure_desc': 'فقدان مفاجئ لوظيفة الكلى',
            'acute_kidney_failure_treatment': 'علاج السبب الأساسي، غسيل كلوي، أدوية',
            'acute_kidney_failure_prevention': 'البقاء رطباً، إدارة ضغط الدم، تجنب الأدوية السامة للكلى',

            'lyme_disease_desc': 'عدوى بكتيرية من لدغات القراد',
            'lyme_disease_treatment': 'مضادات حيوية، العلاج المبكر حاسم',
            'lyme_disease_prevention': 'تجنب القراد، ملابس واقية، طارد للحشرات',

            'bells_palsy_desc': 'شلل مؤقت في الوجه',
            'bells_palsy_treatment': 'كورتيكوستيرويدات، حماية العين، علاج طبيعي',
            'bells_palsy_prevention': 'إدارة الإجهاد، الحفاظ على مناعة جيدة',

            'raynauds_syndrome_desc': 'اضطراب في الأوعية الدموية يؤثر على الأطراف',
            'raynauds_syndrome_treatment': 'موسعات الأوعية، تجنب البرد، إدارة الإجهاد',
            'raynauds_syndrome_prevention': 'الاحتفاظ بالدفء، تجنب التبغ، إدارة الإجهاد',

            'acute_pancreatitis_desc': 'التهاب مفاجئ في البنكرياس',
            'acute_pancreatitis_treatment': 'صيام، سوائل وريدية، إدارة الألم',
            'acute_pancreatitis_prevention': 'تحديد الكحول، نظام غذائي صحي، إدارة حصوات المرارة',

            'endometriosis_desc': 'أنسجة رحمية تنمو خارج الرحم',
            'endometriosis_treatment': 'مسكنات ألم، علاج هرموني، جراحة',
            'endometriosis_prevention': 'لا يوجد وقاية معروفة، التشخيص المبكر مهم',

            'autoimmune_hepatitis_desc': 'التهاب الكبد الناتج عن هجوم الجهاز المناعي',
            'autoimmune_hepatitis_treatment': 'مثبطات المناعة، كورتيكوستيرويدات',
            'autoimmune_hepatitis_prevention': 'مراقبة منتظمة، تجنب سموم الكبد',

            'optic_neuritis_desc': 'التهاب العصب البصري',
            'optic_neuritis_treatment': 'كورتيكوستيرويدات، علاج بصري',
            'optic_neuritis_prevention': 'إدارة الحالات الأساسية',

            'crohns_disease_desc': 'مرض التهاب الأمعاء المزمن',
            'crohns_disease_treatment': 'أدوية مضادة للالتهاب، مثبطات المناعة، جراحة',
            'crohns_disease_prevention': 'لا يوجد وقاية معروفة، إدارة النظام الغذائي تساعد',

            'guillain_barre_syndrome_desc': 'اضطراب عصبي مناعي ذاتي نادر',
            'guillain_barre_syndrome_treatment': 'فصادة البلازما، الغلوبولين المناعي الوريدي، رعاية داعمة',
            'guillain_barre_syndrome_prevention': 'لا يوجد وقاية معروفة، علاج العدوى فوراً',

            'bleeding_peptic_ulcer_desc': 'قرحة مفتوحة في المعدة أو الأمعاء مع نزيف',
            'bleeding_peptic_ulcer_treatment': 'تنظير داخلي، أدوية، نقل دم',
            'bleeding_peptic_ulcer_prevention': 'تجنب مضادات الالتهاب غير الستيرويدية، إدارة الإجهاد، علاج بكتيريا الملوية البوابية',

            'gingivitis_desc': 'التهاب اللثة',
            'gingivitis_treatment': 'تنظيف احترافي، تحسين نظافة الفم',
            'gingivitis_prevention': 'تنظيف الأسنان بانتظام، استخدام الخيط، فحوصات أسنان منتظمة',

            'chronic_sinusitis_desc': 'التهاب الجيوب الأنفية طويل الأمد',
            'chronic_sinusitis_treatment': 'غسل الأنف، كورتيكوستيرويدات، مضادات حيوية',
            'chronic_sinusitis_prevention': 'تجنب مسببات الحساسية، إدارة الحساسية، البقاء رطباً',

            'severe_hypertension_desc': 'ارتفاع خطير في ضغط الدم',
            'severe_hypertension_treatment': 'أدوية طوارئ، دخول المستشفى',
            'severe_hypertension_prevention': 'مراقبة منتظمة، الالتزام بالأدوية، تغييرات في نمط الحياة',

            'long_covid_desc': 'أعراض مستمرة بعد عدوى كوفيد-19',
            'long_covid_treatment': 'إدارة الأعراض، تأهيل، رعاية داعمة',
            'long_covid_prevention': 'تطعيم كوفيد-19، علاج مبكر',

            'severe_seasonal_allergy_desc': 'تفاعل تحسسي شديد تجاه مسببات الحساسية الموسمية',
            'severe_seasonal_allergy_treatment': 'حقن حساسية، أدوية، تجنب مسببات الحساسية',
            'severe_seasonal_allergy_prevention': 'مراقبة معدلات حبوب اللقاح، إبقاء النوافذ مغلقة، أجهزة تنقية الهواء',


            'api_disease_desc': 'معلومات الحالة الطبية من قواعد البيانات الصحية العالمية',
            'api_treatment': 'استشر أخصائي الرعاية الصحية للتشخيص والعلاج المناسبين',

            'searchError': 'فشل البحث. يرجى المحاولة مرة أخرى.',
            'viewAllDiseases': 'عرض جميع الأمراض',
            'noResultsFor': 'لم يتم العثور على نتائج لـ',
            'tryDifferentKeywords': 'جرب كلمات مختلفة أو تحقق من التهجئة',
            'foundResults': 'تم العثور على',
            'resultsFor': 'نتيجة لـ',
            'browseAllDiseases': 'تصفح جميع الأمراض',
            'apiDatabase': 'قاعدة البيانات الطبية'
        }
    },

    init() {
        const savedLang = localStorage.getItem('language');
        if (savedLang) {
            this.currentLanguage = savedLang;
        }
        this.applyLanguage();
    },

    toggle() {
        this.currentLanguage = this.currentLanguage === 'en' ? 'ar' : 'en';
        localStorage.setItem('language', this.currentLanguage);
        this.applyLanguage();

        loadDiseases();
    },

    applyLanguage() {
        document.body.classList.toggle('arabic', this.currentLanguage === 'ar');
        document.body.dir = this.currentLanguage === 'ar' ? 'rtl' : 'ltr';

        const translateBtn = document.querySelector('.translate-btn .language-text');
        if (translateBtn) {
            translateBtn.textContent = this.currentLanguage === 'en' ? 'العربية' : 'English';
        }

        this.updateAllTexts();
    },

    updateAllTexts() {
        const elements = document.querySelectorAll('[data-key]');
        elements.forEach(element => {
            const key = element.getAttribute('data-key');
            if (this.translations[this.currentLanguage][key]) {
                element.textContent = this.translations[this.currentLanguage][key];
            }
        });

        const placeholders = {
            'searchInput': 'searchDiseases',
            'loginEmail': 'emailAddress',
            'loginPassword': 'password',
            'fullName': 'fullName',
            'registerEmail': 'emailAddress',
            'phone': 'phoneNumber',
            'registerPassword': 'password',
            'confirmPassword': 'confirmPassword',
            'contactName': 'fullName',
            'contactEmail': 'emailAddress',
            'contactSubject': 'selectSubject',
            'contactMessage': 'message'
        };

        Object.entries(placeholders).forEach(([id, key]) => {
            const element = document.getElementById(id);
            if (element && this.translations[this.currentLanguage][key]) {
                element.placeholder = this.translations[this.currentLanguage][key];
            }
        });

        const subjectSelect = document.getElementById('contactSubject');
        if (subjectSelect) {
            const options = subjectSelect.options;
            if (options[1]) options[1].text = this.translations[this.currentLanguage]['medicalConsultation'];
            if (options[2]) options[2].text = this.translations[this.currentLanguage]['technicalSupport'];
            if (options[3]) options[3].text = this.translations[this.currentLanguage]['feedback'];
            if (options[4]) options[4].text = this.translations[this.currentLanguage]['other'];
        }
        updateSymptomsTranslation();
    },

    get(key) {
        return this.translations[this.currentLanguage][key] || key;
    }
};
// عند فتح الموقع أو عمل Reload — استعادة جلسة المستخدم
(function restoreUserSession() {
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');

    if (savedUser && savedToken) {
        AppState.currentUser = JSON.parse(savedUser);
        AppState.isLoggedIn = true;

        // //console.log("User session restored:", AppState.currentUser);
    }

    // بعد الاستعادة → حدّث الواجهة
    if (typeof updateNavigation === 'function') {
        updateNavigation();
    }
})();

class MedicalAPIService {
    constructor() {
        this.cache = new Map(); // كاش البحث المحلي
        this.apiCache = new Map(); // كاش نتائج API
        this.lastAPICall = null; // آخر طلب API لتجنب التكرار
        this.stats = {
            totalSearches: 0,
            cacheHits: 0,
            apiCalls: 0,
            enrichedDiseases: 0,
            popularQueries: {}
        };

        // ربط الدوال بـ this لتجنب مشاكل السياق
        this.checkSynonyms = this.checkSynonyms.bind(this);
        this.mapAPIToLocalStructure = this.mapAPIToLocalStructure.bind(this);
        this.updateTranslationFromAPI = this.updateTranslationFromAPI.bind(this);
        this.mergeResults = this.mergeResults.bind(this);
        this.extractSymptoms = this.extractSymptoms.bind(this);
        this.searchInExtendedData = this.searchInExtendedData.bind(this);
        this.searchInAPI = this.searchInAPI.bind(this);
        this.getFallbackResults = this.getFallbackResults.bind(this);
    }

    // ==================== الطرق الرئيسية ====================

    /**
     * البحث عن الأمراض (الهجين - محلي + API)
     * @param {string} query - نص البحث
     * @returns {Promise<Array>} مصفوفة الأمراض
     */
    async searchDiseases(query) {

        const normalizedQuery = query.trim().toLowerCase();

        // تحديث الإحصائيات
        this.stats.totalSearches++;
        this.stats.popularQueries[normalizedQuery] =
            (this.stats.popularQueries[normalizedQuery] || 0) + 1;

        // 1. التحقق من الكاش المحلي أولاً
        if (this.cache.has(normalizedQuery)) {
            this.stats.cacheHits++;

            return this.cache.get(normalizedQuery);
        }

        // 2. البحث المحلي الموسع

        const localResults = this.searchInExtendedData(normalizedQuery);

        // 3. إذا كانت النتائج المحلية كافية (3 نتائج أو أكثر)
        if (localResults.length >= 3) {
            this.cache.set(normalizedQuery, localResults);

            return localResults;
        }

        // 4. إذا كانت النتائج المحلية قليلة، استكمل بـ API

        const apiResults = await this.searchInAPI(normalizedQuery);

        // 5. دمج النتائج
        const combinedResults = this.mergeResults(localResults, apiResults);

        // 6. تخزين في الكاش
        this.cache.set(normalizedQuery, combinedResults);


        return combinedResults;
    }

    /**
     * البحث في البيانات المحلية الموسعة
     * @param {string} query - نص البحث
     * @returns {Array} نتائج البحث المحلي
     */
    searchInExtendedData(query) {
        const searchTerm = query.toLowerCase();
        const allDiseases = AppState.diseases;

        // استخدام arrow function في filter للاحتفاظ بـ this
        const results = allDiseases.filter(disease => {
            const name = Translation.get(disease.name_key).toLowerCase();
            const symptoms = disease.symptoms.map(s => Translation.get(s)).join(' ').toLowerCase();
            const desc = Translation.get(disease.description_key).toLowerCase();
            const treatment = Translation.get(disease.treatment_key).toLowerCase();

            return name.includes(searchTerm) ||
                symptoms.includes(searchTerm) ||
                desc.includes(searchTerm) ||
                treatment.includes(searchTerm) ||
                this.checkSynonyms(searchTerm, disease);
        });

        // إضافة مصدر البيانات ونسبة التطابق
        return results.map(disease => ({
            ...disease,
            source: 'Local Database',
            matchPercentage: this.calculateMatchPercentage(searchTerm, disease),
            priority: 1
        }));
    }

    /**
     * البحث في المرادفات
     * @param {string} searchTerm - مصطلح البحث
     * @param {Object} disease - كائن المرض
     * @returns {boolean} true إذا كان هناك مرادف
     */
    checkSynonyms(searchTerm, disease) {
        const synonyms = {
            'en': {
                'fever': ['fever', 'temperature', 'hot'],
                'headache': ['headache', 'head pain', 'migraine'],
                'cough': ['cough', 'coughing'],
                'asthma': ['asthma', 'breathing problem'],
                'diabetes': ['diabetes', 'sugar disease'],
                'blood pressure': ['hypertension', 'high blood pressure'],
                'joint': ['arthritis', 'joint pain'],
                'fatigue': ['fatigue', 'tiredness', 'exhaustion'],
                'nausea': ['nausea', 'sick', 'queasy'],
                'vomiting': ['vomiting', 'throwing up', 'puking']
            },
            'ar': {
                'حرارة': ['حرارة', 'سخونة', 'حمى'],
                'صداع': ['صداع', 'ألم رأس', 'شقيقة'],
                'سعال': ['سعال', 'كحة'],
                'ربو': ['ربو', 'ضيق تنفس'],
                'سكري': ['سكري', 'مرض السكر'],
                'ضغط': ['ضغط', 'ضغط دم'],
                'مفاصل': ['مفاصل', 'روماتيزم'],
                'إرهاق': ['إرهاق', 'تعب', 'إنهاك'],
                'غثيان': ['غثيان', 'دوخة', 'تقزز'],
                'قيء': ['قيء', 'تقيؤ', 'ترجيع']
            }
        };

        const currentLang = Translation.currentLanguage;

        if (synonyms[currentLang]) {
            for (const [key, words] of Object.entries(synonyms[currentLang])) {
                if (words.includes(searchTerm)) {
                    const name = Translation.get(disease.name_key).toLowerCase();
                    const symptoms = disease.symptoms.map(s => Translation.get(s)).join(' ').toLowerCase();
                    return name.includes(key) || symptoms.includes(key);
                }
            }
        }

        return false;
    }

    /**
     * البحث في API الحقيقي
     * @param {string} query - نص البحث
     * @returns {Promise<Array>} نتائج API
     */
    async searchInAPI(query) {
        // التحقق من كاش API
        if (this.apiCache.has(query)) {

            return this.apiCache.get(query);
        }

        // منع طلبات API كثيرة (rate limiting)
        const now = Date.now();
        if (this.lastAPICall && (now - this.lastAPICall) < 1500) {

            return [];
        }

        try {
            this.lastAPICall = now;
            this.stats.apiCalls++;

            const response = await fetch(`${base_url}/api/diseases/search?q=${encodeURIComponent(query)}`, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                }
            });

            if (!response.ok) {
                console.warn(`⚠️ API responded with ${response.status}`);
                return [];
            }

            const data = await response.json();

            // تحويل بيانات API إلى الهيكل الموحد
            const apiDiseases = this.mapAPIToLocalStructure(data);

            // تخزين في كاش API
            this.apiCache.set(query, apiDiseases);



            // إثراء البيانات المحلية بالأمراض الجديدة
            this.enrichLocalDatabase(apiDiseases);

            return apiDiseases;

        } catch (error) {
            showNotification("❌ API search error:" + error, 'error');
            return [];
        }
    }

    // ==================== الدوال المساعدة ====================

    /**
     * تحويل بيانات API إلى الهيكل المحلي
     * @param {Object|Array} apiData - البيانات القادمة من API
     * @returns {Array} مصفوفة الأمراض بالهيكل الموحد
     */
    mapAPIToLocalStructure(apiData) {
        try {


            // تحويل API response إلى مصفوفة
            let diseasesArray = [];

            if (Array.isArray(apiData)) {
                diseasesArray = apiData;
            } else if (apiData.data && Array.isArray(apiData.data)) {
                diseasesArray = apiData.data;
            } else if (apiData.results && Array.isArray(apiData.results)) {
                diseasesArray = apiData.results;
            } else if (apiData.diseases && Array.isArray(apiData.diseases)) {
                diseasesArray = apiData.diseases;
            } else {
                console.warn('Unknown API response structure:', apiData);
                return [];
            }



            // تحويل كل مرض إلى الهيكل الموحد
            const mappedDiseases = diseasesArray.map((item, index) => {
                try {
                    const disease = item.disease || item;
                    const diseaseId = disease.id || `api_${Date.now()}_${index}`;
                    const nameKey = this.generateDiseaseKey(disease, index);

                    // تحديث الترجمة
                    this.updateTranslationFromAPI(disease, nameKey);

                    // استخراج الأعراض
                    const symptoms = this.extractSymptoms(disease);

                    // حساب نسبة التطابق
                    const matchPercentage = item.match_percentage ||
                        item.match_percent ||
                        item.probability ||
                        item.score ||
                        this.calculateAPIMatchScore(disease);

                    return {
                        id: diseaseId,
                        name_key: nameKey,
                        name: disease.name_en || disease.name || Translation.get(nameKey) || nameKey,
                        description_key: disease.description_en ? `${nameKey}_desc` : 'api_disease_desc',
                        treatment_key: disease.treatment_en ? `${nameKey}_treatment` : 'api_treatment',
                        symptoms: symptoms,
                        matchPercentage: Math.min(100, Math.max(0, matchPercentage)),
                        source: 'API Database',
                        apiData: disease,
                        category: disease.category || disease.type || 'General',
                        severity: disease.severity || disease.risk_level || 'Medium',
                        priority: 2
                    };
                } catch (error) {
                    console.error(`Error mapping disease ${index}:`, error);
                    return null;
                }
            }).filter(disease => disease !== null);


            this.stats.enrichedDiseases += mappedDiseases.length;

            return mappedDiseases;

        } catch (error) {
            console.error('Error in mapAPIToLocalStructure:', error);
            return [];
        }
    }

    /**
     * إنشاء مفتاح فريد للمرض
     * @param {Object} disease - كائن المرض
     * @param {number} index - الفهرس
     * @returns {string} المفتاح
     */
    generateDiseaseKey(disease, index) {
        if (disease.name_en) {
            return disease.name_en
                .toLowerCase()
                .replace(/[^a-z0-9_\s]/g, '')
                .replace(/\s+/g, '_')
                .replace(/_+/g, '_')
                .replace(/^_+|_+$/g, '');
        }

        if (disease.name) {
            return disease.name
                .toLowerCase()
                .replace(/[^a-z0-9_\s]/g, '')
                .replace(/\s+/g, '_')
                .replace(/_+/g, '_')
                .replace(/^_+|_+$/g, '');
        }

        return `api_disease_${index}`;
    }

    /**
     * تحديث نظام الترجمة ببيانات API الجديدة
     * @param {Object} disease - كائن المرض
     * @param {string} nameKey - مفتاح المرض
     */
    updateTranslationFromAPI(disease, nameKey) {
        try {
            const existsInEnglish = Translation.translations.en[nameKey];
            const existsInArabic = Translation.translations.ar[nameKey];

            if (!existsInEnglish || !existsInArabic) {
                // //console.log(`📚 Adding/Updating translation for: ${nameKey}`);

                // اسم المرض
                if (disease.name_en) {
                    Translation.translations.en[nameKey] = disease.name_en;
                } else if (disease.name) {
                    Translation.translations.en[nameKey] = disease.name;
                }

                if (disease.name_ar) {
                    Translation.translations.ar[nameKey] = disease.name_ar;
                } else if (Translation.translations.en[nameKey]) {
                    Translation.translations.ar[nameKey] = Translation.translations.en[nameKey];
                }

                // الوصف
                if (disease.description_en) {
                    Translation.translations.en[`${nameKey}_desc`] = disease.description_en;
                }

                if (disease.description_ar) {
                    Translation.translations.ar[`${nameKey}_desc`] = disease.description_ar;
                } else if (disease.description_en) {
                    Translation.translations.ar[`${nameKey}_desc`] = disease.description_en;
                }

                // العلاج
                if (disease.treatment_en) {
                    Translation.translations.en[`${nameKey}_treatment`] = disease.treatment_en;
                }

                if (disease.treatment_ar) {
                    Translation.translations.ar[`${nameKey}_treatment`] = disease.treatment_ar;
                } else if (disease.treatment_en) {
                    Translation.translations.ar[`${nameKey}_treatment`] = disease.treatment_en;
                }

                // حفظ الترجمة المحدثة
                localStorage.setItem('translations', JSON.stringify(Translation.translations));

                //console.log(`✅ Translation updated for: ${nameKey}`);
            }
        } catch (error) {
            console.error('Error updating translation:', error);
        }
    }

    /**
     * دمج النتائج المحلية ونتائج API
     * @param {Array} localResults - النتائج المحلية
     * @param {Array} apiResults - نتائج API
     * @returns {Array} النتائج المدمجة
     */
    mergeResults(localResults, apiResults) {


        if (!apiResults || apiResults.length === 0) {
            return localResults;
        }

        const mergedMap = new Map();

        // إضافة النتائج المحلية
        localResults.forEach(disease => {
            if (disease.name_key) {
                mergedMap.set(disease.name_key, {
                    ...disease,
                    priority: 1
                });
            }
        });

        // إضافة نتائج API مع تجنب التكرار
        apiResults.forEach(apiDisease => {
            if (!apiDisease.name_key) return;

            const existingDisease = mergedMap.get(apiDisease.name_key);

            if (existingDisease) {
                // تحديث المرض الموجود
                mergedMap.set(apiDisease.name_key, {
                    ...existingDisease,
                    symptoms: [...new Set([...existingDisease.symptoms, ...apiDisease.symptoms])],
                    matchPercentage: Math.max(existingDisease.matchPercentage, apiDisease.matchPercentage || 0),
                    apiData: apiDisease.apiData,
                    enriched: true
                });
            } else {
                // مرض جديد من API
                mergedMap.set(apiDisease.name_key, {
                    ...apiDisease,
                    priority: 2
                });
            }
        });

        // تحويل وترتيب
        const mergedArray = Array.from(mergedMap.values())
            .sort((a, b) => {
                if (a.priority !== b.priority) {
                    return a.priority - b.priority;
                }
                return (b.matchPercentage || 0) - (a.matchPercentage || 0);
            })
            .map(({ priority, ...rest }) => rest);

        return mergedArray;
    }

    /**
     * استخراج الأعراض من بيانات المرض
     * @param {Object} disease - كائن المرض
     * @returns {Array} مصفوفة الأعراض
     */
    extractSymptoms(disease) {
        try {
            let symptoms = [];

            if (Array.isArray(disease.symptoms)) {
                symptoms = disease.symptoms;
            } else if (typeof disease.symptoms === 'string') {
                symptoms = disease.symptoms.split(/[,،]/)
                    .map(s => s.trim())
                    .filter(s => s.length > 0)
                    .map(s => s.toLowerCase().replace(/ /g, '_'));
            } else if (disease.symptom_list) {
                if (Array.isArray(disease.symptom_list)) {
                    symptoms = disease.symptom_list;
                } else if (typeof disease.symptom_list === 'string') {
                    symptoms = disease.symptom_list.split(/[,،]/)
                        .map(s => s.trim())
                        .filter(s => s.length > 0)
                        .map(s => s.toLowerCase().replace(/ /g, '_'));
                }
            } else if (disease.symptoms_en) {
                if (Array.isArray(disease.symptoms_en)) {
                    symptoms = disease.symptoms_en;
                } else if (typeof disease.symptoms_en === 'string') {
                    symptoms = disease.symptoms_en.split(/[,،]/)
                        .map(s => s.trim())
                        .filter(s => s.length > 0)
                        .map(s => s.toLowerCase().replace(/ /g, '_'));
                }
            }

            symptoms = [...new Set(symptoms.filter(s => s && s.length > 0))];

            if (symptoms.length === 0 && disease.name) {
                symptoms = ['general_symptoms', 'requires_medical_attention'];
            }

            return symptoms;

        } catch (error) {
            console.error('Error extracting symptoms:', error);
            return ['symptoms_not_specified'];
        }
    }

    /**
     * إثراء قاعدة البيانات المحلية
     * @param {Array} apiDiseases - أمراض من API
     */
    enrichLocalDatabase(apiDiseases) {
        try {
            let addedCount = 0;

            apiDiseases.forEach(apiDisease => {
                const exists = AppState.diseases.some(localDisease =>
                    localDisease.name_key === apiDisease.name_key
                );

                if (!exists) {
                    AppState.diseases.push({
                        id: AppState.diseases.length + 1,
                        name_key: apiDisease.name_key,
                        symptoms: apiDisease.symptoms,
                        description_key: apiDisease.description_key,
                        treatment_key: apiDisease.treatment_key,
                        source: 'API Enriched'
                    });
                    addedCount++;
                }
            });

            if (addedCount > 0) {

                localStorage.setItem('enrichedDiseases', JSON.stringify(AppState.diseases));
            }

        } catch (error) {
            console.error('Error enriching local database:', error);
        }
    }

    // ==================== دوال الحساب ====================

    /**
     * حساب نسبة التطابق للبحث المحلي
     * @param {string} searchTerm - مصطلح البحث
     * @param {Object} disease - كائن المرض
     * @returns {number} نسبة التطابق
     */
    calculateMatchPercentage(searchTerm, disease) {
        let score = 0;
        const maxScore = 4;

        const name = Translation.get(disease.name_key).toLowerCase();
        const symptoms = disease.symptoms.map(s => Translation.get(s)).join(' ').toLowerCase();
        const desc = Translation.get(disease.description_key).toLowerCase();
        const treatment = Translation.get(disease.treatment_key).toLowerCase();

        if (name.includes(searchTerm)) score++;
        if (symptoms.includes(searchTerm)) score++;
        if (desc.includes(searchTerm)) score++;
        if (treatment.includes(searchTerm)) score++;

        if (this.checkSynonyms(searchTerm, disease)) score++;

        return Math.round((score / maxScore) * 100);
    }

    /**
     * حساب درجة التطابق لنتائج API
     * @param {Object} disease - كائن المرض
     * @returns {number} الدرجة
     */
    calculateAPIMatchScore(disease) {
        let score = 0;

        if (disease.name) score += 20;
        if (disease.description_en || disease.description_ar) score += 20;
        if (disease.treatment_en || disease.treatment_ar) score += 20;
        if (disease.symptoms && disease.symptoms.length > 0) score += 20;
        if (disease.category) score += 10;
        if (disease.severity) score += 10;

        return Math.min(100, score);
    }

    // ==================== دوال الخدمات الإضافية ====================

    /**
     * النتائج الافتراضية عند فشل البحث
     * @param {string} query - نص البحث
     * @returns {Array} نتائج افتراضية
     */
    getFallbackResults(query) {
        return [{
            id: 'fallback_' + Date.now(),
            name: `Search: ${query}`,
            name_key: 'custom_search',
            description_key: 'api_disease_desc',
            treatment_key: 'api_treatment',
            symptoms: ['search_result', 'information_available'],
            matchPercentage: 10,
            source: 'System',
            category: 'General',
            severity: 'Low'
        }];
    }

    /**
     * تصفية النتائج حسب معايير
     * @param {Array} results - النتائج
     * @param {Object} filters - الفلاتر
     * @returns {Array} النتائج المصفاة
     */
    filterResults(results, filters = {}) {
        return results.filter(disease => {
            if (filters.minMatch && disease.matchPercentage < filters.minMatch) {
                return false;
            }

            if (filters.source && disease.source !== filters.source) {
                return false;
            }

            if (filters.category && disease.category !== filters.category) {
                return false;
            }

            if (filters.severity && disease.severity !== filters.severity) {
                return false;
            }

            if (filters.requiredSymptoms && Array.isArray(filters.requiredSymptoms)) {
                const hasAllSymptoms = filters.requiredSymptoms.every(symptom =>
                    disease.symptoms.includes(symptom)
                );
                if (!hasAllSymptoms) return false;
            }

            if (filters.excludeSymptoms && Array.isArray(filters.excludeSymptoms)) {
                const hasExcluded = filters.excludeSymptoms.some(symptom =>
                    disease.symptoms.includes(symptom)
                );
                if (hasExcluded) return false;
            }

            return true;
        });
    }

    /**
     * الحصول على الإحصائيات
     * @returns {Object} الإحصائيات
     */
    getStatistics() {
        const hitRate = this.stats.totalSearches > 0
            ? ((this.stats.cacheHits / this.stats.totalSearches) * 100).toFixed(2)
            : 0;

        return {
            ...this.stats,
            cacheSize: this.cache.size,
            apiCacheSize: this.apiCache.size,
            cacheHitRate: `${hitRate}%`,
            lastAPICall: this.lastAPICall ? new Date(this.lastAPICall).toLocaleTimeString() : 'Never',
            localDatabaseSize: AppState.diseases.length,
            translationEntries: {
                en: Object.keys(Translation.translations.en).length,
                ar: Object.keys(Translation.translations.ar).length
            }
        };
    }

    /**
     * الحصول على الأمراض الأكثر بحثاً
     * @param {number} limit - الحد الأقصى
     * @returns {Array} الأمراض الشائعة
     */
    getPopularSearches(limit = 10) {
        return Object.entries(this.stats.popularQueries)
            .sort(([, a], [, b]) => b - a)
            .slice(0, limit)
            .map(([query, count]) => ({ query, count }));
    }

    /**
     * مسح التخزين المؤقت
     * @param {string} type - نوع الكاش ('all', 'local', 'api')
     * @returns {Object} الإحصائيات بعد المسح
     */
    clearCache(type = 'all') {
        if (type === 'all' || type === 'local') {
            this.cache.clear();
            //console.log('🧹 Local cache cleared');
        }

        if (type === 'all' || type === 'api') {
            this.apiCache.clear();
            //console.log('🧹 API cache cleared');
        }

        return this.getStatistics();
    }

    /**
     * إعادة تعيين الإحصائيات
     */
    resetStats() {
        this.stats = {
            totalSearches: 0,
            cacheHits: 0,
            apiCalls: 0,
            enrichedDiseases: 0,
            popularQueries: {}
        };
        //console.log('🔄 Statistics reset');
    }

    /**
     * تصدير البيانات لنسخ احتياطي
     * @returns {Object} جميع البيانات
     */
    exportData() {
        return {
            cache: Array.from(this.cache.entries()),
            apiCache: Array.from(this.apiCache.entries()),
            stats: this.stats,
            localDiseases: AppState.diseases,
            translations: Translation.translations,
            exportDate: new Date().toISOString()
        };
    }

    /**
     * استيراد البيانات من نسخة احتياطية
     * @param {Object} data - البيانات
     */
    importData(data) {
        try {
            if (data.cache) {
                this.cache = new Map(data.cache);
            }
            if (data.apiCache) {
                this.apiCache = new Map(data.apiCache);
            }
            if (data.stats) {
                this.stats = data.stats;
            }
            if (data.localDiseases) {
                AppState.diseases = data.localDiseases;
            }
            if (data.translations) {
                Translation.translations = data.translations;
                Translation.updateAllTexts();
            }

            //console.log('📥 Data imported successfully');
        } catch (error) {
            console.error('Error importing data:', error);
        }
    }
}

// إنشاء نسخة وحيدة من الخدمة (Singleton)
const medicalAPI = new MedicalAPIService();

// دالة للبحث المتقدم مع الفلاتر
async function advancedDiseaseSearch(query, filters = {}) {


    // البحث الأساسي
    const results = await medicalAPI.searchDiseases(query);

    // تطبيق الفلاتر إذا كانت موجودة
    if (Object.keys(filters).length > 0) {
        return medicalAPI.filterResults(results, filters);
    }

    return results;
}

// 1. البحث البسيط
medicalAPI.searchDiseases('headache')
    .then(results =>
        console.log(results));

// 2. البحث المتقدم مع فلاتر
advancedDiseaseSearch('fever', {
    minMatch: 50,
    source: 'API Database',
    severity: 'High'
});

// 3. الحصول على إحصائيات
const stats = medicalAPI.getStatistics();

// 4. مسح الكاش
medicalAPI.clearCache('all');

// 5. تصدير البيانات
const backup = medicalAPI.exportData();
localStorage.setItem('medicalAPI_backup', JSON.stringify(backup));



// دالة للحصول على أمراض مشابهة
async function getSimilarDiseases(diseaseName, limit = 5) {
    const disease = AppState.diseases.find(d => d.name_key === diseaseName);

    if (!disease) {
        console.warn(`Disease "${diseaseName}" not found`);
        return [];
    }

    // البحث باستخدام أعراض المرض
    const symptomQuery = disease.symptoms.slice(0, 3).join(' ');
    const results = await medicalAPI.searchDiseases(symptomQuery);

    // إزالة المرض نفسه من النتائج
    const similar = results.filter(d => d.name_key !== diseaseName)
        .slice(0, limit);

    //console.log(`🔗 Found ${similar.length} similar diseases to "${diseaseName}"`);
    return similar;
}

// دالة لتحديث قاعدة البيانات المحلية من API
async function refreshLocalDatabase() {
    //console.log('🔄 Refreshing local database from API...');

    // الحصول على الأمراض الشائعة
    const popularSearches = medicalAPI.getPopularSearches(5);

    const allDiseases = [];

    // البحث عن كل مصطلح شائع
    for (const search of popularSearches) {
        const results = await medicalAPI.searchInAPI(search.query);
        allDiseases.push(...results);

        // تأخير بسيط بين الطلبات
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    //console.log(`📥 Refreshed with ${allDiseases.length} diseases from API`);
    return allDiseases;
}

// دالة للبحث في الأعراض فقط
async function searchBySymptoms(symptomsArray) {
    const query = symptomsArray.join(' ');
    //console.log(`🤒 Searching by symptoms: ${query}`);

    const results = await medicalAPI.searchDiseases(query);

    // ترتيب حسب عدد الأعراض المطابقة
    const scoredResults = results.map(disease => {
        const matchingSymptoms = disease.symptoms.filter(symptom =>
            symptomsArray.includes(symptom)
        ).length;

        const symptomMatchPercent = symptomsArray.length > 0
            ? (matchingSymptoms / symptomsArray.length) * 100
            : 0;

        return {
            ...disease,
            symptomMatchPercent: Math.round(symptomMatchPercent),
            matchingSymptomsCount: matchingSymptoms
        };
    });

    // الترتيب حسب تطابق الأعراض ثم نسبة التطابق العامة
    scoredResults.sort((a, b) => {
        if (b.symptomMatchPercent !== a.symptomMatchPercent) {
            return b.symptomMatchPercent - a.symptomMatchPercent;
        }
        return (b.matchPercentage || 0) - (a.matchPercentage || 0);
    });

    return scoredResults;
}
// إضافة إلى الكائن العام ليكون متاحاً في كل مكان
window.medicalAPI = medicalAPI;

// دالة اختبارية
window.testMedicalAPI = async function (query = 'headache') {


    const startTime = Date.now();
    const results = await medicalAPI.searchDiseases(query);
    const endTime = Date.now();

    if (results.length > 0) {
    }

    return results;
};

// دالة لعرض الإحصائيات في Console
window.showMedicalAPIStats = function () {
    const stats = medicalAPI.getStatistics();
    console.group('📊 MedicalAPIService Statistics');
    console.table(stats);
    console.groupEnd();
    return stats;
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
    setupEventListeners();
    loadDiseases();
});

async function initializeApp() {
    // 1. تهيئة الترجمة أولاً
    Translation.init();

    // 2. التحقق من وجود توكن صالح في localStorage
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (token && savedUser) {
        try {
            // 3. التحقق من صلاحية التوكن مع السيرفر
            const userData = await verifyToken(token);


            if (userData) {

                // 4. تحديث حالة التطبيق بالمستخدم
                AppState.currentUser = userData;
                AppState.isLoggedIn = true;

                // 5. تحديث واجهة المستخدم
                updateNavigation();


            } else {
                // 6. إذا كان التوكن غير صالح، تنظيف التخزين

            }
        } catch (error) {
            console.error('Token verification failed:', error);

        }
    }

    // 8. تحميل الأمراض من الـ API
    await loadDiseasesFromAPI();

    // 9. تحميل الأمراض المحلية
    loadDiseases();

    // 10. إعداد مستمعي الأحداث
    setupEventListeners();

    // 11. تحديث حالة الصفحات بناءً على المصادقة
    updatePageVisibility();
}

function updatePageVisibility() {
    // إذا كان المستخدم مسجلاً دخوله، توجيه إلى الصفحة الرئيسية بدلاً من صفحة الدخول
    if (AppState.isLoggedIn && window.location.hash === '#login') {
        showPage('home');
        return;
    }

    // الحصول على الصفحة النشطة حالياً
    const activePage = document.querySelector('.page.active');
    if (!activePage) return;

    const pageId = activePage.id;

    // إذا كانت صفحة الدخول والمستخدم مسجل دخوله، توجيه إلى الرئيسية
    if (pageId === 'login' && AppState.isLoggedIn) {
        showPage('home');
    }

    // إذا كانت صفحة التسجيل والمستخدم مسجل دخوله، توجيه إلى الرئيسية
    if (pageId === 'register' && AppState.isLoggedIn) {
        showPage('home');
    }
}
function clearAuthData() {
    // إزالة جميع بيانات المصادقة من localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('currentUser');

    // إعادة تعيين حالة التطبيق
    AppState.currentUser = null;
    AppState.isLoggedIn = false;

    // تحديث التنقل
    updateNavigation();
}
async function verifyToken(token) {
    try {
        // محاولة جلب بيانات المستخدم باستخدام التوكن
        const response = await fetch(`${base_url}/api/me`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            const data = await response.json();
            return data.user || data.data;
        }

        // إذا كان الرد 401 (غير مصرح)، التوكن منتهي الصلاحية
        if (response.status === 401) {
            //console.log('Token expired or invalid');
            return null;
        }

        return null;
    } catch (error) {
        console.error('Error verifying token:', error);
        return null;
    }
}

function setupEventListeners() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const symptomsForm = document.getElementById('symptomsForm');
    const contactForm = document.getElementById('contactForm');
    const searchInput = document.getElementById('searchInput');

    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (registerForm) registerForm.addEventListener('submit', handleRegister);
    if (symptomsForm) symptomsForm.addEventListener('submit', handleSymptomsAnalysis);
    if (contactForm) contactForm.addEventListener('submit', handleContact);
    if (searchInput) {
        searchInput.addEventListener('input', function (e) {
            clearTimeout(this.searchTimeout);
            this.searchTimeout = setTimeout(() => {
                advancedSearchDiseases();
            }, 500);
        });
    }
}

// Page Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    document.getElementById(pageId).classList.add('active');

    const activeNavLink = document.querySelector(`.nav-link[onclick="showPage('${pageId}')"]`);
    if (activeNavLink) {
        activeNavLink.classList.add('active');
    }
    // loadAndDisplaySymptoms();
    window.scrollTo(0, 0);
}



// دالة لجلب الأعراض من الـ API حسب النوع
async function getSymptomsByType(symptomType) {
    try {
        const response = await fetch(`http://127.0.0.1:8000/api/symptoms/by-type?symptom_type=${encodeURIComponent(symptomType)}`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
            return data.symptoms;
        } else {
            throw new Error('API returned unsuccessful response');
        }
    } catch (error) {
        console.error('Error fetching symptoms:', error);
        return [];
    }
}

async function loadAndDisplaySymptoms() {
    try {
        // إظهار مؤشر تحميل
        const symptomsForm = document.getElementById('symptomsForm');
        if (symptomsForm) {
            //console.log("إظهار مؤشر تحميل");
            symptomsForm.style.opacity = '0.5';
        }

        // تعريف الأنواع الثلاثة
        const categories = [
            {
                type: 'General Symptoms',
                titleKey: 'generalSymptoms',
                gridSelector: '.symptoms-category:nth-child(1) .symptoms-grid',
                fallbackKey: 'general_symptoms_fallback'
            },
            {
                type: 'Respiratory Symptoms',
                titleKey: 'respiratorySymptoms',
                gridSelector: '.symptoms-category:nth-child(2) .symptoms-grid',
                fallbackKey: 'respiratory_symptoms_fallback'
            },
            {
                type: 'Digestive Symptoms',
                titleKey: 'digestiveSymptoms',
                gridSelector: '.symptoms-category:nth-child(3) .symptoms-grid',
                fallbackKey: 'digestive_symptoms_fallback'
            },
            // التصنيفات الجديدة
            {
                type: 'Neurological Symptoms',
                titleKey: 'neurologicalSymptoms',
                gridSelector: '.symptoms-category:nth-child(4) .symptoms-grid',
                fallbackKey: 'neurological_symptoms_fallback'
            },
            {
                type: 'Dermatological Symptoms',
                titleKey: 'dermatologicalSymptoms',
                gridSelector: '.symptoms-category:nth-child(5) .symptoms-grid',
                fallbackKey: 'dermatological_symptoms_fallback'
            },
            {
                type: 'Urological Symptoms',
                titleKey: 'urologicalSymptoms',
                gridSelector: '.symptoms-category:nth-child(6) .symptoms-grid',
                fallbackKey: 'urological_symptoms_fallback'
            }
        ];

        // جلب وعرض الأعراض لكل نوع
        for (const category of categories) {
            try {
                const symptoms = await getSymptomsByType(category.type);

                if (symptoms && symptoms.length > 0) {
                    //console.log("wasem salehhhh ");
                    displaySymptomsInGrid(category.gridSelector, symptoms);
                } else {
                    // استخدام قائمة احتياطية إذا فشل الـ API
                    displayFallbackSymptoms(category.gridSelector, category.type);
                }

                // تحديث عنوان القسم
                updateCategoryTitle(category);

            } catch (error) {
                console.error(`Error loading ${category.type}:`, error);
                displayFallbackSymptoms(category.gridSelector, category.type);
            }
        }

        // إعادة إظهار النموذج
        if (symptomsForm) {
            //console.log("إعادة إظهار النموذج");
            symptomsForm.style.opacity = '1';
        }

        //console.log('✅ All symptoms loaded successfully');

    } catch (error) {
        console.error('Error loading symptoms:', error);
        const symptomsForm = document.getElementById('symptomsForm');
        if (symptomsForm) {
            symptomsForm.style.opacity = '1';
        }

        // عرض رسالة خطأ
        showNotification('Failed to load symptoms. Using offline data.', 'error');

        // تحميل البيانات المحلية كبديل
        loadFallbackSymptoms();
    }
}

// دالة لتحديث عناوين الأقسام
function updateCategoryTitle(category) {
    const categoryElement = document.querySelector(category.gridSelector)?.closest('.symptoms-category');
    if (categoryElement) {
        const titleElement = categoryElement.querySelector('h3');
        if (titleElement && window.Translation && window.Translation.get) {
            titleElement.textContent = Translation.get(category.titleKey);
        }
    }
}
// دالة للتحقق من تحميل جميع الأقسام
function checkSymptomsLoading() {
    const categories = [
        'General Symptoms',
        'Respiratory Symptoms',
        'Digestive Symptoms',
        'Neurological Symptoms',
        'Dermatological Symptoms',
        'Urological Symptoms'
    ];

    //console.log('🔍 Checking symptoms loading status:');

    categories.forEach((category, index) => {
        const gridSelector = `.symptoms-category:nth-child(${index + 1}) .symptoms-grid`;
        const gridElement = document.querySelector(gridSelector);
        const itemCount = gridElement ? gridElement.querySelectorAll('.symptom-item').length : 0;

        //console.log(`${category}: ${itemCount} items loaded`);
    });
}


// دالة لعرض قائمة احتياطية للأعراض
function displayFallbackSymptoms(gridSelector, categoryType) {
    const gridElement = document.querySelector(gridSelector);
    if (!gridElement) return;

    // قوائم احتياطية حسب النوع
    const fallbackSymptoms = {
        'General Symptoms': [
            'headache', 'fever', 'fatigue', 'muscle_aches', 'nausea',
            'dizziness', 'vomiting', 'skin_rash', 'joint_swelling', 'increased_thirst'
        ],
        'Respiratory Symptoms': [
            'dry_cough', 'sore_throat', 'cough', 'runny_nose', 'sneezing',
            'shortness_of_breath', 'chest_pain', 'shortness_breath', 'chest_tightness'
        ],
        'Digestive Symptoms': [
            'nausea', 'diarrhea', 'vomiting', 'abdominal_pain', 'loss_of_appetite',
            'abdominal_cramps', 'abdominal_bloating', 'black_stool', 'coffee_ground_vomiting'
        ],
        // التصنيفات الجديدة
        'Neurological Symptoms': [
            'headache', 'dizziness', 'seizures', 'tremors', 'numbness',
            'tingling', 'memory_loss', 'confusion', 'speech_difficulty', 'balance_problems'
        ],
        'Dermatological Symptoms': [
            'skin_rash', 'itching', 'hives', 'eczema', 'acne',
            'psoriasis', 'skin_discoloration', 'skin_ulcers', 'dry_skin', 'excessive_sweating'
        ],
        'Urological Symptoms': [
            'frequent_urination', 'painful_urination', 'blood_in_urine', 'urinary_incontinence',
            'urgency', 'hesitancy', 'nocturia', 'kidney_pain', 'bladder_pain'
        ]
    };

    const symptoms = fallbackSymptoms[categoryType] || [];
    displaySymptomsInGrid(gridSelector, symptoms);
}

// دالة لتحميل جميع البيانات المحلية كبديل
function loadFallbackSymptoms() {
    const categories = [
        { gridSelector: '.symptoms-category:nth-child(1) .symptoms-grid', type: 'General Symptoms' },
        { gridSelector: '.symptoms-category:nth-child(2) .symptoms-grid', type: 'Respiratory Symptoms' },
        { gridSelector: '.symptoms-category:nth-child(3) .symptoms-grid', type: 'Digestive Symptoms' },
        // التصنيفات الجديدة
        { gridSelector: '.symptoms-category:nth-child(4) .symptoms-grid', type: 'Neurological Symptoms' },
        { gridSelector: '.symptoms-category:nth-child(5) .symptoms-grid', type: 'Dermatological Symptoms' },
        { gridSelector: '.symptoms-category:nth-child(6) .symptoms-grid', type: 'Urological Symptoms' }
    ];

    categories.forEach(category => {
        displayFallbackSymptoms(category.gridSelector, category.type);
    });
}

// دالة لعرض الأعراض في grid معين
function displaySymptomsInGrid(gridSelector, symptoms) {

    const gridElement = document.querySelector(gridSelector);

    if (!gridElement) {
        console.warn(`Grid not found: ${gridSelector}`);
        return;
    }

    // مسح المحتوى القديم
    gridElement.innerHTML = '';

    // إضافة الأعراض الجديدة
    symptoms.forEach(symptom => {
        const symptomItem = createSymptomItem(symptom);
        gridElement.appendChild(symptomItem);
    });
    updateSymptomsTranslation();
}


function createSymptomItem(symptom) {
    const label = document.createElement('label');
    label.className = 'symptom-item';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.name = symptom;
    input.value = symptom;

    const span = document.createElement('span');
    span.setAttribute('data-key', symptom);

    label.appendChild(input);
    label.appendChild(span);

    return label;
}

// دالة لتحديث ترجمة عناصر الأعراض
function updateSymptomsTranslation() {
    const items = document.querySelectorAll('.symptom-item span[data-key]');

    items.forEach(span => {
        const key = span.getAttribute('data-key');
        const translated = Translation.get(key);
        span.textContent = translated || key.replace(/_/g, ' ');
    });
}

// تهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function () {
    // تحميل الأعراض من الـ API
    loadAndDisplaySymptoms();

    // تحديث الترجمة إذا تغيرت اللغة
    if (window.Translation) {
        // استمع لتغييرات اللغة
        const observer = new MutationObserver(() => {
            updateSymptomsTranslation();
        });

        observer.observe(document.body, {
            attributes: true,
            attributeFilter: ['dir']
        });
    }
});

// جعل الدالة متاحة عالمياً إذا احتجتها في مكان آخر
window.loadAndDisplaySymptoms = loadAndDisplaySymptoms;

async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const btn = e.target.querySelector('button[type="submit"]');
    const btnText = btn.querySelector('span:not(.spinner)') || btn;
    const spinner = btn.querySelector('.spinner');

    try {
        if (btn) btn.disabled = true;
        if (btnText) btnText.textContent = Translation.currentLanguage === 'en' ? 'Logging in...' : 'جاري تسجيل الدخول...';
        if (spinner) spinner.style.display = 'inline-block';

        const response = await fetch(`${base_url}/api/login`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {

            // حفظ بيانات المستخدم في localStorage
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            AppState.currentUser = data.user;
            AppState.isLoggedIn = true;

            // تحديث حالة التطبيق
            updateNavigation();

            showNotification(Translation.get('login') + ' successful!', 'success');
            setTimeout(() => showPage('home'), 1500);
        } else {
            showNotification(data.msg || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showNotification('Connection error', 'error');
    } finally {
        if (btn) btn.disabled = false;
        if (btnText) btnText.textContent = Translation.get('login');
        if (spinner) spinner.style.display = 'none';
    }
}


async function handleRegister(e) {
    e.preventDefault();

    const formData = {
        full_name: document.getElementById('fullName').value,
        email: document.getElementById('registerEmail').value,
        phone: document.getElementById('phone').value,
        password: document.getElementById('registerPassword').value,
        password_confirmation: document.getElementById('confirmPassword').value
    };

    if (formData.password !== formData.password_confirmation) {
        showNotification('Passwords do not match', 'error');
        return;
    }

    try {
        const response = await fetch(`${base_url}/api/register`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (response.ok) {
            showNotification('Account created successfully!', 'success');
            setTimeout(() => showPage('login'), 1500);
        } else {
            // عرض أخطاء التحقق
            const errors = data.errors || {};
            let errorMessage = data.msg || 'Registration failed';

            if (Object.keys(errors).length > 0) {
                errorMessage = Object.values(errors).flat().join(', ');
            }

            showNotification(errorMessage, 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showNotification('Connection error', 'error');
    }
}
// Symptoms Analysis
async function handleSymptomsAnalysis(e) {
    e.preventDefault();

    const selectedSymptoms = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
        .map(input => input.value);

    if (selectedSymptoms.length === 0) {
        showNotification('Please select at least one symptom', 'error');
        return;
    }
    // محاولة استخدام API أولاً
    const apiAnalysis = await analyzeSymptomsWithAPI(selectedSymptoms);

    if (apiAnalysis) {
        //console.log("apiAnalysis : " + apiAnalysis);
        displayResults(apiAnalysis);
    } else {
        // استخدام التحليل المحلي كبديل
        const localAnalysis = analyzeSymptoms(selectedSymptoms);
        displayResults(localAnalysis);
    }
    // const analysis = analyzeSymptoms(selectedSymptoms);
    // displayResults(analysis);
}

function analyzeSymptoms(symptoms) {
    const possibleDiseases = AppState.diseases.map(disease => {
        const matchingSymptoms = disease.symptoms.filter(symptom =>
            symptoms.includes(symptom)
        );
        //console.log("matchingSymptoms :" + matchingSymptoms);
        const matchPercentage = (matchingSymptoms.length / disease.symptoms.length) * 100;

        return {
            ...disease,
            matchPercentage: Math.round(matchPercentage),
            matchingSymptoms
        };
    }).filter(disease => disease.matchPercentage >= 30)
        .sort((a, b) => b.matchPercentage - a.matchPercentage);

    return {
        selectedSymptoms: symptoms,
        possibleDiseases,
        generalAdvice: 'This is a preliminary analysis. Please consult a healthcare professional for accurate diagnosis.'
    };
}

function displayResults(analysis) {
    const resultsDiv = document.getElementById('results');
    const resultsContent = document.getElementById('resultsContent');

    let html = `
        <div class="selected-symptoms">
            <h4>${Translation.get('selectedSymptoms')}:</h4>
            <p>${analysis.selectedSymptoms.map(symptom => Translation.get(symptom)).join(', ')}</p>
        </div>
    `;

    if (analysis.possibleDiseases.length > 0) {
        html += `<div class="possible-diseases"><h4>${Translation.get('possibleConditions')}:</h4>`;

        analysis.possibleDiseases.forEach(disease => {
            html += `
                <div class="disease-match">
                    <h5>${Translation.get(disease.name_key)} (${disease.matchPercentage}% ${Translation.get('match')})</h5>
                    <p><strong>${Translation.get('description')}:</strong> ${Translation.get(disease.description_key)}</p>
                    <p><strong>${Translation.get('treatment')}:</strong> ${Translation.get(disease.treatment_key)}</p>
                </div>
                <br>
            `;
        });

        html += '</div>';
    } else {
        html += '<p>No significant matches found. Please consult a doctor for proper diagnosis.</p>';
    }

    html += `<br><div class="advice-note"><p><h3>${Translation.get('consultDoctor')}</h3></p></div>`;

    resultsContent.innerHTML = html;
    resultsDiv.style.display = 'block';
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}

// Diseases Management
function loadDiseases() {
    const diseasesGrid = document.getElementById('diseasesGrid');
    if (!diseasesGrid) return;

    diseasesGrid.innerHTML = AppState.diseases.map(disease => `
        <div class="disease-card">
            <h3>${Translation.get(disease.name_key)}</h3>
            <p><strong>${Translation.get('symptoms')}:</strong> ${disease.symptoms.map(symptom => Translation.get(symptom)).join(', ')}</p>
            <p><strong>${Translation.get('description')}:</strong> ${Translation.get(disease.description_key)}</p>
            <p><strong>${Translation.get('treatment')}:</strong> ${Translation.get(disease.treatment_key)}</p>
        </div>
    `).join('');
}

// Advanced Search with API


async function advancedSearchDiseases() {
    const searchTerm = document.getElementById('searchInput').value.trim();
    const diseasesGrid = document.getElementById('diseasesGrid');

    if (!searchTerm) {
        loadDiseases();
        return;
    }

    // إظهار حالة التحميل
    diseasesGrid.innerHTML = `<div class="loading">🔍 ${Translation.get('searching')}...</div>`;

    try {
        // استخدام MedicalAPIService الجديدة
        const searchResults = await medicalAPI.searchDiseases(searchTerm);

        // عرض النتائج
        displaySearchResults(searchResults, searchTerm);

    } catch (error) {
        console.error('Search error:', error);
        diseasesGrid.innerHTML = `
            <div class="error-message">
                <p>⚠️ ${Translation.get('searchError') || 'Search failed'}</p>
                <button onclick="loadDiseases()" class="btn secondary">
                    ${Translation.get('viewAllDiseases') || 'View All Diseases'}
                </button>
            </div>
        `;
    }
}
// دالة عرض النتائج المحدثة
function displaySearchResults(results, searchTerm) {
    const diseasesGrid = document.getElementById('diseasesGrid');

    if (!results || results.length === 0) {
        diseasesGrid.innerHTML = `
            <div class="no-results">
                <h3>🔍 ${Translation.get('noResultsFor')} "${searchTerm}"</h3>
                <p>${Translation.get('tryDifferentKeywords') || 'Try different keywords'}</p>
                <button onclick="loadDiseases()" class="btn primary">
                    ${Translation.get('browseAllDiseases') || 'Browse All Diseases'}
                </button>
            </div>
        `;
        return;
    }

    let html = `
        <div class="search-stats">
            <p>📊 ${Translation.get('foundResults') || 'Found'} <strong>${results.length}</strong> 
            ${Translation.get('resultsFor') || 'results for'} "${searchTerm}"</p>
        </div>
        
        <div class="results-categories">
    `;

    // فصل النتائج حسب المصدر
    const localResults = results.filter(d => d.source === 'Local Database');
    const apiResults = results.filter(d => d.source === 'API Database');

    if (localResults.length > 0) {
        html += `
            <div class="results-section local-results">
                <h3>📍 ${Translation.get('localDatabase')} (${localResults.length})</h3>
                <div class="diseases-list">
                    ${localResults.map(disease => createDiseaseCard(disease)).join('')}
                </div>
            </div>
        `;
    }

    if (apiResults.length > 0) {
        html += `
            <div class="results-section api-results">
                <h3>🌐 ${Translation.get('medicalDatabase')} (${apiResults.length})</h3>
                <div class="api-note">
                    <small>${Translation.get('apiNote') || 'Information from medical databases'}</small>
                </div>
                <div class="diseases-list">
                    ${apiResults.map(disease => createDiseaseCard(disease)).join('')}
                </div>
            </div>
        `;
    }

    html += `</div>`;

    diseasesGrid.innerHTML = html;
}
function searchLocalDiseases(searchTerm) {
    const term = searchTerm.toLowerCase();
    return AppState.diseases.filter(disease => {
        const name = Translation.get(disease.name_key).toLowerCase();
        const symptoms = disease.symptoms.map(s => Translation.get(s)).join(' ').toLowerCase();
        const desc = Translation.get(disease.description_key).toLowerCase();
        const treatment = Translation.get(disease.treatment_key).toLowerCase();

        return name.includes(term) || symptoms.includes(term) || desc.includes(term) || treatment.includes(term);
    });
}

function displayCombinedResults(localResults, apiResults) {
    const diseasesGrid = document.getElementById('diseasesGrid');

    let html = '';

    // عرض النتائج المحلية
    if (localResults.length > 0) {
        html += `<h3>📍 ${Translation.get('localDatabase')}</h3>`;
        localResults.forEach(disease => {
            html += createDiseaseCard(disease);
        });
    }

    // إذا لم توجد نتائج محلية، عرض نتائج البحث الموسع
    if (localResults.length === 0 && apiResults.length > 0) {
        html += `<h3>🌐 ${Translation.get('medicalDatabase')}</h3>`;
        apiResults.forEach(disease => {
            html += `
                <div class="disease-card api-result">
                    <h3>${Translation.get(disease.name_key)}</h3>
                    <p><strong>${Translation.get('symptoms')}:</strong> ${disease.symptoms.map(symptom => Translation.get(symptom)).join(', ')}</p>
                    <p><strong>${Translation.get('description')}:</strong> ${Translation.get(disease.description_key)}</p>
                    <p><strong>${Translation.get('treatment')}:</strong> ${Translation.get(disease.treatment_key)}</p>
                </div>
            `;
        });
    }

    if (localResults.length === 0 && apiResults.length === 0) {
        html = `<div class="no-results">${Translation.get('noResults')}</div>`;
    }

    diseasesGrid.innerHTML = html;
}

function createDiseaseCard(disease) {
    return `
        <div class="disease-card">
            <h3>${Translation.get(disease.name_key)}</h3>
            <p><strong>${Translation.get('symptoms')}:</strong> ${disease.symptoms.map(symptom => Translation.get(symptom)).join(', ')}</p>
            <p><strong>${Translation.get('description')}:</strong> ${Translation.get(disease.description_key)}</p>
            <p><strong>${Translation.get('treatment')}:</strong> ${Translation.get(disease.treatment_key)}</p>
        </div>
    `;
}

async function searchDiseasesAPI(query) {
    try {
        const response = await fetch(`${base_url}/api/diseases/search?q=${encodeURIComponent(query)}`);
        const data = await response.json();

        if (response.ok && data.data) {
            return data.data.map(disease => ({
                ...disease,
                source: 'API Database'
            }));
        }
        return [];
    } catch (error) {
        console.error('Error searching diseases:', error);
        return [];
    }
}

async function handleContact(e) {
    e.preventDefault();

    const formData = {
        name: document.getElementById('contactName').value,
        email: document.getElementById('contactEmail').value,
        subject: document.getElementById('contactSubject').value,
        message: document.getElementById('contactMessage').value
    };

    try {
        const response = await fetch(`${base_url}/api/contact`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (response.ok) {
            showNotification('Message sent successfully! We will respond within 24 hours.', 'success');
            e.target.reset();
        } else {
            showNotification(data.msg || 'Failed to send message', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showNotification('Connection error', 'error');
    }
}


function updateNavigation() {
    const loginBtn = document.querySelector('.login-btn');
    if (!loginBtn) return;

    // إزالة الترجمة التلقائية
    loginBtn.removeAttribute('data-key');

    // إزالة زر الخروج القديم
    const oldLogoutBtn = document.querySelector('.logout-btn');
    if (oldLogoutBtn) {
        oldLogoutBtn.closest('li').remove();
    }

    if (AppState.isLoggedIn && AppState.currentUser) {
        //console.log("موجوووديننننن");
        // زر البروفايل
        loginBtn.textContent = `👤 ${AppState.currentUser.full_name || AppState.currentUser.fullName}`;
        loginBtn.onclick = () => showPage('profile');

        addLogoutButton();

    } else {

        // زر تسجيل الدخول يحتاج ترجمة → نرجع نضع data-key مؤقتاً
        loginBtn.setAttribute('data-key', 'login');
        loginBtn.textContent = Translation.get('login');
        loginBtn.onclick = () => showPage('login');

        // إعادة الترجمة بناء على اللغة الحالية
        Translation.updateAllTexts();
    }
}

function addLogoutButton() {
    const navMenu = document.querySelector('.nav-menu');
    if (!navMenu) return;

    // التحقق من عدم وجود زر خروج بالفعل
    if (document.querySelector('.logout-btn')) return;

    const logoutItem = document.createElement('li');
    logoutItem.innerHTML = `
        <a class="nav-link logout-btn" onclick="handleLogout()">
            ${Translation.get('logout')}
        </a>
    `;

    // إضافة زر الخروج قبل زر الدخول
    const loginBtn = document.querySelector('.login-btn');
    const loginItem = loginBtn.closest('li');
    navMenu.insertBefore(logoutItem, loginItem);
}
async function handleLogout() {
    const token = localStorage.getItem('token');

    // إزالة البيانات محلياً أولاً لتجربة مستخدم أفضل
    clearAuthData();

    if (token) {
        try {
            // إرسال طلب الخروج للخادم (غير متزامن)
            fetch(`${base_url}/api/logout`, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            }).catch(error => {
                console.error('Logout API error:', error);
                // لا نعرض خطأ للمستخدم إذا فشل طلب الخروج للخادم
            });
        } catch (error) {
            console.error('Logout error:', error);
        }
    }

    // إظهار إشعار
    showNotification('Logged out successfully', 'success');

    // توجيه إلى الصفحة الرئيسية
    setTimeout(() => {
        showPage('home');

        // إعادة تحميل الترجمة للتأكد من تحديث النصوص
        Translation.updateAllTexts();
    }, 1000);
}

// Notifications
function showNotification(message, type = 'info') {
    document.querySelectorAll('.notification').forEach(notification => {
        notification.remove();
    });

    const notification = document.createElement('div');
    notification.className = `notification ${type === 'error' ? 'error' : ''}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// دالة التبديل بين اللغات 
function toggleLanguage() {
    Translation.toggle();
    updateNavigation(); // ← هذا هو السر
}

async function loadDiseasesFromAPI() {
    try {
        const response = await fetch(`${base_url}/api/diseases`);
        const data = await response.json();

        if (response.ok) {
            //console.log("loadDiseasesFromAPI : " + data);
            // تحديث AppState بالأمراض من API
            AppState.diseases = data.map(disease => ({
                id: disease.id,
                name_key: disease.name_key.toLowerCase().replace(/ /g, '_'),
                symptoms: typeof disease.symptoms === 'string'
                    ? disease.symptoms.split(',').map(s => s.trim().toLowerCase().replace(/ /g, '_'))
                    : Array.isArray(disease.symptoms)
                        ? disease.symptoms.map(s => s.trim().toLowerCase().replace(/ /g, '_'))
                        : [],
                description_key: disease.description_key ? disease.name_key.toLowerCase().replace(/ /g, '_') + '_desc' : 'api_disease_desc',
                treatment_key: 'api_treatment'
            }));

            // تحديث الترجمة
            data.forEach(disease => {
                if (!Translation.translations.en[disease.name_key.toLowerCase().replace(/ /g, '_')]) {
                    Translation.translations.en[disease.name_key.toLowerCase().replace(/ /g, '_')] = disease.name_key;
                    Translation.translations.ar[disease.name_key.toLowerCase().replace(/ /g, '_')] = disease.name_key || disease.name_key;

                    if (disease.description_key) {
                        Translation.translations.en['api_' + disease.name_key.toLowerCase().replace(/ /g, '_') + '_desc'] = disease.description_key;
                        Translation.translations.ar['api_' + disease.name_key.toLowerCase().replace(/ /g, '_') + '_desc'] = disease.description_key || disease.description_key;
                    }
                }
            });
        }
    } catch (error) {
        console.error('Error loading diseases from API:', error);
    }
}
async function analyzeSymptomsWithAPI(symptoms) {
    try {
        const response = await fetch(`${base_url}/api/symptoms/analyze`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ symptoms: symptoms })
        });

        const data = await response.json();

        if (response.ok) {
            //console.log('API Response:', data);
            //console.log('data:', data);
            //console.log('Type of data:', typeof data);
            //console.log('Is array?', Array.isArray(data));
            // const matchPercentage = (matchingSymptoms.length / disease.symptoms.length) * 100;
            return data;
            // return {
            //     selectedSymptoms: symptoms,
            //     possibleDiseases: data.map(disease => ({
            //         ...disease,
            //         matchPercentage: disease.match_percentage || 0,
            //         name_key: disease.name_en.toLowerCase().replace(/ /g, '_')
            //     })),
            //     generalAdvice: Translation.get('consultDoctor')
            // };
        }
        return null;
    } catch (error) {
        console.error('Error analyzing symptoms:', error);
        return null;
    }
}
function checkSymptomsLoading() {
    const categories = [
        'General Symptoms',
        'Respiratory Symptoms',
        'Digestive Symptoms',
        'Neurological Symptoms',
        'Dermatological Symptoms',
        'Urological Symptoms'
    ];

    //console.log('🔍 Checking symptoms loading status:');

    categories.forEach((category, index) => {
        const gridSelector = `.symptoms-category:nth-child(${index + 1}) .symptoms-grid`;
        const gridElement = document.querySelector(gridSelector);
        const itemCount = gridElement ? gridElement.querySelectorAll('.symptom-item').length : 0;

        //console.log(`${category}: ${itemCount} items loaded`);
    });
}

// هنا - بعد تعريف الدالة مباشرة
window.checkSymptomsLoading = checkSymptomsLoading;
// Make functions globally available
window.showPage = showPage;
window.searchDiseases = advancedSearchDiseases;
window.toggleLanguage = toggleLanguage;
// window.checkSymptomsLoading = checkSymptomsLoading;
