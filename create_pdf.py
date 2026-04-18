from fpdf import FPDF

pdf = FPDF()

# Halaman 1
pdf.add_page()
pdf.set_font("Helvetica", "B", 20)
pdf.cell(0, 15, "KOMIK DUMMY PLACEHOLDER")

# Halaman 2
pdf.add_page()
pdf.set_font("Helvetica", "", 12)
pdf.cell(0, 10, "Halaman 2 - File placeholder untuk komik Anda")

# Halaman 3
pdf.add_page()
pdf.cell(0, 10, "Halaman 3 - Ganti dengan komik Anda sendiri")

pdf.output("comic.pdf")
print("comic.pdf berhasil dibuat!")
