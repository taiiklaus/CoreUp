import { useState } from 'react'
import { CalendarDays, Plus } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { Button } from '../../components/ui/Button'
import { SegmentedTabs, type SegmentedTabItem } from '../../components/ui/SegmentedTabs'
import type { PlannedActivity } from '../../types/api'
import { GoalsEditor } from '../goals/GoalsEditor'
import { RoutineEditor } from './RoutineEditor'
import { PlanningForm } from './PlanningForm'
import { CalendarCard } from './CalendarCard'
import { UpcomingActivitiesCard } from './UpcomingActivitiesCard'
import { WeekSummaryCard } from './WeekSummaryCard'
import { useCalendarMonth, usePlanningData, useToday } from './usePlanning'

type Tab = 'calendar' | 'routine' | 'goals'
const tabs: SegmentedTabItem<Tab>[] = [
  {value: 'calendar', label: 'Calendário'},
  {value: 'routine', label: 'Minha rotina'},
  {value: 'goals', label: 'Metas e Objetivos'},
]
export function PlanningPage() {
  const [tab, setTab] = useState<Tab>('calendar')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<PlannedActivity | null>(null)
  const today = useToday()
  const { currentMonth, prevMonth, nextMonth } = useCalendarMonth()
  const { activityMap, upcomingActivities, weekStart, weekSummary } = usePlanningData(currentMonth, today)
  return <div className="flex flex-col gap-6">
    <PageHeader title="Planejamento / Calendário" icon={CalendarDays}
      subtitle="Organize seus treinos, alimentação e metas. Visualize seu mês e mantenha a consistência." />
    <div className="flex flex-wrap items-center justify-between gap-3">
      <SegmentedTabs items={tabs} value={tab} onChange={setTab} label="Seções do planejamento" className="flex-1" />
      <Button icon={Plus} onClick={() => setFormOpen(true)}>Planejar semana</Button>
    </div>
    {formOpen && <PlanningForm onClose={() => setFormOpen(false)} />}
    {editing && <PlanningForm key={editing.id} activity={editing} onClose={() => setEditing(null)} />}
    {tab === 'calendar' && <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8">
        <CalendarCard currentMonth={currentMonth} onPrev={prevMonth} onNext={nextMonth}
          activityMap={activityMap} today={today} onEdit={setEditing} />
      </div>
      <div className="col-span-12 flex flex-col gap-6 lg:col-span-4">
        <UpcomingActivitiesCard activities={upcomingActivities} />
        <WeekSummaryCard weekStart={weekStart} summary={weekSummary} />
      </div>
    </div>}
    {tab === 'routine' && <RoutineEditor />}
    {tab === 'goals' && <GoalsEditor />}
  </div>
}
