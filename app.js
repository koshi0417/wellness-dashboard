/* ============================================
   VitalConnect - Wellness Dashboard
   Application Logic
   ============================================ */

// ===== Mock Patient Data =====
const PATIENTS = [
  {
    id: 1, name: '田中 正男', nameKana: 'たなか まさお', age: 78, gender: '男性',
    location: 'プールエリア', exercise: '水中ウォーキング（低負荷）',
    hr: 82, spo2: 97, status: 'normal',
    hrThreshold: { low: 50, high: 110 }, spo2Threshold: 93,
    emergency: '田中 花子（妻）080-1234-5678',
    hospital: '千葉大学医学部附属病院', doctor: '佐藤 健一 先生（循環器内科）',
    history: '2024年8月 心筋梗塞で入院（ステント留置術）、高血圧、2型糖尿病',
    medications: 'バイアスピリン100mg、アムロジピン5mg、メトホルミン500mg',
    goals: [
      { title: '心肺機能の回復', desc: '退院前の運動耐容能（6分間歩行距離400m）を維持・向上させる' },
      { title: '日常生活の自立', desc: '買い物や庭仕事など、退院前の生活レベルに復帰する' }
    ],
    contraindications: [
      { title: '高強度の無酸素運動は禁止', desc: '心拍数110bpm以上の運動は主治医の許可なく実施しないこと' }
    ],
    exerciseLog: [
      { date: '07/03', name: '水中ウォーキング', duration: '30分' },
      { date: '07/02', name: 'エルゴメーター（低負荷）', duration: '20分' },
      { date: '07/01', name: '水中ウォーキング', duration: '25分' },
      { date: '06/30', name: 'ストレッチ＆バランス訓練', duration: '40分' },
      { date: '06/29', name: '水中ウォーキング', duration: '30分' },
      { date: '06/28', name: 'レッグプレス（軽負荷）', duration: '15分' }
    ],
    notes: [
      { author: '佐藤 健一', role: 'doctor', date: '07/02 14:30', body: '本日の心エコー所見良好。EF62%で安定。水中運動を現在のペースで継続して問題なし。' },
      { author: '山本 理恵', role: 'pt', date: '07/02 11:00', body: '水中ウォーキング30分完遂。歩行速度が先週比で5%向上。膝の痛みの訴えなし。' },
      { author: '鈴木 美咲', role: 'nurse', date: '07/01 09:15', body: '朝の血圧 132/78mmHg。服薬確認済み。本人より「最近よく眠れるようになった」との報告あり。' }
    ]
  },
  {
    id: 2, name: '鈴木 幸子', nameKana: 'すずき さちこ', age: 72, gender: '女性',
    location: 'マシンエリア', exercise: 'レッグプレス（軽負荷）',
    hr: 95, spo2: 95, status: 'caution',
    hrThreshold: { low: 50, high: 105 }, spo2Threshold: 94,
    emergency: '鈴木 一郎（息子）090-2345-6789',
    hospital: '亀田総合病院', doctor: '高橋 直子 先生（整形外科）',
    history: '2025年3月 左大腿骨頸部骨折（人工骨頭置換術）、骨粗鬆症',
    medications: 'ビスホスホネート製剤（週1回）、カルシウム＋VitD配合錠',
    goals: [
      { title: '歩行能力の完全回復', desc: '杖なしでの安定歩行を実現し、転倒リスクをゼロに近づける' },
      { title: '筋力の維持・強化', desc: '下肢筋力を手術前のレベルまで回復させる（レッグプレス30kg目標）' }
    ],
    contraindications: [
      { title: '股関節の過度な屈曲・内旋禁止', desc: '人工骨頭脱臼リスクのため、90度以上の深い屈曲や内旋動作は厳禁' }
    ],
    exerciseLog: [
      { date: '07/03', name: 'レッグプレス（20kg）', duration: '15分' },
      { date: '07/03', name: 'バランスボード訓練', duration: '10分' },
      { date: '07/02', name: '水中ウォーキング', duration: '20分' },
      { date: '07/01', name: 'レッグプレス（18kg）', duration: '15分' },
      { date: '06/30', name: 'ストレッチ', duration: '30分' }
    ],
    notes: [
      { author: '山本 理恵', role: 'pt', date: '07/03 10:30', body: 'レッグプレス20kgに増量。動作時の痛みなし。心拍が少し上昇傾向。クールダウンを長めに実施。' },
      { author: '鈴木 美咲', role: 'nurse', date: '07/03 09:00', body: '来所時やや疲労感の訴えあり。昨晩寝つきが悪かったとのこと。バイタル自体は許容範囲内。' }
    ]
  },
  {
    id: 3, name: '山田 太一', nameKana: 'やまだ たいち', age: 81, gender: '男性',
    location: 'プールエリア', exercise: 'アクアビクス（グループ）',
    hr: 118, spo2: 91, status: 'danger',
    hrThreshold: { low: 50, high: 100 }, spo2Threshold: 93,
    emergency: '山田 美紀（娘）070-3456-7890',
    hospital: '順天堂大学医学部附属浦安病院', doctor: '渡辺 俊介 先生（呼吸器内科）',
    history: '2024年12月 COPD増悪で入院、慢性閉塞性肺疾患（GOLD分類 II期）、元喫煙者',
    medications: 'チオトロピウム吸入、ブデソニド/ホルモテロール吸入、プレドニン5mg（頓用）',
    goals: [
      { title: '呼吸機能の維持', desc: 'SpO2を94%以上に安定的に維持し、日常の息切れを軽減する' },
      { title: '運動耐容能の向上', desc: '6分間歩行距離を現在の280mから350m以上に伸ばす' }
    ],
    contraindications: [
      { title: 'SpO2 93%未満で即時中断', desc: '酸素飽和度が93%を切った場合は全ての運動を直ちに中止し、医師に報告すること' },
      { title: '息切れ時の強制続行禁止', desc: 'ボルグスケール7以上の呼吸困難感が出た場合は即座に休憩を取ること' }
    ],
    exerciseLog: [
      { date: '07/03', name: 'アクアビクス', duration: '実施中' },
      { date: '07/02', name: '呼吸リハビリ（腹式呼吸訓練）', duration: '20分' },
      { date: '07/01', name: '水中ウォーキング（ゆっくり）', duration: '15分' },
      { date: '06/30', name: 'エルゴメーター（極低負荷）', duration: '10分' }
    ],
    notes: [
      { author: '渡辺 俊介', role: 'doctor', date: '07/02 16:00', body: '先月の肺機能検査でFEV1.0が微減傾向。吸入薬のアドヒアランスを再確認すること。運動は慎重に。' },
      { author: '山本 理恵', role: 'pt', date: '07/03 10:00', body: 'アクアビクス開始。水温30度設定。開始10分後からSpO2がやや低下傾向。注視中。' },
      { author: '伊藤 奈々', role: 'staff', date: '07/03 09:30', body: '本日のプール水温30.2度、水質検査クリア。山田様の利用に合わせてジェット水流をオフに設定済み。' }
    ]
  },
  {
    id: 4, name: '佐々木 久美', nameKana: 'ささき くみ', age: 68, gender: '女性',
    location: 'ラウンジ', exercise: '休憩中',
    hr: 70, spo2: 98, status: 'normal',
    hrThreshold: { low: 50, high: 115 }, spo2Threshold: 93,
    emergency: '佐々木 剛（夫）080-4567-8901',
    hospital: '千葉県がんセンター', doctor: '木村 裕子 先生（乳腺外科）',
    history: '2025年1月 乳がん術後（部分切除＋リンパ節郭清）、術後化学療法完了',
    medications: 'タモキシフェン20mg、デノスマブ（6ヶ月毎）',
    goals: [
      { title: '体力・免疫力の回復', desc: '化学療法後の全身倦怠感を改善し、術前の活動レベルに戻る' },
      { title: 'リンパ浮腫の予防', desc: '左上肢のリンパ浮腫を予防するための継続的な運動・セルフケア習慣を確立する' }
    ],
    contraindications: [
      { title: '左上肢への過負荷禁止', desc: 'リンパ節郭清側（左腕）での重量物の挙上やきつい袖の装着は避けること' }
    ],
    exerciseLog: [
      { date: '07/03', name: 'ヨガ（リストラティブ）', duration: '45分' },
      { date: '07/02', name: 'リンパドレナージ体操', duration: '20分' },
      { date: '07/01', name: 'エアロバイク（低負荷）', duration: '25分' },
      { date: '06/30', name: 'ヨガ（リストラティブ）', duration: '45分' }
    ],
    notes: [
      { author: '鈴木 美咲', role: 'nurse', date: '07/03 12:00', body: '左上肢の周囲径測定実施。先月と変化なし（前腕22cm、上腕28cm）。浮腫の兆候なし。' },
      { author: '山本 理恵', role: 'pt', date: '07/02 14:00', body: 'リンパドレナージ体操を自宅でも実施できるよう、動画付きの資料をお渡し。理解度良好。' }
    ]
  },
  {
    id: 5, name: '中村 義雄', nameKana: 'なかむら よしお', age: 75, gender: '男性',
    location: 'マシンエリア', exercise: 'チェストプレス（軽負荷）',
    hr: 88, spo2: 96, status: 'normal',
    hrThreshold: { low: 50, high: 110 }, spo2Threshold: 93,
    emergency: '中村 恵子（妻）090-5678-9012',
    hospital: '国立がん研究センター東病院', doctor: '松本 大輔 先生（消化器外科）',
    history: '2025年5月 胃がん術後（幽門側胃切除術）、術後経過良好',
    medications: 'ランソプラゾール15mg、六君子湯',
    goals: [
      { title: '術後体重の安定化', desc: '胃切除後の体重減少を食い止め、BMI 20以上を維持する' },
      { title: '全身の筋力維持', desc: '手術による臥床で低下した筋力を、特に上肢・体幹を中心に回復させる' }
    ],
    contraindications: [
      { title: '食後2時間以内の運動禁止', desc: 'ダンピング症候群のリスクがあるため、食後すぐの激しい運動は避けること' }
    ],
    exerciseLog: [
      { date: '07/03', name: 'チェストプレス（15kg）', duration: '15分' },
      { date: '07/03', name: 'ラットプルダウン（12kg）', duration: '10分' },
      { date: '07/02', name: 'トレッドミル（ウォーキング）', duration: '20分' },
      { date: '07/01', name: 'レジスタンスバンド（上肢）', duration: '15分' }
    ],
    notes: [
      { author: '山本 理恵', role: 'pt', date: '07/03 11:00', body: 'チェストプレス15kgを3セット完遂。フォーム良好。来週から17kgへの増量を検討。' }
    ]
  },
  {
    id: 6, name: '高橋 節子', nameKana: 'たかはし せつこ', age: 84, gender: '女性',
    location: 'リハビリルーム', exercise: 'バランス訓練（PT指導下）',
    hr: 76, spo2: 97, status: 'normal',
    hrThreshold: { low: 45, high: 100 }, spo2Threshold: 93,
    emergency: '高橋 誠（息子）080-6789-0123',
    hospital: '千葉メディカルセンター', doctor: '井上 隆 先生（脳神経外科）',
    history: '2024年10月 脳梗塞（右被殻）、左半身に軽度の麻痺残存、高血圧',
    medications: 'クロピドグレル75mg、ロサルタン50mg、アトルバスタチン10mg',
    goals: [
      { title: '左半身の機能改善', desc: '左手の握力を15kg以上に回復させ、箸の使用を再獲得する' },
      { title: '転倒予防', desc: 'バランス能力を向上させ、自宅内での転倒リスクを最小限にする' }
    ],
    contraindications: [
      { title: '急激な血圧変動を避ける', desc: '急に立ち上がる動作や、いきみを伴う重量挙げは脳血管への負担が大きく禁止' }
    ],
    exerciseLog: [
      { date: '07/03', name: 'バランス訓練', duration: '実施中' },
      { date: '07/02', name: '左手握力訓練', duration: '15分' },
      { date: '07/02', name: '平行棒歩行訓練', duration: '20分' },
      { date: '07/01', name: 'OT（日常生活動作訓練）', duration: '30分' }
    ],
    notes: [
      { author: '山本 理恵', role: 'pt', date: '07/03 13:00', body: 'バランス訓練中。片脚立位保持時間が左脚6秒→8秒に改善。タンデム歩行も安定してきた。' },
      { author: '鈴木 美咲', role: 'nurse', date: '07/03 09:00', body: '朝の血圧 128/76mmHg、脈拍74回/分。体調良好。左手の握力12.5kg（先月11kg）。' }
    ]
  },
  {
    id: 7, name: '渡辺 清', nameKana: 'わたなべ きよし', age: 70, gender: '男性',
    location: 'プールエリア', exercise: '水中エアロビクス',
    hr: 102, spo2: 96, status: 'caution',
    hrThreshold: { low: 50, high: 105 }, spo2Threshold: 93,
    emergency: '渡辺 良子（妻）070-7890-1234',
    hospital: '船橋市立医療センター', doctor: '田村 啓介 先生（整形外科）',
    history: '2025年2月 腰椎椎間板ヘルニア手術（L4/5）、変形性膝関節症',
    medications: 'セレコキシブ100mg（頓用）、プレガバリン75mg',
    goals: [
      { title: '腰痛の軽減', desc: '水中運動を中心としたプログラムで腰部の筋力を強化し、痛みのない生活を目指す' }
    ],
    contraindications: [
      { title: '腰部への急激な回旋動作禁止', desc: '術後6ヶ月以内のため、腰を捻る動作やジャンプ系の運動は避けること' }
    ],
    exerciseLog: [
      { date: '07/03', name: '水中エアロビクス', duration: '実施中' },
      { date: '07/02', name: 'レッグエクステンション（膝）', duration: '15分' },
      { date: '07/01', name: '水中ウォーキング', duration: '30分' }
    ],
    notes: [
      { author: '山本 理恵', role: 'pt', date: '07/03 10:45', body: '水中エアロ参加中。心拍がやや高めだが、本人の自覚症状なし。水温が低めのため末梢血管収縮の影響か。' }
    ]
  },
  {
    id: 8, name: '伊藤 千代', nameKana: 'いとう ちよ', age: 79, gender: '女性',
    location: 'ヨガスタジオ', exercise: 'チェアヨガ',
    hr: 65, spo2: 98, status: 'normal',
    hrThreshold: { low: 45, high: 110 }, spo2Threshold: 93,
    emergency: '伊藤 勝（夫）080-8901-2345',
    hospital: '千葉中央メディカルセンター', doctor: '小林 真理 先生（内分泌内科）',
    history: '2型糖尿病（HbA1c 6.8%で安定）、変形性膝関節症',
    medications: 'メトホルミン500mg、シタグリプチン50mg',
    goals: [
      { title: '血糖コントロールの維持', desc: '運動療法によりHbA1c 7.0%未満を安定的に維持する' },
      { title: '膝痛の緩和', desc: '大腿四頭筋を強化し、膝関節への負担を軽減する' }
    ],
    contraindications: [
      { title: '低血糖時の運動禁止', desc: '血糖値70mg/dL未満の場合は運動を中止し、ブドウ糖を摂取すること' }
    ],
    exerciseLog: [
      { date: '07/03', name: 'チェアヨガ', duration: '実施中' },
      { date: '07/02', name: 'エアロバイク（低負荷）', duration: '20分' },
      { date: '07/01', name: 'チェアヨガ', duration: '40分' }
    ],
    notes: [
      { author: '鈴木 美咲', role: 'nurse', date: '07/03 09:30', body: '空腹時血糖112mg/dL。運動前の補食（バナナ1/2本）を摂取済み。低血糖リスク低い。' }
    ]
  },
  {
    id: 9, name: '小林 勝治', nameKana: 'こばやし かつじ', age: 73, gender: '男性',
    location: 'マシンエリア', exercise: 'トレッドミル（ウォーキング）',
    hr: 91, spo2: 97, status: 'normal',
    hrThreshold: { low: 50, high: 115 }, spo2Threshold: 93,
    emergency: '小林 洋子（妻）090-9012-3456',
    hospital: '松戸市立総合医療センター', doctor: '加藤 修一 先生（循環器内科）',
    history: '2024年6月 冠動脈バイパス術（CABG）後、脂質異常症',
    medications: 'ワーファリン2mg、ロスバスタチン5mg、カルベジロール10mg',
    goals: [
      { title: '心臓リハビリテーションの継続', desc: '外来心臓リハビリから施設ベースに移行し、安全に運動強度を漸増する' }
    ],
    contraindications: [
      { title: 'INR管理下での運動', desc: 'ワーファリン服用中のため、出血リスクを伴う接触型運動や転倒リスクの高い運動は避ける' }
    ],
    exerciseLog: [
      { date: '07/03', name: 'トレッドミル（4km/h）', duration: '実施中' },
      { date: '07/02', name: 'エルゴメーター（30W）', duration: '20分' },
      { date: '07/01', name: 'レジスタンスバンド', duration: '15分' }
    ],
    notes: [
      { author: '山本 理恵', role: 'pt', date: '07/03 11:30', body: 'トレッドミル4km/hで心拍安定（85-92bpm）。先月は3.5km/hだったので着実に改善。' }
    ]
  },
  {
    id: 10, name: '松本 和子', nameKana: 'まつもと かずこ', age: 76, gender: '女性',
    location: 'リハビリルーム', exercise: '作業療法（手指訓練）',
    hr: 68, spo2: 99, status: 'normal',
    hrThreshold: { low: 45, high: 110 }, spo2Threshold: 93,
    emergency: '松本 健一（息子）080-0123-4567',
    hospital: '国保旭中央病院', doctor: '山口 秀樹 先生（リウマチ科）',
    history: '関節リウマチ（罹患歴15年）、手指のMCP関節変形あり',
    medications: 'メトトレキサート8mg/週、葉酸5mg/週、アダリムマブ（隔週）',
    goals: [
      { title: '手指の機能維持', desc: '関節可動域の低下を防ぎ、日常のボタン掛けや食事動作を維持する' },
      { title: '疼痛管理', desc: '水中運動や温熱療法を活用して、薬物に頼りすぎない痛み管理を実現する' }
    ],
    contraindications: [
      { title: '炎症期の無理な運動禁止', desc: '関節が腫れて熱を持っている時期は安静を優先し、運動は避けること' }
    ],
    exerciseLog: [
      { date: '07/03', name: '手指の作業療法', duration: '実施中' },
      { date: '07/02', name: '温水プールでの関節可動域訓練', duration: '20分' },
      { date: '07/01', name: 'パラフィン浴＋手指訓練', duration: '30分' }
    ],
    notes: [
      { author: '山本 理恵', role: 'pt', date: '07/03 14:00', body: '手指の作業療法中。右手のピンチ力が先月より0.5kg改善（3.5kg）。本人も「瓶の蓋が開けやすくなった」と喜んでいる。' }
    ]
  },
  {
    id: 11, name: '加藤 信一', nameKana: 'かとう しんいち', age: 82, gender: '男性',
    location: 'ラウンジ', exercise: '休憩中（運動後クールダウン）',
    hr: 73, spo2: 96, status: 'normal',
    hrThreshold: { low: 45, high: 100 }, spo2Threshold: 93,
    emergency: '加藤 文子（妻）070-1234-5670',
    hospital: '千葉県循環器病センター', doctor: '中田 幸男 先生（心臓外科）',
    history: '2023年 大動脈弁置換術（生体弁）、心房細動（アブレーション後）',
    medications: 'エドキサバン30mg、ビソプロロール2.5mg、エナラプリル5mg',
    goals: [
      { title: '心機能の長期維持', desc: '生体弁の耐用年数を最大化するため、適度な運動で心臓への負担を軽減する' }
    ],
    contraindications: [
      { title: '心拍数100bpm超の運動禁止', desc: '弁置換後のため、過度な心拍数上昇は弁への負担となり危険' }
    ],
    exerciseLog: [
      { date: '07/03', name: 'エルゴメーター（25W）', duration: '20分' },
      { date: '07/02', name: '水中ウォーキング', duration: '20分' },
      { date: '07/01', name: 'ストレッチ', duration: '30分' }
    ],
    notes: [
      { author: '鈴木 美咲', role: 'nurse', date: '07/03 11:00', body: '運動後の心拍回復良好（3分以内に80bpm以下に回復）。人工弁音も聴診で正常。' }
    ]
  },
  {
    id: 12, name: '吉田 美代子', nameKana: 'よしだ みよこ', age: 69, gender: '女性',
    location: 'プールエリア', exercise: '水中ストレッチ',
    hr: 74, spo2: 98, status: 'normal',
    hrThreshold: { low: 45, high: 115 }, spo2Threshold: 93,
    emergency: '吉田 太郎（夫）090-2345-6780',
    hospital: '千葉西総合病院', doctor: '鈴木 和也 先生（膠原病内科）',
    history: '全身性エリテマトーデス（SLE・寛解期）、ループス腎炎の既往',
    medications: 'ヒドロキシクロロキン200mg、プレドニゾロン5mg',
    goals: [
      { title: 'SLEの寛解維持', desc: '過度なストレスや疲労を避けながら、筋力低下を防ぐ適度な運動を継続する' }
    ],
    contraindications: [
      { title: '紫外線・直射日光下での運動禁止', desc: 'SLEの増悪因子のため、屋外運動や窓際での長時間滞在は厳禁' }
    ],
    exerciseLog: [
      { date: '07/03', name: '水中ストレッチ', duration: '実施中' },
      { date: '07/02', name: 'チェアヨガ', duration: '30分' },
      { date: '07/01', name: '水中ウォーキング', duration: '20分' }
    ],
    notes: [
      { author: '鈴木 美咲', role: 'nurse', date: '07/03 09:00', body: '本日の尿蛋白試験紙（−）。顔面の紅斑なし。体調良好で水中運動を開始。' }
    ]
  }
];

