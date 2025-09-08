
import streamlit as st
import tempfile
import os
from pathlib import Path

class RAGInterface:
    """Streamlit interface for RAG system"""

    def __init__(self, rag_system: RAGSystem, vector_db: VectorDatabase, 
                 doc_processor: DocumentProcessor, chunker: TextChunker):
        self.rag_system = rag_system
        self.vector_db = vector_db
        self.doc_processor = doc_processor
        self.chunker = chunker

    def render_ui(self):
        st.set_page_config(
            page_title="Document Q&A System",
            page_icon="📚",
            layout="wide"
        )

        st.title("🤖 Intelligent Document Q&A System")
        st.markdown("Upload documents and ask questions to get AI-powered answers!")

        # Sidebar for document upload
        with st.sidebar:
            st.header("📁 Document Management")

            uploaded_files = st.file_uploader(
                "Choose files",
                type=['pdf', 'txt', 'md'],
                accept_multiple_files=True
            )

            if uploaded_files:
                if st.button("Process Documents"):
                    self.process_uploaded_files(uploaded_files)

        # Main content area
        col1, col2 = st.columns([2, 1])

        with col1:
            st.header("💬 Ask a Question")

            question = st.text_input(
                "Enter your question:",
                placeholder="What is the main topic of the document?",
                key="question_input"
            )

            if st.button("Get Answer", type="primary") and question:
                self.handle_question(question)

        with col2:
            st.header("📊 System Info")
            st.info("Documents processed: 0")
            st.info("Vector chunks: 0")

    def process_uploaded_files(self, uploaded_files):
        """Process uploaded files and add to vector database"""
        with st.spinner("Processing documents..."):
            for uploaded_file in uploaded_files:
                # Save uploaded file temporarily
                with tempfile.NamedTemporaryFile(delete=False, suffix=f".{uploaded_file.name.split('.')[-1]}") as tmp_file:
                    tmp_file.write(uploaded_file.getbuffer())
                    tmp_path = tmp_file.name

                try:
                    # Process document
                    doc_data = self.doc_processor.process_document(tmp_path)

                    # Chunk text
                    chunks = self.chunker.recursive_chunk(
                        doc_data['text'],
                        metadata={'filename': doc_data['filename']}
                    )

                    # Add to vector database
                    self.vector_db.add_documents(chunks)

                    st.success(f"✅ Processed {doc_data['filename']}")

                except Exception as e:
                    st.error(f"❌ Error processing {uploaded_file.name}: {str(e)}")

                finally:
                    # Clean up temporary file
                    os.unlink(tmp_path)

    def handle_question(self, question):
        """Handle user question and display results"""
        try:
            with st.spinner("Searching and generating answer..."):
                result = self.rag_system.process_query(question, self.vector_db)

            st.subheader("🎯 Answer")
            st.write(result['answer'])

            # Show source documents
            with st.expander("📖 Source Documents"):
                for i, doc in enumerate(result['source_documents']):
                    st.markdown(f"**Source {i+1}:**")
                    st.text(doc[:300] + "..." if len(doc) > 300 else doc)
                    st.markdown("---")

        except Exception as e:
            st.error(f"❌ Error: {str(e)}")

# Main application
def main():
    # Initialize components
    if 'openai_api_key' not in st.session_state:
        st.session_state.openai_api_key = st.sidebar.text_input("OpenAI API Key", type="password")

    if st.session_state.openai_api_key:
        doc_processor = DocumentProcessor()
        chunker = TextChunker()
        vector_db = VectorDatabase(openai_api_key=st.session_state.openai_api_key)
        rag_system = RAGSystem(openai_api_key=st.session_state.openai_api_key)

        interface = RAGInterface(rag_system, vector_db, doc_processor, chunker)
        interface.render_ui()
    else:
        st.warning("Please enter your OpenAI API key in the sidebar.")

if __name__ == "__main__":
    main()
