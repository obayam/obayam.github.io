/* obaya.co.kr — 日本語 (JA) translations of the customer-facing sections */
window.OBAYA_I18N = window.OBAYA_I18N || {};
window.OBAYA_I18N.ja = {

about: `
        <div class="hero">
          <div>
            <span class="eyebrow">📚 My Library for Book · マイライブラリ</span>
            <h1 id="title-about">あなたの本棚を、<br><em>一冊も漏らさず。</em></h1>
            <p class="lead">紙の本・電子書籍・PDFに散らばったあなたの本を一か所に集め、<strong>大きな表紙と大きな文字</strong>で見せてくれる個人書斎アプリです。小さな文字と複雑な画面をそぎ落とし、目にやさしく手にやさしい書斎をつくりました。</p>
            <p class="empathy"><b>「あれ、この本買ったっけ？」</b>書店ごとに散らばった蔵書を3秒で確認し、二重購入を防ぎましょう。</p>
            <div class="hero-actions">
              <a class="btn primary" href="#/tutorial">🧭 チュートリアルを見る</a>
              <a class="btn" href="#/manual">📖 マニュアルを見る</a>
              <a class="btn" href="#/bug">🐞 バグ報告</a>
            </div>
          </div>
          <div class="hero-art">
            <span class="ribbon">📖 ハードカバー 1 を見る</span>
            <figure style="margin:0">
              <div class="photo-frame">
                <img src="assets/shots/book1.jpg" width="1100" height="764" alt="マイライブラリ ハードカバー 1 画面 — 開いた革製ハードカバーの左ページに表紙、右ページにタイトルと著者、右の情報パネルに書籍情報と巻リストが表示されている。">
              </div>
              <figcaption>開いた革製ハードカバーをページをめくるように — 📖 ハードカバー 1</figcaption>
            </figure>
          </div>
        </div>

        <div class="stats" aria-label="マイライブラリをひと目で">
          <div class="stat"><b>5つの</b><span>表示スタイル</span></div>
          <div class="stat"><b>4言語</b><span><span class="flag-row" role="img" aria-label="한국어 · English · 日本語 · 中文"><span class="flag flag-kr"></span><span class="flag flag-us"></span><span class="flag flag-jp"></span><span class="flag flag-cn"></span></span> 書斎と画面</span></div>
          <div class="stat"><b>1〜200巻</b><span>セットを一括登録</span></div>
          <div class="stat"><b>スマホ · タブレット · PC</b><span>機能は同じ、配置は別</span></div>
        </div>

        <div class="block">
          <span class="kicker">WHY MY LIBRARY</span>
          <h2>ここが気に入っています</h2>
          <div class="grid g3">
            <article class="card">
              <span class="card-ico" aria-hidden="true">🖼️</span>
              <h3>大きな表紙 · 大きな文字</h3>
              <p>表紙とタイトルを大きく、コントラストは鮮やかに見せます。深夜の書斎のような 🌙 ダークテーマと、紙の色の ☀️ ライトテーマから、楽なほうを選んで使えます。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><rect x="8.4" y="3.4" width="7.2" height="17.2" rx="1.5" fill="currentColor"/><path d="M6.5 4.4 2.9 7.2v9.6l3.6 2.8z" fill="currentColor"/><path d="M17.5 4.4l3.6 2.8v9.6l-3.6 2.8z" fill="currentColor"/></svg></span>
              <h3>5つの表示</h3>
              <p>3Dギャラリー · 本棚 · リスト · ハードカバー 1 · ハードカバー 2、5つの表示。その日の気分や画面に合わせて、書斎の見た目を選べます。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">🌐</span>
              <h3>4言語の書斎</h3>
              <p><span class="flag flag-kr" role="img" aria-label="한국어"></span>한국어 · <span class="flag flag-us" role="img" aria-label="English"></span>English · <span class="flag flag-jp" role="img" aria-label="日本語"></span>日本語 · <span class="flag flag-cn" role="img" aria-label="中文"></span>中文。国旗を押すと言語ごとに書斎が別に開き、アプリの画面も4言語に対応しています。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">📚</span>
              <h3>セット・シリーズ管理</h3>
              <p>同じシリーズはひとまとめに整理されます。≡ のつまみをドラッグして順番を変えると、1, 2, 3… の巻番号がすぐに振り直され、すでに持っている巻は飛ばして続きから追加できます。<b>🔢 タイトル番号順に並べる</b> は1回で巻数を順にそろえ、<b>✏️ 選択を一括編集</b> はチェックした巻の情報をまとめて変え、<b>≡ まとめてドラッグ</b> は複数の巻を一度に動かせます。同じタイトルでも著者・出版社が違う版は別々に分かれます。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">🛒</span>
              <h3>所持・ウィッシュ管理</h3>
              <p>E-Book · PDF · 紙の本 · レンタル · サブスク · 🛒 ウィッシュで、本がどこにあるかを分けて記録し、RIDI Books · Vflat · YES24 · KakaoPage · Naver Series · 教保文庫 · Aladin · Millie's Library など使っているプラットフォームも一緒に表示します。まだ買っていない本は 🛒 ウィッシュに入れておき、買ったら所持の区分だけ変えれば済みます。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">👑</span>
              <h3>読了回数 · 王冠</h3>
              <p>読み終わった本は ✓ 読了を一度押すだけ！ 読み返すたびに回数が重なり、2回目からは ✓ n回読了と表示されます。いちばん多く読んだ本には上部に王冠バナーと 👑 王冠が付きます。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">🏆</span>
              <h3>トロフィー · 名誉の殿堂</h3>
              <p>本を登録して読了するほど、24種類のトロフィーと称号が一つずつ開きます。上部の 🏆 名誉の殿堂では、集めたトロフィーを すべて · 獲得順 · 進捗順 · 分野別 で眺め、お気に入りのトロフィーを代表称号に設定できます。新しいトロフィーを手に入れると、数字チップの上に赤い <b>NEW</b> バッジが付きます。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">💡</span>
              <h3>本の豆知識</h3>
              <p>書斎に入れた本にまつわる豆知識50種が待っています。その本を入れると電球がつき、ついた電球を押すとお話が読めます。消えた電球は押すとヒントが見られ、新しく発見した豆知識があると 💡 ボタンに赤い <b>NEW</b> バッジが付きます。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">🎬</span>
              <h3>映画・ドラマの表示</h3>
              <p>映画・ドラマなど映像化された作品を示す機能です。本の修正や詳細画面で映像化をオンにすると、表紙の上の中央に 🎬 アイコンが現れ、どの本が映像になったのかひと目で分かります。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">🔍</span>
              <h3>探しやすい検索 · フィルター</h3>
              <p>ジャンル · 形態 · 所持 · プラットフォーム · 状態をチップで選んで絞り込み、タイトル · 著者 · 出版社 · メモから探します。スペースで区切った語はすべてを含む本だけを探し、01 と 1 は同じ数字として扱います。選んだ条件の結果は &lsquo;小説 · 120まとめ · 360冊&rsquo; のようにひと目で要約されます。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">✨</span>
              <h3>表紙・あらすじの自動入力</h3>
              <p>Open Library · 日本の国立国会図書館（NDL）· openBD から表紙とあらすじを探して入力します。⚙️ 設定に無料の Google Books API キーを入れると、Google Books からも一緒に探します。セットは一巻ずつ順に入れていくこともできます。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">⚙️</span>
              <h3>自分に合わせる設定</h3>
              <p>テーマ（自動 · ライト · ダーク）、アプリ言語、チュートリアルをもう一度見る、バックアップ · 復元、Google Books API キー（任意）を ⚙️ 設定ウィンドウの一か所で変えられます。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">📱</span>
              <h3>スマホ · タブレット · PC、同じ機能</h3>
              <p>スマホとタブレット、PCで機能はそっくり同じで、配置だけが違います。スマホはステージの下に縦の情報パネル、タブレット横向きと PC は右に2段の情報パネルが開きます。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">⚡</span>
              <h3>軽く開く大きな書斎</h3>
              <p>表紙は見える分だけ読み込み、大きすぎる表紙は自動で縮小して素早く見せます。一度見た表紙は端末に保存され、次からは書斎がもっと速く開きます。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">💾</span>
              <h3>バックアップ · 復元</h3>
              <p>書斎全体をバックアップ ZIP ファイルひとつに書き出し、いつでもそのファイルに戻せます。復元する前に今の書斎を自動でもう一度保管しておくので、うっかり戻しても心配いりません。</p>
            </article>
          </div>
        </div>

        <div class="block" id="sec-taste">
          <span class="kicker">MY OWN TASTE</span>
          <h2>書店の枠を超えた、<em>あなただけの本棚</em></h2>
          <p class="lead">自作の表紙も、お気に入りの写真も、自由に登録できます。</p>
          <div class="collage-grid">
            <figure>
              <img src="assets/shots/promo_collage_01_detective.jpg" width="400" height="600" loading="lazy" alt="推理傑作選コラージュ表紙 — 緋色の研究 · バスカビル家の犬 · シャーロック・ホームズの冒険 · 四つの署名 · 怪盗紳士ルパン">
              <figcaption>推理傑作選コレクション</figcaption>
            </figure>
            <figure>
              <img src="assets/shots/promo_collage_02_scifi_gothic.jpg" width="400" height="600" loading="lazy" alt="SF・ゴシック名作選コラージュ表紙 — 海底二万里 · 八十日間世界一周 · フランケンシュタイン · ドラキュラ">
              <figcaption>SF・ゴシック名作選</figcaption>
            </figure>
            <figure>
              <img src="assets/shots/promo_collage_03_korean_classics.jpg" width="400" height="600" loading="lazy" alt="韓国近代文学選コラージュ表紙 — 空と風と星と詩 · 翼 · 椿の花 · 運のよい日">
              <figcaption>韓国近代文学選</figcaption>
            </figure>
            <figure>
              <img src="assets/shots/promo_collage_04_global.jpg" width="400" height="600" loading="lazy" alt="World Classics コラージュ表紙 — The Adventures of Sherlock Holmes · Alice’s Adventures in Wonderland · The Time Machine · Pride and Prejudice · 吾輩は猫である">
              <figcaption>World Classics · 4言語</figcaption>
            </figure>
          </div>
          <h3 class="edition-title">🌏 同じ古典を四つの言語で — 4言語エディション</h3>
          <div class="edition-grid">
            <figure>
              <div class="photo-frame"><img src="assets/shots/promo_4lang_sanguo.jpg" width="1730" height="700" loading="lazy" alt="三国志演義 — 韓国語 · English · 日本語 · 中文でそれぞれ描いたパブリックドメイン表紙"></div>
              <figcaption>三国志演義 — 한국어 · English · 日本語 · 中文</figcaption>
            </figure>
            <figure>
              <div class="photo-frame"><img src="assets/shots/promo_4lang_journeywest.jpg" width="1730" height="700" loading="lazy" alt="西遊記 — 韓国語 · English · 日本語 · 中文でそれぞれ描いたパブリックドメイン表紙"></div>
              <figcaption>西遊記 — 한국어 · English · 日本語 · 中文</figcaption>
            </figure>
          </div>
          <div class="callout cyan" style="margin-top:18px"><b>セットの代表表紙を <code>📚 各巻の表紙</code> からワンタップ</b> — セット代表表紙ウィンドウで好きな巻の表紙を押すと、その表紙がセットの代表表紙になります。複数のプラットフォームにまたがるセットは、カードの <b><code>YES24 他1</code></b> のようなバッジでひと目で分かります。</div>
          <p class="small-note" style="margin-top:10px">上のコラージュ表紙4点は、すべて自作のパブリックドメイン（著作権切れ）作品の例示表紙です。自分の書斎でも、表紙をアップロードしたり、お気に入りの写真やURLに差し替えたりできます。</p>
        </div>

        <div class="block">
          <span class="kicker">THE SERIES</span>
          <h2>My Library for&hellip; シリーズ構想</h2>
          <p>プラットフォームごとに散らばったコンテンツを一か所で眺め、押すとすぐ開く書斎 — その第一弾が <strong>本（Book）</strong>です。本を皮切りに、音楽 · 映画 · ゲーム · 模型キットへと一つずつ広げていく予定です。</p>
          <div class="grid g3">
            <article class="card series-card now">
              <span class="series-ico" aria-hidden="true">📚</span>
              <div>
                <h3>My Library for Book <span class="pill gold">リリース準備中</span></h3>
                <p>紙の本 · 電子書籍 · PDFをひとつの書斎へ。このページで紹介しているマイライブラリが Book シリーズです。</p>
              </div>
            </article>
            <article class="card series-card">
              <span class="series-ico" aria-hidden="true">🎵</span>
              <div>
                <h3>My Library for Music <span class="pill">リリース予定</span></h3>
                <p>アルバム · プレイリスト · LPをジャケットと一緒に集める音楽書斎。</p>
              </div>
            </article>
            <article class="card series-card">
              <span class="series-ico" aria-hidden="true">🎮</span>
              <div>
                <h3>My Library for Game <span class="pill">リリース予定</span></h3>
                <p>Steam · コンソール · パッケージゲームを一か所で整理するゲーム書斎。</p>
              </div>
            </article>
            <article class="card series-card">
              <span class="series-ico" aria-hidden="true">🎬</span>
              <div>
                <h3>My Library for Movie <span class="pill">リリース予定</span></h3>
                <p>見たい映画 · ドラマと所持作品をポスターと一緒に整理する映画書斎。</p>
              </div>
            </article>
            <article class="card series-card">
              <span class="series-ico" aria-hidden="true">🤖</span>
              <div>
                <h3>My Library for Model Kit <span class="pill">リリース予定</span></h3>
                <p>プラモデル · フィギュア · ブロックキットの箱絵と組み立て過程、完成作品の写真を残す模型書斎。</p>
              </div>
            </article>
          </div>
          <div class="callout" style="margin-top:18px">
            <b>いまは My Library for Book ひとつに集中し、正式リリースの準備をしています。</b>残りのシリーズは順に発表していく予定です。 &mdash; My Library for Music · Movie · Game · Model Kit · Coming Soon © 2027 OBAYA
          </div>
        </div>

        <div class="block">
          <span class="kicker">WHO &amp; STORY</span>
          <h2>だれのためのアプリですか？</h2>
          <div class="grid g2">
            <article class="card">
              <h3>👓 小さな文字がつらい方</h3>
              <p>老眼 · 乱視があっても表紙とタイトルが大きくはっきり見えるように、文字とコントラストを惜しみなく大きくしました。</p>
            </article>
            <article class="card">
              <h3>📖 電子書籍と紙の本が入り混じっている方</h3>
              <p>E-Book · PDF · 紙の本まで、どこで買った本でもひとつの書斎に集まります。RIDI Books · YES24 · KakaoPage · Naver Series · Millie's Library · 教保文庫 · Aladin · Vflat など使っているプラットフォームも一緒に表示します。同じ本をもう一度買う前に、自分の書斎でまず確かめてみてください。</p>
            </article>
            <article class="card">
              <h3>📚 シリーズを集める方</h3>
              <p>巻番号がばらばらでも、セットが重なっていても大丈夫。ドラッグで並べ替え、続きから追加し、重複は一度に片付けられます。</p>
            </article>
            <article class="card">
              <h3>👑 推しの本がある方</h3>
              <p>何度読み返したかを回数で重ね、いちばん多く読んだ本に王冠を付けて自慢してみてください。</p>
            </article>
          </div>
          <p class="small-note">企画 · 開発: OBAYA · 最新バージョン v1.0.10 · 正式リリースの準備をしています。リリースのニュースは、このホームページでいちばん先にお知らせします。</p>
        </div>`,

tutorial: `
        <div class="page-head">
          <span class="eyebrow">🧭 チュートリアル</span>
          <h1 id="title-tutorial">初めて開いても、<em>3分で自分の書斎。</em></h1>
          <p class="lead">実際のアプリ画面をそのまま収録した5本の短い動画だけをまとめました。まずは動画で全体をつかんで、ボタンの名前や保存場所など、もっと詳しい説明が必要になったら下の <b>マニュアル</b> ボタンを押してください。</p>
        </div>

        <!-- 🎬 チュートリアル動画 5本 -->
        <section class="video-sec" aria-labelledby="vid-title">
          <div class="video-head">
            <span class="eyebrow">🎬 まずは動画で</span>
            <h2 id="vid-title">言葉で聞くと長いことも、<em>動画30秒でひと目で。</em></h2>
            <p class="video-lead">バックアップ · 復元から、検索 · フィルター、本の登録 · 編集、シリーズ · セット、4言語 · 5つの表示まで — 実際のアプリ画面をそのまま収録した5本です。見たい項目の再生ボタンを押してください。</p>
          </div>
          <div class="video-grid">
            <article class="video-card">
              <div class="video-frame">
                <video data-vid="t1" controls playsinline preload="none" muted width="780" height="1688" poster="assets/videos/t1_backup_restore_en_poster.jpg" aria-label="バックアップ · 復元 — 35秒のチュートリアル動画">
                  <source src="assets/videos/t1_backup_restore_en.mp4" type="video/mp4">
                  <track kind="subtitles" src="assets/videos/subtitles/t1_ja.vtt" srclang="ja" label="日本語" default>
                  このブラウザでは動画を再生できません。<a href="assets/videos/t1_backup_restore_en.mp4">動画ファイルをダウンロード</a>
                </video>
              </div>
              <div class="video-meta">
                <div class="video-top"><span class="pill cyan">#1</span><span class="video-len">⏱ 0:35</span></div>
                <h3>バックアップ · 復元</h3>
                <p>設定からバックアップ ZIP を書き出して保存先を確認し、空の新しい端末でそのファイルを再び読み込んで 12冊 · 表紙13枚がそのまま戻る流れを <b>35秒</b> にまとめました。</p>
              </div>
            </article>
            <article class="video-card">
              <div class="video-frame">
                <video data-vid="t2" controls playsinline preload="none" muted width="780" height="1688" poster="assets/videos/t2_search_filter_en_poster.jpg" aria-label="検索 · フィルター — 32秒のチュートリアル動画">
                  <source src="assets/videos/t2_search_filter_en.mp4" type="video/mp4">
                  <track kind="subtitles" src="assets/videos/subtitles/t2_ja.vtt" srclang="ja" label="日本語" default>
                  このブラウザでは動画を再生できません。<a href="assets/videos/t2_search_filter_en.mp4">動画ファイルをダウンロード</a>
                </video>
              </div>
              <div class="video-meta">
                <div class="video-top"><span class="pill cyan">#2</span><span class="video-len">⏱ 0:32</span></div>
                <h3>検索 · フィルター</h3>
                <p>フィルターを開いてジャンル「Novel」と状態「Unread」で絞り込み、検索欄に「Moby」と入力して『Moby-Dick』を見つける <b>32秒</b>。</p>
              </div>
            </article>
            <article class="video-card">
              <div class="video-frame">
                <video data-vid="t3" controls playsinline preload="none" muted width="780" height="1688" poster="assets/videos/t3_add_edit_en_poster.jpg" aria-label="本の登録 · 編集 — 33秒のチュートリアル動画">
                  <source src="assets/videos/t3_add_edit_en.mp4" type="video/mp4">
                  <track kind="subtitles" src="assets/videos/subtitles/t3_ja.vtt" srclang="ja" label="日本語" default>
                  このブラウザでは動画を再生できません。<a href="assets/videos/t3_add_edit_en.mp4">動画ファイルをダウンロード</a>
                </video>
              </div>
              <div class="video-meta">
                <div class="video-top"><span class="pill cyan">#3</span><span class="video-len">⏱ 0:33</span></div>
                <h3>本の登録 · 編集</h3>
                <p>＋ ボタンから新刊『Moonlit Walk』をタイトル · 著者 · 評価つきで登録し、詳細画面で評価を5に直して保存する <b>33秒</b>。</p>
              </div>
            </article>
            <article class="video-card">
              <div class="video-frame">
                <video data-vid="t4" controls playsinline preload="none" muted width="780" height="1688" poster="assets/videos/t4_series_en_poster.jpg" aria-label="シリーズ · セット — 26秒のチュートリアル動画">
                  <source src="assets/videos/t4_series_en.mp4" type="video/mp4">
                  <track kind="subtitles" src="assets/videos/subtitles/t4_ja.vtt" srclang="ja" label="日本語" default>
                  このブラウザでは動画を再生できません。<a href="assets/videos/t4_series_en.mp4">動画ファイルをダウンロード</a>
                </video>
              </div>
              <div class="video-meta">
                <div class="video-top"><span class="pill cyan">#4</span><span class="video-len">⏱ 0:26</span></div>
                <h3>シリーズ · セット</h3>
                <p>3巻セット『The Starlit Archive』の巻ごとの一覧を眺め、2巻を開いたあと、セットごと移動する画面までを見せる <b>26秒</b>。</p>
              </div>
            </article>
            <article class="video-card">
              <div class="video-frame">
                <video data-vid="t5" controls playsinline preload="none" muted width="780" height="1688" poster="assets/videos/t5_lang_views_en_poster.jpg" aria-label="4言語 · 5つの表示 — 34秒のチュートリアル動画">
                  <source src="assets/videos/t5_lang_views_en.mp4" type="video/mp4">
                  <track kind="subtitles" src="assets/videos/subtitles/t5_ja.vtt" srclang="ja" label="日本語" default>
                  このブラウザでは動画を再生できません。<a href="assets/videos/t5_lang_views_en.mp4">動画ファイルをダウンロード</a>
                </video>
              </div>
              <div class="video-meta">
                <div class="video-top"><span class="pill cyan">#5</span><span class="video-len">⏱ 0:34</span></div>
                <h3>4言語 · 5つの表示</h3>
                <p>Shelf · ハードカバー 1 · ハードカバー 2 · List と表示を切り替え、上の国旗で English → 日本語 → 中文 → 한국어 → English を行き来する <b>34秒</b>。</p>
              </div>
            </article>
          </div>
          <p class="video-foot">すべて実際のアプリ画面をそのまま収め、音声なしの字幕（CC）で案内しています。字幕はプレーヤーの CC ボタンでオン・オフできます。 · アプリの表示言語は英語です。</p>
        </section>

        <div class="tut-cta">
          <div class="tut-cta-text">
            <b>文でもくわしく確認したい方へ</b>
            <span>ボタンの名前から、検索 · フィルター、表示の切り替え、保存場所とバックアップまで、マニュアルに一つずつまとめてあります。</span>
          </div>
          <a class="btn primary" href="#/manual">📖 マニュアルを見る →</a>
        </div>`,

manual: `
        <div class="page-head">
          <span class="eyebrow">📖 マニュアル</span>
          <h1 id="title-manual">機能別 <em>取扱説明書。</em></h1>
          <p class="lead">初回起動と本の登録から、画面構成、検索 · フィルター、5つの表示、シリーズ管理、設定、読了 · 王冠、保存 · バックアップまで — My Library for Book のすべての機能を一つずつまとめました。気になる部分は上の目次からすぐに飛べます。</p>
        </div>

        <p class="manual-video-link"><a href="#/tutorial">🎬 動画ですぐ見たい方は → チュートリアルを見る</a></p>

        <nav class="toc" aria-label="マニュアル目次">
          <button type="button" data-scroll="sec-first">🚀 初回起動</button>
          <button type="button" data-scroll="sec-overview">🧭 画面構成</button>
          <button type="button" data-scroll="sec-add">➕ 本の登録 · 編集</button>
          <button type="button" data-scroll="sec-search">🔎 検索 · フィルター</button>
          <button type="button" data-scroll="sec-views">🖼 5つの表示</button>
          <button type="button" data-scroll="sec-series">📚 シリーズ · セット</button>
          <button type="button" data-scroll="sec-settings">⚙️ 設定</button>
          <button type="button" data-scroll="sec-read">👑 読了 · 映像化</button>
          <button type="button" data-scroll="sec-hall">🏆 名誉の殿堂 · 💡 本の豆知識</button>
          <button type="button" data-scroll="sec-data">💾 保存 · バックアップ</button>
        </nav>

        <div class="manual-sec" id="sec-first">
          <h2>🚀 初回起動</h2>
          <div class="grid g2">
            <article class="card">
              <h3>言語選択 — 大きな国旗4つから始まります</h3>
              <ul>
                <li>アプリを初めて開くと、<span class="flag-row" role="img" aria-label="한국어 · English · 日本語 · 中文"><span class="flag flag-kr"></span><span class="flag flag-us"></span><span class="flag flag-jp"></span><span class="flag flag-cn"></span></span> 한국어 · English · 日本語 · 中文 — 大きな国旗4つがまず迎えてくれます。使いたい言語を押し、<b>はじめる</b>を押せばOKです。</li>
                <li>背景では訓民正音 → 象形文字 → 羊皮紙 → 大図書館の4カットが <b>2.5秒ずつ</b> ゆっくり切り替わります。</li>
                <li>選んだ言語は <b>言語ごとの書斎</b> とアプリ画面の言語の両方に適用されます。あとから ⚙️ 設定で変えられます。</li>
              </ul>
            </article>
            <article class="card">
              <h3>5ステップのガイドツアー</h3>
              <p>始めると画面が少し暗くなり、実際のボタンを照らすチュートリアルが続きます。5つのステップに沿って、書斎の主な機能をひととおり触ってみます。</p>
              <ul>
                <li><b>① 表示5種 &amp; 左右めくり</b> — 5つの表示とページめくり</li>
                <li><b>② 検索 · フィルター</b> — 見たい本をすばやく探す</li>
                <li><b>③ ＋ 新しい本を登録</b> — 単巻とセット一括登録</li>
                <li><b>④ ✏️ 本の修正 · セットまとめ</b> — 情報の修正とシリーズのまとめ</li>
                <li><b>⑤ 本をタップ · 読了回数 · 👑 王冠</b> — 回数を重ねて推しの本に王冠を</li>
              </ul>
              <p><b>スキップ</b>でそのまま書斎に入ってもOK。あとから <b>⚙️ 設定 → 📖 チュートリアルをもう一度見る</b> でいつでも見直せます。</p>
            </article>
          </div>
          <div class="two-col" style="margin-top:16px">
            <figure style="margin:0">
              <div class="phone"><img src="assets/shots/firstrun.jpg" width="480" height="1039" loading="lazy" alt="初回起動の言語選択画面 — 訓民正音の背景に MY LIBRARY、韓国語・英語・日本語・中国語の国旗、はじめるボタンが表示されている。"></div>
              <figcaption>初回起動 — 言語選択</figcaption>
            </figure>
            <figure style="margin:0">
              <div class="phone"><img src="assets/shots/tutorial.jpg" width="480" height="1039" loading="lazy" alt="ガイドツアーのチュートリアル 1ステップ目 — 表示5種の切り替え案内カードと次へボタンが表示されている。"></div>
              <figcaption>ガイドツアー 1/5</figcaption>
            </figure>
          </div>
        </div>

        <div class="manual-sec" id="sec-overview">
          <h2>🧭 画面構成</h2>
          <div class="grid g2">
            <article class="card">
              <h3>上部ヘッダー</h3>
              <ul>
                <li><b>ロゴ &amp; 国旗</b> — <span class="flag-row" role="img" aria-label="한국어 · English · 日本語 · 中文"><span class="flag flag-kr"></span><span class="flag flag-us"></span><span class="flag flag-jp"></span><span class="flag flag-cn"></span></span> の国旗を押すと、その言語の書斎に切り替わります。言語を変えると検索語と検索欄はきれいに空になります。</li>
                <li><b>すべて · 読了 · 未読了</b> — いまの書斎の冊数と読了状況を一行で表示します。</li>
                <li><b>🔍 検索</b> — タイトル · 著者 · 出版社 · メモから探します。<b>↕ 並び替え</b> は新着登録順 · タイトル順 · 評価の高い順 · 著者順に切り替えます。</li>
                <li><b>表示 · ⚙️ 設定 · ＋ 追加</b> — 書斎の見た目を変え、設定を開き、新しい本を登録します。<b>＋ 追加</b> は右上（広い画面では右下）にあります。</li>
              </ul>
            </article>
            <article class="card">
              <h3>ステージと情報パネル</h3>
              <ul>
                <li><b>ステージ</b> — 選んだ表示で本が並ぶ場所です。左右の矢印 · ページ番号 · スワイプで移動し、キーボードの <span class="kbd">←</span> <span class="kbd">→</span> キーでもめくれます。</li>
                <li><b>情報パネル</b> — 選んでいる本/セットの情報、代表書籍カード、巻リスト、<b>選ぶ · 移動 · 複製 · 追加</b> ボタンがあります。</li>
                <li>スマホはステージの下に情報パネル（縦）、タブレット横向きと PC は右に情報パネル（2段）が開きます。</li>
              </ul>
            </article>
          </div>
          <div class="shot-gallery">
            <figure class="sg-phone">
              <div class="phone"><img src="assets/shots/mode-phone.jpg" width="480" height="1039" loading="lazy" alt="スマホの縦画面の 3Dギャラリー 表示 — 3Dの本が並び、下の情報パネルに本の情報が表示されている。"></div>
              <figcaption><b>片手スマホモード</b> （縦）</figcaption>
            </figure>
            <figure class="sg-wide">
              <div class="photo-frame"><img src="assets/shots/mode-tablet.jpg" width="1100" height="688" loading="lazy" alt="タブレットの横画面の 3Dギャラリー 表示 — 広いステージの右側に2段の情報パネルがあり、本の情報とボタンが表示されている。"></div>
              <figcaption><b>タブレット・PC ワイドモード</b>（横・縦対応）</figcaption>
            </figure>
            <p class="sg-note">どの機器を使っても<b>機能は同じ</b>で、画面の大きさに合わせて<b>いちばん心地よい配置</b>で開きます。</p>
          </div>
        </div>

        <div class="manual-sec" id="sec-add">
          <h2>➕ 本の登録 · 編集</h2>
          <div class="grid g2">
            <article class="card">
              <h3>新しい本を登録 — ＋ ボタン</h3>
              <ul>
                <li><b>＋</b> ボタンは右上（広い画面では右下）にあります。押して <b>単巻 | セット一括</b> から選びます。</li>
                <li>タイトルを入力して検索すると、<b>表紙 · 著者 · 出版社 · あらすじ</b>を自動で取ってきて入力します。</li>
                <li>セットは <b>シリーズ名</b> と <b>開始 〜 終了巻数</b> を入れるだけで、<b>1〜200巻</b>が一度に登録されます。すでに持っている巻は飛ばして次の巻から続けて追加します。</li>
                <li>表紙がなければ、検索結果から選ぶか自分でアップロードできます。</li>
              </ul>
            </article>
            <article class="card">
              <h3>表紙 · あらすじを変える</h3>
              <ul>
                <li>本を開いてから <b>✏️ 情報の修正</b> の <b>表紙を変える</b> で、<b>🔍 もう一度検索</b> · <b>🖼️ 写真</b> · <b>🔗 URL</b> のうち楽な方法で表紙を変えます。</li>
                <li><b>🔎 Google 画像で探す</b> — 表紙を変える画面と <b>✏️ セットの代表表紙・タイトル</b> ウィンドウで、ボタン1回で Google 画像検索を開き、好みの表紙を探せます。見つけた画像は <b>🖼️ 写真</b> アップロードか <b>🔗 URL</b> で入れます。PC では新しいウィンドウですぐ開き、スマホでは検索アドレスをコピーするのでブラウザに貼り付けて開いてください。</li>
                <li>詳細パネルのあらすじは <b>もっと見る</b> で最後まで広げて見られ、空なら <b>あらすじを再取得</b> で探し直します。</li>
                <li>セットの表紙とあらすじは、下の <b>📚 シリーズ · セット</b> にある <b>🎨 表紙 &amp; あらすじ一括取得</b> で1巻から順に入れていきます。</li>
              </ul>
            </article>
          </div>
          <div class="two-col" style="margin-top:16px">
            <figure style="margin:0">
              <div class="phone"><img src="assets/shots/bulk.jpg" width="480" height="1039" loading="lazy" alt="セット一括登録画面 — シリーズ名と開始巻数から終了巻数までを入力する欄が表示されている。"></div>
              <figcaption>セット一括登録</figcaption>
            </figure>
            <figure style="margin:0">
              <div class="phone"><img src="assets/shots/desc.jpg" width="480" height="1039" loading="lazy" alt="本の詳細画面 — 表紙 · あらすじ · 読了回数と情報の修正ボタンが表示されている。"></div>
              <figcaption>本の詳細 · あらすじを広げる</figcaption>
            </figure>
          </div>
        </div>

        <div class="manual-sec" id="sec-search">
          <h2>🔎 検索 · フィルター</h2>
          <h3>フィルター</h3>
          <ul>
            <li><b>ジャンル</b> — 小説 · 人文／社会 · 経済／経営 · 自己啓発 · エッセイ · IT／科学 · コミックス · ウェブトゥーン · ウェブ小説 · その他</li>
            <li><b>形態</b> — 単巻 / セット · シリーズ</li>
            <li><b>所持</b> — E-Book · PDF · 紙の本 · レンタル · サブスク · 🛒 ウィッシュ</li>
            <li><b>プラットフォーム</b> — RIDI Books · Vflat · YES24 · KakaoPage · Naver Series · 教保文庫 · Aladin · Millie's Library · ＋ 編集</li>
            <li><b>状態</b> — 読了 / 未読了</li>
            <li>複数の条件を同時にオンにして、見たい本だけを選んで見られます。フィルター行を畳んでいても、<b>&lsquo;小説 · 120まとめ · 360冊&rsquo;</b> のように今の条件の結果がひと目で見えます。</li>
            <li>スマホではフィルターを開いたまましばらく触れないと、ひとりでに畳まれて本をより広く見られます。</li>
          </ul>
          <h3>検索</h3>
          <ul>
            <li>タイトル · 著者 · 出版社 · メモ · コメントから探します。</li>
            <li><b>Enter</b> を押すか <b>検索</b> ボタンを押すと、フィルターがひとりでに畳まれて結果が大きく表示されます。</li>
            <li>検索欄の <b>✕</b> は検索語を一度に消し、検索語がすでに空ならもう一度押して検索欄を閉じます。</li>
            <li>スペースで区切った語は <b>すべてを含む本</b> だけを探し、<b>01 と 1</b> は同じ数字として扱います。</li>
          </ul>
          <div class="shot-gallery">
            <figure class="sg-phone">
              <div class="phone"><img src="assets/shots/filter-phone.jpg" width="480" height="1039" loading="lazy" alt="スマホで開いたフィルター — ジャンル・形態・所持・プラットフォーム・状態のチップが並び、フィルターバーに「7まとめ・9冊」の要約が出ている。"></div>
              <figcaption><b>片手スマホモード</b> （縦）</figcaption>
            </figure>
            <figure class="sg-wide">
              <div class="photo-frame"><img src="assets/shots/filter-tablet.jpg" width="1100" height="688" loading="lazy" alt="タブレットで広げたフィルター — 5行のフィルターチップが一望でき、「小説」が選ばれている。"></div>
              <figcaption><b>タブレット・PC ワイドモード</b>（横・縦対応）</figcaption>
            </figure>
            <p class="sg-note">どの機器を使っても<b>機能は同じ</b>で、画面の大きさに合わせて<b>いちばん心地よい配置</b>で開きます。</p>
          </div>
        </div>

        <div class="manual-sec" id="sec-views">
          <h2>🖼 5つの表示</h2>
          <div class="grid g2">
            <article class="card view-card">
              <div class="view-top"><span class="view-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><rect x="8.4" y="3.4" width="7.2" height="17.2" rx="1.5" fill="currentColor"/><path d="M6.5 4.4 2.9 7.2v9.6l3.6 2.8z" fill="currentColor"/><path d="M17.5 4.4l3.6 2.8v9.6l-3.6 2.8z" fill="currentColor"/></svg></span><div><h3>3Dギャラリー</h3><small>3Dの立体の本が並び立つ表示</small></div></div>
              <p>3Dの立体の本（表紙 · 背表紙 · ページの厚み）が並び立つ表示です。中央の本を基準に左右へめくり、軽く押すと1冊、強く弾くと最大12冊まで慣性で進みます。端の巻から外へ押すと、ゴムのように跳ね返って戻ります。表紙左の丸の中の数字はセットの巻数、右上の ★ は星評価です。</p>
            </article>
            <article class="card view-card">
              <div class="view-top"><span class="view-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><rect x="3.4" y="3.2" width="4" height="12.4" rx="1.1" fill="currentColor"/><rect x="8.9" y="5" width="4" height="10.6" rx="1.1" fill="currentColor"/><rect x="14.4" y="4.1" width="4" height="11.5" rx="1.1" fill="currentColor"/><rect x="2.2" y="16.3" width="19.6" height="3.4" rx="1.7" fill="currentColor"/></svg></span><div><h3>本棚</h3><small>背表紙が差し込まれた本棚</small></div></div>
              <p>背表紙が本棚に差し込まれた姿で、たくさんの本をひと目で見られます。本を押すと選択され、下のバーから読了 · 修正 · 削除ができます。</p>
            </article>
            <article class="card view-card">
              <div class="view-top"><span class="view-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><rect x="2.8" y="5.5" width="5.8" height="13" rx="1.5" fill="currentColor"/><rect x="10.9" y="5.5" width="10.3" height="2.7" rx="1.35" fill="currentColor"/><rect x="10.9" y="10.65" width="7.9" height="2.7" rx="1.35" fill="currentColor"/><rect x="10.9" y="15.8" width="10.3" height="2.7" rx="1.35" fill="currentColor"/></svg></span><div><h3>リスト</h3><small>ひと目でざっと見る一覧</small></div></div>
              <p>表紙のサムネイルとタイトル · 著者 · バッジを一覧に整理し、素早くざっと見ます。表紙のサムネイルを直接押すと拡大ポップアップが開きます。</p>
            </article>
            <article class="card view-card">
              <div class="view-top"><span class="view-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><path d="M11.25 6.5C9.4 4.7 6.8 4 3.8 4.3v13.9c3-.3 5.6.4 7.45 2.1z" fill="currentColor"/><path d="M12.75 6.5c1.85-1.8 4.45-2.5 7.45-2.2v13.9c-3-.3-5.6.4-7.45 2.1z" fill="currentColor"/></svg></span><div><h3>ハードカバー 1</h3><small>開いた革製ハードカバー</small></div></div>
              <p>左のページに表紙、右のページにタイトル · 著者 · 出版社 · 評価 · あらすじ（シリーズは構成案内）が広がります。ページを押すかスワイプすると、紙が中央から丸くしなってめくれます。</p>
            </article>
            <article class="card view-card">
              <div class="view-top"><span class="view-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><rect x="2.8" y="3.6" width="3.6" height="16.8" rx="1.3" fill="currentColor"/><rect x="7.9" y="3.6" width="13.3" height="16.8" rx="1.9" fill="currentColor"/></svg></span><div><h3>ハードカバー 2</h3><small>少し傾いて寝そべる厚いハードカバー</small></div></div>
              <p>斜めに寝そべった厚い立体のハードカバーです。左のページにはいま見ている本、右のページには次の本が置かれます。表紙を押すと、単巻は拡大ポップアップ、シリーズは巻リストが開きます。</p>
            </article>
            <article class="card view-card">
              <div class="view-top"><span class="view-ico" aria-hidden="true">🔍</span><div><h3>表紙の拡大ポップアップ</h3><small>5つの表示すべてで</small></div></div>
              <p>表紙を押すと大きく見られます。二本指で広げて拡大（ピンチズーム）し、ドラッグで動かしたりダブルタップで拡大したりでき、一度押すと閉じます。スマホは上下に、広い画面は左右2段で表示します。</p>
            </article>
          </div>
          <div class="callout cyan" style="margin-top:16px">
            <b>表紙がない本は？</b> 訓民正音諺解本風の <b>韓紙古書の既定表紙</b> で表示されます。一覧の小さな場所には、タイトルの先頭2文字が入ったミニ韓紙カードが代わりに置かれます。
          </div>
          <div class="two-col" style="margin-top:16px">
            <figure style="margin:0">
              <div class="photo-frame"><img src="assets/shots/shelf.jpg" width="1100" height="764" loading="lazy" alt="タブレット横向き画面の本棚表示 — 背表紙が本棚に差し込まれた姿でたくさんの本が表示されている。"></div>
              <figcaption>🪵 本棚表示</figcaption>
            </figure>
            <figure style="margin:0">
              <div class="photo-frame"><img src="assets/shots/book2.jpg" width="1100" height="764" loading="lazy" alt="タブレット横向き画面のハードカバー 2 表示 — 斜めに寝そべった立体ハードカバーの左に表紙、右に次の本の表紙が表示されている。"></div>
              <figcaption>📕 ハードカバー 2 表示</figcaption>
            </figure>
          </div>
          <div class="shot-gallery" style="margin-top:18px">
            <figure class="sg-phone">
              <div class="phone"><img src="assets/shots/v103_icons_phone.png" width="780" height="1688" loading="lazy" alt="スマホの表示方法ポップオーバー — 3Dギャラリー · 本棚 · リスト · ハードカバー 1 · ハードカバー 2、5つの表示の新しいアイコンと名前。"></div>
              <figcaption><b>片手スマホモード</b>（縦） — 5つの表示</figcaption>
            </figure>
            <figure class="sg-wide">
              <div class="photo-frame"><img src="assets/shots/v103_icons_tablet.png" width="2048" height="1280" loading="lazy" alt="タブレット横画面の表示タブ — 3Dギャラリー · 本棚 · リスト · ハードカバー 1 · ハードカバー 2、新しいアイコン5種と3Dギャラリー画面。"></div>
              <figcaption><b>タブレット・PC ワイドモード</b>（横・縦対応） — 表示タブ</figcaption>
            </figure>
            <p class="sg-note">表示アイコン <b>3Dギャラリー · 本棚 · リスト · ハードカバー 1 · ハードカバー 2</b> — 太くシンプルな形なので、どの画面でもひと目で見分けられます。</p>
          </div>
        </div>

        <div class="manual-sec" id="sec-series">
          <h2>📚 シリーズ · セット管理</h2>
          <p>同じシリーズの本はカードのひとまとめで表示され、カードを押すとシリーズウィンドウが開きます。上部の代表書籍カードには、代表巻の表紙 · タイトル · 総巻数 · 読んだ数が出ます。<b>シリーズ名 + 代表著者 + 出版社</b>が違う版は、同じタイトルでも別々のカードに分かれます。</p>
          <ul>
            <li><b>≡ ドラッグ並び替え</b> — 巻リスト左の <b>≡</b> のつまみを長押ししてドラッグすると順番が変わり、上から <b>1, 2, 3…</b> の番号がすぐに振り直されて一度に保存されます。画面の端に触れるとひとりでにスクロールします。</li>
            <li><b>≡ 複数選択まとめてドラッグ</b> — 巻を2つ以上チェックしてから、そのうち1つの <b>≡</b> のつまみをドラッグすると、チェックした巻全体がひとまとまりで一緒に移動します。まとまりの中の順番はそのまま保たれ、<b>1, 2, 3…</b> と振り直されます。実行後は <b>元に戻す</b> で一度に戻せます。</li>
            <li><b>🔢 タイトル番号順に並べる</b> — シリーズウィンドウの <b>🔢 タイトル番号順に並べる</b> ボタン1回で、タイトルの中の巻数数字を読んで1巻から順に並べます。<b>대망 13</b> · <b>Vol. 3</b> · <b>#12</b> · <b>신의 물방울 1.5권</b> のような数字を読み取り、シリーズ名の中の数字（1984 · 20世紀少年）にはだまされません。数字のない本は最後に元の順のまま置き、すでに番号順ならそのままにします。</li>
            <li><b>✏️ 選択を一括編集 (N)</b> — セット内でチェックした巻の <b>ジャンル · 著者 · 出版社 · 所持の区分 · プラットフォーム</b> を一度に変えます。選んだ項目だけが変わり、空のままの項目はそのままです。巻を複数チェックするとボタンに <b>(N)</b> と巻数が付きます。</li>
            <li><b>🧩 同じタイトル、別の版を自動で分ける</b> — <b>シリーズ名 + 代表著者 + 出版社</b>が違えば、同じタイトルのセットでも混ぜず、それぞれ別のカードで表示します。たとえば《대망》が著者によって、《사조영웅전》が出版社によって二つの版なら、カードも二枚です。<b>🔀 セットをまるごと移動・結合</b> と <b>選択移動</b> でも版ごとに選んで移せ、名前が重なる版は <b>대망 · 야마오카 소하치</b> のように著者（または出版社）を付けて表示します。いまの版と同じチップは一覧から外れ、選んだ版の本だけが移ります。</li>
            <li><b>▲ ▼ 番号ステッパー</b> — 一巻ずつ番号を上げ下げします。すでに使っている番号は飛ばし、0より下げると番号なし（&lsquo;—&rsquo;）になります。</li>
            <li><b>✓ 読了バッジ</b> — 巻リスト右の 未読了 / ✓ 読了 / ✓ n回読了 バッジを押すと、すぐに読了状態が切り替わります。</li>
            <li><b>📋 選ぶ → ≫ 移動 · ＋ 追加</b> — ほかのリスト · 詳細 · 拡大ポップアップの 📋 ボタンで本を選んでおくと、画面下のクリップバーに数が表示されます。シリーズウィンドウで <b>≫ 移動</b> で移したり、<b>＋ 追加</b> でもう一巻入れられます。</li>
            <li><b>＋ 追加（続きから登録）</b> — シリーズウィンドウから開くとシリーズ名が自動で入り、すでにある巻数は飛ばして次の巻から続けて登録します。</li>
            <li><b>🧩 整理</b> — 同じシリーズの重複した巻数や、&lsquo;（4,5巻）&rsquo; のように合本で入ってきたまとまりセットを見つけ、<b>一巻にまとめる</b> か <b>N・M巻に分ける</b> ができます。重複の判定は保守的で、タイトルが似ていても <b>著者が互いに違う</b> 本はまとめず、著者が空のときだけ候補に残します。まとめる前に書斎を自動でもう一度保管しておきます。</li>
            <li><b>🖼️ セットの代表表紙・タイトル</b> — シリーズウィンドウの代表書籍カードを押して <b>✏️ セットの代表表紙・タイトル</b> ウィンドウを開きます。<b>📚 各巻の表紙</b> を1回押すとセット内の本の表紙グリッドが開き、巻を1つタップするとその表紙が代表表紙になります。既定の状態では <b>デフォルト表紙</b> バッジが見え、自分で指定した表紙・新しく選んだ表紙があるときだけ <b>↺ デフォルトに戻す</b> ボタンが表示されます。<b>🔍 検索</b> · <b>🖼️ 写真</b> · <b>🔗 URL</b> · <b>🔎 Google 画像で探す</b> でも変えられます。</li>
            <li><b>🔀 複数プラットフォームにまたがるセット</b> — 예스24 9巻 + 教保文庫 9巻のように複数のプラットフォームにまたがるセットは、カードバッジに <b>예스24 他1</b> のように表示され、シリーズウィンドウの上にプラットフォーム別の巻数が出ます。自分で選んだ代表表紙がなければ <b>巻数の多いプラットフォーム → 五十音・あいうえお順</b> で代表プラットフォームと代表本を決めます（代表表紙を指定していれば、いつでもその表紙が優先）。</li>
            <li><b>🎨 表紙 &amp; あらすじ一括取得</b> — 1巻から順に、その巻に合う表紙とあらすじを探して入れます。確実な候補だけを自動で入れ、終わると <b>成功した巻</b> と <b>スキップ／失敗した巻</b> を整理して見せます。いちばん上の代表巻を先に選んでおくと、その版を基準に残りをまとめて探します。</li>
            <li><b>✏️ 情報の修正</b> — タイトル · 著者 · 出版社 · ジャンル · 所持 · プラットフォーム · シリーズまとめ · 巻数 · 評価 · メモ · コメント · 引用句を直します。タイトルに &lsquo;3巻&rsquo; が入っていれば、巻数も合わせてくれます。</li>
            <li>詳細 · 修正 · シリーズウィンドウの <b>✕</b> は、もといた場所とスクロール位置をそのまま返してくれます。詳細 → 情報の修正 → ✕ で詳細へ、詳細で ✕ するとシリーズへ戻ります。</li>
            <li><b>✏️ 代表書籍の修正 · ☑ 選択削除 · 🔀 セットごと移動・まとめ</b> — シリーズウィンドウの代表書籍カードからそのまま修正し、チェックボックスで選んだ巻は <b>選択削除</b> でまとめて消せます。ボタンには <b>26~58・32冊を削除？</b> のように消す範囲と冊数が表示され、画面下のトーストでも <b>もう一度押すと26~58巻（計32冊）を削除します</b> と知らせます。もう一度押すとチェックした巻だけが消え、しばらくすると元の <b>選択削除 (N)</b> ボタンに戻ります。セット全体を別のセットへ移したりまとめたりすることもできます。同じ名前の別の版があるときは、移動先のチップに <b>대망 · 야마오카 소하치</b> のように著者（または出版社）が付き、選んだ版の本だけが移ります。まだ買っていない本は所持の区分 <b>🛒 ウィッシュ</b> に入れておけばOKです。</li>
          </ul>
          <div class="shot-gallery">
            <figure class="sg-phone">
              <div class="phone"><img src="assets/shots/series-phone.jpg" width="480" height="1039" loading="lazy" alt="スマホのシリーズ画面 — 代表本カード、表紙＆あらすじ一括取得ボタン、✓読了バッジ付きの巻一覧が表示されている。"></div>
              <figcaption><b>片手スマホモード</b> （縦）</figcaption>
            </figure>
            <figure class="sg-wide">
              <div class="photo-frame"><img src="assets/shots/series-tablet.jpg" width="1100" height="688" loading="lazy" alt="タブレットのシリーズ画面 — 巻数▲▼ステッパーと✓読了バッジ付きの巻一覧が1画面に広がる。"></div>
              <figcaption><b>タブレット・PC ワイドモード</b>（横・縦対応）</figcaption>
            </figure>
            <p class="sg-note">どの機器を使っても<b>機能は同じ</b>で、画面の大きさに合わせて<b>いちばん心地よい配置</b>で開きます。</p>
          </div>
        </div>

        <div class="manual-sec" id="sec-settings">
          <h2>⚙️ 設定</h2>
          <p>ヘッダー右の <b>⚙️</b> を押すと設定ウィンドウが開きます。（Esc または外側をタップすると閉じます。）</p>
          <div class="grid g2">
            <article class="card">
              <h3>📖 チュートリアルをもう一度見る</h3>
              <p>5ステップのガイドツアーを最初からもう一度始めます。</p>
            </article>
            <article class="card">
              <h3>📘 詳しいマニュアル (obaya.co.kr)</h3>
              <p>設定からすぐに <b>obaya.co.kr</b> の最新マニュアルを開けます。&lsquo;obaya.co.kr で開く ↗&rsquo; を押すと新しいウィンドウで開きます。</p>
            </article>
            <article class="card">
              <h3>☀️ テーマ · 🌙 ダーク · 自動</h3>
              <p>端末の設定に従う <b>自動</b>、紙の色の <b>ライト</b>、夜の書斎 <b>ダーク</b> から選びます。選んだテーマは覚えています。</p>
            </article>
            <article class="card">
              <h3>🌐 アプリ言語の変更</h3>
              <p>初回起動画面をもう一度開き、<span class="flag-row" role="img" aria-label="한국어 · English · 日本語 · 中文"><span class="flag flag-kr"></span><span class="flag flag-us"></span><span class="flag flag-jp"></span><span class="flag flag-cn"></span></span> の中からアプリ言語を変えます。言語を変えると、その国の書斎から始まります。</p>
            </article>
            <article class="card">
              <h3>🗂️ 表紙の端末キャッシュ</h3>
              <p>一度見た表紙を端末に保存しておき、書斎をより速く開きます。オン・オフの切り替え、保存された枚数と容量の確認、<b>キャッシュを空にする</b> での整理ができます。<b>すべての表紙を先に保存</b> で、書斎のすべての表紙を先に受け取っておくこともできます。</p>
            </article>
            <article class="card">
              <h3>💾 バックアップ／復元</h3>
              <p>書斎全体を <b>バックアップ ZIP</b> ファイルひとつに書き出し、いつでもそのファイルに戻せます。復元する前に今の書斎を自動でもう一度保管しておきます。<b>☁️ Google Drive バックアップ</b> は準備中です。</p>
            </article>
            <article class="card">
              <h3>🔧 詳細オプション — Google Books API キー（任意 · BYOK）</h3>
              <p>Open Library · NDL · openBD では見つけにくい本は、無料の Google Books API キーを入れて一緒に探せます。キーを入れなければ Google Books は使いません。キーは自分の端末にだけ保存され、Google Books を探すときだけ送られます。</p>
            </article>
            <article class="card">
              <h3>📄 情報</h3>
              <p>アプリ名とバージョン（<b>最新 v1.0.10</b>）、利用中の版（Full · Lite）、本の情報の出典、そして <b>プライバシーポリシー</b> · <b>利用規約</b> のリンクを確認できます。</p>
            </article>
          </div>
          <p class="small-note">設定ウィンドウ右上の <b>✕</b> 閉じるボタンでも閉じられます。</p>
        </div>

        <div class="manual-sec" id="sec-read">
          <h2>👑 読了 · 多読 · 映像化</h2>
          <ul>
            <li><b>✓ 読了</b> — 読み終わった本は <b>✓ 読了</b> を一度押すだけで記録されます。読み返すたびに回数が重なり、2回目からは <b>✓ 2回読了 · ✓ 3回読了…</b> と表示されます。情報パネルや巻リストからそのままオン・オフしたり、回数を上げ下げしたりできます。</li>
            <li><b>👑 王冠</b> — いちばん多く読んだ本には上部に王冠バナー <b>[n回読了]</b> が上がり、表紙の上には小さな <b>×n</b> 印が付きます。全体1位の一冊には 👑 王冠が付きます。</li>
            <li><b>★ 星評価</b> — 五つ星から半星まで付けられます。表紙の右上に表示されます。</li>
            <li><b>メモ · コメント · 引用句</b> — 本ごとに自分だけのメモやコメント、印象的な一節を残せます。メモとコメントは検索にも引っかかります。</li>
            <li><b>🎬 映画 · ドラマの表示</b> — 映画・ドラマなど映像化された作品を示す機能です。本の修正や詳細画面で映像化をオンにすると、表紙の上の中央に 🎬 アイコンが現れ、どの本が映像になったのかひと目で分かります。</li>
          </ul>
        </div>

        <div class="manual-sec" id="sec-hall">
          <h2>🏆 名誉の殿堂 · 💡 本の豆知識</h2>
          <div class="grid g2">
            <article class="card">
              <h3>🏆 名誉の殿堂</h3>
              <ul>
                <li>本を登録して読了するほど、24種類のトロフィーが一つずつ開きます。上部の <b>🏆 名誉の殿堂</b> ボタンの数字チップは、これまでに集めた数を表示します。（例：19/24）</li>
                <li>ウィンドウでは <b>すべて · 獲得順 · 進捗順 · 分野別</b> に並べて見られ、獲得したトロフィーを押すと代表称号に設定できます。</li>
                <li>まだ獲得していない隠しトロフィーは <b>???</b> と隠されていて、押すと条件を確認できます。</li>
              </ul>
            </article>
            <article class="card">
              <h3>💡 本の豆知識</h3>
              <ul>
                <li>50冊の本にまつわる豆知識が入っています。その本を書斎に入れると電球がつき、ついた電球を押すとお話が読めます。</li>
                <li>消えた電球は押すとジャンルと年代のヒントが見られます。タイトルと著者は <b>???</b> と隠しています。</li>
                <li>上部の <b>💡</b> ボタンの数字チップは、見つけたお話の数です。（例：25/50）</li>
                <li>本の詳細ウィンドウや情報パネルからも <b>💡 本の豆知識を見る</b> ですぐ開けます。</li>
              </ul>
            </article>
          </div>
          <div class="callout cyan" style="margin-top:16px">
            <b>🔴 NEW バッジ</b> — 新しいトロフィーや豆知識を手に入れると、🏆 · 💡 ボタンの数字チップの右上に赤い <b>NEW</b> バッジが付きます。お知らせバナーやトーストを見逃しても、ウィンドウを開いて確認して閉じるまでそのまま残り、ウィンドウの中の新しい項目にも小さな <b>NEW</b> タグが付きます。
          </div>
        </div>

        <div class="manual-sec" id="sec-data">
          <h2>💾 保存 · データ · バックアップ</h2>
          <ul>
            <li><b>保存場所</b> — 書斎データは端末の中にだけ保存されます。本の情報と表紙画像ファイルは、自分のスマホ · タブレット · PC のアプリ保存領域に保管され、アカウント登録やログインは要りません。PC は保存場所を選ぶ画面で好きなフォルダを選べ、Android はマイファイル → ドキュメント → My Library for Book/ フォルダに保存されます。</li>
            <li><b>本の情報の読み込み</b> — 本の検索 · 表紙 · あらすじを探すとき、入力したタイトル · 著者 · ISBN を Open Library · 日本の国立国会図書館（NDL）· openBD に送って結果を受け取ります。Google Books は無料 API キーを入れたときだけ一緒に探します。メモやコメントが端末の外へ出ることはありません。</li>
            <li><b>表紙の読み込み</b> — 表紙は画面に見える分だけ一つずつ読み込みます。大きすぎる表紙は自動で縮小して素早く見せ、一度見た表紙は端末に保存しておいて次にすぐ表示します。</li>
            <li><b>バックアップ · 復元</b> — ⚙️ 設定 → 💾 バックアップ／復元で、書斎全体を <b>バックアップ ZIP</b> ファイルひとつに書き出し、いつでもそのファイルに戻せます。復元する前に今の書斎を自動でもう一度保管し、ファイルが壊れていたり形式が合わなかったりしたら書斎に触れずに止まります。<b>Google Drive バックアップ</b> は準備中です。</li>
            <li><b>インターネットがないとき</b> — すでに保存された書斎と表紙はオフラインでも開けます。新しい本の検索、表紙 · あらすじの自動照会にはインターネットが必要です。</li>
          </ul>
          <div class="callout">
            <b>端末を替えるときはバックアップから。</b> 書斎は端末の中に保存されるので、新しいスマホや PC に移す前に ⚙️ 設定 → 💾 バックアップ／復元で <b>バックアップ ZIP</b> を書き出しておいてください。新しい端末でそのファイルを復元すれば、本 · 表紙 · メモ · 読了記録がそのまま移ります。
          </div>

          <figure class="manual-video">
            <div class="video-frame">
              <video data-vid="t1" controls playsinline preload="none" muted width="780" height="1688" poster="assets/videos/t1_backup_restore_en_poster.jpg" aria-label="バックアップ · 復元 — 35秒のチュートリアル動画">
                <source src="assets/videos/t1_backup_restore_en.mp4" type="video/mp4">
                  <track kind="subtitles" src="assets/videos/subtitles/t1_ja.vtt" srclang="ja" label="日本語" default>
                このブラウザでは動画を再生できません。<a href="assets/videos/t1_backup_restore_en.mp4">動画ファイルをダウンロード</a>
              </video>
            </div>
            <figcaption><b>🎬 動画で見る — バックアップ · 復元（0:35）</b>設定からバックアップ ZIP を書き出し、新しい端末で再び読み込む流れをそのまま収めました。</figcaption>
          </figure>
        </div>
`,

qna: `
        <div class="page-head">
          <span class="eyebrow">💬 QnA</span>
          <h1 id="title-qna">よくある<em>質問。</em></h1>
          <p class="lead">データ · 著作権 · API キー · 価格 · 対応端末 · バックアップについて、よくある質問を集めました。探している答えが見つからないときは <a href="#/bug" style="color:var(--link);font-weight:700">🐞 バグ報告</a> から聞いてください。</p>
        </div>

        <div class="qa-list">
          <details class="qa" open>
            <summary>書斎データはどこに保存されますか？</summary>
            <div class="qa-body">
              <p>書斎は <b>端末の中にだけ</b> 保存されます。本の情報（タイトル · 著者 · 出版社 · 評価 · メモ · 読了回数など）と表紙画像は、自分のスマホ · タブレット · PC のアプリ保存領域に保管され、アカウント登録やログインも要りません。</p>
              <p>別の端末に移したいときは、⚙️ 設定 → 💾 バックアップ／復元で <b>バックアップ ZIP</b> を書き出し、新しい端末でそのファイルを復元すればOKです。</p>
            </div>
          </details>
          <details class="qa">
            <summary>どの端末で使えますか？</summary>
            <div class="qa-body">
              <p><b>Android スマホ · タブレット</b> と <b>Windows PC</b> で使えるよう準備しています。機能はどの端末でも同じで、画面の大きさに合わせて配置だけが変わります。</p>
              <p>スマホはステージの下に情報パネルが縦に、タブレット横向きと PC は右に情報パネルが2段で開きます。</p>
            </div>
          </details>
          <details class="qa">
            <summary>インターネットがなくても見られますか？</summary>
            <div class="qa-body">
              <p>すでに保存された書斎と表紙は開けます。ただし新しい本の検索、表紙 · あらすじの自動照会、各巻の表紙入力にはインターネットが必要です。</p>
            </div>
          </details>
          <details class="qa">
            <summary>表紙とあらすじはどこから持ってきますか？</summary>
            <div class="qa-body">
              <p><b>Open Library</b> · 日本の <b>国立国会図書館（NDL）</b> · <b>openBD</b> から表紙 · タイトル · 著者 · あらすじを探し、複数の場所の結果をまとめて集めて、結果ごとに出典バッジを付けます。⚙️ 設定の <b>詳細オプション</b> に無料の <b>Google Books API キー</b> を入れると、Google Books からも一緒に探します。</p>
              <p>表紙を見つけられなかった本は、訓民正音諺解本風の韓紙古書の既定表紙で表示されます。気に入った表紙がないときは、自分で写真をアップロードしたり、表紙検索から選んで変えたりできます。</p>
            </div>
          </details>
          <details class="qa">
            <summary>表紙 · あらすじを見せるのに著作権の問題はありませんか？</summary>
            <div class="qa-body">
              <p>出版社や書店が公開した <b>本の情報（表紙 · タイトル · 著者 · あらすじ）</b> を、自分の個人書斎を整理する目的で見せているものです。アプリは本の本文を保存したり提供したりしません。</p>
              <p>表紙画像とあらすじの権利は、それぞれの出版社 · 権利者にあります。アプリは、本を買っていない人が内容を読めるようにするサービスではありません。</p>
            </div>
          </details>
          <details class="qa">
            <summary>Google Books API キーは必ず必要ですか？</summary>
            <div class="qa-body">
              <p>いいえ。基本の検索は <b>キーなしで</b> Open Library · NDL · openBD で動きます。⚙️ 設定 → 🔧 詳細オプションに <b>無料の Google Books API キー</b> を入れると、Google Books の結果も一緒に探します。</p>
              <p>キーは自分の端末にだけ保存され、Google Books を探すときだけ送られます。入れなければ Google Books へはリクエストしません。</p>
            </div>
          </details>
          <details class="qa">
            <summary>書斎には何冊まで入れられますか？</summary>
            <div class="qa-body">
              <p>有料版（フル版）には冊数の制限がありません。数千冊でも余裕で入れられ、セット一括登録は一度に <b>1〜200巻</b> まで入れられます。</p>
            </div>
          </details>
          <details class="qa">
            <summary>有料ですか？価格はいくらですか？</summary>
            <div class="qa-body">
              <p>はい、<b>有料アプリ</b> としてリリースする予定です。正式リリースはまだ準備中で、価格が決まりしだい、このホームページでいちばん先にお知らせします。</p>
              <p>リリース後は <b>期間限定割引</b> や <b>プロモーションコード</b> のイベントも一緒に検討しています。</p>
            </div>
          </details>
          <details class="qa">
            <summary>バックアップしたり、別の端末に移したりできますか？</summary>
            <div class="qa-body">
              <p>はい。⚙️ 設定 → 💾 バックアップ／復元で、書斎全体を <b>バックアップ ZIP</b> ファイルひとつに書き出し、新しい端末でそのファイルをそのまま復元すれば、本 · 表紙 · メモ · 読了記録が一度に移ります。復元する前に今の書斎を自動でもう一度保管しておくので、安心して戻せます。</p>
              <p><b>Google Drive</b> の自動バックアップも準備中です。</p>
            </div>
          </details>
          <details class="qa">
            <summary>読んだ本をもう一度読むと記録はどうなりますか？</summary>
            <div class="qa-body">
              <p><b>✓ 読了</b> を押すたびに回数が重なります。1回目は <b>✓ 読了</b>、2回目からは <b>✓ 2回読了 · ✓ 3回読了…</b> と表示され、いちばん多く読んだ本には上部に王冠バナーと 👑 王冠が付きます。</p>
            </div>
          </details>
          <details class="qa">
            <summary>バグを見つけた、またはアイデアがあります。</summary>
            <div class="qa-body">
              <p><a href="#/bug" style="color:var(--link);font-weight:700">🐞 バグ報告</a> ページに内容を書いて、<b>メールで送る</b> · <b>内容をコピー</b> · <b>GitHub Issue</b> のうち楽な方法で送ってください。送っていただいた内容は、次のアップデートで必ず確認します。</p>
            </div>
          </details>
        </div>`,

updates: `
        <div class="page-head">
          <span class="eyebrow">📰 更新情報</span>
          <h1 id="title-updates">新しくなったことを、<em>バージョンごとに。</em></h1>
          <p class="lead">My Library for Book に新しく加わった機能と変わった点を、バージョンごとにまとめました。いま使っているアプリのバージョンは <b>⚙️ 設定 → 📄 情報</b> で確認できます。</p>
          <div class="dn-meta">
            <span class="pill gold">最新バージョン v1.0.10</span>
            <span class="pill cyan">2027-01-02 更新</span>
          </div>
        </div>

        <nav class="toc" aria-label="更新情報の目次">
          <button type="button" data-scroll="up-latest">🆕 最新の更新</button>
          <button type="button" data-scroll="up-timeline">🕰️ これまでの更新</button>
        </nav>

        <div class="dn-sec" id="up-latest">
          <span class="kicker">LATEST UPDATE</span>
          <h2>🆕 v1.0.10 — 見逃さないように、間違えて消さないように</h2>
          <p class="dn-intro">2027-01-02 · 新しく手に入れたトロフィーや豆知識を見逃さないように、そして削除する前にもう一度確かめられるように整えました。</p>
          <div class="dn-arch-grid">
            <article class="card dn-arch">
              <div class="dn-tags"><span class="pill gold">🏆 名誉の殿堂</span><span class="pill cyan">💡 本の豆知識</span></div>
              <h3>数字チップの上の赤い <code>NEW</code> バッジ</h3>
              <p>新しいトロフィーや豆知識を手に入れると、上部の 🏆 · 💡 ボタンの数字チップの右上に赤い <b>NEW</b> バッジが付きます。達成バナーやトーストを見逃しても、ウィンドウを開いて確認して閉じるまでそのまま残り、ウィンドウの中の新しい項目にも小さな <b>NEW</b> タグが付きます。初回起動時は、これまでの記録が新着のように表示されません。</p>
            </article>
            <article class="card dn-arch">
              <div class="dn-tags"><span class="pill cyan">☑ 選択削除</span></div>
              <h3>削除する前に範囲と冊数をひと目で</h3>
              <p>セットでチェックした巻を削除するとき、ボタンに <b>26~58・32冊を削除？</b> のように削除する範囲と冊数が表示され、画面下のトーストにも <b>もう一度押すと26~58巻（計32冊）を削除します</b> と知らせます。もう一度押すとチェックした巻だけが削除され、しばらくすると元のボタンに戻ります。</p>
            </article>
          </div>
        </div>

        <div class="dn-sec" id="up-timeline">
          <span class="kicker">RELEASE NOTES</span>
          <h2>🕰️ これまでの更新</h2>
          <p class="dn-intro">最近のバージョンで変わった点を、新しい順にまとめました。</p>
          <div class="dn-timeline">
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.9</span><span class="dn-ver-date">2026-12-31</span></div>
              <h3>セットを一度に整える三つの道具</h3>
              <ul>
                <li><b>🔢 タイトル番号順に並べる</b> — ボタン1回でタイトルの中の巻数を見つけ、1巻から順に並べます。<b>대망 13</b> · <b>Vol. 3</b> · <b>#12</b> · <b>신의 물방울 1.5권</b> のような数字を見分け、シリーズ名の中の数字（1984 · 20世紀少年）にはだまされません。</li>
                <li><b>✏️ 選択を一括編集</b> — チェックした巻のジャンル · 著者 · 出版社 · 所持区分 · プラットフォームを一度に変えます。</li>
                <li><b>≡ まとめてドラッグ</b> — チェックした複数の巻をひとまとめにドラッグして移動。番号は 1, 2, 3… と振り直され、元に戻す1回で元どおりになります。</li>
              </ul>
            </article>
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.8</span><span class="dn-ver-date">2026-12-31</span></div>
              <h3>同じ名前の別の版もお手のもの · Google 画像で表紙探し</h3>
              <ul>
                <li><b>同じ名前の別の版を移動</b> — 《대망》のように名前が同じでも、著者 · 出版社が違えばそれぞれ選んで移動できます。</li>
                <li><b>🔎 Google 画像で探す</b> — 表紙を変える画面とセットの代表表紙ウィンドウから、ボタン1回で Google 画像検索を開き、好みの表紙を選べます。</li>
                <li>セットの <b>選択削除 (N)</b> ボタンが、いまチェックしている冊数だけを表示するように整えました。</li>
              </ul>
            </article>
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.7</span><span class="dn-ver-date">2026-12-31</span></div>
              <h3>スマホ画面をもっと端正に</h3>
              <ul>
                <li>スマホで長いタイトルと 👑 王冠バッジが重ならないよう、王冠バッジが1行を丸ごと使うように整えました。</li>
                <li>巻リストの <b>✓ 読了 · 🗑 · ★ 評価</b> の列が、どの行でも同じ位置にそろうようにしました。</li>
                <li>選ぶ → 移動 · 複製 で移すとき、同じ名前の別の版が混ざらないように著者 · 出版社を合わせて移します。</li>
              </ul>
            </article>
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.6</span><span class="dn-ver-date">2026-12-31</span></div>
              <h3>同じ名前でも別の本は別々に — 版の分け方</h3>
              <ul>
                <li>シリーズ名 · 著者 · 出版社が違う本は、タイトルが同じでも別々のセットカードに分かれます。たとえば《대망》が著者によって2つの版なら、カードも2枚です。</li>
              </ul>
            </article>
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.5</span><span class="dn-ver-date">2026-12-31</span></div>
              <h3>💡 本の豆知識、書斎に入れると電球がつきます</h3>
              <ul>
                <li>書斎に入れた本にまつわる <b>本の豆知識50種</b> に出会えます。ついた電球を押すとお話が読め、消えた電球は押すとジャンル · 年代のヒントが見られます。</li>
                <li>設定から <b>📘 詳しいマニュアル（obaya.co.kr）</b> をすぐ開けます。</li>
              </ul>
            </article>
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.4</span><span class="dn-ver-date">2026-12-30</span></div>
              <h3>💡 本の豆知識 初登場</h3>
              <ul>
                <li>古典文学50編にまつわる小さなお話を書斎につなげました。</li>
              </ul>
            </article>
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.3</span><span class="dn-ver-date">2026-12-30</span></div>
              <h3>5つの表示に新しい装いを</h3>
              <ul>
                <li><b>3Dギャラリー · 本棚 · リスト · ハードカバー 1 · ハードカバー 2</b> の5つの表示アイコンを、太くシンプルな形で描き直しました。</li>
              </ul>
            </article>
          </div>
        </div>`
};