// ===== State =====
let selectedPatientId = null;
let currentFilter = 'all';
let vitalChart = null;
let updateInterval = null;

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
  initClock();
  renderAll();
  startRealtimeSimulation();
  bindEvents();
});

// ===== Clock =====
function initClock() {
  function updateClock() {
    const now = new Date();
    const dateStr = now.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' });
    const timeStr = now.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    document.getElementById('header-date').textContent = dateStr;
    document.getElementById('header-time').textContent = timeStr;
  }
  updateClock();
  setInterval(updateClock, 1000);
}

// ===== Rendering =====
function renderAll() {
  renderHeaderAlerts();
  renderSidebar();
  renderMonitoringView();
  renderStats();
}

function renderHeaderAlerts() {
  const dangerCount = PATIENTS.filter(p => p.status === 'danger').length;
  const cautionCount = PATIENTS.filter(p => p.status === 'caution').length;
  const normalCount = PATIENTS.filter(p => p.status === 'normal').length;
  const el = document.getElementById('header-alerts');
  el.innerHTML = `
    ${dangerCount > 0 ? `<div class="alert-badge danger"><span class="dot"></span> 危険 ${dangerCount}</div>` : ''}
    ${cautionCount > 0 ? `<div class="alert-badge caution"><span class="dot"></span> 注意 ${cautionCount}</div>` : ''}
    <div class="alert-badge normal"><span class="dot"></span> 正常 ${normalCount}</div>
  `;
}

