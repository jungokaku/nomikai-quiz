// Firebase の接続情報
// nomikai-quiz の config.js に入っている Firebase の値を、そのままコピーしてください。
// databaseURL が空のままだと、投影画面は受信なし（QRも非表示）で動きます。
window.FB_CONFIG = {
  apiKey: "",
  authDomain: "",
  databaseURL: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// データの保存先（クイズアプリの rooms/ とは別の場所）
window.BONENKAI_ROOT = "bonenkai/2026";
