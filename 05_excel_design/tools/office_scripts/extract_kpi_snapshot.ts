/**
 * Office Script: extract_kpi_snapshot
 * Lưu vào SharePoint Library (định dạng .osts) để Power Automate gọi qua action:
 *   "Excel Online (Business) -> Run script from SharePoint library"
 *
 * Mục đích: Đọc dữ liệu thật từ file Excel trên SharePoint, tính nhanh tổng/trung bình
 * cho các cột số và trích xuất tối đa N dòng bất thường (NG/Delay/Warning) dưới dạng
 * chuỗi JSON gọn nhẹ để S5 hoặc S1 (PPT-Report) dùng dựng slide ngay không cần copy tay.
 */
interface NumericStat {
  column: string;
  count: number;
  sum: number;
  avg: number;
  min: number;
  max: number;
}

function main(
  workbook: ExcelScript.Workbook,
  sheetName: string = "Report",
  statusColumnHeader: string = "Status",
  maxAnomalyRows: number = 5
): string {
  const sheet = workbook.getWorksheet(sheetName);
  if (!sheet) {
    return JSON.stringify({
      ok: false,
      error: `Không tìm thấy sheet '${sheetName}'.`,
      availableSheets: workbook.getWorksheets().map((ws) => ws.getName())
    });
  }

  const usedRange = sheet.getUsedRange();
  if (!usedRange || usedRange.getRowCount() < 2) {
    return JSON.stringify({
      ok: false,
      error: `Sheet '${sheetName}' không có đủ dữ liệu (cần ít nhất dòng tiêu đề + 1 dòng dữ liệu).`
    });
  }

  const values = usedRange.getValues();
  const headers = values[0].map((h, idx) => {
    const name = String(h ?? "").trim();
    return name || `Col_${idx + 1}`;
  });
  const totalDataRows = values.length - 1;
  const colCount = headers.length;

  // 1. Thống kê nhanh cho từng cột dạng số
  const numericStats: NumericStat[] = [];

  for (let c = 0; c < colCount; c++) {
    let count = 0;
    let sum = 0;
    let min = Number.POSITIVE_INFINITY;
    let max = Number.NEGATIVE_INFINITY;

    for (let r = 1; r < values.length; r++) {
      const v = values[r][c];
      if (typeof v === "number" && !Number.isNaN(v)) {
        count++;
        sum += v;
        if (v < min) min = v;
        if (v > max) max = v;
      }
    }

    if (count > 0) {
      numericStats.push({
        column: headers[c],
        count,
        sum: Math.round(sum * 100) / 100,
        avg: Math.round((sum / count) * 100) / 100,
        min: Math.round(min * 100) / 100,
        max: Math.round(max * 100) / 100
      });
    }
  }

  // 2. Đếm trạng thái và trích xuất Top dòng bất thường (NG / Delay / Warning)
  const statusColIndex = headers.findIndex(
    (h) => h.toLowerCase() === statusColumnHeader.trim().toLowerCase()
  );
  const safeLimit = Math.max(1, Math.min(maxAnomalyRows, 10));

  let ngCount = 0;
  let warningCount = 0;
  let okCount = 0;
  const anomalyRows: { [key: string]: string | number | boolean }[] = [];

  if (statusColIndex >= 0) {
    for (let r = 1; r < values.length; r++) {
      const cellLower = String(values[r][statusColIndex] ?? "").trim().toLowerCase();
      const isNg =
        cellLower === "ng" ||
        cellLower.includes("chưa đạt") ||
        cellLower.includes("delay") ||
        cellLower.includes("lỗi");
      const isWarn =
        !isNg &&
        (cellLower.includes("warn") ||
          cellLower.includes("cảnh báo") ||
          cellLower.includes("risk"));
      const isOk =
        !isNg &&
        !isWarn &&
        (cellLower === "ok" ||
          cellLower.includes("đạt") ||
          cellLower.includes("pass") ||
          cellLower.includes("done"));

      if (isNg) ngCount++;
      else if (isWarn) warningCount++;
      else if (isOk) okCount++;

      if ((isNg || isWarn) && anomalyRows.length < safeLimit) {
        const rowObj: { [key: string]: string | number | boolean } = {
          _excelRow: r + 1
        };
        // Lấy tối đa 8 cột đầu để giữ payload JSON gọn cho Copilot Studio
        const maxColsToCopy = Math.min(colCount, 8);
        for (let c = 0; c < maxColsToCopy; c++) {
          rowObj[headers[c]] = values[r][c];
        }
        anomalyRows.push(rowObj);
      }
    }
  }

  return JSON.stringify({
    ok: true,
    sheetName,
    totalDataRows,
    headers,
    numericStats: numericStats.slice(0, 10),
    statusSummary:
      statusColIndex >= 0
        ? { statusColumn: headers[statusColIndex], ngCount, warningCount, okCount }
        : null,
    topAnomalyRows: anomalyRows
  });
}
