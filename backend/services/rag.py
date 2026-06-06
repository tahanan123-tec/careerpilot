import chromadb
from chromadb.config import Settings
import os

class RAGService:
    def __init__(self):
        """Initialize ChromaDB with persistence"""
        self.client = chromadb.Client(Settings(
            persist_directory="./chroma_db",
            anonymized_telemetry=False
        ))
        self.collection_name = "cv_chunks"
        
    def get_or_create_collection(self):
        """Get or create the CV chunks collection"""
        return self.client.get_or_create_collection(name=self.collection_name)
    
    def add_cv_chunks(self, chunks: list, metadatas: list, embeddings: list, user_id: int = 1):
        """Add CV chunks to ChromaDB"""
        collection = self.get_or_create_collection()
        ids = [f"user_{user_id}_chunk_{i}" for i in range(len(chunks))]
        collection.add(
            documents=chunks,
            metadatas=metadatas,
            embeddings=embeddings,
            ids=ids
        )
    
    def query_cv_context(self, query: str, n_results: int = 5, user_id: int = 1):
        """Query ChromaDB for relevant CV context"""
        collection = self.get_or_create_collection()
        try:
            results = collection.query(
                query_texts=[query],
                n_results=n_results,
                where={"user_id": user_id}
            )
            return results
        except Exception as e:
            print(f"RAG query error: {e}")
            return {"documents": [[]], "metadatas": [[]]}
    
    def delete_user_cv(self, user_id: int = 1):
        """Delete all CV chunks for a user"""
        collection = self.get_or_create_collection()
        try:
            # Get all IDs for this user
            results = collection.get(where={"user_id": user_id})
            if results and results.get("ids"):
                collection.delete(ids=results["ids"])
        except Exception as e:
            print(f"RAG delete error: {e}")
