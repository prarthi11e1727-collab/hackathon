// Demo data
const demoData = {
    documents: [
        {
            id: "doc1",
            title: "Introduction to Machine Learning",
            type: "Research Paper",
            content: "Machine learning is a subset of artificial intelligence that enables computers to learn and improve from experience without being explicitly programmed. The field encompasses various algorithms and techniques including supervised learning, unsupervised learning, and reinforcement learning. Supervised learning involves training models on labeled datasets to make predictions on new data. Common supervised learning algorithms include linear regression, decision trees, and neural networks. Unsupervised learning finds hidden patterns in data without labeled examples, using techniques like clustering and dimensionality reduction. Reinforcement learning trains agents to make decisions through trial and error, receiving rewards or penalties for actions.",
            chunks: [
                "Machine learning is a subset of artificial intelligence that enables computers to learn and improve from experience without being explicitly programmed.",
                "The field encompasses various algorithms and techniques including supervised learning, unsupervised learning, and reinforcement learning.",
                "Supervised learning involves training models on labeled datasets to make predictions on new data. Common algorithms include linear regression, decision trees, and neural networks.",
                "Unsupervised learning finds hidden patterns in data without labeled examples, using techniques like clustering and dimensionality reduction.",
                "Reinforcement learning trains agents to make decisions through trial and error, receiving rewards or penalties for actions."
            ]
        },
        {
            id: "doc2",
            title: "RAG System Implementation Guide",
            type: "Technical Documentation",
            content: "Retrieval-Augmented Generation (RAG) systems combine information retrieval with large language model generation to provide accurate, grounded responses. The RAG pipeline consists of several key components: document ingestion, text chunking, embedding generation, vector storage, retrieval, and answer generation. Document ingestion handles various file formats including PDFs, Markdown, and HTML files. Text chunking splits documents into smaller, manageable segments typically 500-1000 tokens with overlap to preserve context. Embedding generation converts text chunks into vector representations using models like OpenAI's text-embedding-ada-002. Vector databases like ChromaDB, Qdrant, or Pinecone store and index these embeddings for fast similarity search. During query time, the system retrieves relevant chunks and feeds them to an LLM for answer generation.",
            chunks: [
                "Retrieval-Augmented Generation (RAG) systems combine information retrieval with large language model generation to provide accurate, grounded responses.",
                "The RAG pipeline consists of several key components: document ingestion, text chunking, embedding generation, vector storage, retrieval, and answer generation.",
                "Document ingestion handles various file formats including PDFs, Markdown, and HTML files.",
                "Text chunking splits documents into smaller, manageable segments typically 500-1000 tokens with overlap to preserve context.",
                "Embedding generation converts text chunks into vector representations using models like OpenAI's text-embedding-ada-002.",
                "Vector databases like ChromaDB, Qdrant, or Pinecone store and index these embeddings for fast similarity search.",
                "During query time, the system retrieves relevant chunks and feeds them to an LLM for answer generation."
            ]
        },
        {
            id: "doc3",
            title: "Employee Handbook - Remote Work Policy",
            type: "Business Document",
            content: "Our company embraces flexible remote work arrangements to support work-life balance and employee productivity. Remote work is available to all full-time employees after completing their probationary period. Employees working remotely must maintain regular communication with their team through daily check-ins and weekly team meetings. Home office requirements include a reliable internet connection with minimum 25 Mbps download speed, a dedicated workspace, and necessary equipment provided by the company. Remote employees are expected to be available during core business hours (9 AM - 3 PM local time) and respond to communications within 4 hours during business days. Performance evaluation for remote workers follows the same criteria as in-office employees, focusing on deliverables and outcomes rather than hours worked.",
            chunks: [
                "Our company embraces flexible remote work arrangements to support work-life balance and employee productivity.",
                "Remote work is available to all full-time employees after completing their probationary period.",
                "Employees working remotely must maintain regular communication through daily check-ins and weekly team meetings.",
                "Home office requirements include reliable internet (minimum 25 Mbps), dedicated workspace, and company-provided equipment.",
                "Remote employees must be available during core business hours (9 AM - 3 PM local time) and respond to communications within 4 hours.",
                "Performance evaluation for remote workers focuses on deliverables and outcomes rather than hours worked."
            ]
        },
        {
            id: "doc4",
            title: "Travel Guide: Exploring Bangalore",
            type: "Travel Guide",
            content: "Bangalore, also known as Bengaluru, is India's Silicon Valley and a vibrant cosmopolitan city. The city offers a perfect blend of traditional culture and modern technology. Popular attractions include the Bangalore Palace, a stunning example of Tudor-style architecture, and Lalbagh Botanical Garden, home to over 1,000 species of plants. The city's food scene is legendary, from authentic South Indian breakfast at MTR to innovative fusion cuisine in Koramangala. Bangalore's pleasant weather year-round makes it ideal for outdoor activities. The best time to visit is between October and February when temperatures are mild. Transportation options include the Bangalore Metro, auto-rickshaws, and ride-sharing services. For shopping enthusiasts, Commercial Street and Brigade Road offer everything from traditional silk sarees to contemporary fashion.",
            chunks: [
                "Bangalore, also known as Bengaluru, is India's Silicon Valley and a vibrant cosmopolitan city offering a blend of traditional culture and modern technology.",
                "Popular attractions include Bangalore Palace (Tudor-style architecture) and Lalbagh Botanical Garden (1,000+ plant species).",
                "The city's food scene ranges from authentic South Indian breakfast at MTR to innovative fusion cuisine in Koramangala.",
                "Bangalore's pleasant weather year-round makes it ideal for outdoor activities, with October-February being the best visiting period.",
                "Transportation options include Bangalore Metro, auto-rickshaws, and ride-sharing services.",
                "Shopping destinations like Commercial Street and Brigade Road offer traditional silk sarees to contemporary fashion."
            ]
        }
    ],
    exampleQuestions: {
        "doc1": [
            "What is machine learning?",
            "What are the main types of machine learning?",
            "How does supervised learning work?",
            "What is the difference between supervised and unsupervised learning?"
        ],
        "doc2": [
            "What are the key components of a RAG system?",
            "How does text chunking work in RAG?",
            "Which vector databases are recommended for RAG?",
            "What happens during the retrieval process?"
        ],
        "doc3": [
            "What are the requirements for remote work?",
            "What are the home office requirements?",
            "What are the core business hours for remote employees?",
            "How is performance evaluated for remote workers?"
        ],
        "doc4": [
            "What are the top attractions in Bangalore?",
            "When is the best time to visit Bangalore?",
            "What transportation options are available?",
            "Where are the best places to shop in Bangalore?"
        ]
    }
};

