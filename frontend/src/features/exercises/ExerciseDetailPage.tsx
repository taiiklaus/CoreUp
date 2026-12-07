import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader'
import { VersionSelect } from './VersionSelect'
import { MaleLayout, FemaleLayout } from './ExerciseLayouts'
import { useExerciseDetail, useExerciseVersion } from './useExerciseDetail'
import type { ExerciseDetail } from '../../types/api'

function Detail({ exercise, workoutId }: { exercise: ExerciseDetail; workoutId?: number }) {
  const { version, setVersion } = useExerciseVersion(exercise)
  const backHref = workoutId ? `/treinos/${workoutId}` : '/treinos'
  const media = version === 'masculina' ? exercise.media.male : exercise.media.female
  return <div className="flex flex-col gap-6">
    <PageHeader title={exercise.name} subtitle={exercise.description ?? undefined}
      back={<Link to={backHref} className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm">
        <ArrowLeft size={16} /> Voltar aos exercícios</Link>}
      action={<VersionSelect version={version} onChange={setVersion} />} />
    {version === 'masculina' ? <MaleLayout exercise={exercise} media={media} /> : <FemaleLayout exercise={exercise} />}
  </div>
}
export function ExerciseDetailPage() {
  const { data: exercise, isLoading, isError, workoutId } = useExerciseDetail()
  if (isLoading) return <p className="p-10 text-text-muted">Carregando exercício...</p>
  if (isError || !exercise) return <p className="p-10 text-text-muted">Exercício não encontrado.</p>
  return <Detail exercise={exercise} workoutId={workoutId} />
}
