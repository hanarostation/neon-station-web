/*
 * Neon Station notices. news.html and the 「최신 소식」 list on the home page and the guide read this file,
 * in every language (/ = 한국어, /en/, /ja/, /zh/).
 *
 * How to add a notice: copy the top entry, paste it at the top of NS_NEWS and change the content.
 *   id        Name after the address (letters, numbers, -). Example: news.html#2026-12-01-v1-2-0
 *   date      YYYY-MM-DD
 *   type      'update' · 'notice' · 'event' (events, coupons) · 'maint' (maintenance)
 *   status    (optional) 'live' · 'pending' (store review / rollout) · 'open' (recruiting) · 'ended'
 *   version   (optional) app version
 *   platforms (optional) ['Android', 'iOS']
 *   links     (optional) [{ href, label: { ko, en, ja, zh } }]
 *             Write href for the Korean root pages (news.html#…, guide.html, privacy/, terms/, support/).
 *             The /en/ /ja/ /zh/ pages fix the path themselves (privacy/ opens the English policy).
 *   ko        { title, summary, sections: [{ title, items: ['one line', …] }] }   ← required
 *   en, ja, zh  same shape as ko. A notice shows on a language page only when it has that language.
 *             If a translation is not ready, leave it out: the notice shows in Korean only.
 * When the status changes (for example, store review passed), change only status to 'live'.
 */
window.NS_SITE = {
  // Store pages. Download buttons on every page use these (foreign pages drop the /kr/ part of the App Store address).
  // The QR images in assets/img/qr/ point to the same addresses: make new ones if an address changes.
  appStoreUrl: 'https://apps.apple.com/kr/app/neon-station/id6838200756',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.datastation.neonstation',
  testerUrl: 'https://ig.me/m/_neon_station',
  instagramUrl: 'https://www.instagram.com/_neon_station/',
};