// Application state
let currentDocument = null;
let chatHistory = [];
let systemStats = {
    totalDocuments: 4,
    totalChunks: 24,
    avgChunkSize: 150,
    embeddingModel: "OpenAI Ada-002",
    lastQueryTime: null,
    retrievedChunks: null,
    avgRelevance: null
};

// DOM elements
let documentList, questionInput, askButton, answerContainer, historyList, questionChips, processingModal, uploadArea, fileInput;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeDOMElements();
    initializeApp();
    setupEventListeners();
    renderDocuments();
    updateSystemStats();
});

function initializeDOMElements() {
    documentList = document.getElementById('documentList');
    questionInput = document.getElementById('questionInput');
    askButton = document.getElementById('askButton');
    answerContainer = document.getElementById('answerContainer');
    historyList = document.getElementById('historyList');
    questionChips = document.getElementById('questionChips');
    processingModal = document.getElementById('processingModal');
    uploadArea = document.getElementById('uploadArea');
    fileInput = document.getElementById('fileInput');
}

function initializeApp() {
    // Set initial state
    currentDocument = demoData.documents[0];
    renderExampleQuestions();
    
    // Ensure modal is hidden initially
    if (processingModal) {
        processingModal.classList.add('hidden');
    }
}

function setupEventListeners() {
    // Question input and ask button
    if (askButton) {
        askButton.addEventListener('click', handleAskQuestion);
    }
    
    if (questionInput) {
        questionInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleAskQuestion();
            }
        });
    }

    // File upload
    if (uploadArea && fileInput) {
        uploadArea.addEventListener('click', () => fileInput.click());
        uploadArea.addEventListener('dragover', handleDragOver);
        uploadArea.addEventListener('dragleave', handleDragLeave);
        uploadArea.addEventListener('drop', handleFileDrop);
        fileInput.addEventListener('change', handleFileSelect);
    }

    // Clear buttons
    const clearDocsBtn = document.getElementById('clearDocuments');
    const clearHistBtn = document.getElementById('clearHistory');
    
    if (clearDocsBtn) clearDocsBtn.addEventListener('click', clearDocuments);
    if (clearHistBtn) clearHistBtn.addEventListener('click', clearHistory);

    // Modal close - multiple ways to close
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-overlay') || e.target.classList.contains('modal')) {
            closeModal();
        }
    });
    
    // Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && processingModal && !processingModal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