function renderSidebar() {
  const searchTerm = document.getElementById('search-input')?.value?.toLowerCase() || '';
  const list = document.getElementById('patient-list');
  const filtered = PATIENTS
    .filter(p => currentFilter === 'all' || p.status === currentFilter)
    .filter(p => !searchTerm || p.name.includes(searchTerm) || p.nameKana.includes(searchTerm));

  // Sort: danger first, then caution, then normal
  const statusOrder = { danger: 0, caution: 1, normal: 2 };
  filtered.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);

  document.getElementById('active-count').textContent = PATIENTS.length;

  list.innerHTML = filtered.map(p => `
    <div class="patient-item ${p.id === selectedPatientId ? 'active' : ''} ${p.status === 'danger' ? 'alert-danger' : ''} ${p.status === 'caution' ? 'alert-caution' : ''}"
         data-patient-id="${p.id}">
      <div class="patient-avatar status-${p.status}">
        ${p.name.charAt(0)}
        <span class="status-dot ${p.status}"></span>
      </div>
      <div class="patient-info">
        <div class="patient-name">${p.name}</div>
        <div class="patient-meta">
          <span>${p.age}歳</span>
          <span>${p.location}</span>
        </div>
      </div>
      <div class="patient-vitals-mini">
        <span class="vital-mini hr">♥ ${p.hr}</span>
        <span class="vital-mini spo2">◉ ${p.spo2}%</span>
      </div>
    </div>
  `).join('');
}