window.NS_NEWS = [
  {
    id: '2026-12-17-v1-2-4',
    date: '2026-12-17',
    type: 'update',
    status: 'live',
    version: '1.2.4',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.2.4 업데이트 안내: 새 화면 디자인, 진압열차 30호, PVP 자동 참여 · 계급 35단계',
      summary: '화면 디자인을 새로 꾸미고 진압열차가 30호까지 늘었습니다. PVP는 그 주에 접속만 해도 리그에 참여하고, 계급은 계급마다 1~5단계로 나뉩니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            '새 화면 디자인: 금속 틀과 구역 명판, 버튼, 칩, 게이지, 아이콘 탭바, 메뉴 배경을 모두 새로 그렸습니다. 순위 시상대와 무기상 제련 연출도 바뀌었습니다.',
            'UI 디자인 선택: 프로필 › 설정 › UI 디자인에서 Normal Version(예전 평면 화면)과 Cyber Version(새 디자인)을 고를 수 있습니다. 처음에는 Cyber Version이고, 기능과 배치는 같습니다. 다른 유저의 프로필 창은 늘 Cyber Version으로 보입니다.',
            '진압열차 30호: 11~30호가 추가되어 마지막 열차는 30호 「에코 프라임」입니다. 뒤로 갈수록 열차가 강해지고 보상과 칭호도 커집니다. 이번 주에 이미 10호를 멈춘 라인에는 11호가 내려옵니다.',
            'PVP 자동 참여: PVP가 열린 계정은 그 주에 접속하면 대전하지 않아도 자기 리그 순위에 0점으로 들어갑니다. 한 번도 대전하지 않으면 승격은 없고, 위 리그에서는 강등될 수도 있습니다. 주간 순위 보상은 1회 이상 대전해야 받습니다.',
            'PVP 계급 35단계: 루키 · 러너 · 오퍼레이터 · 에이스 · 엘리트 · 레전드 · 오버로드 7계급이 각각 1~5단계로 나뉩니다. 예전 오버로드(2,000점)는 오퍼레이터 1단계입니다. 계급 칭호와 힌트 조각도 새 기준을 따릅니다.',
            '라인 › 승무원에 마지막 접속 시간이 표시됩니다.',
            '도감 아이콘 150종(메카닉 · 네테루 · 폴리스)을 다시 그렸습니다.',
          ],
        },
        {
          title: '바뀐 것',
          items: [
            '「중계 서버 해킹」 칩 보상이 Lv60부터 크롬 · 식량처럼 완만하게 늘어납니다.',
            '스킬트리 칩 비용이 7층부터 올랐습니다. 초기화하면 실제로 낸 칩을 돌려받습니다. 이미 모은 칩은 그대로 남습니다.',
            '★ 상점 비용(유전자 변이 · 한계돌파 뒤): 펫 브리더 · 리퍼메딕 최고 레벨 비용(770)부터 천천히 오르고, ★2는 1.5배입니다.',
            '광고 3배 보상은 이미 받은 1배를 포함한 합계로 표시합니다(받는 양은 같습니다).',
            '전투 장면이 화면 가로 끝까지 넓어지고, 처치 · 지배 갱단 표시는 장면 아래 글자로 바뀌었습니다. [전투]의 DPS · 분당 코인은 「내 스펙」 표 맨 아래로 옮겼습니다.',
            '프로필: ID 아래에 계급, 그 아래 줄에 칭호가 나옵니다. PVP 전투력은 크게 보이고, 임플란트와 펫은 두 열로 나눴습니다. [랭킹]에서 내 순위 카드를 누르면 내 프로필이 열립니다.',
            '유전자 변이 · 한계돌파 ★는 아이콘 오른쪽 위에 노란색으로 붙습니다. 능력치 표에서는 장착한 무기에 맞는 공격력이 노란색, 다른 쪽이 회색으로 보입니다.',
            '하단 탭바 아래 여백을 줄이고, 상단 HUD 테두리를 얇은 청록 선으로 바꿨습니다. 일괄 판매 버튼은 한 줄로 작아졌고, 펫 편성 버튼의 「○○와 교체」는 「교체」로 줄였습니다.',
          ],
        },
        {
          title: '고친 것',
          items: [
            '장비를 바꾼 직후 PVP가 예전 전투력으로 진행되던 문제를 고쳤습니다. 이제 대전 직전에 전투력을 먼저 올리고, 올리지 못하면 도전권을 쓰지 않은 채 대전을 멈춥니다.',
            '보스전이 화면에 나오지 않고 넘어가거나, 보스가 9 · 19스테이지에 나오는 것처럼 보이던 문제를 고쳤습니다.',
            '진압열차에서 내 체력이 0이 되어도 전투가 끝나지 않던 문제를 고쳤습니다.',
            '체력 바가 보이지 않던 문제를 고쳤습니다.',
            '프로필 화면에서 계급 줄이 길면 「계급」 글자가 세로로 꺾이던 문제를 고쳤습니다.',
            '서버가 보이드 · 오리진 장비의 다섯 번째 옵션을 빼고 계산해 PVP · 랭킹 전투력이 낮게 나오던 문제를 고쳤습니다.',
            '지운 채팅 글이 일부 기기에 남아 보이던 문제를 고쳤습니다.',
          ],
        },
        {
          title: '알아둘 것',
          items: [
            'Android는 1.2.4.1, iOS는 1.2.4로 올라갑니다. 내용은 같습니다.',
            '진압열차 30호와 PVP 자동 참여는 서버에서 바로 적용됩니다. 계급 35단계와 칩 조정, PVP 전투력 수정은 새 앱부터 적용되니 스토어에서 앱을 업데이트해 주세요.',
          ],
        },
      ],
    },
    en: {
      title: '1.2.4 update — New screen design, Riot Train up to No.30, PVP auto-join · 35 rank stages',
      summary: 'The screens have a new design and the Riot Train now goes up to No.30. Logging in during the week enters you in your PVP league, and each rank is split into stages 1–5.',
      sections: [
        {
          title: 'New',
          items: [
            'New screen design: metal frames, section plates, buttons, chips, gauges, an icon tab bar and menu backgrounds. The ranking podium and the Arms Dealer forging scene are newly drawn too.',
            'UI design choice: in Profile › Settings › UI design you can pick Normal Version (the classic flat screens) or Cyber Version (the new design). Cyber Version is the default, and features and layout are the same. Other players\' profile windows always use Cyber Version.',
            'Riot Train up to No.30: trains 11–30 are added (the last is No.30 「Echo Prime」). Higher trains are tougher and give bigger rewards and titles. Lines that already stopped Train 10 this week get Train 11.',
            'PVP auto-join: accounts with PVP unlocked enter their league ranking at 0 points just by logging in that week, even without fights. With 0 fights you cannot be promoted and may be relegated from higher leagues; weekly ranking rewards need at least one fight.',
            'PVP ranks in 35 stages: the seven ranks Rookie · Runner · Operator · Ace · Elite · Legend · Overlord are each split into stages 1–5. The old Overlord (2,000 points) is now Operator stage 1. Rank titles and hint pieces follow the new thresholds.',
            'Lines › Crew now shows each member\'s last login.',
            '150 Collection icons (Mechanic · Neteru · Polis) have been redrawn.',
          ],
        },
        {
          title: 'Changed',
          items: [
            '「Relay Server Hack」 Chip rewards now grow more gradually from Lv60, like Chrome and Food.',
            'Skill Tree Chip costs are higher from tier 7. Resetting refunds the Chips you actually paid. Chips you already have stay as they are.',
            '★ shop costs (after Gene Mutation · Limit Break): they start from the max-level Pet Breeder · Ripper Medic cost (770) and rise slowly; ★2 costs 1.5×.',
            'Ad ×3 rewards now show the total including the ×1 you already got (the amount you receive is the same).',
            'Battle scenes now span the full screen width, and kills and the ruling gang show as text under the scene. DPS and coins per minute on [Battle] moved to the bottom of the 「My stats」 table.',
            'Profiles: your rank sits under the ID with your title on the line below, PVP combat power is shown large, and implants and pets appear in two columns. Tap your own ranking card in [Ranking] to open your profile.',
            'Gene Mutation · Limit Break ★ marks are yellow, at the top right of the icon. The stats table shows the attack that matches your equipped weapon in yellow and the other in gray.',
            'Less empty space under the bottom tab bar, and the top HUD now has a thin cyan border. The bulk sell button is a smaller single line, and the pet formation button now just says "Swap".',
          ],
        },
        {
          title: 'Fixed',
          items: [
            'PVP fights used your old combat power right after you changed gear. Your combat power is now uploaded right before the fight; if that fails, the fight does not start and no ticket is used.',
            'Boss fights sometimes passed without showing on screen, and bosses could look like they appeared at stages 9 and 19.',
            'Riot Train fights did not end when your HP reached 0.',
            'HP bars were not visible.',
            'On the profile screen, a long rank line made the word "Rank" wrap vertically.',
            'The server left out the fifth option of Void and Origin gear, so PVP and ranking combat power came out too low.',
            'Deleted chat messages stayed visible on some devices.',
          ],
        },
        {
          title: 'Good to know',
          items: [
            'Android updates to 1.2.4.1 and iOS to 1.2.4. The content is the same.',
            'Riot Train No.30 and PVP auto-join apply on the server right away. The 35 rank stages, Chip changes and the PVP combat power fix need the new app. Please update the app from the store.',
          ],
        },
      ],
    },
    ja: {
      title: '1.2.4 アップデートのお知らせ — 新しい画面デザイン、鎮圧列車30号、PVP自動参加・階級35段階',
      summary: '画面デザインを一新し、鎮圧列車が30号まで増えました。PVPはその週にログインするだけでリーグに参加し、階級は階級ごとに1〜5段階に分かれます。',
      sections: [
        {
          title: '新しい内容',
          items: [
            '新しい画面デザイン：金属フレーム・区域の銘板・ボタン・チップ・ゲージ・アイコンのタブバー・メニュー背景を変えました。ランキング表彰台と武器商の精錬演出も新しく描きました。',
            'UIデザインの選択：プロフィール › 設定 › UIデザインで、Normal Version（以前のフラットな画面）とCyber Version（新しいデザイン）を選べます。最初はCyber Versionで、機能と配置は同じです。他のユーザーのプロフィール画面は常にCyber Versionで表示されます。',
            '鎮圧列車30号：11〜30号が追加されました（最後は30号「エコープライム」）。号が高いほど列車が強くなり、報酬・称号も大きくなります。今週すでに10号を止めたラインには11号が下りてきます。',
            'PVP自動参加：PVPが開いたアカウントは、その週にログインすれば対戦しなくても自分のリーグの順位に0点で入ります。対戦0回だと昇格はなく、上のリーグでは降格することがあり、週間順位報酬は1回以上の対戦から受け取れます。',
            'PVP階級35段階：ルーキー・ランナー・オペレーター・エース・エリート・レジェンド・オーバーロードの7階級が、それぞれ1〜5段階に分かれます。以前のオーバーロード（2,000点）はオペレーター1段階です。階級の称号とヒントの欠片も新しい基準に従います。',
            'ライン › 乗務員に最終ログイン時刻が表示されます。',
            '図鑑のアイコン150種（メカニック・ネテル・ポリス）を描き直しました。',
          ],
        },
        {
          title: '変更点',
          items: [
            '「中継サーバーハッキング」のチップ報酬が、Lv60からクローム・食料と同じようにゆるやかに増えます。',
            'スキルツリーのチップ費用が7層から上がりました。初期化すると実際に支払ったチップが戻ります。すでに集めたチップはそのまま残ります。',
            '★ショップの費用（遺伝子変異・限界突破の後）：ペットブリーダー・リッパーメディックの最大レベルの費用（770）からゆるやかに上がり、★2は1.5倍です。',
            '広告3倍報酬は、すでに受け取った1倍を含む合計で表示します（受け取る量は同じです）。',
            '戦闘シーンが画面の横幅いっぱいに広がり、撃破数・支配ギャングの表示はシーン下の文字に変わりました。［バトル］のDPS・1分あたりのコインは「自分のステータス」表のいちばん下に移しました。',
            'プロフィール：階級はIDの下、称号はその下の行に表示され、PVP戦闘力は大きく、インプラント・ペットは2列で表示します。［ランキング］で自分の順位カードをタップすると自分のプロフィールが開きます。',
            '遺伝子変異・限界突破の★は黄色で、アイコンの右上に付きます。能力値表では装備中の武器に合う攻撃力を黄色、もう一方を灰色で表示します。',
            '下部タブバーの下の余白を減らし、上部HUDの枠を細いシアンの線に変えました。一括売却ボタンは1行の小さなボタンになり、ペット編成ボタンの文字は「入れ替え」に短くしました。',
          ],
        },
        {
          title: '修正',
          items: [
            '装備を変えた直後のPVPが以前の戦闘力で行われていた問題。対戦の直前に戦闘力を先にアップロードし、できなかった場合は挑戦券を使わず対戦しません。',
            'ボス戦が画面に表示されずに進んでいた問題、ボスが9・19ステージに出るように見えていた問題。',
            '鎮圧列車で自分の体力が0になっても終わらなかった問題。',
            '体力バーが見えなかった問題。',
            'プロフィール画面で階級の行が長いと「階級」の文字が縦に折れていた問題。',
            'サーバーがヴォイド・オリジン装備の5番目のオプションを除いて計算し、PVP・ランキングの戦闘力が低く出ていた問題。',
            '削除したチャットが一部の端末に残って見えていた問題。',
          ],
        },
        {
          title: 'ご案内',
          items: [
            'Androidは1.2.4.1、iOSは1.2.4に更新されます。内容は同じです。',
            '鎮圧列車30号とPVP自動参加はサーバーですぐに適用されます。階級35段階・チップの調整・PVP戦闘力の修正は新しいアプリから適用されるので、ストアからアプリを更新してください。',
          ],
        },
      ],
    },
    zh: {
      title: '1.2.4 更新公告 — 全新画面设计、镇压列车 30 号、PVP 自动参加 · 军衔 35 阶',
      summary: '画面设计焕然一新，镇压列车增加到 30 号。当周登录即可参加 PVP 联赛，军衔每种分为 1~5 阶。',
      sections: [
        {
          title: '新增',
          items: [
            '全新画面设计：更换了金属边框、区域铭牌、按钮、标签、进度条、图标标签栏和菜单背景。排行领奖台和军火商精炼演出也重新绘制。',
            'UI 设计选择：在个人资料 › 设置 › UI设计中可选择 Normal Version（以前的平面画面）或 Cyber Version（新设计）。默认为 Cyber Version，功能和布局相同。其他玩家的个人资料窗口始终显示为 Cyber Version。',
            '镇压列车 30 号：新增 11~30 号（最后是 30 号「回声主宰」）。号数越高列车越强，奖励和称号也越丰厚。本周已停下 10 号的线路会迎来 11 号。',
            'PVP 自动参加：已解锁 PVP 的账号当周登录即使不对战，也会以 0 分进入自己的联赛排名。对战 0 次无法晋级，在高级联赛可能降级，每周排名奖励需至少对战 1 次。',
            'PVP 军衔 35 阶：新秀 · 跑者 · 操作员 · 王牌 · 精英 · 传奇 · 霸主 7 种军衔各分为 1~5 阶。以前的霸主（2,000 分）现在是操作员 1 阶。军衔称号和提示碎片也按新标准计算。',
            '线路 › 乘务员会显示最后上线时间。',
            '重新绘制了 150 个图鉴图标（机甲 · 众神 · 城邦）。',
          ],
        },
        {
          title: '变更',
          items: [
            '「中继服务器入侵」的芯片奖励从 Lv60 起像铬 · 食粮一样平缓增长。',
            '技能树芯片费用从第 7 层起提高。重置时返还实际支付的芯片。已有的芯片保持不变。',
            '★ 商店费用（基因变异 · 极限突破之后）：从宠物饲养员 · 义体医生满级费用（770）起缓慢上涨，★2 为 1.5 倍。',
            '广告 3 倍奖励改为显示包含已领取 1 倍在内的总额（实际领取量不变）。',
            '战斗场景扩展到画面全宽，击杀数和统治帮派改为场景下方的文字。［战斗］的 DPS 和每分钟金币移到「我的属性」表最下方。',
            '资料：军衔显示在 ID 下方，称号在下一行，PVP 战力放大显示，植入体和宠物分两列显示。在［排名］中点击自己的排名卡片可打开自己的资料。',
            '基因变异 · 极限突破的 ★ 改为黄色，显示在图标右上角。属性表中与所装备武器对应的攻击力显示为黄色，另一种显示为灰色。',
            '缩小了底部标签栏下方的留白，顶部 HUD 边框改为细青色线。批量出售按钮缩小为单行，宠物编队按钮文字缩短为「交换」。',
          ],
        },
        {
          title: '修复',
          items: [
            '更换装备后 PVP 仍按旧战力进行的问题。现在对战前会先上传战力，上传失败时不会开始对战，也不消耗挑战券。',
            '首领战没有在画面上显示就结束的问题，以及首领看起来出现在第 9 · 19 关的问题。',
            '镇压列车中自己体力归零后战斗仍不结束的问题。',
            '血条不显示的问题。',
            '个人资料画面中军衔一行过长时，「军衔」二字竖向折行的问题。',
            '服务器计算时漏掉虚空 · 起源装备的第 5 个选项，导致 PVP · 排行战力偏低的问题。',
            '已删除的聊天消息在部分设备上仍然显示的问题。',
          ],
        },
        {
          title: '注意事项',
          items: [
            'Android 更新为 1.2.4.1，iOS 更新为 1.2.4，内容相同。',
            '镇压列车 30 号和 PVP 自动参加会在服务器立即生效。军衔 35 阶、芯片调整和 PVP 战力修复从新版应用开始适用，请在商店更新应用。',
          ],
        },
      ],
    },
    links: [
      { href: 'https://play.google.com/store/apps/details?id=com.datastation.neonstation', label: { ko: 'Google Play에서 받기', en: 'Get it on Google Play', ja: 'Google Playで入手', zh: '在 Google Play 下载' } },
      { href: 'https://apps.apple.com/kr/app/neon-station/id6838200756', label: { ko: 'App Store에서 받기', en: 'Get it on the App Store', ja: 'App Storeで入手', zh: '在 App Store 下载' } },
      { href: 'guide.html', label: { ko: '시작 가이드', en: 'Starter guide', ja: 'スタートガイド', zh: '入门指南' } },
      { href: 'news.html#2026-12-11-v1-2-3', label: { ko: '1.2.3 업데이트 안내', en: '1.2.3 update', ja: '1.2.3 アップデート', zh: '1.2.3 更新公告' } },
    ],
  },
  {
    id: '2026-12-11-v1-2-3',
    date: '2026-12-11',
    type: 'update',
    status: 'live',
    version: '1.2.3',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.2.3 업데이트 안내: 도감 조선 5벌, 세트 발견 보상, 팀 임무 혼자 수행, 하드 모드 완화',
      summary: '파레트 빌더 도감에 조선 5벌이 추가되고, 발견한 세트마다 보상을 받습니다. 팀 임무는 혼자 바로 수행할 수 있고 실패하면 횟수를 돌려받습니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            '파레트 빌더 › 도감 › 조선: 내금위 · 착호갑사 · 별파진 · 중앙군 · 다모 5벌(외형 30종, 세트 104~108번)이 추가되었습니다. 한 칸에 도면 조각 800 + 명성 400으로 해금합니다.',
            '세트 발견 보상: 파레트 빌더 › 세트에서 발견한 세트마다 한 번 받습니다(이미 발견한 세트 포함). 일반 세트(1~70번)는 크레딧 5와 명성 100, 도감 계열 세트(71~108번)는 크레딧 50과 크롬 · 식량 1,000씩입니다. [발견 보상 모두 받기]를 누르면 한 번에 받습니다.',
            '라인 › 팀 임무: [혼자 수행]을 누르면 모집 없이 바로 내 전투력으로 판정합니다.',
            '특수 의뢰를 소탕하면 「소탕 완료」 창이 뜹니다. 광고를 보면 보상을 3배로 받습니다(광고 제거 구매자는 [3배 받기]).',
            '프로필에 장착한 펫 · 임플란트(★ 표시)와 PVP 리그가 나옵니다. 라인 › 승무원에서 줄을 누르면 그 승무원의 프로필이 열립니다.',
            'PVP 리그 순위에서 승격권은 초록, 강등권은 주황으로 표시되고, 「▲ 여기까지 승격」 · 「▼ 여기부터 강등」 선이 그어집니다.',
          ],
        },
        {
          title: '바뀐 것',
          items: [
            '하드 모드: 적이 하드 첫 60스테이지(3구역)에 걸쳐 서서히 강해지고, 처치 코인이 늘었습니다. 하드로 넘어가도 분당 코인이 크게 떨어지지 않습니다.',
            '팀 임무: 하루 2번에는 모집 중 · 성공한 임무만 셉니다. 실패하면 횟수를 돌려받아 다른 칸에 도전할 수 있습니다(실패한 칸은 다시 올릴 수 없음). 모집에 아무도 오지 않아도 취소되지 않고 내 전투력으로 판정합니다.',
            '임플란트 일괄 판매: 장착 중인 임플란트보다 등급이 높은 것은 팔지 않고 남깁니다.',
            '★ 상점 비용(유전자 변이 · 한계돌파 뒤): 펫 브리더 · 리퍼메딕 최고 레벨 비용(770)부터 시작해 천천히 오르고, ★2는 1.5배입니다. 다음 뽑기부터 적용됩니다.',
            '에드온 순서: 무기상 › 임플란트 › 펫 › 파레트 빌더 › 스킬트리.',
            '파레트 빌더 › 도감: 칩이 「부위」 줄과 「도감 계열」 줄(크리스마스 · 메카닉 · 네테루 · 폴리스 · 조선)로 나뉘었습니다.',
            '유전자 변이 · 한계돌파 패널은 펫 브리더 · 리퍼메딕 정보 아래로 옮겨졌습니다. 메트릭스 공격 · 진압열차 · 팀 임무 · 도감의 긴 설명은 메뉴 가이드(?)로 옮겼습니다.',
            '상점: [구매 복원]과 결제 안내가 화면 맨 아래로 옮겨졌습니다.',
          ],
        },
        {
          title: '고친 것',
          items: [
            '「팀 임무 결과」 알림을 눌러 라인에 들어가면 결과가 [확인] 없이 사라지던 문제를 고쳤습니다. 이제 [확인]을 눌러야 토큰을 받고 알림도 사라집니다.',
          ],
        },
        {
          title: '알아둘 것',
          items: [
            'Android는 1.2.3.1, iOS는 1.2.3으로 올라갑니다. 내용은 같습니다.',
            '팀 임무 실패 시 횟수 반환과 무응답 판정은 서버에서 바로 적용됩니다. [혼자 수행], 세트 발견 보상, 조선 도감은 새 앱에서 열립니다. 스토어에서 앱을 업데이트해 주세요.',
          ],
        },
      ],
    },
    en: {
      title: '1.2.3 update — 5 Joseon suits, set discovery rewards, solo Team Missions, smoother Hard mode',
      summary: 'The Palette Builder Collection adds 5 Joseon suits, and every set you discover now gives a reward. Team Missions can be run solo right away, and a failed mission gives your run back.',
      sections: [
        {
          title: 'New',
          items: [
            'Palette Builder › Collection › Joseon: 5 suits — Royal Guard, Tiger Hunter, Byeolpajin, Central Army and Damo (30 looks, sets 104–108). Each slot unlocks for 800 Blueprint shards + 400 Fame.',
            'Set discovery rewards: claim once for each set you have discovered in Palette Builder › Sets (sets you already found count). Regular sets (1–70) give 5 Credits · 100 Fame; Collection series sets (71–108) give 50 Credits · 1,000 Chrome · 1,000 Food. [Claim all] takes them in one go.',
            'Lines › Team Missions: [Go Solo] skips recruiting and resolves the mission right away with your own combat power.',
            'Sweeping a Special Job opens a "Sweep Complete" window. Watch an ad to triple the reward (with ad removal, tap [Claim ×3]).',
            'Profiles show equipped pets and implants (with ★) and your PVP league. In Lines › Crew, tap a member to open their profile.',
            'PVP league rankings mark the promotion zone in green and the relegation zone in orange, with "▲ Promotion above" and "▼ Relegation below" lines.',
          ],
        },
        {
          title: 'Changed',
          items: [
            'Hard mode: enemies grow stronger gradually over the first 60 Hard stages (3 districts), and kills drop more coins. Coins per minute no longer crash when you enter Hard.',
            'Team Missions: only recruiting and successful missions count toward the 2 a day. A failed mission gives your run back so you can try another slot (a failed slot cannot be posted again). If nobody joins, the mission is no longer cancelled; it resolves with your combat power.',
            'Implant bulk sell keeps implants of a higher grade than the ones you have equipped.',
            '★ shop costs (after Gene Mutation · Limit Break): they start from the max-level Pet Breeder · Ripper Medic cost (770) and rise slowly; ★2 costs 1.5×. The new price applies from your next pull.',
            'Add-ons order: Arms Dealer › Implants › Pets › Palette Builder › Skill Tree.',
            'Palette Builder › Collection: the chips are split into a "Parts" row and a "Series" row (Christmas · Mechanic · Neteru · Polis · Joseon).',
            'The Gene Mutation · Limit Break panel moved below the Pet Breeder and Ripper Medic info. Long explanations on the Matrix Assault, Riot Train, Team Missions and Collection screens moved to the Menu guides (?).',
            'Shop: [Restore Purchases] and the payment notes moved to the bottom of the screen.',
          ],
        },
        {
          title: 'Fixed',
          items: [
            'Opening Lines from the "Team Mission result" alert made the result disappear without [Confirm]. Now you get the tokens and the alert clears only when you tap [Confirm].',
          ],
        },
        {
          title: 'Good to know',
          items: [
            'Android updates to 1.2.3.1 and iOS to 1.2.3. The content is the same.',
            'Getting a run back after a failed Team Mission, and resolving missions nobody joined, apply on the server right away. [Go Solo], set discovery rewards and the Joseon Collection need the new app. Please update the app from the store.',
          ],
        },
      ],
    },
    ja: {
      title: '1.2.3 アップデートのお知らせ — 図鑑に朝鮮5着、セット発見報酬、チーム任務のひとり実行、ハードモード緩和',
      summary: 'パレットビルダーの図鑑に朝鮮の5着が加わり、発見したセットごとに報酬を受け取れます。チーム任務はひとりですぐ実行でき、失敗すると回数が戻ります。',
      sections: [
        {
          title: '新しい内容',
          items: [
            'パレットビルダー › 図鑑 › 朝鮮：内禁衛・捉虎甲士・別破陣・中央軍・茶母の5着（外見30種、セット104〜108番）が追加されました。1枠ごとに設計図の欠片800 + 名声400で解放します。',
            'セット発見報酬：パレットビルダー › セットで、発見したセットごとに1回受け取れます（すでに発見したセットも含む）。通常セット（1〜70番）はクレジット5・名声100、図鑑シリーズのセット（71〜108番）はクレジット50・クローム1,000・食料1,000。［発見報酬をすべて受け取る］でまとめて受け取れます。',
            'ライン › チーム任務：［ひとりで実行］を押すと募集なしで、すぐ自分の戦闘力で判定します。',
            '特殊依頼を掃討すると「掃討完了」ウィンドウが開きます。広告を見ると報酬が3倍になります（広告削除の購入者は［3倍で受け取る］）。',
            'プロフィールに装備中のペット・インプラント（★表示）とPVPリーグが表示されます。ライン › 乗務員で行をタップすると、その乗務員のプロフィールが開きます。',
            'PVPリーグの順位で、昇格圏は緑、降格圏はオレンジで表示され、「▲ ここまで昇格」・「▼ ここから降格」の線が引かれます。',
          ],
        },
        {
          title: '変更点',
          items: [
            'ハードモード：敵はハードの最初の60ステージ（3区域）をかけて徐々に強くなり、撃破コインが増えました。ハードに進んでも1分あたりのコインが大きく下がりません。',
            'チーム任務：1日2回には募集中・成功した任務だけを数えます。失敗すると回数が戻り、別の枠に挑戦できます（失敗した枠は再び出せません）。誰も参加しなくてもキャンセルされず、自分の戦闘力で判定します。',
            'インプラントの一括売却：装着中のインプラントより等級が高いものは売らずに残します。',
            '★ショップの費用（遺伝子変異・限界突破の後）：ペットブリーダー・リッパーメディックの最大レベルの費用（770）から始まってゆるやかに上がり、★2は1.5倍です。次のガチャから適用されます。',
            'アドオンの順番：武器商 › インプラント › ペット › パレットビルダー › スキルツリー。',
            'パレットビルダー › 図鑑：チップが「部位」の行と「図鑑シリーズ」の行（クリスマス・メカニック・ネテル・ポリス・朝鮮）に分かれました。',
            '遺伝子変異・限界突破のパネルはペットブリーダー・リッパーメディックの情報の下に移りました。マトリックス攻撃・鎮圧列車・チーム任務・図鑑の長い説明はメニューガイド（?）に移しました。',
            'ショップ：［購入の復元］と決済の案内が画面のいちばん下に移りました。',
          ],
        },
        {
          title: '修正',
          items: [
            '「チーム任務の結果」通知からラインに入ると、結果が［確認］なしで消えていた問題。［確認］を押したときにトークンを受け取り、通知が消えるようになりました。',
          ],
        },
        {
          title: 'ご注意',
          items: [
            'Androidは1.2.3.1、iOSは1.2.3に更新されます。内容は同じです。',
            'チーム任務失敗時の回数の返却と、誰も参加しない任務の判定はサーバーですぐに適用されます。［ひとりで実行］、セット発見報酬、朝鮮の図鑑は新しいアプリで利用できます。ストアからアプリを更新してください。',
          ],
        },
      ],
    },
    zh: {
      title: '1.2.3 更新公告 — 图鉴朝鲜 5 套、套装发现奖励、小队任务独自执行、困难模式平缓化',
      summary: '调色板工坊图鉴新增朝鲜 5 套，每个已发现的套装都可领取奖励。小队任务可以独自直接执行，失败时返还次数。',
      sections: [
        {
          title: '新增',
          items: [
            '调色板工坊 › 图鉴 › 朝鲜：新增内禁卫 · 捉虎甲士 · 别破阵 · 中央军 · 茶母 5 套（30 种外观，套装 104~108 号）。每格用图纸碎片 800 + 名声 400 解锁。',
            '套装发现奖励：在调色板工坊 › 套装中，每个已发现的套装可领取一次（包括已发现的套装）。普通套装（1~70 号）为点券 5 · 名声 100，图鉴系列套装（71~108 号）为点券 50 · 铬 1,000 · 食粮 1,000。可用［全部领取发现奖励］一次领取。',
            '线路 › 小队任务：点击［独自执行］，无需招募，立即按自己的战力判定。',
            '扫荡特殊委托后会弹出「扫荡完成」窗口。看广告可领取 3 倍奖励（已购买去除广告的玩家点击［领取 3 倍］）。',
            '资料中会显示已装备的宠物 · 植入体（带 ★）和 PVP 联赛。在线路 › 乘务员中点击某一行，可打开该乘务员的资料。',
            'PVP 联赛排名中，晋级区显示为绿色，降级区显示为橙色，并画出「▲ 以上晋级」·「▼ 以下降级」分隔线。',
          ],
        },
        {
          title: '变更',
          items: [
            '困难模式：敌人在困难模式前 60 关（3 个区域）内逐渐变强，击杀金币增加。进入困难模式后每分钟金币不再大幅下降。',
            '小队任务：每天 2 次只计算招募中 · 成功的任务。失败会返还次数，可以挑战其他格子（失败的格子不能再次发布）。即使无人加入也不会取消，而是按自己的战力判定。',
            '植入体批量出售：比已装备植入体等级更高的植入体不会出售，予以保留。',
            '★ 商店费用（基因变异 · 极限突破之后）：从宠物饲养员 · 义体医生满级费用（770）起算并缓慢上涨，★2 为 1.5 倍。从下一次抽取开始适用。',
            '扩展顺序：军火商 › 植入体 › 宠物 › 调色板工坊 › 技能树。',
            '调色板工坊 › 图鉴：筛选标签分为「部位」一行和「图鉴系列」一行（圣诞 · 机甲 · 众神 · 城邦 · 朝鲜）。',
            '基因变异 · 极限突破面板移到宠物饲养员 · 义体医生信息下方。矩阵攻击 · 镇压列车 · 小队任务 · 图鉴的长说明移到了菜单指南（?）。',
            '商店：［恢复购买］和付款说明移到了画面最下方。',
          ],
        },
        {
          title: '修复',
          items: [
            '点击「小队任务结果」通知进入线路后，结果未经［确认］就消失的问题。现在点击［确认］后才会获得代币，通知也随之消失。',
          ],
        },
        {
          title: '注意事项',
          items: [
            'Android 更新为 1.2.3.1，iOS 更新为 1.2.3，内容相同。',
            '小队任务失败返还次数以及无人加入任务的判定会在服务器立即生效。［独自执行］、套装发现奖励和朝鲜图鉴需要新版应用。请在商店更新应用。',
          ],
        },
      ],
    },
    links: [
      { href: 'https://play.google.com/store/apps/details?id=com.datastation.neonstation', label: { ko: 'Google Play에서 받기', en: 'Get it on Google Play', ja: 'Google Playで入手', zh: '在 Google Play 下载' } },
      { href: 'https://apps.apple.com/kr/app/neon-station/id6838200756', label: { ko: 'App Store에서 받기', en: 'Get it on the App Store', ja: 'App Storeで入手', zh: '在 App Store 下载' } },
      { href: 'guide.html', label: { ko: '시작 가이드', en: 'Starter guide', ja: 'スタートガイド', zh: '入门指南' } },
      { href: 'news.html#2026-12-09-v1-2-2', label: { ko: '1.2.2 업데이트 안내', en: '1.2.2 update', ja: '1.2.2 アップデート', zh: '1.2.2 更新公告' } },
    ],
  },
  {
    id: '2026-12-09-v1-2-2',
    date: '2026-12-09',
    type: 'update',
    status: 'live',
    version: '1.2.2',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.2.2 업데이트 안내: PVP 리그, 유전자 변이 · 한계돌파, 도감 25벌, 스킬트리 21층',
      summary: 'PVP 리그 6단계가 열리고, 펫 브리더 · 리퍼메딕 최고 레벨에서 ★을 올리는 유전자 변이 · 한계돌파가 생깁니다. 도감에는 메카닉 · 네테루 · 폴리스 25벌이 추가됩니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            'PVP 리그: 스트리트 키드 › 러너 › 픽서 › 에이펙스 › 오버로드 › 아키텍트, 6단계입니다. 모두 스트리트 키드에서 시작하고 같은 리그끼리 순위를 겨룹니다.',
            '리그는 매주 정산합니다. 상위 10%는 승급, 하위 10%는 강등되고, 보상은 리그에 따라 ×0.5~×3입니다. 크레딧은 에이펙스부터 받습니다.',
            '펫 유전자 변이 · 임플란트 한계돌파: 펫 브리더 · 리퍼메딕이 최고 레벨일 때 명성 50,000으로 ★을 올립니다(★2까지). 펫 공격은 ★1에서 5배, ★2에서 10배가 되고, 임플란트 기술 효과는 ★1에서 2배, ★2에서 3배가 됩니다.',
            '파레트 빌더 › 도감: 메카닉 10벌(모두 15벌), 이집트 신 「네테루」 10벌, 그리스 도시 「폴리스」 5벌이 추가되었습니다(외형 150종, 세트 79~103번). 한 칸에 도면 조각 800 + 명성 400으로 해금합니다.',
            '스킬트리: 모든 계열이 21층으로 깊어졌습니다(19~21층 추가).',
            '에드온 › 파레트 빌더 카드에 「신규 도면」이 표시되고, 도감의 새 외형에는 NEW가 붙습니다.',
          ],
        },
        {
          title: '바뀐 것',
          items: [
            '시작할 때 닉네임을 꼭 정해야 합니다(2~12자). 예전에 비워 둔 「무명」 계정은 닉네임 정하기 창이 뜹니다. 무료이고 변경 횟수에 들어가지 않습니다.',
            '전체 채팅은 계정 Lv10(라인이 열릴 때)부터 쓸 수 있습니다. 이미 라인을 쓰던 계정은 그대로 씁니다.',
            '무음 모드에서도 배경음악이 나옵니다. iPhone은 효과음도 함께 나오며, 프로필 › 효과음에서 끌 수 있습니다.',
            '특수 의뢰가 더 어려워졌습니다(Lv11~30 ×1.2, Lv31~60 ×1.13).',
            '특수 의뢰 보상은 높은 레벨에서 완만하게 늘어납니다(크롬 · 식량 Lv60부터, 코인 · 명성 Lv130부터). 메트릭스 · 팀 임무 · 토큰 상점도 함께 바뀌고, 칩 보상은 그대로입니다.',
            '도면 조각 교환소가 없어졌습니다.',
          ],
        },
        {
          title: '알아둘 것',
          items: [
            '유전자 변이 · 한계돌파를 하면 지금 가진 펫 · 임플란트는 사라지고 돌려받지 않습니다. 상점은 ★1 Lv1부터 다시 올립니다.',
            '리그 정산은 매주 월요일입니다. 처음 정산 전까지는 모두 스트리트 키드 보상(×0.5, 크레딧 없음)입니다.',
            '스킬트리 19~21층, 유전자 변이 · 한계돌파, 새 도감은 1.2.2 앱에서 열립니다. 스토어에서 앱을 업데이트해 주세요.',
          ],
        },
      ],
    },
    en: {
      title: '1.2.2 update — PVP Leagues, Gene Mutation · Limit Break, 25 Collection sets, Skill Tree 21 tiers',
      summary: 'Six PVP Leagues open, and Gene Mutation · Limit Break let you raise ★ at max Pet Breeder or Ripper Medic level. The Collection adds 25 Mechanic, Neteru and Polis sets.',
      sections: [
        {
          title: 'New',
          items: [
            'PVP Leagues: six leagues, Street Kid › Runner › Fixer › Apex › Overlord › Architect. Everyone starts in Street Kid and ranks against players in the same league.',
            'Leagues settle every week. The top 10% move up, the bottom 10% move down, and rewards range from ×0.5 to ×3 by league. Credits start at Apex.',
            'Pet Gene Mutation · Implant Limit Break: at max Pet Breeder or Ripper Medic level, spend 50,000 Fame to raise ★ (up to ★2). Pet attack ★1 ×5 · ★2 ×10; implant skill effect ★1 ×2 · ★2 ×3.',
            'Palette Builder › Collection: 10 Mechanic frames (15 in total), 10 Egyptian god "Neteru" sets and 5 Greek city "Polis" sets (150 looks, sets 79–103). Each slot unlocks for 800 Blueprint shards + 400 Fame.',
            'Skill Tree: every branch now goes 21 tiers deep (tiers 19–21 added).',
            'The Palette Builder card in Add-ons shows "New blueprints", and new looks in the Collection are marked NEW.',
          ],
        },
        {
          title: 'Changed',
          items: [
            'You must set a nickname to start (2–12 characters). Accounts left as "Nameless" get a nickname window. It is free and does not count as a name change.',
            'Global chat opens at account Lv10 (when Lines unlock). Accounts already using Lines keep it.',
            'Background music plays in silent mode. On iPhone, sound effects play too; turn them off in Profile › Sound effects.',
            'Special Jobs are harder (Lv11–30 ×1.2, Lv31–60 ×1.13).',
            'Special Job rewards grow more gradually at high levels (Chrome · Food from Lv60, Coins · Fame from Lv130). Matrix, Team Missions and the Token Shop follow; Chip rewards stay the same.',
            'The Blueprint shard exchange has been removed.',
          ],
        },
        {
          title: 'Good to know',
          items: [
            'Gene Mutation and Limit Break remove the pets or implants you own, with no refund. The shop starts again from ★1 Lv1.',
            'Leagues settle every Monday. Until the first settlement, everyone gets Street Kid rewards (×0.5, no Credits).',
            'Skill Tree tiers 19–21, Gene Mutation · Limit Break and the new Collection need app 1.2.2. Please update the app from the store.',
          ],
        },
      ],
    },
    ja: {
      title: '1.2.2 アップデートのお知らせ — PVPリーグ、遺伝子変異・限界突破、図鑑25着、スキルツリー21層',
      summary: 'PVPリーグ6段階が始まり、ペットブリーダー・リッパーメディックの最大レベルで★を上げる遺伝子変異・限界突破が加わります。図鑑にはメカニック・ネテル・ポリスの25着が追加されます。',
      sections: [
        {
          title: '新しい内容',
          items: [
            'PVPリーグ：ストリートキッド › ランナー › フィクサー › エイペックス › オーバーロード › アーキテクトの6段階です。全員ストリートキッドから始まり、同じリーグ同士で順位を競います。',
            'リーグは毎週精算します。上位10%は昇格、下位10%は降格し、報酬はリーグに応じて×0.5〜×3です。クレジットはエイペックスから受け取れます。',
            'ペット遺伝子変異・インプラント限界突破：ペットブリーダー・リッパーメディックが最大レベルのとき、名声50,000で★を上げます（★2まで）。ペット攻撃 ★1 ×5・★2 ×10、インプラント技術効果 ★1 ×2・★2 ×3。',
            'パレットビルダー › 図鑑：メカニック10着（合計15着）、エジプトの神「ネテル」10着、ギリシャ都市「ポリス」5着が追加されました（外見150種、セット79〜103番）。1枠ごとに設計図の欠片800 + 名声400で解放します。',
            'スキルツリー：すべての系統が21層まで深くなりました（19〜21層を追加）。',
            'アドオンのパレットビルダーカードに「新しい設計図」が表示され、図鑑の新しい外見にはNEWが付きます。',
          ],
        },
        {
          title: '変更点',
          items: [
            '開始時にニックネームの入力が必要です（2〜12文字）。以前空欄にした「無名」アカウントにはニックネーム設定ウィンドウが表示されます。無料で、変更回数には数えません。',
            '全体チャットはアカウントLv10（ラインの解放時）から使えます。すでにラインを使っていたアカウントはそのまま使えます。',
            'マナーモードでもBGMが流れます。iPhoneでは効果音も鳴るので、プロフィール › 効果音でオフにできます。',
            '特殊依頼が難しくなりました（Lv11〜30 ×1.2、Lv31〜60 ×1.13）。',
            '特殊依頼の報酬は高レベルでゆるやかに増えます（クローム・食料はLv60から、コイン・名声はLv130から）。マトリックス・チーム任務・トークンショップも同様に変わり、チップ報酬はそのままです。',
            '設計図の欠片交換所はなくなりました。',
          ],
        },
        {
          title: 'ご注意',
          items: [
            '遺伝子変異・限界突破を行うと、所持中のペット・インプラントはなくなり、返還されません。ショップは★1 Lv1から上げ直します。',
            'リーグの精算は毎週月曜日です。最初の精算までは全員ストリートキッドの報酬（×0.5、クレジットなし）です。',
            'スキルツリー19〜21層、遺伝子変異・限界突破、新しい図鑑は1.2.2アプリで利用できます。ストアからアプリを更新してください。',
          ],
        },
      ],
    },
    zh: {
      title: '1.2.2 更新公告 — PVP 联赛、基因变异 · 极限突破、图鉴 25 套、技能树 21 层',
      summary: 'PVP 联赛 6 级开放，宠物饲养员 · 义体医生达到最高等级后可通过基因变异 · 极限突破提升 ★。图鉴新增机甲 · 众神 · 城邦共 25 套。',
      sections: [
        {
          title: '新增',
          items: [
            'PVP 联赛：街头小子 › 跑者 › 掮客 › 顶点 › 霸主 › 架构师，共 6 级。所有人从街头小子开始，与同联赛玩家争夺排名。',
            '联赛每周结算。前 10% 晋级，后 10% 降级，奖励按联赛为 ×0.5~×3。从顶点联赛起可获得点券。',
            '宠物基因变异 · 植入体极限突破：宠物饲养员 · 义体医生达到最高等级时，用 50,000 名声提升 ★（最高 ★2）。宠物攻击 ★1 ×5 · ★2 ×10，植入体技能效果 ★1 ×2 · ★2 ×3。',
            '调色板工坊 › 图鉴：新增机甲 10 套（共 15 套）、埃及诸神「众神」10 套、希腊城邦「城邦」5 套（150 种外观，套装 79~103 号）。每格用图纸碎片 800 + 名声 400 解锁。',
            '技能树：所有分支加深到 21 层（新增 19~21 层）。',
            '扩展页面的调色板工坊卡片会显示「新图纸」，图鉴中的新外观会标上 NEW。',
          ],
        },
        {
          title: '变更',
          items: [
            '开始游戏时必须设置昵称（2~12 个字）。以前留空成为「无名」的账号会弹出设置昵称窗口，免费且不计入改名次数。',
            '全服聊天从账号 Lv10（线路解锁时）开放。已在使用线路的账号保持不变。',
            '静音模式下也会播放背景音乐。iPhone 也会播放音效，可在资料 › 音效中关闭。',
            '特殊委托难度提高（Lv11~30 ×1.2，Lv31~60 ×1.13）。',
            '特殊委托奖励在高等级平缓增长（铬 · 食粮从 Lv60 起，金币 · 名声从 Lv130 起）。矩阵 · 小队任务 · 代币商店随之调整，芯片奖励不变。',
            '图纸碎片兑换所已移除。',
          ],
        },
        {
          title: '注意事项',
          items: [
            '进行基因变异 · 极限突破后，现有的宠物 · 植入体会消失且不予退还。商店从 ★1 Lv1 重新提升。',
            '联赛每周一结算。首次结算前，所有人领取街头小子奖励（×0.5，无点券）。',
            '技能树 19~21 层、基因变异 · 极限突破和新图鉴需要 1.2.2 版应用。请在商店更新应用。',
          ],
        },
      ],
    },
    links: [
      { href: 'https://play.google.com/store/apps/details?id=com.datastation.neonstation', label: { ko: 'Google Play에서 받기', en: 'Get it on Google Play', ja: 'Google Playで入手', zh: '在 Google Play 下载' } },
      { href: 'https://apps.apple.com/kr/app/neon-station/id6838200756', label: { ko: 'App Store에서 받기', en: 'Get it on the App Store', ja: 'App Storeで入手', zh: '在 App Store 下载' } },
      { href: 'guide.html', label: { ko: '시작 가이드', en: 'Starter guide', ja: 'スタートガイド', zh: '入门指南' } },
      { href: 'news.html#2026-12-08-v1-2-1', label: { ko: '1.2.1 업데이트 안내', en: '1.2.1 update', ja: '1.2.1 アップデート', zh: '1.2.1 更新公告' } },
    ],
  },
  {
    id: '2026-12-08-v1-2-1',
    date: '2026-12-08',
    type: 'update',
    status: 'live',
    version: '1.2.1',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.2.1 업데이트 안내: 기술 AUTO, 팀 임무 6명, 프리셋 5칸, 채팅 전송 수정',
      summary: '특수 의뢰 · 진압열차 · 메트릭스에 기술 AUTO가 생기고, 팀 임무는 최대 6명까지 함께합니다. 채팅이 「보내지 못했습니다」로 실패하던 문제도 고쳤습니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            '특수 의뢰 · 진압열차 · 메트릭스: 기술 버튼 옆에 AUTO가 생겼습니다. 켜면 임플란트 기술이 저절로 나갑니다(세 화면 공용).',
            '파레트 빌더 › 스타일: 외형 프리셋이 5칸으로 늘었습니다.',
            '라인 › 팀 임무: 나를 포함해 최대 6명까지 함께합니다.',
          ],
        },
        {
          title: '바뀐 것',
          items: [
            '특수 의뢰는 전투 중에 나갈 수 없고, 보상은 전투가 끝날 때 들어옵니다.',
            '라인 › 팀 임무: 도운 임무가 끝나면 맨 위에 성공 · 실패가 나오고, [확인]을 눌러야 토큰을 받습니다. 확인하기 전에는 다른 임무를 도울 수 없습니다.',
            '파레트 빌더 › 도감: 메카닉이 종류 칩 「크리스마스」 옆으로 옮겨졌습니다.',
          ],
        },
        {
          title: '고친 것',
          items: [
            '[전투] 스테이지가 넘어갈 때 · 보스 스테이지 · 빠른 사냥에서 처치 수와 웨이브가 화면과 어긋나던 문제를 고쳤습니다.',
            '[채팅] · 노선 무전이 「보내지 못했습니다」로 실패하던 문제를 고쳤습니다.',
          ],
        },
      ],
    },
    en: {
      title: '1.2.1 update — skill AUTO, 6-person Team Missions, 5 presets, chat send fix',
      summary: 'Special Jobs, the Riot Train and Matrix get a skill AUTO switch, and Team Missions take up to 6 people. Chat messages failing with 「Couldn\'t send」 are fixed.',
      sections: [
        {
          title: 'New',
          items: [
            'Special Jobs · Riot Train · Matrix: an AUTO button now sits next to the skill buttons. Turn it on to fire implant skills automatically (shared by all three).',
            'Palette Builder › Style: look presets increased to 5 slots.',
            'Line › Team Missions: up to 6 members including you.',
          ],
        },
        {
          title: 'Changed',
          items: [
            'You can\'t leave a Special Job mid-battle, and the reward arrives when the battle ends.',
            'Line › Team Missions: when a mission you helped ends, its success or failure appears at the top. Tap [OK] to receive your Tokens. You can\'t help another mission until you confirm.',
            'Palette Builder › Collection: Mechanic moved next to the 「Christmas」 chip.',
          ],
        },
        {
          title: 'Fixed',
          items: [
            '[Battle] Fixed kills and waves not matching the screen at stage changes, on boss stages and during fast hunting.',
            '[Chat] Fixed Chat and Line Radio messages failing with 「Couldn\'t send」.',
          ],
        },
      ],
    },
    ja: {
      title: '1.2.1 アップデートのお知らせ — 技術AUTO、チーム任務6人、プリセット5枠、チャット送信の修正',
      summary: '特殊依頼・鎮圧列車・マトリックスに技術のAUTOが加わり、チーム任務は最大6人で挑めます。チャットが「送信できませんでした」で失敗する問題も修正しました。',
      sections: [
        {
          title: '新しい内容',
          items: [
            '特殊依頼・鎮圧列車・マトリックス：技術ボタンの横にAUTOを追加しました。オンにするとインプラント技術が自動で発動します（3画面共通）。',
            'パレットビルダー › スタイル：外見プリセットが5枠に増えました。',
            'ライン › チーム任務：自分を含めて最大6人まで参加できます。',
          ],
        },
        {
          title: '変更点',
          items: [
            '特殊依頼は戦闘中に退出できず、報酬は戦闘終了時に入ります。',
            'ライン › チーム任務：手伝った任務が終わると一番上に成功・失敗が表示され、［確認］を押すとトークンを受け取れます。確認するまでほかの任務は手伝えません。',
            'パレットビルダー › 図鑑：メカニックが「クリスマス」の横に移りました。',
          ],
        },
        {
          title: '修正',
          items: [
            '［バトル］ステージが変わるとき・ボスステージ・速い狩りで、討伐数とウェーブが画面と合わなかった問題を修正しました。',
            '［チャット］チャット・路線無線が「送信できませんでした」で失敗する問題を修正しました。',
          ],
        },
      ],
    },
    zh: {
      title: '1.2.1 更新公告 — 技能 AUTO、小队任务 6 人、预设 5 格、修复聊天发送',
      summary: '特殊委托 · 镇压列车 · 矩阵新增技能 AUTO，小队任务最多 6 人同行。同时修复了聊天显示「发送失败」的问题。',
      sections: [
        {
          title: '新增',
          items: [
            '特殊委托 · 镇压列车 · 矩阵：技能按钮旁新增 AUTO。开启后植入体技能会自动发动（三个画面共用）。',
            '调色板工坊 › 风格：外观预设增加到 5 格。',
            '线路 › 小队任务：连同自己最多 6 人参加。',
          ],
        },
        {
          title: '变更',
          items: [
            '特殊委托战斗中无法离开，奖励在战斗结束时发放。',
            '线路 › 小队任务：协助的任务结束后，最上方会显示成功或失败，点击［确认］才会领取代币。确认之前不能协助其他任务。',
            '调色板工坊 › 图鉴：机甲移到了「圣诞」旁边。',
          ],
        },
        {
          title: '修复',
          items: [
            '［战斗］修复了切换关卡时、首领关卡和快速狩猎中击杀数与波次和画面不一致的问题。',
            '［聊天］修复了聊天和线路无线电显示「发送失败」的问题。',
          ],
        },
      ],
    },
    links: [
      { href: 'https://play.google.com/store/apps/details?id=com.datastation.neonstation', label: { ko: 'Google Play에서 받기', en: 'Get it on Google Play', ja: 'Google Playで入手', zh: '在 Google Play 下载' } },
      { href: 'https://apps.apple.com/kr/app/neon-station/id6838200756', label: { ko: 'App Store에서 받기', en: 'Get it on the App Store', ja: 'App Storeで入手', zh: '在 App Store 下载' } },
      { href: 'news.html#2026-12-08-v1-2-0', label: { ko: '1.2.0 업데이트 안내', en: '1.2.0 update', ja: '1.2.0 アップデート', zh: '1.2.0 更新公告' } },
    ],
  },
  {
    id: '2026-12-08-v1-2-0',
    date: '2026-12-08',
    type: 'update',
    status: 'live',
    version: '1.2.0',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.2.0 업데이트 안내: 초월, 메카닉 외형, 펫 강화, 메트릭스 주간 보상',
      summary: '무기상 Lv50에서 장착 칸에 별을 올리는 초월이 열립니다. 메카닉 외형 30종과 세트 5종, 펫 강화, 메트릭스 주간 순위 보상이 생기고, 전투 화면과 숫자를 맞췄습니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            '초월: 무기상이 Lv50(최고 레벨)이 되면 무기상 화면 「장착 장비」 아래에 초월이 열리고 초월 가이드가 나옵니다. 장착 칸에 별을 ★10까지 올려 그 칸 오리진 장비의 공격 · HP · 방어를 키웁니다(별마다 ×1.25).',
            '초월 재료인 초월 코어는 오리진 장비를 팔면(일괄 판매 · 자동 뽑기 판매 포함) 1개씩 모입니다. 별은 장비가 아니라 칸에 남아 더 좋은 오리진으로 바꿔 껴도 그대로이고, 대기 시간은 ★1 6시간 ~ ★10 72시간, 실패는 없습니다.',
            '파레트 빌더 › 도감 › 메카닉: 거대 로봇풍 프레임 장갑 5벌(외형 30종)이 추가되었습니다. 한 칸에 도면 조각 800 + 명성 400으로 해금하고, 다섯 칸을 맞추면 메카닉 세트(74~78) 효과와 전용 프로필을 얻습니다.',
            '펫 강화: 싱귤래리티 이상 펫은 식량과 명성으로 +1, +2 … 강화합니다(최대 5 × (등급 + 1)). 레벨이 오를 때마다 부 옵션이 8%, 펫 공격이 3%씩 오릅니다.',
            '메트릭스 공격: 주간 순위 보상이 생겼습니다. 월요일 09:00에 순위가 확정되고 메트릭스 화면에서 받습니다(1위 = 내 최고 단계 첫 격파 보상 × 10 + 크레딧 100).',
          ],
        },
        {
          title: '바뀐 것',
          items: [
            '[전투] 화면과 숫자를 맞췄습니다. 적은 내 공격이 맞는 순간에 쓰러지고, 처치 수 · 웨이브 · 적 체력 바는 화면에서 쓰러진 적 기준으로 오릅니다. 보스전 · 진압열차 · 메트릭스 · 특수 의뢰 체력 바도 맞는 순간에만 줄어듭니다.',
            '[전투] 임플란트 기술: AUTO를 끄면 기술 버튼으로 직접 씁니다(전투 탭을 보고 있을 때만, 다른 화면 · 오프라인은 자동과 같습니다).',
            'PVP · 결투: 시간 제한(60초)이 없어지고 한쪽이 쓰러질 때까지 싸웁니다. 60초가 지나면 「과열」 상태가 되어 재생과 회복이 멈추고, 주는 피해가 5초마다 커집니다. 예상 승률 표시는 없앴습니다.',
            '초월 코어와 별은 서버가 확인하고, PVP 대전 판정에도 별이 그대로 들어갑니다.',
            '라인 › 팀 임무 알림이 화면 오른쪽 아래(자동 뽑기 표시 위)로 옮겨졌습니다.',
          ],
        },
      ],
    },
    en: {
      title: '1.2.0 update — Transcend, Mechanic looks, pet upgrades, weekly Matrix rewards',
      summary: 'Transcend opens at Arms Dealer Lv50 to raise stars on equipment slots. 30 Mechanic looks and 5 sets, pet upgrades and weekly Matrix ranking rewards arrive, and the battle screen now matches the numbers.',
      sections: [
        {
          title: 'New',
          items: [
            'Transcend: when the Arms Dealer reaches Lv50 (max level), Transcend opens under 「Equipped gear」 on the Arms Dealer screen and the Transcend guide appears. Raise stars up to ★10 on a slot to boost the Attack · HP · Defense of the Origin gear in it (×1.25 per star).',
            'Transcend Cores, the material, come one at a time from selling Origin gear (including bulk sell and Auto Trade sales). Stars stay on the slot, not the gear, so they still apply when you swap in better Origin gear. Waits run from 6 hours (★1) to 72 hours (★10), and it never fails.',
            'Palette Builder › Collection › Mechanic: 5 giant-robot style frame armors (30 looks). Unlock each slot for 800 Blueprint shards + 400 Fame, and match five slots for a Mechanic set (74–78) effect and an exclusive profile.',
            'Pet upgrades: Singularity or higher pets can be upgraded +1, +2 … with Food and Fame (max 5 × (grade + 1)). Each level: sub stats +8% · pet attack +3%.',
            'Matrix Assault: weekly ranking rewards added. Ranks lock at 09:00 on Monday and you claim them on the Matrix screen (1st = your best stage\'s first-clear reward × 10 + 100 Credits).',
          ],
        },
        {
          title: 'Changed',
          items: [
            '[Battle] The screen and the numbers now match. Enemies fall the moment your attack lands, and kills · waves · enemy HP bars follow the enemies that actually fell on screen. HP bars in boss fights · Riot Train · Matrix · Special Jobs also drop only when a hit lands.',
            '[Battle] Implant skills: turn AUTO off to use skills with their buttons (only while the Battle tab is open; other screens and offline work like AUTO).',
            'PVP · Duels: the 60-second limit is gone, and fights continue until one side falls. After 60 seconds comes 「Overheat」: regeneration and healing stop, and damage grows every 5 seconds. The expected win rate is no longer shown.',
            'Transcend Cores and stars are verified by the server, and stars count in PVP results too.',
            'Line › Team Missions alert moved to the bottom right (above the Auto Trade badge).',
          ],
        },
      ],
    },
    ja: {
      title: '1.2.0 アップデートのお知らせ — 超越、メカニック外見、ペット強化、マトリックス週間報酬',
      summary: '武器商Lv50で装備枠に星を上げる超越が開きます。メカニック外見30種とセット5種、ペット強化、マトリックスの週間順位報酬が加わり、戦闘画面と数値を合わせました。',
      sections: [
        {
          title: '新しい内容',
          items: [
            '超越：武器商がLv50（最高レベル）になると武器商画面「装備中の装備」の下に超越が開き、超越ガイドが表示されます。装備枠に星を★10まで上げ、その枠のオリジン装備の攻撃・HP・防御を強化します（星ごとに×1.25）。',
            '材料の超越コアは、オリジン装備を売ると（一括売却・自動取引の売却を含む）1個ずつ集まります。星は装備ではなく枠に残るので、より良いオリジンに付け替えてもそのまま。待ち時間は★1の6時間〜★10の72時間で、失敗はありません。',
            'パレットビルダー › 図鑑 › メカニック：巨大ロボット風フレーム装甲5機（外見30種）。1枠ごとに設計図の欠片800 + 名声400で解放し、5枠そろえるとメカニックセット（74〜78）の効果と専用プロフィールを獲得します。',
            'ペット強化：シンギュラリティ以上のペットは食料と名声で+1、+2…と強化します（最大 5 ×（等級 + 1））。レベルごとにサブ能力+8%・ペット攻撃+3%。',
            'マトリックス攻撃：週間順位報酬を追加しました。月曜09:00に順位が確定し、マトリックス画面で受け取ります（1位 = 最高段階の初回撃破報酬 × 10 + クレジット100）。',
          ],
        },
        {
          title: '変更点',
          items: [
            '［バトル］画面と数値を合わせました。敵は攻撃が当たった瞬間に倒れ、討伐数・ウェーブ・敵HPバーは画面で実際に倒れた敵を基準に増えます。ボス戦・鎮圧列車・マトリックス・特殊依頼のHPバーも当たった瞬間だけ減ります。',
            '［バトル］インプラント技術：AUTOをオフにすると技術ボタンで直接使います（バトルタブを見ている間のみ。ほかの画面・オフラインは自動と同じ）。',
            'PVP・決闘：60秒の時間制限がなくなり、どちらかが倒れるまで戦います。60秒を過ぎると「過熱」— 再生・回復が止まり、与えるダメージが5秒ごとに増えます。予想勝率の表示はなくしました。',
            '超越コアと星はサーバーが確認し、PVP対戦の判定にも星がそのまま入ります。',
            'ライン › チーム任務の通知を画面右下（自動取引表示の上）に移しました。',
          ],
        },
      ],
    },
    zh: {
      title: '1.2.0 更新公告 — 超越、机甲外观、宠物强化、矩阵每周奖励',
      summary: '军火商 Lv50 开放为装备栏升星的超越。新增机甲外观 30 种与套装 5 种、宠物强化、矩阵每周排名奖励，并让战斗画面与数值对齐。',
      sections: [
        {
          title: '新增',
          items: [
            '超越：军火商达到 Lv50（最高等级）后，军火商画面「装备」下方开放超越并显示超越指南。为装备栏升星至 ★10，提升该栏起源装备的攻击 · HP · 防御（每星 ×1.25）。',
            '材料超越核心可通过出售起源装备获得（含批量出售 · 自动抽取出售），每件 1 个。星级留在栏位而非装备上，换上更好的起源装备也照样生效。等待时间 ★1 为 6 小时 ~ ★10 为 72 小时，不会失败。',
            '调色板工坊 › 图鉴 › 机甲：5 套巨型机器人风格框架装甲（30 种外观）。每格用图纸碎片 800 + 名声 400 解锁，凑齐五格可获得机甲套装（74~78）效果和专属头像。',
            '宠物强化：奇点及以上宠物可用食粮和名声强化 +1、+2 …（最高 5 × (等级 + 1)）。每级副属性 +8% · 宠物攻击 +3%。',
            '矩阵攻击：新增每周排名奖励。周一 09:00 确定排名，在矩阵画面领取（第 1 名 = 我的最高阶段首次击破奖励 × 10 + 点券 100）。',
          ],
        },
        {
          title: '变更',
          items: [
            '［战斗］画面与数值已对齐。敌人在你的攻击命中瞬间倒下，击杀数 · 波次 · 敌人血条按画面中实际倒下的敌人计算。首领战 · 镇压列车 · 矩阵 · 特殊委托的血条也只在命中时减少。',
            '［战斗］植入体技能：关闭 AUTO 后用技能按钮手动使用（仅在查看战斗页签时；其他画面 · 离线与自动相同）。',
            'PVP · 决斗：取消 60 秒时间限制，战斗持续到一方倒下。60 秒后进入「过热」——再生与回复停止，造成的伤害每 5 秒增加。不再显示预计胜率。',
            '超越核心与星级由服务器核验，PVP 对战判定也会计入星级。',
            '线路 › 小队任务提醒移到了画面右下角（自动抽取提示上方）。',
          ],
        },
      ],
    },
    links: [
      { href: 'https://play.google.com/store/apps/details?id=com.datastation.neonstation', label: { ko: 'Google Play에서 받기', en: 'Get it on Google Play', ja: 'Google Playで入手', zh: '在 Google Play 下载' } },
      { href: 'https://apps.apple.com/kr/app/neon-station/id6838200756', label: { ko: 'App Store에서 받기', en: 'Get it on the App Store', ja: 'App Storeで入手', zh: '在 App Store 下载' } },
      { href: 'guide.html#g-unlock', label: { ko: '시작 가이드 · 초월', en: 'Starter guide · Transcend', ja: 'スタートガイド・超越', zh: '入门指南 · 超越' } },
      { href: 'news.html#2026-12-07-v1-1-9', label: { ko: '1.1.9 업데이트 안내', en: '1.1.9 update', ja: '1.1.9 アップデート', zh: '1.1.9 更新公告' } },
    ],
  },
  {
    id: '2026-12-07-v1-1-9',
    date: '2026-12-07',
    type: 'update',
    status: 'live',
    version: '1.1.9',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.1.9 업데이트 안내: PVP 실전 전투, 임플란트 기술 버튼, 라인 Lv50',
      summary: 'PVP와 채팅 결투가 확률이 아닌 실제 전투로 바뀌었습니다. 특수 의뢰 · 진압열차에서 임플란트 기술을 직접 쓸 수 있고, 라인은 최고 Lv50 · 정원 50명까지 커집니다.',
      sections: [
        {
          title: '바뀐 것',
          items: [
            'PVP · 채팅 결투가 실제 전투로 바뀌었습니다. 두 사람의 능력치(공격력 · 체력 · 방어 · 공격 속도 · 치명타 · 회피 · 펫 · 임플란트 기술)로 한 대씩 주고받아 승패가 정해집니다. 전투력이 높을수록 거의 이기고, 비슷할 때만 치명타 · 회피에 따라 갈립니다.',
            '승패는 서버가 판정합니다. 체력 바는 공격이 맞는 순간에만, 실제로 받은 피해만큼 줄어듭니다.',
            '라인 › 토큰 상점: 재화는 지금 내 특수 의뢰 보상(클리어한 최고 레벨)의 1.2배를 받습니다. 그만큼 토큰 값이 50~60으로 올랐습니다.',
            '라인 최고 레벨이 50으로, 정원이 최대 50명으로 늘었습니다.',
          ],
        },
        {
          title: '새로운 것',
          items: [
            '특수 의뢰 · 진압열차: 임플란트 기술 버튼이 생겼습니다. 막대가 다 차면 눌러 쓰세요(타격 기술은 적을 바로 쓰러뜨리거나 열차를 한 번 더 때리고, 회복 기술은 체력을 채웁니다). [전투] 탭은 예전처럼 자동입니다.',
            '라인 › 팀 임무: 같은 라인 승무원이 모집 중이고 내가 도울 수 있으면 화면 왼쪽 아래에 알림이 뜹니다. 누르면 팀 임무로 갑니다.',
          ],
        },
        {
          title: '고친 것',
          items: [
            '라인 › 노선 무전: 열면 최근 무전(맨 아래)부터 보이고, 새 무전이 오면 아래로 내려갑니다.',
            '영어 · 중국어 · 일본어에서 아이템 능력치와 일부 이름이 한국어로 보이던 문제를 고쳤습니다.',
          ],
        },
      ],
    },
    en: {
      title: '1.1.9 update — real PVP fights, implant skill buttons, Line Lv50',
      summary: 'PVP and chat duels are now real fights instead of odds. You can use implant skills yourself in Special Jobs and the Riot Train, and Lines grow to Lv50 with up to 50 members.',
      sections: [
        {
          title: 'Changed',
          items: [
            'PVP and chat duels are now real fights. Both players trade blows using their actual stats (Attack, HP, Defense, Attack speed, Crit, Evasion, pets and implant skills). The higher Combat Power almost always wins; only close matches are decided by crits and evasion.',
            'The server decides the result. HP bars drop only when an attack lands, by the actual damage taken.',
            'Line › Token Shop: currencies now give 1.2× your current Special Job reward (your highest cleared level). Token prices rose to 50–60 to match.',
            'Line max level is now 50, with up to 50 members.',
          ],
        },
        {
          title: 'New',
          items: [
            'Special Jobs and Riot Train: implant skill buttons added. Tap a skill when its bar is full (strike skills take down the current enemy or hit the train once more; heal skills restore HP). The [Battle] tab stays automatic.',
            'Line › Team Missions: when a crewmate in your Line is recruiting and you can help, a notice appears at the bottom left. Tap it to open Team Missions.',
          ],
        },
        {
          title: 'Fixed',
          items: [
            'Line › Line Radio: opens at the latest messages (bottom) and scrolls down when new ones arrive.',
            'Fixed item stats and some names showing in Korean in English, Chinese and Japanese.',
          ],
        },
      ],
    },
    ja: {
      title: '1.1.9 アップデートのお知らせ — PVPが実際の戦闘に、インプラント技術ボタン、ラインLv50',
      summary: 'PVPとチャット決闘が確率ではなく実際の戦闘になりました。特殊依頼・鎮圧列車ではインプラント技術を自分で使え、ラインは最高Lv50・定員50人まで大きくなります。',
      sections: [
        {
          title: '変更点',
          items: [
            'PVP・チャット決闘が実際の戦闘になりました。2人の能力値（攻撃力・HP・防御・攻撃速度・会心・回避・ペット・インプラント技術）で殴り合って勝敗が決まります。戦闘力が高いほどほぼ勝ち、近いときだけ会心・回避で決まります。',
            '勝敗はサーバーが判定します。HPバーは攻撃が当たった瞬間にだけ、実際に受けたダメージ分だけ減ります。',
            'ライン › トークンショップ：通貨は今の自分の特殊依頼報酬（クリアした最高レベル）の1.2倍を受け取れます。そのぶんトークンの値段が50〜60に上がりました。',
            'ラインの最高レベルが50に、定員が最大50人に増えました。',
          ],
        },
        {
          title: '新しい内容',
          items: [
            '特殊依頼・鎮圧列車：インプラント技術ボタンが追加されました。バーが満タンになったら押して使います（打撃技術は敵をすぐ倒すか列車をもう一度攻撃し、回復技術はHPを回復します）。［バトル］タブは今まで通り自動です。',
            'ライン › チーム任務：同じラインの乗務員が募集中で手伝えるとき、画面左下に通知が出ます。押すとチーム任務へ移動します。',
          ],
        },
        {
          title: '修正',
          items: [
            'ライン › 路線無線：開くと最新の無線（一番下）から表示され、新しい無線が来ると下へスクロールします。',
            '英語・中国語・日本語で、アイテムの能力値や一部の名前が韓国語で表示される問題を修正しました。',
          ],
        },
      ],
    },
    zh: {
      title: '1.1.9 更新公告 — PVP 改为真实战斗、植入体技能按钮、线路 Lv50',
      summary: 'PVP 与聊天决斗由概率判定改为真实战斗。特殊委托 · 镇压列车中可以亲手使用植入体技能，线路最高可达 Lv50、成员上限 50 人。',
      sections: [
        {
          title: '变更',
          items: [
            'PVP 与聊天决斗改为真实战斗。双方按实际属性（攻击力 · 体力 · 防御 · 攻击速度 · 暴击 · 闪避 · 宠物 · 植入体技能）轮流攻击决定胜负。战斗力越高基本必胜，只有接近时才由暴击 · 闪避决定。',
            '胜负由服务器判定。生命条只在攻击命中时，按实际受到的伤害减少。',
            '线路 › 代币商店：货币改为按当前特殊委托奖励（已通关的最高等级）的 1.2 倍发放，代币价格相应提高到 50~60。',
            '线路最高等级提高到 50，成员上限提高到 50 人。',
          ],
        },
        {
          title: '新增',
          items: [
            '特殊委托 · 镇压列车：新增植入体技能按钮。进度条充满后点击使用（打击技能立即击倒敌人或再打列车一次，恢复技能回复体力）。［战斗］页签仍为自动。',
            '线路 › 小队任务：同一线路的乘务员正在招募且你可以支援时，屏幕左下角会出现提示。点击即可前往小队任务。',
          ],
        },
        {
          title: '修复',
          items: [
            '线路 › 线路无线电：打开时从最新消息（最下方）显示，有新消息时自动移到最下方。',
            '修复了英语、中文、日语中物品属性和部分名称显示为韩语的问题。',
          ],
        },
      ],
    },
    links: [
      { href: 'https://play.google.com/store/apps/details?id=com.datastation.neonstation', label: { ko: 'Google Play에서 받기', en: 'Get it on Google Play', ja: 'Google Playで入手', zh: '在 Google Play 下载' } },
      { href: 'https://apps.apple.com/kr/app/neon-station/id6838200756', label: { ko: 'App Store에서 받기', en: 'Get it on the App Store', ja: 'App Storeで入手', zh: '在 App Store 下载' } },
      { href: 'news.html#2026-12-05-v1-1-8', label: { ko: '1.1.8 업데이트 안내', en: '1.1.8 update', ja: '1.1.8 アップデート', zh: '1.1.8 更新公告' } },
    ],
  },
  {
    id: '2026-12-05-v1-1-8',
    date: '2026-12-05',
    type: 'update',
    status: 'live',
    version: '1.1.8',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.1.8 업데이트 안내: 계정 중복 · 메뉴 멈춤 · 체력 바 수정, 팀 임무 도움 제한 해제',
      summary: '네트워크가 늦게 붙을 때 계정이 새로 만들어지던 문제, 임플란트 · 펫이 많을 때 메뉴가 멈추던 문제, 체력 바가 멈춰 있던 문제를 고쳤습니다.',
      sections: [
        {
          title: '고친 것',
          items: [
            '앱을 오래 내려 두었다가 네트워크가 붙기 전에 켜면 서버 계정이 새로 만들어져 라인 · PVP에서 다른 사람처럼 보이던 문제를 고쳤습니다.',
            '보유한 임플란트 · 펫이 많으면 메뉴를 열 때 앱이 멈추던 문제를 고쳤습니다.',
            '전투 · 진압열차에서 내 체력 바가 낮은 곳에 멈춰 있던 문제를 고쳤습니다. 방치 사냥 체력 바는 실제 받는 피해와 회복으로 줄고 찹니다.',
          ],
        },
        {
          title: '바뀐 것',
          items: [
            '라인 › 팀 임무: 하루 도움 5번 제한이 없어졌습니다. 성공 보상은 그날 임무가 정해질 때 함께 정해져 모집 전부터 보입니다.',
            '파레트 빌더 › 도감: 싱귤래리티 이상 외형은 도면 조각과 명성을 함께 써서 해금합니다(싱귤래리티 100 · 퀀텀 200 · 보이드 300 · 오리진 400).',
            '라인 › 토큰 상점: 재화(코인 · 크롬 · 식량 · 명성 · 칩)를 하루 20번까지 살 수 있습니다.',
          ],
        },
      ],
    },
    en: {
      title: '1.1.8 update — duplicate account, menu freeze and HP bar fixes, no Team Mission help limit',
      summary: 'Fixed a new account being made when the network connected late, menus freezing with many implants or pets, and HP bars getting stuck.',
      sections: [
        {
          title: 'Fixed',
          items: [
            'Fixed an issue where opening the app after a long break, before the network connected, created a new server account so you looked like a different player in Lines and PVP.',
            'Fixed the app freezing when opening the Implant or Pet menu with many items.',
            'Fixed your HP bar getting stuck low in Battle and the Riot Train. The idle-hunt HP bar now drops and refills with the actual damage taken and healing.',
          ],
        },
        {
          title: 'Changed',
          items: [
            'Line › Team Missions: the 5-helps-per-day limit is gone. Success rewards are set when the day\'s missions are drawn, so you can see them before recruiting.',
            'Palette Builder › Collection: looks of Singularity and above cost Fame along with Blueprint shards (Singularity 100 · Quantum 200 · Void 300 · Origin 400).',
            'Line › Token Shop: currencies (Coins · Chrome · Food · Fame · Chips) can be bought up to 20 times a day.',
          ],
        },
      ],
    },
    ja: {
      title: '1.1.8 アップデートのお知らせ — アカウント重複・メニュー停止・体力バーの修正、チーム任務の支援制限なし',
      summary: 'ネットワークへの接続が遅れたときにアカウントが新しく作られる問題、インプラント・ペットが多いとメニューが止まる問題、体力バーが止まる問題を修正しました。',
      sections: [
        {
          title: '修正',
          items: [
            'アプリを長く閉じたあと、ネットワークにつながる前に起動するとサーバーアカウントが新しく作られ、ライン・PVPで別人のように見えていた問題を修正しました。',
            'インプラント・ペットを多く持っているとメニューを開いたときにアプリが止まる問題を修正しました。',
            '戦闘・鎮圧列車で自分の体力バーが低い位置で止まる問題を修正しました。放置狩りの体力バーは実際に受けるダメージと回復で増減します。',
          ],
        },
        {
          title: '変更点',
          items: [
            'ライン › チーム任務：1日5回の支援制限をなくしました。成功報酬はその日の任務が決まるときに一緒に決まり、募集前から見られます。',
            'パレットビルダー › 図鑑：シンギュラリティ以上の外見は設計図の欠片と名声を両方使って解放します（シンギュラリティ100・クォンタム200・ヴォイド300・オリジン400）。',
            'ライン › トークンショップ：通貨（コイン・クローム・食料・名声・チップ）を1日20回まで購入できます。',
          ],
        },
      ],
    },
    zh: {
      title: '1.1.8 更新公告 — 修复账号重复、菜单卡死与生命条，小队任务取消支援次数限制',
      summary: '修复了网络连接较慢时会新建账号的问题、植入体 · 宠物较多时菜单卡死的问题，以及生命条停住不动的问题。',
      sections: [
        {
          title: '修复',
          items: [
            '修复了长时间关闭应用后、在网络连接前打开时会新建服务器账号，导致在线路和 PVP 中显示为另一名玩家的问题。',
            '修复了植入体 · 宠物数量多时打开菜单应用卡死的问题。',
            '修复了战斗 · 镇压列车中我的生命条停在低位的问题。挂机狩猎的生命条现在按实际受到的伤害和恢复增减。',
          ],
        },
        {
          title: '变更',
          items: [
            '线路 › 小队任务：取消每天支援 5 次的限制。成功奖励在当天任务确定时一并确定，招募前即可查看。',
            '调色板工坊 › 图鉴：奇点及以上外观需要同时消耗图纸碎片和名声解锁（奇点 100 · 量子 200 · 虚空 300 · 起源 400）。',
            '线路 › 代币商店：货币（金币 · 铬 · 食粮 · 名声 · 芯片）每天最多可购买 20 次。',
          ],
        },
      ],
    },
    links: [
      { href: 'https://play.google.com/store/apps/details?id=com.datastation.neonstation', label: { ko: 'Google Play에서 받기', en: 'Get it on Google Play', ja: 'Google Playで入手', zh: '在 Google Play 下载' } },
      { href: 'https://apps.apple.com/kr/app/neon-station/id6838200756', label: { ko: 'App Store에서 받기', en: 'Get it on the App Store', ja: 'App Storeで入手', zh: '在 App Store 下载' } },
      { href: 'news.html#2026-12-03-v1-1-7', label: { ko: '1.1.7 업데이트 안내', en: '1.1.7 update', ja: '1.1.7 アップデート', zh: '1.1.7 更新公告' } },
    ],
  },
  {
    id: '2026-12-03-v1-1-7',
    date: '2026-12-03',
    type: 'update',
    status: 'live',
    version: '1.1.7',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.1.7 업데이트 안내: 라인 팀 임무, 메트릭스 공격, 크리스마스, 패배 규칙',
      summary: '승무원과 함께하는 라인 팀 임무, 계정 Lv70부터 도전하는 메트릭스 공격, 크리스마스 외형 · 세트 · 배경음악이 추가되었습니다. 전투에서 지면 이제 이전 스테이지로 물러납니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            '라인 › 팀 임무: 매일 5개 중 2개를 골라 승무원을 모집하고, 함께한 승무원의 전투력 합으로 토벌합니다. 모집은 나를 포함해 최대 3명이고, 아무도 오지 않으면 취소되며 횟수는 돌려받습니다.',
            '팀 임무 보상: 모집한 사람은 크롬 · 식량 · 코인 · 칩을, 도운 사람은 토큰을 받습니다. 팀 임무 칭호 10종도 생겼습니다.',
            '온라인 › 메트릭스 공격(계정 Lv70): 사이보그 AI 보스 100단계에 하루 3번, 한 번에 30초 동안 도전합니다. 처음 쓰러뜨린 단계마다 크롬 · 식량 · 칩을 받고, 이번 주에 준 피해로 주간 메트릭스 랭킹이 매겨집니다.',
            '크리스마스: 파레트 빌더 › 도감 › 크리스마스에서 루돌프 · 산타 · 크리스마스 트리 외형 18종을 도면 조각과 명성으로 해금해 도색합니다. 세트 3종(71~73)을 맞추면 세트 효과와 전용 프로필 · 칭호를 받습니다.',
            '크리스마스 배경음악: 12월 1일부터 1월 6일까지 [전투] 탭을 누를 때 나오는 곡에 크리스마스 곡이 섞입니다.',
          ],
        },
        {
          title: '바뀐 것',
          items: [
            '전투: 보스 · 몹 상관없이 지면 이전 스테이지의 처음으로 물러납니다. 센 장비를 빼서 지금 자리의 몹을 이기지 못하면 쓰러지고 한 스테이지씩 물러납니다.',
            '보스전 체력 바가 실제 체력만큼 줄어듭니다. 보스 · 내 체력을 숫자로 보여 주고, 맞을 때마다 피해가 뜹니다.',
            '임플란트 · 펫에 잠금이 생겼습니다(분해 · 방출 · 일괄 판매에서 보호). 보유 목록은 40칸씩 [더 보기]로 펼쳐 메뉴가 가벼워졌습니다.',
            '라인 메뉴(노선 · 진압열차 · 팀 임무 · 승무원 · 다른 라인 · 노선 무전)가 화면 아래 한 상자로 모였습니다.',
            '시그니처 세트가 73종이 되어 「시그니처 마스터」 칭호 목표도 73종으로 늘었습니다.',
          ],
        },
      ],
    },
    en: {
      title: '1.1.7 update — Line Team Missions, Matrix Assault, Christmas, defeat rules',
      summary: 'Team Missions with your Line crew, Matrix Assault from account Lv70, and Christmas looks, sets and music have arrived. Losing a fight now sends you back to the previous stage.',
      sections: [
        {
          title: 'New',
          items: [
            'Line › Team Missions: each day pick 2 of 5 missions, recruit crew and win with your combined combat power. Up to 3 people including you; if no other crew member joins, the mission is canceled and your run is returned.',
            'Team Mission rewards: the recruiter gets Chrome · Food · Coins · Chips, helpers get Tokens. 10 new Team Mission titles.',
            'Online › Matrix Assault (account Lv70): take on 100 stages of cyborg AI bosses, 3 runs a day, 30 seconds each. Each stage cleared for the first time gives Chrome · Food · Chips, and the damage you deal this week ranks you on the weekly Matrix ranking.',
            'Christmas: in Palette Builder › Collection › Christmas, unlock 18 Rudolph · Santa · Christmas Tree looks with Blueprint shards and Fame and paint them on. Complete the 3 sets (71–73) for set effects and exclusive profiles and titles.',
            'Christmas music: from December 1 to January 6, a Christmas track joins the tracks that play when you tap the [Battle] tab.',
          ],
        },
        {
          title: 'Changed',
          items: [
            'Battle: losing to a boss or mob sends you back to the start of the previous stage. If you remove strong gear and can\'t beat the mobs where you are, you fall and retreat one stage at a time.',
            'Boss HP bars now drop by actual HP. Boss and player HP are shown as numbers, with damage popping on each hit.',
            'Implants and pets can now be locked (protected from dismantle · release · bulk sell). Owned lists show 40 at a time with [Show more], so the menus are lighter.',
            'The Line menu (Route · Riot Train · Team Missions · Crew · Other Lines · Line Radio) now sits in one box at the bottom of the screen.',
            'Signature Sets now number 73, so the 「Signature Master」 title goal rises to 73 too.',
          ],
        },
      ],
    },
    ja: {
      title: '1.1.7 アップデートのお知らせ — ラインのチーム任務、マトリックス攻撃、クリスマス、敗北ルール',
      summary: '乗務員と挑むラインのチーム任務、アカウントLv70から挑戦できるマトリックス攻撃、クリスマスの外見・セット・BGMが追加されました。戦闘で負けると前のステージに戻るようになりました。',
      sections: [
        {
          title: '新しい内容',
          items: [
            'ライン › チーム任務：毎日5つから2つを選んで乗務員を募集し、参加した乗務員の戦闘力の合計で討伐します。募集は自分を含めて最大3人。ほかの乗務員が誰も来なければ取り消され、回数は戻ります。',
            'チーム任務の報酬：募集した人はクローム・食料・コイン・チップ、手伝った人はトークン。チーム任務の称号10種が加わりました。',
            'オンライン › マトリックス攻撃（アカウントLv70）：サイボーグAIボス100段階に1日3回、1回30秒で挑みます。初めて倒した段階ごとにクローム・食料・チップがもらえ、今週与えたダメージで週間マトリックスランキングが決まります。',
            'クリスマス：パレットビルダー › 図鑑 › クリスマスで、ルドルフ・サンタ・クリスマスツリーの外見18種を設計図の欠片と名声で解放して塗装できます。セット3種（71〜73）をそろえるとセット効果と専用プロフィール・称号がもらえます。',
            'クリスマスBGM：12月1日から1月6日まで、［バトル］タブを押したときに流れる曲にクリスマスの曲が加わります。',
          ],
        },
        {
          title: '変更点',
          items: [
            '戦闘：ボス・雑魚に関係なく負けると前のステージの最初に戻ります。強い装備を外して今の場所の敵に勝てないと倒れ、1ステージずつ後退します。',
            'ボス戦の体力バーが実際の体力どおりに減ります。ボスと自分の体力を数字で表示し、命中ごとにダメージが出ます。',
            'インプラント・ペットにロックを追加しました（分解・放出・一括売却から保護）。所持リストは40マスずつ［もっと見る］で展開し、メニューが軽くなりました。',
            'ラインのメニュー（路線・鎮圧列車・チーム任務・乗務員・ほかのライン・路線無線）が画面下の1つの枠にまとまりました。',
            'シグネチャーセットが73種になり、「シグネチャーマスター」称号の目標も73種に増えました。',
          ],
        },
      ],
    },
    zh: {
      title: '1.1.7 更新公告 — 线路小队任务、矩阵攻击、圣诞、战败规则',
      summary: '新增与乘务员共同执行的线路小队任务、账号 Lv70 起可挑战的矩阵攻击，以及圣诞外观 · 套装 · 背景音乐。战斗失败后现在会退回上一关。',
      sections: [
        {
          title: '新增',
          items: [
            '线路 › 小队任务：每天从 5 个任务中选 2 个招募乘务员，以参与乘务员的战力总和讨伐。招募最多 3 人（含自己）；若没有其他乘务员加入，任务取消并返还次数。',
            '小队任务奖励：招募者获得铬 · 食粮 · 金币 · 芯片，协助者获得代币。新增 10 个小队任务称号。',
            '在线 › 矩阵攻击（账号 Lv70）：挑战 100 阶段的赛博格 AI 首领，每天 3 次，每次 30 秒。每个首次击破的阶段可获得铬 · 食粮 · 芯片，并按本周造成的伤害进入每周矩阵排行。',
            '圣诞：在 调色板工坊 › 图鉴 › 圣诞 中，用图纸碎片和名声解锁鲁道夫 · 圣诞老人 · 圣诞树外观 18 种并涂装。凑齐 3 个套装（71~73）可获得套装效果与专属头像 · 称号。',
            '圣诞背景音乐：12 月 1 日至 1 月 6 日，点击［战斗］页签时播放的曲目中会加入圣诞曲。',
          ],
        },
        {
          title: '变更',
          items: [
            '战斗：无论败给首领还是小怪，都会退回上一关的开头。卸下强力装备后若打不过当前小怪，就会倒下并逐关后退。',
            '首领战体力条按实际体力减少。以数字显示首领与自身体力，每次命中都会显示伤害。',
            '植入体 · 宠物新增锁定（防止分解 · 放生 · 批量出售）。持有列表每次显示 40 格，可用［查看更多］展开，菜单更流畅。',
            '线路菜单（线路 · 镇压列车 · 小队任务 · 乘务员 · 其他线路 · 线路无线电）集中到画面下方的一个框中。',
            '签名套装增至 73 种，「签名大师」称号的目标也随之增至 73 种。',
          ],
        },
      ],
    },
    links: [
      { href: 'https://play.google.com/store/apps/details?id=com.datastation.neonstation', label: { ko: 'Google Play에서 받기', en: 'Get it on Google Play', ja: 'Google Playで入手', zh: '在 Google Play 下载' } },
      { href: 'https://apps.apple.com/kr/app/neon-station/id6838200756', label: { ko: 'App Store에서 받기', en: 'Get it on the App Store', ja: 'App Storeで入手', zh: '在 App Store 下载' } },
      { href: 'news.html#2026-12-01-v1-1-6', label: { ko: '1.1.6 업데이트 안내', en: '1.1.6 update', ja: '1.1.6 アップデート', zh: '1.1.6 更新公告' } },
    ],
  },
  {
    id: '2026-12-01-v1-1-6',
    date: '2026-12-01',
    type: 'update',
    status: 'live',
    version: '1.1.6',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.1.6 업데이트 안내: 아이폰 복귀 레벨업 수정, 장비 Lv50, 진압열차 끝까지',
      summary: '아이폰에서 앱을 다시 켤 때 비운 시간만큼 레벨이 한꺼번에 오르던 문제를 고쳤습니다. 진압열차는 쓰러질 때까지 싸우고, 무기상은 다음 등급 전에 지금 등급 Lv50까지 나옵니다.',
      sections: [
        {
          title: '고친 것',
          items: [
            '아이폰에서 앱을 내렸다가 다시 켜면 자리를 비운 시간만큼 사냥 · 경험치가 한꺼번에 들어가 레벨이 오르던 문제를 고쳤습니다. 비운 시간은 오프라인 보상(코인)으로 정산됩니다.',
            '보스전이 실제 전투 시간만큼 진행됩니다. 제한 시간 30초 안에 잡지 못하면 30초를 모두 채운 뒤 끝납니다.',
            '머리 장비 일부의 착용 그림 오류를 고쳤습니다.',
          ],
        },
        {
          title: '바뀐 것',
          items: [
            '무기상 장비: 다음 등급이 나오기 전(다음 등급 해금 바로 전 레벨)에 지금 등급 Lv50까지 나올 수 있습니다. 아이템 레벨 표시만 새 기준으로 바뀌고 능력치는 그대로입니다.',
            '진압열차: 공격 1번은 쓰러질 때까지 싸웁니다. 10초가 지나면 열차가 폭주해 내 공격력의 20배로 때리고, 피해는 전투력 × 0.8 × 버틴 초입니다. 방어 · HP · 회복이 높을수록 오래 버텨 더 많이 칩니다.',
            '배경음악: 전투 장면(특수 의뢰 · PVP · 개인 대전 · 보스전 · 진압열차)과 무기상 말고는 모든 메뉴에서 같은 곡이 이어집니다. [전투] 탭을 누를 때마다 6곡 중 하나로 바뀝니다.',
            '시그니처 세트 최초 발견자 표시와 발견 채팅을 없앴습니다.',
          ],
        },
      ],
    },
    en: {
      title: '1.1.6 update — iPhone return fix, gear Lv50, Riot Train to the end',
      summary: 'Fixed iPhone giving a burst of levels for the time away when you reopen the app. The Riot Train is now fought until you fall, and the Arms Dealer can give Lv50 of your current grade before the next grade.',
      sections: [
        {
          title: 'Fixed',
          items: [
            'Fixed an iPhone issue where reopening the app after leaving it added all the hunting and XP from the time away at once, raising your level. Time away is now settled as offline rewards (Coins).',
            'Boss fights now last as long as the actual battle. If you can\'t defeat the boss within the 30-second limit, the fight ends after the full 30 seconds.',
            'Fixed errors in how some headgear looks when worn.',
          ],
        },
        {
          title: 'Changed',
          items: [
            'Arms Dealer gear: your current grade can now reach Lv50 before the next grade appears (the level right before the next grade unlocks). Only the item level display uses the new scale; stats are unchanged.',
            'Riot Train: each attack is a fight until you fall. After 10 seconds the train goes berserk and hits for 20× your attack. Damage = combat power × 0.8 × seconds survived. The more defense, HP and regen you have, the longer you last and the more you deal.',
            'Background music: every menu now keeps playing the same track, except battle scenes (Special Jobs · PVP · personal duels · boss fights · Riot Train) and the Arms Dealer. Each time you tap the [Battle] tab, it switches to one of 6 tracks.',
            'Removed the Signature Set first-discoverer display and discovery chat messages.',
          ],
        },
      ],
    },
    ja: {
      title: '1.1.6 アップデートのお知らせ — iPhone復帰時のレベルアップ修正、装備Lv50、鎮圧列車は倒れるまで',
      summary: 'iPhoneでアプリを再び開いたとき、離れていた時間ぶんレベルが一度に上がっていた問題を修正しました。鎮圧列車は倒れるまで戦い、武器商は次の等級の前に今の等級のLv50まで出ます。',
      sections: [
        {
          title: '修正',
          items: [
            'iPhoneでアプリを閉じてから再び開くと、離れていた時間ぶんの狩り・経験値が一度に入りレベルが上がっていた問題を修正しました。離れていた時間はオフライン報酬（コイン）として精算されます。',
            'ボス戦は実際の戦闘時間だけ進むようになりました。制限時間30秒以内に倒せなければ、30秒をすべて使い切ってから終わります。',
            '一部の頭装備の着用見た目の不具合を修正しました。',
          ],
        },
        {
          title: '変更点',
          items: [
            '武器商の装備：次の等級が出る前（次の等級が解放される1つ前のレベル）に、今の等級のLv50まで出るようになりました。アイテムレベルの表示だけが新しい基準になり、能力値は変わりません。',
            '鎮圧列車：1回の攻撃は倒れるまで戦います。10秒を過ぎると列車が暴走し、自分の攻撃力の20倍で攻撃してきます。ダメージ = 戦闘力 × 0.8 × 耐えた秒数です。防御・HP・回復が高いほど長く耐え、多くのダメージを与えます。',
            'BGM：戦闘シーン（特殊依頼・PVP・個人対戦・ボス戦・鎮圧列車）と武器商以外は、すべてのメニューで同じ曲が続きます。［バトル］タブを押すたびに6曲のうち1曲に変わります。',
            'シグネチャーセットの最初の発見者表示と発見チャットをなくしました。',
          ],
        },
      ],
    },
    zh: {
      title: '1.1.6 更新公告 — 修复 iPhone 返回时升级、装备 Lv50、镇压列车战至倒下',
      summary: '修复了在 iPhone 上重新打开应用时，按离开时长一次性升级的问题。镇压列车改为战斗到倒下为止，军火商在下一等级出现前可出当前等级 Lv50。',
      sections: [
        {
          title: '修复',
          items: [
            '修复了在 iPhone 上将应用切到后台再打开时，离开期间的狩猎与经验一次性加入导致等级提升的问题。离开的时间将按离线奖励（金币）结算。',
            '首领战现在按实际战斗时间进行。若未能在 30 秒时限内击败首领，将在完整的 30 秒后结束。',
            '修复了部分头部装备穿戴外观的错误。',
          ],
        },
        {
          title: '变更',
          items: [
            '军火商装备：在下一等级出现之前（下一等级解锁的前一级），当前等级最高可出现 Lv50。只有物品等级的显示改用新标准，属性不变。',
            '镇压列车：每次攻击都会战斗到倒下为止。10 秒后列车暴走，以你攻击力的 20 倍发起攻击。伤害 = 战斗力 × 0.8 × 坚持的秒数。防御、体力与恢复越高，坚持越久，造成的伤害越多。',
            '背景音乐：除了战斗场景（特殊委托 · PVP · 个人对战 · 首领战 · 镇压列车）和军火商外，所有菜单都会持续播放同一首曲子。每次点击［战斗］页签都会换成 6 首中的一首。',
            '移除了签名套装的首位发现者显示和发现聊天消息。',
          ],
        },
      ],
    },
    links: [
      { href: 'https://play.google.com/store/apps/details?id=com.datastation.neonstation', label: { ko: 'Google Play에서 받기', en: 'Get it on Google Play', ja: 'Google Playで入手', zh: '在 Google Play 下载' } },
      { href: 'https://apps.apple.com/kr/app/neon-station/id6838200756', label: { ko: 'App Store에서 받기', en: 'Get it on the App Store', ja: 'App Storeで入手', zh: '在 App Store 下载' } },
      { href: 'news.html#2026-11-29-v1-1-5', label: { ko: '1.1.5 업데이트 안내', en: '1.1.5 update', ja: '1.1.5 アップデート', zh: '1.1.5 更新公告' } },
    ],
  },
  {
    id: '2026-11-29-v1-1-5',
    date: '2026-11-29',
    type: 'update',
    status: 'live',
    version: '1.1.5',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.1.5 업데이트 안내: 시그니처 세트 70종, 프리셋 도색 보기, 특수 의뢰 난이도',
      summary: '시그니처 세트 30종(41~70)이 더해져 세트가 70종이 됩니다. 파레트 빌더 프리셋에서 부위별 도색을 바로 볼 수 있고, 특수 의뢰 난이도가 레벨 구간별로 바뀝니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            '시그니처 세트 30종(41~70)이 새로 추가됐습니다. 세트마다 프레임 · 프로필 · 오라 · 칭호가 있고, 세트 45 · 55 · 65종 발견 칭호도 생겼습니다.',
            '새 세트는 아이템 Lv26 이상의 상위 외형으로 맞춥니다. 세트끼리 겹치는 외형은 없습니다.',
            '파레트 빌더 프리셋 아래에 머리 · 몸통 · 하의 · 신발 · 무기 5칸으로 어떤 도색이 들어 있는지 보입니다.',
          ],
        },
        {
          title: '바뀐 것',
          items: [
            '특수 의뢰: 요구 전투력이 레벨 구간마다 다르게 오릅니다. Lv60까지는 이전보다 높아 초반부터 전투력을 키워야 하고, Lv66 무렵부터는 이전보다 낮아 높은 레벨에서도 꾸준히 오를 수 있습니다. 보상은 그대로입니다.',
            '이미 의뢰 Lv10~30 근처라면 다음 레벨이 한동안 막힐 수 있습니다. 그동안은 클리어한 레벨을 [소탕]해 보상을 받으세요.',
            '세트 힌트 조각은 이제 플레이 기록(스테이지 · 보스 · 의뢰 · 상인 · 피트)으로만 열립니다. 명성으로 힌트를 사는 기능은 없어졌고, 이미 산 힌트는 그대로 남습니다.',
          ],
        },
        {
          title: '고친 것',
          items: [
            '리퍼메딕 레벨 조건의 힌트(「시제 프레임」 · 「플레이그 정화반」)가 레벨을 달성해도 열리지 않던 문제를 고쳤습니다.',
            'Google 계정 연동이 실패하면 「로그인 창을 열지 못했습니다」 한 문구만 나오던 것을, 원인 번호와 함께 알려 드리도록 바꿨습니다. 오류가 계속되면 화면에 나온 번호를 고객 지원으로 보내 주세요.',
          ],
        },
        {
          title: '운영',
          items: [
            '업데이트 때 채팅에 자동으로 올라가던 공지를 없앴습니다. 업데이트 소식은 운영자가 직접 올립니다.',
          ],
        },
      ],
    },
    en: {
      title: '1.1.5 update — 70 Signature Sets, preset paint view, Special Job difficulty',
      summary: '30 new Signature Sets (41–70) bring the total to 70. Palette Builder presets now show the paint in each slot, and Special Job difficulty changes by level range.',
      sections: [
        {
          title: 'New',
          items: [
            '30 new Signature Sets (41–70) have been added. Each set has a frame · profile · aura · title, and there are new titles for discovering 45 · 55 · 65 sets.',
            'The new sets use upper looks (item Lv26 and above). No look is shared between sets.',
            'Palette Builder presets now show which paint is in each of the 5 slots below them: head · body · legs · feet · weapon.',
          ],
        },
        {
          title: 'Changed',
          items: [
            'Special Jobs: required combat power now rises differently by level range. Up to Lv60 it is higher than before, so you need to build power early; from around Lv66 it is lower than before, so you can keep climbing at high levels. Rewards are unchanged.',
            'If your jobs are already around Lv10–30, the next level may be blocked for a while. Meanwhile, use [Sweep] on cleared levels to collect rewards.',
            'Set hint fragments now unlock only through play records (stages · bosses · jobs · merchants · Pit). Buying hints with Fame has been removed; hints you already bought stay.',
          ],
        },
        {
          title: 'Fixed',
          items: [
            'Fixed hints with a Ripper Medic level condition (「Prototype Frame」 · 「Plague Purifiers」) not unlocking after reaching the level.',
            'When Google account linking fails, the message used to say only 「Couldn\'t open the sign-in window」. It now shows the cause code too. If the error continues, send the code on screen to support.',
          ],
        },
        {
          title: 'Operations',
          items: [
            'The notice that was posted to chat automatically on each update has been removed. Update news is now posted by the operator.',
          ],
        },
      ],
    },
    ja: {
      title: '1.1.5 アップデートのお知らせ — シグネチャーセット70種、プリセットの塗装表示、特殊依頼の難易度',
      summary: 'シグネチャーセット30種（41〜70）が加わり、セットは70種になります。パレットビルダーのプリセットで部位ごとの塗装をすぐ確認でき、特殊依頼の難易度がレベル帯ごとに変わります。',
      sections: [
        {
          title: '新しい内容',
          items: [
            'シグネチャーセット30種（41〜70）が新しく追加されました。セットごとにフレーム・プロフィール・オーラ・称号があり、セット45・55・65種発見の称号も増えました。',
            '新しいセットはアイテムLv26以上の上位外見でそろえます。セット同士で重なる外見はありません。',
            'パレットビルダーのプリセットの下に、頭・胴・下・靴・武器の5マスでどの塗装が入っているか表示されます。',
          ],
        },
        {
          title: '変更点',
          items: [
            '特殊依頼：要求戦闘力がレベル帯ごとに異なる幅で上がります。Lv60までは以前より高く、序盤から戦闘力を育てる必要があります。Lv66あたりからは以前より低く、高レベルでも着実に上がれます。報酬は変わりません。',
            'すでに依頼がLv10〜30あたりの場合、次のレベルがしばらく越えられないことがあります。そのあいだはクリア済みのレベルを［掃討］して報酬を受け取ってください。',
            'セットのヒント断片はプレイ記録（ステージ・ボス・依頼・商人・ピット）でのみ開くようになりました。名声でヒントを買う機能はなくなり、すでに買ったヒントはそのまま残ります。',
          ],
        },
        {
          title: '修正',
          items: [
            'リッパーメディックのレベル条件のヒント（「試作フレーム」・「プレイグ浄化班」）がレベルを達成しても開かない問題を修正しました。',
            'Googleアカウント連携に失敗したとき「ログイン画面を開けませんでした」の一文だけが出ていたのを、原因の番号もあわせて表示するようにしました。エラーが続く場合は、画面に出た番号をサポートへお送りください。',
          ],
        },
        {
          title: '運営',
          items: [
            'アップデートのたびにチャットへ自動で投稿されていたお知らせをなくしました。アップデート情報は運営が直接お知らせします。',
          ],
        },
      ],
    },
    zh: {
      title: '1.1.5 更新公告 — 签名套装 70 种、预设涂装一览、特殊委托难度',
      summary: '新增 30 种签名套装（41~70），套装共 70 种。调色板工坊的预设可直接查看各部位涂装，特殊委托难度按等级区间调整。',
      sections: [
        {
          title: '新增',
          items: [
            '新增了 30 种签名套装（41~70）。每个套装都有边框 · 头像 · 光环 · 称号，并新增了发现 45 · 55 · 65 种套装的称号。',
            '新套装需用物品 Lv26 以上的高阶外观凑齐。不同套装之间没有重复的外观。',
            '调色板工坊的预设下方会以头部 · 身体 · 下装 · 鞋子 · 武器 5 格显示放入了哪些涂装。',
          ],
        },
        {
          title: '变更',
          items: [
            '特殊委托：要求战斗力按等级区间以不同幅度提高。Lv60 之前比以前更高，需要尽早提升战斗力；约 Lv66 起比以前更低，高等级也能持续提升。奖励不变。',
            '如果委托已在 Lv10~30 附近，下一级可能会暂时过不去。这段时间请对已通关的等级使用［扫荡］领取奖励。',
            '套装提示碎片现在只能通过游戏记录（关卡 · 首领 · 委托 · 商人 · 斗场）解锁。用名声购买提示的功能已移除，已购买的提示会保留。',
          ],
        },
        {
          title: '修复',
          items: [
            '修复了义体医生等级条件的提示（「试制框架」 · 「瘟疫净化组」）达到等级后仍未解锁的问题。',
            'Google 账号绑定失败时，以前只显示「无法打开登录窗口」一句话，现在会一并显示原因编号。若错误持续，请把画面上的编号发送给客服。',
          ],
        },
        {
          title: '运营',
          items: [
            '移除了每次更新时自动发到聊天中的公告。更新消息改由运营人员直接发布。',
          ],
        },
      ],
    },
    links: [
      { href: 'https://play.google.com/store/apps/details?id=com.datastation.neonstation', label: { ko: 'Google Play에서 받기', en: 'Get it on Google Play', ja: 'Google Playで入手', zh: '在 Google Play 下载' } },
      { href: 'https://apps.apple.com/kr/app/neon-station/id6838200756', label: { ko: 'App Store에서 받기', en: 'Get it on the App Store', ja: 'App Storeで入手', zh: '在 App Store 下载' } },
      { href: 'support/', label: { ko: '고객 지원', en: 'Support (Korean)', ja: 'サポート', zh: '客服（韩文）' } },
    ],
  },
  {
    id: '2026-11-29-launch',
    date: '2026-11-29',
    type: 'notice',
    status: 'live',
    version: '1.1.4',
    platforms: ['Android', 'iOS'],
    ko: {
      title: 'Google Play 정식 출시, 이제 아이폰과 안드로이드 모두에서',
      summary: 'Neon Station이 Google Play에 정식 출시되었습니다. 이제 App Store와 Google Play 두 곳에서 무료로 받을 수 있습니다.',
      sections: [
        {
          title: '설치',
          items: [
            '안드로이드: Google Play에서 「Neon Station」을 검색하거나 아래 [Google Play에서 받기]를 누르세요.',
            '아이폰 · 아이패드: App Store에서 「Neon Station」을 검색하거나 아래 [App Store에서 받기]를 누르세요.',
            '컴퓨터로 보고 있다면 첫 화면 「지금 받기」의 QR 코드를 휴대폰 카메라로 비추면 설치 화면이 열립니다.',
          ],
        },
        {
          title: '안내',
          items: [
            '두 스토어 모두 1.1.4 버전입니다(게스트 백업 · 복구 코드, 일본어 포함).',
            '비공개 테스트에 참여하셨던 분은 같은 앱으로 정식 버전 업데이트를 받습니다. 테스트에 함께해 주셔서 감사합니다.',
            '기기를 바꿀 예정이라면 프로필 › 계정 연동에서 계정을 연결하거나 복구 코드를 만들어 두세요.',
          ],
        },
      ],
    },
    en: {
      title: 'Out now on Google Play — on iPhone and Android',
      summary: 'Neon Station is out on Google Play. You can now get it free on both the App Store and Google Play.',
      sections: [
        {
          title: 'Install',
          items: [
            'Android: search 「Neon Station」 on Google Play or tap [Get it on Google Play] below.',
            'iPhone and iPad: search 「Neon Station」 on the App Store or tap [Get it on the App Store] below.',
            'On a computer? Point your phone camera at the QR codes under 「Get the game」 on the home page to open the store page.',
          ],
        },
        {
          title: 'Good to know',
          items: [
            'Both stores have version 1.1.4 (guest backup, recovery codes and Japanese included).',
            'If you joined the closed test, the same app updates to the full release. Thank you for testing with us.',
            'If you plan to change devices, link an account or make a recovery code in Profile › Account Link.',
          ],
        },
      ],
    },
    ja: {
      title: 'Google Playで正式リリース — iPhoneでもAndroidでも',
      summary: 'Neon StationがGoogle Playで正式リリースされました。App StoreとGoogle Playの両方で無料でダウンロードできます。',
      sections: [
        {
          title: 'インストール',
          items: [
            'Android：Google Playで「Neon Station」を検索するか、下の［Google Playで入手］を押してください。',
            'iPhone・iPad：App Storeで「Neon Station」を検索するか、下の［App Storeで入手］を押してください。',
            'パソコンでご覧の場合は、トップページ「今すぐ入手」のQRコードをスマホのカメラで読み取るとインストール画面が開きます。',
          ],
        },
        {
          title: 'ご案内',
          items: [
            '両ストアともバージョン1.1.4です（ゲストバックアップ・復旧コード、日本語を含む）。',
            'クローズドテストに参加された方は、同じアプリのまま正式版にアップデートされます。テストへのご協力ありがとうございました。',
            '端末を変える予定がある場合は、プロフィール › アカウント連携でアカウントをつなぐか、復旧コードを作成しておいてください。',
          ],
        },
      ],
    },
    zh: {
      title: 'Google Play 正式上线 — iPhone 与 Android 都能玩',
      summary: 'Neon Station 已在 Google Play 正式上线。现在可以在 App Store 和 Google Play 免费下载。',
      sections: [
        {
          title: '安装',
          items: [
            'Android：在 Google Play 搜索「Neon Station」，或点击下方［在 Google Play 下载］。',
            'iPhone · iPad：在 App Store 搜索「Neon Station」，或点击下方［在 App Store 下载］。',
            '如果正在用电脑浏览，用手机相机扫描首页「立即下载」中的二维码即可打开安装页面。',
          ],
        },
        {
          title: '说明',
          items: [
            '两家商店均为 1.1.4 版本（包含游客备份 · 恢复码与日语）。',
            '参加过封闭测试的玩家，会在同一个应用中更新为正式版。感谢各位参与测试。',
            '若计划更换设备，请在 资料 › 账号绑定 中绑定账号或生成恢复码。',
          ],
        },
      ],
    },
    links: [
      { href: 'https://play.google.com/store/apps/details?id=com.datastation.neonstation', label: { ko: 'Google Play에서 받기', en: 'Get it on Google Play', ja: 'Google Playで入手', zh: '在 Google Play 下载' } },
      { href: 'https://apps.apple.com/kr/app/neon-station/id6838200756', label: { ko: 'App Store에서 받기', en: 'Get it on the App Store', ja: 'App Storeで入手', zh: '在 App Store 下载' } },
      { href: 'guide.html', label: { ko: '시작 가이드', en: 'Starter guide', ja: 'スタートガイド', zh: '入门指南' } },
    ],
  },
  {
    id: '2026-11-27-v1-1-4',
    date: '2026-11-27',
    type: 'update',
    status: 'live',
    version: '1.1.4',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.1.4 업데이트 안내: 게스트 백업 · 복구 코드, 방어 계산, 일본어',
      summary: '연동하지 않은 게스트 계정도 진행이 서버에 자동으로 백업되고, 복구 코드로 다시 불러올 수 있습니다. 전투력의 방어 계산이 장비 기준으로 바뀌고, 일본어를 고를 수 있습니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            '게스트 계정도 진행이 10분마다, 그리고 앱을 내릴 때 서버에 자동으로 백업됩니다.',
            '프로필 › 계정 연동 아래에서 16자리 「복구 코드」를 만들 수 있습니다. 앱을 다시 설치했다면 종족 선택 화면이나 프로필에서 코드를 넣어 진행을 불러옵니다.',
            '복구 코드는 만든 기기에서만 다시 볼 수 있습니다. 메모 앱이나 사진으로 따로 보관하세요. 잃어버렸다면 [새 코드 만들기]로 바꿀 수 있습니다.',
            '[전투] · [프로필] 능력치에 근거리 · 원거리 공격력이 보입니다. 장착한 무기 종류와 다르면 「(무기 다름)」이 붙습니다.',
            '노선 무전에 「11/27 09:05」처럼 날짜가 보입니다.',
            '프로필 › 설정 › 언어에서 日本語를 고를 수 있습니다. 일본어 기기에서는 처음부터 일본어로 시작합니다.',
            '새 펫에 공격 동작이 생기고, 투구와 장비 착용 모습이 아이콘과 같아집니다.',
          ],
        },
        {
          title: '바뀐 것',
          items: [
            '전투력의 방어 계산이 계정 레벨 대신 장비 기준으로 바뀌었습니다. 방어를 올리면 높은 등급에서도 전투력이 오릅니다.',
            '방치 사냥 · 보스전에서 실제로 받는 피해는 그대로입니다.',
            'PVP 랭킹의 전투력 숫자는 각자 1.1.4로 처음 접속할 때 한 번 바뀝니다.',
          ],
        },
        {
          title: '고친 것',
          items: [
            '아이폰에서 시그니처 세트를 발견할 때 화면이 멈추던 문제를 고쳤습니다. 이제 다른 창이 모두 닫힌 뒤에 발견 알림이 뜹니다.',
          ],
        },
        {
          title: '운영',
          items: [
            '앱 안정성을 위해 충돌 기록(기기 모델 · OS 버전 · 앱 버전 · 오류 내용)을 모읍니다. 이름 · 계정 id · 화면 캡처는 보내지 않습니다.',
            '신고된 채팅 글을 운영자가 더 빨리 확인하도록 알림을 붙였습니다.',
            '이 내용에 맞춰 개인정보처리방침을 고쳤습니다(12월 4일 시행).',
          ],
        },
      ],
    },
    en: {
      title: '1.1.4 update — guest backup, recovery code, defense formula, Japanese',
      summary: 'Guest accounts without a linked account now back up progress to the server, and you can load it again with a recovery code. Defense in combat power now comes from your gear, and Japanese is available.',
      sections: [
        {
          title: 'New',
          items: [
            'Guest accounts now back up progress to the server every 10 minutes and when you close the app.',
            'Under Profile › Account Link you can make a 16-digit recovery code. After a reinstall, enter the code on the race select screen or in Profile to load your progress.',
            'A recovery code shows again only on the device that made it. Keep it in a notes app or a screenshot. If you lose it, tap [Create new code] to replace it.',
            'Battle and Profile stats now show Melee Attack and Ranged Attack. When the bonus does not match your weapon type, it shows 「(other weapon)」.',
            'Line Radio messages now show the date, for example 「11/27 09:05」.',
            'Japanese is available in Profile › Settings › Language. Devices set to Japanese start in Japanese.',
            'New pets get attack animations, and helmets and worn gear now match their icons.',
          ],
        },
        {
          title: 'Changed',
          items: [
            'Defense in combat power now comes from your gear, not your account level. Raising defense now raises combat power at high grades too.',
            'Damage you actually take while idle hunting and in boss fights does not change.',
            'Your PVP ranking power changes once, the first time you sign in on 1.1.4.',
          ],
        },
        {
          title: 'Fixed',
          items: [
            'Fixed the iPhone screen freezing when you discover a Signature Set. The discovery alert now opens after all other windows close.',
          ],
        },
        {
          title: 'Operations',
          items: [
            'To keep the app stable, we collect crash reports (device model, OS version, app version, error details). Names, account ids and screenshots are not sent.',
            'Reported chat messages now alert the operator so they are checked sooner.',
            'The privacy policy is updated to match (in effect December 4).',
          ],
        },
      ],
    },
    ja: {
      title: '1.1.4 アップデートのお知らせ — ゲストバックアップ・復旧コード、防御計算、日本語',
      summary: '連携していないゲストアカウントも進行がサーバーに自動でバックアップされ、復旧コードで読み込めるようになりました。戦闘力の防御計算が装備基準に変わり、日本語を選べるようになりました。',
      sections: [
        {
          title: '新しい内容',
          items: [
            'ゲストアカウントも、10分ごととアプリを閉じたときに進行がサーバーへ自動でバックアップされます。',
            'プロフィール › アカウント連携の下で16桁の「復旧コード」を作成できます。再インストールしたときは、種族選択画面またはプロフィールでコードを入力して進行を読み込みます。',
            '復旧コードは作成した端末でのみ再表示できます。メモアプリや写真で別に保管してください。なくした場合は［新しいコードを作成］で作り直せます。',
            'バトル・プロフィールの能力値に近接攻撃力・遠距離攻撃力が表示されます。装備中の武器の種類と違う場合は「(武器違い)」と表示されます。',
            '路線無線に「11/27 09:05」のように日付が表示されます。',
            'プロフィール › 設定 › 言語で日本語を選べます。日本語の端末では最初から日本語で始まります。',
            '新しいペットに攻撃モーションが追加され、兜と装備の着用イラストがアイコンと同じになります。',
          ],
        },
        {
          title: '変更点',
          items: [
            '戦闘力の防御計算が、アカウントレベルではなく装備基準に変わりました。防御を上げると高い等級でも戦闘力が上がります。',
            '放置狩り・ボス戦で実際に受けるダメージは変わりません。',
            'PVPランキングの戦闘力は、各自が1.1.4で初めて接続したときに一度だけ変わります。',
          ],
        },
        {
          title: '修正',
          items: [
            'iPhoneでシグネチャーセットを発見したときに画面が止まる問題を修正しました。発見の通知は、ほかのウィンドウがすべて閉じたあとに表示されます。',
          ],
        },
        {
          title: '運営',
          items: [
            'アプリの安定性のため、クラッシュ記録（端末モデル・OSバージョン・アプリバージョン・エラー内容）を収集します。名前・アカウントID・画面キャプチャは送信しません。',
            '通報されたチャットを運営がより早く確認できるよう、通知を追加しました。',
            'これに合わせてプライバシーポリシーを改定しました（12月4日施行）。',
          ],
        },
      ],
    },
    zh: {
      title: '1.1.4 更新公告 — 游客备份 · 恢复码、防御计算、日语',
      summary: '未绑定账号的游客账号也会将进度自动备份到服务器，并可用恢复码重新读取。战力中的防御计算改为以装备为准，并新增日语。',
      sections: [
        {
          title: '新增',
          items: [
            '游客账号每 10 分钟以及关闭应用时，进度会自动备份到服务器。',
            '可在 资料 › 账号绑定 下方生成 16 位「恢复码」。重新安装后，在种族选择界面或资料中输入恢复码即可读取进度。',
            '恢复码只能在生成它的设备上再次查看。请用备忘录或截图另行保存。若遗失，可点击［生成新码］更换。',
            '战斗 · 资料的属性中显示近战攻击力与远程攻击力。与所装备武器类型不同时，会标注「(武器不符)」。',
            '线路无线电显示日期，例如「11/27 09:05」。',
            '可在 资料 › 设置 › 语言 中选择日本語。日语设备首次启动即为日语。',
            '新宠物增加攻击动作，头盔与装备穿戴外观改为与图标一致。',
          ],
        },
        {
          title: '变更',
          items: [
            '战力中的防御计算由账号等级改为以装备为准。提升防御后，在高等级下战力也会上升。',
            '放置狩猎与首领战中实际受到的伤害不变。',
            'PVP 排行榜中的战力数字会在各位首次以 1.1.4 登录时变化一次。',
          ],
        },
        {
          title: '修复',
          items: [
            '修复了 iPhone 上发现签名套装时画面卡住的问题。发现提示现在会在其他窗口全部关闭后弹出。',
          ],
        },
        {
          title: '运营',
          items: [
            '为保证应用稳定，我们会收集崩溃记录（设备型号 · 系统版本 · 应用版本 · 错误内容）。不会发送名字、账号 ID 或截图。',
            '为让运营更快处理被举报的聊天消息，新增了举报提醒。',
            '隐私政策已随之修订（12 月 4 日起施行）。',
          ],
        },
      ],
    },
    links: [
      { href: 'news.html#2026-11-27-privacy', label: { ko: '개인정보처리방침 변경 안내', en: 'Privacy policy changes', ja: 'プライバシーポリシー改定のお知らせ', zh: '隐私政策变更公告' } },
      { href: 'guide.html', label: { ko: '시작 가이드', en: 'Starter guide', ja: 'スタートガイド', zh: '入门指南' } },
    ],
  },
  {
    id: '2026-11-27-privacy',
    date: '2026-11-27',
    type: 'notice',
    ko: {
      title: '개인정보처리방침 변경 안내 (2026년 12월 4일 시행)',
      summary: '1.1.3 · 1.1.4에 들어간 게스트 백업, 복구 코드, 충돌 기록, 재화 변동 기록에 맞춰 개인정보처리방침을 고칩니다. 12월 4일부터 적용됩니다.',
      sections: [
        {
          title: '바뀌는 내용',
          items: [
            '게스트 백업: 계정을 연동하지 않은 이용자도 게임 진행을 서버에 백업합니다(10분마다 · 앱을 내릴 때). 계정을 지우면 함께 지웁니다.',
            '복구 코드: 서버에는 코드 원문이 아닌 확인용 해시만 저장합니다. 무차별 입력을 막으려고 입력 기록을 남기고, 정해진 기간이 지나면 지웁니다.',
            '충돌 기록: 기기 모델 · OS 버전 · 앱 버전 · 오류 내용을 모읍니다. 처리 위탁: Functional Software, Inc.(Sentry, 미국). 국외 이전 항목에도 적었습니다.',
            '재화 변동 기록: 부정 이용을 막으려고 크레딧 등 재화가 바뀐 기록을 서버에 남깁니다.',
            '시행일: 2026년 12월 4일 (공고 2026년 11월 27일).',
          ],
        },
      ],
    },
    en: {
      title: 'Privacy policy changes (in effect December 4, 2026)',
      summary: 'We are updating the privacy policy for the guest backup, recovery code, crash reports and currency records added in 1.1.3 and 1.1.4. The changes apply from December 4.',
      sections: [
        {
          title: 'What changes',
          items: [
            'Guest backup: progress of players without a linked account is backed up to the server (every 10 minutes and when the app closes). It is deleted with the account.',
            'Recovery code: the server stores only a hash for checking, not the code itself. Attempts are logged to stop brute-force guessing and deleted after a set period.',
            'Crash reports: device model, OS version, app version and error details. Processor: Functional Software, Inc. (Sentry, United States), also listed under international transfers.',
            'Currency records: changes to Credits and other currencies are logged on the server to prevent fraud.',
            'Effective date: December 4, 2026 (announced November 27, 2026).',
          ],
        },
      ],
    },
    ja: {
      title: 'プライバシーポリシー改定のお知らせ（2026年12月4日施行）',
      summary: '1.1.3・1.1.4で追加したゲストバックアップ、復旧コード、クラッシュ記録、通貨変動記録に合わせてプライバシーポリシーを改定します。12月4日から適用されます。',
      sections: [
        {
          title: '主な変更点',
          items: [
            'ゲストバックアップ：アカウントを連携していない方もゲームの進行をサーバーにバックアップします（10分ごと・アプリを閉じたとき）。アカウントを削除すると一緒に削除します。',
            '復旧コード：サーバーにはコードそのものではなく、確認用のハッシュのみを保存します。総当たり入力を防ぐため入力記録を残し、一定期間が過ぎると削除します。',
            'クラッシュ記録：端末モデル・OSバージョン・アプリバージョン・エラー内容を収集します。委託先：Functional Software, Inc.（Sentry、米国）。国外移転の項目にも記載しました。',
            '通貨変動記録：不正利用を防ぐため、クレジットなどの通貨が変動した記録をサーバーに残します。',
            '施行日：2026年12月4日（公告 2026年11月27日）。',
          ],
        },
      ],
    },
    zh: {
      title: '隐私政策变更公告（2026 年 12 月 4 日起施行）',
      summary: '我们将根据 1.1.3 · 1.1.4 新增的游客备份、恢复码、崩溃记录与货币变动记录修订隐私政策，自 12 月 4 日起适用。',
      sections: [
        {
          title: '变更内容',
          items: [
            '游客备份：未绑定账号的用户，游戏进度也会备份到服务器（每 10 分钟 · 关闭应用时）。删除账号时一并删除。',
            '恢复码：服务器只保存用于校验的哈希值，不保存恢复码原文。为防止暴力尝试，会保留输入记录，并在规定期限后删除。',
            '崩溃记录：收集设备型号 · 系统版本 · 应用版本 · 错误内容。受托处理方：Functional Software, Inc.（Sentry，美国），已同时列入境外转移项目。',
            '货币变动记录：为防止违规使用，会在服务器保留点券等货币的变动记录。',
            '施行日期：2026 年 12 月 4 日（公告日期 2026 年 11 月 27 日）。',
          ],
        },
      ],
    },
    links: [
      { href: 'privacy/', label: { ko: '개인정보처리방침', en: 'Privacy policy', ja: 'プライバシーポリシー', zh: '隐私政策（英文）' } },
      { href: 'delete-account/', label: { ko: '계정 삭제 안내', en: 'Delete your account', ja: 'アカウント削除', zh: '删除账号（韩文）' } },
    ],
  },
  {
    id: '2026-11-26-v1-1-3',
    date: '2026-11-26',
    type: 'update',
    status: 'live',
    version: '1.1.3',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.1.3 업데이트 안내: 진압열차 10단계, 스킬트리 확장, 펫 55종, 세트 40종',
      summary: '진압열차가 10단계가 되고, 스킬트리에 임플란트 · 펫 계열이 생깁니다. 임플란트 · 펫에 퀀텀 · 보이드 · 오리진 등급과 새 펫 39종이 더해지고, 같은 등급에서 레벨이 높은 장비가 더 약하던 문제를 고쳤습니다.',
      sections: [
        {
          title: '진압열차 10단계',
          items: [
            '매주 1호부터 시작해, 한 대를 멈추면 바로 다음 열차가 내려옵니다(최대 10호). 4호 하울링 · 5호 데드볼트 · 6호 크림슨게이트 · 7호 사일런트노드 · 8호 메리디안 · 9호 노바크러시 · 10호 종착역이 새로 생겼습니다.',
            '열차 체력은 단계마다 정해져 있고(1호 300만 → 10호 1,000억), 단계가 오를수록 보상(토큰 · 크레딧 · 노선 경험치)이 커집니다.',
            '보상은 단계마다 그 열차에 넣은 피해(기여도)에 따라 나뉩니다.',
            '진압열차 탭에서 「n / 10단계」와 단계표를 볼 수 있고, 다른 라인 카드에 이번 주 멈춘 수가 보입니다.',
            '업데이트가 적용되는 순간 이번 주 열차는 1호부터 다시 시작합니다. 이번 주 피해 순위는 비워지고, 이미 받은 보상 · 토큰 · 아직 받지 않은 크레딧 · 누적 격파 수는 그대로입니다.',
          ],
        },
        {
          title: '무기상',
          items: [
            '1.1.2에서 같은 등급 안 레벨이 높은 장비가 오히려 약하게 나오던 문제를 고쳤습니다. 이제 무기상 레벨이 오를수록 장비도 계속 강해집니다.',
            '이미 가진 장비는 능력치 · 외형 그대로이고, 아이템 레벨 숫자만 새 기준으로 바뀝니다.',
            '업그레이드 진행 바를 한 줄로 줄이고 [30분 단축] · [즉시 완료] 버튼을 작게 바꿔 인벤토리가 더 많이 보입니다.',
            '무기상 초상을 누르면 레벨별 확률표가 열립니다(◀ ▶ 1레벨, « » 10레벨씩).',
          ],
        },
        {
          title: '스킬트리 · 능력치',
          items: [
            '모든 계열이 18층으로 깊어졌습니다. 이미 올린 단계는 그대로입니다.',
            '새 계열 [임플란트](신경 부하 한도 · 계열 효과 · 기술 발동 주기)와 [펫](펫 피해 · 펫 능력 발동 주기)이 생겨 모두 여섯 계열이 되었습니다.',
            '새 능력치 「근거리 공격력」 · 「원거리 공격력」: 장착한 무기 종류가 맞을 때 공격력이 오릅니다. 장비 · 펫 옵션, 임플란트, 스킬트리에서 얻습니다.',
            '에드온 계열 감소 상한이 올랐습니다(무기상 시간 35% · 임플란트/펫 비용 30%).',
          ],
        },
        {
          title: '임플란트 · 펫 · 수집',
          items: [
            '리퍼메딕 · 펫 브리더가 Lv15까지 오르고, 퀀텀(Lv12) · 보이드(Lv14) · 오리진(Lv15) 등급이 열립니다. 확률 정보에도 함께 공개됩니다.',
            '새 펫 39종이 더해져 펫이 55종(등급마다 5종)이 되었습니다.',
            '임플란트 상세에 「신경 부하 · 장착 합계 / 한도」가 보입니다.',
            '시그니처 세트 31~40번(상위 외형 세트)이 생겨 40종이 되었습니다.',
            '업적 100종이 더해져 칭호가 232종이 되었습니다(새 분류: 진압열차 · 펫 · 임플란트 · 스킬트리).',
            '프리미엄 프로필 이미지 10종이 추가되었습니다.',
          ],
        },
        {
          title: '운영',
          items: [
            '공정한 게임을 위해 재화 변동을 서버에서 확인합니다. 결제 · 쿠폰 · 게임 보상으로 설명되지 않는 크레딧은 서버 기록에 맞게 조정될 수 있습니다.',
            '1.1.2 업데이트 내용(아이템 레벨, 상위 외형, 진압열차 기여도 보상, PVP 내 순위 등)도 이 버전에 함께 들어 있습니다.',
          ],
        },
      ],
    },
    en: {
      title: '1.1.3 update — 10-stage Riot Train, bigger Skill Tree, 55 pets, 40 sets',
      summary: 'The Riot Train now has 10 stages, and the Skill Tree gets Implant and Pet branches. Implants and pets get Quantum, Void and Origin grades plus 39 new pets, and we fixed higher-level gear being weaker within the same grade.',
      sections: [
        {
          title: 'Riot Train in 10 stages',
          items: [
            'Each week starts at Train 1. Stop one and the next comes down right away (up to Train 10). New: 4 Howling, 5 Deadbolt, 6 Crimson Gate, 7 Silent Node, 8 Meridian, 9 Nova Crush, 10 Terminus.',
            'Each stage has fixed HP (Train 1: 3 million → Train 10: 100 billion). Higher stages give bigger rewards (Tokens, Credits, route XP).',
            'Rewards for each stage are split by the damage you dealt to that train (contribution).',
            'The Riot Train tab shows 「n / 10」 and the stage table. Other Line cards show how many trains they stopped this week.',
            'When the update goes live, this week restarts at Train 1. The weekly damage ranking resets. Rewards and Tokens you got, unclaimed Credits and total kills stay.',
          ],
        },
        {
          title: 'Arms Dealer',
          items: [
            'Fixed higher-level gear within the same grade coming out weaker in 1.1.2. Gear now keeps getting stronger as the Arms Dealer levels up.',
            'Gear you already own keeps its stats and look. Only the item level number moves to the new scale.',
            'The upgrade bar is now one line, and the [−30 min] and [Finish now] buttons are smaller, so you see more of your inventory.',
            'Tap the Arms Dealer portrait to open the odds table by level (◀ ▶ one level, « » ten levels).',
          ],
        },
        {
          title: 'Skill Tree and stats',
          items: [
            'Every branch now goes 18 tiers deep. Levels you already raised stay.',
            'New branches [Implants] (neural load cap, branch effects, skill cooldown) and [Pets] (pet damage, pet ability cooldown) bring the total to six.',
            'New stats Melee Attack and Ranged Attack raise attack when your weapon type matches. Get them from gear and pet options, implants and the Skill Tree.',
            'Add-ons reduction caps went up (Arms Dealer time 35%, implant and pet costs 30%).',
          ],
        },
        {
          title: 'Implants, pets and collection',
          items: [
            'Ripper Medic and Pet Breeder now reach Lv15 and unlock Quantum (Lv12), Void (Lv14) and Origin (Lv15). The odds are published in the probability info.',
            '39 new pets bring the total to 55 (five per grade).',
            'Implant details now show neural load: equipped total / cap.',
            'Signature Sets 31–40 (upper look sets) bring the total to 40.',
            '100 new achievements bring titles to 232 (new groups: Riot Train, Pets, Implants, Skill Tree).',
            '10 premium profile images were added.',
          ],
        },
        {
          title: 'Operations',
          items: [
            'For fair play, the server checks currency changes. Credits that payments, coupons or game rewards cannot explain may be adjusted to match server records.',
            'This version also includes everything in 1.1.2 (item levels, upper looks, Riot Train contribution rewards, your PVP rank and more).',
          ],
        },
      ],
    },
    ja: {
      title: '1.1.3 アップデートのお知らせ — 鎮圧列車10段階、スキルツリー拡張、ペット55種、セット40種',
      summary: '鎮圧列車が10段階になり、スキルツリーにインプラント・ペット系統が追加されます。インプラント・ペットにクォンタム・ヴォイド・オリジン等級と新ペット39種が加わり、同じ等級でレベルの高い装備のほうが弱かった問題を修正しました。',
      sections: [
        {
          title: '鎮圧列車10段階',
          items: [
            '毎週1号から始まり、1両止めるとすぐに次の列車が下りてきます（最大10号）。4号ハウリング・5号デッドボルト・6号クリムゾンゲート・7号サイレントノード・8号メリディアン・9号ノヴァクラッシュ・10号終着駅が追加されました。',
            '列車の体力は段階ごとに決まっており（1号 300万 → 10号 1,000億）、段階が上がるほど報酬（トークン・クレジット・路線経験値）が大きくなります。',
            '報酬は段階ごとに、その列車に与えたダメージ（貢献度）に応じて分配されます。',
            '鎮圧列車タブで「n / 10段階」と段階表を確認でき、ほかのラインのカードに今週止めた数が表示されます。',
            'アップデートが適用された時点で、今週の列車は1号からやり直しになります。今週のダメージ順位はリセットされ、受け取った報酬・トークン・未受取のクレジット・累計撃破数はそのままです。',
          ],
        },
        {
          title: '武器商',
          items: [
            '1.1.2で、同じ等級内でレベルの高い装備のほうが弱く出ていた問題を修正しました。武器商のレベルが上がるほど装備も強くなり続けます。',
            '所持中の装備は能力値・外見そのままで、アイテムレベルの数字だけが新しい基準に変わります。',
            'アップグレードの進行バーを1行にまとめ、［30分短縮］・［即時完了］ボタンを小さくしてインベントリが広く見えるようにしました。',
            '武器商の肖像をタップすると、レベル別の確率表が開きます（◀ ▶ 1レベル、« » 10レベルずつ）。',
          ],
        },
        {
          title: 'スキルツリー・能力値',
          items: [
            'すべての系統が18層まで深くなりました。上げた段階はそのままです。',
            '新しい系統［インプラント］（神経負荷の上限・系統効果・スキル発動間隔）と［ペット］（ペットダメージ・ペット能力の発動間隔）が加わり、全6系統になりました。',
            '新しい能力値「近接攻撃力」・「遠距離攻撃力」：装備中の武器の種類が合うと攻撃力が上がります。装備・ペットのオプション、インプラント、スキルツリーで得られます。',
            'アドオン系統の短縮上限が上がりました（武器商の時間 35%・インプラント/ペットの費用 30%）。',
          ],
        },
        {
          title: 'インプラント・ペット・収集',
          items: [
            'リッパーメディック・ペットブリーダーがLv15まで上がり、クォンタム（Lv12）・ヴォイド（Lv14）・オリジン（Lv15）等級が解放されます。確率情報にもあわせて公開します。',
            '新ペット39種が加わり、ペットは55種（等級ごとに5種）になりました。',
            'インプラントの詳細に「神経負荷・装備合計 / 上限」が表示されます。',
            'シグネチャーセット31〜40番（上位外見セット）が追加され、40種になりました。',
            '実績100種が加わり、称号は232種になりました（新しい分類：鎮圧列車・ペット・インプラント・スキルツリー）。',
            'プレミアムプロフィール画像10種を追加しました。',
          ],
        },
        {
          title: '運営',
          items: [
            '公正なゲームのため、通貨の変動をサーバーで確認します。決済・クーポン・ゲーム報酬で説明できないクレジットは、サーバー記録に合わせて調整されることがあります。',
            '1.1.2の内容（アイテムレベル、上位外見、鎮圧列車の貢献度報酬、PVPの自分の順位など）もこのバージョンに含まれています。',
          ],
        },
      ],
    },
    zh: {
      title: '1.1.3 更新公告 — 镇压列车 10 阶段、技能树扩展、宠物 55 种、套装 40 种',
      summary: '镇压列车扩展为 10 个阶段，技能树新增植入体 · 宠物分支。植入体与宠物新增量子 · 虚空 · 起源等级及 39 种新宠物，并修复了同一等级中等级更高的装备反而更弱的问题。',
      sections: [
        {
          title: '镇压列车 10 阶段',
          items: [
            '每周从 1 号开始，停下一列后下一列会立刻驶来（最多 10 号）。新增 4 号嚎叫 · 5 号死锁 · 6 号绯红之门 · 7 号静默节点 · 8 号子午线 · 9 号新星粉碎 · 10 号终点站。',
            '列车体力按阶段固定（1 号 300 万 → 10 号 1,000 亿），阶段越高奖励（代币 · 点券 · 线路经验）越多。',
            '每个阶段的奖励按你对该列车造成的伤害（贡献度）分配。',
            '镇压列车页签可查看「n / 10 阶段」与阶段表，其他线路的卡片会显示本周停下的列车数。',
            '更新生效时，本周列车会从 1 号重新开始。本周伤害排名清空，已获得的奖励 · 代币 · 尚未领取的点券 · 累计击破数保持不变。',
          ],
        },
        {
          title: '军火商',
          items: [
            '修复了 1.1.2 中同一等级内等级更高的装备反而更弱的问题。现在军火商等级越高，装备也会持续变强。',
            '已拥有的装备属性与外观不变，只有物品等级数字改为新标准。',
            '升级进度条缩为一行，［缩短 30 分钟］·［立即完成］按钮变小，背包可显示更多内容。',
            '点击军火商头像可打开各等级概率表（◀ ▶ 每次 1 级，« » 每次 10 级）。',
          ],
        },
        {
          title: '技能树 · 属性',
          items: [
            '所有分支加深到 18 层。已提升的阶段保持不变。',
            '新增［植入体］（神经负荷上限 · 分支效果 · 技能触发间隔）与［宠物］（宠物伤害 · 宠物能力触发间隔）分支，共六个分支。',
            '新属性「近战攻击力」·「远程攻击力」：所装备武器类型相符时提升攻击力。可从装备 · 宠物词条、植入体与技能树获得。',
            '扩展分支的减免上限提高（军火商时间 35% · 植入体/宠物费用 30%）。',
          ],
        },
        {
          title: '植入体 · 宠物 · 收集',
          items: [
            '义体医生 · 宠物饲养员可升到 Lv15，解锁量子（Lv12）· 虚空（Lv14）· 起源（Lv15）等级，并同步公开在概率信息中。',
            '新增 39 种宠物，宠物共 55 种（每个等级 5 种）。',
            '植入体详情显示「神经负荷 · 装备合计 / 上限」。',
            '新增签名套装 31~40 号（高阶外观套装），共 40 种。',
            '新增 100 项成就，称号共 232 种（新分类：镇压列车 · 宠物 · 植入体 · 技能树）。',
            '新增 10 种高级头像。',
          ],
        },
        {
          title: '运营',
          items: [
            '为保证公平，服务器会核对货币变动。无法以付款、兑换码或游戏奖励解释的点券，可能会按服务器记录进行调整。',
            '本版本同时包含 1.1.2 的内容（物品等级、高阶外观、镇压列车贡献度奖励、PVP 本人排名等）。',
          ],
        },
      ],
    },
    links: [{ href: 'news.html#2026-11-25-v1-1-2', label: { ko: '1.1.2 업데이트 안내', en: '1.1.2 update', ja: '1.1.2 アップデート', zh: '1.1.2 更新公告' } }],
  },
  {
    id: '2026-11-25-v1-1-2',
    date: '2026-11-25',
    type: 'update',
    status: 'live',
    version: '1.1.2',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.1.2 업데이트 안내: 아이템 레벨, 상위 외형, 진압열차 기여도 보상',
      summary: '무기상 장비에 등급 안 레벨(1~50)이 붙고, Lv26 이상 장비는 새 「상위 외형」을 입습니다. 진압열차 보상은 기여도에 따라 나뉩니다. 아이폰에는 1.1.1 내용(상점 결제·계정 연동 등)이 함께 들어갑니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            '무기상 아이템 레벨이 「등급 안 레벨」(1~50)로 바뀝니다. 등급이 처음 열리면 Lv1 근처로 나오고, 다음 등급이 열릴 때쯤 Lv40~50이 됩니다. 능력치 계산은 예전과 같아 세기는 그대로입니다.',
            '이미 가진 장비는 레벨 숫자·능력치·외형 모두 그대로입니다.',
            '아이템 Lv26 이상 장비는 등급마다 부위별 5종의 「상위 외형」을 입습니다(외형 도감 594칸). 그림은 준비되는 대로 업데이트로 바뀝니다.',
            '진압열차 격파 보상이 기여도(내 피해 ÷ 라인 전체 피해)에 따라 50%~200%로 나뉩니다. 평균만큼 공격했다면 지금과 같습니다.',
            'PVP 이번 주 순위에서 내 줄이 강조되고, 10위 밖이면 10위 아래에 내 바로 위 · 나 · 바로 아래가 보입니다.',
          ],
        },
        {
          title: '다듬은 것',
          items: [
            '스킬트리 효과 설명이 잘리지 않고, [강화] · [즉시 완료] 아래에 보유 / 필요 재화가 보입니다.',
            '상점에서 상품을 사면 [구매 완료] 창이 뜹니다.',
            '자동 뽑기의 「보관할 등급」에는 지금 열린 등급만 보입니다.',
            '시그니처 세트 21~30번을 발견했을 때 다른 프로필 그림이 보이던 문제를 고쳤습니다.',
          ],
        },
        {
          title: '1.1.1에서 바뀐 것 (함께 적용)',
          items: [
            '상점에서 크레딧 충전 · 전투 건너뛰기권 · 광고 영구 제거를 살 수 있습니다. 광고 제거는 [구매 복원]으로 다시 적용됩니다.',
            '프로필 › 계정 연동: Google · Apple 계정을 연동하면 진행이 서버에 자동으로 백업되고, 새 기기에서 같은 계정으로 불러올 수 있습니다.',
            '스토어에서 환불된 결제는 지급했던 상품을 회수합니다.',
            '신고가 여러 번 들어온 채팅 글은 운영자 확인 전에도 자동으로 가려집니다.',
            '오프라인 보상은 최대 3시간까지 쌓입니다(이전 8시간).',
            '[전투] 화면의 스킬트리 버프를 제목을 눌러 접고 펼칠 수 있습니다.',
          ],
        },
      ],
    },
    en: {
      title: '1.1.2 update — item levels, upper looks, Riot Train contribution rewards',
      summary: 'Arms Dealer gear now has a level within its grade (1–50), and gear at Lv26 and above wears a new upper look. Riot Train rewards are split by contribution. iPhone also gets the 1.1.1 changes (shop purchases, Account Link and more).',
      sections: [
        {
          title: 'New',
          items: [
            'Arms Dealer item level is now a level within the grade (1–50). A newly opened grade starts near Lv1 and reaches Lv40–50 around the time the next grade opens. Stats are calculated as before, so strength does not change.',
            'Gear you already own keeps its level number, stats and look.',
            'Gear at item Lv26 and above wears one of five upper looks per slot in each grade (594 entries in the look collection). Art is replaced in updates as it is ready.',
            'Riot Train rewards are now 50%–200% based on contribution (your damage ÷ total Line damage). If you dealt average damage, you get the same as before.',
            'In the weekly PVP ranking your row is highlighted. Outside the top 10, the players right above and below you show under 10th place.',
          ],
        },
        {
          title: 'Polished',
          items: [
            'Skill Tree effect text no longer gets cut off, and owned / needed currency shows under [Upgrade] and [Finish now].',
            'A [Purchase complete] window opens after you buy something in the Shop.',
            'Auto Trade 「grades to keep」 now lists only the grades you have unlocked.',
            'Fixed the wrong profile image showing when you discover Signature Sets 21–30.',
          ],
        },
        {
          title: 'From 1.1.1 (included)',
          items: [
            'The Shop sells Credits, Battle skip tickets and permanent ad removal. [Restore Purchases] brings back ad removal.',
            'Profile › Account Link: link a Google or Apple account to back up progress to the server automatically and load it on a new device.',
            'Purchases refunded by the store take back the items they gave.',
            'Chat messages reported several times are hidden automatically before an operator checks them.',
            'Offline rewards now build up for up to 3 hours (was 8 hours).',
            'Tap the title of the Skill Tree buffs on the Battle screen to fold or unfold them.',
          ],
        },
      ],
    },
    ja: {
      title: '1.1.2 アップデートのお知らせ — アイテムレベル、上位外見、鎮圧列車の貢献度報酬',
      summary: '武器商の装備に等級内レベル（1〜50）が付き、Lv26以上の装備は新しい「上位外見」になります。鎮圧列車の報酬は貢献度に応じて分配されます。iPhoneには1.1.1の内容（ショップ決済・アカウント連携など）もあわせて入ります。',
      sections: [
        {
          title: '新しい内容',
          items: [
            '武器商のアイテムレベルが「等級内レベル」（1〜50）に変わります。等級が初めて解放されるとLv1前後で出て、次の等級が解放されるころにLv40〜50になります。能力値の計算は以前と同じなので、強さは変わりません。',
            '所持中の装備は、レベルの数字・能力値・外見すべてそのままです。',
            'アイテムLv26以上の装備は、等級ごとに部位別5種の「上位外見」になります（外見図鑑594枠）。イラストは準備ができしだいアップデートで差し替えます。',
            '鎮圧列車の撃破報酬が、貢献度（自分のダメージ ÷ ライン全体のダメージ）に応じて50%〜200%で分配されます。平均どおり攻撃していれば今までと同じです。',
            'PVPの今週の順位で自分の行が強調され、10位圏外なら10位の下に自分のすぐ上・自分・すぐ下が表示されます。',
          ],
        },
        {
          title: '改善点',
          items: [
            'スキルツリーの効果説明が切れなくなり、［強化］・［即時完了］の下に所持 / 必要な通貨が表示されます。',
            'ショップで商品を購入すると［購入完了］ウィンドウが表示されます。',
            '自動取引の「保管する等級」には、解放済みの等級だけが表示されます。',
            'シグネチャーセット21〜30番を発見したときに、別のプロフィール画像が表示されていた問題を修正しました。',
          ],
        },
        {
          title: '1.1.1の変更点（あわせて適用）',
          items: [
            'ショップでクレジットのチャージ・バトルスキップチケット・広告の永久削除を購入できます。広告削除は［購入の復元］で再び適用されます。',
            'プロフィール › アカウント連携：Google・Appleアカウントを連携すると進行がサーバーに自動でバックアップされ、新しい端末で同じアカウントから読み込めます。',
            'ストアで返金された決済は、付与した商品を回収します。',
            '複数回通報されたチャットは、運営の確認前でも自動で非表示になります。',
            'オフライン報酬は最大3時間までたまります（以前は8時間）。',
            'バトル画面のスキルツリーのバフは、タイトルをタップして折りたたみ・展開できます。',
          ],
        },
      ],
    },
    zh: {
      title: '1.1.2 更新公告 — 物品等级、高阶外观、镇压列车贡献度奖励',
      summary: '军火商装备新增等级内等级（1~50），Lv26 以上的装备会换上新的「高阶外观」。镇压列车奖励按贡献度分配。iPhone 版同时包含 1.1.1 的内容（商店付款 · 账号绑定等）。',
      sections: [
        {
          title: '新增',
          items: [
            '军火商物品等级改为「等级内等级」（1~50）。等级刚解锁时约为 Lv1，到下一等级解锁时约为 Lv40~50。属性计算与之前相同，强度不变。',
            '已拥有的装备，等级数字、属性与外观全部保持不变。',
            '物品 Lv26 以上的装备，每个等级每个部位有 5 种「高阶外观」（外观图鉴 594 格）。美术资源准备好后会随更新替换。',
            '镇压列车击破奖励按贡献度（本人伤害 ÷ 线路总伤害）在 50%~200% 之间分配。若伤害达到平均水平，与之前相同。',
            'PVP 本周排名中会突出显示本人那一行；若在前 10 名之外，会在第 10 名下方显示本人上一名 · 本人 · 下一名。',
          ],
        },
        {
          title: '优化',
          items: [
            '技能树效果说明不再被截断，［强化］·［立即完成］下方显示拥有 / 所需货币。',
            '在商店购买商品后会弹出［购买完成］窗口。',
            '自动抽取的「保留等级」只显示已解锁的等级。',
            '修复了发现签名套装 21~30 号时显示错误头像的问题。',
          ],
        },
        {
          title: '1.1.1 的变更（一并适用）',
          items: [
            '商店可购买点券、战斗跳过券与永久移除广告。移除广告可通过［恢复购买］重新生效。',
            '资料 › 账号绑定：绑定 Google · Apple 账号后，进度会自动备份到服务器，可在新设备上用同一账号读取。',
            '在商店被退款的付款，会收回已发放的商品。',
            '被多次举报的聊天消息，在运营确认前会自动隐藏。',
            '离线奖励最多累积 3 小时（之前为 8 小时）。',
            '战斗界面的技能树增益，可点击标题折叠或展开。',
          ],
        },
      ],
    },
  },
  {
    id: '2026-11-24-policy',
    date: '2026-11-24',
    type: 'notice',
    ko: {
      title: '개인정보처리방침 개정 · 이용약관 게시 안내 (2026년 12월 1일 시행)',
      summary: '앱 안 결제, 광고, Google · Apple 계정 연동이 추가되어 개인정보처리방침을 고치고 이용약관을 새로 게시했습니다. 12월 1일부터 적용됩니다.',
      sections: [
        {
          title: '주요 내용',
          items: [
            '결제 확인과 환불 처리를 위해 처리하는 정보를 추가했습니다.',
            '보상형 광고 표시를 위해 광고 SDK가 처리하는 정보를 추가했습니다.',
            '계정 연동과 세이브 백업에 쓰는 정보를 추가했습니다.',
            '이용약관, 환불 안내, 사업자 정보를 새로 게시했습니다.',
          ],
        },
      ],
    },
    en: {
      title: 'Privacy policy update and new Terms of Service (in effect December 1, 2026)',
      summary: 'With in-app purchases, ads and Google / Apple account linking, we updated the privacy policy and published Terms of Service. They apply from December 1.',
      sections: [
        {
          title: 'Main points',
          items: [
            'Added the information we process to confirm payments and handle refunds.',
            'Added the information the ad SDK processes to show rewarded ads.',
            'Added the information used for account linking and save backups.',
            'Published the Terms of Service, refund guide and business information.',
          ],
        },
      ],
    },
    ja: {
      title: 'プライバシーポリシー改定・利用規約掲載のお知らせ（2026年12月1日施行）',
      summary: 'アプリ内決済、広告、Google・Appleアカウント連携の追加に伴い、プライバシーポリシーを改定し、利用規約を新たに掲載しました。12月1日から適用されます。',
      sections: [
        {
          title: '主な内容',
          items: [
            '決済の確認と返金処理のために取り扱う情報を追加しました。',
            'リワード広告の表示のために広告SDKが取り扱う情報を追加しました。',
            'アカウント連携とセーブのバックアップに使う情報を追加しました。',
            '利用規約、返金案内、事業者情報を新たに掲載しました。',
          ],
        },
      ],
    },
    zh: {
      title: '隐私政策修订 · 用户协议发布公告（2026 年 12 月 1 日起施行）',
      summary: '因新增应用内付款、广告及 Google · Apple 账号绑定，我们修订了隐私政策并新发布了用户协议，自 12 月 1 日起适用。',
      sections: [
        {
          title: '主要内容',
          items: [
            '新增为确认付款与处理退款而处理的信息。',
            '新增广告 SDK 为展示激励广告而处理的信息。',
            '新增账号绑定与存档备份所用的信息。',
            '新发布用户协议、退款说明与经营者信息。',
          ],
        },
      ],
    },
    links: [
      { href: 'privacy/', label: { ko: '개인정보처리방침', en: 'Privacy policy', ja: 'プライバシーポリシー', zh: '隐私政策（英文）' } },
      { href: 'terms/', label: { ko: '이용약관', en: 'Terms (Korean)', ja: '利用規約（韓国語）', zh: '用户协议（韩文）' } },
      { href: 'support/', label: { ko: '고객 지원', en: 'Support (Korean)', ja: 'サポート', zh: '客服（韩文）' } },
    ],
  },
  {
    id: '2026-11-24-ios-launch',
    date: '2026-11-24',
    type: 'notice',
    status: 'live',
    version: '1.1.0',
    platforms: ['iOS'],
    ko: {
      title: 'iOS App Store 출시',
      summary: 'Neon Station이 App Store 심사를 통과해 아이폰·아이패드에 출시되었습니다. App Store에서 「Neon Station」을 검색하세요.',
      sections: [
        {
          title: '안내',
          items: [
            '중국 본토를 뺀 국가·지역의 App Store에서 받을 수 있습니다.',
            '한국어 · English · 中文(简体)을 지원합니다. 프로필 › 설정 › 언어에서 바꿉니다. 日本語는 1.1.4부터 들어갑니다.',
            '처음 시작하면 계정이 자동으로 만들어집니다. 기기를 바꿀 계획이라면 프로필 › 계정 연동을 하거나 1.1.4의 복구 코드를 만들어 두세요.',
          ],
        },
      ],
    },
    en: {
      title: 'Out now on the iOS App Store',
      summary: 'Neon Station passed App Store review and is out on iPhone and iPad. Search 「Neon Station」 on the App Store.',
      sections: [
        {
          title: 'Good to know',
          items: [
            'Available on the App Store in every country and region except mainland China.',
            'Supports 한국어, English and 中文(简体). Change it in Profile › Settings › Language. 日本語 arrives in 1.1.4.',
            'An account is made automatically when you first start. If you plan to change devices, use Profile › Account Link or make a recovery code in 1.1.4.',
          ],
        },
      ],
    },
    ja: {
      title: 'iOS App Storeでリリース',
      summary: 'Neon StationがApp Storeの審査を通過し、iPhone・iPadでリリースされました。App Storeで「Neon Station」を検索してください。',
      sections: [
        {
          title: 'ご案内',
          items: [
            '中国本土を除く国・地域のApp Storeでダウンロードできます。',
            '한국어・English・中文(简体)に対応しています。プロフィール › 設定 › 言語で変更できます。日本語は1.1.4から対応します。',
            '初めて起動するとアカウントが自動で作成されます。端末を変える予定がある場合は、プロフィール › アカウント連携を行うか、1.1.4の復旧コードを作成しておいてください。',
          ],
        },
      ],
    },
    zh: {
      title: 'iOS App Store 正式上线',
      summary: 'Neon Station 已通过 App Store 审核，在 iPhone · iPad 上线。请在 App Store 搜索「Neon Station」。',
      sections: [
        {
          title: '说明',
          items: [
            '除中国大陆外的国家和地区均可在 App Store 下载。',
            '支持 한국어 · English · 中文(简体)，可在 资料 › 设置 › 语言 中切换。日本語将于 1.1.4 加入。',
            '首次启动会自动创建账号。若计划更换设备，请在 资料 › 账号绑定 中绑定账号，或在 1.1.4 中生成恢复码。',
          ],
        },
      ],
    },
    links: [{ href: 'guide.html', label: { ko: '시작 가이드', en: 'Starter guide', ja: 'スタートガイド', zh: '入门指南' } }],
  },
  {
    id: '2026-11-24-v1-1-0',
    date: '2026-11-24',
    type: 'update',
    status: 'live',
    version: '1.1.0',
    platforms: ['Android', 'iOS'],
    ko: {
      title: '1.1.0 업데이트: 무기상 Lv50, 쿠폰, 싱크로 프레임 외형, 세트 30종',
      summary: '무기상이 Lv50까지 오르고, 쿠폰 입력과 새 외형·세트가 생겼습니다. 전투 탭 배경음악이 4곡으로 늘었습니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            '무기상 최대 레벨이 Lv50이 되었습니다. Lv31부터는 새 등급 없이 퀀텀 · 보이드 · 오리진 확률이 오릅니다.',
            '각 무기상 레벨에서 나올 수 있는 최고 등급은 그 레벨에서 열린 등급까지입니다. 예를 들어 Lv7은 블랙마켓까지, Lv12는 프로토타입까지 나옵니다.',
            '모든 등급에 「싱크로 프레임」 외형이 부위마다 1종씩 생겼습니다.',
            '시그니처 세트 10종(21~30번)이 추가되어 30종이 되었습니다.',
            '프로필 › [쿠폰 입력]: 공식 채널에서 받은 쿠폰 코드를 넣으면 보상을 받습니다(계정당 한 번).',
            '스킬트리에 「에드온」 계열이 생겼습니다. 무기상 업그레이드 시간, 임플란트 크롬, 펫 식량, 도색·도면 조각 비용을 줄입니다.',
            '앱을 켜 두고 10분 사냥하면 [전투] › [접속 보상]에서 그동안 번 코인의 3배를 받을 수 있습니다(하루 12번).',
            '근거리 무기는 받는 피해 −8%, PVP에서는 추가 보정이 붙습니다.',
            '전투 탭 배경음악이 4곡이 되었고, [전투]로 돌아올 때마다 무작위로 바뀝니다.',
          ],
        },
        {
          title: '바뀐 것',
          items: [
            '도색 비용이 코인에서 도면 조각으로 바뀌었습니다. 파레트 빌더 › 도감 탭에 크롬·식량 → 도면 조각 교환소가 생겼습니다.',
            '라인 기관사가 가입 방식을 「자유 가입」 또는 「승인형」으로 고를 수 있습니다.',
            '채팅에 금칙어 필터와 이용 규칙 동의가 생겼습니다.',
            '프로필에 [게임 가이드] 버튼이 생겼습니다.',
          ],
        },
      ],
    },
    en: {
      title: '1.1.0 update — Arms Dealer Lv50, coupons, Synchro Frame looks, 30 sets',
      summary: 'The Arms Dealer now goes to Lv50, and coupons, new looks and new sets arrived. The Battle tab now has 4 music tracks.',
      sections: [
        {
          title: 'New',
          items: [
            'The Arms Dealer max level is now Lv50. From Lv31 there are no new grades, but Quantum, Void and Origin odds go up.',
            'The highest grade each Arms Dealer level can give is the grade unlocked at that level. Example: Lv7 up to Black Market, Lv12 up to Prototype.',
            'Every grade gets one Synchro Frame look per slot.',
            '10 Signature Sets (21–30) bring the total to 30.',
            'Profile › [Enter Coupon]: enter a coupon code from our official channels to get a reward (once per account).',
            'The Skill Tree gets an Add-ons branch. It cuts Arms Dealer upgrade time, implant Chrome, pet Food, and paint and Blueprint shard costs.',
            'Hunt for 10 minutes with the app open to claim 3× the Coins you earned at Battle › [Playtime reward] (12 times a day).',
            'Melee weapons take −8% damage, with an extra adjustment in PVP.',
            'The Battle tab now has 4 tracks and picks one at random each time you return to Battle.',
          ],
        },
        {
          title: 'Changed',
          items: [
            'Painting now costs Blueprint shards instead of Coins. Palette Builder › Collection has an exchange for Chrome and Food → Blueprint shards.',
            'Line Drivers can set joining to open or approval.',
            'Chat now has a word filter and asks you to agree to the rules.',
            'Profile has a [Game guide] button.',
          ],
        },
      ],
    },
    ja: {
      title: '1.1.0 アップデート — 武器商Lv50、クーポン、シンクロフレーム外見、セット30種',
      summary: '武器商がLv50まで上がるようになり、クーポン入力と新しい外見・セットが追加されました。バトルタブのBGMが4曲になりました。',
      sections: [
        {
          title: '新しい内容',
          items: [
            '武器商の最大レベルがLv50になりました。Lv31からは新しい等級はなく、クォンタム・ヴォイド・オリジンの確率が上がります。',
            '各武器商レベルで出る最高等級は、そのレベルで解放された等級までです。例）Lv7はブラックマーケットまで、Lv12はプロトタイプまで。',
            'すべての等級に「シンクロフレーム」外見が部位ごとに1種ずつ追加されました。',
            'シグネチャーセット10種（21〜30番）が追加され、30種になりました。',
            'プロフィール › ［クーポン入力］：公式チャンネルで配布したクーポンコードを入力すると報酬を受け取れます（アカウントごとに1回）。',
            'スキルツリーに「アドオン」系統が追加されました。武器商のアップグレード時間、インプラントのクローム、ペットの食料、塗装・設計図の欠片の費用を減らします。',
            'アプリを開いたまま10分狩りをすると、バトル › ［プレイ報酬］でその間に稼いだコインの3倍を受け取れます（1日12回）。',
            '近接武器は受けるダメージ−8%、PVPでは追加の補正が付きます。',
            'バトルタブのBGMが4曲になり、バトルに戻るたびにランダムで変わります。',
          ],
        },
        {
          title: '変更点',
          items: [
            '塗装の費用がコインから設計図の欠片に変わりました。パレットビルダー › 図鑑タブに、クローム・食料 → 設計図の欠片の交換所ができました。',
            'ラインの機関士が加入方式を「自由加入」または「承認制」から選べます。',
            'チャットに禁止語フィルターと利用ルールへの同意が追加されました。',
            'プロフィールに［ゲームガイド］ボタンが追加されました。',
          ],
        },
      ],
    },
    zh: {
      title: '1.1.0 更新 — 军火商 Lv50、兑换码、同步框架外观、套装 30 种',
      summary: '军火商可升到 Lv50，新增兑换码输入与新外观 · 套装。战斗页签背景音乐增至 4 首。',
      sections: [
        {
          title: '新增',
          items: [
            '军火商最高等级提升为 Lv50。从 Lv31 起不再开放新等级，但量子 · 虚空 · 起源的概率会提高。',
            '各军火商等级可出现的最高等级，以该等级已解锁的等级为限。例：Lv7 最高到黑市，Lv12 最高到原型。',
            '所有等级的每个部位各新增 1 种「同步框架」外观。',
            '新增 10 种签名套装（21~30 号），共 30 种。',
            '资料 › ［输入兑换码］：输入官方渠道发放的兑换码即可领取奖励（每个账号一次）。',
            '技能树新增「扩展」分支，可减少军火商升级时间、植入体铬、宠物食粮以及涂装 · 图纸碎片费用。',
            '保持应用开启狩猎 10 分钟，可在 战斗 › ［在线奖励］ 领取期间所得金币的 3 倍（每天 12 次）。',
            '近战武器受到的伤害 −8%，PVP 中另有额外修正。',
            '战斗页签背景音乐增至 4 首，每次回到战斗时随机切换。',
          ],
        },
        {
          title: '变更',
          items: [
            '涂装费用由金币改为图纸碎片。调色板工坊 › 图鉴页签新增 铬 · 食粮 → 图纸碎片 兑换处。',
            '线路司机可将加入方式设为「自由加入」或「审批制」。',
            '聊天新增屏蔽词过滤与使用规则同意。',
            '资料新增［游戏指南］按钮。',
          ],
        },
      ],
    },
  },
  {
    id: '2026-11-24-tester',
    date: '2026-11-24',
    type: 'event',
    status: 'ended',
    platforms: ['Android'],
    ko: {
      title: 'Google Play 비공개 테스트 테스터 모집 (종료)',
      summary: 'Google Play 정식 출시 준비로 비공개 테스트 테스터 모집을 마쳤습니다. 함께해 주신 테스터 여러분께 감사드립니다.',
      sections: [
        {
          title: '안내',
          items: [
            '안드로이드는 Google Play 정식 출시 심사 중입니다. 출시되면 이 공지 목록과 인스타그램에 알려 드립니다.',
            '테스트 중 의견은 계속 인스타그램 DM이나 고객 지원 메일로 받습니다.',
          ],
        },
      ],
    },
    en: {
      title: 'Google Play closed test recruiting (closed)',
      summary: 'Tester recruiting for the closed test has ended as we prepare the full Google Play release. Thank you to everyone who tested with us.',
      sections: [
        {
          title: 'Good to know',
          items: [
            'The Android version is in Google Play review for the full release. We will post here and on Instagram when it is out.',
            'You can still send feedback by Instagram DM or the support email.',
          ],
        },
      ],
    },
    ja: {
      title: 'Google Play クローズドテストのテスター募集（終了）',
      summary: 'Google Playでの正式リリース準備のため、クローズドテストのテスター募集を終了しました。ご参加いただいたテスターの皆さま、ありがとうございました。',
      sections: [
        {
          title: 'ご案内',
          items: [
            'Android版はGoogle Playで正式リリースの審査中です。リリースされたら、このお知らせとInstagramでお伝えします。',
            'ご意見は引き続きInstagramのDMまたはサポートメールで受け付けます。',
          ],
        },
      ],
    },
    zh: {
      title: 'Google Play 封闭测试招募（已结束）',
      summary: '为准备 Google Play 正式上线，封闭测试招募已结束。感谢各位测试员的参与。',
      sections: [
        {
          title: '说明',
          items: [
            'Android 版正在接受 Google Play 正式上线审核。上线后会在本公告列表与 Instagram 通知。',
            '意见反馈仍可通过 Instagram 私信或客服邮箱提交。',
          ],
        },
      ],
    },
    links: [
      { href: 'https://www.instagram.com/_neon_station/', label: { ko: '인스타그램 @_neon_station', en: 'Instagram @_neon_station', ja: 'Instagram @_neon_station', zh: 'Instagram @_neon_station' } },
    ],
  },
  {
    id: '2026-11-23-v1-0-9',
    date: '2026-11-23',
    type: 'update',
    status: 'live',
    version: '1.0.9',
    ko: {
      title: '1.0.9 업데이트: 스킬트리와 칩, 온라인 탭, 영어 · 중국어',
      summary: '새 재화 칩으로 키우는 스킬트리와 칩을 주는 특수 의뢰가 생겼습니다. 하단 [PVP] 탭은 PVP와 라인을 묶은 [온라인] 탭이 되었습니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            '스킬트리(에드온, 계정 Lv10): 칩으로 스펙 · 의뢰 · PVP 스킬을 올립니다. 아래층으로 갈수록 강화 시간이 길어집니다.',
            '특수 의뢰 「중계 서버 해킹」(계정 Lv10): 칩을 얻는 다섯 번째 의뢰입니다.',
            '퀀텀 · 보이드 · 오리진 외형이 부위마다 3종으로 늘었습니다.',
            '하단 [온라인] 탭: 왼쪽은 PVP, 오른쪽은 라인입니다(라인은 에드온에서 옮겨 왔습니다).',
            '채팅 결투 · PVP에서 상대의 펫도 함께 싸웁니다.',
            '프로필 › 설정 › 언어에서 한국어 · English · 中文(简体)를 고를 수 있습니다.',
            '랭킹 시상대(1~3위)에 프로필 이미지 · 칭호 · 장착 모습이 보입니다.',
          ],
        },
      ],
    },
    en: {
      title: '1.0.9 update — Skill Tree and Chips, Online tab, English and Chinese',
      summary: 'A Skill Tree powered by the new Chips currency arrived, along with a Special Job that pays Chips. The bottom [PVP] tab became [Online], which holds PVP and Lines.',
      sections: [
        {
          title: 'New',
          items: [
            'Skill Tree (Add-ons, account Lv10): spend Chips on stat, job and PVP skills. Deeper tiers take longer to upgrade.',
            'Special Job 「Relay Server Hack」 (account Lv10): the fifth job, and it pays Chips.',
            'Quantum, Void and Origin now have three looks per slot.',
            'The bottom [Online] tab: PVP on the left, Lines on the right (Lines moved from Add-ons).',
            'In chat duels and PVP, your opponent\'s pets fight too.',
            'Choose 한국어, English or 中文(简体) in Profile › Settings › Language.',
            'The ranking podium (1st–3rd) shows profile image, title and equipped look.',
          ],
        },
      ],
    },
  },
  {
    id: '2026-11-22-v1-0-8',
    date: '2026-11-22',
    type: 'update',
    status: 'live',
    version: '1.0.8',
    ko: {
      title: '1.0.8 업데이트: 새 장비 등급 퀀텀 · 보이드 · 오리진',
      summary: '싱귤래리티 위에 세 등급이 더해져 장비가 11등급이 되었습니다. 앱을 켜 둔 시간만큼 받는 접속 보상이 생겼습니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            '장비 등급 9~11이 생겼습니다. 퀀텀은 무기상 Lv21, 보이드는 Lv25, 오리진은 Lv29부터 나옵니다.',
            '접속 시간 보상: 앱을 켜 둔 시간을 하루 단위로 모아 보상을 받습니다.',
            '업데이트 선물로 모든 러너에게 50크레딧을 드렸습니다.',
            '임플란트 · 펫 일괄 판매가 생겼습니다.',
            '특수 의뢰가 3웨이브 전투로 바뀌었습니다.',
            '채팅이 실시간으로 이어지도록 고쳤습니다.',
          ],
        },
      ],
    },
  },
  {
    id: '2026-11-22-site',
    date: '2026-11-22',
    type: 'notice',
    ko: {
      title: '공식 사이트 · 인스타그램 개설',
      summary: '공식 사이트 neon-station.com과 인스타그램 @_neon_station을 열었습니다. 업데이트 소식과 쿠폰은 이 두 곳에 올립니다.',
      sections: [],
    },
    en: {
      title: 'Official site and Instagram are open',
      summary: 'We opened the official site neon-station.com and Instagram @_neon_station. Update news and coupons are posted in both places.',
      sections: [],
    },
    ja: {
      title: '公式サイト・Instagramを開設',
      summary: '公式サイト neon-station.com とInstagram @_neon_station を開設しました。アップデート情報とクーポンはこの2か所でお知らせします。',
      sections: [],
    },
    zh: {
      title: '官方网站 · Instagram 开通',
      summary: '官方网站 neon-station.com 与 Instagram @_neon_station 已开通。更新消息与兑换码会在这两处发布。',
      sections: [],
    },
    links: [
      { href: 'https://www.instagram.com/_neon_station/', label: { ko: '인스타그램 @_neon_station', en: 'Instagram @_neon_station', ja: 'Instagram @_neon_station', zh: 'Instagram @_neon_station' } },
    ],
  },
  {
    id: '2026-11-21-v1-0-7',
    date: '2026-11-21',
    type: 'update',
    status: 'live',
    version: '1.0.6 · 1.0.7',
    ko: {
      title: '1.0.6 · 1.0.7 업데이트: 길드 「라인」과 진압열차',
      summary: '길드 「라인」과 매주 내려오는 길드 보스 진압열차가 생겼습니다. 시그니처 세트가 20종으로 늘었습니다.',
      sections: [
        {
          title: '새로운 것',
          items: [
            '라인(길드, 계정 Lv10): 노선을 만들거나 탑승해 승무원끼리 출석 · 승차권 납부 · 토큰 상점 · 노선 무전을 함께합니다.',
            '진압열차: 매주 월요일 오전 9시에 내려옵니다. 라인 승무원이 함께 피해를 쌓아 멈춥니다.',
            '시그니처 세트 20종과 세트 전용 프로필 · 프로필 테두리, 칭호 112종이 생겼습니다.',
            '장비 [잠금]: 잠근 장비는 판매 · 일괄 판매에서 보호됩니다.',
            '무기상 거래 때 제련 연출이 나옵니다. 배경음악 3곡(라인 · 진압열차 · 피트)을 더했습니다.',
          ],
        },
      ],
    },
  },
];
