/*---- DOM参照 ---------------------------*/
const amountAInputEl = document.getElementById('amountAInput'); // 項目A
const amountBInputEl = document.getElementById('amountBInput'); // 項目B
const amountCInputEl = document.getElementById('amountCInput'); // 項目C
const totalTextEl = document.getElementById('totalText'); // 合計
const statusTextEl = document.getElementById('statusText'); // ステータスメッセージ


/*---- 合計を出して表示 ---------------------------*/
const renderTotalFunc = () => {
  const AnumValue = Number(amountAInputEl.value || 0);  // 入力値が空なら 0
  const BnumValue = Number(amountBInputEl.value || 0);
  const CnumValue = Number(amountCInputEl.value || 0);

  const totalValue = AnumValue + BnumValue + CnumValue; // 合計

  totalTextEl.textContent = String(totalValue); // 画面に反映
  statusTextEl.textContent = "🔁 計算しました";
};


/*---- 監視と初期化 ---------------------------*/
[amountAInputEl, amountBInputEl, amountCInputEl].forEach((el) => {
  // 入力のたびに計算
  el.addEventListener('input', renderTotalFunc);
});

renderTotalFunc(); // 初回表示で 0 を表示


/*---- 初期化 ---------------------------*/
const initFunc = () => {
  statusTextEl.textContent = "📝 入力を待っています"; // 初期メッセージ
  totalTextEl.textContent = "0"; // 合計も初期化（必要なら）
};

initFunc();

/*
[核となる定数]
Core => 

[DOM要素]HTML要素そのもの（document.getElementById で取得）
amountAInputEl => 項目A
amountBInputEl => 項目B
amountCInputEl => 項目C
totalTextEl    => 合計
statusTextEl   => ステータスメッセージ

[処理の途中でだけ使う定数]
AnumValue  => 項目Aを数値化
BnumValue  => B
CnumValue  => C
totalValue => 3項目の合計

[自分で定義した関数]
renderTotalFunc => 合計を出して表示
initFunc        => ステータスメッセージの初期化
*/
