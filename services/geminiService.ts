
import { GoogleGenAI, Type } from "@google/genai";
import { Occurrence } from '../types';

// IMPORTANT: This key is managed externally and securely provided in the execution environment.
// Do not hardcode or expose it in the frontend code.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateLegalReport = async (occurrence: Occurrence, studentHistory: Occurrence[]): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API Key for Gemini not configured.");
  }
  
  const historyText = studentHistory.map(h => `- ${h.date}: ${h.title} (Prioridade: ${h.priority})`).join('\n');

  const prompt = `
    Você é um assistente jurídico especializado em direito educacional e está gerando um relatório técnico para o Sistema Integrado de Acompanhamento Educacional (SIAE).
    O relatório deve ser baseado estritamente nos fatos apresentados, sem adicionar informações ou suposições.

    **DADOS DO CASO:**
    - **Ocorrência Principal:**
      - **Título:** ${occurrence.title}
      - **Aluno Envolvido:** ${occurrence.studentInvolved}
      - **Turma:** ${occurrence.class}
      - **Data:** ${occurrence.date}
      - **Descrição dos Fatos:** ${occurrence.description}
      - **Prioridade:** ${occurrence.priority}
    - **Histórico Pregresso do Aluno:**
      ${historyText || "Nenhum histórico de ocorrências registrado."}

    **ESTRUTURA DO RELATÓRIO (gere em formato JSON):**
    Com base nos dados fornecidos, gere um relatório técnico com a seguinte estrutura JSON:
    1.  **resumoFactual:** Um resumo conciso e objetivo dos fatos da ocorrência principal.
    2.  **analiseRiscoJuridico:** Uma análise preliminar dos possíveis riscos jurídicos para a instituição, considerando a natureza da ocorrência e o histórico. Classifique o risco como 'Baixo', 'Moderado' ou 'Alto'.
    3.  **recomendacoes:** Ações pedagógicas e/ou administrativas recomendadas para a escola (ex: reunião com responsáveis, encaminhamento para psicologia, plano de intervenção).
    4.  **sugestaoComunicacao:** Uma sugestão de texto formal e neutro para comunicar os fatos aos pais ou responsáveis do aluno.

    Responda APENAS com o objeto JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            resumoFactual: { type: Type.STRING },
            analiseRiscoJuridico: { type: Type.STRING },
            recomendacoes: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
            },
            sugestaoComunicacao: { type: Type.STRING },
          },
          required: ["resumoFactual", "analiseRiscoJuridico", "recomendacoes", "sugestaoComunicacao"],
        },
      },
    });
    
    return response.text;

  } catch (error) {
    console.error("Error generating legal report with Gemini:", error);
    throw new Error("Falha ao gerar o relatório de IA. Verifique o console para mais detalhes.");
  }
};
