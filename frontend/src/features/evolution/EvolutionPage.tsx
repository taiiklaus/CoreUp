import { useState } from 'react'
import { BarChart3 } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import type { BodyMeasurement } from '../../types/api'
import { useEvolutionData } from './useEvolutionData'
import { EvolutionStats } from './EvolutionStats'
import { WeightChart } from './WeightChart'
import { FrequencyChart } from './FrequencyChart'
import { PerformanceChart } from './PerformanceChart'
import { PeriodSummary } from './PeriodSummary'
import { BodyMeasurementForm } from './BodyMeasurementForm'
import { MeasurementHistory } from './MeasurementHistory'

export function EvolutionPage() {
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<BodyMeasurement | null>(null)
  const { isLoading, hasData, overview, weightChart, workoutFrequency, monthlyPerformance,
    measurements, weightPositive } = useEvolutionData()
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Minha Evolução" icon={BarChart3}
        subtitle="Acompanhe seus indicadores, desempenho e histórico de avaliações em um só lugar." />
      <div className="flex justify-end">
        <button type="button" onClick={() => setOpen(true)}
          className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-blue-700">
          + Nova avaliação
        </button>
      </div>
      {open && <BodyMeasurementForm onClose={() => setOpen(false)} />}
      {editing && <BodyMeasurementForm key={editing.id} measurement={editing}
        onClose={() => setEditing(null)} />}
      {isLoading && <p className="animate-pulse text-text-muted">Carregando dados...</p>}
      {!isLoading && !hasData && <Card className="py-16 text-center">Registre sua primeira avaliação corporal.</Card>}
      {!isLoading && hasData && <>
        <EvolutionStats overview={overview} weightPositive={weightPositive} />
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-4"><WeightChart data={weightChart} /></div>
          <div className="col-span-12 md:col-span-4"><FrequencyChart data={workoutFrequency} /></div>
          <div className="col-span-12 md:col-span-4"><PerformanceChart data={monthlyPerformance} /></div>
        </div>
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-8">
            <MeasurementHistory measurements={measurements} onEdit={setEditing} />
          </div>
          <div className="col-span-12 lg:col-span-4"><PeriodSummary overview={overview} /></div>
        </div>
      </>}
    </div>
  )
}
