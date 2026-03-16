import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

export function exportPDF(
  title: string,
  subtitle: string,
  columns: string[],
  rows: (string | number)[][]
) {
  const doc = new jsPDF();

  // Header bar
  doc.setFillColor(30, 58, 138); // navy-blue
  doc.rect(0, 0, 210, 22, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Skydo Meetup', 14, 10);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('Academic Collaboration Platform', 14, 17);

  // Title
  doc.setTextColor(30, 58, 138);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(title, 14, 34);

  doc.setTextColor(100, 116, 139);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(subtitle, 14, 41);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 47);

  autoTable(doc, {
    startY: 54,
    head: [columns],
    body: rows,
    headStyles: {
      fillColor: [30, 58, 138],
      textColor: 255,
      fontStyle: 'bold',
      fontSize: 9,
    },
    bodyStyles: { fontSize: 9 },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    styles: { cellPadding: 4, lineColor: [226, 232, 240], lineWidth: 0.1 },
    margin: { left: 14, right: 14 },
  });

  // Footer
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Page ${i} of ${pageCount}  •  Skydo Meetup  •  Confidential`,
      14,
      doc.internal.pageSize.height - 8
    );
  }

  doc.save(`${title.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.pdf`);
}

export function exportExcel(
  filename: string,
  sheetName: string,
  columns: string[],
  rows: (string | number)[][]
) {
  const wb = XLSX.utils.book_new();
  const wsData = [columns, ...rows];
  const ws = XLSX.utils.aoa_to_sheet(wsData);

  // Column widths
  ws['!cols'] = columns.map(() => ({ wch: 22 }));

  // Header row style (xlsx-style not available in community xlsx, so we just set bold via cell format)
  columns.forEach((_, colIdx) => {
    const cellRef = XLSX.utils.encode_cell({ r: 0, c: colIdx });
    if (ws[cellRef]) {
      ws[cellRef].s = {
        font: { bold: true, color: { rgb: 'FFFFFF' } },
        fill: { fgColor: { rgb: '1E3A8A' } },
        alignment: { horizontal: 'center' },
      };
    }
  });

  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  XLSX.writeFile(wb, `${filename}_${new Date().toISOString().slice(0, 10)}.xlsx`);
}
