import { crmService } from '../modules/crm/crmService'
import { rhService } from '../modules/rh/rhService'
import { financeiroService } from '../modules/financeiro/financeiroService'
import { vendasService } from '../modules/vendas/vendasService'
import { biService } from '../modules/business-intelligence/biService'
import { configuracoesService } from '../modules/configuracoes/configuracoesService'

/**
 * Recarrega todos os dados dos serviços a partir do JSON
 * após mudança de empresa activa.
 */
export function reloadAllServices(): void {
  crmService.reload()
  rhService.reload()
  financeiroService.reload()
  vendasService.reload()
  biService.reload()
  configuracoesService.reload()
}
