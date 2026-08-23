function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

window.initInteractives = function initInteractives() {
  initShared();
  initVpcLab();
  initIamEval();
  initS3Picker();
  initElbChooser();
  initMsgLab();
  initDrLab();
  initFailover();
  initThreeTier();
  initCidrLab();
  initArchitectLab();
};

function initShared() {
  const host = document.getElementById("lab-shared");
  if (!host) return;
  const items = [
    ["データセンターの鍵と監視", "aws"],
    ["ハイパーバイザー", "aws"],
    ["リージョン間の骨干ネットワーク", "aws"],
    ["ゲストOSのパッチ", "you"],
    ["IAMユーザーのMFA", "you"],
    ["S3バケットの公開設定", "you"],
    ["RDSのエンジンパッチ（マネージド）", "aws"],
    ["RDSに入れる個人データの分類", "you"],
    ["KMSキーのローテーション設定", "you"],
    ["Lambda実行環境の基盤", "aws"]
  ];
  host.innerHTML = "";
  const grid = el('<div class="grid-2"></div>');
  items.forEach(([name, who]) => {
    const c = el(`<button class="chip" type="button">${name}<br><small>クリックして担当を判定</small></button>`);
    c.addEventListener("click", () => {
      c.classList.add("on");
      c.querySelector("small").textContent = who === "aws" ? "AWSの責任（クラウドのセキュリティ）" : "あなたの責任（クラウド内のセキュリティ）";
    });
    grid.appendChild(c);
  });
  host.appendChild(grid);
}

function initCidrLab() {
  const host = document.getElementById("lab-cidr");
  if (!host) return;
  host.innerHTML = `
    <div class="lab-controls">
      <label>プレフィックス <input id="cidr-n" type="range" min="16" max="28" value="24"></label>
      <span id="cidr-out" class="mono"></span>
    </div>
    <p class="lab-note" id="cidr-note"></p>
    <svg class="scene" viewBox="0 0 900 200">
      <rect class="node" x="40" y="50" width="820" height="90" rx="12" id="cidr-bar"/>
      <text class="label" x="50" y="40">VPC 10.0.0.0/16 の中で、スライダーの /n サブネットが占める広さ</text>
    </svg>`;
  const n = host.querySelector("#cidr-n");
  const paint = () => {
    const p = Number(n.value);
    const hosts = Math.pow(2, 32 - p) - 2;
    host.querySelector("#cidr-out").textContent = `10.0.0.0/${p}  ≈ 使えるIP ${Math.max(hosts, 0)} 個`;
    const width = Math.max(36, Math.min(820, 820 * Math.pow(2, 16 - p)));
    host.querySelector("#cidr-bar").setAttribute("width", String(width));
    host.querySelector("#cidr-note").textContent =
      p <= 20 ? "広い。大きなVPCや多数のサブネット向け。試験ではVPCに /16、サブネットに /24 がよく出る。" :
      p <= 24 ? "/24 は256アドレス。よく使うサイズ。AWS予約で実質使えるのは少し減る。" :
      "狭い。LambdaやENIが多いとすぐ枯渇する。試験では「IPが足りない」シナリオで出る。";
  };
  n.addEventListener("input", paint);
  paint();
}