function renderDocuments() {
    if (!documentList) return;
    
    documentList.innerHTML = '';
    
    demoData.documents.forEach(doc => {
        const docElement = createDocumentElement(doc);
        documentList.appendChild(docElement);
    });
}

function createDocumentElement(doc) {
    const docDiv = document.createElement('div');
    docDiv.className = `document-item ${currentDocument?.id === doc.id ? 'active' : ''}`;
    docDiv.setAttribute('tabindex', '0');
    docDiv.addEventListener('click', () => selectDocument(doc));
    docDiv.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') selectDocument(doc);
    });

    docDiv.innerHTML = `
        <div class="document-title">${doc.title}</div>
        <div class="document-type">${doc.type}</div>
        <div class="document-meta">
            <span>${doc.chunks.length} chunks</span>
            <span class="chunk-count">${doc.content.length} chars</span>
        </div>
    `;

    return docDiv;
}

function selectDocument(doc) {
    currentDocument = doc;
    renderDocuments();
    renderExampleQuestions();
    
    // Update welcome message if no questions asked yet
    if (chatHistory.length === 0 && answerContainer) {
        answerContainer.innerHTML = `
            <div class="welcome-message">
                <h3>📄 ${doc.title} Selected</h3>
                <p>Now you can ask questions about this document. Try one of the example questions below or type your own!</p>
                <div class="demo-features">
                    <div class="feature-item">
                        <span class="feature-icon">📚</span>
                        <span>${doc.chunks.length} Text Chunks</span>
                    </div>
                    <div class="feature-item">
                        <span class="feature-icon">🎯</span>
                        <span>${doc.type}</span>
                    </div>
                    <div class="feature-item">
                        <span class="feature-icon">⚡</span>
                        <span>Ready to Query</span>
                    </div>
                </div>
            </div>
        `;
    }
}

function renderExampleQuestions() {
    if (!currentDocument || !questionChips) return;
    
    const questions = demoData.exampleQuestions[currentDocument.id] || [];
    questionChips.innerHTML = '';
    
    questions.forEach(question => {
        const chip = document.createElement('button');
        chip.className = 'question-chip';
        chip.textContent = question;
        chip.addEventListener('click', () => {
            if (questionInput) {
                questionInput.value = question;
                questionInput.focus();
            }
        });
        questionChips.appendChild(chip);
    });
}

async function handleAskQuestion() {
    const question = questionInput ? questionInput.value.trim() : '';
    
    if (!question) {
        alert('Please enter a question');
        return;
    }
    
    if (!currentDocument) {
        alert('Please select a document first');
        return;
    }

    // Disable input and show loading state
    setLoadingState(true);
    
    try {
        // Show processing modal with timeout fallback
        showProcessingModal();
        
        // Simulate RAG pipeline
        await simulateRAGPipeline(question);
        
        // Generate and display answer
        const answer = await generateAnswer(question);
        displayAnswer(question, answer);
        
        // Add to history
        addToHistory(question, answer);
        
    } catch (error) {
        console.error('Error processing question:', error);
        alert('An error occurred while processing your question. Please try again.');
    } finally {
        setLoadingState(false);
        closeModal();
        if (questionInput) questionInput.value = '';
    }
}

