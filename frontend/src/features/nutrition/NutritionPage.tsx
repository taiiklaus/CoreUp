import { useState, type FormEvent } from 'react'
import { Apple, Plus } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import type { Meal, MealType, MealPayload } from '../../types/api'
import { useNutritionSummary, useMeals, useUpdateMeal, useDeleteMeal } from './api'
import { NutritionStats } from './NutritionStats'
import { NutritionSummaryCard } from './NutritionSummaryCard'
import { MealList } from './MealList'
import { MealFormModal } from './MealFormModal'
import { TODAY, useMealForm, type MealFormState } from './useMealForm'

export function NutritionPage() {
  const { data: summary } = useNutritionSummary()
  const { data: mealsData } = useMeals(TODAY)
  const mealForm = useMealForm()
  const updateMeal = useUpdateMeal()
  const deleteMeal = useDeleteMeal()
  const [editing, setEditing] = useState<Meal | null>(null)
  const [editForm, setEditForm] = useState<MealFormState>(mealForm.form)
  const [editError, setEditError] = useState<string | null>(null)

  function openEdit(meal: Meal) {
    setEditing(meal)
    setEditError(null)
    setEditForm({ type: meal.type, eaten_on: meal.eaten_on, eaten_at: meal.eaten_at.slice(0, 5),
      description: meal.description ?? '', calories: String(meal.calories),
      protein_g: String(meal.protein_g ?? ''), carbs_g: String(meal.carbs_g ?? ''), fat_g: String(meal.fat_g ?? '') })
  }
  async function remove(meal: Meal) {
    if (!window.confirm('Deseja excluir esta refeição?')) return
    try { await deleteMeal.mutateAsync(meal.id) }
    catch { window.alert('Não foi possível excluir a refeição.') }
  }
  function changeEdit<K extends keyof MealFormState>(key: K, value: MealFormState[K]) {
    setEditForm(old => ({...old, [key]: value}))
  }
  async function saveEdit(event: FormEvent) {
    event.preventDefault()
    if (!editing) return
    if (!editForm.type || !editForm.eaten_at || !(Number(editForm.calories) > 0)) {
      setEditError('Informe tipo, horário e calorias válidos.')
      return
    }
    const payload: MealPayload = {
      type: editForm.type as MealType, eaten_on: editForm.eaten_on, eaten_at: editForm.eaten_at,
      description: editForm.description || undefined, calories: Number(editForm.calories),
      protein_g: editForm.protein_g ? Number(editForm.protein_g) : undefined,
      carbs_g: editForm.carbs_g ? Number(editForm.carbs_g) : undefined,
      fat_g: editForm.fat_g ? Number(editForm.fat_g) : undefined,
    }
    try { await updateMeal.mutateAsync({id: editing.id, data: payload}); setEditing(null) }
    catch { setEditError('Não foi possível atualizar a refeição.') }
  }
  const meals = mealsData?.data ?? []
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Alimentação" icon={Apple}
        subtitle="Acompanhe suas calorias, macronutrientes e refeições do dia."
        action={<Button icon={Plus} onClick={mealForm.open}>Registrar refeição</Button>} />
      <NutritionStats summary={summary} />
      <div className="grid grid-cols-12 gap-6">
        <NutritionSummaryCard summary={summary} />
        <MealList meals={meals} totalCalories={mealsData?.meta.total_calories ?? 0}
          onEdit={openEdit} onDelete={remove} />
      </div>
      {mealForm.isOpen && <MealFormModal form={mealForm.form} error={mealForm.error}
        isPending={mealForm.isPending} onFieldChange={mealForm.setField}
        onSubmit={mealForm.submit} onClose={mealForm.close} />}
      {editing && <MealFormModal form={editForm} error={editError}
        isPending={updateMeal.isPending} onFieldChange={changeEdit}
        onSubmit={saveEdit} onClose={() => setEditing(null)} />}
    </div>
  )
}
