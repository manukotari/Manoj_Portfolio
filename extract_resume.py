import pdfplumber

pdf_path = r'c:\Users\manoj\Desktop\MY PORTFOLIO\Manoj Portofolio\src\components\Source\Manoj Kumar V SE CV.pdf'

with pdfplumber.open(pdf_path) as pdf:
    text = ''.join([page.extract_text() for page in pdf.pages])
    print(text)