function renderMonitoringView() {
  const grid = document.getElementById('patient-grid');
  const filtered = PATIENTS
    .filter(p => currentFilter === 'all' || p.status === currentFilter);

  const statusOrder = { danger: 0, caution: 1, normal: 2 };
  filtered.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);

  grid.innerHTML = filtered.map(p => `
    <div class="patient-card status-${p.status}" data-patient-id="${p.id}">
      <span class="alert-tag ${p.status}">
        ${p.status === 'normal' ? '正常' : p.status === 'caution' ? '注意' : '危険'}
      </span>
      <div class="card-header">
        <div>
          <div class="card-name">${p.name}</div>
          <div class="card-age">${p.age}歳・${p.gender}</div>
        </div>
      </div>
      <div class="card-location">📍 ${p.location}</div>
      <div class="card-vitals">
        <div class="card-vital">
          <div class="vital-label">心拍数</div>
          <div class="vital-value hr">${p.hr} <span class="vital-unit">bpm</span></div>
        </div>
        <div class="card-vital">
          <div class="vital-label">SpO2</div>
          <div class="vital-value spo2">${p.spo2} <span class="vital-unit">%</span></div>
        </div>
      </div>
      <div class="card-exercise">
        <span class="exercise-icon">🏃</span>
        ${p.exercise}
      </div>
    </div>
  `).join('');
}

