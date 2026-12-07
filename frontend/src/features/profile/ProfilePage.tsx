import { useState } from 'react'
import { PageHeader } from '../../components/ui/PageHeader'
import { SegmentedTabs } from '../../components/ui/SegmentedTabs'
import { ProfileHeroCard } from './components/ProfileHeroCard'
import { MyDataCard } from './components/MyDataCard'
import { MainGoalsCard } from './components/MainGoalsCard'
import { MeasurementsCard } from './components/MeasurementsCard'
import { ObjectivesCard } from './components/ObjectivesCard'
import { MeasureModal } from './components/MeasureModal'
import { ProfileEditForm, PreferencesForm, SecurityForm } from './ProfileForms'
import { ComingSoonCard } from './components/ComingSoonCard'
import { useProfileData } from './hooks/useProfileData'
import { TAB_ITEMS, type TabValue } from './labels'

export function ProfilePage() {
  const [tab, setTab] = useState<TabValue>('meus-dados')
  const [measureOpen, setMeasureOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const { profile, goals, isLoading } = useProfileData()
  if (isLoading) return <p className="p-10 text-text-muted">Carregando perfil...</p>
  if (!profile) return <p className="p-10 text-text-muted">Não foi possível carregar o perfil.</p>
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Perfil" subtitle="Gerencie seus dados pessoais, metas e preferências." />
      <div>
        <ProfileHeroCard profile={profile} onEdit={() => setEditOpen(true)} />
        {editOpen && <ProfileEditForm profile={profile} onClose={() => setEditOpen(false)} />}
      </div>
      <SegmentedTabs items={TAB_ITEMS} value={tab} onChange={setTab} label="Seções do perfil">
        {tab === 'meus-dados' && <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <MyDataCard profile={profile} />
          <div className="flex flex-col gap-6">
            <MainGoalsCard goals={goals} />
            <MeasurementsCard profile={profile} onOpenModal={() => setMeasureOpen(true)} />
          </div>
        </div>}
        {tab === 'objetivos' && <div className="mt-6"><ObjectivesCard goals={goals} /></div>}
        {tab === 'plano-atual' && <div className="mt-6"><ComingSoonCard label="Plano atual" /></div>}
        {tab === 'notificacoes' && <div className="mt-6"><ComingSoonCard label="Notificações" /></div>}
        {tab === 'seguranca' && <div className="mt-6"><SecurityForm /></div>}
        {tab === 'preferencias' && <div className="mt-6"><PreferencesForm profile={profile} /></div>}
      </SegmentedTabs>
      {measureOpen && <MeasureModal onClose={() => setMeasureOpen(false)} />}
    </div>
  )
}
