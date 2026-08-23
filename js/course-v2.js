(() => {
  const lessons = [
    {
      id: "ch00",
      phase: "オリエンテーション",
      title: "この教材で、何をどの順番で学ぶのか",
      question: "AWSを知らない状態から、どうすれば設計問題を解けるようになるのでしょうか。",
      goals: [
        "SAA-C03が暗記試験ではなく、要件に合う設計を選ぶ試験だと説明できる",
        "この教材で作るシステムと、各章のつながりを把握する",
        "説明・操作・問題演習を使った学習方法を理解する"
      ],
      body: `
        <h3>この教材では、ひとつの会社を育てていきます</h3>
        <p>あなたは、小さなネットショップ「Sora Shop」のインフラ担当になりました。最初は1台のサーバーで商品を販売します。しかし利用者が増えるにつれて、「アクセスが集中すると遅い」「サーバーが止まると販売できない」「顧客情報を安全に扱いたい」といった課題が生まれます。</p>
        <p>各章では、このショップにAWSの仕組みを一つずつ追加します。ネットワークを作り、権限を守り、サーバーを増やし、データを適切な場所へ保存します。最後には、障害や災害にも耐え、費用も説明できる構成へ育てます。サービス名をばらばらに暗記するのではなく、<strong>なぜそのサービスが必要になったのか</strong>を物語の中で理解してください。</p>

        <h3>学習は5つの段階で進みます</h3>
        <div class="learning-roadmap">
          <div><b>1. 地図を持つ</b><span>AWSの範囲、リージョン、AZ</span></div>
          <div><b>2. 土台を作る</b><span>IP、VPC、IAM</span></div>
          <div><b>3. 部品を選ぶ</b><span>計算、保存、DB、連携</span></div>
          <div><b>4. 壊れ方を考える</b><span>可用性、DR、セキュリティ</span></div>
          <div><b>5. 制約で判断する</b><span>性能、運用負荷、コスト</span></div>
        </div>

        <h3>各章の読み方</h3>
        <p>最初に「今回解決する問題」と「学習目標」を確認します。本文では、前章までに作った構成に新しい要素を追加します。続く操作演習で挙動を確かめ、最後に<strong>その章で説明した範囲だけ</strong>を確認問題として出題します。問題に間違えても、解説を読んで理由を説明できれば学習は成功です。</p>
        <div class="callout ok"><strong>用語の調べ方</strong>オレンジ色の点線が付いた語句にカーソルを合わせると、短い補足が表示されます。本文の流れを止めずに意味を確認できます。</div>
      `,
      recap: ["ひとつのECサイトを段階的に改善する", "サービス名より、必要になった理由を理解する", "各章の問題は学習後に解く"],
      next: "次章では、試験の全体像とAWSのデータセンター構造を学びます。"
    },
    {
      id: "ch01",
      phase: "第1部：クラウドの地図",
      title: "SAA試験とAWSの世界",
      question: "Sora ShopをAWSへ移す前に、AWSは世界をどのように分けているのでしょうか。",
      goals: [
        "SAA-C03の4ドメインと試験形式を説明できる",
        "リージョン、AZ、エッジロケーションの違いを説明できる",
        "責任共有モデルでAWSと利用者の担当を切り分けられる"
      ],
      body: `
        <h3>試験は「最適な設計」を選ぶ</h3>
        <p>AWS Certified Solutions Architect – Associate（現行コード <strong>SAA-C03</strong>）は、AWSサービスの名前だけを問う試験ではありません。問題文には「停止時間は短くしたい」「運用担当者は少ない」「費用を最小化したい」といった条件が書かれます。複数の実現方法から、条件をすべて満たす設計を選びます。</p>
        <p>試験は65問・130分で、択一または複数選択です。50問が採点対象、15問は将来の問題を評価する未採点問題ですが、受験者には区別できません。合格基準は100〜1,000のスケールスコアで720です。出題領域は、セキュアな設計30%、回復力のある設計26%、高性能な設計24%、コスト最適化20%です。</p>

        <h3>リージョンは国や地域、AZは独立した拠点</h3>
        <p><span class="tip" data-term="リージョン">リージョン</span>は、東京や大阪など地理的に離れたAWSの運用地域です。利用者との距離、法令、災害対策を考えて選びます。1つのリージョンには複数の<span class="tip" data-term="AZ">アベイラビリティーゾーン（AZ）</span>があります。AZは電源やネットワークが独立しているため、2つ以上のAZへシステムを分けると、1か所の障害に耐えやすくなります。</p>
        <p><span class="tip" data-term="エッジロケーション">エッジロケーション</span>は、利用者の近くでコンテンツ配信や名前解決を行う拠点です。リージョンにアプリ本体を置き、エッジから画像などを届けると、世界中の利用者が待つ時間を短くできます。</p>

        <h3>安全性はAWSだけに任せられない</h3>
        <p><span class="tip" data-term="責任共有モデル">責任共有モデル</span>では、建物、物理サーバー、仮想化基盤など「クラウドそのもの」をAWSが守ります。一方、利用者はデータ、アクセス権、ネットワーク設定、EC2のゲストOSなど「クラウドの中で作ったもの」を守ります。マネージドサービスを選ぶほどAWSの担当範囲は広がりますが、データの公開範囲や権限設定は利用者の責任として残ります。</p>
        <div class="lab"><div class="lab-head"><h4>責任共有を仕分ける</h4><span class="lab-note">予想してから項目を押してください</span></div><div id="lab-shared"></div></div>
      `,
      recap: ["現行試験はSAA-C03、65問・130分・合格スコア720", "AZを分けると1拠点の障害へ備えられる", "設定とデータの安全性は利用者の責任"],
      next: "AWS内にネットワークを作るため、まずIPアドレスと通信の基礎を学びます。",
      quiz: "v2ch01"
    },
    {
      id: "ch02",
      phase: "第2部：ネットワークの土台",
      title: "IPアドレスから理解するネットワーク",
      question: "サーバー同士は、相手をどのように見つけて通信するのでしょうか。",
      goals: [
        "IPアドレス、ポート、DNSの役割を日常の例で説明できる",
        "CIDRの数字とネットワークの広さの関係を理解する",
        "パブリックIPとプライベートIPを区別できる"
      ],
      body: `
        <h3>通信には「住所」と「部屋番号」が必要です</h3>
        <p>ネットワークを町に例えると、IPアドレスは建物の住所です。インターネット上で重複しない住所がパブリックIP、会社やVPCの内部だけで使う住所がプライベートIPです。<code>10.0.0.0/8</code>、<code>172.16.0.0/12</code>、<code>192.168.0.0/16</code>などが代表的なプライベート範囲です。</p>
        <p>ポート番号は建物の中の部屋番号です。同じサーバーでも、HTTPSは443、SSHは22、MySQLは3306というように用途ごとに入口が違います。安全な設計では、必要な相手から必要なポートへの通信だけを許可します。</p>

        <h3>CIDRは住所の範囲を表します</h3>
        <p><span class="tip" data-term="CIDR">CIDR</span>の<code>/16</code>や<code>/24</code>は、住所のどこまでがネットワークを示す共通部分かを表します。数字が大きいほど共通部分が長く、利用できる住所は少なくなります。たとえば<code>/24</code>は256個のアドレスを含みます。AWSでは各サブネットの先頭4個と末尾1個が予約されるため、実際にリソースへ割り当てられる数は251個です。</p>
        <div class="lab"><div class="lab-head"><h4>CIDRの広さを変える</h4><span class="lab-note">スライダーを動かします</span></div><div id="lab-cidr"></div></div>

        <h3>DNSは名前から住所を引く電話帳です</h3>
        <p>利用者はIPアドレスではなく<code>shop.example.com</code>のような名前を使います。DNSは名前に対応するIPアドレスやロードバランサーを返します。AWSの<span class="tip" data-term="Route 53">Route 53</span>は、通常の名前解決に加えて、障害時に正常なシステムだけを返す役割も持ちます。</p>
        <div class="callout exam"><strong>試験での読み方</strong>「どの相手から、どのポートへ、どの経路で通信するか」を図にします。ネットワーク問題はサービス名より、パケットの通り道を追うことが重要です。</div>
      `,
      recap: ["IPは住所、ポートは部屋番号、DNSは電話帳", "CIDRの数字が大きいほど範囲は狭い", "プライベートIPはインターネットから直接届かない"],
      next: "この知識を使って、Sora Shop専用の仮想ネットワークであるVPCを作ります。",
      quiz: "v2ch02"
    },
    {
      id: "ch03",
      phase: "第2部：ネットワークの土台",
      title: "VPCに安全な3層ネットワークを作る",
      question: "Webサーバー、アプリ、DBをどこへ置けば、外部公開と安全性を両立できるでしょうか。",
      goals: [
        "VPC、サブネット、ルートテーブル、IGW、NATの役割を説明できる",
        "パブリックサブネットとプライベートサブネットを判定できる",
        "セキュリティグループとNACLの違いを説明できる",
        "S3用VPCエンドポイントを選ぶ理由を理解する"
      ],
      body: `
        <h3>VPCはAWS上に作る専用ネットワークです</h3>
        <p><span class="tip" data-term="VPC">VPC</span>を作るときは、最初にCIDRを決めます。たとえば<code>10.0.0.0/16</code>を選び、その中を複数の<span class="tip" data-term="サブネット">サブネット</span>へ分けます。サブネットは必ず1つのAZに属します。高可用な構成では、同じ役割のサブネットを2つ以上のAZに作ります。</p>

        <h3>公開か非公開かは、ルートで決まります</h3>
        <p><span class="tip" data-term="ルートテーブル">ルートテーブル</span>は通信の道案内です。インターネット宛ての<code>0.0.0.0/0</code>が<span class="tip" data-term="IGW">インターネットゲートウェイ</span>を向くサブネットは、パブリックサブネットになり得ます。外部公開するALBやNAT Gatewayを置きます。</p>
        <p>アプリやDBはプライベートサブネットに置き、インターネットから直接到達できないようにします。アプリが更新ファイルを取得するなど外向き通信だけ必要な場合は、パブリックサブネットの<span class="tip" data-term="NATゲートウェイ">NAT Gateway</span>を経由します。NATは外から始まる接続をアプリへ通しません。</p>

        <h3>通信の許可は二つの層で確認します</h3>
        <p><span class="tip" data-term="セキュリティグループ">セキュリティグループ</span>はEC2やALBなどに付けるステートフルなファイアウォールです。許可した通信の戻りは自動的に通ります。NACLはサブネット境界のステートレスなフィルターなので、往路と復路の両方を明示的に許可する必要があります。通常はSGを中心に設計し、NACLはサブネット単位の追加防御として使います。</p>

        <h3>AWSサービスへの専用道路を使う</h3>
        <p>プライベートサブネットからS3へ大量データを送るとき、NATを経由するとNATの処理料金が発生します。S3とDynamoDBにはゲートウェイ型<span class="tip" data-term="VPCエンドポイント">VPCエンドポイント</span>を使えます。インターネットを通らず、NAT料金も避けられます。その他の多くのAWSサービスには、ENIを使うインターフェイス型エンドポイント（PrivateLink）を選びます。</p>
        <div class="lab"><div class="lab-head"><h4>パケットの経路を確認する</h4><span class="lab-note">4種類の通信を順に押します</span></div><div id="lab-vpc"></div></div>
        <div class="lab"><div class="lab-head"><h4>高可用なWeb構成を組む</h4><span class="lab-note">要件に合う部品だけを選びます</span></div><div id="lab-architect"></div></div>
      `,
      recap: ["公開・非公開は名前ではなくルートで決まる", "SGはステートフル、NACLはステートレス", "S3への私的で安価な経路はゲートウェイ型VPCE"],
      next: "ネットワークを作ったので、次は誰が操作できるかをIAMで決めます。",
      quiz: "v2ch03"
    },
    {
      id: "ch04",
      phase: "第3部：安全な土台",
      title: "IAMで人とシステムの権限を守る",
      question: "運用担当者とEC2へ、必要な操作だけを安全に許可するにはどうすればよいでしょうか。",
      goals: [
        "ユーザー、グループ、ロール、ポリシーの関係を説明できる",
        "長期アクセスキーよりIAMロールを選ぶ理由を説明できる",
        "明示的DenyとSCPの働きを理解する",
        "社員、ワークロード、アプリ利用者の認証サービスを使い分ける"
      ],
      body: `
        <h3>認証と認可を分けて考えます</h3>
        <p>認証は「あなたは誰か」を確認すること、認可は「何をしてよいか」を決めることです。<span class="tip" data-term="IAM">IAM</span>では、ユーザーやロールという主体へ、<span class="tip" data-term="ポリシー">ポリシー</span>という許可文書を関連付けます。ポリシーにはEffect（許可か拒否）、Action（操作）、Resource（対象）などをJSONで記述します。</p>
        <p><span class="tip" data-term="最小権限">最小権限</span>とは、仕事に必要な操作と対象だけを許可することです。たとえば画像処理EC2には、特定のS3バケットから読む権限だけを与えます。すべての操作を表す<code>*</code>を安易に使いません。</p>

        <h3>人と機械では、身分の渡し方が違います</h3>
        <p>社員にはIAM Identity Centerから職務に応じたロールへ入ってもらう方法が推奨されます。ルートユーザーは日常作業に使わず、MFAを有効にして厳重に保管します。EC2、Lambda、ECSなどのワークロードには<span class="tip" data-term="ロール">IAMロール</span>を付けます。STSが有効期限の短い認証情報を自動発行するため、ソースコードへ長期アクセスキーを保存する必要がありません。</p>
        <p>ショップの顧客ログインにはCognitoを使います。社員のAWS操作はIdentity Center、AWS内のプログラムはロール、アプリの一般利用者はCognito、と対象者で分けると混乱しません。</p>

        <h3>複数のポリシーをまとめて評価します</h3>
        <p>同じ操作にAllowとDenyがある場合、明示的なDenyが優先されます。S3でKMS暗号化したオブジェクトを読むには、S3の読み取り許可だけでなくKMSキー側の復号許可も必要です。アクセスエラーでは「どの門で拒否されたか」を順に確認します。</p>
        <p><span class="tip" data-term="Organizations">AWS Organizations</span>の<span class="tip" data-term="SCP">SCP</span>は、組織やアカウントの最大権限を制限するガードレールです。SCP自体は権限を与えません。SCPで禁止されておらず、IAMなどで許可されて初めて操作できます。</p>
        <div class="lab"><div class="lab-head"><h4>IAMの評価順を試す</h4><span class="lab-note">Denyの有無を切り替えます</span></div><div id="lab-iam"></div></div>
      `,
      recap: ["社員はIdentity Center、ワークロードはロール、顧客はCognito", "明示的DenyはAllowより強い", "SCPは権限を与えず、許可の上限を決める"],
      next: "安全なネットワークと権限が整いました。次はアプリを動かす計算サービスを選びます。",
      quiz: "v2ch04"
    },
    {
      id: "ch05",
      phase: "第4部：アプリを動かす",
      title: "EC2・負荷分散・Auto Scaling",
      question: "利用者が急増しても止まらず、夜間には費用を抑える計算基盤をどう作るのでしょうか。",
      goals: [
        "EC2のインスタンスファミリーと購入方式を要件から選べる",
        "ALB、NLB、GWLBを用途で使い分けられる",
        "水平スケールとステートレス設計の関係を説明できる",
        "Auto Scalingが可用性とコストの両方に効く理由を理解する"
      ],
      body: `
        <h3>EC2は必要な性能の仮想サーバーです</h3>
        <p><span class="tip" data-term="EC2">EC2</span>では、CPU・メモリ・ネットワークの組み合わせをインスタンスタイプとして選びます。Mはバランス型、CはCPU処理、Rはメモリ利用、Tは一時的なバーストに向きます。最初から巨大な1台を選ぶのではなく、CloudWatchの実測を見て適正化します。</p>
        <p>短期間や予測不能な負荷はオンデマンド、1〜3年安定して使う基礎部分はSavings PlansやReserved Instances、中断されても再実行できるバッチはSpotが候補です。Spotは安価ですが、2分前の通知で回収される可能性があるため、本番の唯一のサーバーにはできません。</p>

        <h3>1台を大きくするより、複数台へ分けます</h3>
        <p><span class="tip" data-term="水平スケール">水平スケール</span>は、同じ役割のサーバー台数を増やす方法です。アプリがログイン状態をEC2のメモリだけに持つと、次のアクセスが別のEC2へ届いたときに状態を失います。セッションをDynamoDBやElastiCacheへ置く<span class="tip" data-term="ステートレス">ステートレス設計</span>にすると、どのEC2でも処理できます。</p>
        <p>ALBはHTTP/HTTPSの内容を見て、ホスト名やパスごとに振り分けます。NLBはTCP/UDPを低遅延で処理し、固定IPが必要な場合にも向きます。GWLBは仮想ファイアウォールなどの検査装置を通信経路へ挿入します。</p>

        <h3>Auto Scalingは台数と健康状態を管理します</h3>
        <p>Auto Scaling Groupは、CPU使用率やリクエスト数などを基に台数を増減します。最低台数を複数AZに分散しておけば、1台や1AZが故障しても新しいEC2を起動できます。起動テンプレートとユーザーデータを使い、同じ設定のサーバーを自動で再作成できるようにします。</p>
        <div class="lab"><div class="lab-head"><h4>要件からロードバランサーを選ぶ</h4></div><div class="lab-controls" id="lab-elb"></div></div>
      `,
      recap: ["EC2の種類は負荷の性質、購入方式は利用期間と中断可否で選ぶ", "Webの内容で振り分けるのはALB", "ステートレス化すると複数台へ安全に水平スケールできる"],
      next: "アプリを動かせるようになったので、画像やディスク、共有ファイルの保存先を選びます。",
      quiz: "v2ch05"
    },
    {
      id: "ch06",
      phase: "第5部：データを保存する",
      title: "S3・EBS・EFSをデータの形から選ぶ",
      question: "商品画像、EC2のディスク、複数台で使う共有ファイルは、同じ場所へ保存してよいのでしょうか。",
      goals: [
        "オブジェクト、ブロック、ファイルストレージを区別できる",
        "S3ストレージクラスをアクセス頻度と復元時間から選べる",
        "バージョニング、ライフサイクル、レプリケーションの役割を説明できる",
        "EBS、EFS、FSxの用途を比較できる"
      ],
      body: `
        <h3>データの使い方によって保存方式が変わります</h3>
        <p>S3はオブジェクトストレージです。ファイル本体とメタデータを、世界で一意の名前を持つバケットへ保存し、APIで読み書きします。容量を事前に用意する必要がなく、商品画像、バックアップ、ログ、データレイクに向きます。1オブジェクトは最大5TBで、設計耐久性は99.999999999%です。</p>
        <p><span class="tip" data-term="EBS">EBS</span>はEC2に接続するブロックストレージで、OSやDBのディスクとして使います。基本的に1つのAZに属するため、別AZへ移すときはスナップショットから復元します。一般用途はgp3、高いIOPSが必要ならio2、連続した大容量処理はst1が候補です。</p>
        <p><span class="tip" data-term="EFS">EFS</span>は複数AZのLinuxサーバーから同時にマウントできるNFSファイルシステムです。WindowsのSMB共有にはFSx for Windows File Server、高性能計算にはFSx for Lustreを選びます。</p>

        <h3>S3は「いつ、どれだけ読むか」でクラスを選びます</h3>
        <p>頻繁に読むデータはStandard、頻度が予測できない場合はIntelligent-Tiering、低頻度だがすぐ取り出したい場合はStandard-IAです。再作成可能で1AZの損失を許容できるならOne Zone-IAを検討できます。長期保存はGlacier系で、即時取得ならInstant Retrieval、数分〜時間待てるならFlexible Retrieval、年単位の保管で数時間待てるならDeep Archiveです。</p>
        <p>IAやGlacierには最低保存期間と取り出し料金があります。単純に1GB当たりの保管料だけを比べず、アクセス回数、オブジェクトサイズ、復元時間を確認します。</p>
        <div class="lab"><div class="lab-head"><h4>利用条件からS3クラスを選ぶ</h4><span class="lab-note">各シナリオを押します</span></div><div class="lab-controls" id="lab-s3"></div><div class="card" id="s3-ans">シナリオを選んでください。</div></div>

        <h3>消失と誤操作へ備えます</h3>
        <p>バージョニングは上書き前の版を残し、誤削除から戻せるようにします。ライフサイクルは古い版やログを安価なクラスへ移動し、期限後に削除します。CRRは別リージョン、SRRは同一リージョンへ複製します。改ざんを防ぐ必要がある監査データにはObject Lockを使用します。</p>
      `,
      recap: ["画像やバックアップはS3、EC2のディスクはEBS、Linux共有はEFS", "S3クラスは頻度・復元時間・最低期間で選ぶ", "誤操作はバージョニング、長期コストはライフサイクル"],
      next: "ファイルの保存先が決まったので、注文や会員情報を管理するデータベースを選びます。",
      quiz: "v2ch06"
    },
    {
      id: "ch07",
      phase: "第5部：データを保存する",
      title: "RDS・Aurora・DynamoDBとキャッシュ",
      question: "注文、商品カタログ、セッション情報では、必要なデータベースがどう違うのでしょうか。",
      goals: [
        "リレーショナルDBとNoSQLをアクセスパターンから選べる",
        "RDS Multi-AZと読み取りレプリカの目的を区別できる",
        "AuroraとDynamoDBの拡張機能を要件に結び付けられる",
        "ElastiCache、DAX、RDS Proxyの役割を区別できる"
      ],
      body: `
        <h3>最初に「どのように読むか」を決めます</h3>
        <p>注文と顧客を結合し、複数の更新を一つの取引として成功または失敗させたい場合は、リレーショナルDBが向きます。<span class="tip" data-term="RDS">RDS</span>はMySQL、PostgreSQLなどの運用をAWSが管理します。バックアップ、パッチ、監視を自動化し、利用者はスキーマとクエリに集中できます。</p>
        <p>キーを指定して1件を高速に取得し、利用者の増加に合わせて大規模に拡張したい商品カタログやセッションには<span class="tip" data-term="DynamoDB">DynamoDB</span>が向きます。テーブル結合を前提にせず、先にアクセスパターンを決めてパーティションキーを設計します。</p>

        <h3>可用性と性能の複製を混同しません</h3>
        <p>RDS Multi-AZは、別AZへ同期的にスタンバイを維持し、障害時に自動フェイルオーバするための機能です。通常、スタンバイを読み取り処理には使いません。一方、読み取りレプリカは非同期で複製し、参照処理を分散する性能機能です。必要なら昇格できますが、Multi-AZと同じ自動HA機能ではありません。</p>
        <p><span class="tip" data-term="Aurora">Aurora</span>はMySQL/PostgreSQL互換で、ストレージを3AZに6コピーし、自動拡張します。最大15の読み取りレプリカ、リージョン間のGlobal Database、変動負荷向けServerless v2を利用できます。</p>

        <h3>キャッシュはDBの代わりではなく、前段です</h3>
        <p>繰り返し読む結果をElastiCacheへ置くと、DBへのアクセスと応答時間を減らせます。永続化や複製、複雑なデータ型が必要ならValkey/Redis OSS、単純な分散キャッシュならMemcachedです。DAXはDynamoDB専用のインメモリキャッシュです。RDS Proxyはキャッシュではなく、Lambdaなどから急増するDB接続をプールします。</p>
        <div class="callout exam"><strong>問題文の順番</strong>データ構造 → 読み書きの量 → 可用性 → 運用負荷 → コストの順に読みます。「NoSQLの方が新しいから」では選びません。</div>
      `,
      recap: ["結合と取引はRDS/Aurora、キー中心の巨大スケールはDynamoDB", "Multi-AZはHA、読み取りレプリカは参照性能", "DAXはDynamoDBキャッシュ、RDS Proxyは接続プール"],
      next: "主要データを保存できました。次はサーバー管理を減らすLambdaとコンテナを学びます。",
      quiz: "v2ch07"
    },
    {
      id: "ch08",
      phase: "第6部：処理を疎結合にする",
      title: "Lambda・コンテナ・イベント連携",
      question: "画像処理や注文後の通知を、常時稼働サーバーなしで実行できるでしょうか。",
      goals: [
        "Lambdaが適する処理と15分制限を説明できる",
        "ECS、EKS、Fargateの関係を説明できる",
        "SQS、SNS、EventBridge、Step Functionsを使い分けられる",
        "疎結合が障害と負荷変動に強い理由を理解する"
      ],
      body: `
        <h3>短いイベント処理はLambdaへ移します</h3>
        <p><span class="tip" data-term="Lambda">Lambda</span>は、リクエストやイベントが来たときだけ関数を実行します。サーバーのOS管理がなく、実行回数と実行時間に応じて課金されます。S3へ商品画像が追加されたらサムネイルを作る、API Gatewayから注文を受ける、といった短い処理に向きます。1回の実行は最大15分です。</p>
        <p>起動されていない環境を準備するコールドスタートがあり、一定の低遅延が必要ならProvisioned Concurrencyを検討します。VPC内のRDSへ接続する場合はRDS Proxyで接続数の急増を抑えます。</p>

        <h3>コンテナは実行環境をまとめて運びます</h3>
        <p><span class="tip" data-term="ECS">ECS</span>はAWS独自のコンテナ管理、<span class="tip" data-term="EKS">EKS</span>はKubernetesのマネージドサービスです。既存のKubernetes資産や互換性が必要ならEKS、AWS上で単純に運用するならECSが選びやすいでしょう。どちらも実行基盤にEC2または<span class="tip" data-term="Fargate">Fargate</span>を使えます。FargateではEC2ノードの管理が不要です。</p>

        <h3>同期呼び出しの鎖を切ります</h3>
        <p>注文APIがメール処理の終了を待つ構成では、メール側の障害が注文受付まで止めます。SQSへメッセージを置けば、注文APIは先に応答し、メール処理は自分の速度で取り出せます。これが<span class="tip" data-term="疎結合">疎結合</span>です。標準キューは少なくとも1回配信なので、処理側を冪等にします。順序と重複排除が必要ならFIFOを選びます。繰り返し失敗したメッセージはDLQへ移します。</p>
        <p>SNSは1つのメッセージを複数の購読者へプッシュします。EventBridgeはイベント内容の規則でAWSサービスやSaaSのイベントを振り分けます。Step Functionsは、分岐、待機、再試行を含む一連の処理を状態機械として管理します。</p>
        <div class="lab"><div class="lab-head"><h4>要件に合う連携方法を比較する</h4></div><div id="lab-msg"></div></div>
      `,
      recap: ["15分以内のイベント処理はLambdaの候補", "FargateはECS/EKSのサーバー管理を減らす実行基盤", "待ち行列はSQS、一斉通知はSNS、規則振り分けはEventBridge"],
      next: "構成要素を独立させたので、次は実際に障害を起こし、回復方法を設計します。",
      quiz: "v2ch08"
    },
    {
      id: "ch09",
      phase: "第7部：壊れても続ける",
      title: "高可用性と災害復旧",
      question: "EC2、AZ、リージョンが停止したとき、どこまで早く戻す必要があるでしょうか。",
      goals: [
        "可用性、耐障害性、耐久性の違いを説明できる",
        "RTOとRPOからDR方式を選べる",
        "4つのDR戦略をコストと復旧速度で並べられる",
        "単一障害点を見つけて複数AZ構成へ直せる"
      ],
      body: `
        <h3>「何が壊れるか」を先に決めます</h3>
        <p>EC2 1台の故障にはAuto Scaling、AZ障害には複数AZ、リージョン全体の災害には別リージョンが必要です。すべてを最初から2リージョンで常時稼働させると高額になるため、事業が許容できる停止時間とデータ損失から設計します。</p>
        <p><span class="tip" data-term="RTO">RTO</span>は障害発生からサービスを復旧するまでの目標時間です。<span class="tip" data-term="RPO">RPO</span>は、どの時点までデータを戻せればよいか、つまり許容するデータ損失時間です。RTO 1時間・RPO 5分なら、1時間以内に復旧し、最大5分前までのデータを保持する設計が必要です。</p>

        <h3>DRは速いほど高くなります</h3>
        <p>バックアップ＆リストアは最安ですが、資源を作り直すためRTOが長くなります。パイロットライトはDBなど中心部だけを別リージョンで動かします。ウォームスタンバイは縮小版のシステムを常時稼働し、障害時に拡大します。マルチサイトActive/Activeは両方で本番処理するため最速ですが、最も高額で設計も複雑です。</p>
        <div class="lab"><div class="lab-head"><h4>AZ障害を発生させる</h4></div><div id="lab-fail"></div></div>
        <div class="lab"><div class="lab-head"><h4>RTOに合わせてDR方式を変える</h4></div><div id="lab-dr"></div></div>

        <h3>データごとに復旧方法を持ちます</h3>
        <p>S3はバージョニングとレプリケーション、EBSはスナップショットとリージョン間コピー、RDSは自動バックアップとスナップショット、DynamoDBはPoint-in-Time Recoveryを使えます。AWS Backupを使うと、複数サービスとアカウントのバックアップ方針を集約できます。バックアップは作るだけでなく、復元テストまで行います。</p>
      `,
      recap: ["障害範囲はインスタンス、AZ、リージョンの順に広がる", "RTOは復旧時間、RPOは許容データ損失", "DRはBackup/Restore→Pilot Light→Warm Standby→Active/Activeの順に速く高い"],
      next: "リージョン内の障害へ備えました。次は世界の利用者とオンプレミスをAWSへつなぎます。",
      quiz: "v2ch09"
    },
    {
      id: "ch10",
      phase: "第8部：世界とつなぐ",
      title: "Route 53・CloudFront・ハイブリッド接続",
      question: "世界中へ速く配信し、会社のデータセンターとも安全につなぐには何を使うのでしょうか。",
      goals: [
        "Route 53の主要ルーティングポリシーを要件から選べる",
        "CloudFrontとGlobal Acceleratorの違いを説明できる",
        "VPNとDirect Connectを速度、安定性、導入時間で比較できる",
        "VPC PeeringとTransit Gatewayを接続数から選べる"
      ],
      body: `
        <h3>DNSで正常な入口を案内します</h3>
        <p>Route 53の単純ルーティングは通常の1つの宛先、加重ルーティングは新旧環境へ90%と10%のように分けるカナリアリリースに使います。レイテンシルーティングは利用者から応答が速いリージョン、フェイルオーバーはヘルスチェックに基づく主系・待機系の切り替えです。地理的ルーティングは国や地域の規則で応答を変えます。</p>

        <h3>コンテンツは利用者の近くへ置きます</h3>
        <p><span class="tip" data-term="CloudFront">CloudFront</span>は、S3やALBをオリジンとして、エッジロケーションにコンテンツをキャッシュします。画像、動画、Webページだけでなく動的コンテンツの経路最適化にも利用できます。S3オリジンはOACを使い、CloudFrontからだけ読める非公開バケットにします。WAFをCloudFrontへ関連付けると、エッジでWeb攻撃を遮断できます。</p>
        <p>Global Acceleratorはキャッシュではありません。固定されたエニーキャストIPからAWSのグローバルネットワークへ入り、TCP/UDP通信を正常なリージョンへ導きます。固定IP、非HTTP、リージョンフェイルオーバーが条件なら候補です。</p>

        <h3>オンプレミスとは暗号化回線か専用線でつなぎます</h3>
        <p>Site-to-Site VPNはインターネット上に暗号化トンネルを作るため、短期間で導入できます。帯域と遅延はインターネットに影響されます。Direct Connectは専用接続で、安定した帯域と低いデータ転送料を得られますが、開通に時間がかかります。DX自体は暗号化を保証しないため、機密要件ではVPNを重ねることがあります。</p>
        <p>少数VPCの1対1接続はVPC Peeringです。推移的ルーティングはないため、VPCが増えると接続が複雑になります。多数のVPCとオンプレミスを中央ハブへ集める場合はTransit Gatewayを使います。</p>
      `,
      recap: ["HTTPコンテンツのキャッシュはCloudFront、固定IPと非HTTPの経路最適化はGlobal Accelerator", "すぐ始める暗号化接続はVPN、安定した専用接続はDX", "多数VPCのハブはTransit Gateway"],
      next: "外部との接点が増えたので、暗号化・攻撃防御・脅威検出を重ねます。",
      quiz: "v2ch10"
    },
    {
      id: "ch11",
      phase: "第9部：守り、観測する",
      title: "暗号化・防御・監査・監視",
      question: "攻撃を防ぎ、問題が起きたときに誰が何をしたか追跡するにはどうすればよいでしょうか。",
      goals: [
        "保管時暗号化と転送時暗号化を区別できる",
        "WAF、Shield、GuardDuty、Macie、Inspectorを使い分けられる",
        "CloudWatch、CloudTrail、Configの役割を区別できる",
        "Secrets ManagerとParameter Storeを選び分けられる"
      ],
      body: `
        <h3>データは保管中と通信中の両方を守ります</h3>
        <p>保管時暗号化ではKMSが鍵の作成、利用、監査を管理し、S3、EBS、RDSなどと統合します。SSE-KMSで暗号化したS3オブジェクトを読むには、S3権限に加えてKMSの復号権限が必要です。厳格な規制で専用HSMが必要ならCloudHSMを検討します。</p>
        <p>転送時暗号化にはTLSを使います。ACMはALBやCloudFrontに設定する証明書の発行と更新を管理します。DBパスワードなどはSecrets Managerへ保存し、自動ローテーションします。一般の設定値や安価な秘密保存にはSystems Manager Parameter Storeが使えます。</p>

        <h3>攻撃の種類ごとにサービスを分けます</h3>
        <p>Shield Standardは一般的なDDoS防御を自動提供します。Shield Advancedは大規模攻撃への追加保護と専門支援を提供します。WAFはHTTPの内容を調べ、SQLインジェクション、XSS、悪意あるボットを規則で遮断します。セキュリティグループはIPとポートを制御しますが、HTTP本文までは判断しません。</p>
        <p>GuardDutyはCloudTrail、VPC Flow Logs、DNSログなどから脅威を検出します。MacieはS3内の個人情報を発見・分類します。InspectorはEC2、コンテナイメージ、Lambdaなどの脆弱性を評価します。Security Hubは各サービスの検出結果を集約します。</p>

        <h3>「性能」「操作」「設定」を別々に記録します</h3>
        <p><span class="tip" data-term="CloudWatch">CloudWatch</span>はCPU使用率、リクエスト数、ログ、アラームなど、システムの現在の状態を観測します。<span class="tip" data-term="CloudTrail">CloudTrail</span>は、誰がいつどのAPIを呼んだかを監査します。<span class="tip" data-term="Config">AWS Config</span>はリソース設定の履歴を保存し、「SSHを全世界へ公開していないか」などの準拠状態を評価します。</p>
        <div class="callout exam"><strong>覚え方</strong>遅い原因を調べるならCloudWatch、削除した人物を調べるならCloudTrail、設定違反を継続確認するならConfigです。</div>
      `,
      recap: ["保管時はKMS、転送時はTLS/ACM", "Web攻撃はWAF、DDoSはShield、脅威検出はGuardDuty", "現在はCloudWatch、操作履歴はCloudTrail、設定準拠はConfig"],
      next: "安全に運用できる構成になりました。次は同じ要件を、より少ない費用で満たします。",
      quiz: "v2ch11"
    },
    {
      id: "ch12",
      phase: "第10部：費用を説明する",
      title: "コスト最適化を設計判断にする",
      question: "単に安いサービスを選ぶのではなく、必要な品質を保って費用を下げるには何を見るのでしょうか。",
      goals: [
        "固定負荷と変動負荷でEC2購入方式を選べる",
        "ストレージ、DB、ネットワークの主要コスト削減策を説明できる",
        "Budgets、Cost Explorer、CURの用途を区別できる",
        "運用負荷もコストとして考えられる"
      ],
      body: `
        <h3>最適化は、利用状況を測るところから始まります</h3>
        <p>最安の構成は、事業要件を満たせない構成ではありません。停止できない本番をすべてSpotにすると単価は下がりますが、事業損失が増えます。まず可用性、性能、復旧時間を決め、その範囲で過剰な容量と不要な運用を減らします。</p>
        <p>安定したEC2利用にはSavings PlansやRI、変動部分にはオンデマンド、再実行可能な処理にはSpotを組み合わせます。Auto Scalingでアイドル台数を減らし、Compute Optimizerで過剰なサイズを見つけます。イベント駆動で実行時間が短い処理はLambdaにすると、待機時間のサーバー料金を避けられます。</p>

        <h3>保存期間と通信経路が見えにくい費用を作ります</h3>
        <p>S3 Lifecycleで古いデータを適切なクラスへ移し、不要な旧バージョンや不完全なマルチパートアップロードを削除します。EBSはgp2からgp3への変更、不要スナップショットの整理を検討します。DBは読み書き量が予測できなければDynamoDB On-Demand、休止時間のある開発環境はRDS停止やAurora Serverless v2が候補です。</p>
        <p>NAT Gatewayは時間料金と処理データ量の料金があります。S3やDynamoDBへの大量通信はゲートウェイ型VPCエンドポイントへ変更します。CloudFrontのキャッシュは、利用者の応答を速くすると同時にオリジンからの転送量を減らします。AZ間通信にも料金が発生するため、通信量の多い処理では配置を確認します。</p>

        <h3>請求を可視化し、異常を早く知ります</h3>
        <p>Cost Explorerはサービスやタグごとの傾向分析、AWS Budgetsは予算や予測額のしきい値通知、Cost and Usage Report（CUR）は最も詳細な利用明細をS3へ出力します。コスト配分タグを付けると、部署や環境ごとに費用を説明できます。</p>
      `,
      recap: ["要件を満たした上で、アイドルと過剰容量を減らす", "NAT処理料、AZ間転送、古いストレージは見落としやすい", "傾向はCost Explorer、通知はBudgets、詳細分析はCUR"],
      next: "最後の知識章では、既存システムとデータをAWSへ移し、分析する方法を学びます。",
      quiz: "v2ch12"
    },
    {
      id: "ch13",
      phase: "第11部：移し、活用する",
      title: "移行・データ転送・分析の入口",
      question: "オンプレミスのサーバー、DB、数十TBのファイルを、停止時間と回線速度に合わせてどう移すのでしょうか。",
      goals: [
        "MGN、DMS、DataSync、Snow Family、Transfer Familyを使い分けられる",
        "ストリーミング取り込みとバッチ変換を区別できる",
        "Kinesis、Firehose、Glue、Athena、Redshiftの流れを説明できる",
        "分析サービスをSAAで必要な深さに絞って理解する"
      ],
      body: `
        <h3>移す対象と停止可能時間からサービスを選びます</h3>
        <p>サーバー全体を大きく変更せずEC2へリホストするならApplication Migration Service（MGN）を使います。稼働中DBの停止を短く移行するならDMSが継続的に変更を複製します。異なるDBエンジンへ移る場合は、Schema Conversion Toolなどでスキーマ変換も検討します。</p>
        <p>オンプレミスとS3/EFS/FSx間でファイルを高速・継続転送するならDataSyncです。SFTP、FTPS、FTPの既存利用者をS3/EFSへ接続するならTransfer Familyです。回線では数週間かかる数十TB〜PBの一括移行にはSnow Familyの物理デバイスを使います。選ぶ前に「データ量÷実効帯域」で転送時間を概算します。</p>

        <h3>データは取り込み、保存、変換、参照の順に流れます</h3>
        <p>連続するクリックログやセンサーデータはKinesis Data Streamsへ取り込み、独自アプリでリアルタイム処理できます。運用を減らしてS3、Redshift、OpenSearchへ配信するならData Firehoseを使います。S3に貯めたデータはGlueクローラーでスキーマをカタログ化し、Glue ETLでCSVから列指向のParquetなどへ変換します。</p>
        <p>AthenaはS3上のデータへサーバーレスでSQLを実行し、スキャン量に応じて課金されます。パーティション、圧縮、Parquetでスキャン量を減らします。複雑で繰り返し実行する大規模分析やBI用のデータウェアハウスにはRedshiftを使います。SAAでは、個別の分析機能よりも、このデータの流れと運用負荷の違いを判断できれば十分です。</p>
      `,
      recap: ["サーバーはMGN、DBはDMS、オンラインファイルはDataSync、物理配送はSnow", "連続取り込みはKinesis、配信管理を減らすならFirehose", "S3の変換はGlue、SQL参照はAthena、倉庫はRedshift"],
      next: "すべての部品を学びました。最後に、問題文から要件を抽出して総合設計します。",
      quiz: "v2ch13"
    },
    {
      id: "ch14",
      phase: "総仕上げ",
      title: "総合設計：Sora Shopを完成させる",
      question: "複数のサービスが候補に見える長文問題を、どの順序で解けばよいでしょうか。",
      goals: [
        "問題文から機能要件と非機能要件を分けて抽出する",
        "セキュリティ、可用性、性能、コストの優先順位を判断する",
        "不正解の選択肢が要件のどこに反するか説明する",
        "弱点分野を特定して復習先を決める"
      ],
      body: `
        <h3>サービス名を見る前に、制約へ印を付けます</h3>
        <p>長文問題では、まず「何をするか」という機能要件と、「どの程度安全・高速・安価にするか」という非機能要件を分けます。次に、数値条件、最上級表現、運用条件へ印を付けます。「最小の運用負荷」ならマネージドやサーバーレス、「最小コスト」なら要件を満たす中で過剰な構成を除きます。</p>
        <div class="exam-method">
          <div><b>1</b><span>対象データと通信の流れを描く</span></div>
          <div><b>2</b><span>RTO/RPO、遅延、規模を拾う</span></div>
          <div><b>3</b><span>公開範囲と権限を確認する</span></div>
          <div><b>4</b><span>運用負荷とコストで候補を絞る</span></div>
          <div><b>5</b><span>不正解が破る要件を説明する</span></div>
        </div>

        <h3>完成したSora Shopの構成</h3>
        <p>Route 53とCloudFrontが世界の利用者を受け、WAFがWeb攻撃を防ぎます。ALBは複数AZのAuto Scaling Groupへ通信を分散します。商品画像はOACで保護したS3、注文はMulti-AZのAurora、セッションはDynamoDBまたはElastiCacheへ置きます。注文後の処理はSQSで分離し、LambdaやECSが処理します。KMSでデータを暗号化し、CloudWatch、CloudTrail、Configで状態・操作・設定を観測します。</p>
        <p>この構成が常に正解なのではありません。たとえば注文量が小さく変動が大きいならDynamoDBやサーバーレス構成が有利です。重要なのは、各部品を選んだ理由を要件に結び付けて説明できることです。</p>
        <div class="callout exam"><strong>合格に向けた復習</strong>問題に間違えたら、正解だけを覚えず「問題文のどの言葉が判断材料だったか」「選ばなかったサービスはどの条件で正解になるか」を書き出してください。</div>
      `,
      recap: ["最初に制約を拾い、最後にサービスを選ぶ", "不正解が破る要件まで説明する", "弱点は対応する章へ戻って因果関係から復習する"],
      next: "ここからは公式問題セットと模擬試験で、時間内に判断する練習へ進みます。",
      quiz: "v2ch14"
    }
  ];

  const quizzes = {
    v2ch01: [
      {
        q: "東京リージョン内の1つのデータセンター群が停止しても、Sora Shopを継続したい。最初に採るべき設計はどれですか。",
        choices: ["東京と米国の2リージョンを常時Active/Activeにする", "同じAZにEC2を2台置く", "複数AZへアプリを配置する", "エッジロケーションだけにDBを置く"],
        a: 2,
        exp: "AZは電源やネットワークが独立した拠点です。1つのAZ障害への対策は複数AZ配置です。複数リージョンはリージョン全体の災害対策であり、この要件には過剰です。"
      },
      {
        q: "責任共有モデルで、S3バケットを誤って公開しないための設定は誰の責任ですか。",
        choices: ["AWS", "利用者", "データセンター事業者", "試験配信会社"],
        a: 1,
        exp: "AWSはS3を動かす物理・サービス基盤を守ります。バケットポリシー、公開ブロック、保存データの分類は利用者が設定するため、利用者の責任です。"
      }
    ],
    v2ch02: [
      {
        q: "CIDRについて正しい説明はどれですか。",
        choices: ["/24は/16より広い", "/24は256個のIPアドレスを含む", "10.0.0.0/16はパブリックIPである", "CIDRはポート番号を表す"],
        a: 1,
        exp: "/24ではホスト部分が8ビットなので2の8乗、256個のアドレスを含みます。AWSではそのうち5個が予約されます。"
      },
      {
        q: "HTTPSでWebサイトへ接続するとき、標準的に使うポートはどれですか。",
        choices: ["22", "53", "443", "3306"],
        a: 2,
        exp: "HTTPSは443です。22はSSH、53はDNS、3306はMySQLで使われます。必要なポートだけを許可することが安全な設計の基本です。"
      }
    ],
    v2ch03: [
      {
        q: "プライベートサブネットのEC2からS3へ毎日数TBを送りたい。インターネットを通さず、NAT処理料金も避ける方法はどれですか。",
        choices: ["EC2にパブリックIPを付ける", "S3ゲートウェイ型VPCエンドポイントを使う", "NAT Gatewayを追加する", "Internet GatewayをDBへ付ける"],
        a: 1,
        exp: "S3とDynamoDBにはゲートウェイ型VPCエンドポイントがあります。ルートテーブルに専用経路が追加され、インターネットとNATを経由しません。"
      },
      {
        q: "セキュリティグループとNACLの説明として正しいものはどれですか。",
        choices: ["SGはステートレスでNACLはステートフル", "SGはサブネットにだけ付ける", "SGはステートフル、NACLはステートレス", "どちらも戻り通信を自動許可する"],
        a: 2,
        exp: "SGはリソースに関連付けるステートフルな制御です。許可した通信の戻りは自動許可されます。NACLはサブネット境界で往復を別々に評価します。"
      }
    ],
    v2ch04: [
      {
        q: "EC2上のアプリが特定のS3バケットを読む、安全で運用負荷の小さい方法はどれですか。",
        choices: ["ルートのアクセスキーをコードへ保存する", "IAMユーザーの長期キーを全EC2へコピーする", "必要なS3権限を持つIAMロールをEC2へ付ける", "S3バケットを公開する"],
        a: 2,
        exp: "EC2にはIAMロールを付けます。STSが有効期限の短い認証情報を自動発行・更新するため、漏えいしやすい長期キーを保存しません。"
      },
      {
        q: "SCPでS3削除をDenyし、IAMポリシーでS3削除をAllowした場合、結果はどうなりますか。",
        choices: ["Allowされる", "Denyされる", "先に作った方が勝つ", "毎回ランダムに決まる"],
        a: 1,
        exp: "明示的DenyはAllowより優先されます。またSCPはアカウントで利用可能な権限の上限を決めるため、IAMでそれを超えて許可できません。"
      }
    ],
    v2ch05: [
      {
        q: "HTTPSのパス /images と /api で別のターゲットへ振り分けたい。選ぶロードバランサーはどれですか。",
        choices: ["ALB", "NLB", "GWLB", "NAT Gateway"],
        a: 0,
        exp: "ALBはレイヤー7でHTTPのホスト名やパスを判断できます。NLBはTCP/UDP、GWLBは仮想アプライアンスの挿入に使います。"
      },
      {
        q: "EC2を複数台へ増やす前に、アプリをステートレスにする主な理由は何ですか。",
        choices: ["EC2のCPUを常に100%にするため", "どのEC2へ届いても同じ処理を継続できるため", "S3を使えなくするため", "固定IPを増やすため"],
        a: 1,
        exp: "セッションを外部DBやキャッシュへ置けば、ALBがどのEC2へ送っても処理できます。故障したEC2も安全に置き換えられます。"
      }
    ],
    v2ch06: [
      {
        q: "複数AZのLinux EC2が同じファイルを同時に読み書きする場合、適切なサービスはどれですか。",
        choices: ["EBS gp3", "EFS", "S3 Glacier Deep Archive", "EC2 Instance Store"],
        a: 1,
        exp: "EFSは複数AZから同時にマウントできるNFS共有ファイルシステムです。EBSは基本的にEC2のブロックデバイスで、AZに属します。"
      },
      {
        q: "アクセス頻度が予測できず、取り出し料金を避けながらS3保管料を自動最適化したい。どれを選びますか。",
        choices: ["S3 Standardだけ", "S3 Intelligent-Tiering", "S3 One Zone-IA", "S3 Glacier Deep Archive"],
        a: 1,
        exp: "Intelligent-Tieringはアクセスパターンに応じて自動で階層を移し、通常階層の取り出し料金がありません。オブジェクトごとの監視・自動化料金は考慮します。"
      }
    ],
    v2ch07: [
      {
        q: "RDS Multi-AZと読み取りレプリカの主目的の組み合わせとして正しいものはどれですか。",
        choices: ["Multi-AZは読み取り性能、レプリカは暗号化", "Multi-AZは高可用性、レプリカは読み取り分散", "どちらもバックアップ削除", "どちらもS3配信"],
        a: 1,
        exp: "Multi-AZは同期スタンバイへの自動フェイルオーバーが目的です。読み取りレプリカは非同期複製で参照処理を分散します。"
      },
      {
        q: "DynamoDBの読み取りをマイクロ秒単位まで高速化したい。何を追加しますか。",
        choices: ["RDS Proxy", "DAX", "NAT Gateway", "EBS io2"],
        a: 1,
        exp: "DAXはDynamoDB専用のインメモリキャッシュです。RDS ProxyはRDSへの接続をプールするサービスです。"
      }
    ],
    v2ch08: [
      {
        q: "注文受付とメール送信を分離し、メール側が停止しても注文を受け続けたい。間に置く第一候補はどれですか。",
        choices: ["SQS", "EBS", "Route 53", "CloudHSM"],
        a: 0,
        exp: "SQSへ注文後のメッセージを保存すれば、メール処理は回復後に再開できます。処理速度の差もキューが吸収します。"
      },
      {
        q: "1つの注文イベントを、在庫・メール・分析の3システムへ配信したい。適切な構成はどれですか。",
        choices: ["SNSから各システム用SQSへファンアウト", "1つのEBSを3システムへ配る", "NACLで複製する", "RDS Multi-AZだけを使う"],
        a: 0,
        exp: "SNSは1対多のプッシュ配信に向きます。各購読先にSQSを置くと、それぞれが自分の速度で耐久的に処理できます。"
      }
    ],
    v2ch09: [
      {
        q: "RTOが24時間、RPOが12時間で、費用を最小にしたい。最初に検討するDR方式はどれですか。",
        choices: ["Active/Active", "Warm Standby", "Backup and Restore", "全EC2を専有ホストにする"],
        a: 2,
        exp: "復旧時間と許容データ損失が長いため、最も安いBackup and Restoreで要件を満たせる可能性が高いです。過剰な常時待機系は不要です。"
      },
      {
        q: "RPO 5分が意味するものはどれですか。",
        choices: ["5分以内にサービス画面を表示する", "最大5分前までのデータを復旧できる", "5分ごとにEC2を停止する", "障害を5分間だけ許可する"],
        a: 1,
        exp: "RPOは許容できるデータ損失の時間です。RTOは復旧までの時間なので、二つを区別します。"
      }
    ],
    v2ch10: [
      {
        q: "世界中へS3の画像を低遅延で配り、S3は非公開にしたい。適切な構成はどれですか。",
        choices: ["S3を公開して直接配信", "CloudFrontとOAC", "NAT Gatewayだけ", "Direct Connectだけ"],
        a: 1,
        exp: "CloudFrontがエッジへキャッシュし、OACによってCloudFrontだけが非公開S3を読めるようにします。"
      },
      {
        q: "オンプレミスとAWSを数日で暗号化接続したい。帯域の安定性は最優先ではない。何を選びますか。",
        choices: ["Site-to-Site VPN", "Direct Connectのみ", "Snowball", "VPC Peering"],
        a: 0,
        exp: "VPNはインターネット上に暗号化トンネルを作るため短期間で導入できます。Direct Connectは安定しますが開通に時間がかかります。"
      }
    ],
    v2ch11: [
      {
        q: "『誰が昨日S3バケットを削除したか』を調べるサービスはどれですか。",
        choices: ["CloudWatch", "CloudTrail", "Configだけ", "Macie"],
        a: 1,
        exp: "CloudTrailはAPI呼び出しの主体、時刻、操作、対象を記録します。CloudWatchは現在のメトリクスやログの監視が中心です。"
      },
      {
        q: "SQLインジェクションの遮断と、S3内の個人情報発見に使う組み合わせはどれですか。",
        choices: ["WAFとMacie", "ShieldとEBS", "GuardDutyとNAT", "ConfigとDAX"],
        a: 0,
        exp: "WAFはHTTP内容を検査し、SQLインジェクションなどを遮断します。MacieはS3内の機密情報を発見・分類します。"
      }
    ],
    v2ch12: [
      {
        q: "24時間一定して稼働し、中断できないEC2を3年間使う。適切な購入方式はどれですか。",
        choices: ["すべてSpot", "Savings PlansまたはReserved Instances", "毎時間作り直す", "専有ホストが常に最安"],
        a: 1,
        exp: "長期で安定した中断不可の利用にはコミット型割引が適します。Spotは中断可能な処理に使います。"
      },
      {
        q: "AWS利用額が予算の80%へ達したとき通知したい。何を使いますか。",
        choices: ["AWS Budgets", "Cost Explorerだけ", "CloudTrail", "DMS"],
        a: 0,
        exp: "AWS Budgetsは実績または予測費用が設定値へ達したときに通知できます。Cost Explorerは傾向の可視化と分析に使います。"
      }
    ],
    v2ch13: [
      {
        q: "100Mbps回線で50TBのファイルを短期間に一括移行したい。第一候補はどれですか。",
        choices: ["Snow Family", "Route 53", "DAX", "WAF"],
        a: 0,
        exp: "回線転送では長期間かかる大容量データは、Snow Familyの物理デバイスで配送します。継続的なオンライン同期ならDataSyncを検討します。"
      },
      {
        q: "S3のログへ、サーバーを管理せず必要なときだけSQLを実行したい。どれを選びますか。",
        choices: ["Athena", "RDS Proxy", "NLB", "CloudHSM"],
        a: 0,
        exp: "AthenaはS3上のデータへサーバーレスSQLを実行します。Parquet、圧縮、パーティションでスキャン量と費用を減らします。"
      }
    ],
    v2ch14: [
      {
        q: "『運用担当者は2人。アクセスは突発的。処理は30秒以内。最小の運用負荷』という問題で、最初に強く検討する計算方式はどれですか。",
        choices: ["専有ホスト上の巨大EC2", "Lambda", "常時3ノードのEKS", "オンプレミス増設"],
        a: 1,
        exp: "短時間、突発的、運用負荷最小という条件がLambdaに一致します。サービス名より、問題文の制約から候補を選びます。"
      },
      {
        q: "模擬問題を間違えた後の復習として、最も効果的な方法はどれですか。",
        choices: ["正解の記号だけ覚える", "問題を削除する", "判断材料と、不正解が破る要件を説明する", "同じ問題を解説なしで連打する"],
        a: 2,
        exp: "本試験では表現の異なるシナリオが出ます。判断理由と比較条件を説明できるようにすると、初見問題へ知識を転用できます。"
      }
    ]
  };

  function renderToc() {
    const groups = new Map();
    lessons.forEach((lesson, index) => {
      if (!groups.has(lesson.phase)) groups.set(lesson.phase, []);
      groups.get(lesson.phase).push({ lesson, index });
    });
    const toc = document.querySelector(".toc");
    if (!toc) return;
    toc.innerHTML = [...groups.entries()].map(([phase, items]) => `
      <div class="toc-group">
        <h2>${phase}</h2>
        ${items.map(({ lesson, index }) => `<a href="#${lesson.id}"><span class="num">${String(index).padStart(2, "0")}</span>${lesson.title}</a>`).join("")}
      </div>`).join("");
  }

  function renderLesson(lesson, index) {
    return `
      <article class="chapter lesson" id="${lesson.id}">
        <div class="lesson-position">
          <span>${lesson.phase}</span>
          <span>LESSON ${String(index).padStart(2, "0")} / ${String(lessons.length - 1).padStart(2, "0")}</span>
        </div>
        <h2 class="ch-title">${lesson.title}</h2>
        <p class="lesson-question">${lesson.question}</p>
        <section class="learning-goals">
          <h3>この章でできるようになること</h3>
          <ul>${lesson.goals.map(goal => `<li>${goal}</li>`).join("")}</ul>
        </section>
        <div class="lesson-body">${lesson.body}</div>
        <section class="lesson-recap">
          <h3>この章の要点</h3>
          <ol>${lesson.recap.map(item => `<li>${item}</li>`).join("")}</ol>
        </section>
        ${lesson.quiz ? `<div class="quiz" data-quiz="${lesson.quiz}"></div>` : ""}
        <div class="lesson-bridge"><b>次につながる問い</b><p>${lesson.next}</p></div>
        <div class="pager">
          ${index > 0 ? `<a class="btn" href="#${lessons[index - 1].id}">← 前の章</a>` : `<a class="btn" href="#top">← トップ</a>`}
          <button class="btn primary" data-complete="${lesson.id}" type="button">この章を完了</button>
          ${index < lessons.length - 1 ? `<a class="btn" href="#${lessons[index + 1].id}">次の章 →</a>` : `<a class="btn" href="#top">トップへ ↑</a>`}
        </div>
      </article>`;
  }

  function renderCourse() {
    renderToc();
    const content = document.querySelector(".content");
    if (!content) return;
    content.innerHTML = `
      <section class="hero" id="top">
        <div class="kicker">AWS CERTIFIED SOLUTIONS ARCHITECT – ASSOCIATE</div>
        <div class="status-pill">AWS公式ガイド確認済み：SAA-C03</div>
        <h2>Sora Shopを育てながら、AWS設計の理由を学ぶ</h2>
        <p>初学者のためのストーリー型教材です。各章で一つの課題を解決し、最後に「なぜそのサービスを選ぶのか」を自分の言葉で説明できる状態を目指します。</p>
        <div class="hero-actions">
          <a class="btn primary" href="#ch00">最初から学ぶ</a>
          <a class="btn" href="#ch14">総仕上げへ</a>
          <button class="btn" id="reset-progress" type="button">進捗をリセット</button>
        </div>
        <div class="hero-grid">
          <div class="stat"><b>15章</b><span>基礎から総合設計まで</span></div>
          <div class="stat"><b>28問</b><span>学習直後の確認問題</span></div>
          <div class="stat"><b>10+</b><span>操作できる図と演習</span></div>
          <div class="stat"><b>4領域</b><span>公式試験ドメインを網羅</span></div>
        </div>
        <div class="course-principle">
          <b>現在地が分かる → 背景を読む → 図を動かす → 学んだ範囲だけ解く → 次章へつなぐ</b>
        </div>
      </section>
      <section class="course-map" aria-label="コース全体像">
        <h2>学習の全体像</h2>
        <p>左から右へ、設計に必要な判断材料を積み上げます。</p>
        <div>
          <a href="#ch01"><b>1. 地図</b><span>AWSと試験</span></a>
          <a href="#ch02"><b>2. 土台</b><span>Network / IAM</span></a>
          <a href="#ch05"><b>3. 部品</b><span>Compute / Data</span></a>
          <a href="#ch08"><b>4. 連携</b><span>Serverless / Queue</span></a>
          <a href="#ch09"><b>5. 設計</b><span>HA / Security / Cost</span></a>
          <a href="#ch14"><b>6. 判断</b><span>総合問題</span></a>
        </div>
      </section>
      ${lessons.map(renderLesson).join("")}
      <section class="source-note">
        <h2>一次情報と更新方針</h2>
        <p>試験形式・配点・範囲はAWS公式 SAA-C03 Exam Guideを基準にしています。料金、サービス仕様、試験範囲は変更されるため、受験予約前に公式情報を確認してください。</p>
        <p class="refs">
          <a href="https://aws.amazon.com/jp/certification/certified-solutions-architect-associate/" target="_blank" rel="noopener">AWS公式 試験ページ</a>
          <a href="https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html" target="_blank" rel="noopener">AWS公式 Exam Guide</a>
          <a href="https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html" target="_blank" rel="noopener">Well-Architected Framework</a>
          <a href="https://skillbuilder.aws/" target="_blank" rel="noopener">AWS Skill Builder</a>
        </p>
      </section>`;
    window.QUIZZES = quizzes;
  }

  renderCourse();
})();
