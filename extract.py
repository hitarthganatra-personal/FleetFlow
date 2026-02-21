import zipfile
import xml.etree.ElementTree as ET

doc = zipfile.ZipFile('e:/Odoo-26/FleetFlow_PRD.docx')
xml_content = doc.read('word/document.xml')
doc.close()
tree = ET.XML(xml_content)
WORD_NAMESPACE = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
PARA = WORD_NAMESPACE + 'p'
TEXT = WORD_NAMESPACE + 't'

with open('prd_extract.txt', 'w', encoding='utf-8') as f:
    for paragraph in tree.iter(PARA):
        texts = [node.text for node in paragraph.iter(TEXT) if node.text]
        if texts:
            f.write(''.join(texts) + '\n')
