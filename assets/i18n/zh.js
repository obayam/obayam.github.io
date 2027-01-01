/* obaya.co.kr — 简体中文 (ZH) translations of the customer-facing sections */
window.OBAYA_I18N = window.OBAYA_I18N || {};
window.OBAYA_I18N.zh = {

about: `
        <div class="hero">
          <div>
            <span class="eyebrow">📚 My Library for Book · 我的个人书斋</span>
            <h1 id="title-about">你的书架，<br><em>一本都不落下。</em></h1>
            <p class="lead">把散落在纸质书、电子书和 PDF 里的藏书汇集到一处，用<strong>大封面和大字号</strong>展示的个人书斋应用。我们省去了细小的文字和繁杂的界面，打造了一个看着舒服、用着顺手的书斋。</p>
            <p class="empathy"><b>“咦，这本书我买过了吗？”</b> 3秒查清分散在各书店的藏书，轻松避免重复购买。</p>
            <div class="hero-actions">
              <a class="btn primary" href="#/tutorial">🧭 查看教程</a>
              <a class="btn" href="#/manual">📖 查看手册</a>
              <a class="btn" href="#/bug">🐞 问题反馈</a>
            </div>
          </div>
          <div class="hero-art">
            <span class="ribbon">📖 精装本 1 视图</span>
            <figure style="margin:0">
              <div class="photo-frame">
                <img src="assets/shots/book1.jpg" width="1100" height="764" alt="我的个人书斋 精装本 1 画面 — 打开的皮革精装书左页是封面，右页是书名和作者，右侧信息面板显示书籍信息和卷列表。">
              </div>
              <figcaption>像翻阅打开的皮革精装书一样 — 📖 精装本 1 视图</figcaption>
            </figure>
          </div>
        </div>

        <div class="stats" aria-label="一眼看懂我的个人书斋">
          <div class="stat"><b>5 种</b><span>展示样式</span></div>
          <div class="stat"><b>4 种语言</b><span><span class="flag-row" role="img" aria-label="한국어 · English · 日本語 · 中文"><span class="flag flag-kr"></span><span class="flag flag-us"></span><span class="flag flag-jp"></span><span class="flag flag-cn"></span></span> 书斋与界面</span></div>
          <div class="stat"><b>1~200 卷</b><span>整套一次登记</span></div>
          <div class="stat"><b>手机 · 平板 · PC</b><span>功能相同，布局不同</span></div>
        </div>

        <div class="block">
          <span class="kicker">WHY MY LIBRARY</span>
          <h2>这些地方让人喜欢</h2>
          <div class="grid g3">
            <article class="card">
              <span class="card-ico" aria-hidden="true">🖼️</span>
              <h3>大封面 · 大字号</h3>
              <p>封面和书名显示得大，对比更鲜明。像深夜书斋一样的 🌙 深色主题和纸张色的 ☀️ 浅色主题，挑顺眼的用就好。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><rect x="8.4" y="3.4" width="7.2" height="17.2" rx="1.5" fill="currentColor"/><path d="M6.5 4.4 2.9 7.2v9.6l3.6 2.8z" fill="currentColor"/><path d="M17.5 4.4l3.6 2.8v9.6l-3.6 2.8z" fill="currentColor"/></svg></span>
              <h3>五种视图</h3>
              <p>3D画廊 · 书架 · 列表 · 精装本 1 · 精装本 2，五种视图。可以按当天的心情和屏幕挑一种书斋的样子。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">🌐</span>
              <h3>四语书斋</h3>
              <p><span class="flag flag-kr" role="img" aria-label="한국어"></span>한국어 · <span class="flag flag-us" role="img" aria-label="English"></span>English · <span class="flag flag-jp" role="img" aria-label="日本語"></span>日本語 · <span class="flag flag-cn" role="img" aria-label="中文"></span>中文。点国旗，每种语言各有自己的书斋，应用界面也支持四种语言。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">📚</span>
              <h3>套装 · 系列管理</h3>
              <p>同一系列会自动归为一组。拖动 ≡ 手柄调整顺序，1、2、3… 卷号马上重新编号；已经有的卷会跳过，从下一卷接着添加。<b>🔢 按书名数字排序</b> 点一下就能按卷数排好，<b>✏️ 批量修改所选</b> 一次修改勾选各卷的信息，<b>≡ 整组拖动</b> 可以把几卷一起搬动。即使书名相同，作者·出版社不同的版本也会分开。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">🛒</span>
              <h3>收藏 · 心愿单管理</h3>
              <p>按 E-Book · PDF · 纸质书 · 借阅 · 订阅 · 🛒 心愿单 区分书的去处，并标出正在使用的平台，如 RIDI Books · Vflat · YES24 · KakaoPage · Naver Series · 教保文库 · Aladin · Millie's Library。还没买的书先放在 🛒 心愿单，买了以后改一下收藏类型就行。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">👑</span>
              <h3>读毕次数 · 王冠</h3>
              <p>读完的书点一次 ✓ 读毕 就完成！每次重读都会累加次数，从第 2 次起显示为 ✓ n 次读毕。读得最多的书会带上顶部王冠横幅和 👑 王冠。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">🏆</span>
              <h3>奖杯 · 名人堂</h3>
              <p>登记和读完的书越多，就会逐个解锁 24 种奖杯和称号。在顶部的 🏆 名人堂里，可以按 全部 · 获得顺序 · 进度 · 分类 查看收集到的奖杯，并把喜欢的奖杯设为展示称号。获得新奖杯时，数字标签上会出现红色 <b>NEW</b> 徽章。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">💡</span>
              <h3>书籍冷知识</h3>
              <p>书斋里的书背后藏着 50 条趣味小故事。把书放进来，灯泡就会亮起，点击亮起的灯泡就能读故事。点熄灭的灯泡可以看提示；发现了新冷知识时，💡 按钮上会出现红色 <b>NEW</b> 徽章。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">🎬</span>
              <h3>影视化标记</h3>
              <p>用来标记被改编成电影、电视剧等影视作品的书。在修改或详情画面打开影视化，封面正上方就会出现 🎬 图标，一眼就能看出哪些书被拍成了影视。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">🔍</span>
              <h3>好找的搜索 · 筛选</h3>
              <p>用标签筛选分类 · 类型 · 收藏 · 平台 · 状态，并可在书名 · 作者 · 出版社 · 笔记中查找。空格分开的词只找出全部包含的书，01 和 1 视为同一个数字。所选条件的结果会概括成 &lsquo;小说 · 120 组 · 360 本&rsquo; 这样一眼可见。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">✨</span>
              <h3>封面 · 简介自动填充</h3>
              <p>从 Open Library · 日本国立国会图书馆（NDL）· openBD 查找封面和简介并填入。在 ⚙️ 设置里填入免费的 Google Books API 密钥，也会一并查找 Google Books。套装还可以逐卷依次填充。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">⚙️</span>
              <h3>合身的设置</h3>
              <p>主题（自动 · 浅色 · 深色）、应用语言、重新观看教程、备份 · 恢复、Google Books API 密钥（可选）都在 ⚙️ 设置窗口一处修改。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">📱</span>
              <h3>手机 · 平板 · PC，功能相同</h3>
              <p>手机、平板和 PC 功能完全一样，只有布局不同。手机的信息面板竖排在舞台下方，平板横屏和 PC 则在右侧展开为两栏信息面板。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">⚡</span>
              <h3>轻快打开的大书斋</h3>
              <p>封面随看到随加载，过大的封面会自动缩小，显示更快。看过的封面会保存在设备上，下次打开书斋更快。</p>
            </article>
            <article class="card">
              <span class="card-ico" aria-hidden="true">💾</span>
              <h3>备份 · 恢复</h3>
              <p>把整个书斋导出为一个备份 ZIP 文件，随时可以用它还原。恢复前会自动再保存一次当前书斋，误操作也不用担心。</p>
            </article>
          </div>
        </div>

        <div class="block" id="sec-taste">
          <span class="kicker">MY OWN TASTE</span>
          <h2>跳出书店框架，<em>真正属于你的书架</em></h2>
          <p class="lead">自制封面、喜欢的照片，都可以自由放上你的书。</p>
          <div class="collage-grid">
            <figure>
              <img src="assets/shots/promo_collage_01_detective.jpg" width="400" height="600" loading="lazy" alt="推理杰作选拼贴封面 — 血字的研究 · 巴斯克维尔的猎犬 · 福尔摩斯冒险史 · 四签名 · 怪盗绅士鲁邦">
              <figcaption>推理杰作选合集</figcaption>
            </figure>
            <figure>
              <img src="assets/shots/promo_collage_02_scifi_gothic.jpg" width="400" height="600" loading="lazy" alt="科幻·哥特名作选拼贴封面 — 海底两万里 · 八十天环游地球 · 弗兰肯斯坦 · 德古拉">
              <figcaption>科幻·哥特名作选</figcaption>
            </figure>
            <figure>
              <img src="assets/shots/promo_collage_03_korean_classics.jpg" width="400" height="600" loading="lazy" alt="韩国近代文学选拼贴封面 — 天空与风与星与诗 · 翅膀 · 山茶花 · 好运的一天">
              <figcaption>韩国近代文学选</figcaption>
            </figure>
            <figure>
              <img src="assets/shots/promo_collage_04_global.jpg" width="400" height="600" loading="lazy" alt="World Classics 拼贴封面 — The Adventures of Sherlock Holmes · Alice’s Adventures in Wonderland · The Time Machine · Pride and Prejudice · 吾輩は猫である">
              <figcaption>World Classics · 4 种语言</figcaption>
            </figure>
          </div>
          <h3 class="edition-title">🌏 同一部古典，四种语言 — 四语言版本</h3>
          <div class="edition-grid">
            <figure>
              <div class="photo-frame"><img src="assets/shots/promo_4lang_sanguo.jpg" width="1730" height="700" loading="lazy" alt="三国演义 — 用韩语 · English · 日本語 · 中文分别绘制的公有领域封面"></div>
              <figcaption>三国演义 — 한국어 · English · 日本語 · 中文</figcaption>
            </figure>
            <figure>
              <div class="photo-frame"><img src="assets/shots/promo_4lang_journeywest.jpg" width="1730" height="700" loading="lazy" alt="西游记 — 用韩语 · English · 日本語 · 中文分别绘制的公有领域封面"></div>
              <figcaption>西游记 — 한국어 · English · 日本語 · 中文</figcaption>
            </figure>
          </div>
          <div class="callout cyan" style="margin-top:18px"><b>套装代表封面，从 <code>📚 卷别封面</code> 一点就换</b> — 在系列代表封面窗口里点一下想要的卷封面，它就成了套装代表封面。跨多个平台的套装，看卡片上的 <b><code>YES24 等1处</code></b> 这样的小标就能一眼知道。</div>
          <p class="small-note" style="margin-top:10px">上面的四张拼贴封面都是自行绘制的公有领域（版权已过期）作品示例封面。在自己的书斋里，也可以直接上传封面，或换成喜欢的照片、图片 URL。</p>
        </div>

        <div class="block">
          <span class="kicker">THE SERIES</span>
          <h2>My Library for&hellip; 系列愿景</h2>
          <p>把散落在各个平台的内容汇集到一处、一点就开的书斋 — 第一个就是<strong>书（Book）</strong>。以书为起点，以后会一步步扩展到音乐 · 电影 · 游戏 · 模型套件。</p>
          <div class="grid g3">
            <article class="card series-card now">
              <span class="series-ico" aria-hidden="true">📚</span>
              <div>
                <h3>My Library for Book <span class="pill gold">发布准备中</span></h3>
                <p>纸质书 · 电子书 · PDF 汇入同一个书斋。本页介绍的「我的个人书斋」就是 Book 系列。</p>
              </div>
            </article>
            <article class="card series-card">
              <span class="series-ico" aria-hidden="true">🎵</span>
              <div>
                <h3>My Library for Music <span class="pill">即将推出</span></h3>
                <p>把专辑 · 歌单 · LP 连同封面一起收藏的音乐书斋。</p>
              </div>
            </article>
            <article class="card series-card">
              <span class="series-ico" aria-hidden="true">🎮</span>
              <div>
                <h3>My Library for Game <span class="pill">即将推出</span></h3>
                <p>把 Steam · 主机 · 盒装游戏集中整理的游戏书斋。</p>
              </div>
            </article>
            <article class="card series-card">
              <span class="series-ico" aria-hidden="true">🎬</span>
              <div>
                <h3>My Library for Movie <span class="pill">即将推出</span></h3>
                <p>把想看的电影 · 剧集和已有收藏连同海报一起整理的电影书斋。</p>
              </div>
            </article>
            <article class="card series-card">
              <span class="series-ico" aria-hidden="true">🤖</span>
              <div>
                <h3>My Library for Model Kit <span class="pill">即将推出</span></h3>
                <p>记录拼装模型 · 手办 · 积木套件的盒绘、拼装过程和成品照片的模型书斋。</p>
              </div>
            </article>
          </div>
          <div class="callout" style="margin-top:18px">
            <b>目前只专注于 My Library for Book 一个，正在准备正式发布。</b>其余系列会依次推出。 &mdash; My Library for Music · Movie · Game · Model Kit · Coming Soon © 2027 OBAYA
          </div>
        </div>

        <div class="block">
          <span class="kicker">WHO &amp; STORY</span>
          <h2>这是为谁做的应用？</h2>
          <div class="grid g2">
            <article class="card">
              <h3>👓 看小字吃力的人</h3>
              <p>即使有老花 · 散光，封面和书名也大而清晰 — 我们把字号和对比度都慷慨地加大了。</p>
            </article>
            <article class="card">
              <h3>📖 电子书和纸质书混在一起的人</h3>
              <p>E-Book · PDF · 纸质书，不管在哪里买的，你的书都聚在同一个书斋里。RIDI Books · YES24 · KakaoPage · Naver Series · Millie's Library · 教保文库 · Aladin · Vflat 等正在使用的平台也会一并标出。再买同一本书之前，先在自己的书斋里确认一下吧。</p>
            </article>
            <article class="card">
              <h3>📚 收集系列的人</h3>
              <p>卷号乱七八糟、套装重复都没关系。拖动整理顺序，从断处接着添加，重复的一次清理完。</p>
            </article>
            <article class="card">
              <h3>👑 有最爱那本书的人</h3>
              <p>把重读了几次一次次累积起来，给读得最多的书戴上王冠，好好炫耀一下。</p>
            </article>
          </div>
          <p class="small-note">策划 · 开发：OBAYA · 最新版本 v1.0.10 · 正在准备正式发布。发布消息会最先在本网站告诉大家。</p>
        </div>`,

tutorial: `
        <div class="page-head">
          <span class="eyebrow">🧭 教程</span>
          <h1 id="title-tutorial">第一次打开，<em>3 分钟就是自己的书斋。</em></h1>
          <p class="lead">这里只收录了五段取自真实应用画面的短片。先看视频找找感觉，需要按钮名称、保存位置这类更详细的说明时，点下面的 <b>手册</b> 按钮即可。</p>
        </div>

        <!-- 🎬 教程视频 5 段 -->
        <section class="video-sec" aria-labelledby="vid-title">
          <div class="video-head">
            <span class="eyebrow">🎬 先看视频</span>
            <h2 id="vid-title">说起来很长的事，<em>看 30 秒视频就懂。</em></h2>
            <p class="video-lead">从备份 · 恢复，到搜索 · 筛选、添加 · 编辑书籍、系列 · 套装、四种语言 · 五种视图 — 五段短片都直接取自真实的应用画面。按下想看那一段的播放按钮即可。</p>
          </div>
          <div class="video-grid">
            <article class="video-card">
              <div class="video-frame">
                <video data-vid="t1" controls playsinline preload="none" muted width="780" height="1688" poster="assets/videos/t1_backup_restore_en_poster.jpg" aria-label="备份 · 恢复 — 35 秒教程视频">
                  <source src="assets/videos/t1_backup_restore_en.mp4" type="video/mp4">
                  <track kind="subtitles" src="assets/videos/subtitles/t1_zh.vtt" srclang="zh" label="中文" default>
                  此浏览器无法播放视频。<a href="assets/videos/t1_backup_restore_en.mp4">下载视频文件</a>
                </video>
              </div>
              <div class="video-meta">
                <div class="video-top"><span class="pill cyan">#1</span><span class="video-len">⏱ 0:35</span></div>
                <h3>备份 · 恢复</h3>
                <p>在设置中导出备份 ZIP、确认保存位置，再到空的新设备上重新载入那个文件，12 本书 · 13 张封面原样回归的整个过程，用 <b>35 秒</b> 说完。</p>
              </div>
            </article>
            <article class="video-card">
              <div class="video-frame">
                <video data-vid="t2" controls playsinline preload="none" muted width="780" height="1688" poster="assets/videos/t2_search_filter_en_poster.jpg" aria-label="搜索 · 筛选 — 32 秒教程视频">
                  <source src="assets/videos/t2_search_filter_en.mp4" type="video/mp4">
                  <track kind="subtitles" src="assets/videos/subtitles/t2_zh.vtt" srclang="zh" label="中文" default>
                  此浏览器无法播放视频。<a href="assets/videos/t2_search_filter_en.mp4">下载视频文件</a>
                </video>
              </div>
              <div class="video-meta">
                <div class="video-top"><span class="pill cyan">#2</span><span class="video-len">⏱ 0:32</span></div>
                <h3>搜索 · 筛选</h3>
                <p>展开筛选面板，按类型「Novel」和状态「Unread」筛选，再在搜索框输入「Moby」找到《Moby-Dick》的 <b>32 秒</b>。</p>
              </div>
            </article>
            <article class="video-card">
              <div class="video-frame">
                <video data-vid="t3" controls playsinline preload="none" muted width="780" height="1688" poster="assets/videos/t3_add_edit_en_poster.jpg" aria-label="添加 · 编辑书籍 — 33 秒教程视频">
                  <source src="assets/videos/t3_add_edit_en.mp4" type="video/mp4">
                  <track kind="subtitles" src="assets/videos/subtitles/t3_zh.vtt" srclang="zh" label="中文" default>
                  此浏览器无法播放视频。<a href="assets/videos/t3_add_edit_en.mp4">下载视频文件</a>
                </video>
              </div>
              <div class="video-meta">
                <div class="video-top"><span class="pill cyan">#3</span><span class="video-len">⏱ 0:33</span></div>
                <h3>添加 · 编辑书籍</h3>
                <p>用 ＋ 按钮把新书《Moonlit Walk》连同书名 · 作者 · 评分一起登记，再在详情窗口把评分改为 5 分并保存的 <b>33 秒</b>。</p>
              </div>
            </article>
            <article class="video-card">
              <div class="video-frame">
                <video data-vid="t4" controls playsinline preload="none" muted width="780" height="1688" poster="assets/videos/t4_series_en_poster.jpg" aria-label="系列 · 套装 — 26 秒教程视频">
                  <source src="assets/videos/t4_series_en.mp4" type="video/mp4">
                  <track kind="subtitles" src="assets/videos/subtitles/t4_zh.vtt" srclang="zh" label="中文" default>
                  此浏览器无法播放视频。<a href="assets/videos/t4_series_en.mp4">下载视频文件</a>
                </video>
              </div>
              <div class="video-meta">
                <div class="video-top"><span class="pill cyan">#4</span><span class="video-len">⏱ 0:26</span></div>
                <h3>系列 · 套装</h3>
                <p>浏览三卷套装《The Starlit Archive》的分卷列表，打开第 2 卷，再演示整套移动窗口的 <b>26 秒</b>。</p>
              </div>
            </article>
            <article class="video-card">
              <div class="video-frame">
                <video data-vid="t5" controls playsinline preload="none" muted width="780" height="1688" poster="assets/videos/t5_lang_views_en_poster.jpg" aria-label="四种语言 · 五种视图 — 34 秒教程视频">
                  <source src="assets/videos/t5_lang_views_en.mp4" type="video/mp4">
                  <track kind="subtitles" src="assets/videos/subtitles/t5_zh.vtt" srclang="zh" label="中文" default>
                  此浏览器无法播放视频。<a href="assets/videos/t5_lang_views_en.mp4">下载视频文件</a>
                </video>
              </div>
              <div class="video-meta">
                <div class="video-top"><span class="pill cyan">#5</span><span class="video-len">⏱ 0:34</span></div>
                <h3>四种语言 · 五种视图</h3>
                <p>在 Shelf · 精装本 1 · 精装本 2 · List 之间切换视图，再用顶部国旗在 English → 日本語 → 中文 → 한국어 → English 之间切换的 <b>34 秒</b>。</p>
              </div>
            </article>
          </div>
          <p class="video-foot">全部取自真实应用画面，无声音，以字幕（CC）说明，字幕可用播放器的 CC 按钮开关。 · 应用界面语言为英语。</p>
        </section>

        <div class="tut-cta">
          <div class="tut-cta-text">
            <b>想用文字仔细确认？</b>
            <span>从按钮名称到搜索 · 筛选、切换视图、保存位置和备份，手册里都一步步整理好了。</span>
          </div>
          <a class="btn primary" href="#/manual">📖 查看手册 →</a>
        </div>`,

manual: `
        <div class="page-head">
          <span class="eyebrow">📖 手册</span>
          <h1 id="title-manual">按功能分类的<em>使用说明。</em></h1>
          <p class="lead">从首次启动和登记书籍，到界面布局、搜索 · 筛选、五种视图、系列管理、设置、读毕 · 王冠、保存 · 备份 — 把 My Library for Book 的所有功能都一步步整理好了。想看哪部分，从上面的目录直接跳过去。</p>
        </div>

        <p class="manual-video-link"><a href="#/tutorial">🎬 想快速看一遍，就看教程视频 →</a></p>

        <nav class="toc" aria-label="手册目录">
          <button type="button" data-scroll="sec-first">🚀 首次启动</button>
          <button type="button" data-scroll="sec-overview">🧭 界面布局</button>
          <button type="button" data-scroll="sec-add">➕ 登记 · 编辑书籍</button>
          <button type="button" data-scroll="sec-search">🔎 搜索 · 筛选</button>
          <button type="button" data-scroll="sec-views">🖼 五种视图</button>
          <button type="button" data-scroll="sec-series">📚 系列 · 套装</button>
          <button type="button" data-scroll="sec-settings">⚙️ 设置</button>
          <button type="button" data-scroll="sec-read">👑 读毕 · 影视化</button>
          <button type="button" data-scroll="sec-hall">🏆 名人堂 · 💡 书籍冷知识</button>
          <button type="button" data-scroll="sec-data">💾 保存 · 备份</button>
        </nav>

        <div class="manual-sec" id="sec-first">
          <h2>🚀 首次启动</h2>
          <div class="grid g2">
            <article class="card">
              <h3>选择语言 — 从四面大国旗开始</h3>
              <ul>
                <li>第一次打开应用，<span class="flag-row" role="img" aria-label="한국어 · English · 日本語 · 中文"><span class="flag flag-kr"></span><span class="flag flag-us"></span><span class="flag flag-jp"></span><span class="flag flag-cn"></span></span> 한국어 · English · 日本語 · 中文 — 四面大国旗先来迎接你。点选想要的语言，再点<b>开始</b>就好。</li>
                <li>背景里，训民正音 → 象形文字 → 羊皮纸 → 大图书馆四幅画面 <b>每 2.5 秒</b> 慢慢切换。</li>
                <li>所选语言会同时应用到<b>分语言书斋</b>和应用界面。以后可以在 ⚙️ 设置里修改。</li>
              </ul>
            </article>
            <article class="card">
              <h3>高亮教程 5 步</h3>
              <p>开始后画面会稍微变暗，接着是高亮真实按钮的教程。跟着五步走，把书斋的主要功能都摸一遍。</p>
              <ul>
                <li><b>① 五种视图 &amp; 左右翻页</b> — 切换五种视图和翻书</li>
                <li><b>② 搜索 · 筛选</b> — 快速找到想要的书</li>
                <li><b>③ ＋ 登记新书</b> — 单卷和整套批量登记</li>
                <li><b>④ ✏️ 修改书籍 · 归组套装</b> — 修改信息和归组系列</li>
                <li><b>⑤ 点击书籍 · 读毕次数 · 👑 王冠</b> — 累积次数，给最爱的书戴王冠</li>
              </ul>
              <p>点<b>跳过</b>可以直接进入书斋，也可以随时在 <b>⚙️ 设置 → 📖 重新观看教程</b> 里再看。</p>
            </article>
          </div>
          <div class="two-col" style="margin-top:16px">
            <figure style="margin:0">
              <div class="phone"><img src="assets/shots/firstrun.jpg" width="480" height="1039" loading="lazy" alt="首次启动的语言选择画面 — 训民正音背景上有 MY LIBRARY、韩语·英语·日语·中文国旗和开始按钮。"></div>
              <figcaption>首次启动 — 选择语言</figcaption>
            </figure>
            <figure style="margin:0">
              <div class="phone"><img src="assets/shots/tutorial.jpg" width="480" height="1039" loading="lazy" alt="跟着做教程第 1 步 — 五种视图切换的提示卡片和下一步按钮。"></div>
              <figcaption>跟着做教程 1/5</figcaption>
            </figure>
          </div>
        </div>

        <div class="manual-sec" id="sec-overview">
          <h2>🧭 界面布局</h2>
          <div class="grid g2">
            <article class="card">
              <h3>顶部栏</h3>
              <ul>
                <li><b>标志 &amp; 国旗</b> — 点 <span class="flag-row" role="img" aria-label="한국어 · English · 日本語 · 中文"><span class="flag flag-kr"></span><span class="flag flag-us"></span><span class="flag flag-jp"></span><span class="flag flag-cn"></span></span> 国旗切换到该语言的书斋。切换语言时，搜索词和搜索框会清空。</li>
                <li><b>全部 · 读毕 · 未读毕</b> — 一行显示当前书斋的册数和读毕情况。</li>
                <li><b>🔍 搜索</b> — 在书名 · 作者 · 出版社 · 笔记中查找。<b>↕ 排序</b> 可切换最新登记、书名、评分最高、作者顺序。</li>
                <li><b>视图 · ⚙️ 设置 · ＋ 添加</b> — 更换书斋样式、打开设置、登记新书。<b>＋ 添加</b>按钮在右上（宽屏在右下）。</li>
              </ul>
            </article>
            <article class="card">
              <h3>舞台和信息面板</h3>
              <ul>
                <li><b>舞台</b> — 按所选视图展示书籍的地方。用左右箭头 · 页码 · 滑动移动，也可以用键盘 <span class="kbd">←</span> <span class="kbd">→</span> 键翻页。</li>
                <li><b>信息面板</b> — 当前选中书籍/套装的信息、主书卡片、卷列表，以及<b>暂存 · 移动 · 复制 · 添加</b>按钮。</li>
                <li>手机的信息面板在舞台下方（竖排），平板横屏和 PC 在右侧展开（两栏）。</li>
              </ul>
            </article>
          </div>
          <div class="shot-gallery">
            <figure class="sg-phone">
              <div class="phone"><img src="assets/shots/mode-phone.jpg" width="480" height="1039" loading="lazy" alt="手机竖屏下的 3D画廊 视图 — 3D 立体书排成一列，下方信息栏显示书籍信息。"></div>
              <figcaption><b>单手手机模式</b> （竖屏）</figcaption>
            </figure>
            <figure class="sg-wide">
              <div class="photo-frame"><img src="assets/shots/mode-tablet.jpg" width="1100" height="688" loading="lazy" alt="平板横屏下的 3D画廊 视图 — 宽阔的展示区右侧是双栏信息面板，显示书籍信息和按钮。"></div>
              <figcaption><b>平板 · 电脑宽屏模式</b>（支持横竖屏）</figcaption>
            </figure>
            <p class="sg-note">不管用什么设备，<b>功能都一样</b>，会按屏幕大小以<b>最舒服的布局</b>打开。</p>
          </div>
        </div>

        <div class="manual-sec" id="sec-add">
          <h2>➕ 登记 · 编辑书籍</h2>
          <div class="grid g2">
            <article class="card">
              <h3>登记新书 — ＋ 按钮</h3>
              <ul>
                <li><b>＋</b> 按钮在右上（宽屏在右下）。点它，在<b>单卷 | 整套批量</b>里选一个。</li>
                <li>输入书名搜索，<b>封面 · 作者 · 出版社 · 简介</b>会自动带出填入。</li>
                <li>套装只需填入<b>系列名</b>和<b>起始 ~ 结束卷数</b>，<b>1~200 卷</b>一次登记。已经有的卷会跳过，从下一卷接着添加。</li>
                <li>没有封面时，可以从搜索结果里挑，也可以自己上传。</li>
              </ul>
            </article>
            <article class="card">
              <h3>更换封面 · 简介</h3>
              <ul>
                <li>打开书后，在 <b>✏️ 修改信息</b> 的 <b>更换封面</b> 里，选方便的方式更换封面：<b>🔍 重新搜索</b> · <b>🖼️ 照片</b> · <b>🔗 URL</b>。</li>
                <li><b>🔎 在谷歌图片中查找</b> — 在更换封面和 <b>✏️ 系列代表封面·标题</b> 窗口里，点一下按钮就打开谷歌图片搜索，挑选喜欢的封面。找到的图片用 <b>🖼️ 照片</b>上传或 <b>🔗 URL</b> 添加。PC 上会在新窗口直接打开，手机上会复制搜索地址，粘贴到浏览器里打开即可。</li>
                <li>详情面板里的简介点<b>展开</b>可以看全；如果是空的，点<b>重新获取简介</b>再找一次。</li>
                <li>套装的封面和简介，可以在下面 <b>📚 系列 · 套装</b> 的 <b>🎨 批量获取封面 &amp; 简介</b> 里从第 1 卷起依次填入。</li>
              </ul>
            </article>
          </div>
          <div class="two-col" style="margin-top:16px">
            <figure style="margin:0">
              <div class="phone"><img src="assets/shots/bulk.jpg" width="480" height="1039" loading="lazy" alt="整套批量登记画面 — 填写系列名和起始卷数到结束卷数的输入框。"></div>
              <figcaption>整套批量登记</figcaption>
            </figure>
            <figure style="margin:0">
              <div class="phone"><img src="assets/shots/desc.jpg" width="480" height="1039" loading="lazy" alt="书籍详情画面 — 封面 · 简介 · 已读次数和修改信息按钮。"></div>
              <figcaption>书籍详情 · 展开简介</figcaption>
            </figure>
          </div>
        </div>

        <div class="manual-sec" id="sec-search">
          <h2>🔎 搜索 · 筛选</h2>
          <h3>筛选</h3>
          <ul>
            <li><b>分类</b> — 小说 · 人文/社会 · 经济/经营 · 自我提升 · 随笔 · IT/科学 · 漫画 · 条漫 · 网络小说 · 其他</li>
            <li><b>类型</b> — 单卷 / 套装 · 系列</li>
            <li><b>收藏</b> — E-Book · PDF · 纸质书 · 借阅 · 订阅 · 🛒 心愿单</li>
            <li><b>平台</b> — RIDI Books · Vflat · YES24 · KakaoPage · Naver Series · 教保文库 · Aladin · Millie's Library · ＋ 编辑</li>
            <li><b>状态</b> — 读毕 / 未读毕</li>
            <li>多个条件可以同时开启，只留下想要的书。即使把筛选栏收起，当前条件的结果也会以 <b>&lsquo;小说 · 120 组 · 360 本&rsquo;</b> 这样一眼可见。</li>
            <li>手机上将筛选展开后如果不碰屏幕一会儿，会自动收起，让你多看到一些书。</li>
          </ul>
          <h3>搜索</h3>
          <ul>
            <li>在书名 · 作者 · 出版社 · 笔记 · 评语中查找。</li>
            <li>按 <b>Enter</b> 或点<b>搜索</b>按钮，筛选会自动收起，结果大字展示。</li>
            <li>搜索框里的 <b>✕</b> 一次清空搜索词；如果搜索词已经为空，再点一次就关闭搜索框。</li>
            <li>空格分开的词，只查找<b>全部包含</b>的书；<b>01 和 1</b> 视为同一个数字。</li>
          </ul>
          <div class="shot-gallery">
            <figure class="sg-phone">
              <div class="phone"><img src="assets/shots/filter-phone.jpg" width="480" height="1039" loading="lazy" alt="在手机上展开的筛选 — 类型、形态、收藏、平台、状态筛选标签展开，筛选栏显示“7组 · 9册”的汇总。"></div>
              <figcaption><b>单手手机模式</b> （竖屏）</figcaption>
            </figure>
            <figure class="sg-wide">
              <div class="photo-frame"><img src="assets/shots/filter-tablet.jpg" width="1100" height="688" loading="lazy" alt="在平板上展开的筛选 — 五行筛选标签一目了然，“小说”已被选中。"></div>
              <figcaption><b>平板 · 电脑宽屏模式</b>（支持横竖屏）</figcaption>
            </figure>
            <p class="sg-note">不管用什么设备，<b>功能都一样</b>，会按屏幕大小以<b>最舒服的布局</b>打开。</p>
          </div>
        </div>

        <div class="manual-sec" id="sec-views">
          <h2>🖼 五种视图</h2>
          <div class="grid g2">
            <article class="card view-card">
              <div class="view-top"><span class="view-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><rect x="8.4" y="3.4" width="7.2" height="17.2" rx="1.5" fill="currentColor"/><path d="M6.5 4.4 2.9 7.2v9.6l3.6 2.8z" fill="currentColor"/><path d="M17.5 4.4l3.6 2.8v9.6l-3.6 2.8z" fill="currentColor"/></svg></span><div><h3>3D画廊</h3><small>3D 立体书排成排的视图</small></div></div>
              <p>3D 立体书（封面 · 书脊 · 书页厚度）排成一排的视图。以中间的书为基准左右翻动，轻轻推一格翻一本，用力一甩最多能靠惯性翻 12 本。在首尾卷往外推，会像橡皮筋一样弹回来。封面左侧圆圈里的数字是套装卷数，右上角的 ★ 是星级。</p>
            </article>
            <article class="card view-card">
              <div class="view-top"><span class="view-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><rect x="3.4" y="3.2" width="4" height="12.4" rx="1.1" fill="currentColor"/><rect x="8.9" y="5" width="4" height="10.6" rx="1.1" fill="currentColor"/><rect x="14.4" y="4.1" width="4" height="11.5" rx="1.1" fill="currentColor"/><rect x="2.2" y="16.3" width="19.6" height="3.4" rx="1.7" fill="currentColor"/></svg></span><div><h3>书架</h3><small>书脊插在书架里</small></div></div>
              <p>书脊插在书架里的样子，一眼能看到很多书。点书即选中，在下方的操作栏里可以读毕 · 修改 · 删除。</p>
            </article>
            <article class="card view-card">
              <div class="view-top"><span class="view-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><rect x="2.8" y="5.5" width="5.8" height="13" rx="1.5" fill="currentColor"/><rect x="10.9" y="5.5" width="10.3" height="2.7" rx="1.35" fill="currentColor"/><rect x="10.9" y="10.65" width="7.9" height="2.7" rx="1.35" fill="currentColor"/><rect x="10.9" y="15.8" width="10.3" height="2.7" rx="1.35" fill="currentColor"/></svg></span><div><h3>列表</h3><small>一眼扫过的清单</small></div></div>
              <p>封面缩略图和书名 · 作者 · 徽章排成列表，快速扫过。直接点封面缩略图会打开放大弹窗。</p>
            </article>
            <article class="card view-card">
              <div class="view-top"><span class="view-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><path d="M11.25 6.5C9.4 4.7 6.8 4 3.8 4.3v13.9c3-.3 5.6.4 7.45 2.1z" fill="currentColor"/><path d="M12.75 6.5c1.85-1.8 4.45-2.5 7.45-2.2v13.9c-3-.3-5.6.4-7.45 2.1z" fill="currentColor"/></svg></span><div><h3>精装本 1</h3><small>打开的皮革精装书</small></div></div>
              <p>左页是封面，右页展开书名 · 作者 · 出版社 · 星级 · 简介（系列则显示卷目说明）。点页面或在上面滑动，纸张会从中间弧形翻过去。</p>
            </article>
            <article class="card view-card">
              <div class="view-top"><span class="view-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><rect x="2.8" y="3.6" width="3.6" height="16.8" rx="1.3" fill="currentColor"/><rect x="7.9" y="3.6" width="13.3" height="16.8" rx="1.9" fill="currentColor"/></svg></span><div><h3>精装本 2</h3><small>微微斜躺的厚精装书</small></div></div>
              <p>斜躺着的厚实立体精装书。左页是当前看的书，右页是下一本。点封面：单卷打开放大弹窗，系列打开卷列表。</p>
            </article>
            <article class="card view-card">
              <div class="view-top"><span class="view-ico" aria-hidden="true">🔍</span><div><h3>封面放大弹窗</h3><small>五种视图都能用</small></div></div>
              <p>点封面就能放大看。双指张开放大（双指缩放）、拖动移动、双击放大，点一下关闭。手机上下显示，宽屏左右两栏显示。</p>
            </article>
          </div>
          <div class="callout cyan" style="margin-top:16px">
            <b>没有封面的书呢？</b> 会显示成仿《训民正音谚解》风格的<b>韩纸古籍默认封面</b>。列表里的小格子里，则放一张写着书名前两个字的迷你韩纸卡片。
          </div>
          <div class="two-col" style="margin-top:16px">
            <figure style="margin:0">
              <div class="photo-frame"><img src="assets/shots/shelf.jpg" width="1100" height="764" loading="lazy" alt="平板横屏的书架视图 — 书脊插在书架里的样子，能看见很多书。"></div>
              <figcaption>🪵 书架视图</figcaption>
            </figure>
            <figure style="margin:0">
              <div class="photo-frame"><img src="assets/shots/book2.jpg" width="1100" height="764" loading="lazy" alt="平板横屏的精装本 2 视图 — 斜躺的立体精装书左页是封面，右页是下一本的封面。"></div>
              <figcaption>📕 精装本 2 视图</figcaption>
            </figure>
          </div>
          <div class="shot-gallery" style="margin-top:18px">
            <figure class="sg-phone">
              <div class="phone"><img src="assets/shots/v103_icons_phone.png" width="780" height="1688" loading="lazy" alt="手机的显示方式弹出菜单 — 3D画廊 · 书架 · 列表 · 精装本 1 · 精装本 2，五种视图的新图标和名称。"></div>
              <figcaption><b>单手手机模式</b>（竖屏） — 五种视图</figcaption>
            </figure>
            <figure class="sg-wide">
              <div class="photo-frame"><img src="assets/shots/v103_icons_tablet.png" width="2048" height="1280" loading="lazy" alt="平板横屏的视图标签 — 3D画廊 · 书架 · 列表 · 精装本 1 · 精装本 2，五种新图标和3D画廊画面。"></div>
              <figcaption><b>平板 · 电脑宽屏模式</b>（支持横竖屏） — 视图标签</figcaption>
            </figure>
            <p class="sg-note">视图图标 <b>3D画廊 · 书架 · 列表 · 精装本 1 · 精装本 2</b> — 粗而简单的图形，在任何屏幕上都能一眼分辨。</p>
          </div>
        </div>

        <div class="manual-sec" id="sec-series">
          <h2>📚 系列 · 套装管理</h2>
          <p>同一系列的书显示成一组卡片，点卡片会打开系列窗口。顶部的主书卡片显示主卷的封面 · 书名 · 总卷数 · 已读数量。<b>系列名 + 代表作者 + 出版社</b>不同的版本，即使书名相同也会分成各自的卡片。</p>
          <ul>
            <li><b>≡ 拖动排序</b> — 长按卷列表左侧的 <b>≡</b> 手柄拖放，顺序就会改变，从上往下 <b>1, 2, 3…</b> 的编号马上重排并一次保存。碰到屏幕边缘会自动滚动。</li>
            <li><b>≡ 复选整组拖动</b> — 勾选两卷以上后，拖动其中一卷的 <b>≡</b> 手柄，勾选的卷会作为一组一起移动。组内相对顺序保持不变，并按 <b>1、2、3…</b> 重新编号；执行后可用 <b>撤销</b> 一次恢复。</li>
            <li><b>🔢 按书名数字排序</b> — 在系列窗口点一下 <b>🔢 按书名数字排序</b> 按钮，就会读取书名里的卷数数字，从第 1 卷起依次排好。能识别 <b>대망 13</b> · <b>Vol. 3</b> · <b>#12</b> · <b>신의 물방울 1.5권</b> 这样的数字，不会被系列名里的数字（1984 · 20世纪少年）骗到。没有数字的书按原顺序放在最后；已经按数字排好则保持不动。</li>
            <li><b>✏️ 批量修改所选 (N)</b> — 一次修改套装里勾选各卷的 <b>分类 · 作者 · 出版社 · 收藏类型 · 平台</b>。只改动选中的项目，留空的项目保持原样。勾选多卷时按钮上会显示 <b>(N)</b> 卷数。</li>
            <li><b>🧩 同名不同版本自动分开</b> — <b>系列名 + 代表作者 + 出版社</b>不同时，即使书名相同也不混在一起，而是分别显示为不同卡片。比如《대망》按作者、《사조영웅전》按出版社分成两个版本，就成了两张卡片。在 <b>🔀 整组移动·合并</b> 和 <b>移动所选</b> 里也能按版本选择移动；名字相同的版本会像 <b>대망 · 야마오카 소하치</b> 一样附上作者（或出版社）。当前版本的同款标签会从列表中排除，只移动所选版本的卷。</li>
            <li><b>▲ ▼ 编号步进</b> — 一卷一卷地升号、降号。已经在用的编号会跳过，降到 0 以下就变成不编号（&lsquo;—&rsquo;）。</li>
            <li><b>✓ 读毕徽章</b> — 点卷列表右侧的 未读毕 / ✓ 读毕 / ✓ n 次读毕 徽章，马上切换读毕状态。</li>
            <li><b>📋 暂存 → ≫ 移动 · ＋ 添加</b> — 在其他列表 · 详情 · 放大弹窗里用 📋 按钮暂存书籍，屏幕下方的暂存栏会显示数量。在系列窗口里用 <b>≫ 移动</b> 移过去，或用 <b>＋ 添加</b> 再加入一卷。</li>
            <li><b>＋ 添加（接着登记）</b> — 从系列窗口打开时，系列名会自动填好，跳过已有的卷数，从下一卷接着登记。</li>
            <li><b>🧩 整理</b> — 找出同一系列的重复卷数，或像 &lsquo;（4,5卷）&rsquo; 那样作为合订本录入的整块套装，可以<b>合并为一卷</b>或<b>拆成 N·M 卷</b>。重复判定偏保守 —— 即使书名相近，<b>作者不同</b>也不并成一组，只有作者为空时才留在候选里。合并前会自动再保存一次书斋。</li>
            <li><b>🖼️ 系列代表封面·标题</b> — 点系列窗口的代表书卡片，打开 <b>✏️ 系列代表封面·标题</b> 窗口。点一下 <b>📚 卷别封面</b>，就会展开套装内各书的封面网格，点一卷就把那张封面设为代表封面。默认状态显示 <b>默认封面</b> 徽章，只有自己指定过封面或新选了封面时，才出现 <b>↺ 恢复默认封面</b> 按钮。也可以用 <b>🔍 搜索</b> · <b>🖼️ 照片</b> · <b>🔗 URL</b> · <b>🔎 在谷歌图片中查找</b>。</li>
            <li><b>🔀 跨多个平台的套装</b> — 像 예스24 9 卷 + 教保文库 9 卷这样跨多个平台的套装，卡片徽章会显示成 <b>예스24 等1处</b>，系列窗口上方还会列出各平台的卷数。没有自己选的代表封面时，按 <b>卷数多的平台 → 字母·拼音顺序</b> 决定代表平台和代表书（自己指定了代表封面时，永远以那张封面优先）。</li>
            <li><b>🎨 批量获取封面 &amp; 简介</b> — 从第 1 卷起依次查找与各卷相符的封面和简介并填入。只自动填入有把握的候选；完成后整理显示<b>成功的卷</b>和<b>跳过/失败的卷</b>。先把最上面的主卷选好，就会以那个版本为基准一起查找其余各卷。</li>
            <li><b>✏️ 修改信息</b> — 修改书名 · 作者 · 出版社 · 分类 · 收藏 · 平台 · 系列归组 · 卷数 · 星级 · 笔记 · 评语 · 摘录。书名里有 &lsquo;3卷&rsquo; 时，也会顺便对上卷数。</li>
            <li>详情 · 修改 · 系列窗口的 <b>✕</b> 会回到原来的位置和滚动位置。详情 → 修改信息 → ✕ 回到详情，在详情点 ✕ 回到系列。</li>
            <li><b>✏️ 修改主书 · ☑ 删除所选 · 🔀 整套移动/合并</b> — 在系列窗口的主书卡片上直接修改，用复选框勾选的卷可以用<b>删除所选</b>一次删掉。按钮会像 <b>删除 26~58 · 32 本？</b> 一样显示要删除的范围和本数，底部的提示也会写明 <b>再点一次将删除第 26~58 卷（共 32 本）</b>。再点一次就只删除勾选的卷，过一会儿按钮会恢复原样。也能把整套移到另一套或合并进去。如果有同名的其他版本，目标标签会像 <b>대망 · 야마오카 소하치</b> 一样附上作者（或出版社），只移动所选版本的卷。还没买的书，把收藏类型设为 <b>🛒 心愿单</b> 就行。</li>
          </ul>
          <div class="shot-gallery">
            <figure class="sg-phone">
              <div class="phone"><img src="assets/shots/series-phone.jpg" width="480" height="1039" loading="lazy" alt="手机上的系列窗口 — 显示代表书卡片、封面与简介批量获取按钮，以及带 ✓已读 标记的卷列表。"></div>
              <figcaption><b>单手手机模式</b> （竖屏）</figcaption>
            </figure>
            <figure class="sg-wide">
              <div class="photo-frame"><img src="assets/shots/series-tablet.jpg" width="1100" height="688" loading="lazy" alt="平板上的系列窗口 — 带卷号▲▼步进器和 ✓已读 标记的卷列表在同一屏展开。"></div>
              <figcaption><b>平板 · 电脑宽屏模式</b>（支持横竖屏）</figcaption>
            </figure>
            <p class="sg-note">不管用什么设备，<b>功能都一样</b>，会按屏幕大小以<b>最舒服的布局</b>打开。</p>
          </div>
        </div>

        <div class="manual-sec" id="sec-settings">
          <h2>⚙️ 设置</h2>
          <p>点顶部栏右侧的 <b>⚙️</b> 会打开设置窗口。（按 Esc 或点外面就会关闭。）</p>
          <div class="grid g2">
            <article class="card">
              <h3>📖 重新观看教程</h3>
              <p>从头重新开始 5 步跟着做教程。</p>
            </article>
            <article class="card">
              <h3>📘 详细手册 (obaya.co.kr)</h3>
              <p>在设置里就能直接打开 <b>obaya.co.kr</b> 的最新手册。点&lsquo;在 obaya.co.kr 打开 ↗&rsquo;会在新窗口打开。</p>
            </article>
            <article class="card">
              <h3>☀️ 主题 · 🌙 深色 · 自动</h3>
              <p>在跟随设备设置的<b>自动</b>、纸张色的<b>浅色</b>、夜晚书斋<b>深色</b>中挑选。所选主题会被记住。</p>
            </article>
            <article class="card">
              <h3>🌐 更改应用语言</h3>
              <p>再次打开首次启动画面，在 <span class="flag-row" role="img" aria-label="한국어 · English · 日本語 · 中文"><span class="flag flag-kr"></span><span class="flag flag-us"></span><span class="flag flag-jp"></span><span class="flag flag-cn"></span></span> 中更换应用语言。更改语言后会从那个国家的书斋开始。</p>
            </article>
            <article class="card">
              <h3>🗂️ 封面设备缓存</h3>
              <p>把看过的封面保存在设备上，让书斋打开更快。可以开关、查看已保存的张数和容量，并用<b>清空缓存</b>整理。<b>预先保存全部封面</b>可以把书斋里的所有封面先下载下来。</p>
            </article>
            <article class="card">
              <h3>💾 备份 / 恢复</h3>
              <p>把整个书斋导出为一个<b>备份 ZIP</b> 文件，随时可以用它还原。恢复前会自动再保存一次当前书斋。<b>☁️ Google Drive 备份</b>正在准备中。</p>
            </article>
            <article class="card">
              <h3>🔧 高级选项 — Google Books API 密钥（可选 · BYOK）</h3>
              <p>用 Open Library · NDL · openBD 难以找到的书，可以填入免费的 Google Books API 密钥一起查找。不填密钥就不会使用 Google Books。密钥只保存在你的设备上，只在查找 Google Books 时发送。</p>
            </article>
            <article class="card">
              <h3>📄 信息</h3>
              <p>可以查看应用名称和版本（<b>最新 v1.0.10</b>）、正在使用的版本（Full · Lite）、书籍信息来源，以及<b>隐私政策</b> · <b>使用条款</b>链接。</p>
            </article>
          </div>
          <p class="small-note">点设置窗口右上角的 <b>✕</b> 关闭按钮也能关闭。</p>
        </div>

        <div class="manual-sec" id="sec-read">
          <h2>👑 读毕 · 重读 · 影视化</h2>
          <ul>
            <li><b>✓ 读毕</b> — 读完的书点一次 <b>✓ 读毕</b> 就记录下来。每次重读都会累加次数，从第 2 次起显示为 <b>✓ 2 次读毕 · ✓ 3 次读毕…</b>。在信息面板或卷列表里就能直接开关，或增加、减少次数。</li>
            <li><b>👑 王冠</b> — 读得最多的书顶部会出现王冠横幅 <b>[读过 n 次]</b>，封面上有小 <b>×n</b> 标记。总排名第 1 的那一本会戴上 👑 王冠。</li>
            <li><b>★ 星级</b> — 五颗星，可以给到半颗。显示在封面右上角。</li>
            <li><b>笔记 · 评语 · 摘录</b> — 每本书都可以留下自己的笔记、评语和印象深刻的句子。笔记和评语也能被搜索到。</li>
            <li><b>🎬 电影 · 剧集标记</b> — 用来标记被改编成电影、电视剧等影视作品的书。在修改或详情画面打开影视化，封面正上方就会出现 🎬 图标，一眼就能看出哪些书被拍成了影视。</li>
          </ul>
        </div>

        <div class="manual-sec" id="sec-hall">
          <h2>🏆 名人堂 · 💡 书籍冷知识</h2>
          <div class="grid g2">
            <article class="card">
              <h3>🏆 名人堂</h3>
              <ul>
                <li>登记并读完的书越多，24 种奖杯就会一个个解锁。顶部 <b>🏆 名人堂</b> 按钮上的数字标签会显示到目前为止收集的数量。（例：19/24）</li>
                <li>在窗口里可以按 <b>全部 · 获得顺序 · 进度 · 分类</b> 查看，点击已获得的奖杯就能设为展示称号。</li>
                <li>还没获得的隐藏奖杯会显示为 <b>???</b>，点一下即可查看条件。</li>
              </ul>
            </article>
            <article class="card">
              <h3>💡 书籍冷知识</h3>
              <ul>
                <li>里面装着 50 本书背后的趣味故事。把那些书加入书斋，灯泡就会亮起，点击亮起的灯泡就能读故事。</li>
                <li>点熄灭的灯泡可以看分类和年份提示，书名和作者显示为 <b>???</b>。</li>
                <li>顶部 <b>💡</b> 按钮上的数字标签是已发现的故事数。（例：25/50）</li>
                <li>在书籍详情窗口或信息面板里，也可以用 <b>💡 查看冷知识</b> 直接打开。</li>
              </ul>
            </article>
          </div>
          <div class="callout cyan" style="margin-top:16px">
            <b>🔴 NEW 徽章</b> — 获得新奖杯或解锁新冷知识时，🏆 · 💡 按钮的数字标签右上角会出现红色 <b>NEW</b> 徽章。就算错过了横幅或提示，它也会一直保留到打开窗口确认并关闭为止；窗口里的新条目也会带上小小的 <b>NEW</b> 标签。
          </div>
        </div>

        <div class="manual-sec" id="sec-data">
          <h2>💾 保存 · 数据 · 备份</h2>
          <ul>
            <li><b>保存位置</b> — 书斋数据只保存在设备里。书籍信息和封面图片文件存放在你的手机 · 平板 · PC 的应用存储空间里，不需要注册账号或登录。PC 可以在保存位置选择窗口中选择想要的文件夹，Android 会保存到我的文件 → 文档 → My Library for Book/ 文件夹。</li>
            <li><b>读取书籍信息</b> — 查找书籍 · 封面 · 简介时，把输入的书名 · 作者 · ISBN 发送到 Open Library · 日本国立国会图书馆（NDL）· openBD 并接收结果。Google Books 只在填入免费 API 密钥时一起查找。你的笔记和评语不会离开设备。</li>
            <li><b>封面加载</b> — 封面看到哪里加载到哪里，一张一张读取。过大的封面会自动缩小，显示更快；看过的封面会保存在设备上，下次马上显示。</li>
            <li><b>备份 · 恢复</b> — 在 ⚙️ 设置 → 💾 备份 / 恢复 里，把整个书斋导出为一个<b>备份 ZIP</b> 文件，随时可以还原。恢复前会自动再保存一次当前书斋；如果文件损坏或格式不符，会不动书斋直接停下。<b>Google Drive 备份</b>正在准备中。</li>
            <li><b>没有网络时</b> — 已经保存的书斋和封面没有网络也能打开。搜索新书、自动查询封面 · 简介需要网络。</li>
          </ul>
          <div class="callout">
            <b>换设备时先备份。</b> 书斋保存在设备里，所以在换到新手机或 PC 之前，请在 ⚙️ 设置 → 💾 备份 / 恢复 里导出<b>备份 ZIP</b>。在新设备上恢复那个文件，书籍 · 封面 · 笔记 · 读毕记录都会原样搬过去。
          </div>

          <figure class="manual-video">
            <div class="video-frame">
              <video data-vid="t1" controls playsinline preload="none" muted width="780" height="1688" poster="assets/videos/t1_backup_restore_en_poster.jpg" aria-label="备份 · 恢复 — 35 秒教程视频">
                <source src="assets/videos/t1_backup_restore_en.mp4" type="video/mp4">
                  <track kind="subtitles" src="assets/videos/subtitles/t1_zh.vtt" srclang="zh" label="中文" default>
                此浏览器无法播放视频。<a href="assets/videos/t1_backup_restore_en.mp4">下载视频文件</a>
              </video>
            </div>
            <figcaption><b>🎬 看视频 — 备份 · 恢复（0:35）</b>在设置里导出备份 ZIP，再到新设备重新载入的整个过程都录了下来。</figcaption>
          </figure>
        </div>
`,

qna: `
        <div class="page-head">
          <span class="eyebrow">💬 QnA</span>
          <h1 id="title-qna">常见<em>问题。</em></h1>
          <p class="lead">整理了关于数据 · 版权 · API 密钥 · 价格 · 支持设备 · 备份的常见问题。找不到想要的答案，请通过 <a href="#/bug" style="color:var(--link);font-weight:700">🐞 问题反馈</a> 告诉我们。</p>
        </div>

        <div class="qa-list">
          <details class="qa" open>
            <summary>书斋数据保存在哪里？</summary>
            <div class="qa-body">
              <p>书斋<b>只保存在设备里</b>。书籍信息（书名 · 作者 · 出版社 · 星级 · 笔记 · 读毕次数等）和封面图片存放在你的手机 · 平板 · PC 的应用存储空间里，也不需要注册账号或登录。</p>
              <p>想搬到其他设备时，在 ⚙️ 设置 → 💾 备份 / 恢复 里导出<b>备份 ZIP</b>，再在新设备上恢复那个文件即可。</p>
            </div>
          </details>
          <details class="qa">
            <summary>可以在哪些设备上使用？</summary>
            <div class="qa-body">
              <p>正在准备支持 <b>Android 手机 · 平板</b>和 <b>Windows PC</b>。任何设备上功能都一样，只是按屏幕大小调整布局。</p>
              <p>手机的信息面板竖排在舞台下方，平板横屏和 PC 则在右侧展开为两栏信息面板。</p>
            </div>
          </details>
          <details class="qa">
            <summary>没有网络也能看吗？</summary>
            <div class="qa-body">
              <p>已经保存的书斋和封面可以打开。不过搜索新书、自动查询封面 · 简介、逐卷填充封面需要网络。</p>
            </div>
          </details>
          <details class="qa">
            <summary>封面和简介从哪里获取？</summary>
            <div class="qa-body">
              <p>从 <b>Open Library</b> · 日本<b>国立国会图书馆（NDL）</b>· <b>openBD</b> 查找封面 · 书名 · 作者 · 简介，多个来源的结果会汇到一起，每条结果都带有来源徽章。在 ⚙️ 设置的<b>高级选项</b>里填入免费的 <b>Google Books API 密钥</b>，也会一并查找 Google Books。</p>
              <p>找不到封面的书会显示成仿《训民正音谚解》风格的韩纸古籍默认封面。没有满意的封面时，可以自己上传照片，或从封面搜索里挑一个换上。</p>
            </div>
          </details>
          <details class="qa">
            <summary>显示封面 · 简介不会有版权问题吗？</summary>
            <div class="qa-body">
              <p>这些是出版社和书店公开的<b>书籍信息（封面 · 书名 · 作者 · 简介）</b>，目的是整理自己的个人书斋。应用不会保存或提供书籍的正文。</p>
              <p>封面图片和简介的权利属于各家出版社 · 权利人。本应用不是让没有买书的人阅读内容的服务。</p>
            </div>
          </details>
          <details class="qa">
            <summary>一定要有 Google Books API 密钥吗？</summary>
            <div class="qa-body">
              <p>不用。基本搜索<b>不需要密钥</b>，用 Open Library · NDL · openBD 就能工作。在 ⚙️ 设置 → 🔧 高级选项填入<b>免费的 Google Books API 密钥</b>，也会一起查找 Google Books 的结果。</p>
              <p>密钥只保存在你的设备上，只在查找 Google Books 时发送。不填就不会向 Google Books 发出请求。</p>
            </div>
          </details>
          <details class="qa">
            <summary>书斋最多能放多少本书？</summary>
            <div class="qa-body">
              <p>付费版（完整版）没有册数限制。几千本也能轻松装下，整套批量登记一次可以加入 <b>1~200 卷</b>。</p>
            </div>
          </details>
          <details class="qa">
            <summary>是付费的吗？价格是多少？</summary>
            <div class="qa-body">
              <p>是的，计划作为<b>付费应用</b>发布。正式发布还在准备中，价格一旦确定，会最先在本网站告诉大家。</p>
              <p>发布后也在考虑<b>限时折扣</b>和<b>优惠码</b>活动。</p>
            </div>
          </details>
          <details class="qa">
            <summary>可以备份或搬到其他设备吗？</summary>
            <div class="qa-body">
              <p>可以。在 ⚙️ 设置 → 💾 备份 / 恢复 里把整个书斋导出为一个<b>备份 ZIP</b> 文件，在新设备上原样恢复，书籍 · 封面 · 笔记 · 读毕记录一次搬完。恢复前会自动再保存一次当前书斋，可以放心还原。</p>
              <p><b>Google Drive</b> 自动备份也在准备中。</p>
            </div>
          </details>
          <details class="qa">
            <summary>读完的书再读一次，记录会怎样？</summary>
            <div class="qa-body">
              <p>每点一次 <b>✓ 读毕</b> 次数就累加。第 1 次显示 <b>✓ 读毕</b>，第 2 次起显示 <b>✓ 2 次读毕 · ✓ 3 次读毕…</b>，读得最多的书会有顶部王冠横幅和 👑 王冠。</p>
            </div>
          </details>
          <details class="qa">
            <summary>发现了问题，或者有想法。</summary>
            <div class="qa-body">
              <p>在 <a href="#/bug" style="color:var(--link);font-weight:700">🐞 问题反馈</a> 页面写下内容，用<b>发送邮件</b> · <b>复制内容</b> · <b>GitHub Issue</b> 中方便的方式发给我们。你发来的内容我们一定会在下次更新时确认。</p>
            </div>
          </details>
        </div>`,

updates: `
        <div class="page-head">
          <span class="eyebrow">📰 更新动态</span>
          <h1 id="title-updates">新的变化，<em>按版本一览。</em></h1>
          <p class="lead">这里按版本整理了 My Library for Book 新加入的功能和变化。想查看正在使用的应用版本，请打开 <b>⚙️ 设置 → 📄 信息</b>。</p>
          <div class="dn-meta">
            <span class="pill gold">最新版本 v1.0.10</span>
            <span class="pill cyan">2027-01-02 更新</span>
          </div>
        </div>

        <nav class="toc" aria-label="更新动态目录">
          <button type="button" data-scroll="up-latest">🆕 最新更新</button>
          <button type="button" data-scroll="up-timeline">🕰️ 往期更新</button>
        </nav>

        <div class="dn-sec" id="up-latest">
          <span class="kicker">LATEST UPDATE</span>
          <h2>🆕 v1.0.10 — 不错过，也不误删</h2>
          <p class="dn-intro">2027-01-02 · 为了不错过新获得的奖杯和冷知识，也为了删除前再多确认一次，做了这次打磨。</p>
          <div class="dn-arch-grid">
            <article class="card dn-arch">
              <div class="dn-tags"><span class="pill gold">🏆 名人堂</span><span class="pill cyan">💡 书籍冷知识</span></div>
              <h3>数字标签右上角的红色 <code>NEW</code> 徽章</h3>
              <p>获得新奖杯或解锁新冷知识时，顶部 🏆 · 💡 按钮的数字标签右上角会出现红色 <b>NEW</b> 徽章。就算错过了成就横幅或提示，也会一直保留到打开窗口确认并关闭为止；窗口里的新条目也会带上小小的 <b>NEW</b> 标签。首次启动时，以往的记录不会像新消息一样弹出。</p>
            </article>
            <article class="card dn-arch">
              <div class="dn-tags"><span class="pill cyan">☑ 删除所选</span></div>
              <h3>删除前一眼看清范围和本数</h3>
              <p>删除套装里勾选的卷时，按钮会像 <b>删除 26~58 · 32 本？</b> 一样显示要删除的范围和本数，底部提示也会说明 <b>再点一次将删除第 26~58 卷（共 32 本）</b>。再点一次就只删除勾选的卷，过一会儿按钮会恢复原样。</p>
            </article>
          </div>
        </div>

        <div class="dn-sec" id="up-timeline">
          <span class="kicker">RELEASE NOTES</span>
          <h2>🕰️ 往期更新</h2>
          <p class="dn-intro">最近几个版本的变化，按时间从新到旧排列。</p>
          <div class="dn-timeline">
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.9</span><span class="dn-ver-date">2026-12-31</span></div>
              <h3>一次整理套装的三件工具</h3>
              <ul>
                <li><b>🔢 按书名数字排序</b> — 点一下按钮，读出书名里的卷数，从第 1 卷依次排好。能认出 <b>대망 13</b> · <b>Vol. 3</b> · <b>#12</b> · <b>신의 물방울 1.5권</b> 这样的数字，不会被系列名里的数字（1984 · 20世纪少年）骗到。</li>
                <li><b>✏️ 批量修改所选</b> — 一次修改勾选各卷的分类 · 作者 · 出版社 · 收藏类型 · 平台。</li>
                <li><b>≡ 整组拖动</b> — 把勾选的几卷作为一组拖动移动，卷号马上重新编为 1、2、3…，点一下撤销就能恢复原样。</li>
              </ul>
            </article>
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.8</span><span class="dn-ver-date">2026-12-31</span></div>
              <h3>同名不同版也能轻松搬 · 在谷歌图片里找封面</h3>
              <ul>
                <li><b>移动同名不同版</b> — 像《대망》这样书名相同，但只要作者 · 出版社不同，就能分别选中、分别移动。</li>
                <li><b>🔎 在谷歌图片中查找</b> — 在更换封面和系列代表封面窗口里，点一下按钮就打开谷歌图片搜索，挑选喜欢的封面。</li>
                <li>套装的 <b>删除所选 (N)</b> 按钮现在只显示当前勾选的卷数。</li>
              </ul>
            </article>
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.7</span><span class="dn-ver-date">2026-12-31</span></div>
              <h3>手机画面更整齐</h3>
              <ul>
                <li>手机上 👑 王冠徽章会独占一整行，不再和很长的书名挤在一起。</li>
                <li>卷列表里的 <b>✓ 读毕 · 🗑 · ★ 评分</b> 栏，每一行都对齐在同一个位置。</li>
                <li>用“暂存 → 移动 · 复制”搬书时，作者 · 出版社也会跟着目标版本对齐，同名不同版不会混在一起。</li>
              </ul>
            </article>
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.6</span><span class="dn-ver-date">2026-12-31</span></div>
              <h3>同名不同书，各归各的 — 版本分开</h3>
              <ul>
                <li>系列名 · 作者 · 出版社不同的书，即使书名相同也会分成不同的套装卡片。比如《대망》按作者分成两个版本，就会有两张卡片。</li>
              </ul>
            </article>
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.5</span><span class="dn-ver-date">2026-12-31</span></div>
              <h3>💡 书籍冷知识 — 把书放进书斋，灯泡就会亮起</h3>
              <ul>
                <li>书斋里的书背后藏着 <b>50 条书籍冷知识</b>。点亮的灯泡可以读故事，熄灭的灯泡点一下可以看分类 · 年代提示。</li>
                <li>在设置里可以直接打开 <b>📘 详细手册（obaya.co.kr）</b>。</li>
              </ul>
            </article>
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.4</span><span class="dn-ver-date">2026-12-30</span></div>
              <h3>💡 书籍冷知识 首次登场</h3>
              <ul>
                <li>把 50 部古典文学背后的小故事和书斋连在了一起。</li>
              </ul>
            </article>
            <article class="dn-ver">
              <div class="dn-ver-head"><span class="dn-ver-badge">v1.0.3</span><span class="dn-ver-date">2026-12-30</span></div>
              <h3>五种视图换了新装</h3>
              <ul>
                <li>把 <b>3D画廊 · 书架 · 列表 · 精装本 1 · 精装本 2</b> 五种视图的图标重新画成粗而简单的图形。</li>
              </ul>
            </article>
          </div>
        </div>`
};