function setLoadingState(isLoading) {
    if (!askButton) return;
    
    const btnText = askButton.querySelector('.btn-text');
    const btnLoading = askButton.querySelector('.btn-loading');
    
    if (btnText && btnLoading) {
        if (isLoading) {
            btnText.classList.add('hidden');
            btnLoading.classList.remove('hidden');
            askButton.disabled = true;
            if (questionInput) questionInput.disabled = true;
        } else {
            btnText.classList.remove('hidden');
            btnLoading.classList.add('hidden');
            askButton.disabled = false;
            if (questionInput) questionInput.disabled = false;
        }
    }
}

function showProcessingModal() {
    if (!processingModal) return;
    
    processingModal.classList.remove('hidden');
    
    const steps = processingModal.querySelectorAll('.processing-step');
    steps.forEach(step => step.classList.remove('active'));
    
    // Animate through processing steps
    let currentStep = 0;
    const animateStep = () => {
        if (currentStep < steps.length && !processingModal.classList.contains('hidden')) {
            steps[currentStep].classList.add('active');
            currentStep++;
            setTimeout(animateStep, 600);
        }
    };
    
    setTimeout(animateStep, 300);
    
    // Auto-close modal after maximum time to prevent getting stuck
    setTimeout(() => {
        if (!processingModal.classList.contains('hidden')) {
            closeModal();
        }
    }, 5000);
}

function closeModal() {
    if (processingModal) {
        processingModal.classList.add('hidden');
        // Reset processing steps
        const steps = processingModal.querySelectorAll('.processing-step');
        steps.forEach(step => step.classList.remove('active'));
    }
}

async function simulateRAGPipeline(question) {
    const pipeline = document.querySelectorAll('.pipeline-step');
    
    // Reset pipeline
    pipeline.forEach(step => {
        step.classList.remove('active', 'completed');
    });
    
    // Animate through pipeline steps
    for (let i = 4; i < 8; i++) { // Start from query processing
        if (i < pipeline.length) {
            pipeline[i].classList.add('active');
            await new Promise(resolve => setTimeout(resolve, 500));
            pipeline[i].classList.remove('active');
            pipeline[i].classList.add('completed');
        }
    }
    
    // Update performance metrics
    systemStats.lastQueryTime = `${(Math.random() * 0.5 + 0.3).toFixed(2)}s`;
    systemStats.retrievedChunks = Math.floor(Math.random() * 3) + 3;
    systemStats.avgRelevance = (Math.random() * 0.2 + 0.8).toFixed(2);
    updateSystemStats();
    
    // Small delay to show completion
    await new Promise(resolve => setTimeout(resolve, 300));
}

async function generateAnswer(question) {
    // Simulate retrieval and answer generation
    const relevantChunks = getRelevantChunks(question);
    const answer = generateAnswerFromChunks(question, relevantChunks);
    
    return {
        text: answer,
        sources: relevantChunks,
        timestamp: new Date()
    };
}

function getRelevantChunks(question) {
    if (!currentDocument) return [];
    
    // Simple keyword-based relevance (in a real system, this would use embeddings)
    const questionWords = question.toLowerCase().split(' ').filter(word => word.length > 3);
    const chunks = currentDocument.chunks.map((chunk, index) => {
        const chunkWords = chunk.toLowerCase();
        let relevance = 0.5; // Base relevance
        
        questionWords.forEach(word => {
            if (chunkWords.includes(word)) {
                relevance += 0.15;
            }
        });
        
        // Add some randomization and cap at 1.0
        relevance = Math.min(relevance + Math.random() * 0.2, 1.0);
        
        return {
            text: chunk,
            relevance: relevance,
            index: index
        };
    }).sort((a, b) => b.relevance - a.relevance).slice(0, 3);
    
    return chunks;
}

