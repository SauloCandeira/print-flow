export type Status = 'pendente' | 'aprovado' | 'divergencia'

export interface Chamado {
  id: string
  numeroChamado: string
  protocolo: string
  projeto: string
  unidade: string
  nomeDaFila: string
  status: Status
  tecnicoExterno: string
  dataEnvio: string
  impressoraInstalada: { serial: string; ip: string; mascara: string; gateway: string; modelo: string; firmware: string }
  impressoraDesinstalada: { serial: string; modelo: string }
  anexos: { tipo: 'config_rede' | 'estatisticas'; nomeArquivo: string }[]
}