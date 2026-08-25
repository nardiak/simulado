const fs = require('fs');
const path = require('path');

function saveSubject(filename, varName, questions) {
  const targetPath = path.join(__dirname, '..', 'src', 'data', filename);
  const content = `import { Question } from '../types';\n\nexport const ${varName}: Question[] = ${JSON.stringify(questions, null, 2)};\n`;
  fs.writeFileSync(targetPath, content, 'utf8');
  console.log(`Saved ${questions.length} questions to ${filename}`);
}

function buildTecnologia() {
  const topics = [
    'Sistemas Operacionais (Windows 10/11)',
    'Sistemas Operacionais (Linux)',
    'Processadores de Texto (Word e Writer)',
    'Planilhas Eletrônicas (Excel e Calc)',
    'Apresentações (PowerPoint e Impress)',
    'Redes de Computadores e Protocolos TCP/IP',
    'Navegadores Web e Busca Avançada',
    'Segurança da Informação e Malwares',
    'Criptografia, Assinatura Digital e Backup',
    'LGPD (Lei 13.709/18) e Computação em Nuvem'
  ];

  const questions = [
    // --- TÓPICO 1: Windows 10/11 (451-465) ---
    {
      id: 451, topic: topics[0],
      statement: 'No sistema operacional Microsoft Windows 10/11, o atalho de teclado padronizado utilizado para abrir diretamente o EXPLORADOR DE ARQUIVOS (File Explorer) é:',
      options: [
        { id: 'A', text: 'Tecla Windows + E.' },
        { id: 'B', text: 'Tecla Windows + R.' },
        { id: 'C', text: 'Tecla Windows + D.' },
        { id: 'D', text: 'Tecla Windows + L.' },
        { id: 'E', text: 'Ctrl + Alt + Del.' }
      ],
      correctAnswer: 'A',
      explanation: 'Win + E abre o Explorador de Arquivos. Win + R abre o Executar; Win + D mostra a Área de Trabalho; Win + L bloqueia o computador.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 452, topic: topics[0],
      statement: 'No Windows 10/11, a combinação de teclas de atalho que abre diretamente o GERENCIADOR DE TAREFAS (Task Manager) sem passar pela tela intermediária de segurança é:',
      options: [
        { id: 'A', text: 'Ctrl + Shift + Esc.' },
        { id: 'B', text: 'Ctrl + Alt + Tab.' },
        { id: 'C', text: 'Alt + F4.' },
        { id: 'D', text: 'Tecla Windows + Tab.' },
        { id: 'E', text: 'Ctrl + Shift + N.' }
      ],
      correctAnswer: 'A',
      explanation: 'Ctrl + Shift + Esc abre instantaneamente o Gerenciador de Tarefas no Windows.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 453, topic: topics[0],
      statement: 'No Explorador de Arquivos do Windows, para EXCLUIR PERMANENTEMENTE um arquivo selecionado sem enviá-lo para a Lixeira, o usuário deve utilizar o atalho:',
      options: [
        { id: 'A', text: 'Shift + Delete.' },
        { id: 'B', text: 'Ctrl + Delete.' },
        { id: 'C', text: 'Alt + Delete.' },
        { id: 'D', text: 'Delete simples.' },
        { id: 'E', text: 'Tecla Windows + Delete.' }
      ],
      correctAnswer: 'A',
      explanation: 'Shift + Delete exclui o arquivo diretamente ignorando a Lixeira.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 454, topic: topics[0],
      statement: 'Ao nomear arquivos e pastas no sistema operacional Windows com sistema de arquivos NTFS, assinale o caractere que é EXPRESSAMENTE PROIBIDO pelo sistema:',
      options: [
        { id: 'A', text: 'Asterisco (*) e Barra (/ ou \\).' },
        { id: 'B', text: 'Hífen (-).' },
        { id: 'C', text: 'Underline (_).' },
        { id: 'D', text: 'Arroba (@).' },
        { id: 'E', text: 'Ponto (.).' }
      ],
      correctAnswer: 'A',
      explanation: 'Caracteres proibidos no Windows: \\ / : * ? " < > | (além dos nomes reservados CON, PRN, AUX, NUL, COM1-9, LPT1-9).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 455, topic: topics[0],
      statement: 'No Windows 10/11, a ferramenta nativa de proteção antivírus e antimalware integrada ao sistema operacional que monitora ameaças em tempo real denomina-se:',
      options: [
        { id: 'A', text: 'Microsoft Defender Antivírus (Segurança do Windows).' },
        { id: 'B', text: 'Windows BitLocker Enterprise.' },
        { id: 'C', text: 'Windows Sandbox.' },
        { id: 'D', text: 'DirectX Diagnostic Tool.' },
        { id: 'E', text: 'Windows PowerShell ISE.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Microsoft Defender é o antivírus nativo da Microsoft integrado ao Windows com proteção em tempo real e na nuvem.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 456, topic: topics[0],
      statement: 'O recurso nativo do Windows 10/11 que permite capturar de forma rápida e flexível uma área retangular, recorte livre ou a tela inteira através do atalho Tecla Windows + Shift + S é a:',
      options: [
        { id: 'A', text: 'Ferramenta de Captura (Snipping Tool).' },
        { id: 'B', text: 'Lupa do Windows.' },
        { id: 'C', text: 'Área de Transferência em Nuvem.' },
        { id: 'D', text: 'Gravador de Passos de Problemas.' },
        { id: 'E', text: 'Assistência Rápida.' }
      ],
      correctAnswer: 'A',
      explanation: 'Win + Shift + S aciona o menu de captura de tela recortada do Windows.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 457, topic: topics[0],
      statement: 'No Windows 10/11, o recurso de criptografia de unidade completa que protege todos os arquivos armazenados no disco rígido ou SSD contra acesso não autorizado em caso de roubo físico da máquina denomina-se:',
      options: [
        { id: 'A', text: 'BitLocker.' },
        { id: 'B', text: 'Windows Update.' },
        { id: 'C', text: 'SmartScreen.' },
        { id: 'D', text: 'ReadyBoost.' },
        { id: 'E', text: 'Hyper-V.' }
      ],
      correctAnswer: 'A',
      explanation: 'O BitLocker Drive Encryption criptografa o volume do disco usando algoritmo AES integrado ao chip TPM da placa-mãe.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 458, topic: topics[0],
      statement: 'O atalho de teclado Tecla Windows + L tem como função no Windows 10/11:',
      options: [
        { id: 'A', text: 'Bloquear o computador ou alternar de usuário (Lock).' },
        { id: 'B', text: 'Abrir o Bloco de Notas.' },
        { id: 'C', text: 'Limpar a memória RAM.' },
        { id: 'D', text: 'Ligar o Wi-Fi.' },
        { id: 'E', text: 'Listar todas as impressoras instaladas.' }
      ],
      correctAnswer: 'A',
      explanation: 'Win + L bloqueia a sessão do usuário exigindo senha/PIN para desbloqueio.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 459, topic: topics[0],
      statement: 'No Explorador de Arquivos do Windows, a combinação de teclas Tecla Windows + V permite ao usuário:',
      options: [
        { id: 'A', text: 'Acessar o Histórico da Área de Transferência (Clipboard history), permitindo colar múltiplos itens copiados anteriormente.' },
        { id: 'B', text: 'Aumentar o volume do áudio.' },
        { id: 'C', text: 'Verificar a versão do BIOS.' },
        { id: 'D', text: 'Gravar a voz com microfone.' },
        { id: 'E', text: 'Criar uma máquina virtual.' }
      ],
      correctAnswer: 'A',
      explanation: 'Win + V abre o painel do histórico da área de transferência com textos e imagens copiados.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 460, topic: topics[0],
      statement: 'O sistema de arquivos padrão utilizado pelas instalações modernas do Microsoft Windows em discos rígidos e SSDs internos, que suporta arquivos maiores que 4 GB, permissões de segurança por usuário e recuperação por journaling, é o:',
      options: [
        { id: 'A', text: 'NTFS (New Technology File System).' },
        { id: 'B', text: 'FAT16.' },
        { id: 'C', text: 'FAT32 (limitado a arquivos de até 4 GB).' },
        { id: 'D', text: 'Ext2.' },
        { id: 'E', text: 'ISO 9660.' }
      ],
      correctAnswer: 'A',
      explanation: 'O NTFS é o sistema de arquivos padrão do Windows, oferecendo suporte a segurança ACLs, criptografia EFS, compactação e arquivos gigantescos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 461, topic: topics[0],
      statement: 'No Windows 10/11, para criar instantaneamente uma NOVA PASTA no diretório aberto no Explorador de Arquivos, utiliza-se o atalho:',
      options: [
        { id: 'A', text: 'Ctrl + Shift + N.' },
        { id: 'B', text: 'Ctrl + N.' },
        { id: 'C', text: 'Alt + N.' },
        { id: 'D', text: 'Tecla Windows + N.' },
        { id: 'E', text: 'F5.' }
      ],
      correctAnswer: 'A',
      explanation: 'Ctrl + Shift + N cria uma nova pasta imediatamente na pasta atual.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 462, topic: topics[0],
      statement: 'A tecla de função utilizada universalmente no Windows para RENOMEAR um arquivo ou pasta selecionada é:',
      options: [
        { id: 'A', text: 'F2.' },
        { id: 'B', text: 'F1.' },
        { id: 'C', text: 'F3.' },
        { id: 'D', text: 'F5.' },
        { id: 'E', text: 'F12.' }
      ],
      correctAnswer: 'A',
      explanation: 'F2 abre a caixa de edição do nome do arquivo selecionado.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 463, topic: topics[0],
      statement: 'A tecla de função utilizada para ATUALIZAR a janela ativa no Windows e recarregar páginas em navegadores web é:',
      options: [
        { id: 'A', text: 'F5.' },
        { id: 'B', text: 'F4.' },
        { id: 'C', text: 'F8.' },
        { id: 'D', text: 'F11.' },
        { id: 'E', text: 'F9.' }
      ],
      correctAnswer: 'A',
      explanation: 'F5 executa o comando de atualização (Refresh).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 464, topic: topics[0],
      statement: 'No Windows 10/11, o comando executado na caixa "Executar" (Win + R) que abre a janela de Prompt de Comando tradicional é:',
      options: [
        { id: 'A', text: 'cmd.' },
        { id: 'B', text: 'terminal.' },
        { id: 'C', text: 'bash.' },
        { id: 'D', text: 'dos.' },
        { id: 'E', text: 'prompt.' }
      ],
      correctAnswer: 'A',
      explanation: 'O comando "cmd" abre o interpretador de comandos cmd.exe no Windows.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 465, topic: topics[0],
      statement: 'O utilitário do Windows que permite configurar o boot do sistema, serviços de inicialização e modo de segurança denomina-se:',
      options: [
        { id: 'A', text: 'msconfig (Configuração do Sistema).' },
        { id: 'B', text: 'regedit.' },
        { id: 'C', text: 'calc.' },
        { id: 'D', text: 'dxdiag.' },
        { id: 'E', text: 'cleanmgr.' }
      ],
      correctAnswer: 'A',
      explanation: 'msconfig abre a ferramenta de Configuração do Sistema.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 2: Linux (466-480)
  const q_linux = [
    {
      id: 466, topic: topics[1],
      statement: 'No sistema operacional GNU/Linux, o comando do terminal utilizado para LISTAR os arquivos e subdiretórios presentes no diretório atual é o:',
      options: [
        { id: 'A', text: 'ls.' },
        { id: 'B', text: 'dir /w.' },
        { id: 'C', text: 'list.' },
        { id: 'D', text: 'show.' },
        { id: 'E', text: 'cat.' }
      ],
      correctAnswer: 'A',
      explanation: 'O comando "ls" lista o conteúdo do diretório atual no Linux.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 467, topic: topics[1],
      statement: 'No terminal Linux, o comando utilizado para EXIBIR O CAMINHO COMPLETO do diretório de trabalho atual onde o usuário se encontra denomina-se:',
      options: [
        { id: 'A', text: 'pwd (Print Working Directory).' },
        { id: 'B', text: 'cd.' },
        { id: 'C', text: 'where.' },
        { id: 'D', text: 'path.' },
        { id: 'E', text: 'echo.' }
      ],
      correctAnswer: 'A',
      explanation: 'pwd imprime o caminho absoluto do diretório atual.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 468, topic: topics[1],
      statement: 'Para CRIAR UM NOVO DIRETÓRIO (pasta) chamado "laudos_ambientais" no terminal Linux, o comando correto é:',
      options: [
        { id: 'A', text: 'mkdir laudos_ambientais.' },
        { id: 'B', text: 'newdir laudos_ambientais.' },
        { id: 'C', text: 'createdir laudos_ambientais.' },
        { id: 'D', text: 'touch laudos_ambientais.' },
        { id: 'E', text: 'rmdir laudos_ambientais.' }
      ],
      correctAnswer: 'A',
      explanation: 'mkdir cria diretórios. touch cria arquivos vazios ou atualiza timestamps.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 469, topic: topics[1],
      statement: 'No Linux, o comando utilizado para ALTERAR AS PERMISSÕES de acesso (leitura, escrita, execução) de um arquivo ou diretório é o:',
      options: [
        { id: 'A', text: 'chmod.' },
        { id: 'B', text: 'chown.' },
        { id: 'C', text: 'passwd.' },
        { id: 'D', text: 'perm.' },
        { id: 'E', text: 'attrib.' }
      ],
      correctAnswer: 'A',
      explanation: 'chmod altera permissões de modo (rwx). chown altera o proprietário/grupo do arquivo.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 470, topic: topics[1],
      statement: 'Na estrutura padrão de diretórios do Linux (FHS - Filesystem Hierarchy Standard), o diretório onde ficam armazenados os ARQUIVOS DE CONFIGURAÇÃO globais do sistema e dos serviços é o:',
      options: [
        { id: 'A', text: '/etc.' },
        { id: 'B', text: '/bin.' },
        { id: 'C', text: '/home.' },
        { id: 'D', text: '/var.' },
        { id: 'E', text: '/tmp.' }
      ],
      correctAnswer: 'A',
      explanation: '/etc armazena arquivos de configuração do sistema. /bin armazena binários essenciais; /home os arquivos dos usuários; /var logs e dados variáveis.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 471, topic: topics[1],
      statement: 'No terminal Linux, o comando utilizado para BUSCAR e filtrar linhas de texto que contenham um padrão específico ou expressão regular dentro de arquivos é o:',
      options: [
        { id: 'A', text: 'grep.' },
        { id: 'B', text: 'find.' },
        { id: 'C', text: 'locate.' },
        { id: 'D', text: 'filter.' },
        { id: 'E', text: 'seek.' }
      ],
      correctAnswer: 'A',
      explanation: 'O comando grep pesquisa texto e padrões em arquivos de texto.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 472, topic: topics[1],
      statement: 'Para VISUALIZAR EM TEMPO REAL os processos em execução, consumo de CPU e uso de memória RAM no Linux, o comando em modo texto interativo utilizado é:',
      options: [
        { id: 'A', text: 'top (ou htop).' },
        { id: 'B', text: 'df -h.' },
        { id: 'C', text: 'free -m.' },
        { id: 'D', text: 'uptime.' },
        { id: 'E', text: 'uname -a.' }
      ],
      correctAnswer: 'A',
      explanation: 'top exibe dinamicamente a tabela de processos e recursos consumidos em tempo real.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 473, topic: topics[1],
      statement: 'No Linux, para COPIAR um arquivo chamado "laudo.pdf" para a pasta "/backup", utiliza-se o comando:',
      options: [
        { id: 'A', text: 'cp laudo.pdf /backup.' },
        { id: 'B', text: 'mv laudo.pdf /backup.' },
        { id: 'C', text: 'copy laudo.pdf /backup.' },
        { id: 'D', text: 'clone laudo.pdf /backup.' },
        { id: 'E', text: 'dup laudo.pdf /backup.' }
      ],
      correctAnswer: 'A',
      explanation: 'cp copia arquivos. mv move ou renomeia arquivos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 474, topic: topics[1],
      statement: 'O comando Linux utilizado para EXCLUIR um arquivo permanentemente é:',
      options: [
        { id: 'A', text: 'rm.' },
        { id: 'B', text: 'del.' },
        { id: 'C', text: 'erase.' },
        { id: 'D', text: 'drop.' },
        { id: 'E', text: 'kill.' }
      ],
      correctAnswer: 'A',
      explanation: 'rm (remove) exclui arquivos e diretórios (com a flag -r).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 475, topic: topics[1],
      statement: 'No Linux, o comando utilizado para EXIBIR O CONTEÚDO de um arquivo de texto diretamente na tela do terminal sem abri-lo em um editor é o:',
      options: [
        { id: 'A', text: 'cat.' },
        { id: 'B', text: 'view.' },
        { id: 'C', text: 'open.' },
        { id: 'D', text: 'read.' },
        { id: 'E', text: 'disp.' }
      ],
      correctAnswer: 'A',
      explanation: 'cat (concatenate) exibe o conteúdo textual de arquivos na saída padrão.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 476, topic: topics[1],
      statement: 'O superusuário administrador com privilégios irrestritos no sistema Linux é denominado:',
      options: [
        { id: 'A', text: 'root.' },
        { id: 'B', text: 'admin.' },
        { id: 'C', text: 'administrator.' },
        { id: 'D', text: 'master.' },
        { id: 'E', text: 'supervisor.' }
      ],
      correctAnswer: 'A',
      explanation: 'root é o usuário administrador padrão com UID 0 no Linux.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 477, topic: topics[1],
      statement: 'Para executar um comando único com privilégios de superusuário no Linux, utiliza-se como prefixo o comando:',
      options: [
        { id: 'A', text: 'sudo.' },
        { id: 'B', text: 'suadmin.' },
        { id: 'C', text: 'runas.' },
        { id: 'D', text: 'admin.' },
        { id: 'E', text: 'exec.' }
      ],
      correctAnswer: 'A',
      explanation: 'sudo (SuperUser DO) executa comandos com privilégios de administrador.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 478, topic: topics[1],
      statement: 'Em permissões numéricas octais no Linux, a permissão 755 atribuída a um arquivo significa:',
      options: [
        { id: 'A', text: 'Proprietário tem Leitura, Escrita e Execução (rwx = 7); Grupo e Outros têm Leitura e Execução (r-x = 5).' },
        { id: 'B', text: 'Todos os usuários têm acesso total irrestrito.' },
        { id: 'C', text: 'Nenhum usuário pode executar o arquivo.' },
        { id: 'D', text: 'Apenas o grupo pode gravar dados.' },
        { id: 'E', text: 'O arquivo está protegido por senha biométrica.' }
      ],
      correctAnswer: 'A',
      explanation: 'Valores: Leitura r=4, Escrita w=2, Execução x=1. 7 = 4+2+1 (rwx); 5 = 4+1 (r-x). Logo 755 = rwxr-xr-x.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 479, topic: topics[1],
      statement: 'O comando Linux utilizado para verificar a quantidade de ESPAÇO LIVRE EM DISCO e nas partições montadas em formato legível para humanos (-h) é o:',
      options: [
        { id: 'A', text: 'df -h.' },
        { id: 'B', text: 'free -h.' },
        { id: 'C', text: 'du -sh.' },
        { id: 'D', text: 'disk.' },
        { id: 'E', text: 'hdparm.' }
      ],
      correctAnswer: 'A',
      explanation: 'df (disk free) exibe o espaço livre e ocupado nos sistemas de arquivos montados.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 480, topic: topics[1],
      statement: 'Para encerrar ou forçar o fechamento de um processo em execução pelo seu número identificador de processo (PID) no Linux, o comando utilizado é:',
      options: [
        { id: 'A', text: 'kill (ex: kill -9 PID).' },
        { id: 'B', text: 'stop.' },
        { id: 'C', text: 'end.' },
        { id: 'D', text: 'halt.' },
        { id: 'E', text: 'terminate.' }
      ],
      correctAnswer: 'A',
      explanation: 'kill envia sinais aos processos (como SIGTERM ou SIGKILL -9 para forçar o encerramento).',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 3: Word e Writer (481-495)
  const q_word_writer = [
    {
      id: 481, topic: topics[2],
      statement: 'No Microsoft Word (em português), para aplicar formatação de NEGRITO em um texto selecionado, o atalho de teclado oficial é:',
      options: [
        { id: 'A', text: 'Ctrl + N.' },
        { id: 'B', text: 'Ctrl + B (que no Word salva o arquivo).' },
        { id: 'C', text: 'Ctrl + I (que aplica Itálico).' },
        { id: 'D', text: 'Ctrl + S (que aplica Sublinhado).' },
        { id: 'E', text: 'Alt + N.' }
      ],
      correctAnswer: 'A',
      explanation: 'No Word PT-BR: Ctrl + N = Negrito; Ctrl + I = Itálico; Ctrl + S = Sublinhado; Ctrl + B = Salvar (Salvar = B de Bookmark/Base). Já no LibreOffice Writer: Ctrl + B = Negrito (Bold) e Ctrl + S = Salvar.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 482, topic: topics[2],
      statement: 'No LibreOffice Writer (em português), o atalho de teclado utilizado para SALVAR o documento ativo é:',
      options: [
        { id: 'A', text: 'Ctrl + S.' },
        { id: 'B', text: 'Ctrl + B.' },
        { id: 'C', text: 'Ctrl + G.' },
        { id: 'D', text: 'Ctrl + F12.' },
        { id: 'E', text: 'Alt + S.' }
      ],
      correctAnswer: 'A',
      explanation: 'No LibreOffice Writer, os atalhos seguem o padrão internacional: Ctrl + S = Salvar (Save) e Ctrl + B = Negrito (Bold).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 483, topic: topics[2],
      statement: 'No Microsoft Word, quando se deseja formatar um documento para que uma página específica fique em orientação PAISAGEM (horizontal) e as demais em orientação RETRATO (vertical), é OBRIGATÓRIO inserir antes e depois dessa página uma:',
      options: [
        { id: 'A', text: 'Quebra de Seção (Próxima Página).' },
        { id: 'B', text: 'Quebra de Página simples.' },
        { id: 'C', text: 'Quebra de Coluna.' },
        { id: 'D', text: 'Quebra de Linha (Shift + Enter).' },
        { id: 'E', text: 'Tabela invisível.' }
      ],
      correctAnswer: 'A',
      explanation: 'Configurações de página (orientação, margens, cabeçalhos/rodapés e colunas) são atributos de SEÇÃO no Word, exigindo quebra de seção para variarem dentro do mesmo documento.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 484, topic: topics[2],
      statement: 'O recurso do Microsoft Word que permite criar de forma automatizada centenas de cartas ou notificações personalizadas com nome, CPF e endereço de infratores a partir de uma base de dados em planilha denomina-se:',
      options: [
        { id: 'A', text: 'Mala Direta (Mail Merge).' },
        { id: 'B', text: 'Macro VBA.' },
        { id: 'C', text: 'AutoTexto estático.' },
        { id: 'D', text: 'SmartArt.' },
        { id: 'E', text: 'WordArt.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Mala Direta conecta o modelo de texto do Word a uma fonte de dados (Excel, Access, CSV) para gerar documentos personalizados em massa.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 485, topic: topics[2],
      statement: 'Para gerar um SUMÁRIO AUTOMÁTICO em um relatório pericial no Microsoft Word, é requisito indispensável que os títulos dos capítulos e subtítulos tenham sido formatados previamente com:',
      options: [
        { id: 'A', text: 'Estilos de Título (como Título 1, Título 2, Título 3).' },
        { id: 'B', text: 'Fonte Arial tamanho 20 em caixa alta.' },
        { id: 'C', text: 'Cor vermelha destacada.' },
        { id: 'D', text: 'Numeração manual digitada com pontinhos.' },
        { id: 'E', text: 'Marcadores de lista em formato de círculo.' }
      ],
      correctAnswer: 'A',
      explanation: 'O sumário automático rastreia e compila os níveis hierárquicos definidos pelos Estilos de Título (Heading 1, 2, 3) na guia Referências.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 486, topic: topics[2],
      statement: 'No Microsoft Word, o atalho de teclado utilizado para ALINHAR O TEXTO NO MODO JUSTIFICADO é:',
      options: [
        { id: 'A', text: 'Ctrl + J.' },
        { id: 'B', text: 'Ctrl + E (Centralizar).' },
        { id: 'C', text: 'Ctrl + Q (Alinhar à Esquerda).' },
        { id: 'D', text: 'Ctrl + G (Alinhar à Direita).' },
        { id: 'E', text: 'Ctrl + T (Selecionar Tudo).' }
      ],
      correctAnswer: 'A',
      explanation: 'Ctrl + J justifica o texto distribuindo-o uniformemente entre as margens esquerda e direita.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 487, topic: topics[2],
      statement: 'A extensão de arquivo padrão nativa do LibreOffice Writer para documentos de texto abertos (OpenDocument Text) é:',
      options: [
        { id: 'A', text: '.odt.' },
        { id: 'B', text: '.ods (Planilha Calc).' },
        { id: 'C', text: '.odp (Apresentação Impress).' },
        { id: 'D', text: '.docx.' },
        { id: 'E', text: '.pdf.' }
      ],
      correctAnswer: 'A',
      explanation: 'ODT = OpenDocument Text (Writer); ODS = OpenDocument Spreadsheet (Calc); ODP = OpenDocument Presentation (Impress).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 488, topic: topics[2],
      statement: 'No Microsoft Word, o atalho de teclado para SELECIONAR TODO O CONTEÚDO do documento é:',
      options: [
        { id: 'A', text: 'Ctrl + T.' },
        { id: 'B', text: 'Ctrl + A (que no Word abre documentos).' },
        { id: 'C', text: 'Ctrl + All.' },
        { id: 'D', text: 'Ctrl + Shift + T.' },
        { id: 'E', text: 'Alt + T.' }
      ],
      correctAnswer: 'A',
      explanation: 'No Word PT-BR: Ctrl + T = Selecionar Tudo (T de Todo); Ctrl + A = Abrir arquivo. No LibreOffice Writer: Ctrl + A = Selecionar Tudo.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 489, topic: topics[2],
      statement: 'O recurso do Word e do Writer que permite registrar, identificar visualmente e aprovar ou rejeitar todas as edições, inserções e exclusões feitas por múltiplos revisores em um documento técnico denomina-se:',
      options: [
        { id: 'A', text: 'Controlar Alterações (Track Changes).' },
        { id: 'B', text: 'Mala Direta.' },
        { id: 'C', text: 'Dicionário de Sinônimos.' },
        { id: 'D', text: 'Hifenização Automática.' },
        { id: 'E', text: 'Tradutor de Idiomas.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Controle de Alterações marca as edições com cores e balões laterais, permitindo ao autor aceitar ou rejeitar cada modificação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 490, topic: topics[2],
      statement: 'A ferramenta "Pincel de Formatação" (Format Painter) presente no Word tem como utilidade:',
      options: [
        { id: 'A', text: 'Copiar a formatação visual (fonte, tamanho, cor, espaçamento) de um trecho de texto e aplicá-la rapidamente a outro trecho.' },
        { id: 'B', text: 'Inserir desenhos vetoriais à mão livre.' },
        { id: 'C', text: 'Excluir marcas de quebra de parágrafo.' },
        { id: 'D', text: 'Corrigir erros gramaticais automaticamente.' },
        { id: 'E', text: 'Comprimir imagens para reduzir o tamanho do arquivo.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Pincel de Formatação clona o estilo visual de um texto selecionado e o aplica em outro destino com um clique.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 491, topic: topics[2],
      statement: 'No Word, para inserir uma NOTA DE RODAPÉ explicativa na parte inferior da página atual, o atalho de teclado é:',
      options: [
        { id: 'A', text: 'Alt + Ctrl + F.' },
        { id: 'B', text: 'Ctrl + F.' },
        { id: 'C', text: 'Shift + F.' },
        { id: 'D', text: 'Ctrl + Shift + N.' },
        { id: 'E', text: 'Alt + N.' }
      ],
      correctAnswer: 'A',
      explanation: 'Alt + Ctrl + F insere uma Nota de Rodapé (Footnote) no Word.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 492, topic: topics[2],
      statement: 'Para criar um arquivo em formato não editável com fidelidade visual de layout pronto para impressão em PDF a partir do Word ou Writer, o procedimento mais adequado é:',
      options: [
        { id: 'A', text: 'Arquivo -> Salvar Como / Exportar -> Selecionar formato PDF (*.pdf).' },
        { id: 'B', text: 'Renomear a extensão do arquivo no Windows Explorer de .docx para .pdf.' },
        { id: 'C', text: 'Copiar o texto e colar no Bloco de Notas.' },
        { id: 'D', text: 'Comprimir o arquivo em formato .zip.' },
        { id: 'E', text: 'Tirar uma foto da tela com celular.' }
      ],
      correctAnswer: 'A',
      explanation: 'Exportar diretamente pelo aplicativo gera o arquivo PDF compilado com fontes embutidas e layout preservado.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 493, topic: topics[2],
      statement: 'No Microsoft Word, o atalho de teclado utilizado para LOCALIZAR palavras ou expressões no texto é:',
      options: [
        { id: 'A', text: 'Ctrl + L.' },
        { id: 'B', text: 'Ctrl + F.' },
        { id: 'C', text: 'Ctrl + B.' },
        { id: 'D', text: 'Ctrl + U.' },
        { id: 'E', text: 'Alt + L.' }
      ],
      correctAnswer: 'A',
      explanation: 'No Word PT-BR: Ctrl + L = Localizar (Ctrl + U = Substituir). No LibreOffice Writer e navegadores: Ctrl + F = Localizar (Find).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 494, topic: topics[2],
      statement: 'No Word, o atalho para SUBSTITUIR termos no documento é:',
      options: [
        { id: 'A', text: 'Ctrl + U.' },
        { id: 'B', text: 'Ctrl + S.' },
        { id: 'C', text: 'Ctrl + H.' },
        { id: 'D', text: 'Ctrl + R.' },
        { id: 'E', text: 'Alt + S.' }
      ],
      correctAnswer: 'A',
      explanation: 'Ctrl + U abre a caixa Localizar e Substituir no Word PT-BR (no LibreOffice é Ctrl + H).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 495, topic: topics[2],
      statement: 'O caractere não imprimível que representa a marcação de fim de parágrafo no Word e no Writer é o símbolo:',
      options: [
        { id: 'A', text: '¶ (Pilcrow / P invertido).' },
        { id: 'B', text: '§ (Parágrafo jurídico).' },
        { id: 'C', text: '© (Copyright).' },
        { id: 'D', text: '® (Marca registrada).' },
        { id: 'E', text: '# (Cerquilha).' }
      ],
      correctAnswer: 'A',
      explanation: 'O símbolo ¶ (pilcrow) indica quebra de parágrafo quando o botão "Mostrar Tudo" (Ctrl + *) está ativo.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 4: Excel e Calc (496-510)
  const q_excel_calc = [
    {
      id: 496, topic: topics[3],
      statement: 'No Microsoft Excel, a fórmula =SE(B2>=7; "Aprovado"; "Reprovado") inserida em uma célula retornará "Aprovado" se o valor contido na célula B2 for:',
      options: [
        { id: 'A', text: 'Maior ou igual a 7.' },
        { id: 'B', text: 'Estritamente menor que 7.' },
        { id: 'C', text: 'Igual a zero.' },
        { id: 'D', text: 'Qualquer texto alfanumérico negativo.' },
        { id: 'E', text: 'Exatamente igual a 6,9.' }
      ],
      correctAnswer: 'A',
      explanation: 'A função SE avalia o teste lógico B2>=7; se verdadeiro, retorna o segundo argumento ("Aprovado"); se falso, o terceiro ("Reprovado").',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 497, topic: topics[3],
      statement: 'No Microsoft Excel e LibreOffice Calc, o símbolo de CIFRÃO ($) utilizado em uma referência de célula (ex: =$A$1) tem como função:',
      options: [
        { id: 'A', text: 'Fixar (travar) a coluna e a linha, tornando a referência ABSOLUTA para que não se altere ao ser copiada ou arrastada para outras células.' },
        { id: 'B', text: 'Formatar o número automaticamente como moeda real (R$).' },
        { id: 'C', text: 'Indicar que a célula contém um erro de cálculo financeiro.' },
        { id: 'D', text: 'Multiplicar o valor da célula por 100.' },
        { id: 'E', text: 'Converter o número em texto alfanumérico.' }
      ],
      correctAnswer: 'A',
      explanation: 'O $ cria referências absolutas ou mistas ($A$1 trava linha e coluna; $A1 trava coluna; A$1 trava linha).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 498, topic: topics[3],
      statement: 'No Excel, a função utilizada para contar o número de células dentro de um intervalo que atendem a um critério específico (por exemplo, contar quantas amostras tiveram turbidez acima de 5,0 uT) é a:',
      options: [
        { id: 'A', text: 'CONT.SE (ex: =CONT.SE(A1:A50; ">5,0")).' },
        { id: 'B', text: 'SOMA.' },
        { id: 'C', text: 'MÉDIA.SE.' },
        { id: 'D', text: 'CONT.NÚM.' },
        { id: 'E', text: 'PROCV.' }
      ],
      correctAnswer: 'A',
      explanation: 'CONT.SE conta o número de células em um intervalo que satisfazem uma condição lógica estipulada.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 499, topic: topics[3],
      statement: 'A função PROCV do Microsoft Excel realiza a busca de um valor:',
      options: [
        { id: 'A', text: 'Na primeira coluna à esquerda de uma tabela e retorna o valor de uma coluna indicada na mesma linha.' },
        { id: 'B', text: 'Na primeira linha superior de uma matriz e retorna o valor de uma linha inferior.' },
        { id: 'C', text: 'Em arquivos fechados no disco rígido sem abrir o programa.' },
        { id: 'D', text: 'Apenas em números pares inteiros.' },
        { id: 'E', text: 'Exclusivamente na internet em bancos de dados SQL.' }
      ],
      correctAnswer: 'A',
      explanation: 'PROCV (Pesquisa Vertical) busca o valor procurado na coluna 1 da matriz tabela e retorna a informação correspondente na coluna indicada pelo índice.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 500, topic: topics[3],
      statement: 'Se as células A1, A2, A3 e A4 contiverem, respectivamente, os valores 10, 20, 30 e 40, a fórmula =MÉDIA(A1:A4) retornará:',
      options: [
        { id: 'A', text: '25.' },
        { id: 'B', text: '100.' },
        { id: 'C', text: '20.' },
        { id: 'D', text: '30.' },
        { id: 'E', text: '50.' }
      ],
      correctAnswer: 'A',
      explanation: 'Média = (10 + 20 + 30 + 40) / 4 = 100 / 4 = 25.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 501, topic: topics[3],
      statement: 'No Excel, a mensagem de erro #DIV/0! exibida em uma célula indica que:',
      options: [
        { id: 'A', text: 'A fórmula tentou realizar uma divisão por zero ou por uma célula vazia.' },
        { id: 'B', text: 'O texto inserido não foi reconhecido como função válida.' },
        { id: 'C', text: 'A largura da coluna é insuficiente para exibir o número.' },
        { id: 'D', text: 'Ocorreu uma referência circular no cálculo.' },
        { id: 'E', text: 'O valor procurado não foi localizado na tabela.' }
      ],
      correctAnswer: 'A',
      explanation: '#DIV/0! (Division by Zero) ocorre quando um número é dividido por 0 ou por célula em branco.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 502, topic: topics[3],
      statement: 'A mensagem de erro #N/D (ou #N/A) em fórmulas do Excel (como no PROCV) significa que:',
      options: [
        { id: 'A', text: 'O valor pesquisado não está disponível ou não foi encontrado na matriz de busca.' },
        { id: 'B', text: 'A planilha está corrompida por vírus.' },
        { id: 'C', text: 'A fórmula contém uma divisão inválida.' },
        { id: 'D', text: 'O tipo de dado é incompatível com a operação matemática.' },
        { id: 'E', text: 'A memória do computador está cheia.' }
      ],
      correctAnswer: 'A',
      explanation: '#N/D significa "Não Disponível" (valor procurado não localizado).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 503, topic: topics[3],
      statement: 'No Excel, para SOMAR os valores do intervalo B1:B20 apenas quando o texto na coluna correspondente A1:A20 for igual a "Concluído", a função correta a ser utilizada é:',
      options: [
        { id: 'A', text: '=SOMASE(A1:A20; "Concluído"; B1:B20).' },
        { id: 'B', text: '=CONT.SE(A1:A20; "Concluído").' },
        { id: 'C', text: '=SOMA(A1:B20).' },
        { id: 'D', text: '=SE(A1:A20="Concluído"; B1:B20).' },
        { id: 'E', text: '=MÉDIA.SE(A1:A20; B1:B20).' }
      ],
      correctAnswer: 'A',
      explanation: 'Sintaxe do SOMASE: =SOMASE(intervalo_critério; critério; [intervalo_soma]).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 504, topic: topics[3],
      statement: 'No Excel, quando uma célula exibe uma sequência de caracteres "#####" (sustenidos), isso significa que:',
      options: [
        { id: 'A', text: 'A coluna não é larga o suficiente para exibir todo o número ou data formatada, ou há uma data negativa.' },
        { id: 'B', text: 'Ocorreu um erro de sintaxe grave na fórmula.' },
        { id: 'C', text: 'O arquivo foi protegido com senha forte.' },
        { id: 'D', text: 'A fórmula contém referências circulares infinitas.' },
        { id: 'E', text: 'O disco rígido está sem espaço de armazenamento.' }
      ],
      correctAnswer: 'A',
      explanation: '##### indica que a largura da coluna é estreita para o tamanho do número. Basta alargar a coluna para visualizar o valor.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 505, topic: topics[3],
      statement: 'A ferramenta do Excel que permite resumir, agrupar, analisar e cruzar grandes volumes de dados de uma tabela de forma dinâmica e interativa denomina-se:',
      options: [
        { id: 'A', text: 'Tabela Dinâmica (Pivot Table).' },
        { id: 'B', text: 'Validação de Dados simples.' },
        { id: 'C', text: 'Formatação Condicional básica.' },
        { id: 'D', text: 'Gerenciador de Cenários estáticos.' },
        { id: 'E', text: 'Atingir Meta.' }
      ],
      correctAnswer: 'A',
      explanation: 'Tabelas Dinâmicas permitem sintetizar e explorar dados multifatoriais com facilidade.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 506, topic: topics[3],
      statement: 'No Excel, a fórmula =MÁXIMO(15; 28; 42; 9; 35) retornará o valor:',
      options: [
        { id: 'A', text: '42.' },
        { id: 'B', text: '9.' },
        { id: 'C', text: '25,8.' },
        { id: 'D', text: '129.' },
        { id: 'E', text: '35.' }
      ],
      correctAnswer: 'A',
      explanation: 'A função MÁXIMO retorna o maior valor numérico do conjunto (42). A função MÍNIMO retornaria 9.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 507, topic: topics[3],
      statement: 'A extensão padrão de arquivo de pastas de trabalho do Microsoft Excel (versões 2007 em diante) é:',
      options: [
        { id: 'A', text: '.xlsx.' },
        { id: 'B', text: '.xls (formato legado 97-2003).' },
        { id: 'C', text: '.ods.' },
        { id: 'D', text: '.csv.' },
        { id: 'E', text: '.xml.' }
      ],
      correctAnswer: 'A',
      explanation: 'XLSX é o formato OpenXML padrão do Excel moderno.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 508, topic: topics[3],
      statement: 'No Excel, a combinação de funções =ÍNDICE(matriz; CORRESP(valor_procurado; vetor_busca; 0)) é amplamente utilizada em substituição ao PROCV porque:',
      options: [
        { id: 'A', text: 'Permite buscar valores em qualquer coluna e retornar resultados localizados à esquerda da coluna de busca, sem limitação de posição.' },
        { id: 'B', text: 'Funciona apenas quando a internet está desconectada.' },
        { id: 'C', text: 'Elimina a necessidade de fórmulas no Excel.' },
        { id: 'D', text: 'Gera gráficos 3D automáticos sem dados.' },
        { id: 'E', text: 'Calcula juros compostos sem taxa.' }
      ],
      correctAnswer: 'A',
      explanation: 'A combinação ÍNDICE + CORRESP supera as limitações do PROCV tradicional por permitir buscas bidirecionais (à esquerda ou à direita) e maior eficiência computacional.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 509, topic: topics[3],
      statement: 'A fórmula =HOJE() inserida no Excel retorna:',
      options: [
        { id: 'A', text: 'A data atual do sistema (dia, mês e ano).' },
        { id: 'B', text: 'A data e a hora atual com minutos e segundos (retornada por =AGORA()).' },
        { id: 'C', text: 'O dia da semana por extenso.' },
        { id: 'D', text: 'A quantidade de dias do ano bissexto.' },
        { id: 'E', text: 'O tempo de inicialização do Windows.' }
      ],
      correctAnswer: 'A',
      explanation: '=HOJE() retorna a data atual. =AGORA() retorna data e hora.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 510, topic: topics[3],
      statement: 'No Excel, para aplicar automaticamente a cor vermelha de fundo nas células cujos valores de DBO sejam maiores que 60 mg/L, utiliza-se o recurso de:',
      options: [
        { id: 'A', text: 'Formatação Condicional.' },
        { id: 'B', text: 'Validação de Dados.' },
        { id: 'C', text: 'Filtro Avançado.' },
        { id: 'D', text: 'Subtotal Automático.' },
        { id: 'E', text: 'Consolidar Planilhas.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Formatação Condicional altera a aparência visual (cores, ícones, barras) das células com base em regras e valores.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 5: PowerPoint e Impress (511-525)
  const q_ppt_impress = [
    {
      id: 511, topic: topics[4],
      statement: 'No Microsoft PowerPoint, a tecla de atalho utilizada para INICIAR A APRESENTAÇÃO DE SLIDES a partir do primeiro slide (do início) é:',
      options: [
        { id: 'A', text: 'F5.' },
        { id: 'B', text: 'Shift + F5 (inicia do slide atual).' },
        { id: 'C', text: 'F1.' },
        { id: 'D', text: 'Ctrl + F5.' },
        { id: 'E', text: 'Alt + F5.' }
      ],
      correctAnswer: 'A',
      explanation: 'F5 inicia a apresentação a partir do Slide 1. Shift + F5 inicia a partir do slide selecionado no momento.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 512, topic: topics[4],
      statement: 'No PowerPoint, a tecla de atalho para iniciar a apresentação DE SLIDES A PARTIR DO SLIDE ATUAL (onde o orador está editando) é:',
      options: [
        { id: 'A', text: 'Shift + F5.' },
        { id: 'B', text: 'F5.' },
        { id: 'C', text: 'Ctrl + P.' },
        { id: 'D', text: 'Alt + Enter.' },
        { id: 'E', text: 'F12.' }
      ],
      correctAnswer: 'A',
      explanation: 'Shift + F5 inicia no slide atual.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 513, topic: topics[4],
      statement: 'O recurso do PowerPoint que armazena informações sobre o tema, fontes, cores, logotipo e posicionamento de caixas de texto para garantir a padronização visual de todos os slides da apresentação é o:',
      options: [
        { id: 'A', text: 'Slide Mestre (Slide Master).' },
        { id: 'B', text: 'Álbum de Fotografias.' },
        { id: 'C', text: 'Painel de Seleção simples.' },
        { id: 'D', text: 'WordArt.' },
        { id: 'E', text: 'Testar Intervalos.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Slide Mestre é o modelo principal que controla o layout e a formatação global de toda a apresentação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 514, topic: topics[4],
      statement: 'A diferença conceitual entre "Transição de Slides" e "Animação" no PowerPoint é:',
      options: [
        { id: 'A', text: 'Transição é o efeito visual aplicado na mudança de um slide para o outro; Animação é o efeito aplicado a elementos específicos dentro de um mesmo slide (como textos, imagens e formas).' },
        { id: 'B', text: 'Transição aplica-se apenas a áudio e animação apenas a vídeos.' },
        { id: 'C', text: 'Não há diferença, são termos sinônimos.' },
        { id: 'D', text: 'Transição é exclusiva do LibreOffice Impress e animação do Word.' },
        { id: 'E', text: 'Animação é a exportação para PDF.' }
      ],
      correctAnswer: 'A',
      explanation: 'Transições operam na passagem entre telas/slides (ex: Esmaecer, Empurrão); Animações atuam nos objetos internos (Entrada, Ênfase, Saída).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 515, topic: topics[4],
      statement: 'O "Modo de Exibição do Apresentador" (Presenter View) no PowerPoint permite que o palestrante:',
      options: [
        { id: 'A', text: 'Visualize em sua tela privada o slide atual, o próximo slide, anotações e cronômetro, enquanto a plateia visualiza apenas o slide projetado em tela cheia.' },
        { id: 'B', text: 'Grave vídeos com inteligência artificial sem microfone.' },
        { id: 'C', text: 'Bloqueie a internet da sala de reuniões.' },
        { id: 'D', text: 'Traduza o discurso oral para 50 idiomas simultaneamente.' },
        { id: 'E', text: 'Imprima os slides em 3D.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Modo do Apresentador separa a visualização do orador (com notas e prévias) da tela do projetor público.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 516, topic: topics[4],
      statement: 'Para encerrar uma apresentação de slides em andamento e retornar à tela de edição no PowerPoint ou Impress, pressiona-se a tecla:',
      options: [
        { id: 'A', text: 'Esc.' },
        { id: 'B', text: 'Enter.' },
        { id: 'C', text: 'Espaço.' },
        { id: 'D', text: 'Tab.' },
        { id: 'E', text: 'Backspace.' }
      ],
      correctAnswer: 'A',
      explanation: 'A tecla Esc encerra imediatamente o modo de apresentação em tela cheia.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 517, topic: topics[4],
      statement: 'A extensão de arquivo nativa das apresentações criadas no LibreOffice Impress é:',
      options: [
        { id: 'A', text: '.odp.' },
        { id: 'B', text: '.pptx.' },
        { id: 'C', text: '.odt.' },
        { id: 'D', text: '.ods.' },
        { id: 'E', text: '.odg.' }
      ],
      correctAnswer: 'A',
      explanation: 'ODP = OpenDocument Presentation.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 518, topic: topics[4],
      statement: 'No PowerPoint, o atalho de teclado para CRIAR UM NOVO SLIDE na apresentação atual é:',
      options: [
        { id: 'A', text: 'Ctrl + M.' },
        { id: 'B', text: 'Ctrl + N (que abre uma nova apresentação em branco).' },
        { id: 'C', text: 'Ctrl + S.' },
        { id: 'D', text: 'Alt + M.' },
        { id: 'E', text: 'Ctrl + Shift + S.' }
      ],
      correctAnswer: 'A',
      explanation: 'Ctrl + M insere um Novo Slide. Ctrl + N abre uma Nova Apresentação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 519, topic: topics[4],
      statement: 'No PowerPoint, a extensão de arquivo que salva a apresentação no formato "Apresentação de Slides do PowerPoint" (que abre diretamente em modo de exibição de tela cheia com duplo clique) é:',
      options: [
        { id: 'A', text: '.ppsx.' },
        { id: 'B', text: '.pptx.' },
        { id: 'C', text: '.potx (Modelo).' },
        { id: 'D', text: '.pdf.' },
        { id: 'E', text: '.pptm.' }
      ],
      correctAnswer: 'A',
      explanation: 'PPSX abre diretamente a apresentação em tela cheia (Show). PPTX abre no modo de edição.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 520, topic: topics[4],
      statement: 'Durante uma apresentação de slides em tela cheia no PowerPoint, para transformar o ponteiro do mouse temporariamente em uma CANETA DE DESENHO para anotações manuais, utiliza-se o atalho:',
      options: [
        { id: 'A', text: 'Ctrl + P.' },
        { id: 'B', text: 'Ctrl + A (Seta).' },
        { id: 'C', text: 'Ctrl + E (Borracha).' },
        { id: 'D', text: 'Ctrl + L (Apontador Laser).' },
        { id: 'E', text: 'Ctrl + M.' }
      ],
      correctAnswer: 'A',
      explanation: 'Durante a apresentação: Ctrl + P ativa a Caneta (Pen); Ctrl + A retorna à Seta (Arrow); Ctrl + E ativa a Borracha (Eraser); Ctrl + L ativa o Laser.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 521, topic: topics[4],
      statement: 'Para ocultar temporariamente o slide projetado e exibir uma TELA TOTALMENTE PRETA durante a apresentação no PowerPoint, o apresentador deve pressionar a tecla:',
      options: [
        { id: 'A', text: 'B (ou ponto \'.\').' },
        { id: 'B', text: 'W (que exibe tela branca).' },
        { id: 'C', text: 'F1.' },
        { id: 'D', text: 'Shift.' },
        { id: 'E', text: 'Tab.' }
      ],
      correctAnswer: 'A',
      explanation: 'Pressionar \'B\' (Black) escurece a tela para preta. Pressionar \'W\' (White) clareia a tela para branca.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 522, topic: topics[4],
      statement: 'O recurso do PowerPoint que permite gravar a narração de voz sincronizada com o avanço dos slides para criar videoaulas ou apresentações autônomas denomina-se:',
      options: [
        { id: 'A', text: 'Gravar Apresentação de Slides (Record Slide Show).' },
        { id: 'B', text: 'SmartArt dinâmico.' },
        { id: 'C', text: 'Mala Direta.' },
        { id: 'D', text: 'WordArt com áudio.' },
        { id: 'E', text: 'AutoFiltro.' }
      ],
      correctAnswer: 'A',
      explanation: 'Gravar Apresentação grava áudio, vídeo de webcam, gestos de caneta e tempos de slide.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 523, topic: topics[4],
      statement: 'No PowerPoint, para DUPLICAR um slide selecionado instantaneamente, o atalho mais prático é:',
      options: [
        { id: 'A', text: 'Ctrl + D.' },
        { id: 'B', text: 'Ctrl + C e Ctrl + V.' },
        { id: 'C', text: 'Ctrl + K.' },
        { id: 'D', text: 'Alt + D.' },
        { id: 'E', text: 'Shift + D.' }
      ],
      correctAnswer: 'A',
      explanation: 'Ctrl + D duplica o slide ou objeto selecionado em uma única etapa.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 524, topic: topics[4],
      statement: 'Para criar diagramas visuais profissionais de processos, listas hierárquicas, ciclos e organogramas no PowerPoint com facilidade, utiliza-se o recurso:',
      options: [
        { id: 'A', text: 'SmartArt.' },
        { id: 'B', text: 'WordArt.' },
        { id: 'C', text: 'ClipArt antigo.' },
        { id: 'D', text: 'Caixa de texto comum.' },
        { id: 'E', text: 'Tabela estática.' }
      ],
      correctAnswer: 'A',
      explanation: 'SmartArt oferece diagramas predefinidos de processos, ciclos, matrizes e pirâmides.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 525, topic: topics[4],
      statement: 'No PowerPoint, a ferramenta que permite testar e registrar os tempos gastos em cada slide para ajustar a fluência do discurso antes do evento público é:',
      options: [
        { id: 'A', text: 'Testar Intervalos (Rehearse Timings).' },
        { id: 'B', text: 'Cronômetro regressivo de tela.' },
        { id: 'C', text: 'Verificador de Acessibilidade.' },
        { id: 'D', text: 'Inspetor de Documento.' },
        { id: 'E', text: 'Compactador de Mídia.' }
      ],
      correctAnswer: 'A',
      explanation: 'Testar Intervalos inicia a apresentação com cronômetro gravando a duração de cada slide para apresentações automáticas.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 6: Redes e Protocolos TCP/IP (526-540)
  const q_redes = [
    {
      id: 526, topic: topics[5],
      statement: 'O protocolo da camada de aplicação do modelo TCP/IP responsável pela resolução e tradução de nomes de domínio amigáveis (como www.gov.br) em seus respectivos endereços IP numéricos denomina-se:',
      options: [
        { id: 'A', text: 'DNS (Domain Name System).' },
        { id: 'B', text: 'DHCP.' },
        { id: 'C', text: 'HTTP.' },
        { id: 'D', text: 'FTP.' },
        { id: 'E', text: 'SNMP.' }
      ],
      correctAnswer: 'A',
      explanation: 'O DNS funciona como a "lista telefônica" da internet, traduzindo URLs legíveis para humanos em endereços IP roteáveis.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 527, topic: topics[5],
      statement: 'O protocolo que atribui AUTOMATICAMENTE endereços IP dinâmicos, máscaras de sub-rede, gateway padrão e servidores DNS aos computadores conectados a uma rede local é o:',
      options: [
        { id: 'A', text: 'DHCP (Dynamic Host Configuration Protocol).' },
        { id: 'B', text: 'DNS.' },
        { id: 'C', text: 'ICMP.' },
        { id: 'D', text: 'NAT.' },
        { id: 'E', text: 'ARP.' }
      ],
      correctAnswer: 'A',
      explanation: 'O DHCP automatiza a configuração de rede dos dispositivos clientes sem necessidade de configuração IP manual.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 528, topic: topics[5],
      statement: 'A diferença fundamental entre os protocolos de transporte TCP (Transmission Control Protocol) e UDP (User Datagram Protocol) é que o TCP:',
      options: [
        { id: 'A', text: 'É orientado à conexão, confiável, garante a entrega em ordem de todos os pacotes e realiza controle de fluxo e retransmissão de dados perdidos.' },
        { id: 'B', text: 'É não orientado à conexão e não garante a entrega (priorizando velocidade, como em transmissões de streaming de vídeo ao vivo).' },
        { id: 'C', text: 'Opera apenas em redes sem fio Wi-Fi.' },
        { id: 'D', text: 'É um protocolo de criptografia quântica.' },
        { id: 'E', text: 'Não utiliza portas lógicas de comunicação.' }
      ],
      correctAnswer: 'A',
      explanation: 'TCP = confiável, orientado à conexão (handshake de 3 vias), garante integridade. UDP = não orientado à conexão, sem garantia de entrega, rápido (ideal para streaming e VoIP).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 529, topic: topics[5],
      statement: 'Os protocolos padronizados da internet utilizados, respectivamente, para o ENVIO (saída) de mensagens de correio eletrônico e para o RECEBIMENTO/SINCRONIZAÇÃO de e-mails em múltiplos dispositivos mantendo as mensagens no servidor são:',
      options: [
        { id: 'A', text: 'SMTP (envio) e IMAP (recebimento com sincronização).' },
        { id: 'B', text: 'POP3 (envio) e SMTP (recebimento).' },
        { id: 'C', text: 'HTTP (envio) e FTP (recebimento).' },
        { id: 'D', text: 'DNS (envio) e DHCP (recebimento).' },
        { id: 'E', text: 'SSH (envio) e Telnet (recebimento).' }
      ],
      correctAnswer: 'A',
      explanation: 'SMTP = envio de e-mails. IMAP = sincronização de e-mails mantendo-os no servidor. POP3 = download dos e-mails descarregando-os localmente.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 530, topic: topics[5],
      statement: 'O protocolo HTTPS (Hypertext Transfer Protocol Secure) garante a confidencialidade e integridade da comunicação entre o navegador do usuário e o servidor web por meio da utilização de criptografia:',
      options: [
        { id: 'A', text: 'SSL / TLS (Transport Layer Security).' },
        { id: 'B', text: 'WEP antigo.' },
        { id: 'C', text: 'ASCII simples.' },
        { id: 'D', text: 'Base64 desprotegido.' },
        { id: 'E', text: 'Código Morse digital.' }
      ],
      correctAnswer: 'A',
      explanation: 'O HTTPS adiciona a camada de segurança TLS/SSL sobre o protocolo HTTP, operando na porta TCP 443 com certificados digitais X.509.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 531, topic: topics[5],
      statement: 'A topologia física de rede local em que todos os computadores estão conectados a um dispositivo concentrador central (como um Switch), de modo que a falha em um cabo individual não derruba a comunicação dos demais computadores, denomina-se:',
      options: [
        { id: 'A', text: 'Topologia em Estrela (Star).' },
        { id: 'B', text: 'Topologia em Barramento (Bus).' },
        { id: 'C', text: 'Topologia em Anel (Ring).' },
        { id: 'D', text: 'Topologia Ponto a Ponto isolada.' },
        { id: 'E', text: 'Topologia Linear aberta.' }
      ],
      correctAnswer: 'A',
      explanation: 'A topologia em Estrela é a mais utilizada hoje em redes Ethernet, utilizando switches como nó central de comutação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 532, topic: topics[5],
      statement: 'Um endereço IP versão 4 (IPv4) é composto por:',
      options: [
        { id: 'A', text: '32 bits (divididos em 4 octetos decimais separados por pontos, ex: 192.168.1.1).' },
        { id: 'B', text: '128 bits em formato hexadecimal.' },
        { id: 'C', text: '64 bits binários.' },
        { id: 'D', text: '16 caracteres alfabéticos.' },
        { id: 'E', text: '8 bytes hexadecimais.' }
      ],
      correctAnswer: 'A',
      explanation: 'IPv4 possui 32 bits (4 bytes de 0 a 255). O IPv6 possui 128 bits representados em hexadecimal.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 533, topic: topics[5],
      statement: 'O novo protocolo de endereçamento da internet IPv6 foi desenvolvido para substituir o IPv4 devido ao esgotamento dos endereços globais e utiliza uma estrutura de endereçamento de:',
      options: [
        { id: 'A', text: '128 bits (permitindo cerca de 3,4 · 10³⁸ endereços únicos).' },
        { id: 'B', text: '64 bits.' },
        { id: 'C', text: '48 bits.' },
        { id: 'D', text: '256 bits.' },
        { id: 'E', text: '32 bits.' }
      ],
      correctAnswer: 'A',
      explanation: 'O IPv6 tem 128 bits, garantindo endereços praticamente infinitos (340 undecilhões de endereços).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 534, topic: topics[5],
      statement: 'O comando utilitário de terminal que envia pacotes ICMP Echo Request para testar a conectividade de rede e o tempo de resposta (latência) com outro host ou servidor denomina-se:',
      options: [
        { id: 'A', text: 'ping.' },
        { id: 'B', text: 'ipconfig.' },
        { id: 'C', text: 'netstat.' },
        { id: 'D', text: 'tracert.' },
        { id: 'E', text: 'nslookup.' }
      ],
      correctAnswer: 'A',
      explanation: 'O ping mede a latência e perda de pacotes entre dois nós de rede usando protocolo ICMP.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 535, topic: topics[5],
      statement: 'No Windows, o comando de linha de comando que exibe o endereço IP, máscara de sub-rede e gateway padrão de todas as placas de rede do computador é o:',
      options: [
        { id: 'A', text: 'ipconfig (ou ipconfig /all).' },
        { id: 'B', text: 'ifconfig.' },
        { id: 'C', text: 'netsh.' },
        { id: 'D', text: 'route print.' },
        { id: 'E', text: 'hostname.' }
      ],
      correctAnswer: 'A',
      explanation: 'ipconfig é o comando nativo do Windows (no Linux usa-se ip addr ou ifconfig).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 536, topic: topics[5],
      statement: 'O protocolo que permite a transferência segura e criptografada de arquivos entre computadores em rede, operando sobre o protocolo SSH na porta 22, é o:',
      options: [
        { id: 'A', text: 'SFTP (SSH File Transfer Protocol).' },
        { id: 'B', text: 'FTP sem autenticação.' },
        { id: 'C', text: 'Telnet.' },
        { id: 'D', text: 'TFTP.' },
        { id: 'E', text: 'HTTP puro.' }
      ],
      correctAnswer: 'A',
      explanation: 'SFTP roda sobre túnel SSH criptografado (porta 22), garantindo privacidade e autenticidade na transferência de arquivos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 537, topic: topics[5],
      statement: 'O dispositivo de rede que opera na Camada 3 (Rede) do modelo OSI e tem a função primordial de encaminhar pacotes de dados entre redes distintas escolhendo a melhor rota é o:',
      options: [
        { id: 'A', text: 'Roteador (Router).' },
        { id: 'B', text: 'Hub (Repetidor multiporta de camada 1).' },
        { id: 'C', text: 'Switch de camada 2 pura.' },
        { id: 'D', text: 'Cabo de par trançado UTP.' },
        { id: 'E', text: 'Placa de rede física.' }
      ],
      correctAnswer: 'A',
      explanation: 'O roteador conecta redes diferentes (LAN e WAN/Internet), roteando pacotes com base em tabelas de roteamento e endereços IP.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 538, topic: topics[5],
      statement: 'A faixa de endereços IPv4 privados de Classe C reservada para redes locais residenciais e de pequenos escritórios pela RFC 1918 é:',
      options: [
        { id: 'A', text: '192.168.0.0 a 192.168.255.255.' },
        { id: 'B', text: '10.0.0.0 a 10.255.255.255.' },
        { id: 'C', text: '172.16.0.0 a 172.31.255.255.' },
        { id: 'D', text: '127.0.0.0 a 127.255.255.255 (Loopback).' },
        { id: 'E', text: '8.8.8.8 a 8.8.4.4.' }
      ],
      correctAnswer: 'A',
      explanation: 'Faixas privadas RFC 1918: Classe A (10.0.0.0/8); Classe B (172.16.0.0/12); Classe C (192.168.0.0/16).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 539, topic: topics[5],
      statement: 'O protocolo seguro utilizado para ACESSO REMOTO e administração de servidores Linux via linha de comando criptografada que substituiu o inseguro Telnet é o:',
      options: [
        { id: 'A', text: 'SSH (Secure Shell - porta TCP 22).' },
        { id: 'B', text: 'RDP.' },
        { id: 'C', text: 'VNC.' },
        { id: 'D', text: 'SNMP.' },
        { id: 'E', text: 'NTP.' }
      ],
      correctAnswer: 'A',
      explanation: 'SSH fornece sessão de terminal criptografada e autenticação por chaves públicas/privadas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 540, topic: topics[5],
      statement: 'O serviço de rede que mapeia e converte múltiplos endereços IPs privados de uma rede local em um único endereço IP público válido para navegação na internet denomina-se:',
      options: [
        { id: 'A', text: 'NAT (Network Address Translation).' },
        { id: 'B', text: 'VLAN.' },
        { id: 'C', text: 'VPN.' },
        { id: 'D', text: 'DMZ.' },
        { id: 'E', text: 'Proxy reverso.' }
      ],
      correctAnswer: 'A',
      explanation: 'O NAT traduz endereços de rede privada interna em IP público da operadora.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 7: Navegadores e Busca (541-555)
  const q_navegadores_busca = [
    {
      id: 541, topic: topics[6],
      statement: 'Ao utilizar o modo de NAVEGAÇÃO ANÔNIMA (ou InPrivate) em navegadores como Google Chrome, Mozilla Firefox e Microsoft Edge, o navegador:',
      options: [
        { id: 'A', text: 'Não salva no computador local o histórico de navegação, cookies, dados de formulários e arquivos temporários após o fechamento de todas as janelas anônimas.' },
        { id: 'B', text: 'Torna o usuário 100% invisível perante o provedor de internet, hackers e administradores da rede corporativa.' },
        { id: 'C', text: 'Impede a contaminação por qualquer vírus ou malware.' },
        { id: 'D', text: 'Criptografa toda a internet globalmente.' },
        { id: 'E', text: 'Permite acessar sites pagos gratuitamente.' }
      ],
      correctAnswer: 'A',
      explanation: 'A navegação anônima não guarda histórico, cookies e cache localmente na máquina, mas NÃO esconde a atividade do provedor de internet ou da rede local.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 542, topic: topics[6],
      statement: 'No mecanismo de busca do Google, o operador avançado utilizado para pesquisar EXCLUSIVAMENTE dentro de um determinado domínio ou site governamental (por exemplo, buscar decretos apenas no site do planalto) é o:',
      options: [
        { id: 'A', text: 'site: (ex: "saneamento básico" site:planalto.gov.br).' },
        { id: 'B', text: 'filetype:.' },
        { id: 'C', text: 'inurl:.' },
        { id: 'D', text: 'intitle:.' },
        { id: 'E', text: 'related:.' }
      ],
      correctAnswer: 'A',
      explanation: 'O operador "site:" restringe os resultados ao domínio especificado.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 543, topic: topics[6],
      statement: 'Para pesquisar no Google por arquivos que estejam EXCLUSIVAMENTE no formato PDF, o operador correto é:',
      options: [
        { id: 'A', text: 'filetype:pdf (ou ext:pdf).' },
        { id: 'B', text: 'format:pdf.' },
        { id: 'C', text: 'doc:pdf.' },
        { id: 'D', text: 'type:pdf.' },
        { id: 'E', text: 'is:pdf.' }
      ],
      correctAnswer: 'A',
      explanation: 'filetype:pdf restringe a busca a documentos em formato PDF.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 544, topic: topics[6],
      statement: 'Para realizar uma pesquisa no Google por uma FRASE EXATA e na ordem rigorosa das palavras, deve-se colocar a expressão entre:',
      options: [
        { id: 'A', text: 'Aspas duplas (" ").' },
        { id: 'B', text: 'Parênteses ( ).' },
        { id: 'C', text: 'Colchetes [ ].' },
        { id: 'D', text: 'Chaves { }.' },
        { id: 'E', text: 'Barras / /.' }
      ],
      correctAnswer: 'A',
      explanation: 'Aspas duplas pesquisam a correspondência exata da sequência de palavras.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 545, topic: topics[6],
      statement: 'No Google Chrome, o atalho de teclado padronizado para ABRIR UMA NOVA GUIA no navegador é:',
      options: [
        { id: 'A', text: 'Ctrl + T.' },
        { id: 'B', text: 'Ctrl + N (Nova Janela).' },
        { id: 'C', text: 'Ctrl + W (Fechar Guia).' },
        { id: 'D', text: 'Ctrl + J (Downloads).' },
        { id: 'E', text: 'Ctrl + H (Histórico).' }
      ],
      correctAnswer: 'A',
      explanation: 'Ctrl + T abre Nova Guia (Tab). Ctrl + W fecha a guia ativa; Ctrl + N abre nova janela.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 546, topic: topics[6],
      statement: 'Para REABRIR A ÚLTIMA GUIA FECHADA acidentalmente no Google Chrome ou Edge, o atalho de teclado é:',
      options: [
        { id: 'A', text: 'Ctrl + Shift + T.' },
        { id: 'B', text: 'Ctrl + Shift + W.' },
        { id: 'C', text: 'Ctrl + Z.' },
        { id: 'D', text: 'Alt + Z.' },
        { id: 'E', text: 'Ctrl + Shift + N.' }
      ],
      correctAnswer: 'A',
      explanation: 'Ctrl + Shift + T restaura as abas/guias recentemente fechadas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 547, topic: topics[6],
      statement: 'Os COOKIES em navegadores web são definidos como:',
      options: [
        { id: 'A', text: 'Pequenos arquivos de texto gravados no computador do usuário pelos sites visitados para armazenar preferências, sessões de login e dados de navegação.' },
        { id: 'B', text: 'Vírus de computador que apagam arquivos do disco rígido.' },
        { id: 'C', text: 'Programas executáveis de aceleração de placa de vídeo.' },
        { id: 'D', text: 'Servidores DNS dedicados da empresa.' },
        { id: 'E', text: 'Mecanismos de busca por voz.' }
      ],
      correctAnswer: 'A',
      explanation: 'Cookies guardam dados de estado e identificação do usuário entre requisições HTTP.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 548, topic: topics[6],
      statement: 'No Google Chrome, o atalho de teclado que abre diretamente a página de DOWNLOADS é:',
      options: [
        { id: 'A', text: 'Ctrl + J.' },
        { id: 'B', text: 'Ctrl + H (Histórico).' },
        { id: 'C', text: 'Ctrl + D (Favoritar).' },
        { id: 'D', text: 'Ctrl + P (Imprimir).' },
        { id: 'E', text: 'Ctrl + F (Buscar).' }
      ],
      correctAnswer: 'A',
      explanation: 'Ctrl + J abre os Downloads; Ctrl + H abre o Histórico.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 549, topic: topics[6],
      statement: 'O recurso dos navegadores web que armazena cópias temporárias de imagens, folhas de estilo CSS e scripts para acelerar o carregamento em visitas futuras denomina-se:',
      options: [
        { id: 'A', text: 'Memória Cache do navegador.' },
        { id: 'B', text: 'Histórico de favoritos.' },
        { id: 'C', text: 'Certificado SSL.' },
        { id: 'D', text: 'Proxy local.' },
        { id: 'E', text: 'Firewall de sessão.' }
      ],
      correctAnswer: 'A',
      explanation: 'A memória cache web armazena elementos estáticos para evitar downloads repetitivos e acelerar o acesso.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 550, topic: topics[6],
      statement: 'Para adicionar a página web atual aos FAVORITOS no Chrome, Firefox ou Edge, o atalho é:',
      options: [
        { id: 'A', text: 'Ctrl + D.' },
        { id: 'B', text: 'Ctrl + B.' },
        { id: 'C', text: 'Ctrl + F.' },
        { id: 'D', text: 'Alt + D.' },
        { id: 'E', text: 'Ctrl + S.' }
      ],
      correctAnswer: 'A',
      explanation: 'Ctrl + D adiciona a página aos favoritos/bookmarks.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 551, topic: topics[6],
      statement: 'O operador booleano de EXCLUSÃO utilizado no Google para remover resultados indesejados da pesquisa é o:',
      options: [
        { id: 'A', text: 'Sinal de menos (-) grudado na palavra a excluir (ex: "energia solar" -painel).' },
        { id: 'B', text: 'Sinal de mais (+).' },
        { id: 'C', text: 'Palavra NOT em minúsculas.' },
        { id: 'D', text: 'Ponto de exclamação (!).' },
        { id: 'E', text: 'Cerquilha (#).' }
      ],
      correctAnswer: 'A',
      explanation: 'O hífen/menos (-) antes de uma palavra exclui termos da busca no Google.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 552, topic: topics[6],
      statement: 'A tecla de atalho F11 na maioria dos navegadores web aciona o modo de:',
      options: [
        { id: 'A', text: 'Tela Inteira (Full Screen).' },
        { id: 'B', text: 'Impressão direta.' },
        { id: 'C', text: 'Inspeção de código-fonte.' },
        { id: 'D', text: 'Tradução automática.' },
        { id: 'E', text: 'Fechamento de guias.' }
      ],
      correctAnswer: 'A',
      explanation: 'F11 alterna a exibição em tela inteira sem barras de navegação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 553, topic: topics[6],
      statement: 'Para posicionar o cursor diretamente na BARRA DE ENDEREÇOS / PESQUISA do navegador, pode-se utilizar a tecla de atalho:',
      options: [
        { id: 'A', text: 'Alt + D (ou Ctrl + L).' },
        { id: 'B', text: 'Ctrl + B.' },
        { id: 'C', text: 'Ctrl + Shift + Esc.' },
        { id: 'D', text: 'F1.' },
        { id: 'E', text: 'Alt + F4.' }
      ],
      correctAnswer: 'A',
      explanation: 'Alt + D, Ctrl + L ou F6 selecionam o texto da barra de endereços do navegador.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 554, topic: topics[6],
      statement: 'No Google, para pesquisar por termos sinônimos ou alternativos (ex: resíduos OR lixo), o operador booleano OR deve ser grafado:',
      options: [
        { id: 'A', text: 'Em letras MAIÚSCULAS (OR) ou utilizando o caractere barra vertical (|).' },
        { id: 'B', text: 'Apenas em minúsculas (or).' },
        { id: 'C', text: 'Entre colchetes [ou].' },
        { id: 'D', text: 'Com ponto e vírgula.' },
        { id: 'E', text: 'Com o símbolo de porcentagem.' }
      ],
      correctAnswer: 'A',
      explanation: 'O operador booleano OR no Google deve ser escrito em maiúsculas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 555, topic: topics[6],
      statement: 'Ao clicar com o botão do meio do mouse (roda do scroll) sobre um link em uma página web no navegador, o comportamento padrão é:',
      options: [
        { id: 'A', text: 'Abrir o link em uma nova guia em segundo plano.' },
        { id: 'B', text: 'Fechar o navegador.' },
        { id: 'C', text: 'Salvar a página como PDF.' },
        { id: 'D', text: 'Bloquear o site.' },
        { id: 'E', text: 'Limpar os cookies.' }
      ],
      correctAnswer: 'A',
      explanation: 'O clique com o botão do meio (scroll) abre links em novas abas diretamente.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 8: Segurança da Informação e Malwares (556-570)
  const q_seguranca_malware = [
    {
      id: 556, topic: topics[7],
      statement: 'O tipo de malware destrutivo e extorsivo que CRIPTOGRAFA os arquivos e bancos de dados da vítima, tornando-os inacessíveis, e exige o pagamento de um resgate financeiro (geralmente em criptomoedas como Bitcoin) para fornecer a chave de descriptografia denomina-se:',
      options: [
        { id: 'A', text: 'Ransomware (ex: WannaCry).' },
        { id: 'B', text: 'Spyware.' },
        { id: 'C', text: 'Adware.' },
        { id: 'D', text: 'Keylogger.' },
        { id: 'E', text: 'Spam.' }
      ],
      correctAnswer: 'A',
      explanation: 'Ransomware é o código malicioso que sequestra dados mediante criptografia exigindo resgate (ransom).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 557, topic: topics[7],
      statement: 'A técnica de golpe cibernético na qual criminosos enviam e-mails, mensagens de WhatsApp ou criam páginas falsas fraudulentas imitando instituições bancárias ou órgãos governamentais para enganar a vítima e roubar senhas e dados pessoais confidenciais é denominada:',
      options: [
        { id: 'A', text: 'Phishing.' },
        { id: 'B', text: 'Trojan Horse.' },
        { id: 'C', text: 'Worm.' },
        { id: 'D', text: 'Rootkit.' },
        { id: 'E', text: 'Sniffing.' }
      ],
      correctAnswer: 'A',
      explanation: 'Phishing (pescaria) é a fraude de engenharia social que induz a vítima a entregar credenciais em páginas clonadas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 558, topic: topics[7],
      statement: 'O programa malicioso que se propaga automaticamente através de redes de computadores explorando vulnerabilidades de segurança do sistema, SEM a necessidade de se anexar a um arquivo hospedeiro ou de intervenção do usuário, denomina-se:',
      options: [
        { id: 'A', text: 'Worm (Verme de rede).' },
        { id: 'B', text: 'Vírus tradicional.' },
        { id: 'C', text: 'Cavalo de Troia.' },
        { id: 'D', text: 'Cookie analítico.' },
        { id: 'E', text: 'Scriptlet.' }
      ],
      correctAnswer: 'A',
      explanation: 'Worms são autônomos e se propagam sozinhos pela rede. Vírus tradicionais exigem hospedeiro e execução pelo usuário.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 559, topic: topics[7],
      statement: 'O malware disfarçado de um programa útil, inofensivo ou legítimo (como um jogo, utilitário ou protetor de tela) que, ao ser executado pelo usuário, abre portas secretas de comunicação para invasores tomarem o controle da máquina, é o:',
      options: [
        { id: 'A', text: 'Cavalo de Troia (Trojan Horse).' },
        { id: 'B', text: 'Worm.' },
        { id: 'C', text: 'Botnet.' },
        { id: 'D', text: 'Firewall de hardware.' },
        { id: 'E', text: 'Patch de correção.' }
      ],
      correctAnswer: 'A',
      explanation: 'Trojan (Cavalo de Troia) aparenta ser legítimo para enganar o usuário e executar funções maliciosas ocultas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 560, topic: topics[7],
      statement: 'O tipo de software espião (Spyware) desenvolvido especificamente para capturar e gravar todas as TECLAS DIGITADAS pelo usuário no teclado físico para roubar senhas e mensagens é o:',
      options: [
        { id: 'A', text: 'Keylogger.' },
        { id: 'B', text: 'Screenlogger (que grava telas).' },
        { id: 'C', text: 'Adware.' },
        { id: 'D', text: 'Ransomware.' },
        { id: 'E', text: 'Bootloader.' }
      ],
      correctAnswer: 'A',
      explanation: 'Keylogger registra as teclas digitadas no teclado.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 561, topic: topics[7],
      statement: 'O malware sofisticado projetado para se esconder profundamente no núcleo do sistema operacional (Kernel), ocultando a presença de outros arquivos maliciosos e processos dos softwares antivírus comuns, denomina-se:',
      options: [
        { id: 'A', text: 'Rootkit.' },
        { id: 'B', text: 'Adware.' },
        { id: 'C', text: 'Spam bot.' },
        { id: 'D', text: 'Worm simples.' },
        { id: 'E', text: 'Phishing.' }
      ],
      correctAnswer: 'A',
      explanation: 'Rootkits operam no nível mais baixo do sistema para ocultar atividades maliciosas.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 562, topic: topics[7],
      statement: 'Um ataque cibernético do tipo DDoS (Distributed Denial of Service - Negação de Serviço Distribuída) tem como objetivo principal:',
      options: [
        { id: 'A', text: 'Sobrecarregar a capacidade de processamento ou largura de banda de um servidor ou site por meio de milhões de requisições simultâneas oriundas de milhares de computadores zumbis (Botnet), tornando o serviço indisponível para os usuários legítimos.' },
        { id: 'B', text: 'Roubar fisicamente o disco rígido do data center.' },
        { id: 'C', text: 'Descriptografar senhas por engenharia reversa.' },
        { id: 'D', text: 'Alterar o código-fonte de programas em C++.' },
        { id: 'E', text: 'Desligar o fornecimento de energia elétrica da cidade.' }
      ],
      correctAnswer: 'A',
      explanation: 'DDoS satura os recursos do servidor até esgotar sua capacidade de atendimento, tirando-o do ar.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 563, topic: topics[7],
      statement: 'A técnica de ENGENHARIA SOCIAL no contexto da segurança da informação baseia-se em:',
      options: [
        { id: 'A', text: 'Manipulação psicológica e persuasão de seres humanos para induzi-los a divulgar senhas, dados confidenciais ou cometer erros de segurança.' },
        { id: 'B', text: 'Quebra matemática de chaves RSA de 4096 bits.' },
        { id: 'C', text: 'Desenvolvimento de inteligência artificial quântica.' },
        { id: 'D', text: 'Instalação de cabos de fibra óptica blindados.' },
        { id: 'E', text: 'Formatação de discos rígidos em baixo nível.' }
      ],
      correctAnswer: 'A',
      explanation: 'A engenharia social explora a confiança, ingenuidade ou medo das pessoas para obter acesso não autorizado.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 564, topic: topics[7],
      statement: 'Os três pilares fundamentais da Segurança da Informação (Tríade CID) são:',
      options: [
        { id: 'A', text: 'Confidencialidade, Integridade e Disponibilidade.' },
        { id: 'B', text: 'Controle, Inspeção e Desempenho.' },
        { id: 'C', text: 'Criptografia, Internet e Download.' },
        { id: 'D', text: 'Conexão, Instalação e Dados.' },
        { id: 'E', text: 'Certificação, Informática e Disco.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Tríade CIA (Confidencialidade, Integridade e Disponibilidade - em português CID) orienta todas as políticas de segurança.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 565, topic: topics[7],
      statement: 'O princípio da AUTENTICIDADE na segurança da informação garante:',
      options: [
        { id: 'A', text: 'A confirmação inequívoca da identidade de quem enviou ou gerou a informação (garantia da autoria).' },
        { id: 'B', text: 'Que o arquivo nunca será apagado da nuvem.' },
        { id: 'C', text: 'Que a velocidade da internet será superior a 1 Gbps.' },
        { id: 'D', text: 'A imunidade a vírus em computadores antigos.' },
        { id: 'E', text: 'Que o software é gratuito.' }
      ],
      correctAnswer: 'A',
      explanation: 'Autenticidade assegura a autoria legítima do emissor da mensagem.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 566, topic: topics[7],
      statement: 'O princípio do NÃO REPÚDIO (ou Irretratabilidade) estabelece que:',
      options: [
        { id: 'A', text: 'O autor de uma mensagem ou transação eletrônica assinada digitalmente não pode negar falsamente a sua autoria perante a lei.' },
        { id: 'B', text: 'O usuário pode trocar de senha quantas vezes quiser.' },
        { id: 'C', text: 'O sistema pode ser desligado sem aviso prévio.' },
        { id: 'D', text: 'Todos os e-mails recebidos são seguros.' },
        { id: 'E', text: 'A compra online pode ser cancelada em 1 minuto.' }
      ],
      correctAnswer: 'A',
      explanation: 'O não-repúdio impede que o emissor negue ter emitido o documento digital.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 567, topic: topics[7],
      statement: 'Uma VULNERABILIDADE no contexto de segurança da informação é definida como:',
      options: [
        { id: 'A', text: 'Uma falha, fraqueza ou brecha de segurança no software ou hardware que pode ser explorada por uma ameaça para causar danos.' },
        { id: 'B', text: 'O próprio hacker criminoso.' },
        { id: 'C', text: 'O código malicioso em si.' },
        { id: 'D', text: 'O sistema operacional recém-instalado.' },
        { id: 'E', text: 'A licença de uso do software.' }
      ],
      correctAnswer: 'A',
      explanation: 'Vulnerabilidade é a fraqueza do sistema; Ameaça é o agente potencial causador do dano.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 568, topic: topics[7],
      statement: 'A prática de segurança que consiste na aplicação periódica de atualizações e correções de segurança disponibilizadas pelos fabricantes para sanar falhas conhecidas de softwares denomina-se:',
      options: [
        { id: 'A', text: 'Patch Management (Gerenciamento de Patches/Atualizações).' },
        { id: 'B', text: 'Overclocking.' },
        { id: 'C', text: 'Defacing.' },
        { id: 'D', text: 'Spoofing.' },
        { id: 'E', text: 'Sniffing passivo.' }
      ],
      correctAnswer: 'A',
      explanation: 'A instalação de patches corrige vulnerabilidades conhecidas antes que sejam exploradas por hackers.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 569, topic: topics[7],
      statement: 'O dispositivo ou software de segurança que filtra o tráfego de rede entre uma rede interna confiável e redes externas não confiáveis com base em regras predefinidas de portas e protocolos é o:',
      options: [
        { id: 'A', text: 'Firewall.' },
        { id: 'B', text: 'Modem.' },
        { id: 'C', text: 'Repetidor Wi-Fi.' },
        { id: 'D', text: 'No-break.' },
        { id: 'E', text: 'Switch não gerenciável.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Firewall inspeciona o tráfego de entrada e saída, bloqueando conexões não autorizadas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 570, topic: topics[7],
      statement: 'Uma REDE PRIVADA VIRTUAL (VPN - Virtual Private Network) tem como finalidade principal:',
      options: [
        { id: 'A', text: 'Criar um túnel de comunicação seguro e criptografado sobre uma rede pública como a internet para transmissão protegida de dados corporativos.' },
        { id: 'B', text: 'Aumentar a velocidade física do cabo de fibra óptica.' },
        { id: 'C', text: 'Substituir a necessidade de computador no trabalho.' },
        { id: 'D', text: 'Impedir que o computador queime por falta de energia.' },
        { id: 'E', text: 'Bloquear anúncios publicitários em vídeos.' }
      ],
      correctAnswer: 'A',
      explanation: 'VPN criptografa a conexão de ponta a ponta, permitindo acesso remoto seguro à rede da organização.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 9: Criptografia, Assinatura e Backup (571-585) & Topic 10: LGPD e Nuvem (586-600)
  const q_cripto_lgpd = [
    {
      id: 571, topic: topics[8],
      statement: 'A CRIPTOGRAFIA ASSIMÉTRICA (ou de chave pública) diferencia-se da criptografia simétrica porque:',
      options: [
        { id: 'A', text: 'Utiliza um par de chaves matematicamente correlacionadas: uma chave pública (para cifrar ou verificar assinaturas) e uma chave privada mantida em segredo (para decifrar ou assinar).' },
        { id: 'B', text: 'Utiliza uma única chave secreta compartilhada para cifrar e decifrar.' },
        { id: 'C', text: 'Não utiliza operações matemáticas.' },
        { id: 'D', text: 'É menos segura que a criptografia por substituição de César.' },
        { id: 'E', text: 'Funciona apenas em computadores desconectados.' }
      ],
      correctAnswer: 'A',
      explanation: 'Criptografia Assimétrica (RSA, ECC) usa par de chaves (Pública e Privada). Simétrica (AES, DES) usa a mesma chave secreta em ambas as pontas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 572, topic: topics[8],
      statement: 'A ASSINATURA DIGITAL de um documento eletrônico garante juridicamente no Brasil (ICP-Brasil) os atributos de:',
      options: [
        { id: 'A', text: 'Autenticidade, Integridade e Não Repúdio.' },
        { id: 'B', text: 'Apenas sigilo absoluto.' },
        { id: 'C', text: 'Isenção tributária.' },
        { id: 'D', text: 'Impossibilidade de cópia digital.' },
        { id: 'E', text: 'Aprovação automática pelo órgão licenciador.' }
      ],
      correctAnswer: 'A',
      explanation: 'A assinatura digital qualificada ICP-Brasil confere autenticidade de autoria, integridade do documento e não repúdio.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 573, topic: topics[8],
      statement: 'Na regra de BACKUP 3-2-1 recomendada para a proteção de dados críticos corporativos, a metodologia orienta que a organização deve manter:',
      options: [
        { id: 'A', text: '3 cópias dos dados, em 2 tipos de mídias de armazenamento diferentes, sendo 1 cópia armazenada em local externo ou em nuvem (off-site).' },
        { id: 'B', text: '3 senhas diferentes, 2 usuários e 1 computador.' },
        { id: 'C', text: '3 dias de trabalho, 2 horas de pausa e 1 fiscal.' },
        { id: 'D', text: '3 antivírus instalados na mesma máquina.' },
        { id: 'E', text: 'Cópias salvas apenas na pasta Downloads do próprio computador.' }
      ],
      correctAnswer: 'A',
      explanation: 'Regra 3-2-1: 3 cópias, 2 mídias diferentes (ex: NAS e Nuvem), 1 cópia fora da empresa (off-site).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 574, topic: topics[8],
      statement: 'O tipo de backup que copia EXCLUSIVAMENTE os arquivos que foram criados ou alterados desde o ÚLTIMO BACKUP (seja ele completo ou incremental), desmarcando o atributo de arquivamento, denomina-se:',
      options: [
        { id: 'A', text: 'Backup Incremental.' },
        { id: 'B', text: 'Backup Completo (Full).' },
        { id: 'C', text: 'Backup Diferencial (que copia tudo desde o último completo sem desmarcar o atributo).' },
        { id: 'D', text: 'Backup Espelho (Mirror).' },
        { id: 'E', text: 'Backup Sintético.' }
      ],
      correctAnswer: 'A',
      explanation: 'Incremental: copia o que mudou desde o último backup qualquer (mais rápido, mas restauração exige todos os incrementos). Diferencial: copia o que mudou desde o último Full.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 575, topic: topics[8],
      statement: 'A AUTENTICAÇÃO MULTIFATOR (MFA ou 2FA) aumenta a segurança do login ao exigir a combinação de pelo menos dois fatores de categorias diferentes, baseados em:',
      options: [
        { id: 'A', text: 'Algo que você sabe (senha/PIN), algo que você tem (smartphone/token gerador) ou algo que você é (biometria/impressão digital/reconhecimento facial).' },
        { id: 'B', text: 'Duas senhas idênticas digitadas duas vezes seguidas.' },
        { id: 'C', text: 'O nome do pai e o nome da mãe.' },
        { id: 'D', text: 'Dois cliques rápidos com o mouse.' },
        { id: 'E', text: 'Duas contas de e-mail de provedores gratuitos.' }
      ],
      correctAnswer: 'A',
      explanation: 'MFA exige 2 de 3 fatores: Conhecimento (senha), Posse (token/SMS/app) ou Inerência (biometria).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 576, topic: topics[8],
      statement: 'Uma função HASH criptográfica (como SHA-256) tem como propriedade fundamental:',
      options: [
        { id: 'A', text: 'Gerar um resumo digital de tamanho fixo a partir de qualquer volume de dados, sendo uma função unidirecional (impossível reverter o hash para obter o dado original) e sensível a qualquer alteração mínima no arquivo.' },
        { id: 'B', text: 'Compactar arquivos para envio por e-mail.' },
        { id: 'C', text: 'Traduzir textos do português para o inglês.' },
        { id: 'D', text: 'Remover vírus do sistema.' },
        { id: 'E', text: 'Multiplicar o espaço em disco.' }
      ],
      correctAnswer: 'A',
      explanation: 'Funções Hash garantem a integridade dos dados: se um único bit for alterado, o hash resultante muda drasticamente (efeito avalanche).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 577, topic: topics[8],
      statement: 'O Certificado Digital no padrão brasileiro ICP-Brasil que fica armazenado em mídia física segura e inviolável (como Smartcard ou Token USB criptográfico tipo A3) possui validade típica de:',
      options: [
        { id: 'A', text: 'Até 3 anos (Certificado tipo A3).' },
        { id: 'B', text: '1 ano exclusivamente (Certificado tipo A1 em arquivo de software).' },
        { id: 'C', text: '50 anos sem renovação.' },
        { id: 'D', text: '30 dias corridos.' },
        { id: 'E', text: 'Prazo vitalício.' }
      ],
      correctAnswer: 'A',
      explanation: 'Certificado A1 = arquivo no computador com validade de 1 ano. Certificado A3 = mídia física (token/cartão) com validade de até 3 ou 5 anos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 578, topic: topics[8],
      statement: 'Em relação à segurança de senhas de acesso, assinale a prática considerada RECOMENDADA:',
      options: [
        { id: 'A', text: 'Utilizar frases-senha longas (> 12 caracteres) mesclando letras maiúsculas, minúsculas, números e caracteres especiais, evitando informações pessoais óbvias e não reutilizando senhas em múltiplos serviços.' },
        { id: 'B', text: 'Utilizar a data de nascimento ou o próprio CPF.' },
        { id: 'C', text: 'Anotar a senha em um post-it colado na tela do monitor.' },
        { id: 'D', text: 'Usar "123456" ou "admin" em todos os sistemas.' },
        { id: 'E', text: 'Compartilhar a senha por WhatsApp com todos os colegas de setor.' }
      ],
      correctAnswer: 'A',
      explanation: 'Senhas fortes e gerenciadores de senhas são boas práticas essenciais.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 579, topic: topics[8],
      statement: 'O ataque de força bruta (Brute Force Attack) consiste em:',
      options: [
        { id: 'A', text: 'Tentar exaustivamente todas as combinações possíveis de caracteres até encontrar a senha correta de acesso.' },
        { id: 'B', text: 'Quebrar fisicamente o teclado do usuário.' },
        { id: 'C', text: 'Cortar os cabos de rede da empresa.' },
        { id: 'D', text: 'Enviar spam para caixas de correio.' },
        { id: 'E', text: 'Fazer barulho excessivo no data center.' }
      ],
      correctAnswer: 'A',
      explanation: 'Ataque de força bruta testa exaustivamente senhas geradas por algoritmos ou listas de palavras (dicionários).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 580, topic: topics[8],
      statement: 'O protocolo criptográfico padrão atual recomendado para redes sem fio Wi-Fi que oferece o mais alto nível de segurança contra invasões e interceptações de tráfego é o:',
      options: [
        { id: 'A', text: 'WPA3 (com criptografia robusta de 128/192 bits).' },
        { id: 'B', text: 'WEP (obsoleto e inseguro).' },
        { id: 'C', text: 'WPA1 (vulnerável).' },
        { id: 'D', text: 'HTTP puro.' },
        { id: 'E', text: 'Telnet wireless.' }
      ],
      correctAnswer: 'A',
      explanation: 'WPA3 é o padrão moderno que protege redes Wi-Fi contra ataques de força bruta e espionagem de rede.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 581, topic: topics[9],
      statement: 'A Lei Geral de Proteção de Dados Pessoais (LGPD - Lei Federal nº 13.709/2018) define DADO PESSOAL como:',
      options: [
        { id: 'A', text: 'Informação relacionada a pessoa natural identificada ou identificável (como nome, CPF, RG, endereço e IP).' },
        { id: 'B', text: 'Exclusivamente o número do cartão de crédito.' },
        { id: 'C', text: 'Apenas os dados de pessoas jurídicas de direito público.' },
        { id: 'D', text: 'Qualquer arquivo com tamanho maior que 1 megabyte.' },
        { id: 'E', text: 'O código-fonte de sistemas governamentais.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 5º, I, da LGPD: dado pessoal é qualquer informação relacionada a pessoa natural identificada ou identificável.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 582, topic: topics[9],
      statement: 'Nos termos da LGPD (Lei nº 13.709/2018), constitui DADO PESSOAL SENSÍVEL o dado sobre:',
      options: [
        { id: 'A', text: 'Origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização de caráter religioso, filosófico ou político, dado referente à saúde ou à vida sexual, dado genético ou biométrico.' },
        { id: 'B', text: 'Nome completo e número de matrícula de servidor público municipal.' },
        { id: 'C', text: 'Placa de veículo de transporte público escolar.' },
        { id: 'D', text: 'Horário de funcionamento da prefeitura.' },
        { id: 'E', text: 'Endereço da sede do IBAMA.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 5º, II, da LGPD: dados pessoais sensíveis exigem proteção reforçada devido ao risco de discriminação ou violação à intimidade.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 583, topic: topics[9],
      statement: 'Segundo a LGPD, o ENCARREGADO (Data Protection Officer - DPO) é a pessoa indicada pelo controlador e operador para atuar como:',
      options: [
        { id: 'A', text: 'Canal de comunicação entre o controlador, os titulares dos dados e a Autoridade Nacional de Proteção de Dados (ANPD).' },
        { id: 'B', text: 'Juiz de direito responsável por aplicar multas penais.' },
        { id: 'C', text: 'Técnico responsável por formatar computadores.' },
        { id: 'D', text: 'Vendedor de licenças de software na internet.' },
        { id: 'E', text: 'Policial federal que prende infratores.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 41 da LGPD: o encarregado atua como ponte de comunicação entre a organização, os titulares e a ANPD.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 584, topic: topics[9],
      statement: 'O órgão da administração pública federal responsável por zelar, implementar e fiscalizar o cumprimento da LGPD em todo o território nacional é a:',
      options: [
        { id: 'A', text: 'ANPD (Autoridade Nacional de Proteção de Dados).' },
        { id: 'B', text: 'ANATEL.' },
        { id: 'C', text: 'ANA.' },
        { id: 'D', text: 'ABIN.' },
        { id: 'E', text: 'PROCON.' }
      ],
      correctAnswer: 'A',
      explanation: 'A ANPD é a autoridade máxima regulatória e fiscalizadora da proteção de dados pessoais no Brasil.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 585, topic: topics[9],
      statement: 'O modelo de serviço de computação em nuvem no qual o provedor entrega o SOFTWARE como uma aplicação completa e pronta para uso através da internet (como Google Workspace, Microsoft 365 e sistemas web de protocolo), sem que o usuário precise gerenciar servidores ou códigos, denomina-se:',
      options: [
        { id: 'A', text: 'SaaS (Software as a Service).' },
        { id: 'B', text: 'IaaS (Infrastructure as a Service - ex: máquinas virtuais e discos brutos).' },
        { id: 'C', text: 'PaaS (Platform as a Service - ex: ambientes de desenvolvimento e banco de dados).' },
        { id: 'D', text: 'BaaS.' },
        { id: 'E', text: 'Hardware on-premise.' }
      ],
      correctAnswer: 'A',
      explanation: 'SaaS = Software como Serviço (aplicativos prontos acessados pelo navegador). IaaS = Infraestrutura como Serviço (máquinas virtuais). PaaS = Plataforma como Serviço.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 586, topic: topics[9],
      statement: 'Na computação em nuvem, o modelo IaaS (Infrastructure as a Service) fornece aos clientes:',
      options: [
        { id: 'A', text: 'Recursos fundamentais de computação como servidores virtuais, capacidade de processamento (CPU), memória RAM, armazenamento em blocos e conectividade de rede.' },
        { id: 'B', text: 'Apenas caixas de correio eletrônico corporativo.' },
        { id: 'C', text: 'Apenas o aplicativo de edição de texto pronto.' },
        { id: 'D', text: 'Apenas impressoras físicas entregues no escritório.' },
        { id: 'E', text: 'Cursos online em formato de vídeo.' }
      ],
      correctAnswer: 'A',
      explanation: 'IaaS disponibiliza a infraestrutura de hardware virtualizado (ex: AWS EC2, Azure VMs, Google Compute Engine).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 587, topic: topics[9],
      statement: 'A NUVEM HÍBRIDA (Hybrid Cloud) caracteriza-se por:',
      options: [
        { id: 'A', text: 'Combinar a infraestrutura de uma nuvem privada (local/on-premise) com uma ou mais nuvens públicas, permitindo o compartilhamento seguro de dados e aplicações entre elas.' },
        { id: 'B', text: 'Utilizar exclusivamente computadores movidos a energia solar.' },
        { id: 'C', text: 'Ser uma nuvem sem conexão com a internet.' },
        { id: 'D', text: 'Armazenar dados apenas em disquetes magnéticos.' },
        { id: 'E', text: 'Pertencer a um único cidadão privado.' }
      ],
      correctAnswer: 'A',
      explanation: 'Nuvem Híbrida integra nuvem pública e privada proporcionando flexibilidade, segurança e escalabilidade.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 588, topic: topics[9],
      statement: 'De acordo com a LGPD (Art. 7º), o tratamento de dados pessoais pode ser realizado legítimamente sem a necessidade do consentimento do titular nas seguintes hipóteses, EXCETO:',
      options: [
        { id: 'A', text: 'Para fins de espionagem comercial e venda clandestina a terceiros.' },
        { id: 'B', text: 'Para o cumprimento de obrigação legal ou regulatória pelo controlador.' },
        { id: 'C', text: 'Pela administração pública, para a execução de políticas públicas previstas em leis e regulamentos.' },
        { id: 'D', text: 'Para a proteção da vida ou da incolumidade física do titular ou de terceiro.' },
        { id: 'E', text: 'Para a tutela da saúde, exclusivamente, em procedimento realizado por profissionais de saúde.' }
      ],
      correctAnswer: 'A',
      explanation: 'A LGPD proíbe expressamente o tratamento ilícito de dados para espionagem ou comércio não autorizado de informações.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 589, topic: topics[9],
      statement: 'O processo técnico de ANONIMIZAÇÃO previsto na LGPD consiste em:',
      options: [
        { id: 'A', text: 'Utilização de meios técnicos razoáveis e disponíveis no momento do tratamento, por meio dos quais um dado perde a possibilidade de associação, direta ou indireta, a um indivíduo.' },
        { id: 'B', text: 'Apagar todos os dados do disco com ácido.' },
        { id: 'C', text: 'Colocar senha no arquivo do Word.' },
        { id: 'D', text: 'Substituir o nome do titular por seu próprio apelido público.' },
        { id: 'E', text: 'Traduzir os dados para o idioma inglês.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 5º, XI, da LGPD: dados anonimizados não são considerados dados pessoais, desde que o processo seja irreversível por meios técnicos razoáveis.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 590, topic: topics[9],
      statement: 'No serviço de armazenamento em nuvem Google Drive ou Microsoft OneDrive, o recurso de "Histórico de Versões" permite ao usuário:',
      options: [
        { id: 'A', text: 'Visualizar e restaurar versões anteriores de um arquivo que foi modificado ou salvo incorretamente ao longo do tempo.' },
        { id: 'B', text: 'Deletar a conta do Google permanentemente.' },
        { id: 'C', text: 'Trocar o sistema operacional do computador.' },
        { id: 'D', text: 'Acelerar o processador em 200%.' },
        { id: 'E', text: 'Comprar mais memória RAM física.' }
      ],
      correctAnswer: 'A',
      explanation: 'O versionamento em nuvem guarda alterações anteriores permitindo recuperar dados antigos ou desfeitas edições indesejadas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 591, topic: topics[9],
      statement: 'Dentre as penalidades administrativas que a ANPD pode aplicar às empresas ou órgãos que violarem a LGPD (Art. 52), NÃO se inclui:',
      options: [
        { id: 'A', text: 'Pena de prisão em regime fechado para o encarregado (DPO).' },
        { id: 'B', text: 'Advertência com imposição de prazo para adoção de medidas corretivas.' },
        { id: 'C', text: 'Multa simples de até 2% do faturamento da empresa (limitada a R$ 50 milhões por infração).' },
        { id: 'D', text: 'Bloqueio e eliminação dos dados pessoais a que se refere a infração.' },
        { id: 'E', text: 'Suspensão parcial do funcionamento do banco de dados.' }
      ],
      correctAnswer: 'A',
      explanation: 'A ANPD aplica apenas sanções administrativas (advertência, multas financeiras, bloqueio e eliminação de dados). Prisão é pena penal aplicada exclusivamente pelo Poder Judiciário.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 592, topic: topics[9],
      statement: 'O princípio da FINALIDADE previsto na LGPD exige que o tratamento de dados pessoais seja realizado para:',
      options: [
        { id: 'A', text: 'Propósitos legítimos, específicos, explícitos e informados ao titular, sem possibilidade de tratamento posterior de forma incompatível com essas finalidades.' },
        { id: 'B', text: 'Qualquer finalidade que a empresa venha a desejar no futuro sem aviso prévio.' },
        { id: 'C', text: 'Revenda de cadastros para empresas de marketing internacional.' },
        { id: 'D', text: 'Monitoramento secreto de conversas de WhatsApp.' },
        { id: 'E', text: 'Substituição das leis civis por termos de uso privados.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 6º, I, da LGPD: princípio da finalidade vincula o uso dos dados estritamente aos motivos informados no momento da coleta.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 593, topic: topics[9],
      statement: 'O princípio da NECESSIDADE (ou Minimização dos Dados) na LGPD estabelece que o tratamento de dados deve ser limitado ao:',
      options: [
        { id: 'A', text: 'Mínimo necessário para a realização de suas finalidades, com abrangência dos dados pertinentes, proporcionais e não excessivos em relação aos objetivos do tratamento.' },
        { id: 'B', text: 'Máximo de dados possíveis para alimentar bancos de dados infinitos.' },
        { id: 'C', text: 'Apenas fotos de perfil e senhas bancárias.' },
        { id: 'D', text: 'Dados biométricos de toda a família do titular obrigatoriamente.' },
        { id: 'E', text: 'Acesso total aos arquivos do disco rígido do cidadão.' }
      ],
      correctAnswer: 'A',
      explanation: 'Minimização/Necessidade: deve-se coletar apenas o estritamente essencial para prestar o serviço.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 594, topic: topics[9],
      statement: 'A computação em nuvem oferece a característica essencial de ELASTICIDADE RÁPIDA, que significa:',
      options: [
        { id: 'A', text: 'A capacidade de alocar e liberar recursos computacionais (processamento, memória, armazenamento) de forma automática e sob demanda conforme a variação da carga de trabalho.' },
        { id: 'B', text: 'O uso de cabos de rede fabricados em borracha elástica.' },
        { id: 'C', text: 'A possibilidade de dobrar a tela do notebook sem quebrar.' },
        { id: 'D', text: 'A alteração da frequência de som dos alto-falantes.' },
        { id: 'E', text: 'A dispensa de cabos de energia elétrica.' }
      ],
      correctAnswer: 'A',
      explanation: 'Elasticidade permite que a nuvem aumente recursos nos picos de acesso e reduza nas horas ociosas, otimizando custos (Pay-as-you-go).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 595, topic: topics[9],
      statement: 'No compartilhamento de documentos no Google Drive ou OneDrive, a permissão que autoriza o convidado apenas a ler o arquivo, impedindo qualquer alteração ou inserção de comentários, é a permissão de:',
      options: [
        { id: 'A', text: 'Leitor (Viewer).' },
        { id: 'B', text: 'Comentador (Commenter).' },
        { id: 'C', text: 'Editor (Editor).' },
        { id: 'D', text: 'Proprietário (Owner).' },
        { id: 'E', text: 'Administrador geral.' }
      ],
      correctAnswer: 'A',
      explanation: 'Leitor tem acesso estritamente de visualização; Comentador pode sugerir notas; Editor pode alterar o conteúdo.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 596, topic: topics[9],
      statement: 'Em bancos de dados relacionais e sistemas informatizados de gestão pública, a LINGUAGEM padrão utilizada para consultar, filtrar e manipular dados em tabelas é o:',
      options: [
        { id: 'A', text: 'SQL (Structured Query Language).' },
        { id: 'B', text: 'HTML.' },
        { id: 'C', text: 'CSS.' },
        { id: 'D', text: 'XML.' },
        { id: 'E', text: 'Markdown.' }
      ],
      correctAnswer: 'A',
      explanation: 'SQL é a linguagem relacional padrão para comandos SELECT, INSERT, UPDATE, DELETE em bancos como PostgreSQL, MySQL, Oracle.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 597, topic: topics[9],
      statement: 'Em uma consulta SQL básica, o comando utilizado para SELECIONAR registros da tabela "laudos" onde o campo "status" seja igual a "Aprovado" é:',
      options: [
        { id: 'A', text: 'SELECT * FROM laudos WHERE status = \'Aprovado\';' },
        { id: 'B', text: 'GET ALL laudos IF status == \'Aprovado\';' },
        { id: 'C', text: 'FIND laudos WITH status IS \'Aprovado\';' },
        { id: 'D', text: 'FILTER TABLE laudos BY status = \'Aprovado\';' },
        { id: 'E', text: 'SEARCH laudos FOR status = \'Aprovado\';' }
      ],
      correctAnswer: 'A',
      explanation: 'Sintaxe SQL padrão: SELECT colunas FROM tabela WHERE condicao;',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 598, topic: topics[9],
      statement: 'A chave em uma tabela de banco de dados relacional que identifica de forma ÚNICA e EXCLUSIVA cada registro (tupla/linha) sem permitir repetições ou valores nulos denomina-se:',
      options: [
        { id: 'A', text: 'Chave Primária (Primary Key - PK).' },
        { id: 'B', text: 'Chave Estrangeira (Foreign Key - FK).' },
        { id: 'C', text: 'Chave Mista.' },
        { id: 'D', text: 'Chave Secundária nula.' },
        { id: 'E', text: 'Índice de repetição.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Primary Key (PK) garante a unicidade da entidade na tabela relacional.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 599, topic: topics[9],
      statement: 'O conceito de GOVERNO DIGITAL (Lei Federal nº 14.129/2021) visa no setor público:',
      options: [
        { id: 'A', text: 'Desburocratizar a administração pública, modernizar a prestação de serviços ao cidadão por meio de plataformas digitais integradas, promover a transparência e incentivar a participação popular.' },
        { id: 'B', text: 'Eliminar todos os servidores públicos e substituí-los por robôs sem atendimento humano.' },
        { id: 'C', text: 'Tornar os atos administrativos secretos e confidenciais.' },
        { id: 'D', text: 'Cobrar taxas extras para o acesso aos portais da transparência.' },
        { id: 'E', text: 'Extinguir o uso de computadores nas escolas municipais.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Lei do Governo Digital busca eficiência, interoperabilidade e simplificação de serviços aos cidadãos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 600, topic: topics[9],
      statement: 'Na inteligência artificial e aprendizado de máquina (Machine Learning), o tipo de aprendizado em que o modelo é treinado a partir de um conjunto de dados previamente ROTULADOS (com exemplos de entradas e saídas corretas conhecidas) denomina-se:',
      options: [
        { id: 'A', text: 'Aprendizado Supervisionado (Supervised Learning).' },
        { id: 'B', text: 'Aprendizado Não Supervisionado (Unsupervised Learning).' },
        { id: 'C', text: 'Aprendizado por Reforço puro.' },
        { id: 'D', text: 'Programação procedural estática.' },
        { id: 'E', text: 'Rede neural desativada.' }
      ],
      correctAnswer: 'A',
      explanation: 'No Aprendizado Supervisionado, os dados contêm rótulos/respostas conhecidas para treinar classificadores e modelos de regressão.',
      difficulty: 'Médio', year: 2024
    }
  ];

  questions.push(...q_linux, ...q_word_writer, ...q_excel_calc, ...q_ppt_impress, ...q_redes, ...q_navegadores_busca, ...q_seguranca_malware, ...q_cripto_lgpd);

  questions.forEach(q => {
    q.subject = 'tecnologia';
    q.banca = 'FAFIPA / Concurso Público';
  });

  saveSubject('tecnologia.ts', 'TECNOLOGIA_QUESTIONS', questions);
}

buildTecnologia();
