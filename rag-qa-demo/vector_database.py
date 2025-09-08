
import chromadb
from chromadb.config import Settings
import openai
from typing import List, Dict, Optional
import numpy as np

class VectorDatabase:
    """Vector database manager using ChromaDB"""

    def __init__(self, collection_name: str = "documents", openai_api_key: str = None):
        self.client = chromadb.Client(Settings(
            chroma_db_impl="duckdb+parquet",
            persist_directory="./chroma_db"
        ))
        self.collection_name = collection_name
        self.collection = self.client.get_or_create_collection(name=collection_name)
        self.openai_api_key = openai_api_key
        if openai_api_key:
            openai.api_key = openai_api_key

    def generate_embeddings(self, texts: List[str]) -> List[List[float]]:
        """Generate embeddings using OpenAI API"""
        if not self.openai_api_key:
            raise ValueError("OpenAI API key required for embeddings")

        response = openai.Embedding.create(
            model="text-embedding-ada-002",
            input=texts
        )

        return [item['embedding'] for item in response['data']]

    def add_documents(self, chunks: List[Dict]):
        """Add document chunks to vector database"""
        texts = [chunk['content'] for chunk in chunks]
        embeddings = self.generate_embeddings(texts)

        ids = [f"chunk_{i}" for i in range(len(chunks))]
        metadatas = [chunk.get('metadata', {}) for chunk in chunks]

        self.collection.add(
            embeddings=embeddings,
            documents=texts,
            metadatas=metadatas,
            ids=ids
        )

    def search(self, query: str, n_results: int = 5) -> Dict:
        """Search for relevant documents"""
        query_embedding = self.generate_embeddings([query])[0]

        results = self.collection.query(
            query_embeddings=[query_embedding],
            n_results=n_results
        )

        return {
            'documents': results['documents'][0],
            'metadatas': results['metadatas'][0],
            'distances': results['distances'][0]
        }
