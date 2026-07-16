import ContasList from './ContasList'
import { financeiroService } from './financeiroService'

export default function ContasPagarPage() {
  return <ContasList service={financeiroService.contasPagar} entityLabel="Fornecedor" totalLabel="Total a pagar" newLabel="Novo lançamento a pagar" />
}
