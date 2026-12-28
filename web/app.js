/* NutriSavor front end. Plain JavaScript, no build step.
   Views are addressed by hash: #similar/<dish>, #target, #grade, #all, #about */

// ---------------------------------------------------------------- Text

const TEXT = {
  th: {
    title: 'NutriSavor เทียบสารอาหารในแต่ละเมนู',
    skip: 'ข้ามไปที่เนื้อหา',
    navSimilar: 'เมนูคล้ายกัน', navTarget: 'ตั้งเป้าหมาย', navGrade: 'เช็กเกรด', navAll: 'เมนูทั้งหมด', navAbout: 'เบื้องหลัง',
    switchLang: 'English', switchLangLabel: 'Switch to English',
    toDark: 'เปลี่ยนเป็นโหมดมืด', toLight: 'เปลี่ยนเป็นโหมดสว่าง',

    similarTitle: 'หาเมนูที่สารอาหารใกล้เคียงกับจานโปรด',
    searchPh: 'พิมพ์ชื่อเมนู เช่น paneer หรือ ไก่', searchLabel: 'ค้นหาเมนู', searchBtn: 'หาเมนูคล้ายกัน', clear: 'ล้างคำค้นหา',
    tryLabel: 'ลองดู',
    noMatch: q => `ไม่พบเมนู “${q}” ชื่อเมนูในระบบเป็นภาษาอังกฤษ ลองคำสั้น ๆ เช่น chicken, dal, rice`,
    moreMatches: n => `มีอีก ${n} เมนู พิมพ์เพิ่มเพื่อให้แคบลง`,
    exampleNote: 'นี่คือตัวอย่าง ค้นหาจานของคุณได้จากช่องด้านบน',
    resultsTitle: 'เมนูที่ใกล้เคียง',
    resultsSub: 'เทียบจากสารอาหาร 11 ชนิด ตัวเลขเล็กคือส่วนต่างจากจานที่เลือก',
    weakNote: 'จานนี้ต่างจากเมนูอื่นพอสมควร จึงยังไม่มีเมนูที่ใกล้เคียงมาก',
    fAll: 'ทั้งหมด', fGrade: 'เกรดดีกว่า', fKcal: 'แคลน้อยกว่า', fProtein: 'โปรตีนมากกว่า', fSodium: 'โซเดียมน้อยกว่า',
    noFilter: 'ไม่มีเมนูใกล้เคียงที่ตรงกับตัวกรองนี้', noFilterFix: 'ลองดูเมนูใกล้เคียงทั้งหมดแทน', showAll: 'แสดงทั้งหมด',
    showMore: n => `แสดงอีก ${n} เมนู`,
    useDish: 'หาเมนูที่คล้ายจานนี้',
    dish: 'เมนู', thatDish: 'เมนูนี้', match: 'ความคล้าย', matchSr: 'คล้าย',
    thisDish: 'จานที่เลือก', yourTarget: 'เป้าหมาย', compareNote: 'แท่งแสดง % ของปริมาณที่แนะนำต่อวัน', nutrient: 'สารอาหาร',

    kcal: 'พลังงาน', protein: 'โปรตีน', carbs: 'คาร์บ', fats: 'ไขมัน', sugar: 'น้ำตาล', sodium: 'โซเดียม', fibre: 'ใยอาหาร',
    calcium: 'แคลเซียม', iron: 'ธาตุเหล็ก', vitamin_c: 'วิตามินซี', folate: 'โฟเลต',
    grade: 'เกรด', group: 'กลุ่มอาหาร', nrf: 'คะแนน NRF',
    gradeWord: { A: 'ดีต่อสุขภาพ', B: 'ปานกลาง', C: 'ควรจำกัด' },
    whyA: 'น้ำตาล ไขมัน และโซเดียมต่ำทั้งสามตัว',
    whyB: (n, lim) => `${n}ยังไม่ต่ำกว่า ${lim}`,
    whyBMany: list => `${list}ยังไม่ต่ำพอสำหรับเกรด A`,
    whyC: (n, lim) => `${n}เกิน ${lim}`,
    limitsLabel: 'เกณฑ์น้ำตาล ไขมัน และโซเดียม',

    targetTitle: 'ตั้งเป้าสารอาหาร แล้วดูว่าเมนูไหนใกล้ที่สุด',
    targetLead: 'เลือกเป้าหมายสำเร็จรูป หรือปรับเองทีละค่า ผลลัพธ์จะเปลี่ยนตามทันที',
    presetLegend: 'เป้าหมายสำเร็จรูป',
    presets: { protein: 'โปรตีนสูง', lowcarb: 'คาร์บต่ำ', light: 'แคลต่ำ', lowsalt: 'โซเดียมต่ำ' },
    targetResults: 'เมนูที่ใกล้เป้าหมาย',
    targetSub: 'ตัวเลขเล็กคือส่วนต่างจากค่าที่ตั้งไว้',
    tKcal: 'แคลไม่เกินเป้า', tProtein: 'โปรตีนถึงเป้า', tSodium: 'โซเดียมไม่เกินเป้า',
    jumpTarget: 'ดูเมนูที่ใกล้เป้าหมาย', jumpGrade: 'ดูเกรด',
    energyHint: (est, set) => `โปรตีน คาร์บ และไขมันที่ตั้งไว้รวมกันให้พลังงานราว ${est} kcal แต่ตั้งพลังงานไว้ ${set} kcal`,
    energyFix: est => `ปรับพลังงานเป็น ${est} kcal`,

    gradeTitle: 'เช็กเกรดจากค่าโภชนาการ',
    gradeLead: 'กรอกตัวเลขจากฉลากหรือสูตรของคุณ เกรดจะเปลี่ยนตามทันที',
    samplesLegend: 'ลองค่าตัวอย่าง',
    samples: { lean: 'โปรตีนสูง ไขมันต่ำ', mid: 'กลาง ๆ', sweet: 'หวานจัด', rich: 'มันและเค็ม' },
    gradeIs: g => `เกรด ${g}`,
    disagree: (rule, model) => `ถ้าดูจากเกณฑ์ตรง ๆ จะได้เกรด ${rule} แต่โมเดลประเมินเป็น ${model} ค่านี้อยู่ใกล้เส้นแบ่งเกรด`,
    sureTitle: 'โมเดลมั่นใจแค่ไหน',
    energyFrom: k => `พลังงานที่คำนวณจากค่าที่กรอก ${k} kcal (โปรตีน × 4 + คาร์บ × 4 + ไขมัน × 9)`,

    allTitle: 'เมนูทั้งหมด', allLead: 'เลือกเมนูเพื่อดูรายละเอียดและเมนูที่คล้ายกัน',
    allGrades: 'ทุกเกรด', allGroups: 'ทุกกลุ่ม',
    range: (a, b, n) => `${a}–${b} จาก ${n} เมนู`, prev: 'ก่อนหน้า', next: 'ถัดไป',
    noDish: 'ไม่พบเมนูที่ตรงกับตัวกรอง', noDishFix: 'ลองใช้คำที่สั้นลง หรือล้างตัวกรอง', clearFilters: 'ล้างตัวกรอง',

    aboutTitle: 'NutriSavor ทำงานอย่างไร',
    aboutLead: 'ระบบเทียบสารอาหาร 11 ชนิดของแต่ละเมนู แล้วหาเมนูที่ตัวเลขใกล้กันที่สุด ไม่ได้ดูจากวัตถุดิบหรือความนิยม',
    mapTitle: 'แผนที่อาหาร',
    mapLead: 'หนึ่งจุดคือหนึ่งเมนู จุดที่อยู่ใกล้กันมีสารอาหารคล้ายกัน เลือกกลุ่มเพื่อดูว่าอยู่ตรงไหน หรือกดที่จุดเพื่อดูเมนู',
    mapAlt: 'แผนภาพจุดของเมนูทั้งหมด ดูรายการเดียวกันเป็นตารางได้ที่หน้าเมนูทั้งหมด',
    mapOut: n => `ไม่ได้แสดง ${n} เมนูที่ค่าสูงผิดปกติจนอยู่นอกกรอบ (เทคนิคที่ใช้: K-Means และ PCA)`,
    groupStat: (n, k) => `${n} เมนู เฉลี่ย ${k} kcal`,
    groups: { sweet: 'ของหวาน', rich: 'ไขมันสูง', protein: 'โปรตีนสูง', light: 'อาหารเบา', balanced: 'อาหารสมดุล', spice: 'เครื่องเทศและของดอง', savoury: 'อาหารคาวรสเค็ม' },
    oddSodium: 'โซเดียมสูงกว่าที่แนะนำทั้งวัน (2,300 mg) ตัวเลขนี้มาจากชุดข้อมูลต้นทางและอาจคลาดเคลื่อน',
    accTitle: 'เกรดแม่นแค่ไหน',
    accLead: (ok, n, pct) => `ทดสอบกับ ${n} เมนูที่โมเดลไม่เคยเห็น ทายเกรดถูก ${ok} เมนู (${pct}%)`,
    accF1: f => `Random Forest 100 ต้น ค่า Macro F1 ${f}`,
    actual: g => `เกรดจริง ${g}`, predicted: g => `ทายว่า ${g}`,
    weightTitle: 'สารอาหารที่มีผลต่อเกรดมากที่สุด',
    weightLead: 'น้ำหนักที่โมเดลให้กับสารอาหารแต่ละตัว',

    errTitle: 'โหลดข้อมูลไม่สำเร็จ', errFix: 'ตรวจว่าเซิร์ฟเวอร์ยังทำงานอยู่ แล้วลองอีกครั้ง', retry: 'ลองอีกครั้ง',
    missTitle: q => `ไม่พบเมนู “${q}”`, missFix: 'ค้นหาจากช่องด้านบน หรือเลือกจากรายการทั้งหมด', browse: 'ดูเมนูทั้งหมด',
    footNote: 'ใช้เปรียบเทียบเบื้องต้น ไม่ใช่คำแนะนำทางการแพทย์', madeBy: 'จัดทำโดย',
  },
  en: {
    title: 'NutriSavor: compare dishes by nutrients',
    skip: 'Skip to content',
    navSimilar: 'Similar', navTarget: 'Targets', navGrade: 'Grade', navAll: 'All dishes', navAbout: 'About',
    switchLang: 'ไทย', switchLangLabel: 'เปลี่ยนเป็นภาษาไทย',
    toDark: 'Switch to dark mode', toLight: 'Switch to light mode',

    similarTitle: 'Find dishes with nutrients close to your favourite',
    searchPh: 'Type a dish, such as paneer', searchLabel: 'Search dishes', searchBtn: 'Find similar', clear: 'Clear search',
    tryLabel: 'Try',
    noMatch: q => `No dish matches “${q}”. Try a shorter word such as chicken, dal or rice.`,
    moreMatches: n => `${n} more. Keep typing to narrow the list.`,
    exampleNote: 'This is an example. Search above for your own dish.',
    resultsTitle: 'Closest dishes',
    resultsSub: 'Compared on 11 nutrients. Small numbers show the difference from the chosen dish.',
    weakNote: 'This dish is quite unlike the others, so nothing is a very close match.',
    fAll: 'All', fGrade: 'Better grade', fKcal: 'Fewer calories', fProtein: 'More protein', fSodium: 'Less sodium',
    noFilter: 'No close dish fits this filter', noFilterFix: 'Go back to all the close dishes.', showAll: 'Show all',
    showMore: n => `Show ${n} more`,
    useDish: 'Find dishes similar to this',
    dish: 'Dish', thatDish: 'This dish', match: 'Similarity', matchSr: 'Similarity',
    thisDish: 'Chosen dish', yourTarget: 'Target', compareNote: 'Bars show % of the recommended daily amount', nutrient: 'Nutrient',

    kcal: 'Energy', protein: 'Protein', carbs: 'Carbs', fats: 'Fat', sugar: 'Sugar', sodium: 'Sodium', fibre: 'Fibre',
    calcium: 'Calcium', iron: 'Iron', vitamin_c: 'Vitamin C', folate: 'Folate',
    grade: 'Grade', group: 'Food group', nrf: 'NRF score',
    gradeWord: { A: 'Healthy', B: 'Moderate', C: 'Limit' },
    whyA: 'Sugar, fat and sodium are all low',
    whyB: (n, lim) => `${n} is not below ${lim}`,
    whyBMany: list => `${list} are not low enough for grade A`,
    whyC: (n, lim) => `${n} is over ${lim}`,
    limitsLabel: 'Sugar, fat and sodium limits',

    targetTitle: 'Set nutrient targets and see which dishes come closest',
    targetLead: 'Start from a preset or adjust each value. Results update as you go.',
    presetLegend: 'Presets',
    presets: { protein: 'High protein', lowcarb: 'Low carb', light: 'Low calorie', lowsalt: 'Low sodium' },
    targetResults: 'Closest to your targets',
    targetSub: 'Small numbers show the difference from your targets.',
    tKcal: 'Within calories', tProtein: 'Enough protein', tSodium: 'Within sodium',
    jumpTarget: 'See closest dishes', jumpGrade: 'See the grade',
    energyHint: (est, set) => `The protein, carbs and fat you set add up to about ${est} kcal, but energy is set to ${set} kcal.`,
    energyFix: est => `Set energy to ${est} kcal`,

    gradeTitle: 'Check a grade from nutrition values',
    gradeLead: 'Enter numbers from a label or your own recipe. The grade updates as you type.',
    samplesLegend: 'Try sample values',
    samples: { lean: 'High protein, low fat', mid: 'In between', sweet: 'Very sweet', rich: 'Fatty and salty' },
    gradeIs: g => `Grade ${g}`,
    disagree: (rule, model) => `The limits alone would give grade ${rule}, but the model says ${model}. These values sit close to a grade boundary.`,
    sureTitle: 'How sure the model is',
    energyFrom: k => `Energy worked out from your values: ${k} kcal (protein × 4 + carbs × 4 + fat × 9)`,

    allTitle: 'All dishes', allLead: 'Choose a dish to see its details and similar dishes.',
    allGrades: 'All grades', allGroups: 'All groups',
    range: (a, b, n) => `${a}–${b} of ${n} dishes`, prev: 'Previous', next: 'Next',
    noDish: 'No dish fits these filters', noDishFix: 'Try a shorter word, or clear the filters.', clearFilters: 'Clear filters',

    aboutTitle: 'How NutriSavor works',
    aboutLead: 'It compares 11 nutrients in every dish and finds the ones whose numbers are closest. Ingredients and popularity play no part.',
    mapTitle: 'Food map',
    mapLead: 'Each dot is a dish, and dots close together have similar nutrients. Choose a group to see where it sits, or select a dot to open the dish.',
    mapAlt: 'Scatter plot of all dishes. The same dishes are listed as a table under All dishes.',
    mapOut: n => `${n} dishes with extreme values fall outside the frame and are not shown. (Methods: K-Means and PCA.)`,
    groupStat: (n, k) => `${n} dishes, ${k} kcal on average`,
    groups: { sweet: 'Sweets', rich: 'High fat', protein: 'High protein', light: 'Light dishes', balanced: 'Balanced', spice: 'Spices and pickles', savoury: 'Savoury and salty' },
    oddSodium: 'Sodium is above the recommended amount for a whole day (2,300 mg). This number comes from the source data and may be wrong.',
    accTitle: 'How accurate the grades are',
    accLead: (ok, n, pct) => `Tested on ${n} dishes the model had never seen, it graded ${ok} correctly (${pct}%).`,
    accF1: f => `Random Forest with 100 trees, macro F1 ${f}`,
    actual: g => `Actual ${g}`, predicted: g => `Predicted ${g}`,
    weightTitle: 'Nutrients that affect the grade most',
    weightLead: 'The weight the model gives each nutrient.',

    errTitle: 'Could not load the data', errFix: 'Check that the server is still running, then try again.', retry: 'Try again',
    missTitle: q => `No dish called “${q}”`, missFix: 'Search above, or choose from the full list.', browse: 'See all dishes',
    footNote: 'For rough comparison only. Not medical advice.', madeBy: 'Made by',
  },
};

