import { MuscleMapSVG } from '../MuscleMapSVG'
import type { MuscleGroup } from '../../../types/api'

type Props = { muscleGroups: MuscleGroup[]; version: 'masculina' | 'feminina' }

/** Compatibilidade visual enquanto as dependências WebGL não são incluídas na instalação. */
export function MuscleBody3D({ muscleGroups, version }: Props) {
  return <div aria-label={`Mapa muscular: versão ${version}`}><MuscleMapSVG muscleGroups={muscleGroups} /></div>
}
