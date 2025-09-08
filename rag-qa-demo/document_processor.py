
import fitz  # PyMuPDF
import os
from typing import List, Dict
from pathlib import Path

class DocumentProcessor:
    """Handle document parsing for various formats"""

    def __init__(self):
        self.supported_formats = ['.pdf', '.txt', '.md', '.docx']

    def extract_text_from_pdf(self, pdf_path: str) -> str:
        """Extract text from PDF using PyMuPDF"""
        try:
            doc = fitz.open(pdf_path)
            text = ""
            for page in doc:
                text += page.get_text()
            doc.close()
            return text
        except Exception as e:
            raise Exception(f"Error processing PDF: {str(e)}")

    def extract_text_from_markdown(self, md_path: str) -> str:
        """Extract text from Markdown files"""
        with open(md_path, 'r', encoding='utf-8') as file:
            return file.read()

    def process_document(self, file_path: str) -> Dict:
        """Main method to process any supported document"""
        file_ext = Path(file_path).suffix.lower()

        if file_ext == '.pdf':
            text = self.extract_text_from_pdf(file_path)
        elif file_ext in ['.md', '.txt']:
            text = self.extract_text_from_markdown(file_path)
        else:
            raise ValueError(f"Unsupported file format: {file_ext}")

        return {
            'filename': Path(file_path).name,
            'text': text,
            'format': file_ext,
            'char_count': len(text)
        }