// Dish names are English, so common Thai food words are mapped to them for search.
const THAI_WORDS = {
  'ไก่': 'chicken', 'ปลา': 'fish', 'กุ้ง': 'prawn|shrimp', 'หมู': 'pork|ham|bacon', 'แพะ': 'mutton', 'แกะ': 'mutton|lamb',
  'เนื้อ': 'meat|mutton|beef|keema', 'ไข่': 'egg|omelette', 'ข้าว': 'rice|pulao|biryani|khichdi', 'ถั่ว': 'dal|gram|bean|pea|peanut|rajmah',
  'แกง': 'curry|korma', 'ซุป': 'soup', 'สลัด': 'salad', 'ชา': 'tea', 'กาแฟ': 'coffee', 'นม': 'milk|kheer', 'ชีส': 'cheese|paneer',
  'ผักโขม': 'spinach|palak', 'ผัก': 'vegetable', 'มันฝรั่ง': 'potato|aloo', 'มะเขือเทศ': 'tomato', 'มะเขือ': 'brinjal', 'เห็ด': 'mushroom',
  'ฟักทอง': 'pumpkin', 'แครอท': 'carrot', 'กะหล่ำ': 'cabbage|cauliflower', 'หัวหอม': 'onion', 'หอมใหญ่': 'onion', 'มะม่วง': 'mango',
  'กล้วย': 'banana', 'แอปเปิล': 'apple', 'ส้ม': 'orange', 'มะนาว': 'lemon', 'มะพร้าว': 'coconut', 'เค้ก': 'cake', 'คุกกี้': 'biscuit|cookie',
  'ไอศกรีม': 'ice cream', 'ขนมปัง': 'bread|toast', 'แซนด์วิช': 'sandwich', 'พาสต้า': 'macaroni|pasta|spaghetti', 'พิซซ่า': 'pizza',
  'โยเกิร์ต': 'curd|raita|lassi|yoghurt', 'น้ำผลไม้': 'juice|punch', 'ช็อกโกแลต': 'chocolate', 'โดซ่า': 'dosa', 'พุดดิ้ง': 'pudding',
  'แยม': 'jam', 'ซอส': 'sauce', 'ดอง': 'pickle', 'เครื่องเทศ': 'masala', 'โรตี': 'roti|paratha|parantha|naan|chapati|poori',
  'ย่าง': 'grilled|tikka|tandoori|roast', 'ทอด': 'fried|pakora|fritter|cutlet', 'อบ': 'baked',
};

