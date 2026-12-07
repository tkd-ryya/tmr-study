// ==================================
// ① HTMLの要素を取得
// ==================================

const input1 = document.getElementById("number1");
const input2 = document.getElementById("number2");

const calcButton = document.getElementById("calcButton");
const resetButton = document.getElementById("resetButton");

const resultDisplay = document.getElementById("result");
const errorDisplay = document.getElementById("error");


// ==================================
// ② 計算する関数
// ==================================

function calculate() {

    // 入力された値を取得
    const value1 = input1.value;
    const value2 = input2.value;

    // 入力チェック
    if (value1 === "" || value2 === "") {

        errorDisplay.textContent =
            "数値を2つ入力してください。";

        resultDisplay.textContent = "";

        return;
    }

    // 文字列を数値に変換
    const num1 = Number(value1);
    const num2 = Number(value2);

    // 合計と平均を計算
    const plus3S = num1 + 3 * num2;
    const minus3S = num1 - 3 * num2;

    // 計算結果を表示
    resultDisplay.textContent =
        "Ave+3S：" + plus3S.toFixed(2) + " / Ave-3S：" + minus3S.toFixed(2);

    

    // エラー表示を消す
    errorDisplay.textContent = "";

}


function reset() {
    input1.value = "";
    input2.value = "";
    resultDisplay.textContent = "";
    errorDisplay.textContent =""; 
}

// ==================================
// ③ ボタンがクリックされたら計算
// ==================================

calcButton.addEventListener("click", calculate);
resetButton.addEventListener("click", reset);