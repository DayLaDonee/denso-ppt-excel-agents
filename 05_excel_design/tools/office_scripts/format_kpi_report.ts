/**
 * Office Script: format_kpi_report
 * Lưu vào SharePoint Library (định dạng .osts) để Power Automate gọi qua action:
 *   "Excel Online (Business) -> Run script from SharePoint library"
 *
 * Mục đích: Tự động định dạng bảng báo cáo chuẩn DENSO, bật AutoFilter,
 * cố định dòng tiêu đề, autofit cột và tô màu trạng thái NG / OK an toàn
 * (KHÔNG xóa dữ liệu gốc), sau đó trả về chuỗi JSON tóm tắt cho Copilot Studio.
 */
function main(
  workbook: ExcelScript.Workbook,
  sheetName: string = "Report",
  statusColumnHeader: string = "Status",
  highlightKeyword: string = "NG"
): string {
  const sheet = workbook.getWorksheet(sheetName);
  if (!sheet) {
    return JSON.stringify({
      ok: false,
      error: `Không tìm thấy sheet '${sheetName}'. Kiểm tra lại tên tab trong file Excel.`,
      availableSheets: workbook.getWorksheets().map((ws) => ws.getName())
    });
  }

  const usedRange = sheet.getUsedRange();
  if (!usedRange) {
    return JSON.stringify({
      ok: false,
      error: `Sheet '${sheetName}' đang trống, không có dữ liệu để định dạng.`
    });
  }

  const rowCount = usedRange.getRowCount();
  const colCount = usedRange.getColumnCount();
  if (rowCount < 2) {
    return JSON.stringify({
      ok: false,
      error: `Sheet '${sheetName}' chỉ có ${rowCount} dòng (cần tối thiểu 1 dòng tiêu đề + 1 dòng dữ liệu).`
    });
  }

  // 1. Định dạng dòng tiêu đề (Hàng đầu tiên của vùng dữ liệu)
  const headerRange = usedRange.getRow(0);
  const headerFmt = headerRange.getFormat();
  headerFmt.getFill().setColor("#1F2937");
  headerFmt.getFont().setColor("#FFFFFF");
  headerFmt.getFont().setBold(true);
  headerFmt.setHorizontalAlignment(ExcelScript.HorizontalAlignment.center);
  headerFmt.setVerticalAlignment(ExcelScript.VerticalAlignment.center);
  headerFmt.setRowHeight(24);

  // 2. Bật AutoFilter & Cố định dòng tiêu đề
  const autoFilter = sheet.getAutoFilter();
  if (autoFilter.getEnabled()) {
    autoFilter.remove();
  }
  autoFilter.apply(usedRange);
  sheet.getFreezePanes().freezeRows(1);

  // 3. Quét giá trị để tô màu dòng chẵn/lẻ và tô màu trạng thái NG / Warning / OK
  const values = usedRange.getValues();
  const headers = values[0].map((h) => String(h ?? "").trim());
  const statusColIndex = headers.findIndex(
    (h) => h.toLowerCase() === statusColumnHeader.trim().toLowerCase()
  );

  const kwLower = highlightKeyword.trim().toLowerCase();
  let ngCount = 0;
  let okCount = 0;
  let warningCount = 0;

  for (let r = 1; r < rowCount; r++) {
    // Tô nền xen kẽ xám cực nhạt cho dễ đọc
    if (r % 2 === 0) {
      usedRange.getRow(r).getFormat().getFill().setColor("#F9FAFB");
    } else {
      usedRange.getRow(r).getFormat().getFill().clear();
    }

    if (statusColIndex >= 0) {
      const rawCell = String(values[r][statusColIndex] ?? "").trim();
      const cellLower = rawCell.toLowerCase();
      const cellFmt = usedRange.getCell(r, statusColIndex).getFormat();

      if (
        (kwLower && cellLower.includes(kwLower)) ||
        cellLower === "ng" ||
        cellLower.includes("chưa đạt") ||
        cellLower.includes("delay") ||
        cellLower.includes("lỗi")
      ) {
        cellFmt.getFill().setColor("#FEE2E2");
        cellFmt.getFont().setColor("#DC2626");
        cellFmt.getFont().setBold(true);
        ngCount++;
      } else if (
        cellLower.includes("warn") ||
        cellLower.includes("cảnh báo") ||
        cellLower.includes("risk")
      ) {
        cellFmt.getFill().setColor("#FEF3C7");
        cellFmt.getFont().setColor("#D97706");
        cellFmt.getFont().setBold(true);
        warningCount++;
      } else if (
        cellLower === "ok" ||
        cellLower.includes("đạt") ||
        cellLower.includes("pass") ||
        cellLower.includes("done")
      ) {
        cellFmt.getFill().setColor("#DCFCE7");
        cellFmt.getFont().setColor("#16A34A");
        cellFmt.getFont().setBold(false);
        okCount++;
      }
    }
  }

  // 4. Kẻ viền mảnh & căn vừa độ rộng cột/dòng
  for (const side of [
    ExcelScript.BorderIndex.insideHorizontal,
    ExcelScript.BorderIndex.insideVertical,
    ExcelScript.BorderIndex.edgeTop,
    ExcelScript.BorderIndex.edgeBottom,
    ExcelScript.BorderIndex.edgeLeft,
    ExcelScript.BorderIndex.edgeRight
  ]) {
    const b = usedRange.getFormat().getRangeBorder(side);
    b.setStyle(ExcelScript.BorderLineStyle.continuous);
    b.setColor("#D1D5DB");
  }

  usedRange.getFormat().autofitColumns();
  usedRange.getFormat().autofitRows();

  return JSON.stringify({
    ok: true,
    sheetName,
    totalDataRows: rowCount - 1,
    totalColumns: colCount,
    statusColumnFound: statusColIndex >= 0,
    statusColumnHeader: statusColIndex >= 0 ? headers[statusColIndex] : null,
    summary: {
      ngCount,
      warningCount,
      okCount
    },
    message:
      statusColIndex >= 0
        ? `Đã định dạng ${rowCount - 1} dòng trên '${sheetName}'. Phát hiện ${ngCount} NG, ${warningCount} Cảnh báo, ${okCount} OK.`
        : `Đã định dạng ${rowCount - 1} dòng trên '${sheetName}' (không tìm thấy cột '${statusColumnHeader}' để tô màu trạng thái).`
  });
}