// ---------------------------------------------------------------- Domain facts

// Same limits as assign_nutri_grade() in src/preprocessing/data_processor.py
const LIMITS = [
  { key: 'sugar', unit: 'g', a: 5, c: 15 },
  { key: 'fats', unit: 'g', a: 5, c: 20 },
  { key: 'sodium', unit: 'mg', a: 200, c: 600 },
];
const GRADES = ['A', 'B', 'C'];

const NUTRIENTS = [
  { key: 'kcal', field: 'calories', unit: 'kcal', daily: 2000 },
  { key: 'protein', field: 'protein', unit: 'g', daily: 50 },
  { key: 'carbs', field: 'carbs', unit: 'g', daily: 275 },
  { key: 'fats', field: 'fats', unit: 'g', daily: 78 },
  { key: 'sugar', field: 'sugar', unit: 'g', daily: 50 },
  { key: 'sodium', field: 'sodium', unit: 'mg', daily: 2300 },
  { key: 'fibre', field: 'fibre', unit: 'g', daily: 28 },
  { key: 'calcium', field: 'calcium', unit: 'mg', daily: 1300 },
  { key: 'iron', field: 'iron', unit: 'mg', daily: 18 },
  { key: 'vitamin_c', field: 'vitamin_c', unit: 'mg', daily: 90 },
  { key: 'folate', field: 'folate', unit: 'µg', daily: 400 },
];
const ROW_NUTRIENTS = ['calories', 'protein', 'sugar', 'fats', 'sodium'].map(f => NUTRIENTS.find(n => n.field === f));

const EXAMPLE = 'Butter chicken';
const EXAMPLES = ['Dal makhani', 'Masala dosa', 'Tandoori chicken', 'Fish curry (Machli curry)', 'Gulab Jamun with khoya'];

// Slider ranges follow the data: no dish has more than 22 g of protein, for example.
const TARGETS = [
  { field: 'calories', api: 'Calories', max: 850, step: 10 },
  { field: 'protein', api: 'Protein', max: 22, step: 1 },
  { field: 'carbs', api: 'Carbohydrates', max: 90, step: 1 },
  { field: 'fats', api: 'Fats', max: 90, step: 1 },
  { field: 'sugar', api: 'Free Sugar', max: 60, step: 1 },
  { field: 'sodium', api: 'Sodium', max: 1000, step: 10 }, // matching treats anything saltier the same
];
const PRESETS = {
  protein: { values: { calories: 150, protein: 15, carbs: 8, fats: 6, sugar: 2, sodium: 200 }, filter: 'all' },
  lowcarb: { values: { calories: 190, protein: 9, carbs: 4, fats: 15, sugar: 1, sodium: 250 }, filter: 'all' },
  light: { values: { calories: 100, protein: 5, carbs: 10, fats: 4, sugar: 2, sodium: 150 }, filter: 'tKcal' },
  lowsalt: { values: { calories: 150, protein: 5, carbs: 18, fats: 6, sugar: 3, sodium: 50 }, filter: 'tSodium' },
};
const GRADE_FIELDS = [
  { field: 'sugar', api: 'sugar', step: 0.5 }, { field: 'fats', api: 'fat', step: 0.5 }, { field: 'sodium', api: 'sodium', step: 10 },
  { field: 'protein', api: 'protein', step: 0.5 }, { field: 'carbs', api: 'carb', step: 0.5 }, { field: 'fibre', api: 'fiber', step: 0.5 },
];
const SAMPLES = {
  lean: { sugar: 1.5, fats: 3, sodium: 120, protein: 22, carbs: 8, fibre: 4 },
  mid: { sugar: 8, fats: 12, sodium: 450, protein: 12, carbs: 25, fibre: 2.5 },
  sweet: { sugar: 28, fats: 14, sodium: 90, protein: 4, carbs: 55, fibre: 0.5 },
  rich: { sugar: 2, fats: 32, sodium: 750, protein: 18, carbs: 10, fibre: 1 },
};

// ---------------------------------------------------------------- State and helpers

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode */ } },
};

const PAGE = 25;      // rows per page in the full list
const POOL = 40;      // neighbours fetched, so filters have something to work with
const FIRST = 6;      // neighbours shown before "show more"

const state = {
  lang: store.get('nutrisavor_lang') === 'en' ? 'en' : 'th',
  view: null,
  similar: { name: null, example: false, data: null, filter: 'all', shown: FIRST, open: null },
  target: { values: { ...PRESETS.protein.values }, preset: 'protein', data: null, filter: 'all', shown: FIRST, open: null },
  grade: { values: { sugar: 3, fats: 4, sodium: 150, protein: 15, carbs: 10, fibre: 3.5 }, sample: null, data: null },
  all: { q: '', grade: '', group: '', sort: 'name', dir: 1, page: 0 },
  about: { group: null },
};