function initVpcLab() {
  const host = document.getElementById("lab-vpc");
  if (!host) return;
  host.innerHTML = `
    <div class="lab-controls">
      <button class="chip" data-path="web" type="button">1. ユーザー → Web</button>
      <button class="chip" data-path="nat" type="button">2. アプリ → インターネット（NAT）</button>
      <button class="chip" data-path="s3" type="button">3. アプリ → S3（エンドポイント）</button>
      <button class="chip" data-path="block" type="button">4. インターネット → アプリ（拒否）</button>
    </div>
    <p class="lab-note" id="vpc-msg">ボタンを押すと、パケットの通り道が動きます。</p>
    <svg class="scene" viewBox="0 0 960 380" id="vpc-svg"></svg>`;
  const svg = host.querySelector("#vpc-svg");
  svg.innerHTML = `
    <text class="label" x="20" y="28">インターネット</text>
    <rect class="node" id="n-inet" x="20" y="40" width="120" height="48" rx="10"/>
    <text class="label" x="42" y="70">Internet</text>
    <rect class="node" id="n-igw" x="180" y="40" width="120" height="48" rx="10"/>
    <text class="label" x="214" y="70">IGW</text>
    <rect class="node" id="n-alb" x="360" y="40" width="140" height="48" rx="10"/>
    <text class="label" x="392" y="70">ALB（公開）</text>
    <rect x="80" y="130" width="800" height="220" rx="16" fill="#13202e" stroke="#3d5570"/>
    <text class="label" x="100" y="156">VPC 10.0.0.0/16</text>
    <rect x="110" y="170" width="280" height="150" rx="12" fill="#1b3340" stroke="#4e7a72"/>
    <text class="label" x="120" y="192">パブリックサブネット / AZ-a</text>
    <rect class="node" id="n-nat" x="150" y="210" width="120" height="44" rx="8"/>
    <text class="label" x="176" y="237">NAT GW</text>
    <rect x="430" y="170" width="280" height="150" rx="12" fill="#2a2430" stroke="#7a5a6a"/>
    <text class="label" x="440" y="192">プライベートサブネット / AZ-a</text>
    <rect class="node" id="n-app" x="480" y="220" width="160" height="50" rx="8"/>
    <text class="label" x="510" y="250">App EC2</text>
    <rect class="node" id="n-s3" x="760" y="220" width="110" height="50" rx="8"/>
    <text class="label" x="792" y="250">S3</text>
    <text class="label" x="760" y="210" font-size="11">ゲートウェイVPCE</text>
    <circle id="pkt" class="pkt" r="8" cx="80" cy="64" opacity="0"/>`;
  const pkt = svg.querySelector("#pkt");
  const msg = host.querySelector("#vpc-msg");
  const paths = {
    web: { pts: [[80,64],[240,64],[430,64],[430,160],[560,245]], text: "ユーザー → IGW → ALB（公開サブネット）。SGで80/443だけ許可。" },
    nat: { pts: [[560,245],[210,232],[240,64],[80,64]], text: "プライベートEC2はパブリックIPを持たない。外向きはNAT経由。戻りはNATが覚えているので入れる。" },
    s3: { pts: [[560,245],[815,245]], text: "S3ゲートウェイエンドポイントはルートテーブルのプレフィックスリスト。インターネットもNAT料も不要。" },
    block: { pts: [[80,64],[240,64],[430,64]], text: "インターネットからプライベートEC2へ直接は届かない。ルートもパブリックIPもない。これが三段設計の要点。" }
  };
  function animate(key) {
    const { pts, text } = paths[key];
    msg.textContent = text;
    svg.querySelectorAll(".node").forEach(n => n.classList.remove("hot"));
    pkt.setAttribute("opacity", "1");
    pkt.setAttribute("cx", pts[0][0]);
    pkt.setAttribute("cy", pts[0][1]);
    const moveTo = (x, y, done) => {
      const x0 = Number(pkt.getAttribute("cx"));
      const y0 = Number(pkt.getAttribute("cy"));
      const t0 = performance.now();
      const tick = now => {
        const k = Math.min(1, (now - t0) / 480);
        const e = 1 - (1 - k) * (1 - k);
        pkt.setAttribute("cx", x0 + (x - x0) * e);
        pkt.setAttribute("cy", y0 + (y - y0) * e);
        if (k < 1) requestAnimationFrame(tick);
        else done();
      };
      requestAnimationFrame(tick);
    };
    let i = 0;
    const step = () => {
      i++;
      if (i >= pts.length) return;
      moveTo(pts[i][0], pts[i][1], step);
    };
    step();
  }
  host.querySelectorAll("[data-path]").forEach(b => {
    b.addEventListener("click", () => {
      host.querySelectorAll(".chip").forEach(x => x.classList.remove("on"));
      b.classList.add("on");
      animate(b.dataset.path);
    });
  });
}

