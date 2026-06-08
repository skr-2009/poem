// 神山まるごと高専の寮生活や地方の高校生日常を想像した、オリジナル投稿データ。
const posts = [
  {
    id: "dorm-fries",
    author: "mugi_dorm",
    theme: "寮ごはん",
    likes: 128,
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
    alt: "食堂のテーブルに置かれた食事",
    poem: "冷めたポテト\n話しすぎた夜は\nだいたいそうなる\nそれでも誰も席を立たない"
  },
  {
    id: "kamiyama-sunset",
    author: "after_class_17",
    theme: "夕焼け",
    likes: 214,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    alt: "山あいに沈む夕焼け",
    poem: "山の端が赤くなると\n今日の失敗も\n少しだけ景色になる\n帰り道は長いままでいい"
  },
  {
    id: "school-route",
    author: "route55",
    theme: "通学路",
    likes: 96,
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
    alt: "田舎道に続くまっすぐな道",
    poem: "同じ坂をのぼる\n昨日と同じ靴で\nでもポケットの中だけ\n少し違う朝"
  },
  {
    id: "rain-window",
    author: "ame_no_hito",
    theme: "雨の日",
    likes: 173,
    image: "https://images.unsplash.com/photo-1501691223387-dd0500403074?auto=format&fit=crop&w=900&q=80",
    alt: "雨粒のついた窓",
    poem: "雨の日は\n返信が遅くても\n許される気がする\n窓だけがずっと話している"
  },
  {
    id: "empty-classroom",
    author: "desk_302",
    theme: "教室",
    likes: 142,
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    alt: "放課後の静かな教室",
    poem: "黒板の端に\n消し忘れた式\n誰かの考えが\nまだここで息をしている"
  },
  {
    id: "vending-night",
    author: "coin_return",
    theme: "自販機",
    likes: 188,
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
    alt: "夜に光る自動販売機のような街明かり",
    poem: "百三十円で\nあたたかいを買う\n言えなかったことは\n缶の底に少し残った"
  },
  {
    id: "night-hallway",
    author: "lights_out",
    theme: "夜の廊下",
    likes: 231,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
    alt: "夜の建物の長い廊下",
    poem: "消灯後の廊下は\n声を小さくする練習\n笑いをこぼさないように\nみんな少し大人になる"
  },
  {
    id: "before-home",
    author: "train_ticket",
    theme: "帰省前日",
    likes: 119,
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=900&q=80",
    alt: "駅のホームに停まる電車",
    poem: "リュックに詰めた服より\n持って帰る話のほうが多い\n明日の朝\n町が少し遠くなる"
  },
  {
    id: "laundry-room",
    author: "spin_cycle",
    theme: "寮の洗濯室",
    likes: 87,
    image: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=900&q=80",
    alt: "洗濯機が並ぶランドリールーム",
    poem: "乾燥機が回る音で\n眠くなる日曜\n制服もパーカーも\n同じ風の中にいる"
  },
  {
    id: "river-break",
    author: "kawa_side",
    theme: "川沿いの休憩",
    likes: 154,
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
    alt: "川沿いの自然と道",
    poem: "課題から逃げて\n川まで来た\n水は何も提出しないのに\nちゃんと流れている"
  },
  {
    id: "conbini-bag",
    author: "late_snack",
    theme: "夜の買い出し",
    likes: 203,
    image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=900&q=80",
    alt: "コンビニの棚に並ぶ商品",
    poem: "レジ袋の音だけで\n夜がちょっと楽しくなる\nプリンひとつで\n明日の自分をなだめる"
  },
  {
    id: "club-room",
    author: "after_school_lab",
    theme: "放課後の制作室",
    likes: 176,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
    alt: "机の上で作業する学生たち",
    poem: "完成しないものを\n囲んで笑う\n未完成って\n一人じゃない形だ"
  },
  {
    id: "morning-mist",
    author: "foggy_7am",
    theme: "朝の山道",
    likes: 132,
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80",
    alt: "霧のかかった森",
    poem: "霧の朝は\n世界が下書きみたいで\n寝ぐせのままでも\n許される気がした"
  },
  {
    id: "cafeteria-curry",
    author: "second_helping",
    theme: "食堂カレー",
    likes: 245,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
    alt: "大皿に盛られたカレーのような料理",
    poem: "カレーの日だけ\nみんな少し早歩き\n湯気の向こうで\n名前を呼ばれる"
  },
  {
    id: "bus-stop",
    author: "last_bus_20",
    theme: "バス停",
    likes: 111,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
    alt: "山と空の見える静かな風景",
    poem: "次のバスまで二十三分\n急ぐ理由が消えて\n友だちの話を\n最後まで聞けた"
  },
  {
    id: "exam-week",
    author: "notebook_blue",
    theme: "テスト前",
    likes: 198,
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80",
    alt: "ノートと勉強道具が置かれた机",
    poem: "蛍光ペンの線が\nどんどん増える\nわかったふりも\n朝までは努力になる"
  },
  {
    id: "roof-sky",
    author: "sky_cache",
    theme: "屋上の空",
    likes: 267,
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=80",
    alt: "雲が流れる広い空",
    poem: "空を見上げるだけで\n画面から戻ってこられる\n通知より先に\n風が届いた"
  }
];