function renderStats() {
  const total = PATIENTS.length;
  const avgHR = Math.round(PATIENTS.reduce((sum, p) => sum + p.hr, 0) / total);
  const cautionCount = PATIENTS.filter(p => p.status === 'caution').length;
  const dangerCount = PATIENTS.filter(p => p.status === 'danger').length;

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-avg-hr').textContent = avgHR;
  document.getElementById('stat-caution').textContent = cautionCount;
  document.getElementById('stat-danger').textContent = dangerCount;
}

// ===== Detail View =====
function showDetailView(patientId) {
  selectedPatientId = patientId;
  const p = PATIENTS.find(pt => pt.id === patientId);
  if (!p) return;

  document.getElementById('monitoring-view').classList.add('hidden');
  document.getElementById('detail-view').classList.remove('hidden');

  // Header
  document.getElementById('detail-header').innerHTML = `
    <div class="detail-avatar status-${p.status}">${p.name.charAt(0)}</div>
    <div class="detail-title">
      <h2>${p.name} <span style="font-size:0.7em;color:var(--text-muted)">(${p.nameKana})</span></h2>
      <div class="detail-meta">
        <span>${p.age}歳・${p.gender}</span>
        <span>📍 ${p.location}</span>
        <span>🏃 ${p.exercise}</span>
      </div>
    </div>
    <div class="detail-vitals-live">
      <div class="detail-vital-box">
        <div class="dvb-label">心拍数</div>
        <div class="dvb-value hr" id="detail-hr">${p.hr}</div>
        <div class="dvb-unit">bpm</div>
      </div>
      <div class="detail-vital-box">
        <div class="dvb-label">SpO2</div>
        <div class="dvb-value spo2" id="detail-spo2">${p.spo2}</div>
        <div class="dvb-unit">%</div>
      </div>
    </div>
  `;

  // Medical Info
  document.getElementById('detail-medical').innerHTML = `
    <div class="info-grid">
      <div class="info-item">
        <span class="info-label">緊急連絡先</span>
        <span class="info-value">${p.emergency}</span>
      </div>
      <div class="info-item">
        <span class="info-label">提携病院</span>
        <span class="info-value">${p.hospital}</span>
      </div>
      <div class="info-item full">
        <span class="info-label">主治医</span>
        <span class="info-value">${p.doctor}</span>
      </div>
      <div class="info-item full">
        <span class="info-label">病歴・既往歴</span>
        <span class="info-value warning">${p.history}</span>
      </div>
      <div class="info-item full">
        <span class="info-label">服薬情報</span>
        <span class="info-value">${p.medications}</span>
      </div>
    </div>
  `;

  // Goals
  const goalsHtml = p.goals.map(g => `
    <div class="goal-item">
      <div class="goal-title">✅ ${g.title}</div>
      <div class="goal-desc">${g.desc}</div>
    </div>
  `).join('');
  const contraindicationsHtml = p.contraindications.map(c => `
    <div class="goal-item contraindication">
      <div class="goal-title">⛔ ${c.title}</div>
      <div class="goal-desc">${c.desc}</div>
    </div>
  `).join('');
  document.getElementById('detail-goals').innerHTML = goalsHtml + contraindicationsHtml;

  // Exercise Log
  document.getElementById('detail-exercise').innerHTML = p.exerciseLog.map(e => `
    <div class="exercise-entry">
      <span class="exercise-date">${e.date}</span>
      <span class="exercise-name">${e.name}</span>
      <span class="exercise-duration">${e.duration}</span>
    </div>
  `).join('');

  // Notes
  renderNotes(p);

  // Chart
  renderVitalChart(p);
  renderSidebar();
}

