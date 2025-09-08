
from langchain.text_splitter import RecursiveCharacterTextSplitter
from typing import List, Dict
import re

class TextChunker:
    """Advanced text chunking with multiple strategies"""

    def __init__(self, chunk_size: int = 1000, chunk_overlap: int = 200):
        self.chunk_size = chunk_size
        self.chunk_overlap = chunk_overlap
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=chunk_size,
            chunk_overlap=chunk_overlap,
            separators=["\n\n", "\n", ". ", " ", ""]
        )

    def recursive_chunk(self, text: str, metadata: Dict = None) -> List[Dict]:
        """Split text using recursive character splitting"""
        chunks = self.text_splitter.split_text(text)

        result = []
        for i, chunk in enumerate(chunks):
            chunk_data = {
                'content': chunk,
                'chunk_id': i,
                'chunk_size': len(chunk),
                'metadata': metadata or {}
            }
            result.append(chunk_data)

        return result

    def semantic_chunk(self, text: str, metadata: Dict = None) -> List[Dict]:
        """Split text based on semantic boundaries (paragraphs, sections)"""
        # Split by double newlines (paragraphs)
        paragraphs = text.split('\n\n')

        chunks = []
        current_chunk = ""
        chunk_id = 0

        for paragraph in paragraphs:
            # Check if adding this paragraph exceeds chunk size
            if len(current_chunk + paragraph) > self.chunk_size and current_chunk:
                # Save current chunk
                chunks.append({
                    'content': current_chunk.strip(),
                    'chunk_id': chunk_id,
                    'chunk_size': len(current_chunk),
                    'metadata': metadata or {}
                })
                chunk_id += 1
                current_chunk = paragraph
            else:
                current_chunk += "\n\n" + paragraph if current_chunk else paragraph

        # Add final chunk
        if current_chunk:
            chunks.append({
                'content': current_chunk.strip(),
                'chunk_id': chunk_id,
                'chunk_size': len(current_chunk),
                'metadata': metadata or {}
            })

        return chunks
