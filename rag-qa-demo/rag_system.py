
from langchain.llms import OpenAI
from langchain.prompts import PromptTemplate
from langchain.chains import LLMChain
from typing import List, Dict

class RAGSystem:
    """Complete RAG implementation"""

    def __init__(self, openai_api_key: str, model_name: str = "gpt-3.5-turbo"):
        self.llm = OpenAI(
            openai_api_key=openai_api_key,
            model_name=model_name,
            temperature=0.1
        )

        self.prompt_template = PromptTemplate(
            input_variables=["context", "question"],
            template="""
            You are a helpful assistant that answers questions based on the provided context.

            Context:
            {context}

            Question: {question}

            Please provide a detailed answer based on the context above. If the context doesn't 
            contain enough information to answer the question, please say so.

            Answer:
            """
        )

        self.qa_chain = LLMChain(
            llm=self.llm,
            prompt=self.prompt_template
        )

    def generate_answer(self, question: str, relevant_docs: List[str]) -> str:
        """Generate answer using retrieved context"""
        context = "\n\n".join(relevant_docs)

        response = self.qa_chain.run(
            context=context,
            question=question
        )

        return response.strip()

    def process_query(self, question: str, vector_db: VectorDatabase, n_docs: int = 3) -> Dict:
        """Complete RAG pipeline: retrieve and generate"""
        # Retrieve relevant documents
        search_results = vector_db.search(question, n_results=n_docs)
        relevant_docs = search_results['documents']

        # Generate answer
        answer = self.generate_answer(question, relevant_docs)

        return {
            'question': question,
            'answer': answer,
            'source_documents': relevant_docs,
            'relevance_scores': search_results['distances']
        }
