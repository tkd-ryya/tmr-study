const aveInput = document.getElementById("ave");
const sigmaInput = document.getElementById("sigma");
const dataInput = document.getElementById("data");

const checkButton = document.getElementById("checkButton");

const limitDisplay = document.getElementById("limit");
const resultDisplay = document.getElementById("result");
const errorDisplay = document.getElementById("error");
const NgCountDisplay = document.getElementById("ng_count");

const ResultTable = document.getElementById("resultTable");


function checkData() {

    // ① 入力値を取得
    const aveText = aveInput.value;
    const sigmaText = sigmaInput.value;
    const dataText = dataInput.value;

    // ② 入力チェック
    if (aveText === "" || sigmaText === "" || dataText.trim() === "") {
        errorDisplay.textContent = "すべて入力してください。";
        return;
    }

    const ave = Number(aveText);
    const sigma = Number(sigmaText);

    if (!Number.isFinite(ave) || !Number.isFinite(sigma) || sigma < 0) {
        errorDisplay.textContent = "AveとSigmaは正しい数値を入力してください。";
        return;
    }

    // ③ 文字列を配列に変換
    const values = dataText
        .split(/[,、\s]+/)
        .filter(value => value !== "")
        .map(Number);

    if (values.length === 0 || !values.every(Number.isFinite)) {
        errorDisplay.textContent = "測定値は正しい数値で入力してください。";
        return;
    }

    // ④ 3σの上下限を計算
    const upper = ave + 3 * sigma;
    const lower = ave - 3 * sigma;

    limitDisplay.textContent =
        "上限：" + upper + " / 下限：" + lower;

    // ⑤ 判定結果を保存する配列
    const ngValues = [];

    let html = "";

    // ⑥ 測定値を1つずつ判定
    for (let i = 0; i < values.length; i++) {

        const value = values[i];

        if (value > upper || value < lower) {

            html += "<p>測定値 " + value + "：NG</p>";

            ngValues.push(value);

        } else {

            html += "<p>測定値 " + value + "：OK</p>";

        }
    }

    // ⑦ 結果を画面に表示
    resultDisplay.innerHTML = html;

    errorDisplay.textContent = "";

    console.log("NGデータ：", ngValues);

    NgCountDisplay.textContent = "NG数:" + ngValues.length;

    let tableHTML = "<table border='1'>";
    tableHTML += "<tr><th>No.</th><th>測定値</th><th>判定</th></tr>";

    for (let i = 0; i < values.length; i++) {

        let result = "OK";

        if (values[i] < lower || values[i] > upper) {
            result = "NG";
        }

        tableHTML += "<tr>";
        tableHTML += "<td>" + (i + 1) + "</td>";
        tableHTML += "<td>" + values[i] + "</td>";
        tableHTML += "<td>" + result + "</td>";
        tableHTML += "</tr>";
    }

    tableHTML += "</table>";

    ResultTable.innerHTML = tableHTML;
}


// ⑧ ボタンをクリックしたら判定
checkButton.addEventListener("click", checkData);

