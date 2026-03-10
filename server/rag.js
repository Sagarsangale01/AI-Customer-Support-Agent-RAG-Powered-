const { PDFLoader } = require("@langchain/community/document_loaders/fs/pdf");
const { RecursiveCharacterTextSplitter } = require("@langchain/textsplitters");
const { OpenAIEmbeddings, ChatOpenAI } = require("@langchain/openai");
const { MemoryVectorStore } = require("langchain/vectorstores/memory");
const { createRetrievalChain } = require("langchain/chains/retrieval");
const { createStuffDocumentsChain } = require("langchain/chains/combine_documents");
const { ChatPromptTemplate } = require("@langchain/core/prompts");

let vectorStore = null;

async function processDocument(filePath) {
    try {
        const loader = new PDFLoader(filePath);
        const docs = await loader.load();

        const textSplitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200,
        });

        const splits = await textSplitter.splitDocuments(docs);

        const embeddings = new OpenAIEmbeddings({
            openAIApiKey: process.env.OPENAI_API_KEY,
        });

        if (!vectorStore) {
            vectorStore = await MemoryVectorStore.fromDocuments(splits, embeddings);
        } else {
            await vectorStore.addDocuments(splits);
        }

        return { success: true, chunks: splits.length };
    } catch (error) {
        console.error("Error processing document:", error);
        throw error;
    }
}

async function getAnswer(query, history = []) {
    if (!vectorStore) {
        return "Please upload some documents first so I can learn about your company.";
    }

    try {
        const llm = new ChatOpenAI({
            modelName: "gpt-4o",
            temperature: 0,
            openAIApiKey: process.env.OPENAI_API_KEY,
        });

        const prompt = ChatPromptTemplate.fromMessages([
            ["system", "You are a helpful AI customer support agent. Use the following context to answer the user's question. If you don't know the answer based on the context, say that you don't know. Context: {context}"],
            ["human", "{input}"],
        ]);

        const combineDocsChain = await createStuffDocumentsChain({
            llm,
            prompt,
        });

        const retrievalChain = await createRetrievalChain({
            retriever: vectorStore.asRetriever(),
            combineDocsChain,
        });

        const response = await retrievalChain.invoke({
            input: query,
        });

        return response.answer;
    } catch (error) {
        console.error("Error getting answer:", error);
        throw error;
    }
}

module.exports = { processDocument, getAnswer };