function renderNotes(p) {
  const roleLabels = {
    doctor: '医師',
    pt: '理学療法士',
    nurse: '保健師',
    staff: 'スタッフ'
  };
  document.getElementById('detail-notes').innerHTML = p.notes.map(n => `
    <div class="note-entry">
      <div class="note-header">
        <span class="note-author">
          ${n.author}
          <span class="author-role ${n.role}">${roleLabels[n.role]}</span>
        </span>
        <span class="note-date">${n.date}</span>
      </div>
      <div class="note-body">${n.body}</div>
    </div>
  `).join('');
}

function renderVitalChart(p) {
  const ctx = document.getElementById('vital-chart').getContext('2d');
  if (vitalChart) vitalChart.destroy();

  // Generate mock 24h data
  const labels = [];
  const hrData = [];
  const spo2Data = [];
  const now = new Date();

  for (let i = 23; i >= 0; i--) {
    const h = new Date(now - i * 3600000);
    labels.push(h.getHours() + ':00');
    // Simulate realistic HR pattern (lower at night, higher during exercise)
    const isNight = h.getHours() < 6 || h.getHours() > 22;
    const isExercise = h.getHours() >= 10 && h.getHours() <= 11;
    let baseHR = p.hr;
    if (isNight) baseHR = Math.round(baseHR * 0.75);
    else if (isExercise) baseHR = Math.round(baseHR * 1.15);
    hrData.push(baseHR + Math.round((Math.random() - 0.5) * 12));
    spo2Data.push(Math.min(100, Math.max(88, p.spo2 + Math.round((Math.random() - 0.5) * 4))));
  }

  vitalChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: '心拍数 (bpm)',
          data: hrData,
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointRadius: 2,
          pointHoverRadius: 6,
          yAxisID: 'y'
        },
        {
          label: 'SpO2 (%)',
          data: spo2Data,
          borderColor: '#60a5fa',
          backgroundColor: 'rgba(96, 165, 250, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointRadius: 2,
          pointHoverRadius: 6,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          labels: { color: '#8892a8', font: { family: 'Inter', size: 11 } }
        },
        tooltip: {
          backgroundColor: '#1a2240',
          titleColor: '#e8edf5',
          bodyColor: '#8892a8',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          cornerRadius: 8,
          padding: 12
        }
      },
      scales: {
        x: {
          ticks: { color: '#5a6478', font: { size: 10 } },
          grid: { color: 'rgba(255,255,255,0.04)' }
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          title: { display: true, text: 'bpm', color: '#ef4444', font: { size: 11 } },
          ticks: { color: '#ef4444', font: { size: 10 } },
          grid: { color: 'rgba(255,255,255,0.04)' },
          min: 40,
          max: 150
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          title: { display: true, text: 'SpO2 %', color: '#60a5fa', font: { size: 11 } },
          ticks: { color: '#60a5fa', font: { size: 10 } },
          grid: { drawOnChartArea: false },
          min: 85,
          max: 102
        }
      }
    }
  });
}

