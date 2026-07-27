export const GOOGLE_APPS_SCRIPT_CODE = `/**
 * Google Apps Script (Code.gs) - Sistem Keuangan MTQ Darul Abidin
 * Otomatisasi Kirim Kwitansi & Laporan via WhatsApp Web / Fonnte / Gateway
 */

function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('🟢 MTQ Darul Abidin')
    .addItem('📲 Kirim Kwitansi Baris Terpilih', 'kirimKwitansiBarisAktif')
    .addItem('📊 Generate Laporan Keuangan Bulanan', 'generateLaporanBulanan')
    .addSeparator()
    .addItem('⚙️ Pengaturan WA Gateway', 'bukaPengaturanGateway')
    .addToUi();
}

/**
 * Mengirim pesan WhatsApp Kwitansi untuk baris yang sedang dipilih di sheet 'Input_Penerimaan'
 */
function kirimKwitansiBarisAktif() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const row = sheet.getActiveRange().getRow();
  
  if (sheet.getName() !== "Input_Penerimaan" || row < 2) {
    SpreadsheetApp.getUi().alert("⚠️ Silakan pilih baris transaksi di sheet 'Input_Penerimaan'.");
    return;
  }
  
  const data = sheet.getRange(row, 1, 1, 9).getValues()[0];
  const noKwitansi = data[0];
  const tanggal = Utilities.formatDate(new Date(data[1]), "Asia/Jakarta", "dd MMMM yyyy");
  const nis = data[2];
  const namaSantri = data[3];
  const kategori = data[4];
  const jumlah = "Rp " + Number(data[5]).toLocaleString("id-ID");
  const metode = data[6];
  const noHp = data[7];
  const catatan = data[8] || "-";

  if (!noHp) {
    SpreadsheetApp.getUi().alert("❌ Nomor HP Orang Tua/Wali tidak ditemukan!");
    return;
  }

  // Format Nomor HP ke 62
  let formattedHp = String(noHp).replace(/\\D/g, '');
  if (formattedHp.startsWith('0')) {
    formattedHp = '62' + formattedHp.substring(1);
  }

  // Pesan WhatsApp
  const pesan = \`*KWITANSI PEMBAYARAN DIGITAL*\\n\` +
    \`*MTQ DARUL ABIDIN*\\n\` +
    \`----------------------------------------\\n\` +
    \`No. Kwitansi : *\` + noKwitansi + \`*\\n\` +
    \`Tanggal      : \` + tanggal + \`\\n\\n\` +
    \`*DATA SANTRI:*\\n\` +
    \`• NIS        : \` + nis + \`\\n\` +
    \`• Nama Santri: *\` + namaSantri + \`*\\n\\n\` +
    \`*RINCIAN PEMBAYARAN:*\\n\` +
    \`• Kategori   : *\` + kategori + \`*\\n\` +
    \`• Jumlah     : *\` + jumlah + \`*\\n\` +
    \`• Metode     : \` + metode + \`\\n\` +
    \`• Catatan    : \` + catatan + \`\\n\\n\` +
    \`----------------------------------------\\n\` +
    \`*STATUS: LUNAS / TERVERIFIKASI*\\n\` +
    \`_Jazakumullah Khairan Katsiran._ 🤲\`;

  // Buat URL WhatsApp
  const urlWA = "https://wa.me/" + formattedHp + "?text=" + encodeURIComponent(pesan);
  
  const htmlOutput = HtmlService.createHtmlOutput(
    '<script>window.open("' + urlWA + '", "_blank");google.script.host.close();</script>'
  ).setWidth(300).setHeight(100);
  
  SpreadsheetApp.getUi().showModalDialog(htmlOutput, 'Membuka WhatsApp...');
}
`;