const $ = id => document.getElementById(id);
const t = (key, ...args) => {
  const v = TEXT[state.lang][key];
  return typeof v === 'function' ? v(...args) : v;
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = v => Number(v).toLocaleString('en-US', { maximumFractionDigits: Math.abs(v) >= 100 ? 0 : 1 }).replace('-', '−');
const letter = grade => String(grade || 'B').charAt(0);
const badge = (g, cls = '') => `<span class="grade grade-${g} ${cls}"><span class="sr">${t('grade')} </span>${g}</span>`;
const debounce = (fn, ms) => { let id; return (...a) => { clearTimeout(id); id = setTimeout(() => fn(...a), ms); }; };
const dishLink = name => `#similar/${encodeURIComponent(name)}`;
const chips = (items, current, attr) => items.map(([id, label]) =>
  `<button type="button" class="chip" data-${attr}="${id}" aria-pressed="${id === current}">${esc(label)}</button>`).join('');
const skeleton = n => `<div class="skeleton" aria-hidden="true">${'<i></i>'.repeat(n)}</div>`;
const problem = (title, text, action) =>
  `<div class="empty" role="alert"><h2>${esc(title)}</h2><p>${esc(text)}</p>${action}</div>`;
const errorBox = () => problem(t('errTitle'), t('errFix'), `<button type="button" class="btn btn-quiet" data-retry>${t('retry')}</button>`);

async function api(path, body) {
  const res = await fetch(path, body && {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${path} returned ${res.status}`);
  return res.json();
}

// One request per resource; a failed one is forgotten so that retry works.
const cache = {};
function once(key, load) {
  cache[key] ??= load().catch(err => { delete cache[key]; throw err; });
  return cache[key];
}
const clean = d => ({ ...d, name: d.name.trim() });
const loadDishes = () => once('dishes', async () => (await api('/api/dishes?limit=5000')).dishes.map(clean));
const loadGroups = () => once('groups', async () => {
  const { clusters, points } = await api('/api/clusters');
  clusters.forEach(c => { c.key = groupKey(c); });
  clusters.sort((a, b) => b.count - a.count);
  return { clusters, points: points.map(clean), byDish: new Map(points.map(p => [p.name.trim(), p.cluster_id])) };
});

function groupKey({ name }) {
  return [['Sweet', 'sweet'], ['Rich', 'rich'], ['Protein', 'protein'], ['Spice', 'spice'], ['Salty', 'savoury'], ['Light', 'light']].find(([w]) => name.includes(w))?.[1] || 'balanced';
}
const groupName = c => t('groups')[c.key];

// ---------------------------------------------------------------- Search

function searchDishes(dishes, query) {
  let rest = query.trim().toLowerCase();
  if (!rest) return dishes;
  const tests = [];

  if (/[\u0E00-\u0E7F]/.test(rest)) {
    const words = Object.keys(THAI_WORDS).sort((a, b) => b.length - a.length);
    const add = w => tests.push(new RegExp(`\\b(${THAI_WORDS[w]})(s|es)?\\b`));
    for (const w of words) if (rest.includes(w)) { add(w); rest = rest.replace(w, ' '); }
    if (!tests.length) {
      const partial = rest.length > 1 && words.filter(w => w.startsWith(rest));
      if (!partial || !partial.length) return [];
      tests.push(new RegExp(`\\b(${partial.map(w => THAI_WORDS[w]).join('|')})(s|es)?\\b`));
    }
    rest = rest.replace(/[\u0E00-\u0E7F]+/g, ' ');
  }
  const tokens = rest.split(/\s+/).filter(Boolean);
  const first = tokens.join(' ');
  const rank = name => (first && name.startsWith(first) ? 0 : first && name.includes(` ${first}`) ? 1 : 2);

  return dishes
    .map(d => ({ d, n: d.name.toLowerCase() }))
    .filter(({ n }) => tokens.every(w => n.includes(w)) && tests.every(re => re.test(n)))
    .sort((a, b) => rank(a.n) - rank(b.n) || a.n.length - b.n.length)
    .map(x => x.d);
}

// ---------------------------------------------------------------- Grade explanation

function joinList(items) {
  if (items.length < 2) return items.join('');
  const head = items.slice(0, -1), last = items.at(-1);
  return state.lang === 'th' ? `${head.join(' ')} และ${last}` : `${head.join(', ')} and ${last}`;
}

const zone = (v, { a, c }) => (v < a ? 0 : v <= c ? 1 : 2);
function limitPosition(v, { a, c }) {
  const x = v < a ? v / a : v <= c ? 1 + (v - a) / (c - a) : 2 + (v - c) / v;
  return Math.min(97, Math.max(3, (x / 3) * 100));
}

function explain(dish, grade) {
  const level = GRADES.indexOf(grade);
  const items = LIMITS.map(l => ({ ...l, value: dish[l.key], zone: zone(dish[l.key], l), at: limitPosition(dish[l.key], l) }));
  let causes = level === 0 ? [] : items.filter(i => i.zone >= level);
  // Values arrive rounded, so one sitting exactly on a limit can look like the lower zone.
  if (level > 0 && !causes.length) causes = [items.reduce((a, b) => (b.at > a.at ? b : a))];
  const say = level === 2 ? 'whyC' : 'whyB';
  const inSentence = (s, n) => (n && state.lang === 'en' ? s.charAt(0).toLowerCase() + s.slice(1) : s);
  const text = level === 0 ? t('whyA')
    : level === 1 && causes.length > 1 ? t('whyBMany', joinList(causes.map((i, n) => inSentence(t(i.key), n))))
    : joinList(causes.map((i, n) => inSentence(t(say, t(i.key), `${i[level === 2 ? 'c' : 'a']} ${i.unit}`), n)));
  return { items, causes, text, rule: GRADES[Math.max(...items.map(i => i.zone))] };
}

function limitsHtml({ items, causes }) {
  return `<div class="limits" role="group" aria-label="${t('limitsLabel')}">
    <div class="limits-scale" aria-hidden="true"><span>A</span><span>B</span><span>C</span></div>
    ${items.map(i => `
      <div class="limit ${causes.includes(i) ? 'is-cause' : ''}">
        <div class="limit-top"><span>${t(i.key)}</span><span class="num">${fmt(i.value)} ${i.unit}</span></div>
        <div class="limit-track" aria-hidden="true"><i></i><i></i><i></i><span class="limit-mark" style="--at:${i.at.toFixed(1)}%"></span></div>
        <div class="limit-ends num" aria-hidden="true"><span>${i.a}</span><span>${i.c}</span></div>
      </div>`).join('')}
  </div>`;
}

// Some source values, mostly soups, are far too high to be believed.
const sodiumNote = dish => (dish.sodium > 2300 ? `<p class="data-note">${t('oddSodium')}</p>` : '');

const verdictHtml = (grade, why) => `<div class="verdict">${badge(grade, 'grade-lg')}
  <span><b>${t('gradeWord')[grade]}</b><span>${esc(why)}</span></span></div>`;

// ---------------------------------------------------------------- Result rows (shared by similar and target)

const FILTERS = {
  all: () => true,
  fGrade: (d, ref) => letter(d.grade) < letter(ref.grade),
  fKcal: (d, ref) => d.calories < ref.calories,
  fProtein: (d, ref) => d.protein > ref.protein,
  fSodium: (d, ref) => d.sodium < ref.sodium,
  tKcal: (d, ref) => d.calories <= ref.calories,
  tProtein: (d, ref) => d.protein >= ref.protein,
  tSodium: (d, ref) => d.sodium <= ref.sodium,
};

function delta(v, ref) {
  const diff = Math.round((v - ref) * 10) / 10;
  if (!diff) return '=';
  return `${diff > 0 ? '+' : '−'}${fmt(Math.abs(diff))}`;
}

function rowHtml(dish, ref, open, id) {
  return `<li>
    <button type="button" class="row" data-open="${esc(dish.name)}" aria-expanded="${open}" aria-controls="${id}">
      ${badge(letter(dish.grade))}
      <span class="row-name">${esc(dish.name)}</span>
      ${ROW_NUTRIENTS.map(n => `<span class="cell"><span class="cell-label">${t(n.key)}</span>
        <span class="num"><span class="sr">${t(n.key)} </span>${fmt(dish[n.field])}<span class="sr"> ${n.unit}</span></span>
        <span class="delta num">${delta(dish[n.field], ref[n.field])}</span></span>`).join('')}
      <span class="match num"><span class="sr">${t('matchSr')} </span>${Math.round(dish.match_pct)}%</span>
      <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <div class="detail" id="${id}" ${open ? '' : 'hidden'}>${open ? detailHtml(dish, ref) : ''}</div>
  </li>`;
}

function detailHtml(dish, ref) {
  const refName = ref.name || t('yourTarget');
  const rows = NUTRIENTS.filter(n => ref[n.field] != null);
  const pct = (v, n) => (v / n.daily) * 100;
  // One shared scale for every bar. Extreme sodium values are cut off at the full width.
  const top = Math.min(100, Math.max(20, ...rows.flatMap(n => [pct(dish[n.field], n), pct(ref[n.field], n)])));
  const width = (v, n) => `${Math.min(100, (pct(v, n) / top) * 100).toFixed(1)}%`;
  const grade = letter(dish.grade);
  return `
    <p class="verdict-why">${t('gradeIs', grade)}: ${esc(explain(dish, grade).text)}</p>
    ${sodiumNote(dish)}
    <div class="legend"><span><i class="is-ref"></i>${esc(refName)}</span><span><i></i>${esc(dish.name)}</span><span>${t('compareNote')}</span></div>
    <table class="compare">
      <thead><tr><th scope="col">${t('nutrient')}</th><td class="bars"></td><th scope="col">${ref.name ? t('thisDish') : t('yourTarget')}</th><th scope="col">${t('thatDish')}</th></tr></thead>
      <tbody>${rows.map(n => `<tr>
        <th scope="row">${t(n.key)}</th>
        <td class="bars" aria-hidden="true"><span style="width:${width(ref[n.field], n)}"></span><span style="width:${width(dish[n.field], n)}"></span></td>
        <td class="num">${fmt(ref[n.field])}</td>
        <td class="num">${fmt(dish[n.field])} ${n.unit}</td></tr>`).join('')}
      </tbody>
    </table>
    <a class="btn btn-quiet" href="${dishLink(dish.name)}">${t('useDish')}</a>`;
}

function renderRows(box, slot, { ref, dishes, title, sub, filters, notice }) {
  const hits = dishes.filter(d => FILTERS[slot.filter](d, ref));
  const shown = hits.slice(0, slot.shown);
  const left = Math.min(hits.length - shown.length, 10);
  box.innerHTML = `
    <div class="results-head">
      ${notice ? `<p class="notice">${esc(notice)}</p>` : ''}
      <div><h2>${esc(title)}</h2><p>${esc(sub)}</p></div>
      <div class="chips" role="group">${chips(filters.map(f => [f, f === 'all' ? t('fAll') : t(f)]), slot.filter, 'filter')}</div>
    </div>
    ${shown.length ? `
      <div class="cols" aria-hidden="true"><span></span><span>${t('dish')}</span>
        ${ROW_NUTRIENTS.map(n => `<span>${t(n.key)}<br>${n.unit}</span>`).join('')}<span>${t('match')}</span><span></span></div>
      <ul class="rows">${shown.map((d, i) => rowHtml(d, ref, slot.open === d.name, `${box.id}-${i}`)).join('')}</ul>
      ${left > 0 ? `<button type="button" class="btn btn-quiet more" data-more="${left}">${t('showMore', left)}</button>` : ''}`
    : `<div class="empty"><h3>${t('noFilter')}</h3><p>${t('noFilterFix')}</p><button type="button" class="btn btn-quiet" data-filter="all">${t('showAll')}</button></div>`}`;
}

function wireRows(box, slot, render, reload) {
  box.addEventListener('click', e => {
    const el = e.target.closest('[data-open],[data-filter],[data-more],[data-retry]');
    if (!el) return;
    const { open, filter, more } = el.dataset;
    if (el.hasAttribute('data-retry')) return reload();
    if (open != null) slot.open = slot.open === open ? null : open;
    if (filter) Object.assign(slot, { filter, shown: FIRST, open: null });
    const firstNew = slot.shown;
    if (more) slot.shown += Number(more);
    render();
    // Rendering replaced the pressed control, so put focus back where it was.
    const next = open != null ? [...box.querySelectorAll('[data-open]')].find(b => b.dataset.open === open)
      : filter ? box.querySelector(`.chip[data-filter="${filter}"]`)
      : box.querySelectorAll('.row')[firstNew];
    next?.focus({ preventScroll: true });
  });
}

// ---------------------------------------------------------------- View: similar

async function showSimilar(name) {
  const s = state.similar;
  const wanted = name || EXAMPLE;
  if (s.name === wanted && s.data) { s.example = !name; return renderSimilar(); }
  Object.assign(s, { name: wanted, example: !name, data: null, filter: 'all', shown: FIRST, open: null });
  $('dishInput').value = name || '';
  $('clearBtn').hidden = !name;
  $('refPanel').hidden = false;
  $('refPanel').innerHTML = skeleton(4);
  $('similarResults').innerHTML = skeleton(6);
  try {
    const data = await api(`/api/recommend/dish?name=${encodeURIComponent(wanted)}&k=${POOL}`);
    if (s.name !== wanted) return;
    s.data = data.success
      ? { ref: clean(data.target_dish), dishes: data.recommendations.map(clean) }
      : { missing: true };
  } catch (err) {
    console.error(err);
    if (s.name !== wanted) return;
    s.data = { failed: true };
  }
  renderSimilar();
}

function renderSimilar() {
  const s = state.similar;
  if (!s.data) return;
  const { ref, dishes, missing, failed } = s.data;
  $('refPanel').hidden = !ref;
  if (failed) { $('similarResults').innerHTML = errorBox(); return; }
  if (missing) {
    $('similarResults').innerHTML = problem(t('missTitle', s.name), t('missFix'), `<a class="btn btn-quiet" href="#all">${t('browse')}</a>`);
    return;
  }
  document.body.classList.toggle('has-dish', !s.example);
  const grade = letter(ref.grade);
  const why = explain(ref, grade);
  $('refPanel').innerHTML = `
    <h2>${esc(ref.name)}</h2>
    ${verdictHtml(grade, why.text)}
    ${limitsHtml(why)}
    ${sodiumNote(ref)}
    <dl class="facts">
      <div><dt>${t('kcal')}</dt><dd class="num">${fmt(ref.calories)} <small>kcal</small></dd></div>
      <div><dt>${t('protein')}</dt><dd class="num">${fmt(ref.protein)} <small>g</small></dd></div>
      <div><dt>${t('carbs')}</dt><dd class="num">${fmt(ref.carbs)} <small>g</small></dd></div>
    </dl>`;
  renderRows($('similarResults'), s, {
    ref, dishes, title: t('resultsTitle'), sub: t('resultsSub'),
    filters: ['all', ...(grade === 'A' ? [] : ['fGrade']), 'fKcal', 'fProtein', 'fSodium'],
    notice: s.example ? t('exampleNote') : dishes[0]?.match_pct < 40 ? t('weakNote') : '',
  });
}

function initSearch() {
  const input = $('dishInput'), list = $('dishList'), box = $('suggest'), note = $('suggestNote');
  let options = [], active = -1;

  const close = () => { box.hidden = true; active = -1; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
  const pick = dish => {
    close();
    input.value = dish.name;
    input.blur();
    const link = dishLink(dish.name);
    if (location.hash === link) showSimilar(dish.name); else location.hash = link;
    window.scrollTo(0, 0);
  };
  const mark = i => {
    active = i;
    [...list.children].forEach((li, n) => li.setAttribute('aria-selected', n === i));
    if (i < 0) input.removeAttribute('aria-activedescendant'); else input.setAttribute('aria-activedescendant', `opt-${i}`);
  };
  const suggest = async () => {
    const q = input.value.trim();
    $('clearBtn').hidden = !input.value;
    if (!q) return close();
    let dishes;
    try { dishes = await loadDishes(); } catch { return close(); }
    if (q !== input.value.trim() || document.activeElement !== input) return;
    const found = searchDishes(dishes, q);
    options = found.slice(0, 7);
    list.innerHTML = options.map((d, i) => `<li role="option" id="opt-${i}" data-i="${i}" aria-selected="false">
      ${badge(letter(d.grade))}<span>${esc(d.name)}</span><small class="num">${fmt(d.calories)} kcal</small></li>`).join('');
    note.textContent = !found.length ? t('noMatch', q) : found.length > options.length ? t('moreMatches', found.length - options.length) : '';
    note.hidden = !note.textContent;
    box.hidden = false;
    input.setAttribute('aria-expanded', String(options.length > 0));
    mark(-1);
  };

  input.addEventListener('input', suggest);
  input.addEventListener('focus', () => { input.select(); });
  input.addEventListener('blur', close);
  input.addEventListener('keydown', e => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Escape') return close();
    if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || !options.length) return;
    e.preventDefault();
    if (box.hidden) return suggest();
    const n = options.length;
    mark(e.key === 'ArrowDown' ? (active + 1) % n : (active <= 0 ? n : active) - 1);
  });
  // pointerdown would blur the field and close the list before the click lands
  box.addEventListener('pointerdown', e => e.preventDefault());
  box.addEventListener('mousedown', e => e.preventDefault());
  list.addEventListener('click', e => { const li = e.target.closest('li'); if (li) pick(options[li.dataset.i]); });
  $('clearBtn').addEventListener('click', () => { input.value = ''; $('clearBtn').hidden = true; close(); input.focus(); });

  $('searchForm').addEventListener('submit', async e => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return input.focus();
    if (active >= 0 && !box.hidden) return pick(options[active]);
    let dishes;
    try { dishes = await loadDishes(); } catch { return showSimilar(q); }
    const exact = dishes.find(d => d.name.toLowerCase() === q.toLowerCase());
    const best = exact || searchDishes(dishes, q)[0];
    if (best) pick(best); else { input.focus(); suggest(); }
  });

  wireRows($('similarResults'), state.similar, renderSimilar, () => {
    state.similar.data = null;
    showSimilar(state.similar.example ? null : state.similar.name);
  });
}

// ---------------------------------------------------------------- View: target

function renderTargetForm() {
  const s = state.target;
  $('presets').innerHTML = chips(Object.entries(t('presets')), s.preset, 'preset');
  $('targetFields').innerHTML = TARGETS.map(f => {
    const n = NUTRIENTS.find(x => x.field === f.field);
    return `<div class="slider">
      <div class="slider-top"><label for="t-${f.field}">${t(n.key)}</label>
        <span class="unit-input"><input type="number" inputmode="numeric" id="t-${f.field}" data-field="${f.field}" min="0" max="${f.max}" step="any"><span>${n.unit}</span></span></div>
      <input type="range" data-field="${f.field}" min="0" max="${f.max}" step="${f.step}" aria-label="${t(n.key)} (${n.unit})">
    </div>`;
  }).join('');
  syncTargetForm();
}

function syncTargetForm(skip) {
  const { values, preset } = state.target;
  $('targetForm').querySelectorAll('[data-field]').forEach(el => {
    const v = values[el.dataset.field];
    if (el !== skip) el.value = v;
    if (el.type === 'range') el.style.setProperty('--p', `${(v / el.max) * 100}%`);
  });
  $('presets').querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.preset === preset));

  const est = Math.round((values.protein * 4 + values.carbs * 4 + values.fats * 9) / 10) * 10;
  const off = Math.abs(est - values.calories) > Math.max(50, values.calories * 0.3);
  $('energyHint').hidden = !off;
  $('energyHint').innerHTML = off ? `${esc(t('energyHint', est, values.calories))}<br>
    <button type="button" class="link-btn" data-energy="${Math.min(850, est)}">${esc(t('energyFix', Math.min(850, est)))}</button>` : '';
}

let targetRun = 0;
async function runTarget() {
  const s = state.target, box = $('targetResults'), run = ++targetRun;
  if (s.data && !s.data.failed) box.classList.add('is-stale'); else box.innerHTML = skeleton(6);
  const body = { k: POOL };
  TARGETS.forEach(f => { body[f.api] = s.values[f.field]; });
  try {
    const data = await api('/api/recommend/target', body);
    if (run !== targetRun) return;
    if (!data.success) throw new Error(data.error);
    s.data = { ref: { ...s.values }, dishes: data.recommendations.map(clean) };
  } catch (err) {
    console.error(err);
    if (run !== targetRun) return;
    s.data = { failed: true };
  }
  box.classList.remove('is-stale');
  renderTarget();
}
const runTargetSoon = debounce(runTarget, 220);

function renderTarget() {
  const s = state.target;
  if (!s.data) return;
  if (s.data.failed) { $('targetResults').innerHTML = errorBox(); return; }
  renderRows($('targetResults'), s, {
    ...s.data, title: t('targetResults'), sub: t('targetSub'), filters: ['all', 'tKcal', 'tProtein', 'tSodium'],
  });
}

function initTarget() {
  const s = state.target, form = $('targetForm');
  const changed = skip => { Object.assign(s, { shown: FIRST, open: null }); syncTargetForm(skip); runTargetSoon(); };
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('input', e => {
    const f = TARGETS.find(x => x.field === e.target.dataset.field);
    if (!f) return;
    s.values[f.field] = Math.min(f.max, Math.max(0, Number(e.target.value) || 0));
    s.preset = null;
    changed(e.target);
  });
  form.addEventListener('change', () => syncTargetForm());
  form.addEventListener('click', e => {
    const el = e.target.closest('[data-preset],[data-energy]');
    if (!el) return;
    if (el.dataset.preset) {
      const p = PRESETS[el.dataset.preset];
      Object.assign(s, { values: { ...p.values }, preset: el.dataset.preset, filter: p.filter });
    } else {
      s.values.calories = Number(el.dataset.energy);
      s.preset = null;
      $('t-calories').focus({ preventScroll: true });
    }
    changed();
  });
  wireRows($('targetResults'), s, renderTarget, runTarget);
}

// ---------------------------------------------------------------- View: grade

function renderGradeForm() {
  const s = state.grade;
  $('samples').innerHTML = chips(Object.entries(t('samples')), s.sample, 'sample');
  $('gradeFields').innerHTML = GRADE_FIELDS.map(f => {
    const n = NUTRIENTS.find(x => x.field === f.field);
    return `<div><label for="g-${f.field}">${t(n.key)}</label>
      <span class="unit-input"><input type="number" inputmode="decimal" id="g-${f.field}" data-field="${f.field}" min="0" step="${f.step}" value="${s.values[f.field]}"><span>${n.unit}</span></span></div>`;
  }).join('');
}

let gradeRun = 0;
async function runGrade() {
  const s = state.grade, run = ++gradeRun;
  const body = {};
  GRADE_FIELDS.forEach(f => { body[f.api] = s.values[f.field]; });
  if (!s.data) $('gradeResult').innerHTML = skeleton(4);
  try {
    const data = await api('/api/grade/predict', body);
    if (run !== gradeRun) return;
    s.data = { ...data, values: { ...s.values } };
  } catch (err) {
    console.error(err);
    if (run !== gradeRun) return;
    s.data = { failed: true };
  }
  renderGrade();
}
const runGradeSoon = debounce(runGrade, 250);

function renderGrade() {
  const { data } = state.grade;
  if (!data) return;
  if (data.failed) { $('gradeResult').innerHTML = errorBox(); return; }
  const grade = letter(data.grade);
  const rule = explain(data.values, grade).rule;
  const why = explain(data.values, rule);
  const probs = Object.fromEntries(Object.entries(data.probabilities).map(([k, v]) => [letter(k), v]));
  $('gradeResult').innerHTML = `<div class="panel">
    <div class="verdict">${badge(grade, 'grade-lg')}<span><h2>${t('gradeWord')[grade]}</h2><span>${esc(rule === grade ? why.text : t('disagree', rule, grade))}</span></span></div>
    ${limitsHtml(why)}
    <h3>${t('sureTitle')}</h3>
    <div class="probs">${GRADES.map(g => `<div class="prob">${badge(g)}
      <span class="prob-bar" aria-hidden="true"><i style="--w:${(probs[g] || 0) * 100}%"></i></span><span class="num">${Math.round((probs[g] || 0) * 100)}%</span></div>`).join('')}</div>
    <p class="fine">${t('energyFrom', fmt(data.estimated_calories))}</p>
  </div>`;
}

function initGrade() {
  const s = state.grade, form = $('gradeForm');
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('input', e => {
    if (!e.target.dataset.field) return;
    s.values[e.target.dataset.field] = Math.max(0, Number(e.target.value) || 0);
    s.sample = null;
    $('samples').querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', 'false'));
    runGradeSoon();
  });
  form.addEventListener('click', e => {
    const id = e.target.closest('[data-sample]')?.dataset.sample;
    if (!id) return;
    Object.assign(s, { values: { ...SAMPLES[id] }, sample: id });
    renderGradeForm();
    $('samples').querySelector(`[data-sample="${id}"]`).focus({ preventScroll: true });
    runGrade();
  });
  $('gradeResult').addEventListener('click', e => { if (e.target.closest('[data-retry]')) runGrade(); });
}

// ---------------------------------------------------------------- View: all dishes

const COLUMNS = [
  { id: 'grade', cls: 'c-grade' }, { id: 'name', key: 'dish' }, { id: 'calories', key: 'kcal', unit: 'kcal' }, { id: 'protein', unit: 'g' },
  { id: 'carbs', unit: 'g', cls: 'opt' }, { id: 'fats', unit: 'g', cls: 'opt' }, { id: 'sugar', unit: 'g', cls: 'opt' },
  { id: 'sodium', unit: 'mg', cls: 'opt' }, { id: 'health_score', key: 'nrf', cls: 'opt' },
];

async function renderAll() {
  const s = state.all, box = $('allTable');
  let dishes, groups;
  if (!box.childElementCount) box.innerHTML = skeleton(8);
  try { [dishes, groups] = await Promise.all([loadDishes(), loadGroups()]); }
  catch (err) { console.error(err); box.innerHTML = errorBox(); return; }

  $('gradeFilter').innerHTML = chips([['', t('allGrades')], ...GRADES.map(g => [g, g])], s.grade, 'grade');
  $('groupFilter').innerHTML = `<option value="">${t('allGroups')}</option>` +
    groups.clusters.map(c => `<option value="${c.id}" ${String(c.id) === s.group ? 'selected' : ''}>${groupName(c)} (${c.count})</option>`).join('');

  const hits = searchDishes(dishes, s.q)
    .filter(d => (!s.grade || letter(d.grade) === s.grade) && (!s.group || String(groups.byDish.get(d.name)) === s.group));
  // While searching, keep best matches first until a column is chosen.
  if (!(s.q && s.sort === 'name' && s.dir === 1)) {
    hits.sort((a, b) => s.dir * (typeof a[s.sort] === 'string' ? a[s.sort].localeCompare(b[s.sort]) : a[s.sort] - b[s.sort]));
  }
  if (!hits.length) {
    box.innerHTML = `<div class="empty"><h2>${t('noDish')}</h2><p>${t('noDishFix')}</p><button type="button" class="btn btn-quiet" data-clear>${t('clearFilters')}</button></div>`;
    return;
  }
  const from = s.page * PAGE, rows = hits.slice(from, from + PAGE);
  box.innerHTML = `<table class="table">
    <thead><tr>${COLUMNS.map(c => `<th scope="col" class="${c.cls || ''}" ${s.sort === c.id ? `aria-sort="${s.dir > 0 ? 'ascending' : 'descending'}"` : ''}>
      <button type="button" class="sort" data-sort="${c.id}">${t(c.key || c.id)}${c.unit ? `<span class="unit"> (${c.unit})</span>` : ''}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4h8L6 9z"/></svg></button></th>`).join('')}</tr></thead>
    <tbody>${rows.map(d => `<tr><td class="c-grade">${badge(letter(d.grade))}</td><th scope="row"><a href="${dishLink(d.name)}">${esc(d.name)}</a></th>
      ${COLUMNS.slice(2).map(c => `<td class="${c.cls || ''}">${fmt(d[c.id])}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <div class="pager"><span class="num" role="status">${t('range', from + 1, from + rows.length, hits.length.toLocaleString('en-US'))}</span>
      <div><button type="button" class="btn btn-quiet" data-page="-1" ${s.page ? '' : 'disabled'}>${t('prev')}</button>
      <button type="button" class="btn btn-quiet" data-page="1" ${from + PAGE < hits.length ? '' : 'disabled'}>${t('next')}</button></div></div>`;
}

function initAll() {
  const s = state.all, box = $('allTable');
  $('allSearch').addEventListener('input', debounce(e => { s.q = e.target.value; s.page = 0; renderAll(); }, 120));
  $('gradeFilter').addEventListener('click', async e => {
    const chip = e.target.closest('[data-grade]');
    if (!chip) return;
    s.grade = chip.dataset.grade; s.page = 0;
    await renderAll();
    $('gradeFilter').querySelector(`[data-grade="${s.grade}"]`)?.focus();
  });
  $('groupFilter').addEventListener('change', e => { s.group = e.target.value; s.page = 0; renderAll(); });
  box.addEventListener('click', async e => {
    const el = e.target.closest('[data-sort],[data-page],[data-clear],[data-retry]');
    if (!el) {
      const link = !e.target.closest('a') && e.target.closest('tbody tr')?.querySelector('a');
      if (link) location.hash = link.getAttribute('href');
      return;
    }
    const { sort, page } = el.dataset;
    if (sort) {
      // Numbers start high to low; names and grades start A to Z.
      s.dir = s.sort === sort ? -s.dir : ['name', 'grade'].includes(sort) ? 1 : -1;
      s.sort = sort; s.page = 0;
    }
    if (page) s.page += Number(page);
    if (el.hasAttribute('data-clear')) { Object.assign(s, { q: '', grade: '', group: '', page: 0 }); $('allSearch').value = ''; }
    await renderAll();
    if (sort) box.querySelector(`[data-sort="${sort}"]`)?.focus({ preventScroll: true });
    if (page) { $('view-all').scrollIntoView(); box.querySelector('tbody a')?.focus({ preventScroll: true }); }
  });
}

// ---------------------------------------------------------------- View: about

const MAP = { w: 760, h: 520, x: [-3, 8], y: [-5.5, 5.5] };
const mapX = v => ((v - MAP.x[0]) / (MAP.x[1] - MAP.x[0])) * MAP.w;
const mapY = v => MAP.h - ((v - MAP.y[0]) / (MAP.y[1] - MAP.y[0])) * MAP.h;
let mapDots = [];

// Empty when the dataset is too small to test the model on.
function evaluationHtml(ev) {
  if (!ev.confusion_matrix) return '';
  const { labels, matrix } = ev.confusion_matrix;
  const right = matrix.reduce((sum, row, i) => sum + row[i], 0);
  const strongest = ev.feature_importances[0].importance;
  const field = f => NUTRIENTS.find(n => f.toLowerCase().startsWith({ kcal: 'calories', sugar: 'free sugar', carbs: 'carbohydrates' }[n.key] || n.key));
  return `
    <div class="two">
      <section>
        <h2>${t('accTitle')}</h2><p>${t('accLead', right, ev.test_sample_count, (ev.accuracy * 100).toFixed(1))}</p>
        <table class="cm"><thead><tr><td style="background:none"></td>${labels.map(l => `<th scope="col">${t('predicted', letter(l))}</th>`).join('')}</tr></thead>
          <tbody>${matrix.map((row, i) => `<tr><th scope="row">${t('actual', letter(labels[i]))}</th>${row.map((v, j) => `<td class="${i === j ? 'hit' : ''}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table>
        <p class="fine">${t('accF1', ev.macro_f1.toFixed(3))}</p>
      </section>
      <section>
        <h2>${t('weightTitle')}</h2><p>${t('weightLead')}</p>
        <ul class="weights">${ev.feature_importances.map(f => `<li><span>${field(f.feature) ? t(field(f.feature).key) : esc(f.feature)}</span>
          <span class="prob-bar" aria-hidden="true"><i style="--w:${(f.importance / strongest) * 100}%"></i></span><span class="num">${Math.round(f.importance * 100)}%</span></li>`).join('')}</ul>
      </section>
    </div>`;
}

async function renderAbout() {
  const box = $('aboutBody');
  if (!box.childElementCount) box.innerHTML = skeleton(6);
  let groups, ev;
  try { [groups, ev] = await Promise.all([loadGroups(), once('eval', () => api('/api/evaluation'))]); }
  catch (err) { console.error(err); box.innerHTML = errorBox(); return; }

  state.about.group ??= groups.clusters[0].id;
  const inside = p => p.x >= MAP.x[0] && p.x <= MAP.x[1] && p.y >= MAP.y[0] && p.y <= MAP.y[1];
  mapDots = groups.points.filter(inside);
  box.innerHTML = `
    <section>
      <h2>${t('mapTitle')}</h2><p>${t('mapLead')}</p>
      <div class="map-layout">
        <div class="groups">${groups.clusters.map(c => `<button type="button" data-group="${c.id}">${groupName(c)}
          <small class="num">${t('groupStat', c.count, fmt(c.avg_nutrients.calories))}</small></button>`).join('')}</div>
        <div><div class="map" id="map">
          <svg viewBox="0 0 ${MAP.w} ${MAP.h}" role="img" aria-label="${t('mapAlt')}">
            <line x1="0" x2="${MAP.w}" y1="${mapY(0)}" y2="${mapY(0)}"/><line y1="0" y2="${MAP.h}" x1="${mapX(0)}" x2="${mapX(0)}"/>
            <g>${mapDots.map((p, i) => `<circle data-i="${i}" cx="${mapX(p.x).toFixed(1)}" cy="${mapY(p.y).toFixed(1)}" r="4.5"/>`).join('')}</g>
          </svg><div class="map-tip" hidden></div></div>
          <p class="fine">${t('mapOut', groups.points.length - mapDots.length)}</p></div>
      </div>
    </section>${evaluationHtml(ev)}`;
  highlightGroup();
}

function highlightGroup() {
  const id = state.about.group, g = $('map')?.querySelector('g');
  if (!g) return;
  $('aboutBody').querySelectorAll('[data-group]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.group) === id));
  const on = [];
  g.querySelectorAll('circle').forEach(c => {
    const match = mapDots[c.dataset.i].cluster_id === id;
    c.classList.toggle('on', match);
    if (match) on.push(c);
  });
  g.append(...on); // draw the chosen group on top
}

function initAbout() {
  const box = $('aboutBody');
  let hot = null;
  const clear = () => { hot?.classList.remove('hot'); hot = null; const tip = box.querySelector('.map-tip'); if (tip) tip.hidden = true; };

  const point = e => {
    const svg = e.target.closest?.('.map svg');
    if (!svg) return clear();
    const r = svg.getBoundingClientRect(), k = MAP.w / r.width;
    const x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k;
    let best = -1, near = (18 * k) ** 2;
    mapDots.forEach((p, i) => { const d = (mapX(p.x) - x) ** 2 + (mapY(p.y) - y) ** 2; if (d < near) { near = d; best = i; } });
    if (best < 0) return clear();
    if (hot?.dataset.i === String(best)) return;
    clear();
    hot = svg.querySelector(`circle[data-i="${best}"]`);
    hot.classList.add('hot');
    const p = mapDots[best], tip = box.querySelector('.map-tip');
    tip.innerHTML = `<b>${esc(p.name)}</b>${t('gradeIs', letter(p.grade))}, ${fmt(p.calories)} kcal`;
    tip.hidden = false;
    const px = mapX(p.x) / k, py = mapY(p.y) / k;
    tip.style.left = `${Math.min(Math.max(0, px - tip.offsetWidth / 2), r.width - tip.offsetWidth)}px`;
    tip.style.top = `${py > tip.offsetHeight + 16 ? py - tip.offsetHeight - 12 : py + 14}px`;
  };

  let armed = null;
  box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') point(e); });
  box.addEventListener('pointerdown', e => { armed = e.pointerType === 'mouse' ? null : hot?.dataset.i ?? 'none'; });
  box.addEventListener('mouseleave', clear);
  box.addEventListener('click', e => {
    const group = e.target.closest('[data-group]');
    if (group) { state.about.group = Number(group.dataset.group); return highlightGroup(); }
    if (e.target.closest('[data-retry]')) return renderAbout();
    if (!e.target.closest('.map svg')) return;
    point(e);
    // On touch the first tap names the dish and a second tap opens it.
    if (hot && (armed === null || armed === hot.dataset.i)) location.hash = dishLink(mapDots[hot.dataset.i].name);
  });
}

// ---------------------------------------------------------------- Shell

const VIEWS = {
  similar: arg => showSimilar(arg),
  target: () => { renderTargetForm(); if (state.target.data && !state.target.data.failed) renderTarget(); else runTarget(); },
  grade: () => { renderGradeForm(); if (state.grade.data && !state.grade.data.failed) renderGrade(); else runGrade(); },
  all: () => renderAll(),
  about: () => renderAbout(),
};

function route() {
  const [, name, arg] = location.hash.match(/^#([a-z]+)(?:\/(.*))?$/) || [];
  if (name === 'main') return; // skip link
  const view = VIEWS[name] ? name : 'similar';
  let dish = arg || '';
  try { dish = decodeURIComponent(dish); } catch { /* keep the raw text */ }

  const moved = state.view && (state.view !== view || view === 'similar');
  const changedView = state.view && state.view !== view;
  state.view = view;
  document.querySelectorAll('.view').forEach(el => { el.hidden = el.id !== `view-${view}`; });
  document.querySelectorAll('#nav a').forEach(a => (a.dataset.view === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  if (moved) window.scrollTo(0, 0);
  if (changedView) $('main').focus({ preventScroll: true });
  VIEWS[view](dish);
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.title = t('title');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  $('langBtn').textContent = t('switchLang');
  $('langBtn').setAttribute('aria-label', t('switchLangLabel'));
  $('examples').innerHTML = EXAMPLES.map(n => `<a href="${dishLink(n)}">${esc(n.replace(/ \(.*| with .*/, ''))}</a>`).join(' ');
  labelTheme();
}

function labelTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  $('themeBtn').setAttribute('aria-label', t(dark ? 'toLight' : 'toDark'));
  $('themeBtn').title = t(dark ? 'toLight' : 'toDark');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#33123a' : '#45184b';
}

$('langBtn').addEventListener('click', () => {
  state.lang = state.lang === 'th' ? 'en' : 'th';
  store.set('nutrisavor_lang', state.lang);
  applyLanguage();
  route();
});
$('themeBtn').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  store.set('nutrisavor_theme_v2', next);
  labelTheme();
});

document.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => $(b.dataset.jump).scrollIntoView()));

initSearch();
initTarget();
initGrade();
initAll();
initAbout();
applyLanguage();
window.addEventListener('hashchange', route);
route();
loadDishes().catch(() => { /* the search box retries when used */ });
