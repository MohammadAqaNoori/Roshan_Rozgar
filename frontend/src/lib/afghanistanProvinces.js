/**
 * Afghanistan Provinces - 34 provinces with their districts and major areas
 * Structure: Province → Districts → Areas/Neighborhoods
 */

export const AFGHANISTAN_PROVINCES = [
  {
    id: 'kabul',
    name: { en: 'Kabul', prs: 'کابل' },
    districts: [
      {
        id: 'kabul-district-1',
        name: { en: 'District 1', prs: 'ناحیه اول' },
        areas: [
          { id: 'chindawol', name: { en: 'Chindawol', prs: 'چنداول' } },
          { id: 'kharabat', name: { en: 'Kharabat', prs: 'خرابات' } },
          { id: 'jadeh-maiwand', name: { en: 'Jadeh Maiwand', prs: 'جاده میوند' } },
          { id: 'shor-bazaar', name: { en: 'Shor Bazaar', prs: 'شوربازار' } },
        ],
      },
      {
        id: 'kabul-district-2',
        name: { en: 'District 2', prs: 'ناحیه دوم' },
        areas: [
          { id: 'andarabi', name: { en: 'Andarabi', prs: 'اندرابی' } },
          { id: 'bagh-e-bala', name: { en: 'Bagh-e-Bala', prs: 'باغ بالا' } },
          { id: 'deh-afghanan', name: { en: 'Deh Afghanan', prs: 'ده افغانان' } },
        ],
      },
      {
        id: 'kabul-district-4',
        name: { en: 'District 4', prs: 'ناحیه چهارم' },
        areas: [
          { id: 'shahr-e-naw', name: { en: 'Shahr-e-Naw', prs: 'شهر نو' } },
          { id: 'taimani', name: { en: 'Taimani', prs: 'تایمنی' } },
          { id: 'shahrara', name: { en: 'Shahrara', prs: 'شهرآرا' } },
        ],
      },
      {
        id: 'kabul-district-10',
        name: { en: 'District 10', prs: 'ناحیه دهم' },
        areas: [
          { id: 'wazir-akbar-khan', name: { en: 'Wazir Akbar Khan', prs: 'وزیر اکبر خان' } },
          { id: 'sherpur', name: { en: 'Sherpur', prs: 'شیرپور' } },
        ],
      },
    ],
  },
  {
    id: 'herat',
    name: { en: 'Herat', prs: 'هرات' },
    districts: [
      {
        id: 'herat-city',
        name: { en: 'Herat City', prs: 'شهر هرات' },
        areas: [
          { id: 'qala-e-naw', name: { en: 'Qala-e-Naw', prs: 'قلعه نو' } },
          { id: 'darwaza-khush', name: { en: 'Darwaza Khush', prs: 'دروازه خوش' } },
          { id: 'shahrak', name: { en: 'Shahrak', prs: 'شهرک' } },
        ],
      },
      {
        id: 'guzara',
        name: { en: 'Guzara', prs: 'گذره' },
        areas: [
          { id: 'guzara-center', name: { en: 'Guzara Center', prs: 'مرکز گذره' } },
        ],
      },
      {
        id: 'injil',
        name: { en: 'Injil', prs: 'انجیل' },
        areas: [
          { id: 'injil-center', name: { en: 'Injil Center', prs: 'مرکز انجیل' } },
        ],
      },
    ],
  },
  {
    id: 'kandahar',
    name: { en: 'Kandahar', prs: 'کندهار' },
    districts: [
      {
        id: 'kandahar-city',
        name: { en: 'Kandahar City', prs: 'شهر کندهار' },
        areas: [
          { id: 'mirwais-mina', name: { en: 'Mirwais Mina', prs: 'میرویس مینه' } },
          { id: 'shahre-naw', name: { en: 'Shahre Naw', prs: 'شهر نو' } },
          { id: 'aino-mina', name: { en: 'Aino Mina', prs: 'عینو مینه' } },
        ],
      },
      {
        id: 'dand',
        name: { en: 'Dand', prs: 'دند' },
        areas: [
          { id: 'dand-center', name: { en: 'Dand Center', prs: 'مرکز دند' } },
        ],
      },
    ],
  },
  {
    id: 'mazar',
    name: { en: 'Balkh (Mazar-i-Sharif)', prs: 'بلخ (مزار شریف)' },
    districts: [
      {
        id: 'mazar-city',
        name: { en: 'Mazar-i-Sharif City', prs: 'شهر مزار شریف' },
        areas: [
          { id: 'qala-e-zal', name: { en: 'Qala-e-Zal', prs: 'قلعه ذال' } },
          { id: 'shahre-mazar', name: { en: 'Shahre Mazar', prs: 'شهر مزار' } },
          { id: 'kart-e-sulh', name: { en: 'Kart-e-Sulh', prs: 'کارته صلح' } },
        ],
      },
      {
        id: 'balkh-district',
        name: { en: 'Balkh District', prs: 'ولسوالی بلخ' },
        areas: [
          { id: 'balkh-center', name: { en: 'Balkh Center', prs: 'مرکز بلخ' } },
        ],
      },
    ],
  },
  {
    id: 'nangarhar',
    name: { en: 'Nangarhar', prs: 'ننگرهار' },
    districts: [
      {
        id: 'jalalabad',
        name: { en: 'Jalalabad City', prs: 'شهر جلال‌آباد' },
        areas: [
          { id: 'nahia-1', name: { en: 'Nahia 1', prs: 'ناحیه ۱' } },
          { id: 'nahia-2', name: { en: 'Nahia 2', prs: 'ناحیه ۲' } },
          { id: 'nahia-3', name: { en: 'Nahia 3', prs: 'ناحیه ۳' } },
        ],
      },
      {
        id: 'behsud',
        name: { en: 'Behsud', prs: 'بهسود' },
        areas: [
          { id: 'behsud-center', name: { en: 'Behsud Center', prs: 'مرکز بهسود' } },
        ],
      },
    ],
  },
  {
    id: 'ghazni',
    name: { en: 'Ghazni', prs: 'غزنی' },
    districts: [
      {
        id: 'ghazni-city',
        name: { en: 'Ghazni City', prs: 'شهر غزنی' },
        areas: [
          { id: 'ghazni-center', name: { en: 'Ghazni Center', prs: 'مرکز غزنی' } },
        ],
      },
    ],
  },
  {
    id: 'bamyan',
    name: { en: 'Bamyan', prs: 'بامیان' },
    districts: [
      {
        id: 'bamyan-city',
        name: { en: 'Bamyan City', prs: 'شهر بامیان' },
        areas: [
          { id: 'bamyan-center', name: { en: 'Bamyan Center', prs: 'مرکز بامیان' } },
        ],
      },
    ],
  },
  {
    id: 'parwan',
    name: { en: 'Parwan', prs: 'پروان' },
    districts: [
      {
        id: 'charikar',
        name: { en: 'Charikar City', prs: 'شهر چاریکار' },
        areas: [
          { id: 'charikar-center', name: { en: 'Charikar Center', prs: 'مرکز چاریکار' } },
        ],
      },
    ],
  },
  {
    id: 'wardak',
    name: { en: 'Wardak', prs: 'وردک' },
    districts: [
      {
        id: 'maidan-shahr',
        name: { en: 'Maidan Shahr', prs: 'میدان شهر' },
        areas: [
          { id: 'maidan-center', name: { en: 'Maidan Shahr Center', prs: 'مرکز میدان شهر' } },
        ],
      },
    ],
  },
  {
    id: 'kapisa',
    name: { en: 'Kapisa', prs: 'کاپیسا' },
    districts: [
      {
        id: 'mahmud-raqi',
        name: { en: 'Mahmud-i-Raqi', prs: 'محمود راقی' },
        areas: [
          { id: 'mahmud-raqi-center', name: { en: 'Mahmud-i-Raqi Center', prs: 'مرکز محمود راقی' } },
        ],
      },
    ],
  },
  {
    id: 'laghman',
    name: { en: 'Laghman', prs: 'لغمان' },
    districts: [
      {
        id: 'mehtarlam',
        name: { en: 'Mehtarlam', prs: 'مهترلام' },
        areas: [
          { id: 'mehtarlam-center', name: { en: 'Mehtarlam Center', prs: 'مرکز مهترلام' } },
        ],
      },
    ],
  },
  {
    id: 'kunar',
    name: { en: 'Kunar', prs: 'کنر' },
    districts: [
      {
        id: 'asadabad',
        name: { en: 'Asadabad', prs: 'اسدآباد' },
        areas: [
          { id: 'asadabad-center', name: { en: 'Asadabad Center', prs: 'مرکز اسدآباد' } },
        ],
      },
    ],
  },
  {
    id: 'nuristan',
    name: { en: 'Nuristan', prs: 'نورستان' },
    districts: [
      {
        id: 'parun',
        name: { en: 'Parun', prs: 'پارون' },
        areas: [
          { id: 'parun-center', name: { en: 'Parun Center', prs: 'مرکز پارون' } },
        ],
      },
    ],
  },
  {
    id: 'badakhshan',
    name: { en: 'Badakhshan', prs: 'بدخشان' },
    districts: [
      {
        id: 'fayzabad',
        name: { en: 'Fayzabad', prs: 'فیض‌آباد' },
        areas: [
          { id: 'fayzabad-center', name: { en: 'Fayzabad Center', prs: 'مرکز فیض‌آباد' } },
        ],
      },
    ],
  },
  {
    id: 'takhar',
    name: { en: 'Takhar', prs: 'تخار' },
    districts: [
      {
        id: 'taloqan',
        name: { en: 'Taloqan', prs: 'تالقان' },
        areas: [
          { id: 'taloqan-center', name: { en: 'Taloqan Center', prs: 'مرکز تالقان' } },
        ],
      },
    ],
  },
  {
    id: 'kunduz',
    name: { en: 'Kunduz', prs: 'کندوز' },
    districts: [
      {
        id: 'kunduz-city',
        name: { en: 'Kunduz City', prs: 'شهر کندوز' },
        areas: [
          { id: 'kunduz-center', name: { en: 'Kunduz Center', prs: 'مرکز کندوز' } },
        ],
      },
    ],
  },
  {
    id: 'baghlan',
    name: { en: 'Baghlan', prs: 'بغلان' },
    districts: [
      {
        id: 'pul-e-khumri',
        name: { en: 'Pul-e-Khumri', prs: 'پل خمری' },
        areas: [
          { id: 'pul-e-khumri-center', name: { en: 'Pul-e-Khumri Center', prs: 'مرکز پل خمری' } },
        ],
      },
    ],
  },
  {
    id: 'samangan',
    name: { en: 'Samangan', prs: 'سمنگان' },
    districts: [
      {
        id: 'aybak',
        name: { en: 'Aybak', prs: 'ایبک' },
        areas: [
          { id: 'aybak-center', name: { en: 'Aybak Center', prs: 'مرکز ایبک' } },
        ],
      },
    ],
  },
  {
    id: 'sar-e-pol',
    name: { en: 'Sar-e-Pol', prs: 'سرپل' },
    districts: [
      {
        id: 'sar-e-pol-city',
        name: { en: 'Sar-e-Pol City', prs: 'شهر سرپل' },
        areas: [
          { id: 'sar-e-pol-center', name: { en: 'Sar-e-Pol Center', prs: 'مرکز سرپل' } },
        ],
      },
    ],
  },
  {
    id: 'faryab',
    name: { en: 'Faryab', prs: 'فاریاب' },
    districts: [
      {
        id: 'maimana',
        name: { en: 'Maimana', prs: 'میمنه' },
        areas: [
          { id: 'maimana-center', name: { en: 'Maimana Center', prs: 'مرکز میمنه' } },
        ],
      },
    ],
  },
  {
    id: 'jawzjan',
    name: { en: 'Jawzjan', prs: 'جوزجان' },
    districts: [
      {
        id: 'sheberghan',
        name: { en: 'Sheberghan', prs: 'شبرغان' },
        areas: [
          { id: 'sheberghan-center', name: { en: 'Sheberghan Center', prs: 'مرکز شبرغان' } },
        ],
      },
    ],
  },
  {
    id: 'badghis',
    name: { en: 'Badghis', prs: 'بادغیس' },
    districts: [
      {
        id: 'qala-e-naw',
        name: { en: 'Qala-e-Naw', prs: 'قلعه نو' },
        areas: [
          { id: 'qala-e-naw-center', name: { en: 'Qala-e-Naw Center', prs: 'مرکز قلعه نو' } },
        ],
      },
    ],
  },
  {
    id: 'ghor',
    name: { en: 'Ghor', prs: 'غور' },
    districts: [
      {
        id: 'chaghcharan',
        name: { en: 'Chaghcharan', prs: 'چغچران' },
        areas: [
          { id: 'chaghcharan-center', name: { en: 'Chaghcharan Center', prs: 'مرکز چغچران' } },
        ],
      },
    ],
  },
  {
    id: 'farah',
    name: { en: 'Farah', prs: 'فراه' },
    districts: [
      {
        id: 'farah-city',
        name: { en: 'Farah City', prs: 'شهر فراه' },
        areas: [
          { id: 'farah-center', name: { en: 'Farah Center', prs: 'مرکز فراه' } },
        ],
      },
    ],
  },
  {
    id: 'nimroz',
    name: { en: 'Nimroz', prs: 'نیمروز' },
    districts: [
      {
        id: 'zaranj',
        name: { en: 'Zaranj', prs: 'زرنج' },
        areas: [
          { id: 'zaranj-center', name: { en: 'Zaranj Center', prs: 'مرکز زرنج' } },
        ],
      },
    ],
  },
  {
    id: 'helmand',
    name: { en: 'Helmand', prs: 'هلمند' },
    districts: [
      {
        id: 'lashkar-gah',
        name: { en: 'Lashkar Gah', prs: 'لشکرگاه' },
        areas: [
          { id: 'lashkar-gah-center', name: { en: 'Lashkar Gah Center', prs: 'مرکز لشکرگاه' } },
        ],
      },
    ],
  },
  {
    id: 'uruzgan',
    name: { en: 'Uruzgan', prs: 'ارزگان' },
    districts: [
      {
        id: 'tirin-kot',
        name: { en: 'Tirin Kot', prs: 'ترین‌کوت' },
        areas: [
          { id: 'tirin-kot-center', name: { en: 'Tirin Kot Center', prs: 'مرکز ترین‌کوت' } },
        ],
      },
    ],
  },
  {
    id: 'zabul',
    name: { en: 'Zabul', prs: 'زابل' },
    districts: [
      {
        id: 'qalat',
        name: { en: 'Qalat', prs: 'قلات' },
        areas: [
          { id: 'qalat-center', name: { en: 'Qalat Center', prs: 'مرکز قلات' } },
        ],
      },
    ],
  },
  {
    id: 'paktika',
    name: { en: 'Paktika', prs: 'پکتیکا' },
    districts: [
      {
        id: 'sharan',
        name: { en: 'Sharan', prs: 'شرن' },
        areas: [
          { id: 'sharan-center', name: { en: 'Sharan Center', prs: 'مرکز شرن' } },
        ],
      },
    ],
  },
  {
    id: 'paktia',
    name: { en: 'Paktia', prs: 'پکتیا' },
    districts: [
      {
        id: 'gardez',
        name: { en: 'Gardez', prs: 'گردیز' },
        areas: [
          { id: 'gardez-center', name: { en: 'Gardez Center', prs: 'مرکز گردیز' } },
        ],
      },
    ],
  },
  {
    id: 'khost',
    name: { en: 'Khost', prs: 'خوست' },
    districts: [
      {
        id: 'khost-city',
        name: { en: 'Khost City', prs: 'شهر خوست' },
        areas: [
          { id: 'khost-center', name: { en: 'Khost Center', prs: 'مرکز خوست' } },
        ],
      },
    ],
  },
  {
    id: 'logar',
    name: { en: 'Logar', prs: 'لوگر' },
    districts: [
      {
        id: 'pul-e-alam',
        name: { en: 'Pul-e-Alam', prs: 'پل علم' },
        areas: [
          { id: 'pul-e-alam-center', name: { en: 'Pul-e-Alam Center', prs: 'مرکز پل علم' } },
        ],
      },
    ],
  },
  {
    id: 'panjshir',
    name: { en: 'Panjshir', prs: 'پنجشیر' },
    districts: [
      {
        id: 'bazarak',
        name: { en: 'Bazarak', prs: 'بازارک' },
        areas: [
          { id: 'bazarak-center', name: { en: 'Bazarak Center', prs: 'مرکز بازارک' } },
        ],
      },
    ],
  },
  {
    id: 'daikundi',
    name: { en: 'Daikundi', prs: 'دایکندی' },
    districts: [
      {
        id: 'nili',
        name: { en: 'Nili', prs: 'نیلی' },
        areas: [
          { id: 'nili-center', name: { en: 'Nili Center', prs: 'مرکز نیلی' } },
        ],
      },
    ],
  },
];
