// ─────────────────────────────────────────────────────────────
// RePrint 15-inch Embedded Kiosk Multi-Language Translations & Domain Data
// Supports English, Thai (ภาษาไทย), and Chinese (中文) for Bangkok Walk-Up Users
// ─────────────────────────────────────────────────────────────

export const TRANSLATIONS = {
  en: {
    title: 'RePrint Micro-Factory',
    unit: 'Unit #04 · Siam Square One',
    statusOnline: 'System Ready · Online 5G',
    tagline: 'Bottle-to-3D-Print Reverse Vending Micro-Factory',
    welcome: 'Welcome to RePrint',
    heroSub: 'Deposit clean PET bottles to produce circular 3D printing filament, or collect your custom 3D printed items.',
    
    // CTAs
    recycleCta: 'Recycle Bottles & Earn Points',
    recycleSub: 'Deposit PET bottles · Instant +50 Pts (฿5) / bottle',
    pickupCta: 'Pick Up My 3D Print',
    pickupSub: 'Scan RePrint App QR or enter 6-digit locker PIN',
    
    // Status Ticker
    tickerPullstruder: 'Pullstruder: Active (78%)',
    tickerPrinters: '3D Printers: 3/4 Available',
    tickerAir: 'Air Quality: Optimal',
    tickerHEPA: 'HEPA H14 Filtered (AQI 8)',
    
    // Daily Impact
    divertedToday: 'Diverted Today',
    bottlesUnit: 'bottles',
    filamentProduced: 'Filament Produced',
    co2Saved: 'CO₂ Avoided',
    
    // Instructions Step
    depositTitle: 'Step 1: Deposit Clean PET Bottle',
    depositSub: 'Place clean PET bottle into the intake slot below.',
    intakeStatus: 'Intake Flap: OPEN & SENSING',
    rule1: 'Clear or tinted PET-1 plastic bottles only',
    rule2: 'Please empty all remaining liquids',
    rule3: 'Plastic caps and labels are accepted',
    rule4: 'No glass, cans, paper cups, or food waste',
    
    // Scanning Step
    scanTitle: 'Step 2: Optical Scanning & Material Shredding',
    scanningSub: 'High-speed spectrometer analyzing polymer composition and tare weight.',
    sensorVerified: 'Polymer Verified',
    cleanTare: 'Weight & Cleanliness',
    bottlesInserted: 'Bottles Inserted',
    rpetGenerated: 'rPET Flake Yield',
    pointsEarned: 'Points Earned',
    shredderStatus: 'Rotary Granulator: Active (1400 RPM)',
    addAnother: '+ Insert Another Bottle',
    finishRedeem: 'Finish & Redeem Rewards',
    cancel: 'Cancel & Exit',
    
    // Reward Modal
    rewardTitle: 'Step 3: Choose Your Eco-Reward',
    rewardSub: 'Select how you want to receive credits for your recycled bottles.',
    walletOption: 'Save to RePrint App Wallet',
    walletSub: 'Earn 150 Eco-Points + ฿15 in 3D Print Credits (+20% App Multiplier bonus!)',
    cashOption: 'Convert to Cash Rebate',
    cashSub: 'Instant ฿15.00 cash payout via Bank of Thailand PromptPay QR',
    donateOption: '🌱 Donate to Bangkok Urban Tree Canopy Fund',
    
    // Success Step
    successTitle: 'Recycling Completed!',
    successSub: 'Thank you for closing the loop! Scan the QR code below to receive your credits.',
    autoReturn: 'Screen will reset in',
    seconds: 'seconds',
    returnHome: 'Finish & Return to Home',
    
    // Flow B - Pickup
    pickupTitle: 'Pick Up Your 3D Print',
    pickupInstructions: 'Scan your pickup QR code from the RePrint App or enter your 6-digit PIN.',
    qrScannerBox: 'Omni-Directional Camera Scanner',
    qrHoldPrompt: 'Hold phone screen 10-15 cm in front of the lens',
    enterPinPrompt: 'Or enter 6-digit locker PIN:',
    unlockingTitle: 'Unlocking Smart Locker...',
    unlockingSub: 'Authenticating token and releasing 24V magnetic solenoid latch.',
    lockerOpenedTitle: 'Locker B2 Opened!',
    lockerOpenedSub: 'Please retrieve your finished 3D print and firmly push the locker door closed.',
    doorStatus: 'Door Sensor: AJAR (Please retrieve item)',
    finishPickup: "I've Closed the Locker Door / Finish",
  },
  th: {
    title: 'รีปรินต์ ไมโครแฟคทอรี',
    unit: 'เครื่องที่ #04 · สยามสแควร์วัน',
    statusOnline: 'ระบบพร้อมทำงาน · ออนไลน์ 5G',
    tagline: 'ตู้รีไซเคิลขวดพลาสติกเป็นเส้นพลาสติกและสั่งพิมพ์ 3 มิติอัตโนมัติ',
    welcome: 'ยินดีต้อนรับสู่ RePrint',
    heroSub: 'นำขวดพลาสติก PET มาหยอดเพื่อผลิตเส้นใย 3D พิมพ์งาน หรือรับชิ้นงานพิมพ์ 3D ที่สั่งไว้ล่วงหน้า',
    
    // CTAs
    recycleCta: 'หยอดขวดรีไซเคิล & รับคะแนน',
    recycleSub: 'หยอดขวด PET สะอาด · รับทันที +50 คะแนน (5 บาท) / ขวด',
    pickupCta: 'รับชิ้นงาน 3D พิมพ์เสร็จแล้ว',
    pickupSub: 'สแกน QR โค้ดจากแอป RePrint หรือกดรหัส PIN 6 หลัก',
    
    // Status Ticker
    tickerPullstruder: 'เครื่องดึงเส้นใย: ทำงาน (78%)',
    tickerPrinters: 'เครื่องพิมพ์ 3D: พร้อมใช้ 3/4 ตู้',
    tickerAir: 'คุณภาพอากาศ: ดีเยี่ยม',
    tickerHEPA: 'กรอง HEPA H14 (AQI 8)',
    
    // Daily Impact
    divertedToday: 'รีไซเคิลแล้ววันนี้',
    bottlesUnit: 'ขวด',
    filamentProduced: 'เส้นใยที่ผลิตได้',
    co2Saved: 'ลดก๊าซ CO₂',
    
    // Instructions Step
    depositTitle: 'ขั้นตอนที่ 1: หยอดขวดพลาสติก PET สะอาด',
    depositSub: 'วางขวดพลาสติก PET ลงในช่องรับขวดด้านล่างหน้าจอ',
    intakeStatus: 'ช่องรับขวด: เปิดพร้อมรับขวด',
    rule1: 'รับเฉพาะขวดพลาสติกใสหรือสี PET-1',
    rule2: 'กรุณาเทน้ำหรือของเหลวออกให้หมด',
    rule3: 'สามารถใส่ฝาและฉลากขวดได้ตามปกติ',
    rule4: 'ไม่รับขวดแก้ว กระป๋องอลูมิเนียม หรือเศษขยะ',
    
    // Scanning Step
    scanTitle: 'ขั้นตอนที่ 2: สแกนตรวจสอบและบดแปรรูป',
    scanningSub: 'เซนเซอร์สเปกโตรมิเตอร์ความเร็วสูงกำลังตรวจสอบเนื้อพลาสติกและชั่งน้ำหนัก',
    sensorVerified: 'ผ่านการตรวจสอบชนิดพลาสติก',
    cleanTare: 'น้ำหนักและความสะอาด',
    bottlesInserted: 'ขวดที่หยอดแล้ว',
    rpetGenerated: 'เกล็ดพลาสติก rPET',
    pointsEarned: 'คะแนนที่ได้รับ',
    shredderStatus: 'ใบมีดบดละเอียด: กำลังทำงาน (1,400 รอบ/นาที)',
    addAnother: '+ หยอดขวดเพิ่ม',
    finishRedeem: 'เสร็จสิ้น & เลือกรับรางวัล',
    cancel: 'ยกเลิก',
    
    // Reward Modal
    rewardTitle: 'ขั้นตอนที่ 3: เลือกรูปแบบการรับรางวัล',
    rewardSub: 'เลือกวิธีรับผลตอบแทนจากขวดพลาสติกที่คุณรีไซเคิล',
    walletOption: 'บันทึกเข้ากระเป๋าแอป RePrint',
    walletSub: 'รับ 150 คะแนน + เครดิตพิมพ์ 3D 15 บาท (รับโบนัสพิเศษ +20%!)',
    cashOption: 'รับเงินสดทันใจ (พร้อมเพย์)',
    cashSub: 'โอนเงินสด 15.00 บาททันทีเข้าบัญชีพร้อมเพย์ผ่าน QR โค้ด',
    donateOption: '🌱 ร่วมบริจาคเข้ากองทุนปลูกต้นไม้ กทม.',
    
    // Success Step
    successTitle: 'ทำรายการรีไซเคิลสำเร็จ!',
    successSub: 'ขอบคุณที่ร่วมสร้างสิ่งแวดล้อมที่ยั่งยืน สแกน QR โค้ดเพื่อรับสิทธิ์',
    autoReturn: 'หน้าจอจะกลับสู่หน้าหลักในอีก',
    seconds: 'วินาที',
    returnHome: 'เสร็จสิ้น & กลับสู่หน้าหลัก',
    
    // Flow B - Pickup
    pickupTitle: 'รับชิ้นงานพิมพ์ 3D',
    pickupInstructions: 'สแกน QR โค้ดรับของจากแอป RePrint หรือกดรหัส PIN 6 หลัก',
    qrScannerBox: 'กล้องสแกนเนอร์ความเร็วสูง',
    qrHoldPrompt: 'ถือหน้าจอมือถือห่างจากเลนส์กล้อง 10-15 ซม.',
    enterPinPrompt: 'หรือกดรหัสล็อกเกอร์ 6 หลัก:',
    unlockingTitle: 'กำลังปลดล็อกเกอร์...',
    unlockingSub: 'กำลังยืนยันรหัสความปลอดภัยและส่งสัญญาณ 24V ปลดสลักแม่เหล็กไฟฟ้า',
    lockerOpenedTitle: 'ช่องล็อกเกอร์ B2 เปิดแล้ว!',
    lockerOpenedSub: 'กรุณาหยิบชิ้นงานพิมพ์ 3D ของคุณ และดันประตูล็อกเกอร์ปิดให้สนิท',
    doorStatus: 'เซนเซอร์ประตู: เปิดอยู่ (กรุณาหยิบของ)',
    finishPickup: 'ปิดประตูล็อกเกอร์เรียบร้อย / เสร็จสิ้น',
  },
  zh: {
    title: 'RePrint 微型智造回收终端',
    unit: '04号设备 · 曼谷暹罗广场',
    statusOnline: '系统就绪 · 5G在线',
    tagline: '塑料瓶重塑3D打印微型工厂',
    welcome: '欢迎使用 RePrint',
    heroSub: '投递纯净PET饮料瓶制造再生3D打印耗材，或提取您预订的定制3D打印作品。',
    
    // CTAs
    recycleCta: '投递塑料瓶 · 赚取积分',
    recycleSub: '投递PET塑料瓶 · 每瓶立得 +50积分 (5泰铢)',
    pickupCta: '取件 · 领取3D打印物品',
    pickupSub: '扫描手机App二维码或输入6位储物格提货码',
    
    // Status Ticker
    tickerPullstruder: '拉丝挤出单元: 运行中 (78%)',
    tickerPrinters: '3D打印矩阵: 3/4 可用',
    tickerAir: '仓内空气质量: 优 (AQI 8)',
    tickerHEPA: 'HEPA H14 高效过滤',
    
    // Daily Impact
    divertedToday: '今日已回收',
    bottlesUnit: '个塑料瓶',
    filamentProduced: '已制耗材',
    co2Saved: '减少碳排放',
    
    // Instructions Step
    depositTitle: '步骤 1: 请投入洁净PET塑料瓶',
    depositSub: '请将PET塑料瓶放入屏幕下方的投料仓口。',
    intakeStatus: '进料口: 已开启并感应中',
    rule1: '仅接收透明或浅色PET-1塑料瓶',
    rule2: '请先清空瓶内残留液体',
    rule3: '瓶盖与塑料标签均可一同投入',
    rule4: '严禁投入玻璃、易拉罐、纸杯或生活垃圾',
    
    // Scanning Step
    scanTitle: '步骤 2: 光学材质识别与粉碎造粒',
    scanningSub: '高速光谱仪与称重传感器正在检测聚合物材质及净重。',
    sensorVerified: '聚合物识别完成',
    cleanTare: '称重与洁净度',
    bottlesInserted: '已投入瓶数',
    rpetGenerated: '生成rPET颗粒',
    pointsEarned: '获得积分',
    shredderStatus: '旋转粉碎机: 运行中 (1400 转/分)',
    addAnother: '+ 继续投入下一个瓶子',
    finishRedeem: '完成投递 · 领取奖励',
    cancel: '取消退出',
    
    // Reward Modal
    rewardTitle: '步骤 3: 选择您的环保奖励',
    rewardSub: '请选择如何结算您的回收碳积分与现金返现。',
    walletOption: '存入 RePrint 手机钱包',
    walletSub: '获得 150 环保积分 + ฿15 3D打印消费金 (享+20%加赠！)',
    cashOption: '提取即时现金 (PromptPay)',
    cashSub: '直接生成 PromptPay 二维码，立领 15.00 泰铢到银行卡',
    donateOption: '🌱 捐赠给曼谷绿色城市植树公益基金',
    
    // Success Step
    successTitle: '回收操作完成！',
    successSub: '感谢您为循环经济做出贡献！请扫描下方二维码同步积分。',
    autoReturn: '屏幕将在倒计时后返回主页：',
    seconds: '秒',
    returnHome: '完成 · 返回主界面',
    
    // Flow B - Pickup
    pickupTitle: '提取您的3D打印作品',
    pickupInstructions: '扫描 RePrint 手机App提货码，或在下方输入6位提货PIN码。',
    qrScannerBox: '全向激光光学扫描仪',
    qrHoldPrompt: '请将手机屏幕保持距离扫描镜头10-15厘米',
    enterPinPrompt: '或输入6位取件密码：',
    unlockingTitle: '正在开启智能物联仓...',
    unlockingSub: '正在核验加密授权口令，触发24V电磁锁解闭。',
    lockerOpenedTitle: 'B2号取件舱已弹开！',
    lockerOpenedSub: '请取出您的3D打印作品，并用力将舱门关紧。',
    doorStatus: '舱门传感器: 开启中 (请取走物品)',
    finishPickup: '我已关好舱门 / 结束取件',
  },
}

