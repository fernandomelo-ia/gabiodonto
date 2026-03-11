import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, CheckCircle2, Stethoscope, ClipboardList, Clock, MessageCircle, User, Activity, FileText, Printer, Sparkles, AlertCircle, Shield, Heart, Building2, UserCircle } from 'lucide-react';

type Question = {
  id: string;
  text: string;
  placeholder: string;
};

type Block = {
  id: string;
  title: string;
  icon: React.ReactNode;
  questions: Question[];
};

const MIN_CHARS = 30;

const blocks: Block[] = [
  {
    id: "bloco1",
    title: "Bloco 1: Identidade da Clínica e da Profissional",
    icon: <Building2 className="w-6 h-6" />,
    questions: [
      {
        id: "q1",
        text: "Qual o nome completo da sua clínica e como seus pacientes costumam chamá-la no dia a dia?",
        placeholder: "Ex: \"Clínica Odontológica Nasiasene\", mas os pacientes falam \"consultório da Dra. Gabi\" ou só \"Dra. Gabi\"..."
      },
      {
        id: "q2",
        text: "Qual seu nome completo profissional e como você prefere ser chamada pelos pacientes? (Inclua seu CRO se possível)",
        placeholder: "Ex: Sou Dra. Gabriela Nasiasene, CRO-XX 12345, mas os pacientes me chamam de Dra. Gabi..."
      },
      {
        id: "q3",
        text: "Se você tivesse que descrever sua clínica em uma frase para um paciente novo, o que diria? O que te diferencia dos outros dentistas da região?",
        placeholder: "Ex: Somos uma clínica focada em atendimento humanizado, com foco em implantes e estética. O diferencial é que eu acompanho cada paciente pessoalmente..."
      }
    ]
  },
  {
    id: "bloco2",
    title: "Bloco 2: Espelho da sua Personalidade",
    icon: <UserCircle className="w-6 h-6" />,
    questions: [
      {
        id: "q4",
        text: "Me mande 2 ou 3 mensagens REAIS que você já enviou para pacientes no WhatsApp (pode ser pós-consulta, lembrete, ou respondendo uma dúvida). Isso me ajuda a capturar seu jeito de escrever.",
        placeholder: "Ex: \"Oi Maria! Tudo bem? Passando pra saber como você está após a extração de hoje. Lembre de manter a gaze por 30min e tomar o remédio direitinho. Qualquer coisa me chama! 😊\""
      },
      {
        id: "q5",
        text: "Quais palavras, expressões ou \"bordões\" você usa naturalmente ao conversar com pacientes? (Ex: \"Fique tranquila\", \"Qualquer coisinha me chama\", usa emojis como 😊?)",
        placeholder: "Ex: Costumo dizer \"Fique tranquila, tá?\", \"Vamos cuidar disso juntos\", \"Me avisa se precisar de algo\". Uso bastante 😊 e 💪 no WhatsApp..."
      },
      {
        id: "q6",
        text: "Você trata seus pacientes por \"você\" ou \"senhor/senhora\"? Usa apelidos carinhosos? Como você adapta quando é um paciente mais velho vs. mais jovem?",
        placeholder: "Ex: Trato todo mundo por 'você', uso 'querida' com pacientes que já conheço. Com pacientes mais velhos sou um pouco mais formal, uso 'dona Maria' por exemplo..."
      },
      {
        id: "q7",
        text: "O que você quer que os pacientes SINTAM ao conversar com a IA? Qual a essência que ela precisa transmitir?",
        placeholder: "Ex: Quero que sintam que alguém se importa de verdade com eles. Que não é só mais um número. Que estão em boas mãos e podem contar comigo..."
      }
    ]
  },
  {
    id: "bloco3",
    title: "Bloco 3: Seus Pacientes",
    icon: <User className="w-6 h-6" />,
    questions: [
      {
        id: "q8",
        text: "Qual a faixa etária predominante dos seus pacientes? E o perfil socioeconômico? Eles são familiarizados com tecnologia?",
        placeholder: "Ex: Maioria mulheres 25-45 anos, classe B/C, bem familiarizadas com WhatsApp. Tenho também um grupo de idosos 60+ que às vezes pedem ajuda dos filhos..."
      },
      {
        id: "q9",
        text: "Sua clínica atende crianças? Se sim, as mensagens iriam para os pais — como você costuma se comunicar com os pais sobre o tratamento dos filhos?",
        placeholder: "Ex: Sim, atendo crianças a partir de 5 anos. Falo diretamente com a mãe, explico tudo de forma simples, tipo: 'O Pedrinho foi super corajoso hoje!'..."
      },
      {
        id: "q10",
        text: "Quantos pacientes ativos você tem aproximadamente? E quantos novos atende por semana? Isso ajuda a dimensionar o sistema.",
        placeholder: "Ex: Tenho uns 400 pacientes ativos no cadastro, mas atendo de 10 a 15 novos por semana. No total faço uns 25-30 atendimentos por semana..."
      }
    ]
  },
  {
    id: "bloco4",
    title: "Bloco 4: O Dia a Dia do Consultório",
    icon: <Clock className="w-6 h-6" />,
    questions: [
      {
        id: "q11",
        text: "Qual sistema/software você usa na clínica para agendamentos e prontuário? Ele permite exportar lista de pacientes ou enviar notificações automáticas?",
        placeholder: "Ex: Uso o Simples Dental para prontuários e agendamentos. Ele exporta lista de pacientes em CSV, mas não tem integração automática com WhatsApp..."
      },
      {
        id: "q12",
        text: "Como os retornos são agendados hoje? Quantos pacientes você estima que \"somem\" sem fazer o retorno preventivo?",
        placeholder: "Ex: A secretária anota na agenda e tenta lembrar de ligar quando chega o prazo. Estimo que uns 40-50% dos pacientes somem sem fazer o retorno de 6 meses..."
      },
      {
        id: "q13",
        text: "Qual o horário de funcionamento da clínica? E nos finais de semana/feriados? Se um paciente mandar mensagem às 22h de um sábado, o que deveria acontecer?",
        placeholder: "Ex: Funciono de segunda a sexta, 8h às 18h, sábado 8h às 12h. Fora do horário, a IA pode responder que vai encaminhar para mim no próximo dia útil..."
      }
    ]
  },
  {
    id: "bloco5",
    title: "Bloco 5: Cuidado Pós-Procedimento",
    icon: <Activity className="w-6 h-6" />,
    questions: [
      {
        id: "q14",
        text: "Quais são os 4 ou 5 tratamentos que mais geram dúvidas ou mensagens após o procedimento?",
        placeholder: "Ex: Extração de siso, implantes, clareamento dental, tratamento de canal e colocação de aparelho ortodôntico..."
      },
      {
        id: "q15",
        text: "Você tem textos ou PDFs com orientações pós-procedimento que já entrega aos pacientes? (Se sim, poderá me enviar depois para usar como base nas respostas da IA)",
        placeholder: "Ex: Tenho um PDF para pós-cirúrgico e outro para clareamento que envio pelo WhatsApp. Para o resto, explico verbalmente na consulta..."
      },
      {
        id: "q16",
        text: "Para cada tipo de tratamento, em quanto tempo após sair da clínica o paciente deveria receber a primeira mensagem? E quantas mensagens de acompanhamento no total?",
        placeholder: "Ex: Cirurgias: mesma noite + dia seguinte + 3 dias + 7 dias (4 msgs). Limpeza: dia seguinte apenas (1 msg). Clareamento: mesmo dia + 3 dias (2 msgs)..."
      },
      {
        id: "q17",
        text: "Quais sintomas são \"sinais vermelhos\" que exigem ação imediata? E qual o protocolo: a IA deve mandar o paciente ao pronto-socorro, ligar para você, ou ambos? Quem é o contato de emergência se você estiver indisponível?",
        placeholder: "Ex: Febre acima de 38°, sangramento que não para após 2h, inchaço no pescoço. A IA deve orientar ir ao PS E me notificar. Se eu não responder em 30min, avisar minha colega Dra. Ana..."
      }
    ]
  },
  {
    id: "bloco6",
    title: "Bloco 6: Resgate de Pacientes",
    icon: <ClipboardList className="w-6 h-6" />,
    questions: [
      {
        id: "q18",
        text: "Para quais tipos de pacientes a IA deve \"cobrar\" uma volta? Qual o prazo ideal para cada tipo?",
        placeholder: "Ex: Limpeza/profilaxia = a cada 6 meses. Revisão de implante = anual. Manutenção de aparelho = mensal. Clareamento de manutenção = a cada 12 meses..."
      },
      {
        id: "q19",
        text: "Se o paciente não responde à primeira mensagem de recall, quantas tentativas a IA deve fazer antes de parar? Com que intervalo entre elas?",
        placeholder: "Ex: 3 tentativas no total: 1ª mensagem, depois +5 dias, depois +10 dias. Se não responder as 3, marca como inativo e tenta novamente só depois de 3 meses..."
      },
      {
        id: "q20",
        text: "A IA deve oferecer horários livres diretamente ao paciente ou encaminhar para a secretária agendar? Sua agenda pode ser consultada automaticamente por um sistema externo?",
        placeholder: "Ex: Prefiro que ofereça 2-3 horários livres direto, sem precisar da secretária. Meu sistema (Simples Dental) tem API, talvez dê pra integrar..."
      }
    ]
  },
  {
    id: "bloco7",
    title: "Bloco 7: Limites e Segurança da IA",
    icon: <Shield className="w-6 h-6" />,
    questions: [
      {
        id: "q21",
        text: "O que a IA NUNCA deve fazer? Liste tudo que considera proibido. (Ex: recomendar medicamento, dar diagnóstico, falar sobre preços, prometer resultados estéticos, comentar sobre outros dentistas...)",
        placeholder: "Ex: Nunca recomendar remédio por conta própria, nunca dar diagnóstico, nunca falar valores/preços, nunca prometer resultado de clareamento/estética, nunca falar mal de outros profissionais..."
      },
      {
        id: "q22",
        text: "Quando o paciente perguntar sobre preço ou valor de tratamento, o que exatamente a IA deve responder?",
        placeholder: "Ex: \"Cada caso é único e o valor depende de uma avaliação. Quer que eu agende uma consulta de avaliação sem compromisso pra gente conversar sobre isso?\" Nunca dar valores."
      },
      {
        id: "q23",
        text: "Como o paciente dá consentimento para receber mensagens da IA? Já tem algum termo de consentimento ou precisamos criar? (Importante para LGPD/proteção de dados)",
        placeholder: "Ex: Ainda não tenho nada formal sobre isso. Acho que preciso de um termo que o paciente assine na primeira consulta autorizando o contato via WhatsApp..."
      },
      {
        id: "q24",
        text: "Se o paciente disser \"não quero falar com robô\" ou \"quero falar com a doutora\", qual o protocolo? A IA deve se identificar como IA logo no início da conversa?",
        placeholder: "Ex: Sim, a IA deve se apresentar como assistente virtual da Dra. Gabi logo na primeira mensagem. Se o paciente pedir humano, transferir na hora sem insistir..."
      }
    ]
  },
  {
    id: "bloco8",
    title: "Bloco 8: Inteligência Emocional e Métricas",
    icon: <Heart className="w-6 h-6" />,
    questions: [
      {
        id: "q25",
        text: "Como você lida quando um paciente reclama ou expressa insatisfação? O que a IA deveria dizer nesses casos antes de transferir para um humano?",
        placeholder: "Ex: Primeiro acolho, tipo: 'Sinto muito que você esteja passando por isso. Vou falar com a Dra. Gabi pessoalmente para resolver.' Nunca discutir ou se justificar..."
      },
      {
        id: "q26",
        text: "Como a IA deve reagir quando o paciente demonstra medo ou ansiedade? (Ex: \"estou com medo de voltar\", \"odeio dentista\"). Você tem um jeito especial de acalmar pacientes?",
        placeholder: "Ex: Costumo validar o sentimento: 'É super normal ter receio, muita gente sente isso.' Depois explico que faço tudo com calma, anestesia boa, e que pode parar quando quiser..."
      },
      {
        id: "q27",
        text: "Quem será a pessoa responsável por assumir quando a IA precisar transferir para um humano? Tem backup se essa pessoa não estiver disponível?",
        placeholder: "Ex: Minha secretária Carla é a primeira opção. Se ela não estiver, eu mesma assumo. Nos finais de semana, a mensagem fica em fila para segunda-feira..."
      },
      {
        id: "q28",
        text: "O que significaria SUCESSO para você com esse sistema? Daqui 3 meses, o que te faria dizer \"valeu cada centavo\"? E o que te faria cancelar?",
        placeholder: "Ex: Sucesso = pacientes voltando para retorno sem eu precisar correr atrás, menos mensagens de dúvida repetitiva. Cancelaria se os pacientes reclamassem que parece robô demais..."
      }
    ]
  }
];

