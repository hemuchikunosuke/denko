// 電光掲示板：スプレッドシートの見出しを掲示板に渡すスクリプト
// 「見出し」タブで「流す」にチェックが入った行と、「設定」タブのラベル・速さを返します。
function doGet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var rows = ss.getSheetByName('見出し').getDataRange().getValues().slice(1);
  var items = rows
    .filter(function (r) { return r[0] === true && String(r[1]).trim() !== ''; })
    .map(function (r) { return String(r[1]).trim(); });
  var conf = {};
  ss.getSheetByName('設定').getDataRange().getValues().slice(1)
    .forEach(function (r) { conf[String(r[0])] = r[1]; });
  var out = {
    items: items,
    tag: String(conf['ラベル'] || ''),
    speed: Number(conf['速さ（30〜300）']) || 0,
    theme: String(conf['色のモード'] || '')
  };
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}
