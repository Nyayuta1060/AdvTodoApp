export type AdPresentation = {
  format: 'dispatch' | 'catalog' | 'terminal' | 'ticket' | 'packaging' | 'manual' | 'kiosk' | 'cover'
  color: string
  imprint: string
  display: string
  caption: string
  guideTitle: string
  guide: string
  question: string
  answer: string
  review?: [quote: string, author: string]
}

export const presentations: Record<string, AdPresentation> = {
  'hato-dx': {
    format: 'dispatch', color: '#f2c1c8', imprint: '航空郵便 / 区分 P', display: '鳩 航 空 便', caption: '折り曲げ厳禁・窓辺へ配達',
    guideTitle: '営業所からのお願い', guide: '不在票の代わりに羽が一枚落ちていることがあります。窓を少し開けておくと受領印の手続きが早くなります。',
    question: '到着前に受取人に連絡できますか？', answer: '別便のハトを手配できます。先に着く保証は、どちらにもありません。',
    review: ['手紙より先に窓辺に届け物の催促がきました。', '窓辺の受取人'],
  },
  'umbrella-farm': {
    format: 'manual', color: '#bde2af', imprint: '栽培カード / 雨具科', display: '傘の育て方', caption: '芽 → 持ち手 → 開傘',
    guideTitle: '収穫までの観察日記', guide: '三日目はビニールの先だけ。七日目は持ち手が見えます。大雨の予報が出ると、一斉に傘が開こうとして鉢が少し揺れます。',
    question: '家の中で育てられますか？', answer: '窓際なら可能です。開いた傘でカーテンを押しのけないよう、鉢の周囲を空けてください。',
  },
  'moon-estate': {
    format: 'catalog', color: '#e4c878', imprint: '物件票 / 静かの海東側', display: '区画 07', caption: '更地・地球眺望あり・南東向き',
    guideTitle: '内見担当のコメント', guide: '区画の北側は小さな斜面です。低い重力で跳ねると隣区画まで見渡せます。塀の高さは測量時にご相談ください。',
    question: '水道は引き込めますか？', answer: '当面は持参です。氷が見つかった場合のみ、近所で共同利用の相談を始めます。',
    review: ['駅からの距離は、内見前に確認するべきでした。', '区画07の内見者'],
  },
  'omikuji-bank': {
    format: 'ticket', color: '#dac47e', imprint: '窓口 / 利息照会', display: '抽選札', caption: '折りたたんだままお待ちください',
    guideTitle: 'おみくじの取り扱い', guide: '利息の結果はおみくじを開いた時点で確定します。読み終えた紙は窓口のひもに結べますが、通帳は結ばないでください。',
    question: '大吉が出るまで引けますか？', answer: '抽選は一日一度です。読み上げは何回でも承ります。',
  },
  'snooze-insurance': {
    format: 'dispatch', color: '#aed3f5', imprint: '請求用 / 寝坊届', display: '二度寝の証明', caption: '目覚ましの停止回数を添付',
    guideTitle: '補償の適用例', guide: '同じ理由の言い訳を月内に二度使うと、聞き手が覚えている場合があります。予備の言い訳を布団の横に置いておくと便利です。',
    question: '起きなかった日は補償されますか？', answer: 'まずは起きてからお手続きください。担当者も起き次第確認します。',
  },
  'negi-unlimited': {
    format: 'packaging', color: '#c5db75', imprint: '産地直送 / 天地無用', display: '長ねぎ在中', caption: '開封する場合は長い側から',
    guideTitle: '箱を開けたあとのお願い', guide: '一番長いねぎは玄関で開けてください。箱に入りきらない葉が飛び出します。付属の輪ゴムでまとめてから台所へ運べます。',
    question: '白い部分だけ届けてもらえますか？', answer: '青い葉も一緒に成長してしまうため、一本ずつのお届けです。',
  },
  'clear-shades': {
    format: 'catalog', color: '#faadba', imprint: '製品仕様 / 透過型', display: '0 LENSES', caption: '視界の前に、何もありません',
    guideTitle: '店頭で直接お確かめいただけます', guide: '試着したまま値札をお読みください。小さな文字までよく読めるのは、いつもどおりの視界です。',
    question: 'レンズの交換はできますか？', answer: '交換対象がありません。フレームの調整は承ります。',
    review: ['鏡を見ても、レンズが見えないくらい透明です。', '店頭の試着客'],
  },
  'mars-wifi': {
    format: 'terminal', color: '#77e6ee', imprint: 'MARS RELAY / STATION 03', display: 'SIGNAL 1/4', caption: 'LATENCY ~ 03:00',
    guideTitle: '通信ログ抜粋', guide: '14:02 地球側から送信。14:05 火星側で受信。14:11 地球側に「いま見た」が届く。時刻はすべて地球の時計です。',
    question: 'オンライン会議で使えますか？', answer: '進行役と事前に一問一答の時間を確保しておくと会話が成立します。',
  },
  'later-academy': {
    format: 'cover', color: '#f0d190', imprint: '全12回 / 開講日未定', display: '来週から本気', caption: '講師の予定も後日更新',
    guideTitle: 'シラバス 第1回', guide: 'まず、締切を延期したい旨のメールを書きます。文面が完成しなかったときは、その提出自体を延期する練習に進みます。',
    question: 'いまから入れますか？', answer: '次回受付までお待ちください。次回の日程は調整中です。',
  },
  'emergency-cushion': {
    format: 'manual', color: '#fbb077', imprint: '非常用 / 取扱説明図', display: '踏む → 座る', caption: '空気を抜いてから保管',
    guideTitle: '使用手順の補足', guide: '足踏みは机の下で静かに。高さが足りないときは議題が切り替わるタイミングでもう一踏みしてください。',
    question: '電源がなくても使えますか？', answer: '足の力だけで動きます。疲れている場合は隣の人に兼用を相談してください。',
  },
  'cloud-rental': {
    format: 'ticket', color: '#d6c3ff', imprint: '貸出票 / 空の窓口', display: '日陰 1枚', caption: '返却は風上へ',
    guideTitle: 'ご利用当日の流れ', guide: '待ち合わせの5分前に空を見上げます。指定の雲は輪郭がほどける前に確認してください。似た雲がいたら、お近くの風向きを参考に。',
    question: '雲を延長できますか？', answer: '上空で風向きが変わっていなければ、そのまましばらく使えます。',
    review: ['木陰が満席の日に助かりました。帰りは一緒に風に流されました。', '公園で読書した利用者'],
  },
  'toast-clock': {
    format: 'kiosk', color: '#f5ce71', imprint: '焼き色 / 時刻表示', display: '08:00 頃', caption: 'ポン、と鳴った時点の目安',
    guideTitle: '標準の焼き加減', guide: '食パンの中央まで色が入れば、おおよその定時です。端だけ先に焦げる場合は、パンの向きを変えると時計が安定します。',
    question: '冷凍食パンでも使えますか？', answer: 'そのぶん遅れます。先に解凍すると普段に近い時刻をお知らせできます。',
  },
  'retro-eraser': {
    format: 'packaging', color: '#efb38d', imprint: '文房具 / 昨日分限定', display: 'きのう専用', caption: '今日の記憶は対象外',
    guideTitle: '試し消しの記録', guide: '日記の「言わなければよかった」は三往復で薄くなりました。力を入れすぎると下のページにも跡が残ります。',
    question: '一昨日の分は消せますか？', answer: '袋の説明どおり、昨日までです。該当ページはそっと閉じてください。',
  },
  'cat-proxy': {
    format: 'dispatch', color: '#c5adec', imprint: '人事 / 出席依頼書', display: 'ねこ出席済', caption: '肉球印は署名欄に押印',
    guideTitle: '会議の引き継ぎメモ', guide: '起きている間は画面に映ります。途中で机を離れた場合、議事録の出席欄に「机下待機」と書いてください。',
    question: 'プレゼンを担当できますか？', answer: 'スライドを踏むことはできます。順番どおりに進むかはその日の気分次第です。',
  },
  'night-vending': {
    format: 'kiosk', color: '#81c2ed', imprint: '深夜営業 / 機番 2460', display: '24:60', caption: '点灯時のみ選択できます',
    guideTitle: '缶の取り出し口について', guide: '商品が落ちる音を聞いてから手を入れてください。締切ソーダの缶は振ると締切が近づくので、お持ち帰りの際は傾けないように。',
    question: '釣り銭は返ってきますか？', answer: '小銭入れで聞いたことのない音がしたら、返却口をご確認ください。',
  },
  'subscription-box': {
    format: 'packaging', color: '#ddbd8c', imprint: '梱包票 / 箱の上', display: '箱　在　中', caption: '箱を開けても箱が見えます',
    guideTitle: '開封の手引き', guide: '最初の箱を保管してください。返品箱として再利用するため、内側の箱をすべて入れ子に戻してから閉じます。',
    question: '箱の中身を指定できますか？', answer: '形は指定できます。中身は指定した形の、ひと回り小さな箱です。',
  },
  'spare-monday': {
    format: 'cover', color: '#d2b8ef', imprint: '差し替え用 / 週のはじまり', display: '月曜日（予備）', caption: '一枚だけお使いください',
    guideTitle: '差し替えの例', guide: '日曜の夜に貼ると月初めのような気分が出ます。すでに月曜の予定を入れている場合は、先に元の紙から予定を写してください。',
    question: '月曜日を二倍にできますか？', answer: '重ねて貼っても厚みが増すだけです。時間は翌日に進みます。',
  },
  'queue-studio': {
    format: 'cover', color: '#ac9ce9', imprint: 'SIDE A / WAITING SOUNDS', display: '最後尾はこちら', caption: '全48分・待機込み収録',
    guideTitle: '録音ディレクターのメモ', guide: '足音は中央より少し後ろから聞こえるように収録。五分に一度くらい、列全体が二歩だけ進みます。',
    question: '音量の目安はありますか？', answer: '後ろの人の話が聞こえるか聞こえないか、くらいがちょうど良いです。',
    review: ['ソファで聴いていたのに腰が待ち疲れました。', '初回盤の購入者'],
  },
  'ghost-laundry': {
    format: 'ticket', color: '#e0bdd5', imprint: '預かり札 / 透過仕上げ', display: 'お渡し 03時', caption: '札が透けてきたら受け取り',
    guideTitle: '受付できるもの', guide: '布類と軽い未練をお預かりします。重い未練は乾くまで時間がかかるため、翌晩の受け取りになります。',
    question: '透明仕上げでは品物をどう探しますか？', answer: '見える間に掛けておいたハンガーごとお渡しします。',
  },
  'pocket-sunset': {
    format: 'catalog', color: '#f7a477', imprint: '色見本 / 夕景コレクション', display: '18:07', caption: '夕方の光、ひと缶分',
    guideTitle: '色の選び方', guide: '壁が白い部屋では商店街のオレンジがよく映ります。薄紫は夕方の教室を思い出したいときに。缶の蓋を半分開けると淡く光ります。',
    question: '開けたままにすると消えますか？', answer: '約30秒で夜になります。蓋を閉じても残り時間は戻りません。',
    review: ['机の端で、一日がもう一度終わりました。', '冬の薄紫の購入者'],
  },
  'orbit-elevator': {
    format: 'terminal', color: '#89dfef', imprint: '地上管制 / 到着案内', display: '▲ 03 STRATOS', caption: '各階に停車します',
    guideTitle: '乗車案内', guide: '上りと下りは同じ階で止まりますが、扉の開く向きが違います。雲の階では足元に湿気がかかることがあります。',
    question: '途中で降りて景色を見られますか？', answer: '見られます。次の各駅停車が来るまで手すりから離れないでください。',
  },
  'pet-rock-team': {
    format: 'manual', color: '#e7c685', imprint: '人事台帳 / 候補者', display: '応募者 石', caption: '職歴は地層を参照',
    guideTitle: '面接担当者の評価', guide: '説明の途中で口を挟まず、机の風通しをよくしても資料を押さえてくれました。柔軟性については確認できませんでした。',
    question: '転属はできますか？', answer: '持ち上げて別の机へ移せば完了です。勤務歴は引き継がれます。',
    review: ['資料を最後まで押さえていてくれた唯一の参加者です。', '経理の会議進行役'],
  },
  'rainbow-parts': {
    format: 'catalog', color: '#efb6d3', imprint: '補修部品 / 色別在庫', display: '色を一つずつ', caption: '向き・欠けた位置をお確かめください',
    guideTitle: '取り付けの注意', guide: '既存の虹の色を端から数え、隙間に合わせて差し込みます。強く押すと向こうの空に抜けてしまう場合があります。',
    question: '使わなかった色は返品できますか？', answer: '色が混ざっていなければ可能です。袋の口を日陰で閉めてください。',
  },
  'silent-fireworks': {
    format: 'cover', color: '#dfabe9', imprint: '花火大会 / 無音の部', display: 'しじまの夜', caption: '演目は光が消えるまで',
    guideTitle: '観覧のしおり', guide: '音の代わりに隣の人の視線が打ち上げの合図です。最後の花火が消えてから少し待つと、暗くなった空に星が見えてきます。',
    question: '打ち上げの時刻を知らせる音はありますか？', answer: '音は鳴りません。会場正面の案内灯が一度だけ点灯します。',
    review: ['歓声を上げるのを忘れるほど、静かでした。', '河原の観覧者'],
  },
}