function generateAnswerFromChunks(question, chunks) {
    // Generate contextual answers based on document type and question
    const docTitle = currentDocument.title;
    
    if (chunks.length === 0) {
        return `I don't have specific information to answer that question based on the selected document "${docTitle}".`;
    }
    
    // Simple answer generation based on patterns
    if (question.toLowerCase().includes('what is') || question.toLowerCase().includes('what are')) {
        const relevantInfo = chunks[0].text;
        const additionalInfo = chunks.length > 1 ? ` Additionally, ${chunks[1].text}` : '';
        return `Based on "${docTitle}", ${relevantInfo.toLowerCase()}${additionalInfo}`;
    } else if (question.toLowerCase().includes('how') || question.toLowerCase().includes('process')) {
        const processInfo = chunks.find(c => 
            c.text.toLowerCase().includes('process') || 
            c.text.toLowerCase().includes('step') || 
            c.text.toLowerCase().includes('work')
        ) || chunks[0];
        return `According to "${docTitle}", ${processInfo.text}`;
    } else if (question.toLowerCase().includes('requirement') || question.toLowerCase().includes('need')) {
        const reqInfo = chunks.find(c => 
            c.text.toLowerCase().includes('requirement') || 
            c.text.toLowerCase().includes('must') || 
            c.text.toLowerCase().includes('need')
        ) || chunks[0];
        return `The document "${docTitle}" specifies: ${reqInfo.text}`;
    } else {
        // General answer
        const mainInfo = chunks[0].text;
        const supportingInfo = chunks.length > 1 ? ` Furthermore, ${chunks[1].text}` : '';
        return `Based on "${docTitle}", ${mainInfo}${supportingInfo}`;
    }
}

function displayAnswer(question, answer) {
    if (!answerContainer) return;
    
    answerContainer.innerHTML = `
        <div class="answer-content">
            <div class="answer-text">
                ${answer.text}
            </div>
            <div class="answer-actions">
                <button class="btn btn--sm btn--outline" onclick="copyAnswer(\`${answer.text.replace(/`/g, '\\`')}\`)">
                    📋 Copy Answer
                </button>
                <button class="btn btn--sm btn--outline" onclick="exportQA(\`${question.replace(/`/g, '\\`')}\`, \`${answer.text.replace(/`/g, '\\`')}\`)">
                    💾 Export Q&A
                </button>
            </div>
        </div>
        
        <div class="sources-section">
            <h4>📚 Sources & Citations</h4>
            ${answer.sources.map((source, index) => `
                <div class="source-item">
                    <div class="source-header">
                        <span class="source-title">Chunk ${source.index + 1} from ${currentDocument.title}</span>
                        <span class="relevance-score">${(source.relevance * 100).toFixed(0)}% relevant</span>
                    </div>
                    <div class="source-content">${source.text}</div>
                </div>
            `).join('')}
        </div>
    `;
}

function addToHistory(question, answer) {
    chatHistory.unshift({
        question,
        answer: answer.text,
        document: currentDocument.title,
        timestamp: answer.timestamp
    });
    
    // Keep only last 10 entries
    if (chatHistory.length > 10) {
        chatHistory = chatHistory.slice(0, 10);
    }
    
    renderHistory();
}

function renderHistory() {
    if (!historyList) return;
    
    if (chatHistory.length === 0) {
        historyList.innerHTML = '<p class="history-empty">No questions asked yet. Start by selecting a document and asking a question!</p>';
        return;
    }
    
    historyList.innerHTML = chatHistory.map(item => `
        <div class="history-item">
            <div class="history-question">Q: ${item.question}</div>
            <div class="history-answer">A: ${item.answer.substring(0, 120)}${item.answer.length > 120 ? '...' : ''}</div>
            <div class="history-meta">
                <span>${item.document}</span>
                <span>${formatTimestamp(item.timestamp)}</span>
            </div>
        </div>
    `).join('');
}

function updateSystemStats() {
    const elements = {
        statDocuments: document.getElementById('statDocuments'),
        statChunks: document.getElementById('statChunks'),
        statChunkSize: document.getElementById('statChunkSize'),
        statEmbedding: document.getElementById('statEmbedding'),
        lastQueryTime: document.getElementById('lastQueryTime'),
        retrievedChunks: document.getElementById('retrievedChunks'),
        avgRelevance: document.getElementById('avgRelevance')
    };
    
    if (elements.statDocuments) elements.statDocuments.textContent = systemStats.totalDocuments;
    if (elements.statChunks) elements.statChunks.textContent = systemStats.totalChunks;
    if (elements.statChunkSize) elements.statChunkSize.textContent = `${systemStats.avgChunkSize} tokens`;
    if (elements.statEmbedding) elements.statEmbedding.textContent = systemStats.embeddingModel;
    
    if (systemStats.lastQueryTime && elements.lastQueryTime) {
        elements.lastQueryTime.textContent = systemStats.lastQueryTime;
    }
    if (systemStats.retrievedChunks && elements.retrievedChunks) {
        elements.retrievedChunks.textContent = systemStats.retrievedChunks;
    }
    if (systemStats.avgRelevance && elements.avgRelevance) {
        elements.avgRelevance.textContent = systemStats.avgRelevance;
    }
}