function showMonitoringView() {
  selectedPatientId = null;
  document.getElementById('detail-view').classList.add('hidden');
  document.getElementById('monitoring-view').classList.remove('hidden');
  if (vitalChart) { vitalChart.destroy(); vitalChart = null; }
  renderSidebar();
}

// ===== Real-time Simulation =====
function startRealtimeSimulation() {
  updateInterval = setInterval(() => {
    let alertTriggered = false;
    let alertPatient = null;

    PATIENTS.forEach(p => {
      // Simulate HR fluctuation
      const hrDelta = Math.round((Math.random() - 0.5) * 6);
      p.hr = Math.max(50, Math.min(140, p.hr + hrDelta));

      // Simulate SpO2 fluctuation
      const spo2Delta = Math.random() < 0.15 ? (Math.random() < 0.5 ? -1 : 1) : 0;
      p.spo2 = Math.max(88, Math.min(100, p.spo2 + spo2Delta));

      // Determine status
      const prevStatus = p.status;
      if (p.hr > p.hrThreshold.high || p.spo2 < p.spo2Threshold) {
        p.status = 'danger';
        if (prevStatus !== 'danger') {
          alertTriggered = true;
          alertPatient = p;
        }
      } else if (p.hr > p.hrThreshold.high - 10 || p.spo2 < p.spo2Threshold + 2) {
        p.status = 'caution';
      } else {
        p.status = 'normal';
      }
    });

    // Re-render
    renderHeaderAlerts();
    renderSidebar();
    renderMonitoringView();
    renderStats();

    // Update detail view if visible
    if (selectedPatientId) {
      const p = PATIENTS.find(pt => pt.id === selectedPatientId);
      if (p) {
        const hrEl = document.getElementById('detail-hr');
        const spo2El = document.getElementById('detail-spo2');
        if (hrEl) hrEl.textContent = p.hr;
        if (spo2El) spo2El.textContent = p.spo2;
      }
    }

    // Show alert modal
    if (alertTriggered && alertPatient) {
      showAlertModal(alertPatient);
    }
  }, 3000);
}