export default function App() {
  const [started, setStarted] = useState(false);
  const [currentBlockIndex, setCurrentBlockIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  const handleTextChange = (questionId: string, text: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: text }));
  };

  const handleNext = () => {
    if (currentBlockIndex < blocks.length - 1) {
      setCurrentBlockIndex(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setShowResult(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentBlockIndex > 0) {
      setCurrentBlockIndex(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentBlock = blocks[currentBlockIndex];

  const isCurrentBlockComplete = currentBlock?.questions.every(
    q => (answers[q.id]?.trim().length || 0) >= MIN_CHARS
  );

  const totalQuestions = blocks.reduce((sum, b) => sum + b.questions.length, 0);
  const answeredQuestions = blocks.reduce((sum, b) =>
    sum + b.questions.filter(q => (answers[q.id]?.trim().length || 0) >= MIN_CHARS).length, 0
  );
  const progress = (answeredQuestions / totalQuestions) * 100;

  if (!started) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center"
        >
          <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Stethoscope className="w-10 h-10" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            Questionário de Diagnóstico
          </h1>
          <h2 className="text-xl text-teal-600 font-medium mb-6">
            Seu "Clone Digital" de Atendimento
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-4 text-left">
            Para desenhar a melhor inteligência artificial para cuidar dos seus pacientes, preciso entender como você e seu consultório funcionam "por dentro".
          </p>
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 mb-6 text-left">
            <p className="text-teal-800 font-medium mb-2">O que vamos mapear:</p>
            <ul className="text-teal-700 text-sm space-y-1">
              <li>&#x2022; Identidade da clínica e sua personalidade profissional</li>
              <li>&#x2022; Seu jeito de se comunicar com pacientes</li>
              <li>&#x2022; Perfil dos seus pacientes e rotina do consultório</li>
              <li>&#x2022; Protocolos de pós-tratamento e resgate de pacientes</li>
              <li>&#x2022; Limites de segurança e inteligência emocional da IA</li>
            </ul>
          </div>
          <p className="text-slate-500 text-sm mb-8 text-left">
            <strong>Instrução:</strong> Responda cada pergunta com detalhes (mínimo de {MIN_CHARS} caracteres). Quanto mais rica a resposta, mais fiel será sua IA. São {totalQuestions} perguntas em {blocks.length} blocos.
          </p>
          <button
            onClick={() => setStarted(true)}
            className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 px-8 rounded-xl transition-all transform hover:scale-105 shadow-lg flex items-center justify-center w-full md:w-auto mx-auto gap-2"
          >
            Começar Diagnóstico <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8 print:hidden">
            <button
              onClick={() => setShowResult(false)}
              className="text-slate-500 hover:text-slate-800 flex items-center gap-2 font-medium"
            >
              <ChevronLeft className="w-5 h-5" /> Voltar para edição
            </button>
            <button
              onClick={() => window.print()}
              className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 shadow-sm transition-colors"
            >
              <Printer className="w-5 h-5" /> Imprimir / Salvar PDF
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 print:shadow-none print:p-0">
            <div className="border-b-2 border-teal-100 pb-8 mb-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-50 text-teal-600 rounded-full mb-4">
                <Sparkles className="w-8 h-8" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Documento de Arquitetura</h1>
              <h2 className="text-xl text-teal-600 font-medium">Clone Digital Odontológico</h2>
              <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
                Este documento contém as diretrizes operacionais, de personalidade e de segurança detalhadas para a construção do sistema de inteligência artificial.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-medium">
                <CheckCircle2 className="w-4 h-4" />
                {answeredQuestions} de {totalQuestions} perguntas respondidas
              </div>
            </div>

            <div className="space-y-10">
              {blocks.map((block) => (
                <div key={block.id} className="break-inside-avoid">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="text-teal-600 bg-teal-50 p-2 rounded-lg">
                      {block.icon}
                    </div>
                    <h3 className="text-2xl font-semibold text-slate-800">{block.title}</h3>
                  </div>

                  <div className="space-y-6 bg-slate-50 rounded-xl p-6 border border-slate-100">
                    {block.questions.map((q) => (
                      <div key={q.id} className="border-b border-slate-200 last:border-0 pb-6 last:pb-0">
                        <p className="font-medium text-slate-700 mb-3 text-lg">{q.text}</p>
                        <div className="flex items-start gap-3">
                          {(answers[q.id]?.trim().length || 0) >= MIN_CHARS ? (
                            <CheckCircle2 className="w-5 h-5 text-teal-500 mt-1 flex-shrink-0" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                          )}
                          <p className="text-slate-600 font-medium bg-white px-4 py-4 rounded-lg border border-slate-200 w-full whitespace-pre-wrap">
                            {answers[q.id] || "Não respondido"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t-2 border-slate-100 text-center text-slate-500 text-sm print:hidden">
              Documento gerado automaticamente pelo sistema de diagnóstico.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 font-sans">
      <div className="max-w-3xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm font-medium text-slate-500 mb-2">
            <span>Bloco {currentBlockIndex + 1} de {blocks.length}</span>
            <span>{answeredQuestions}/{totalQuestions} perguntas ({Math.round(progress)}%)</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
            <motion.div
              className="bg-teal-600 h-2.5 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          {/* Block indicators */}
          <div className="flex justify-between mt-3">
            {blocks.map((block, index) => {
              const blockComplete = block.questions.every(
                q => (answers[q.id]?.trim().length || 0) >= MIN_CHARS
              );
              const isCurrent = index === currentBlockIndex;
              return (
                <button
                  key={block.id}
                  onClick={() => setCurrentBlockIndex(index)}
                  className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center transition-all ${
                    blockComplete
                      ? 'bg-teal-600 text-white'
                      : isCurrent
                        ? 'bg-teal-100 text-teal-700 ring-2 ring-teal-400'
                        : 'bg-slate-200 text-slate-500'
                  }`}
                  title={block.title}
                >
                  {blockComplete ? '\u2713' : index + 1}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentBlock.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="bg-teal-600 p-6 text-white flex items-center gap-4">
              <div className="bg-white/20 p-3 rounded-xl">
                {currentBlock.icon}
              </div>
              <h2 className="text-2xl font-bold">{currentBlock.title}</h2>
            </div>

            <div className="p-6 md:p-8 space-y-10">
              {currentBlock.questions.map((q, index) => {
                const answer = answers[q.id] || '';
                const charCount = answer.trim().length;
                const isValid = charCount >= MIN_CHARS;

                return (
                  <div key={q.id} className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-800 leading-snug">
                      <span className="text-teal-600 mr-2">{index + 1}.</span>
                      {q.text}
                    </h3>
                    <div className="space-y-2">
                      <textarea
                        value={answer}
                        onChange={(e) => handleTextChange(q.id, e.target.value)}
                        placeholder={q.placeholder}
                        className={`w-full p-4 rounded-xl border-2 transition-all duration-200 min-h-[120px] resize-y focus:outline-none ${
                          isValid
                            ? 'border-teal-500 focus:border-teal-600 bg-teal-50/30'
                            : charCount > 0
                              ? 'border-amber-400 focus:border-amber-500 bg-amber-50/30'
                              : 'border-slate-200 focus:border-teal-400 bg-slate-50'
                        }`}
                      />
                      <div className="flex justify-between items-center px-1">
                        <span className={`text-sm font-medium flex items-center gap-1 ${
                          isValid ? 'text-teal-600' : 'text-amber-600'
                        }`}>
                          {isValid ? (
                            <><CheckCircle2 className="w-4 h-4" /> Resposta detalhada o suficiente</>
                          ) : (
                            <><AlertCircle className="w-4 h-4" /> Mínimo de {MIN_CHARS} caracteres</>
                          )}
                        </span>
                        <span className={`text-sm font-medium ${
                          isValid ? 'text-teal-600' : 'text-slate-400'
                        }`}>
                          {charCount} / {MIN_CHARS}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-slate-50 p-6 border-t border-slate-100 flex justify-between items-center">
              <button
                onClick={handlePrev}
                disabled={currentBlockIndex === 0}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${
                  currentBlockIndex === 0
                    ? 'text-slate-400 cursor-not-allowed'
                    : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                <ChevronLeft className="w-5 h-5" /> Anterior
              </button>

              <div className="flex flex-col items-end">
                <button
                  onClick={handleNext}
                  disabled={!isCurrentBlockComplete}
                  className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all shadow-sm ${
                    !isCurrentBlockComplete
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : 'bg-teal-600 hover:bg-teal-700 text-white hover:shadow-md transform hover:-translate-y-0.5'
                  }`}
                >
                  {currentBlockIndex === blocks.length - 1 ? 'Gerar Documento' : 'Próximo'}
                  {currentBlockIndex === blocks.length - 1 ? <FileText className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>
                {!isCurrentBlockComplete && (
                  <span className="text-xs text-amber-600 mt-2 font-medium">
                    Responda todas as perguntas com detalhes para avançar
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
