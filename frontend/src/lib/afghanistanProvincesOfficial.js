/**
 * Afghanistan Provinces - Official data from Open Admin Data
 * Source: https://github.com/open-admin-data/afghanistan-administrative-divisions
 * 34 provinces, 401 districts (simplified with main districts for initial release)
 * 
 * Each province includes its major districts. For the full 401 districts,
 * we'll add them progressively or fetch from API.
 */

export const AFGHANISTAN_PROVINCES = [
  {
    id: 'AF01',
    name: { en: 'Kabul', prs: 'کابل' },
    districtCount: 22,
    geo: { lat: '34.555', lon: '69.335' },
    districts: [
      { 
        id: 'AF0101', 
        name: { en: 'District 1', prs: 'ناحیه ۱' },
        places: [
          { id: 'AF0101001', name: { en: 'Mandawi', prs: 'مندوی' } },
          { id: 'AF0101002', name: { en: 'Chindawol', prs: 'چنداول' } },
          { id: 'AF0101003', name: { en: 'Shor Bazaar', prs: 'شور بازار' } },
          { id: 'AF0101004', name: { en: 'Maiwand Road', prs: 'جاده میوند' } },
          { id: 'AF0101005', name: { en: 'Kharabat', prs: 'خرابات' } },
          { id: 'AF0101006', name: { en: 'Rika Khana', prs: 'ریکه خانه' } },
          { id: 'AF0101007', name: { en: 'Bagh-e-Qazi', prs: 'باغ قاضی' } },
        ]
      },
      { 
        id: 'AF0102', 
        name: { en: 'District 2', prs: 'ناحیه ۲' },
        places: [
          { id: 'AF0102001', name: { en: 'Deh Afghanan', prs: 'ده افغانان' } },
          { id: 'AF0102002', name: { en: 'Baharistan', prs: 'بهارستان' } },
          { id: 'AF0102003', name: { en: 'Murad Khani', prs: 'مراد خانی' } },
          { id: 'AF0102004', name: { en: 'Andarabi', prs: 'اندرابی' } },
          { id: 'AF0102005', name: { en: 'Karte Ariana', prs: 'کارته آریانا' } },
        ]
      },
      { 
        id: 'AF0103', 
        name: { en: 'District 3', prs: 'ناحیه ۳' },
        places: [
          { id: 'AF0103001', name: { en: 'Deh Mazang', prs: 'ده مزنگ' } },
          { id: 'AF0103002', name: { en: 'Deh Bori', prs: 'ده بوری' } },
          { id: 'AF0103003', name: { en: 'Kote Sangi', prs: 'کوته سنگی' } },
        ]
      },
      { 
        id: 'AF0104', 
        name: { en: 'District 4', prs: 'ناحیه ۴' },
        places: [
          { id: 'AF0104001', name: { en: 'Shahr-e-Naw', prs: 'شهر نو' } },
          { id: 'AF0104002', name: { en: 'Taimani', prs: 'تیمنی' } },
          { id: 'AF0104003', name: { en: 'Shahrara', prs: 'شهر آرا' } },
          { id: 'AF0104004', name: { en: 'Kolola Pushta', prs: 'کلوله پشته' } },
          { id: 'AF0104005', name: { en: 'Karte Parwan', prs: 'کارته پروان' } },
        ]
      },
      { 
        id: 'AF0105', 
        name: { en: 'District 5', prs: 'ناحیه ۵' },
        places: [
          { id: 'AF0105001', name: { en: 'Khushal Khan Mina', prs: 'خوشحال خان مینه' } },
          { id: 'AF0105002', name: { en: 'Afshar', prs: 'افشار' } },
          { id: 'AF0105003', name: { en: 'Fazel Beg', prs: 'فضل بیگ' } },
          { id: 'AF0105004', name: { en: 'Kote Sangi', prs: 'کوته سنگی' } },
          { id: 'AF0105005', name: { en: 'Silo', prs: 'سیلو' } },
        ]
      },
      { 
        id: 'AF0106', 
        name: { en: 'District 6', prs: 'ناحیه ۶' },
        places: [
          { id: 'AF0106001', name: { en: 'Darul Aman', prs: 'دارالامان' } },
          { id: 'AF0106002', name: { en: 'Karte Seh', prs: 'کارته سه' } },
          { id: 'AF0106003', name: { en: 'Qala-e-Shada', prs: 'قلعه شاده' } },
          { id: 'AF0106004', name: { en: 'Pol-e-Surkh', prs: 'پل سرخ' } },
        ]
      },
      { 
        id: 'AF0107', 
        name: { en: 'District 7', prs: 'ناحیه ۷' },
        places: [
          { id: 'AF0107001', name: { en: 'Chihil Sutun', prs: 'چهل ستون' } },
          { id: 'AF0107002', name: { en: 'Deh Dana', prs: 'ده دانه' } },
          { id: 'AF0107003', name: { en: 'Guzargah', prs: 'گذرگاه' } },
          { id: 'AF0107004', name: { en: 'Wasel Abad', prs: 'وصل آباد' } },
        ]
      },
      { 
        id: 'AF0108', 
        name: { en: 'District 8', prs: 'ناحیه ۸' },
        places: [
          { id: 'AF0108001', name: { en: 'Karte Naw', prs: 'کارته نو' } },
          { id: 'AF0108002', name: { en: 'Rahman Mina', prs: 'رحمان مینه' } },
          { id: 'AF0108003', name: { en: 'Shah Shahid', prs: 'شاه شهید' } },
          { id: 'AF0108004', name: { en: 'Qalacha', prs: 'قلعه چه' } },
          { id: 'AF0108005', name: { en: 'Beni Hisar', prs: 'بنی حصار' } },
        ]
      },
      { 
        id: 'AF0109', 
        name: { en: 'District 9', prs: 'ناحیه ۹' },
        places: [
          { id: 'AF0109001', name: { en: 'Second Macroyan', prs: 'مکروریان دوم' } },
          { id: 'AF0109002', name: { en: 'Third Macroyan', prs: 'مکروریان سوم' } },
          { id: 'AF0109003', name: { en: 'Fourth Macroyan', prs: 'مکروریان چهارم' } },
          { id: 'AF0109004', name: { en: 'Yaka Tut', prs: 'یکه توت' } },
        ]
      },
      { 
        id: 'AF0110', 
        name: { en: 'District 10', prs: 'ناحیه ۱۰' },
        places: [
          { id: 'AF0110001', name: { en: 'Wazir Akbar Khan', prs: 'وزیر اکبر خان' } },
          { id: 'AF0110002', name: { en: 'Qala-e-Fathullah', prs: 'قلعه فتح الله' } },
          { id: 'AF0110003', name: { en: 'Sherpur', prs: 'شیرپور' } },
          { id: 'AF0110004', name: { en: 'Bibi Mahro', prs: 'بی بی مهرو' } },
        ]
      },
      { 
        id: 'AF0111', 
        name: { en: 'District 11', prs: 'ناحیه ۱۱' },
        places: [
          { id: 'AF0111001', name: { en: 'Khair Khana', prs: 'خیر خانه' } },
          { id: 'AF0111002', name: { en: 'Qala-e-Najara', prs: 'قلعه نجاره' } },
          { id: 'AF0111003', name: { en: 'Hazara-e-Baghal', prs: 'هزاره بغل' } },
        ]
      },
      { 
        id: 'AF0112', 
        name: { en: 'District 12', prs: 'ناحیه ۱۲' },
        places: [
          { id: 'AF0112001', name: { en: 'Ahmad Shah Baba Mina', prs: 'احمد شاه بابا مینه' } },
          { id: 'AF0112002', name: { en: 'Arzan Qimat', prs: 'ارزان قیمت' } },
          { id: 'AF0112003', name: { en: 'But Khak', prs: 'بت خاک' } },
          { id: 'AF0112004', name: { en: 'Shina', prs: 'شینه' } },
        ]
      },
      { 
        id: 'AF0113', 
        name: { en: 'District 13', prs: 'ناحیه ۱۳' },
        places: [
          { id: 'AF0113001', name: { en: 'Dasht-e-Barchi', prs: 'دشت برچی' } },
          { id: 'AF0113002', name: { en: 'Bist Hazari', prs: 'بیست هزاری' } },
          { id: 'AF0113003', name: { en: 'Omid-e-Sabz Township', prs: 'شهرک امید سبز' } },
        ]
      },
      { 
        id: 'AF0114', 
        name: { en: 'District 14', prs: 'ناحیه ۱۴' },
        places: [
          { id: 'AF0114001', name: { en: 'Paghman', prs: 'پغمان' } },
        ]
      },
      { 
        id: 'AF0115', 
        name: { en: 'District 15', prs: 'ناحیه ۱۵' },
        places: [
          { id: 'AF0115001', name: { en: 'Kabul Airport', prs: 'میدان هوایی کابل' } },
          { id: 'AF0115002', name: { en: 'Qasaba', prs: 'قصبه' } },
          { id: 'AF0115003', name: { en: 'Khwaja Rawash', prs: 'خواجه رواش' } },
          { id: 'AF0115004', name: { en: 'Khwaja Bughra', prs: 'خواجه بغره' } },
        ]
      },
      { 
        id: 'AF0116', 
        name: { en: 'District 16', prs: 'ناحیه ۱۶' },
        places: [
          { id: 'AF0116001', name: { en: 'First Macroyan', prs: 'مکروریان اول' } },
          { id: 'AF0116002', name: { en: 'Qala-e-Zaman Khan', prs: 'قلعه زمان خان' } },
          { id: 'AF0116003', name: { en: 'Cement Khana', prs: 'سمنت خانه' } },
        ]
      },
      { 
        id: 'AF0117', 
        name: { en: 'District 17', prs: 'ناحیه ۱۷' },
        places: [
          { id: 'AF0117001', name: { en: 'Kotal-e-Khair Khana', prs: 'کوتل خیر خانه' } },
          { id: 'AF0117002', name: { en: 'Shakardara', prs: 'شکر دره' } },
        ]
      },
      { 
        id: 'AF0118', 
        name: { en: 'District 18', prs: 'ناحیه ۱۸' },
        places: [
          { id: 'AF0118001', name: { en: 'Deh Sabz', prs: 'ده سبز' } },
          { id: 'AF0118002', name: { en: 'Tara Khel', prs: 'تره خیل' } },
          { id: 'AF0118003', name: { en: 'Bakhtiaran', prs: 'بختیاران' } },
        ]
      },
      { 
        id: 'AF0119', 
        name: { en: 'District 19', prs: 'ناحیه ۱۹' },
        places: [
          { id: 'AF0119001', name: { en: 'Pul-e-Charkhi', prs: 'پل چرخی' } },
        ]
      },
      { 
        id: 'AF0120', 
        name: { en: 'District 20', prs: 'ناحیه ۲۰' },
        places: [
          { id: 'AF0120001', name: { en: 'Chahar Asyab', prs: 'چهار آسیاب' } },
        ]
      },
      { 
        id: 'AF0121', 
        name: { en: 'District 21', prs: 'ناحیه ۲۱' },
        places: [
          { id: 'AF0121001', name: { en: 'Hud Khel', prs: 'هود خیل' } },
        ]
      },
      { 
        id: 'AF0122', 
        name: { en: 'District 22', prs: 'ناحیه ۲۲' },
        places: [
          { id: 'AF0122001', name: { en: 'Shewaki', prs: 'شیوکی' } },
        ]
      },
    ],
  },
  {
    id: 'AF32',
    name: { en: 'Herat', prs: 'هرات' },
    districtCount: 16,
    geo: { lat: '34.197', lon: '62.131' },
    districts: [
      { 
        id: 'AF3201', 
        name: { en: 'Herat', prs: 'هرات' },
        places: [
          { id: 'AF3201001', name: { en: 'Herat Citadel', prs: 'ارگ هرات' } },
          { id: 'AF3201002', name: { en: 'Jami Mosque', prs: 'مسجد جامع' } },
          { id: 'AF3201003', name: { en: 'Musalla Complex', prs: 'مجموعه مصلی' } },
          { id: 'AF3201004', name: { en: 'Chahar Suq', prs: 'چهارسوق' } },
          { id: 'AF3201005', name: { en: 'Darb-e-Iraq', prs: 'درب عراق' } },
          { id: 'AF3201006', name: { en: 'Darb-e-Kandahar', prs: 'درب کندهار' } },
          { id: 'AF3201007', name: { en: 'Shahr-e-Naw', prs: 'شهر نو' } },
          { id: 'AF3201008', name: { en: 'Bagh-e-Azadi', prs: 'باغ آزادی' } },
        ]
      },
      { 
        id: 'AF3202', 
        name: { en: 'Injil', prs: 'انجیل' },
        places: [
          { id: 'AF3202001', name: { en: 'Gozargah', prs: 'گذرگاه' } },
          { id: 'AF3202002', name: { en: 'Jebrael', prs: 'جبرائیل' } },
          { id: 'AF3202003', name: { en: 'Takht-e-Safar', prs: 'تخت سفر' } },
          { id: 'AF3202004', name: { en: 'Bagh-e-Murad', prs: 'باغ مراد' } },
          { id: 'AF3202005', name: { en: 'Gawhar Shad area', prs: 'منطقه گوهرشاد' } },
        ]
      },
      { 
        id: 'AF3203', 
        name: { en: 'Guzara', prs: 'گذره' },
        places: [
          { id: 'AF3203001', name: { en: 'Herat Airport', prs: 'میدان هوایی هرات' } },
          { id: 'AF3203002', name: { en: 'Guzara Bazaar', prs: 'بازار گذره' } },
          { id: 'AF3203003', name: { en: 'Industrial Park', prs: 'پارک صنعتی' } },
          { id: 'AF3203004', name: { en: 'Siyawshan', prs: 'سیاوشان' } },
        ]
      },
      { 
        id: 'AF3204', 
        name: { en: 'Karukh', prs: 'کرخ' },
        places: [
          { id: 'AF3204001', name: { en: 'Karukh Bazaar', prs: 'بازار کرخ' } },
          { id: 'AF3204002', name: { en: 'Karukh Valley', prs: 'دره کرخ' } },
        ]
      },
      { 
        id: 'AF3205', 
        name: { en: 'Pashtun Zarghun', prs: 'پشتون زرغون' },
        places: [
          { id: 'AF3205001', name: { en: 'Pashtun Zarghun Bazaar', prs: 'بازار پشتون زرغون' } },
          { id: 'AF3205002', name: { en: 'Marwa', prs: 'مروه' } },
          { id: 'AF3205003', name: { en: 'Hari River Valley', prs: 'دره هری رود' } },
        ]
      },
      { 
        id: 'AF3206', 
        name: { en: 'Obe', prs: 'اوبه' },
        places: [
          { id: 'AF3206001', name: { en: 'Obe Bazaar', prs: 'بازار اوبه' } },
          { id: 'AF3206002', name: { en: 'Obe Hot Springs', prs: 'چشمه های آب گرم اوبه' } },
          { id: 'AF3206003', name: { en: 'Hari River Valley', prs: 'دره هری رود' } },
        ]
      },
      { 
        id: 'AF3207', 
        name: { en: 'Chishti Sharif', prs: 'چشتی شریف' },
        places: [
          { id: 'AF3207001', name: { en: 'Chishti Sharif Bazaar', prs: 'بازار چشتی شریف' } },
          { id: 'AF3207002', name: { en: 'Chishti Sharif Historical Domes', prs: 'گنبدهای تاریخی چشتی شریف' } },
          { id: 'AF3207003', name: { en: 'Salma Dam', prs: 'بند سلما' } },
        ]
      },
      { 
        id: 'AF3208', 
        name: { en: 'Farsi', prs: 'فارسی' },
        places: [
          { id: 'AF3208001', name: { en: 'Farsi Bazaar', prs: 'بازار فارسی' } },
          { id: 'AF3208002', name: { en: 'Farsi Valley', prs: 'دره فارسی' } },
        ]
      },
      { 
        id: 'AF3209', 
        name: { en: 'Adraskan', prs: 'ادرسکن' },
        places: [
          { id: 'AF3209001', name: { en: 'Adraskan Bazaar', prs: 'بازار ادرسکن' } },
          { id: 'AF3209002', name: { en: 'Adraskan Valley', prs: 'دره ادرسکن' } },
        ]
      },
      { 
        id: 'AF3210', 
        name: { en: 'Shindand', prs: 'شیندند' },
        places: [
          { id: 'AF3210001', name: { en: 'Shindand Bazaar', prs: 'بازار شیندند' } },
          { id: 'AF3210002', name: { en: 'Sabzawar', prs: 'سبزوار' } },
          { id: 'AF3210003', name: { en: 'Shindand Valley', prs: 'دره شیندند' } },
        ]
      },
      { 
        id: 'AF3211', 
        name: { en: 'Kushk (Robat-e-Sangi)', prs: 'کشک (رباط سنگی)' },
        places: [
          { id: 'AF3211001', name: { en: 'Robat-e-Sangi Bazaar', prs: 'بازار رباط سنگی' } },
          { id: 'AF3211002', name: { en: 'Torghundi', prs: 'تورغندی' } },
        ]
      },
      { 
        id: 'AF3212', 
        name: { en: 'Kushk-e-Kohna', prs: 'کشک کهنه' },
        places: [
          { id: 'AF3212001', name: { en: 'Kushk-e-Kohna Bazaar', prs: 'بازار کشک کهنه' } },
          { id: 'AF3212002', name: { en: 'Kushk River Valley', prs: 'دره رود کشک' } },
        ]
      },
      { 
        id: 'AF3213', 
        name: { en: 'Gulran', prs: 'گلران' },
        places: [
          { id: 'AF3213001', name: { en: 'Gulran Bazaar', prs: 'بازار گلران' } },
          { id: 'AF3213002', name: { en: 'Gulran Plains', prs: 'دشت گلران' } },
        ]
      },
      { 
        id: 'AF3214', 
        name: { en: 'Kohsan', prs: 'کهسان' },
        places: [
          { id: 'AF3214001', name: { en: 'Islam Qala', prs: 'اسلام قلعه' } },
          { id: 'AF3214002', name: { en: 'Kohsan Bazaar', prs: 'بازار کهسان' } },
          { id: 'AF3214003', name: { en: 'Islam Qala Border Crossing', prs: 'گذرگاه مرزی اسلام قلعه' } },
        ]
      },
      { 
        id: 'AF3215', 
        name: { en: 'Zinda Jan', prs: 'زنده جان' },
        places: [
          { id: 'AF3215001', name: { en: 'Zinda Jan Bazaar', prs: 'بازار زنده جان' } },
          { id: 'AF3215002', name: { en: 'Hari River Valley', prs: 'دره هری رود' } },
        ]
      },
      { 
        id: 'AF3216', 
        name: { en: 'Ghoryan', prs: 'غوریان' },
        places: [
          { id: 'AF3216001', name: { en: 'Ghoryan Bazaar', prs: 'بازار غوریان' } },
          { id: 'AF3216002', name: { en: 'Ghoryan Railway Station', prs: 'ایستگاه راه آهن غوریان' } },
        ]
      },
    ],
  },
  {
    id: 'AF27',
    name: { en: 'Kandahar', prs: 'کندهار' },
    districtCount: 17,
    geo: { lat: '31.045', lon: '65.71' },
    districts: [
      { 
        id: 'AF2701', 
        name: { en: 'Kandahar', prs: 'کندهار' },
        places: [
          { id: 'AF2701001', name: { en: 'Aino Mina', prs: 'عینو مینه' } },
          { id: 'AF2701002', name: { en: 'Ahmad Shah Baba Mausoleum', prs: 'مقبره احمد شاه بابا' } },
          { id: 'AF2701003', name: { en: 'Kherqa Sharif', prs: 'خرقه شریف' } },
          { id: 'AF2701004', name: { en: 'Shahr-e-Naw', prs: 'شهر نو' } },
          { id: 'AF2701005', name: { en: 'Mirwais Mina', prs: 'میرویس مینه' } },
          { id: 'AF2701006', name: { en: 'Eidgah', prs: 'عیدگاه' } },
          { id: 'AF2701007', name: { en: 'Char Suq', prs: 'چهار سوق' } },
          { id: 'AF2701008', name: { en: 'Sarposa', prs: 'سارپوزه' } },
          { id: 'AF2701009', name: { en: 'Chilzina', prs: 'چهلزینه' } },
          { id: 'AF2701010', name: { en: 'Shah Bazaar', prs: 'شاه بازار' } },
        ]
      },
      { 
        id: 'AF2702', 
        name: { en: 'Arghandab', prs: 'ارغنداب' },
        places: [
          { id: 'AF2702001', name: { en: 'Baba Wali Shrine', prs: 'زیارت بابا ولی' } },
          { id: 'AF2702002', name: { en: 'Arghandab Valley', prs: 'دره ارغنداب' } },
          { id: 'AF2702003', name: { en: 'Kohak', prs: 'کوهک' } },
          { id: 'AF2702004', name: { en: 'Tabin', prs: 'تابین' } },
          { id: 'AF2702005', name: { en: 'Jilawur', prs: 'جیلاور' } },
        ]
      },
      { 
        id: 'AF2703', 
        name: { en: 'Dand', prs: 'دند' },
        places: [
          { id: 'AF2703001', name: { en: 'Dand Bazaar', prs: 'بازار دند' } },
          { id: 'AF2703002', name: { en: 'Karz Village', prs: 'قریه کرز' } },
          { id: 'AF2703003', name: { en: 'Deh-e-Bagh', prs: 'ده باغ' } },
          { id: 'AF2703004', name: { en: 'Nakhonay', prs: 'نخونی' } },
        ]
      },
      { 
        id: 'AF2704', 
        name: { en: 'Daman', prs: 'دامان' },
        places: [
          { id: 'AF2704001', name: { en: 'Kandahar International Airport', prs: 'میدان هوایی بین‌المللی کندهار' } },
          { id: 'AF2704002', name: { en: 'Daman Bazaar', prs: 'بازار دامان' } },
          { id: 'AF2704003', name: { en: 'Mandisar', prs: 'ماندیسار' } },
        ]
      },
      { 
        id: 'AF2705', 
        name: { en: 'Panjwayi', prs: 'پنجوایی' },
        places: [
          { id: 'AF2705001', name: { en: 'Panjwayi Bazaar', prs: 'بازار پنجوایی' } },
          { id: 'AF2705002', name: { en: 'Bazar-e-Panjwayi', prs: 'بازار پنجوایی' } },
          { id: 'AF2705003', name: { en: 'Zangabad', prs: 'زنگ آباد' } },
          { id: 'AF2705004', name: { en: 'Mushan', prs: 'موشان' } },
          { id: 'AF2705005', name: { en: 'Talokan', prs: 'طالقان' } },
        ]
      },
      { 
        id: 'AF2706', 
        name: { en: 'Zhari', prs: 'ژیری' },
        places: [
          { id: 'AF2706001', name: { en: 'Sangsar', prs: 'سنگسار' } },
          { id: 'AF2706002', name: { en: 'Pashmul', prs: 'پشمل' } },
          { id: 'AF2706003', name: { en: 'Howz-e-Madad', prs: 'حوض مدد' } },
          { id: 'AF2706004', name: { en: 'Senjaray', prs: 'سنجری' } },
        ]
      },
      { 
        id: 'AF2707', 
        name: { en: 'Maiwand', prs: 'میوند' },
        places: [
          { id: 'AF2707001', name: { en: 'Maiwand Bazaar', prs: 'بازار میوند' } },
          { id: 'AF2707002', name: { en: 'Khak-e-Chopan', prs: 'خاک چوپان' } },
          { id: 'AF2707003', name: { en: 'Band-e-Timor', prs: 'بند تیمور' } },
          { id: 'AF2707004', name: { en: 'Maiwand Historical Battlefield', prs: 'میدان جنگ تاریخی میوند' } },
        ]
      },
      { 
        id: 'AF2708', 
        name: { en: 'Khakrez', prs: 'خاکریز' },
        places: [
          { id: 'AF2708001', name: { en: 'Shah Agha Shrine', prs: 'زیارت شاه آغا' } },
          { id: 'AF2708002', name: { en: 'Khakrez Valley', prs: 'دره خاکریز' } },
          { id: 'AF2708003', name: { en: 'Khakrez Bazaar', prs: 'بازار خاکریز' } },
        ]
      },
      { 
        id: 'AF2709', 
        name: { en: 'Shah Wali Kot', prs: 'شاه ولی کوت' },
        places: [
          { id: 'AF2709001', name: { en: 'Dahla Dam', prs: 'بند دهله' } },
          { id: 'AF2709002', name: { en: 'Shah Wali Kot Bazaar', prs: 'بازار شاه ولی کوت' } },
          { id: 'AF2709003', name: { en: 'Arghandab River Valley', prs: 'دره رود ارغنداب' } },
        ]
      },
      { 
        id: 'AF2710', 
        name: { en: 'Arghistan', prs: 'ارغستان' },
        places: [
          { id: 'AF2710001', name: { en: 'Arghistan Bazaar', prs: 'بازار ارغستان' } },
          { id: 'AF2710002', name: { en: 'Arghistan Valley', prs: 'دره ارغستان' } },
          { id: 'AF2710003', name: { en: 'Arghistan River', prs: 'رود ارغستان' } },
        ]
      },
      { 
        id: 'AF2711', 
        name: { en: 'Maruf', prs: 'معروف' },
        places: [
          { id: 'AF2711001', name: { en: 'Maruf Bazaar', prs: 'بازار معروف' } },
          { id: 'AF2711002', name: { en: 'Maruf Valley', prs: 'دره معروف' } },
        ]
      },
      { 
        id: 'AF2712', 
        name: { en: 'Spin Boldak', prs: 'سپین بولدک' },
        places: [
          { id: 'AF2712001', name: { en: 'Wesh Bazaar', prs: 'بازار ویش' } },
          { id: 'AF2712002', name: { en: 'Spin Boldak Bazaar', prs: 'بازار سپین بولدک' } },
          { id: 'AF2712003', name: { en: 'Spin Boldak Border Crossing', prs: 'گذرگاه مرزی سپین بولدک' } },
        ]
      },
      { 
        id: 'AF2713', 
        name: { en: 'Shorabak', prs: 'شورابک' },
        places: [
          { id: 'AF2713001', name: { en: 'Shorabak Bazaar', prs: 'بازار شورابک' } },
          { id: 'AF2713002', name: { en: 'Shorabak Desert', prs: 'صحرای شورابک' } },
        ]
      },
      { 
        id: 'AF2714', 
        name: { en: 'Reg', prs: 'ریگ' },
        places: [
          { id: 'AF2714001', name: { en: 'Registan Desert', prs: 'صحرای ریگستان' } },
          { id: 'AF2714002', name: { en: 'Reg district center', prs: 'مرکز ولسوالی ریگ' } },
        ]
      },
      { 
        id: 'AF2715', 
        name: { en: 'Ghorak', prs: 'غورک' },
        places: [
          { id: 'AF2715001', name: { en: 'Ghorak Bazaar', prs: 'بازار غورک' } },
          { id: 'AF2715002', name: { en: 'Ghorak Valley', prs: 'دره غورک' } },
        ]
      },
      { 
        id: 'AF2716', 
        name: { en: 'Nesh', prs: 'نیش' },
        places: [
          { id: 'AF2716001', name: { en: 'Nesh Bazaar', prs: 'بازار نیش' } },
          { id: 'AF2716002', name: { en: 'Nesh Valley', prs: 'دره نیش' } },
        ]
      },
      { 
        id: 'AF2717', 
        name: { en: 'Miyanishin', prs: 'میان نشین' },
        places: [
          { id: 'AF2717001', name: { en: 'Miyanishin Bazaar', prs: 'بازار میان نشین' } },
          { id: 'AF2717002', name: { en: 'Miyanishin Valley', prs: 'دره میان نشین' } },
        ]
      },
    ],
  },
  {
    id: 'AF21',
    name: { en: 'Balkh', prs: 'بلخ' },
    districtCount: 15,
    geo: { lat: '36.67', lon: '67.078' },
    districts: [
      { 
        id: 'AF2101', 
        name: { en: 'Mazar-e-Sharif', prs: 'مزار شریف' },
        places: [
          { id: 'AF2101001', name: { en: 'Blue Mosque (Rawza-e-Sharif)', prs: 'مسجد کبود (روضه شریف)' } },
          { id: 'AF2101002', name: { en: 'Karte Ariana', prs: 'کارته آریانا' } },
          { id: 'AF2101003', name: { en: 'Karte Bakhtar', prs: 'کارته بختر' } },
          { id: 'AF2101004', name: { en: 'Shahr-e-Naw', prs: 'شهر نو' } },
          { id: 'AF2101005', name: { en: 'Kefayat Market', prs: 'بازار کفایت' } },
          { id: 'AF2101006', name: { en: 'Darwaza-e-Balkh', prs: 'دروازه بلخ' } },
          { id: 'AF2101007', name: { en: 'Darwaza-e-Tashqurghan', prs: 'دروازه تاشقرغان' } },
        ]
      },
      { 
        id: 'AF2102', 
        name: { en: 'Balkh', prs: 'بلخ' },
        places: [
          { id: 'AF2102001', name: { en: 'Ancient Balkh', prs: 'بلخ باستان' } },
          { id: 'AF2102002', name: { en: 'Bala Hisar', prs: 'بالا حصار' } },
          { id: 'AF2102003', name: { en: 'Haji Piyada Mosque', prs: 'مسجد حاجی پیاده' } },
          { id: 'AF2102004', name: { en: 'Rabia Balkhi Tomb', prs: 'مقبره رابعه بلخی' } },
          { id: 'AF2102005', name: { en: 'Khwaja Abu Nasr Parsa Shrine', prs: 'زیارت خواجه ابونصر پارسا' } },
          { id: 'AF2102006', name: { en: 'Balkh Bazaar', prs: 'بازار بلخ' } },
        ]
      },
      { 
        id: 'AF2103', 
        name: { en: 'Dehdadi', prs: 'دهدادی' },
        places: [
          { id: 'AF2103001', name: { en: 'Dehdadi Bazaar', prs: 'بازار دهدادی' } },
          { id: 'AF2103002', name: { en: 'Dehdadi agricultural areas', prs: 'مناطق زراعتی دهدادی' } },
        ]
      },
      { 
        id: 'AF2104', 
        name: { en: 'Nahr-e-Shahi', prs: 'نهر شاهی' },
        places: [
          { id: 'AF2104001', name: { en: 'Nahr-e-Shahi', prs: 'نهر شاهی' } },
          { id: 'AF2104002', name: { en: 'Qala-e-Jangi', prs: 'قلعه جنگی' } },
        ]
      },
      { 
        id: 'AF2105', 
        name: { en: 'Khulm (Tashqurghan)', prs: 'خلم (تاشقرغان)' },
        places: [
          { id: 'AF2105001', name: { en: 'Tashqurghan Bazaar', prs: 'بازار تاشقرغان' } },
          { id: 'AF2105002', name: { en: 'Bagh-e-Jahan Nama Palace', prs: 'قصر باغ جهان نما' } },
          { id: 'AF2105003', name: { en: 'Khulm Valley', prs: 'دره خلم' } },
        ]
      },
      { 
        id: 'AF2106', 
        name: { en: 'Marmul', prs: 'مارمل' },
        places: [
          { id: 'AF2106001', name: { en: 'Marmul Valley', prs: 'دره مارمل' } },
          { id: 'AF2106002', name: { en: 'Marmul district center', prs: 'مرکز ولسوالی مارمل' } },
        ]
      },
      { 
        id: 'AF2107', 
        name: { en: 'Charkint', prs: 'چارکنت' },
        places: [
          { id: 'AF2107001', name: { en: 'Charkint Valley', prs: 'دره چارکنت' } },
          { id: 'AF2107002', name: { en: 'Charkint district center', prs: 'مرکز ولسوالی چارکنت' } },
        ]
      },
      { 
        id: 'AF2108', 
        name: { en: 'Sholgara', prs: 'شولگره' },
        places: [
          { id: 'AF2108001', name: { en: 'Sholgara Bazaar', prs: 'بازار شولگره' } },
          { id: 'AF2108002', name: { en: 'Sholgara Valley', prs: 'دره شولگره' } },
          { id: 'AF2108003', name: { en: 'Balkh River', prs: 'رود بلخ' } },
        ]
      },
      { 
        id: 'AF2109', 
        name: { en: 'Chamtal', prs: 'چمتال' },
        places: [
          { id: 'AF2109001', name: { en: 'Chamtal Bazaar', prs: 'بازار چمتال' } },
          { id: 'AF2109002', name: { en: 'Chamtal agricultural areas', prs: 'مناطق زراعتی چمتال' } },
        ]
      },
      { 
        id: 'AF2110', 
        name: { en: 'Char Bolak', prs: 'چاربولک' },
        places: [
          { id: 'AF2110001', name: { en: 'Char Bolak district center', prs: 'مرکز ولسوالی چاربولک' } },
          { id: 'AF2110002', name: { en: 'agricultural settlements', prs: 'سکونتگاه‌های زراعتی' } },
        ]
      },
      { 
        id: 'AF2111', 
        name: { en: 'Dawlatabad', prs: 'دولت آباد' },
        places: [
          { id: 'AF2111001', name: { en: 'Dawlatabad Bazaar', prs: 'بازار دولت آباد' } },
          { id: 'AF2111002', name: { en: 'Dawlatabad agricultural areas', prs: 'مناطق زراعتی دولت آباد' } },
        ]
      },
      { 
        id: 'AF2112', 
        name: { en: 'Shortepa', prs: 'شورتپه' },
        places: [
          { id: 'AF2112001', name: { en: 'Shortepa district center', prs: 'مرکز ولسوالی شورتپه' } },
          { id: 'AF2112002', name: { en: 'Amu Darya riverside settlements', prs: 'سکونتگاه‌های کناره آمودریا' } },
        ]
      },
      { 
        id: 'AF2113', 
        name: { en: 'Kaldar', prs: 'کلدار' },
        places: [
          { id: 'AF2113001', name: { en: 'Hairatan Port', prs: 'بندر حیرتان' } },
          { id: 'AF2113002', name: { en: 'Hairatan Railway Station', prs: 'ایستگاه راه آهن حیرتان' } },
          { id: 'AF2113003', name: { en: 'Afghanistan–Uzbekistan Friendship Bridge', prs: 'پل دوستی افغانستان-ازبکستان' } },
        ]
      },
      { 
        id: 'AF2114', 
        name: { en: 'Kishindih', prs: 'کشنده' },
        places: [
          { id: 'AF2114001', name: { en: 'Kishindih Valley', prs: 'دره کشنده' } },
          { id: 'AF2114002', name: { en: 'Kishindih district center', prs: 'مرکز ولسوالی کشنده' } },
        ]
      },
      { 
        id: 'AF2115', 
        name: { en: 'Zari', prs: 'زاری' },
        places: [
          { id: 'AF2115001', name: { en: 'Zari Valley', prs: 'دره زاری' } },
          { id: 'AF2115002', name: { en: 'Zari district center', prs: 'مرکز ولسوالی زاری' } },
        ]
      },
    ],
  },
  {
    id: 'AF06',
    name: { en: 'Nangarhar', prs: 'ننگرهار' },
    districtCount: 22,
    geo: { lat: '34.274', lon: '70.476' },
    districts: [
      { 
        id: 'AF0601', 
        name: { en: 'Jalalabad', prs: 'جلال‌آباد' },
        places: [
          { id: 'AF0601001', name: { en: 'Talashi Chowk', prs: 'چوک طلاشی' } },
          { id: 'AF0601002', name: { en: 'Mukhaberat Chowk', prs: 'چوک مخابرات' } },
          { id: 'AF0601003', name: { en: 'Pashtunistan Square', prs: 'میدان پشتونستان' } },
          { id: 'AF0601004', name: { en: 'Eidgah', prs: 'عیدگاه' } },
          { id: 'AF0601005', name: { en: 'Siraj-ul-Emarat', prs: 'سراج العماره' } },
          { id: 'AF0601006', name: { en: 'Amir Shaheed Garden', prs: 'باغ امیر شهید' } },
          { id: 'AF0601007', name: { en: 'Nangarhar University area', prs: 'منطقه پوهنتون ننگرهار' } },
        ]
      },
      { 
        id: 'AF0602', 
        name: { en: 'Behsud', prs: 'بهسود' },
        places: [
          { id: 'AF0602001', name: { en: 'Behsud Bridge', prs: 'پل بهسود' } },
          { id: 'AF0602002', name: { en: 'Qasimabad', prs: 'قاسم آباد' } },
          { id: 'AF0602003', name: { en: 'Samarkhel', prs: 'سمرخیل' } },
          { id: 'AF0602004', name: { en: 'Sheikh Misri', prs: 'شیخ مصری' } },
        ]
      },
      { 
        id: 'AF0603', 
        name: { en: 'Surkh Rod', prs: 'سرخ رود' },
        places: [
          { id: 'AF0603001', name: { en: 'Sultanpur', prs: 'سلطان پور' } },
          { id: 'AF0603002', name: { en: 'Fatehabad', prs: 'فتح آباد' } },
          { id: 'AF0603003', name: { en: 'Surkh Rod Bazaar', prs: 'بازار سرخ رود' } },
        ]
      },
      { 
        id: 'AF0604', 
        name: { en: 'Kama', prs: 'کامه' },
        places: [
          { id: 'AF0604001', name: { en: 'Kama Bazaar', prs: 'بازار کامه' } },
          { id: 'AF0604002', name: { en: 'Sanger Saray', prs: 'سنگر سرای' } },
          { id: 'AF0604003', name: { en: 'Kama Valley', prs: 'دره کامه' } },
        ]
      },
      { 
        id: 'AF0605', 
        name: { en: 'Kuz Kunar (Khewa)', prs: 'کوز کنر (خیوه)' },
        places: [
          { id: 'AF0605001', name: { en: 'Khewa Bazaar', prs: 'بازار خیوه' } },
          { id: 'AF0605002', name: { en: 'Khewa Valley', prs: 'دره خیوه' } },
        ]
      },
      { 
        id: 'AF0606', 
        name: { en: 'Dara-e-Nur', prs: 'دره نور' },
        places: [
          { id: 'AF0606001', name: { en: 'Dara-e-Nur Valley', prs: 'دره نور' } },
          { id: 'AF0606002', name: { en: 'Qala-e-Shahi', prs: 'قلعه شاهی' } },
        ]
      },
      { 
        id: 'AF0607', 
        name: { en: 'Goshta', prs: 'گوشته' },
        places: [
          { id: 'AF0607001', name: { en: 'Goshta Bazaar', prs: 'بازار گوشته' } },
          { id: 'AF0607002', name: { en: 'Goshta Valley', prs: 'دره گوشته' } },
        ]
      },
      { 
        id: 'AF0608', 
        name: { en: 'Lal Pur', prs: 'لعل پور' },
        places: [
          { id: 'AF0608001', name: { en: 'Lal Pur Bazaar', prs: 'بازار لعل پور' } },
          { id: 'AF0608002', name: { en: 'Kabul River Valley', prs: 'دره رود کابل' } },
        ]
      },
      { 
        id: 'AF0609', 
        name: { en: 'Mohmand Dara', prs: 'مومند دره' },
        places: [
          { id: 'AF0609001', name: { en: 'Torkham', prs: 'تورخم' } },
          { id: 'AF0609002', name: { en: 'Dakka', prs: 'دکه' } },
          { id: 'AF0609003', name: { en: 'Hazar Naw', prs: 'هزار نو' } },
          { id: 'AF0609004', name: { en: 'Torkham Bazaar', prs: 'بازار تورخم' } },
        ]
      },
      { 
        id: 'AF0610', 
        name: { en: 'Bati Kot', prs: 'باتی کوت' },
        places: [
          { id: 'AF0610001', name: { en: 'Bati Kot Bazaar', prs: 'بازار باتی کوت' } },
          { id: 'AF0610002', name: { en: 'Farm-e-Chahar', prs: 'فرم چهار' } },
        ]
      },
      { 
        id: 'AF0611', 
        name: { en: 'Rodat', prs: 'رودات' },
        places: [
          { id: 'AF0611001', name: { en: 'Rodat Bazaar', prs: 'بازار رودات' } },
          { id: 'AF0611002', name: { en: 'Hesarak Village', prs: 'قریه حصارک' } },
        ]
      },
      { 
        id: 'AF0612', 
        name: { en: 'Chaparhar', prs: 'چپرهار' },
        places: [
          { id: 'AF0612001', name: { en: 'Chaparhar Bazaar', prs: 'بازار چپرهار' } },
          { id: 'AF0612002', name: { en: 'Chaparhar Valley', prs: 'دره چپرهار' } },
        ]
      },
      { 
        id: 'AF0613', 
        name: { en: 'Pachir Aw Agam', prs: 'پچیر و آگام' },
        places: [
          { id: 'AF0613001', name: { en: 'Tora Bora', prs: 'توره بوره' } },
          { id: 'AF0613002', name: { en: 'Pachir Valley', prs: 'دره پچیر' } },
          { id: 'AF0613003', name: { en: 'Agam Valley', prs: 'دره آگام' } },
        ]
      },
      { 
        id: 'AF0614', 
        name: { en: 'Khogyani', prs: 'خوگیانی' },
        places: [
          { id: 'AF0614001', name: { en: 'Kaga Bazaar', prs: 'بازار کاګه' } },
          { id: 'AF0614002', name: { en: 'Wazir', prs: 'وزیر' } },
          { id: 'AF0614003', name: { en: 'Memla', prs: 'میمله' } },
          { id: 'AF0614004', name: { en: 'Memla Gardens', prs: 'باغ‌های میمله' } },
        ]
      },
      { 
        id: 'AF0615', 
        name: { en: 'Sherzad', prs: 'شیرزاد' },
        places: [
          { id: 'AF0615001', name: { en: 'Markikhel', prs: 'مرکی خیل' } },
          { id: 'AF0615002', name: { en: 'Sherzad Valley', prs: 'دره شیرزاد' } },
        ]
      },
      { 
        id: 'AF0616', 
        name: { en: 'Hesarak', prs: 'حصارک' },
        places: [
          { id: 'AF0616001', name: { en: 'Hesarak Bazaar', prs: 'بازار حصارک' } },
          { id: 'AF0616002', name: { en: 'Hesarak Valley', prs: 'دره حصارک' } },
        ]
      },
      { 
        id: 'AF0617', 
        name: { en: 'Shinwar', prs: 'شینوار' },
        places: [
          { id: 'AF0617001', name: { en: 'Ghani Khel Bazaar', prs: 'بازار غنی خیل' } },
          { id: 'AF0617002', name: { en: 'Markoh', prs: 'مارکوه' } },
        ]
      },
      { 
        id: 'AF0618', 
        name: { en: 'Achin', prs: 'اچین' },
        places: [
          { id: 'AF0618001', name: { en: 'Shadal Bazaar', prs: 'بازار شادل' } },
          { id: 'AF0618002', name: { en: 'Mamand Valley', prs: 'دره ممند' } },
          { id: 'AF0618003', name: { en: 'Pekha Valley', prs: 'دره پیخه' } },
        ]
      },
      { 
        id: 'AF0619', 
        name: { en: 'Nazyan', prs: 'نازیان' },
        places: [
          { id: 'AF0619001', name: { en: 'Nazyan Valley', prs: 'دره نازیان' } },
          { id: 'AF0619002', name: { en: 'Nazyan district center', prs: 'مرکز ولسوالی نازیان' } },
        ]
      },
      { 
        id: 'AF0620', 
        name: { en: 'Dur Baba', prs: 'در بابا' },
        places: [
          { id: 'AF0620001', name: { en: 'Dur Baba Shrine', prs: 'زیارت در بابا' } },
          { id: 'AF0620002', name: { en: 'Dur Baba district center', prs: 'مرکز ولسوالی در بابا' } },
        ]
      },
      { 
        id: 'AF0621', 
        name: { en: 'Kot', prs: 'کوت' },
        places: [
          { id: 'AF0621001', name: { en: 'Kot Bazaar', prs: 'بازار کوت' } },
          { id: 'AF0621002', name: { en: 'Seh Paye', prs: 'سه پایه' } },
        ]
      },
      { 
        id: 'AF0622', 
        name: { en: 'Deh Bala (Haska Mina)', prs: 'ده بالا (هسکه مینه)' },
        places: [
          { id: 'AF0622001', name: { en: 'Haska Mina Bazaar', prs: 'بازار هسکه مینه' } },
          { id: 'AF0622002', name: { en: 'Gorgoray', prs: 'ګرګوری' } },
        ]
      },
    ],
  },
  {
    id: 'AF11',
    name: { en: 'Ghazni', prs: 'غزنی' },
    districtCount: 19,
    geo: { lat: '33.316', lon: '67.811' },
    districts: [
      { id: 'AF1101', name: { en: 'Ghazni City', prs: 'شهر غزنی' } },
      { id: 'AF1102', name: { en: 'Jaghatu', prs: 'جاغتو' } },
      { id: 'AF1103', name: { en: 'Jaghori', prs: 'جاغوری' } },
      { id: 'AF1104', name: { en: 'Qarabagh', prs: 'قره باغ' } },
      { id: 'AF1105', name: { en: 'Dehyak', prs: 'دهیک' } },
    ],
  },
  {
    id: 'AF10',
    name: { en: 'Bamyan', prs: 'بامیان' },
    districtCount: 7,
    geo: { lat: '34.804', lon: '67.234' },
    districts: [
      { id: 'AF1001', name: { en: 'Bamyan Center', prs: 'مرکز بامیان' } },
      { id: 'AF1002', name: { en: 'Yakawlang', prs: 'یکاولنگ' } },
      { id: 'AF1003', name: { en: 'Panjab', prs: 'پنجاب' } },
      { id: 'AF1004', name: { en: 'Waras', prs: 'ورس' } },
    ],
  },
  {
    id: 'AF03',
    name: { en: 'Parwan', prs: 'پروان' },
    districtCount: 10,
    geo: { lat: '34.958', lon: '68.886' },
    districts: [
      { id: 'AF0301', name: { en: 'Charikar', prs: 'چاریکار' } },
      { id: 'AF0302', name: { en: 'Jabal-us-Saraj', prs: 'جبل السراج' } },
      { id: 'AF0303', name: { en: 'Bagram', prs: 'بگرام' } },
      { id: 'AF0304', name: { en: 'Salang', prs: 'سالنگ' } },
    ],
  },
  {
    id: 'AF04',
    name: { en: 'Maidan Wardak', prs: 'میدان وردک' },
    districtCount: 9,
    geo: { lat: '34.303', lon: '68.218' },
    districts: [
      { id: 'AF0401', name: { en: 'Maidan Shahr', prs: 'میدان شهر' } },
      { id: 'AF0402', name: { en: 'Jalrez', prs: 'جلریز' } },
      { id: 'AF0403', name: { en: 'Nerkh', prs: 'نرخ' } },
      { id: 'AF0404', name: { en: 'Chak', prs: 'چک' } },
    ],
  },
  {
    id: 'AF02',
    name: { en: 'Kapisa', prs: 'کاپیسا' },
    districtCount: 7,
    geo: { lat: '34.963', lon: '69.623' },
    districts: [
      { id: 'AF0201', name: { en: 'Mahmud-i-Raqi', prs: 'محمود راقی' } },
      { id: 'AF0202', name: { en: 'Kohistan', prs: 'کوهستان' } },
      { id: 'AF0203', name: { en: 'Kohband', prs: 'کوهبند' } },
      { id: 'AF0204', name: { en: 'Nijrab', prs: 'نجراب' } },
    ],
  },
  {
    id: 'AF07',
    name: { en: 'Laghman', prs: 'لغمان' },
    districtCount: 5,
    geo: { lat: '34.764', lon: '70.16' },
    districts: [
      { id: 'AF0701', name: { en: 'Mehtarlam', prs: 'مهترلام' } },
      { id: 'AF0702', name: { en: 'Alingar', prs: 'علینگار' } },
      { id: 'AF0703', name: { en: 'Alishing', prs: 'الیشنگ' } },
      { id: 'AF0704', name: { en: 'Dawlat Shah', prs: 'دولت شاه' } },
    ],
  },
  {
    id: 'AF15',
    name: { en: 'Kunar', prs: 'کنر' },
    districtCount: 15,
    geo: { lat: '34.966', lon: '71.094' },
    districts: [
      { id: 'AF1501', name: { en: 'Asadabad', prs: 'اسدآباد' } },
      { id: 'AF1502', name: { en: 'Nari', prs: 'نری' } },
      { id: 'AF1503', name: { en: 'Chapa Dara', prs: 'چپه دره' } },
      { id: 'AF1504', name: { en: 'Khas Kunar', prs: 'خاص کنر' } },
    ],
  },
  {
    id: 'AF16',
    name: { en: 'Nuristan', prs: 'نورستان' },
    districtCount: 8,
    geo: { lat: '35.417', lon: '70.788' },
    districts: [
      { id: 'AF1601', name: { en: 'Parun', prs: 'پارون' } },
      { id: 'AF1602', name: { en: 'Waygal', prs: 'وایگل' } },
      { id: 'AF1603', name: { en: 'Kamdesh', prs: 'کامدیش' } },
    ],
  },
  {
    id: 'AF17',
    name: { en: 'Badakhshan', prs: 'بدخشان' },
    districtCount: 28,
    geo: { lat: '37.038', lon: '71.456' },
    districts: [
      { id: 'AF1701', name: { en: 'Fayzabad', prs: 'فیض‌آباد' } },
      { id: 'AF1702', name: { en: 'Jurm', prs: 'جرم' } },
      { id: 'AF1703', name: { en: 'Baharak', prs: 'بهارک' } },
      { id: 'AF1704', name: { en: 'Argo', prs: 'ارگو' } },
    ],
  },
  {
    id: 'AF18',
    name: { en: 'Takhar', prs: 'تخار' },
    districtCount: 17,
    geo: { lat: '36.702', lon: '69.779' },
    districts: [
      { id: 'AF1801', name: { en: 'Taloqan', prs: 'تالقان' } },
      { id: 'AF1802', name: { en: 'Khwaja Ghar', prs: 'خواجه غار' } },
      { id: 'AF1803', name: { en: 'Rustaq', prs: 'رستاق' } },
      { id: 'AF1804', name: { en: 'Farkhar', prs: 'فرخار' } },
    ],
  },
  {
    id: 'AF19',
    name: { en: 'Kunduz', prs: 'کندز' },
    districtCount: 7,
    geo: { lat: '36.843', lon: '68.746' },
    districts: [
      { id: 'AF1901', name: { en: 'Kunduz City', prs: 'شهر کندز' } },
      { id: 'AF1902', name: { en: 'Khan Abad', prs: 'خان آباد' } },
      { id: 'AF1903', name: { en: 'Imam Sahib', prs: 'امام صاحب' } },
      { id: 'AF1904', name: { en: 'Chahar Dara', prs: 'چهار دره' } },
    ],
  },
  {
    id: 'AF09',
    name: { en: 'Baghlan', prs: 'بغلان' },
    districtCount: 15,
    geo: { lat: '35.804', lon: '68.914' },
    districts: [
      { id: 'AF0901', name: { en: 'Pul-e-Khumri', prs: 'پل خمری' } },
      { id: 'AF0902', name: { en: 'Baghlan-e Jadid', prs: 'بغلان جدید' } },
      { id: 'AF0903', name: { en: 'Doshi', prs: 'دوشی' } },
      { id: 'AF0904', name: { en: 'Nahrin', prs: 'نهرین' } },
    ],
  },
  {
    id: 'AF20',
    name: { en: 'Samangan', prs: 'سمنگان' },
    districtCount: 8,
    geo: { lat: '35.972', lon: '67.702' },
    districts: [
      { id: 'AF2001', name: { en: 'Aybak', prs: 'ایبک' } },
      { id: 'AF2002', name: { en: 'Khuram wa Sarbagh', prs: 'خرم و سربغ' } },
      { id: 'AF2003', name: { en: 'Dara-e-Suf Payin', prs: 'دره صوف پایین' } },
    ],
  },
  {
    id: 'AF22',
    name: { en: 'Sar-e-Pul', prs: 'سرپل' },
    districtCount: 7,
    geo: { lat: '35.714', lon: '66.139' },
    districts: [
      { id: 'AF2201', name: { en: 'Sar-e-Pul City', prs: 'شهر سرپل' } },
      { id: 'AF2202', name: { en: 'Sangcharak', prs: 'سنگ چارک' } },
      { id: 'AF2203', name: { en: 'Kohistanat', prs: 'کوهستانات' } },
    ],
  },
  {
    id: 'AF29',
    name: { en: 'Faryab', prs: 'فاریاب' },
    districtCount: 14,
    geo: { lat: '36.06', lon: '64.869' },
    districts: [
      { id: 'AF2901', name: { en: 'Maimana', prs: 'میمنه' } },
      { id: 'AF2902', name: { en: 'Pashtun Kot', prs: 'پشتون کوت' } },
      { id: 'AF2903', name: { en: 'Qaysar', prs: 'قیصار' } },
      { id: 'AF2904', name: { en: 'Almar', prs: 'المار' } },
    ],
  },
  {
    id: 'AF28',
    name: { en: 'Jawzjan', prs: 'جوزجان' },
    districtCount: 11,
    geo: { lat: '36.829', lon: '65.854' },
    districts: [
      { id: 'AF2801', name: { en: 'Sheberghan', prs: 'شبرغان' } },
      { id: 'AF2802', name: { en: 'Aqcha', prs: 'اقچه' } },
      { id: 'AF2803', name: { en: 'Fayzabad', prs: 'فیض‌آباد' } },
      { id: 'AF2804', name: { en: 'Khwaja Dukoh', prs: 'خواجه دوکوه' } },
    ],
  },
  {
    id: 'AF31',
    name: { en: 'Badghis', prs: 'بادغیس' },
    districtCount: 7,
    geo: { lat: '35.137', lon: '63.734' },
    districts: [
      { id: 'AF3101', name: { en: 'Qala-e-Naw', prs: 'قلعه نو' } },
      { id: 'AF3102', name: { en: 'Muqur', prs: 'مقر' } },
      { id: 'AF3103', name: { en: 'Ab Kamari', prs: 'آب کمری' } },
    ],
  },
  {
    id: 'AF23',
    name: { en: 'Ghor', prs: 'غور' },
    districtCount: 10,
    geo: { lat: '34.179', lon: '64.929' },
    districts: [
      { id: 'AF2301', name: { en: 'Chaghcharan', prs: 'چغچران' } },
      { id: 'AF2302', name: { en: 'Shahrak', prs: 'شهرک' } },
      { id: 'AF2303', name: { en: 'Taywara', prs: 'طیوره' } },
      { id: 'AF2304', name: { en: 'Lal wa Sarjangal', prs: 'لعل و سرجنگل' } },
    ],
  },
  {
    id: 'AF33',
    name: { en: 'Farah', prs: 'فراه' },
    districtCount: 11,
    geo: { lat: '32.608', lon: '62.302' },
    districts: [
      { id: 'AF3301', name: { en: 'Farah City', prs: 'شهر فراه' } },
      { id: 'AF3302', name: { en: 'Pusht Rod', prs: 'پشت رود' } },
      { id: 'AF3303', name: { en: 'Farah Rod', prs: 'فراه رود' } },
      { id: 'AF3304', name: { en: 'Khak-e-Safid', prs: 'خاک سفید' } },
    ],
  },
  {
    id: 'AF34',
    name: { en: 'Nimroz', prs: 'نیمروز' },
    districtCount: 5,
    geo: { lat: '30.802', lon: '62.319' },
    districts: [
      { id: 'AF3401', name: { en: 'Zaranj', prs: 'زرنج' } },
      { id: 'AF3402', name: { en: 'Chakhansur', prs: 'چخانسور' } },
      { id: 'AF3403', name: { en: 'Khash Rod', prs: 'خاش رود' } },
    ],
  },
  {
    id: 'AF30',
    name: { en: 'Helmand', prs: 'هلمند' },
    districtCount: 13,
    geo: { lat: '31.154', lon: '64.047' },
    districts: [
      { id: 'AF3001', name: { en: 'Lashkargah', prs: 'لشکرگاه' } },
      { id: 'AF3002', name: { en: 'Nahr-e-Saraj', prs: 'نهر سراج' } },
      { id: 'AF3003', name: { en: 'Nawa-e-Barakzai', prs: 'ناوه برکزی' } },
      { id: 'AF3004', name: { en: 'Garmser', prs: 'گرمسیر' } },
    ],
  },
  {
    id: 'AF25',
    name: { en: 'Uruzgan', prs: 'ارزگان' },
    districtCount: 7,
    geo: { lat: '32.854', lon: '66.059' },
    districts: [
      { id: 'AF2501', name: { en: 'Tirin Kot', prs: 'ترین‌کوت' } },
      { id: 'AF2502', name: { en: 'Chora', prs: 'چوره' } },
      { id: 'AF2503', name: { en: 'Dehrawud', prs: 'دهراوود' } },
    ],
  },
  {
    id: 'AF26',
    name: { en: 'Zabul', prs: 'زابل' },
    districtCount: 11,
    geo: { lat: '32.2', lon: '67.148' },
    districts: [
      { id: 'AF2601', name: { en: 'Qalat', prs: 'قلات' } },
      { id: 'AF2602', name: { en: 'Shah Joy', prs: 'شاه جوی' } },
      { id: 'AF2603', name: { en: 'Arghandab', prs: 'ارغنداب' } },
      { id: 'AF2604', name: { en: 'Mizan', prs: 'میزان' } },
    ],
  },
  {
    id: 'AF12',
    name: { en: 'Paktika', prs: 'پکتیکا' },
    districtCount: 19,
    geo: { lat: '32.477', lon: '68.744' },
    districts: [
      { id: 'AF1201', name: { en: 'Sharan', prs: 'شرن' } },
      { id: 'AF1202', name: { en: 'Zarghun Shahr', prs: 'زرغون شهر' } },
      { id: 'AF1203', name: { en: 'Urgun', prs: 'ارگون' } },
      { id: 'AF1204', name: { en: 'Wazakhwa', prs: 'وازه خواه' } },
    ],
  },
  {
    id: 'AF13',
    name: { en: 'Paktya', prs: 'پکتیا' },
    districtCount: 11,
    geo: { lat: '33.632', lon: '69.388' },
    districts: [
      { id: 'AF1301', name: { en: 'Gardez', prs: 'گردیز' } },
      { id: 'AF1302', name: { en: 'Zurmat', prs: 'زرمت' } },
      { id: 'AF1303', name: { en: 'Chamkani', prs: 'چمکنی' } },
      { id: 'AF1304', name: { en: 'Dand wa Patan', prs: 'دند و پتان' } },
    ],
  },
  {
    id: 'AF14',
    name: { en: 'Khost', prs: 'خوست' },
    districtCount: 13,
    geo: { lat: '33.377', lon: '69.834' },
    districts: [
      { id: 'AF1401', name: { en: 'Khost City', prs: 'شهر خوست' } },
      { id: 'AF1402', name: { en: 'Mandozayi', prs: 'مندوزی' } },
      { id: 'AF1403', name: { en: 'Sabari', prs: 'صبری' } },
      { id: 'AF1404', name: { en: 'Shamal', prs: 'شمل' } },
    ],
  },
  {
    id: 'AF05',
    name: { en: 'Logar', prs: 'لوگر' },
    districtCount: 7,
    geo: { lat: '34.013', lon: '69.168' },
    districts: [
      { id: 'AF0501', name: { en: 'Pul-e-Alam', prs: 'پل علم' } },
      { id: 'AF0502', name: { en: 'Baraki Barak', prs: 'برکی برک' } },
      { id: 'AF0503', name: { en: 'Charkh', prs: 'چرخ' } },
      { id: 'AF0504', name: { en: 'Mohammad Agha', prs: 'محمد آغه' } },
    ],
  },
  {
    id: 'AF08',
    name: { en: 'Panjsher', prs: 'پنجشیر' },
    districtCount: 7,
    geo: { lat: '35.446', lon: '69.795' },
    districts: [
      { id: 'AF0801', name: { en: 'Bazarak', prs: 'بازارک' } },
      { id: 'AF0802', name: { en: 'Paryan', prs: 'پریان' } },
      { id: 'AF0803', name: { en: 'Rukha', prs: 'رخه' } },
      { id: 'AF0804', name: { en: 'Shotul', prs: 'شتل' } },
    ],
  },
  {
    id: 'AF24',
    name: { en: 'Daykundi', prs: 'دایکندی' },
    districtCount: 9,
    geo: { lat: '33.706', lon: '66.22' },
    districts: [
      { id: 'AF2401', name: { en: 'Nili', prs: 'نیلی' } },
      { id: 'AF2402', name: { en: 'Shahristan', prs: 'شهرستان' } },
      { id: 'AF2403', name: { en: 'Miramor', prs: 'میرامور' } },
      { id: 'AF2404', name: { en: 'Sang-e-Takht', prs: 'سنگ تخت' } },
    ],
  },
];
