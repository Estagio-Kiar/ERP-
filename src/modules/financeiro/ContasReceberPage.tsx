import ContasList from './ContasList'
import { financeiroService } from './financeiroService'

export default function ContasReceberPage() {
  return <ContasList service={financeiroService.contasReceber} entityLabel="Cliente" totalLabel="Total a receber" newLabel="Novo lançamento a receber" />
}