const feed = document.querySelector("#feed");
const postTemplate = document.querySelector("#postTemplate");
const randomButton = document.querySelector("#randomButton");
const toggleButtons = document.querySelectorAll(".toggle-button");
const storageKey = "poemgramFavorites";

let favorites = loadFavorites();

// 保存済みのお気に入りを読み込み、壊れた値なら空配列に戻す。
function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  localStorage.setItem(storageKey, JSON.stringify(favorites));
}

function isFavorite(postId) {
  return favorites.includes(postId);
}

function toggleFavorite(postId) {
  const button = document.querySelector(`[data-post-id="${postId}"] .heart-button`);

  if (isFavorite(postId)) {
    favorites = favorites.filter((id) => id !== postId);
  } else {
    favorites.push(postId);
  }

  saveFavorites();
  updateHeart(postId);

  if (button) {
    button.classList.remove("just-liked");
    void button.offsetWidth;
    button.classList.add("just-liked");
  }
}

function updateHeart(postId) {
  const button = document.querySelector(`[data-post-id="${postId}"] .heart-button`);
  if (!button) return;

  const active = isFavorite(postId);
  button.classList.toggle("is-favorite", active);
  button.setAttribute("aria-label", active ? "お気に入りから削除" : "お気に入りに追加");
  button.querySelector("span").textContent = active ? "♥" : "♡";
}

function createPost(post) {
  const fragment = postTemplate.content.cloneNode(true);
  const article = fragment.querySelector(".post");
  const image = fragment.querySelector(".post-image");
  const heartButton = fragment.querySelector(".heart-button");

  article.dataset.postId = post.id;
  image.src = post.image;
  image.alt = post.alt;
  fragment.querySelector(".like-count").textContent = `${post.likes.toLocaleString()} likes`;
  fragment.querySelector(".author").textContent = post.author;
  fragment.querySelector(".theme").textContent = post.theme;
  fragment.querySelector(".poem").textContent = post.poem;

  heartButton.addEventListener("click", () => toggleFavorite(post.id));
  return fragment;
}

function renderPosts() {
  feed.textContent = "";
  posts.forEach((post) => feed.append(createPost(post)));
  favorites.forEach(updateHeart);
}

function jumpToRandomPost() {
  const randomPost = posts[Math.floor(Math.random() * posts.length)];
  const target = document.querySelector(`[data-post-id="${randomPost.id}"]`);

  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    target.animate(
      [
        { boxShadow: "0 0 0 rgba(239, 71, 111, 0)" },
        { boxShadow: "0 0 0 6px rgba(239, 71, 111, 0.18)" },
        { boxShadow: "0 0 0 rgba(239, 71, 111, 0)" }
      ],
      { duration: 900, easing: "ease-out" }
    );
  }
}

function setViewMode(mode) {
  document.body.classList.toggle("poem-only", mode === "poem");

  toggleButtons.forEach((button) => {
    const active = button.dataset.view === mode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

randomButton.addEventListener("click", jumpToRandomPost);

toggleButtons.forEach((button) => {
  button.addEventListener("click", () => setViewMode(button.dataset.view));
});

renderPosts();
setViewMode("photo");