function initArchitectLab() {
  const host = document.getElementById("lab-architect");
  if (!host) return;

  const services = [
    { id: "edge", name: "CloudFront + WAF", icon: "🌍", good: true, hint: "世界の入口。キャッシュとWeb攻撃対策。" },
    { id: "alb", name: "ALB", icon: "⚖️", good: true, hint: "HTTPを複数AZのアプリへ分散。" },
    { id: "asg", name: "EC2 Auto Scaling（2 AZ）", icon: "🖥️", good: true, hint: "障害時の交換と水平スケール。" },
    { id: "db", name: "RDS Multi-AZ", icon: "🗄️", good: true, hint: "同期スタンバイへ自動フェイルオーバ。" },
    { id: "single", name: "単一AZの巨大EC2", icon: "🏢", good: false, hint: "単一障害点。大きくしてもAZ障害には耐えない。" },
    { id: "publicdb", name: "公開サブネットのRDS", icon: "🔓", good: false, hint: "DBはプライベートに置き、アプリSGからだけ許可。" }
  ];

  host.innerHTML = `
    <p class="lab-note">要件：世界向けWeb / AZ障害に耐える / DBは非公開 / HTTP攻撃を防ぐ</p>
    <div class="lab-controls" id="arch-options"></div>
    <div class="arch-flow" id="arch-flow" aria-live="polite"></div>
    <div class="lab-controls">
      <button class="btn primary" id="arch-check" type="button">構成を採点</button>
      <button class="btn" id="arch-reset" type="button">やり直す</button>
    </div>
    <p class="lab-note" id="arch-result">4つの適切なサービスを選んでください。</p>`;

  const options = host.querySelector("#arch-options");
  const flow = host.querySelector("#arch-flow");
  const result = host.querySelector("#arch-result");
  const selected = new Set();

  const render = () => {
    flow.innerHTML = selected.size
      ? [...selected].map(id => {
          const service = services.find(s => s.id === id);
          return `<div class="arch-node ${service.good ? "" : "risky"}"><span>${service.icon}</span><b>${service.name}</b><small>${service.hint}</small></div>`;
        }).join('<span class="arch-arrow">→</span>')
      : '<div class="arch-empty">ここに構成が並びます</div>';

    options.querySelectorAll("[data-service]").forEach(button => {
      button.classList.toggle("on", selected.has(button.dataset.service));
    });
  };

  services.forEach(service => {
    const button = el(`<button class="chip" data-service="${service.id}" type="button">${service.icon} ${service.name}</button>`);
    button.addEventListener("click", () => {
      if (selected.has(service.id)) selected.delete(service.id);
      else selected.add(service.id);
      render();
    });
    options.appendChild(button);
  });

  host.querySelector("#arch-check").addEventListener("click", () => {
    const good = services.filter(s => s.good).map(s => s.id);
    const missing = good.filter(id => !selected.has(id));
    const risky = [...selected].filter(id => !services.find(s => s.id === id).good);
    if (!missing.length && !risky.length) {
      result.innerHTML = "<strong>✓ 合格構成</strong> エッジ → ALB → 複数AZの計算層 → Multi-AZ DB。各層のSGは直前の層からだけ許可します。";
      result.className = "lab-note result-ok";
    } else {
      result.innerHTML = `<strong>再設計：</strong>${missing.length ? ` 必要な部品が${missing.length}個不足。` : ""}${risky.length ? " 単一障害点または公開DBが含まれています。" : ""}`;
      result.className = "lab-note result-bad";
    }
  });

  host.querySelector("#arch-reset").addEventListener("click", () => {
    selected.clear();
    result.textContent = "4つの適切なサービスを選んでください。";
    result.className = "lab-note";
    render();
  });

  render();
}

