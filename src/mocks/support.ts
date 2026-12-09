export interface SupportContentBlock {
  type: "p" | "bullets" | "numbers";
  text?: string;
  items?: string[];
}

export interface SupportItem {
  id: string;
  question: string;
  blocks: SupportContentBlock[];
}

export interface SupportSection {
  id: string;
  title: string;
  icon: string;
  items: SupportItem[];
}

export const supportSections: SupportSection[] = [
  {
    id: "problemas-comuns",
    title: "Problemas comuns",
    icon: "support",
    items: [
      {
        id: "perdi-dados",
        question: "Perdi os meus dados",
        blocks: [
          { type: "p", text: "Por defeito, os dados são guardados **apenas no dispositivo**." },
          { type: "p", text: "Se os dados desapareceram, as causas mais comuns são:" },
          {
            type: "bullets",
            items: [
              "desinstalação da aplicação",
              "limpeza de dados nas definições do sistema",
              "substituição ou formatação do dispositivo",
            ],
          },
          {
            type: "p",
            text: "Se tiveres um **backup** (ou a **sincronização** ativa num segundo dispositivo), podes recuperar os dados. Sem backup nem sincronização, infelizmente não é possível recuperar a informação.",
          },
        ],
      },
      {
        id: "troquei-telemovel",
        question: "Troquei de telemóvel",
        blocks: [
          {
            type: "p",
            text: "Para transferir os dados para um novo dispositivo podes utilizar um **backup** ou, se usares a funcionalidade de **sincronização**, emparelhar o novo telemóvel por QR Code.",
          },
          { type: "p", text: "Passos recomendados com backup:" },
          {
            type: "numbers",
            items: [
              "Criar backup no dispositivo antigo",
              "Copiar o ficheiro para o novo dispositivo",
              "Restaurar o backup na aplicação",
            ],
          },
          { type: "p", text: "Sem backup nem sincronização ativa noutro dispositivo, os dados não podem ser recuperados." },
        ],
      },
      {
        id: "esqueci-pin",
        question: "Esqueci o PIN",
        blocks: [
          {
            type: "p",
            text: "Por motivos de segurança, o PIN **não pode ser recuperado**.",
          },
          {
            type: "p",
            text: "Se não consegues desbloquear a aplicação, será necessário:",
          },
          {
            type: "bullets",
            items: [
              "limpar os dados da aplicação nas definições do sistema",
              "ou reinstalar a aplicação",
            ],
          },
          {
            type: "p",
            text: "Atenção: isto irá apagar os dados guardados localmente.",
          },
        ],
      },
      {
        id: "app-nao-abre",
        question: "A aplicação não abre ou fecha sozinha",
        blocks: [
          { type: "p", text: "Tenta os seguintes passos:" },
          {
            type: "numbers",
            items: [
              "Reiniciar o dispositivo",
              "Atualizar a aplicação",
              "Verificar espaço de armazenamento disponível",
              "Reinstalar novamente a aplicação",
              "Atualizar o sistema operativo",
            ],
          },
          { type: "p", text: "Se o problema continuar, contacta o suporte." },
        ],
      },
      {
        id: "biometria",
        question: "A biometria não funciona",
        blocks: [
          { type: "p", text: "Verifica se:" },
          {
            type: "bullets",
            items: [
              "o dispositivo suporta biometria",
              "tens impressão digital configurada",
              "o PIN está ativo na aplicação",
            ],
          },
        ],
      },
      {
        id: "app-lenta",
        question: "A aplicação está lenta",
        blocks: [
          {
            type: "p",
            text: "Isto pode acontecer quando o dispositivo tem pouca memória disponível ou muitas aplicações abertas em simultâneo.",
          },
          { type: "p", text: "Tenta:" },
          {
            type: "bullets",
            items: [
              "fechar outras aplicações",
              "reiniciar o dispositivo",
              "confirmar se a aplicação está atualizada",
            ],
          },
        ],
      },
      {
        id: "restaurar-backup",
        question: "Não consigo restaurar um backup",
        blocks: [
          { type: "p", text: "Verifica se:" },
          {
            type: "bullets",
            items: [
              "o ficheiro pertence à aplicação Ponto Zero",
              "o ficheiro não foi alterado manualmente",
              "o ficheiro está completo e não foi corrompido",
            ],
          },
          {
            type: "p",
            text: "Se o ficheiro estiver incompleto ou danificado, o restauro pode não ser possível.",
          },
        ],
      },
      {
        id: "ficheiro-backup",
        question: "Não encontro o ficheiro de backup",
        blocks: [
          {
            type: "p",
            text: "Os ficheiros de backup são guardados no dispositivo no momento da exportação.",
          },
          { type: "p", text: "Dependendo do dispositivo, podem aparecer em:" },
          {
            type: "bullets",
            items: [
              "pasta de transferências",
              "armazenamento interno",
              "localização escolhida pelo utilizador durante a exportação",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "sincronizacao",
    title: "Sincronização entre dispositivos",
    icon: "refresh",
    items: [
      {
        id: "como-funciona-sync",
        question: "Como funciona a sincronização por QR Code?",
        blocks: [
          {
            type: "p",
            text: "A sincronização permite partilhar a tua organização financeira entre dispositivos sem criar contas nem associar emails.",
          },
          {
            type: "bullets",
            items: [
              "Um dispositivo com plano **Premium** cria o cofre e gera um **QR Code**",
              "O segundo dispositivo lê o QR Code para se ligar ao cofre",
              "**Modo só de leitura:** gratuito para quem recebe os dados",
              "**Modo leitura e escrita:** permite a ambos os telemóveis registar e editar movimentos (requer Premium)",
            ],
          },
        ],
      },
      {
        id: "sync-sem-internet",
        question: "O que acontece se ficar sem internet com a sincronização ativa?",
        blocks: [
          {
            type: "p",
            text: "A aplicação continua a funcionar normalmente. Todos os registos ficam guardados no dispositivo e, assim que a ligação à internet for reposta, a app envia e recebe automaticamente os dados atualizados.",
          },
          {
            type: "bullets",
            items: [
              "**Modo leitura e escrita:** continuas a registar movimentos normalmente; a app guarda-os localmente e envia-os automaticamente assim que voltares a ter ligação",
              "**Modo só de leitura:** consegues consultar os últimos dados sincronizados e vês um aviso de que estás offline até voltares a ter internet",
            ],
          },
        ],
      },
      {
        id: "erro-emparelhamento-qr",
        question: "Não consigo ler o QR Code ou emparelhar o dispositivo",
        blocks: [
          { type: "p", text: "Verifica os seguintes pontos:" },
          {
            type: "bullets",
            items: [
              "se a permissão da câmara está ativa para o Ponto Zero",
              "se ambos os telemóveis têm ligação à internet no momento do emparelhamento",
              "se o dispositivo principal que criou o cofre tem o plano Premium ativo",
            ],
          },
        ],
      },
      {
        id: "sync-nao-atualiza",
        question: "A sincronização bloqueou ou deixou de atualizar",
        blocks: [
          {
            type: "p",
            text: "Se os movimentos não estiverem a atualizar entre dispositivos, tenta os seguintes passos:",
          },
          {
            type: "numbers",
            items: [
              "Confirmar que ambos os dispositivos têm ligação à internet estável",
              "Fechar e voltar a abrir a aplicação",
              "Aceder a Definições > Sincronização e verificar o estado da ligação",
              "Se o problema continuar, desligar a sincronização em ambos os dispositivos e voltar a emparelhar por QR Code",
            ],
          },
          {
            type: "p",
            text: "Nota: em modo de leitura e escrita, os registos feitos sem ligação ficam guardados localmente e são enviados assim que a sincronização for restabelecida.",
          },
        ],
      },
      {
        id: "sync-privacidade",
        question: "A sincronização é privada?",
        blocks: [
          {
            type: "p",
            text: "Sim. Os dados sincronizados são guardados na nuvem de forma **anónima**, associados apenas a um identificador técnico aleatório — sem nome, email ou conta de utilizador.",
          },
        ],
      },
    ],
  },
  {
    id: "backups",
    title: "Backups",
    icon: "backups",
    items: [
      {
        id: "proteger-dados",
        question: "Como proteger melhor os meus dados?",
        blocks: [
          {
            type: "p",
            text: "Criar backups regularmente é a melhor forma de proteger os teus dados.",
          },
          {
            type: "p",
            text: "Se mudares de telemóvel, perderes o dispositivo ou apagares a aplicação, o backup pode ser a única forma de recuperar a informação.",
          },
        ],
      },
      {
        id: "backup-manual",
        question: "Backup manual",
        blocks: [
          {
            type: "p",
            text: "Podes exportar um ficheiro de backup nas definições da aplicação.",
          },
          { type: "p", text: "Esse ficheiro pode ser guardado em:" },
          {
            type: "bullets",
            items: ["armazenamento do dispositivo", "computador", "serviços de cloud"],
          },
        ],
      },
      {
        id: "backup-automatico",
        question: "Backup automático (Premium)",
        blocks: [
          {
            type: "p",
            text: "Na versão Premium podes ativar **backup automático local**.",
          },
          {
            type: "p",
            text: "Os backups são criados no próprio dispositivo. Nenhum dado é enviado para servidores do desenvolvedor.",
          },
        ],
      },
    ],
  },
  {
    id: "compras-premium",
    title: "Compras Premium",
    icon: "premium",
    items: [
      {
        id: "premium-nao-aparece",
        question: "Comprei Premium e as funcionalidades não aparecem",
        blocks: [
          { type: "p", text: "Tenta os seguintes passos:" },
          {
            type: "numbers",
            items: [
              "Verificar se estás ligado à mesma conta da loja",
              "Reiniciar a aplicação",
              "Confirmar se a aplicação está atualizada",
            ],
          },
          { type: "p", text: "Se o problema continuar, contacta o suporte." },
        ],
      },
      {
        id: "reembolsos",
        question: "Como funcionam reembolsos?",
        blocks: [
          {
            type: "p",
            text: "As compras são processadas pela **Google Play** ou **Apple App Store**.",
          },
          { type: "p", text: "Os reembolsos seguem as políticas da respetiva loja." },
        ],
      },
    ],
  },
  {
    id: "perguntas-rapidas",
    title: "Perguntas rápidas",
    icon: "quick",
    items: [
      {
        id: "usa-internet",
        question: "A aplicação usa internet?",
        blocks: [
          {
            type: "p",
            text: "As funcionalidades principais funcionam totalmente **offline**. A internet só é necessária caso atives a sincronização entre dispositivos.",
          },
        ],
      },
      {
        id: "dados-servidores",
        question: "Os meus dados são enviados para servidores?",
        blocks: [
          {
            type: "p",
            text: "Por defeito, todos os dados são armazenados **apenas no dispositivo**. Só são guardados na nuvem de forma anónima (sem nome, email ou conta) se ativares a sincronização opcional.",
          },
        ],
      },
      {
        id: "conta-bancaria",
        question: "A aplicação liga à minha conta bancária?",
        blocks: [
          {
            type: "p",
            text: "Não. O Ponto Zero não se liga a bancos nem acede a contas bancárias.",
          },
        ],
      },
      {
        id: "varios-dispositivos",
        question: "Posso usar a aplicação em vários dispositivos?",
        blocks: [
          {
            type: "p",
            text: "Sim. Podes sincronizar dispositivos por **QR Code** sem criar contas: um dispositivo com plano Premium cria o cofre e partilha acesso em modo só de leitura (gratuito para quem recebe) ou leitura e escrita (Premium).",
          },
          {
            type: "p",
            text: "Se preferires não usar sincronização, também podes transferir dados entre dispositivos através de **backup e restauro**.",
          },
        ],
      },
    ],
  },
];