// File upload handlers
function handleDragOver(e) {
    e.preventDefault();
    if (uploadArea) uploadArea.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.preventDefault();
    if (uploadArea) uploadArea.classList.remove('drag-over');
}

function handleFileDrop(e) {
    e.preventDefault();
    if (uploadArea) uploadArea.classList.remove('drag-over');
    const files = e.dataTransfer.files;
    processFiles(files);
}

function handleFileSelect(e) {
    const files = e.target.files;
    processFiles(files);
}

async function processFiles(files) {
    for (let file of files) {
        await simulateFileProcessing(file);
    }
}

async function simulateFileProcessing(file) {
    // Create a new document entry
    const newDoc = {
        id: `doc${Date.now()}`,
        title: file.name.replace(/\.[^/.]+$/, ""),
        type: getDocumentType(file.name),
        content: `This is simulated content for ${file.name}. In a real implementation, the file would be parsed and processed.`,
        chunks: [
            `Simulated chunk 1 from ${file.name}: This contains the main concepts and introduction.`,
            `Simulated chunk 2 from ${file.name}: This covers detailed explanations and examples.`,
            `Simulated chunk 3 from ${file.name}: This includes conclusions and final thoughts.`
        ]
    };
    
    // Add to demo data
    demoData.documents.push(newDoc);
    demoData.exampleQuestions[newDoc.id] = [
        `What is this document about?`,
        `Can you summarize the main content?`,
        `What are the key points covered?`,
        `What conclusions are drawn?`
    ];
    
    // Update stats
    systemStats.totalDocuments++;
    systemStats.totalChunks += newDoc.chunks.length;
    
    // Re-render
    renderDocuments();
    updateSystemStats();
    
    // Show success message
    alert(`Successfully processed ${file.name}!`);
}

function getDocumentType(filename) {
    const ext = filename.split('.').pop().toLowerCase();
    switch (ext) {
        case 'pdf': return 'PDF Document';
        case 'md': return 'Markdown Document';
        case 'txt': return 'Text Document';
        default: return 'Document';
    }
}

// Utility functions
function copyAnswer(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Answer copied to clipboard!');
        }).catch(() => {
            alert('Failed to copy answer');
        });
    } else {
        alert('Clipboard not supported in this browser');
    }
}

function exportQA(question, answer) {
    const data = {
        question,
        answer,
        document: currentDocument.title,
        timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qa-export-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function clearDocuments() {
    if (confirm('Are you sure you want to clear all documents? This will reset to demo documents.')) {
        // Reset to original demo documents
        demoData.documents = demoData.documents.slice(0, 4);
        systemStats.totalDocuments = 4;
        systemStats.totalChunks = 24;
        
        currentDocument = demoData.documents[0];
        renderDocuments();
        renderExampleQuestions();
        updateSystemStats();
        
        // Reset answer area if needed
        if (answerContainer) {
            answerContainer.innerHTML = `
                <div class="welcome-message">
                    <h3>📄 ${currentDocument.title} Selected</h3>
                    <p>Now you can ask questions about this document. Try one of the example questions below or type your own!</p>
                    <div class="demo-features">
                        <div class="feature-item">
                            <span class="feature-icon">📚</span>
                            <span>${currentDocument.chunks.length} Text Chunks</span>
                        </div>
                        <div class="feature-item">
                            <span class="feature-icon">🎯</span>
                            <span>${currentDocument.type}</span>
                        </div>
                        <div class="feature-item">
                            <span class="feature-icon">⚡</span>
                            <span>Ready to Query</span>
                        </div>
                    </div>
                </div>
            `;
        }
    }
}

function clearHistory() {
    if (confirm('Are you sure you want to clear the chat history?')) {
        chatHistory = [];
        renderHistory();
    }
}

function formatTimestamp(timestamp) {
    return new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    }).format(timestamp);
}