export const EXCEL_VBA_CODE = `' =============================================================
' VBA Macro Module1.bas - Aplikasi Keuangan MTQ Darul Abidin
' Buka WhatsApp Web & Kirim Kwitansi Otomatis dari Excel
' =============================================================

Sub KirimKwitansiWA()
    Dim ws As Worksheet
    Set ws = ActiveSheet
    
    If ws.Name <> "Input_Penerimaan" Then
        MsgBox "Silakan jalankan makro ini di sheet 'Input_Penerimaan'", vbExclamation, "MTQ Darul Abidin"
        Exit Sub
    End If
    
    Dim row As Long
    row = ActiveCell.row
    
    If row < 2 Or IsEmpty(ws.Cells(row, 1)) Then
        MsgBox "Pilih baris data transaksi penerimaan yang valid!", vbCritical, "Perhatian"
        Exit Sub
    End If
    
    Dim noKwitansi As String, tgl As String, nis As String, nama As String
    Dim kategori As String, nominal As String, noHp As String, catatan As String
    
    noKwitansi = ws.Cells(row, 1).Value
    tgl = Format(ws.Cells(row, 2).Value, "dd mmmm yyyy")
    nis = ws.Cells(row, 3).Value
    nama = ws.Cells(row, 4).Value
    kategori = ws.Cells(row, 5).Value
    nominal = "Rp " & Format(ws.Cells(row, 6).Value, "#,##0")
    noHp = CStr(ws.Cells(row, 8).Value)
    catatan = ws.Cells(row, 9).Value
    
    ' Format HP
    noHp = Replace(noHp, "-", "")
    noHp = Replace(noHp, " ", "")
    If Left(noHp, 1) = "0" Then
        noHp = "62" & Mid(noHp, 2)
    End If
    
    Dim msg As String
    msg = "*KWITANSI PEMBAYARAN DIGITAL*" & vbCrLf & _
          "*MTQ DARUL ABIDIN*" & vbCrLf & _
          "----------------------------------------" & vbCrLf & _
          "No. Kwitansi : *" & noKwitansi & "*" & vbCrLf & _
          "Tanggal      : " & tgl & vbCrLf & vbCrLf & _
          "*DATA SANTRI:*" & vbCrLf & _
          "• NIS        : " & nis & vbCrLf & _
          "• Nama Santri: *" & nama & "*" & vbCrLf & vbCrLf & _
          "*RINCIAN PEMBAYARAN:*" & vbCrLf & _
          "• Kategori   : *" & kategori & "*" & vbCrLf & _
          "• Jumlah     : *" & nominal & "*" & vbCrLf & _
          "• Catatan    : " & catatan & vbCrLf & _
          "----------------------------------------" & vbCrLf & _
          "*STATUS: LUNAS / TERVERIFIKASI*" & vbCrLf & _
          "_Jazakumullah Khairan Katsiran._ 🤲"
          
    Dim waUrl As String
    waUrl = "https://wa.me/" & noHp & "?text=" & WorksheetFunction.EncodeURL(msg)
    
    ' Buka di browser default
    CreateObject("Shell.Application").Open waUrl
End Sub
`;

export const FORMULA_REFERENCE = [
  {
    kategori: 'Formula Excel/Sheets WhatsApp Link',
    deskripsi: 'Membuat tombol link WhatsApp otomatis di baris tabel penerimaan',
    formula: `=HYPERLINK("https://wa.me/"&IF(LEFT(H2,1)="0","62"&MID(H2,2,LEN(H2)),H2)&"?text="&ENCODEURL("*KWITANSI PEMBAYARAN MTQ DARUL ABIDIN*"&CHAR(10)&"No: "&A2&CHAR(10)&"Nama: "&D2&CHAR(10)&"Item: "&E2&CHAR(10)&"Jumlah: Rp "&TEXT(F2,"#,##0")), "📲 Kirim WA")`,
  },
  {
    kategori: 'Rekap Pendapatan Per Kategori (SUMIFS)',
    deskripsi: 'Menghitung total pendapatan per kategori (e.g., SPP Bulanan, Wakaf, dll)',
    formula: `=SUMIFS(Input_Penerimaan!F:F, Input_Penerimaan!E:E, "SPP Bulanan")`,
  },
  {
    kategori: 'Rekap Pendapatan Bulan & Tahun Tertentu',
    deskripsi: 'Menghitung total penerimaan SPP pada bulan Januari 2026',
    formula: `=SUMIFS(Input_Penerimaan!F:F, Input_Penerimaan!E:E, "SPP Bulanan", Input_Penerimaan!B:B, ">=2026-01-01", Input_Penerimaan!B:B, "<=2026-01-31")`,
  },
  {
    kategori: 'Rekap Pengeluaran Kas MTQ vs Kas Donatur',
    deskripsi: 'Menghitung total pengeluaran khusus dari Kas MTQ',
    formula: `=SUMIFS(Input_Pengeluaran!E:E, Input_Pengeluaran!C:C, "Kas MTQ")`,
  },
  {
    kategori: 'Kartu Kendali Santri (Total Pembayaran 1 Santri)',
    deskripsi: 'Menghitung total pembayaran kategori tertentu untuk NIS tertentu',
    formula: `=SUMIFS(Input_Penerimaan!F:F, Input_Penerimaan!C:C, C4, Input_Penerimaan!E:E, "SPP Bulanan")`,
  },
  {
    kategori: 'Google Sheets Query Laporan Bulanan (QUERY)',
    deskripsi: 'Menampilkan rekap penerimaan bulanan otomatis menggunakan QUERY',
    formula: `=QUERY(Input_Penerimaan!A:I, "SELECT E, SUM(F) WHERE B >= date '2026-01-01' AND B <= date '2026-01-31' GROUP BY E LABEL SUM(F) 'Total (Rp)' FORMAT SUM(F) 'Rp #,##0'", 1)`,
  }
];