// ===== Alert Modal =====
function showAlertModal(patient) {
  const overlay = document.getElementById('alert-modal-overlay');
  const title = document.getElementById('alert-modal-title');
  const body = document.getElementById('alert-modal-body');

  let reason = '';
  if (patient.hr > patient.hrThreshold.high) {
    reason = `心拍数が閾値を超過しています（現在 ${patient.hr}bpm / 上限 ${patient.hrThreshold.high}bpm）`;
  }
  if (patient.spo2 < patient.spo2Threshold) {
    reason += `${reason ? '。また、' : ''}SpO2が閾値を下回っています（現在 ${patient.spo2}% / 下限 ${patient.spo2Threshold}%）`;
  }

  title.textContent = `⚠️ ${patient.name} 様 - 緊急アラート`;
  body.textContent = `${reason}。${patient.location}で「${patient.exercise}」を実施中です。直ちに状態を確認してください。`;

  overlay.classList.remove('hidden');
  overlay.dataset.patientId = patient.id;
}

function hideAlertModal() {
  document.getElementById('alert-modal-overlay').classList.add('hidden');
}

// ===== Event Bindings =====
function bindEvents() {
  // Patient list click
  document.getElementById('patient-list').addEventListener('click', (e) => {
    const item = e.target.closest('.patient-item');
    if (item) {
      const id = parseInt(item.dataset.patientId);
      showDetailView(id);
    }
  });

  // Patient grid card click
  document.getElementById('patient-grid').addEventListener('click', (e) => {
    const card = e.target.closest('.patient-card');
    if (card) {
      const id = parseInt(card.dataset.patientId);
      showDetailView(id);
    }
  });

  // Back button
  document.getElementById('btn-back').addEventListener('click', showMonitoringView);

  // Search
  document.getElementById('search-input').addEventListener('input', renderSidebar);

  // Filters
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderSidebar();
      renderMonitoringView();
    });
  });

  // Alert modal
  document.getElementById('btn-alert-dismiss').addEventListener('click', hideAlertModal);
  document.getElementById('btn-alert-detail').addEventListener('click', () => {
    const overlay = document.getElementById('alert-modal-overlay');
    const patientId = parseInt(overlay.dataset.patientId);
    hideAlertModal();
    showDetailView(patientId);
  });

  // Add note
  document.getElementById('btn-add-note').addEventListener('click', () => {
    const input = document.getElementById('note-input');
    const text = input.value.trim();
    if (!text || !selectedPatientId) return;

    const p = PATIENTS.find(pt => pt.id === selectedPatientId);
    if (!p) return;

    const now = new Date();
    const dateStr = `${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    p.notes.unshift({
      author: '操作者',
      role: 'staff',
      date: dateStr,
      body: text
    });

    input.value = '';
    renderNotes(p);
  });

  // Chart period selector
  document.querySelectorAll('.chart-period-selector button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chart-period-selector button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (selectedPatientId) {
        const p = PATIENTS.find(pt => pt.id === selectedPatientId);
        if (p) renderVitalChart(p);
      }
    });
  });

  // Alert modal overlay click to close
  document.getElementById('alert-modal-overlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) hideAlertModal();
  });
}