function initIamEval() {
  const host = document.getElementById("lab-iam");
  if (!host) return;
  const layers = [
    { id: "scp", name: "1. SCP（Organizations）", desc: "アカウントに「やってはいけないこと」の天井。" },
    { id: "id", name: "2. アイデンティティベースポリシー", desc: "ユーザー／グループ／ロールに付く許可。" },
    { id: "res", name: "3. リソースベースポリシー", desc: "S3バケットなど資源側の許可。クロスアカウントで特に重要。" },
    { id: "perm", name: "4. 権限境界・セッションポリシー", desc: "最大権限をさらに狭めるオプション。" },
    { id: "kms", name: "5. KMSキーポリシー", desc: "暗号化オブジェクトでは最後の門。" }
  ];
  host.innerHTML = `<p class="lab-note">各層をクリック。最後に「評価してみる」で、明示的拒否が最優先であることを確認します。</p>`;
  const box = el('<div></div>');
  layers.forEach(l => {
    const row = el(`<button class="choice" type="button"><strong>${l.name}</strong><br>${l.desc}</button>`);
    row.addEventListener("click", () => row.classList.toggle("correct"));
    box.appendChild(row);
  });
  const deny = el('<label class="chip" style="margin:10px 0;display:inline-block"><input type="checkbox" id="iam-deny"> どこかに明示的 Deny がある</label>');
  const go = el('<button class="btn primary" type="button">評価してみる</button>');
  const out = el('<p class="lab-note" id="iam-out"></p>');
  go.addEventListener("click", () => {
    const explicit = host.querySelector("#iam-deny").checked;
    out.textContent = explicit
      ? "結果: 拒否。明示的 Deny は Allow より強い。SCP・IAM・リソース・境界のどれにあっても最終的に拒否。"
      : "結果: すべての層で Allow が揃い、Deny が無いときだけ許可。どれか欠けても（特にKMS）403になる。";
  });
  host.append(box, deny, go, out);
}

function initS3Picker() {
  const host = document.getElementById("lab-s3");
  if (!host) return;
  const cases = [
    { t: "毎日何度も読む画像", a: "S3 Standard", w: "低レイテンシ・取り出し料なし。デフォルト。" },
    { t: "月1回だけ読むがすぐ必要。AZ障害も耐える", a: "S3 Standard-IA", w: "30日最低保管と128KB最低課金、取り出し料あり。" },
    { t: "再作成できるセカンダリ複製。安くしたい", a: "S3 One Zone-IA", w: "AZが1つ。本データには使わない。" },
    { t: "頻度不明。取り出し料は嫌", a: "S3 Intelligent-Tiering", w: "監視料はかかるが自動階層化。" },
    { t: "四半期に1回、ミリ秒で取りたいアーカイブ", a: "S3 Glacier Instant Retrieval", w: "90日最低。Standard-IAより保管は安いが取り出しは高い。" },
    { t: "年1回で何時間待ってもよい監査ログ7年", a: "S3 Glacier Deep Archive", w: "180日最低。最安の長期保管。復元が必要。" }
  ];
  host.innerHTML = "";
  cases.forEach(c => {
    const b = el(`<button class="chip" type="button">${c.t}</button>`);
    b.addEventListener("click", () => {
      host.querySelectorAll(".chip").forEach(x => x.classList.remove("on"));
      b.classList.add("on");
      document.getElementById("s3-ans").innerHTML = `<strong>第一候補: ${c.a}</strong><br>${c.w}`;
    });
    host.appendChild(b);
  });
}

function initElbChooser() {
  const host = document.getElementById("lab-elb");
  if (!host) return;
  const q = [
    { t: "ホスト名やパスで振り分け、OIDC認証も", a: "ALB（L7）" },
    { t: "ゲームのUDP、超低遅延、固定IP", a: "NLB（L4）" },
    { t: "仮想ファイアウォールにトラフィックを通したい", a: "GWLB" },
    { t: "TLS終端してHTTPヘッダを見る", a: "ALB" }
  ];
  host.innerHTML = "";
  q.forEach(item => {
    const b = el(`<button class="chip" type="button">${item.t}</button>`);
    b.addEventListener("click", () => {
      b.classList.add("on");
      b.textContent = `${item.t} → ${item.a}`;
    });
    host.appendChild(b);
  });
}

