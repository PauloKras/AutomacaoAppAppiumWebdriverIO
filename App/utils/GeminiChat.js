import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({}); // Usa a variável de ambiente GEMINI_API_KEY automaticamente

export class GeminiSlidingWindowChat {
  constructor(systemInstruction = "Você é um assistente prestativo.", maxMessages = 10) {
    this.systemInstruction = systemInstruction;
    this.maxMessages = maxMessages;
    this.history = [];
  }

  async sendMessage(userMessage) {
    // 1. Adiciona a nova mensagem ao histórico
    this.history.push({ role: "user", parts: [{ text: userMessage }] });

    // 2. Aplica a janela deslizante (pega só as últimas N mensagens)
    const windowedHistory = this.history.slice(-this.maxMessages);

    // 3. Faz a requisição enviando apenas a janela
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: windowedHistory,
      config: {
        systemInstruction: this.systemInstruction,
        temperature: 0.7,
      },
    });

    // 4. Salva a resposta no histórico
    this.history.push({ role: "model", parts: [{ text: response.text }] });

    return response.text;
  }
}