export const SAMPLE_BOTTLES = [
  {
    id: 'b-500-water',
    name: 'Crystal Spring 550ml',
    type: 'PET-1 (Clear)',
    grams: 24.8,
    points: 50,
    rebateThb: 5.0,
    liquidMl: 0.0,
    valid: true,
  },
  {
    id: 'b-1500-soda',
    name: 'Big Cola 1.5L',
    type: 'PET-1 (Clear Heavy)',
    grams: 48.2,
    points: 100,
    rebateThb: 10.0,
    liquidMl: 0.2,
    valid: true,
  },
  {
    id: 'b-500-tea',
    name: 'Oishi Green Tea 500ml',
    type: 'PET-1 (Eco-Green)',
    grams: 26.1,
    points: 50,
    rebateThb: 5.0,
    liquidMl: 0.1,
    valid: true,
  },
  {
    id: 'b-reject-can',
    name: 'Singha Soda Aluminum Can',
    type: 'AL-38 (Aluminum)',
    grams: 14.5,
    points: 0,
    rebateThb: 0,
    liquidMl: 0.0,
    valid: false,
    rejectReason: 'Non-PET Material Detected (Aluminum Alloy). Reverse Vending accepts PET-1 bottles only.',
  },
]

export const SAMPLE_PICKUP_ORDERS = [
  {
    orderId: 'RP-8492',
    pin: '849201',
    locker: 'B2',
    name: 'Minimalist Phone Stand',
    color: 'Ocean Cyan rPET',
    weight: '25g (1 Bottle Recycled)',
    printTime: '42 mins',
    quality: '100% Passed (AI Optical Checked)',
    image: `${import.meta.env.BASE_URL}products/phone_stand.jpg`,
  },
  {
    orderId: 'RP-3310',
    pin: '331045',
    locker: 'A3',
    name: 'Low-Poly Hex Planter',
    color: 'Translucent Blue rPET',
    weight: '85g (3.5 Bottles Recycled)',
    printTime: '2 hrs 14 mins',
    quality: '100% Passed (AI Optical Checked)',
    image: `${import.meta.env.BASE_URL}products/geometric_planter.jpg`,
  },
]