function initMsgLab() {
  const host = document.getElementById("lab-msg");
  if (!host) return;
  host.innerHTML = `
    <div class="lab-controls">
      <button class="chip" data-m="sqs" type="button">注文を1件ずつ確実に処理</button>
      <button class="chip" data-m="sns" type="button">1件のイベントを3チームへ同時通知</button>
      <button class="chip" data-m="eb" type="button">EC2の状態変化だけを拾って自動化</button>
      <button class="chip" data-m="sfn" type="button">承認待ち→請求→メールの手順を管理</button>
    </div>
    <svg class="scene" viewBox="0 0 960 300" id="msg-svg"></svg>
    <p class="lab-note" id="msg-note">シナリオを押してください。</p>`;
  const svg = host.querySelector("#msg-svg");
  const note = host.querySelector("#msg-note");
  const draw = (mode) => {
    const map = {
      sqs: { title: "SQS: キュー（プル）", body: "Producer → Queue → Consumer。追いつかない間メッセージが待つ。標準は少なくとも1回、FIFOは順序と重複排除。" },
      sns: { title: "SNS: ファンアウト（プッシュ）", body: "Publisher → Topic → 多数の購読者。耐久処理が要る購読者にはSQSを挟む。" },
      eb: { title: "EventBridge: ルールで路由", body: "ソースのJSONをパターンマッチしてターゲットへ。AWSイベントやSaaS連携の第一候補。" },
      sfn: { title: "Step Functions: オーケストレーション", body: "分岐・待ち・再試行を状態マシンで。Lambdaをコードでつなぎすぎるときの代替。" }
    };
    const m = map[mode];
    note.textContent = m.body;
    svg.innerHTML = `
      <text class="label" x="24" y="36" font-size="16">${m.title}</text>
      <rect class="node hot" x="40" y="80" width="140" height="56" rx="10"/>
      <text class="label" x="70" y="114">Producer</text>
      <rect class="node hot" x="260" y="80" width="180" height="56" rx="10"/>
      <text class="label" x="300" y="114">${mode === "sfn" ? "State machine" : mode === "sqs" ? "Queue" : mode === "sns" ? "Topic" : "Event bus"}</text>
      <rect class="node" x="520" y="40" width="150" height="48" rx="10"/>
      <rect class="node" x="520" y="110" width="150" height="48" rx="10"/>
      <rect class="node" x="520" y="180" width="150" height="48" rx="10"/>
      <text class="label" x="545" y="70">Target A</text>
      <text class="label" x="545" y="140">Target B</text>
      <text class="label" x="545" y="210">Target C</text>
      <path d="M180 108 H260" stroke="#ff9900" stroke-width="3"/>
      <path d="M440 108 H520" stroke="#2bd4c7" stroke-width="3"/>
      <path d="M440 108 C480 108 480 64 520 64" stroke="#2bd4c7" stroke-width="3" fill="none"/>
      <path d="M440 108 C480 108 480 204 520 204" stroke="#2bd4c7" stroke-width="3" fill="none"/>`;
  };
  host.querySelectorAll("[data-m]").forEach(b => b.addEventListener("click", () => {
    host.querySelectorAll(".chip").forEach(x => x.classList.remove("on"));
    b.classList.add("on");
    draw(b.dataset.m);
  }));
  draw("sqs");
}

function initDrLab() {
  const host = document.getElementById("lab-dr");
  if (!host) return;
  host.innerHTML = `
    <label>RTO の厳しさ（左=何日でも可 / 右=ほぼゼロ）
      <input id="dr-rto" type="range" min="0" max="3" value="0" style="width:100%">
    </label>
    <div class="card" id="dr-out"></div>`;
  const data = [
    { n: "バックアップ＆リストア", c: "最安。S3/AMI/スナップショットから組み立て。RTOは数時間〜1日、RPOはバックアップ間隔。" },
    { n: "パイロットライト", c: "中核（DBなど）だけ別リージョンで小さく点火。災害時にアプリ層をスケールアウト。" },
    { n: "ウォームスタンバイ", c: "縮小版を常時稼働。切替は速いがコスト増。" },
    { n: "マルチサイト Active/Active", c: "両リージョンで本番相当。RTO/RPO最小、コスト最大。Route 53やGlobal Acceleratorで分散。" }
  ];
  const paint = () => {
    const i = Number(host.querySelector("#dr-rto").value);
    host.querySelector("#dr-out").innerHTML = `<h4>${data[i].n}</h4><p>${data[i].c}</p><p class="lab-note">試験では「要件のRTO/RPOと予算」を先に読み、過剰なActive-Activeを選ばない。</p>`;
  };
  host.querySelector("#dr-rto").addEventListener("input", paint);
  paint();
}

function initFailover() {
  const host = document.getElementById("lab-fail");
  if (!host) return;
  host.innerHTML = `
    <div class="lab-controls">
      <button class="btn primary" id="fail-btn" type="button">AZ-a を停止させる</button>
      <button class="btn" id="fail-reset" type="button">戻す</button>
    </div>
    <svg class="scene" viewBox="0 0 960 300">
      <rect class="node" id="f-alb" x="400" y="20" width="160" height="44" rx="8"/>
      <text class="label" x="450" y="48">ALB</text>
      <rect class="node" id="f-a" x="80" y="120" width="280" height="120" rx="12"/>
      <text class="label" id="f-at" x="160" y="155">AZ-a（正常）</text>
      <text class="label" x="150" y="190">EC2 × 2  / RDS プライマリ</text>
      <rect class="node" id="f-b" x="600" y="120" width="280" height="120" rx="12"/>
      <text class="label" x="680" y="155">AZ-b（待機）</text>
      <text class="label" x="650" y="190">EC2 × 2  / RDS スタンバイ</text>
    </svg>
    <p class="lab-note" id="fail-msg">正常時: ALBは両AZに振り分け、RDSは同期スタンバイ。</p>`;
  const down = () => {
    host.querySelector("#f-a").style.fill = "#4a2030";
    host.querySelector("#f-at").textContent = "AZ-a（障害）";
    host.querySelector("#fail-msg").textContent = "ALBはAZ-aを外し、Auto ScalingがAZ-bを増やす。RDSはスタンバイへ自動フェイルオーバ（数分）。これがMulti-AZ。";
  };
  const up = () => {
    host.querySelector("#f-a").style.fill = "";
    host.querySelector("#f-at").textContent = "AZ-a（正常）";
    host.querySelector("#fail-msg").textContent = "正常時: ALBは両AZに振り分け、RDSは同期スタンバイ。";
  };
  host.querySelector("#fail-btn").addEventListener("click", down);
  host.querySelector("#fail-reset").addEventListener("click", up);
}

function initThreeTier() {
  const host = document.getElementById("lab-3tier");
  if (!host) return;
  const layers = [
    { n: "エッジ", d: "Route 53 と CloudFront。世界の入口。WAF/Shieldもここ。" },
    { n: "公開層", d: "パブリックサブネットの ALB。インスタンスは置かないことも多い。" },
    { n: "アプリ層", d: "プライベートサブネットの EC2/ECS/Lambda。SGはALBからのみ。" },
    { n: "データ層", d: "さらに内側の RDS/DynamoDB/ElastiCache。アプリSGからのみ。" }
  ];
  host.innerHTML = "";
  layers.forEach((l, i) => {
    const b = el(`<button class="choice" type="button"><strong>${i + 1}. ${l.n}</strong> — クリック</button>`);
    b.addEventListener("click", () => { b.classList.add("correct"); b.innerHTML = `<strong>${i + 1}. ${l.n}</strong><br>${l.d}`; });
    host.appendChild(b);
  });
}
