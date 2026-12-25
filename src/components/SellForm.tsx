import { Button, Group, MultiSelect, NumberInput, Select, Stack, Textarea, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import { useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import type { Id } from '../../convex/_generated/dataModel'
import { BRANDS, CATEGORIES, COLORS, MATERIALS, SIZES, STATE_OPTIONS, type ItemColor, type ItemSize, type ItemState } from '../constants'
import DropzoneImage from './DropzoneImage'

function SellForm() {
  const createItem = useMutation(api.items.create)

  const form = useForm({
    mode: 'uncontrolled',
    initialValues: {
      title: '',
      description: '',
      price: 0,
      imageIds: [] as Id<'_storage'>[],
      size: undefined as ItemSize | undefined,
      state: undefined as ItemState | undefined,
      colors: [] as ItemColor[],
      category: undefined as string | undefined,
      brand: undefined as string | undefined,
      material: undefined as string | undefined,
    },
    validate: {
      title: (value) => (value.trim() ? null : 'Le titre est requis'),
      description: (value) => (value.trim() ? null : 'La description est requise'),
      price: (value) => (Number.isFinite(value) && value >= 0 ? null : 'Prix invalide'),
      imageIds: (value) => (value.length > 0 ? null : 'Ajoutez au moins une image'),
    },
  })

  const handleSubmit = form.onSubmit(async (values) => {
    try {
      await createItem({
        ...values,
        colors: values.colors.length > 0 ? values.colors : undefined,
      })
      notifications.show({ color: 'green', message: 'Annonce publiée !' })
      form.reset()
    } catch (error) {
      notifications.show({
        color: 'red',
        message: error instanceof Error ? error.message : String(error),
      })
    }
  })

  return (
    <form onSubmit={handleSubmit}>
      <Stack>
        <Group align="flex-start">
          <DropzoneImage
            error={form.errors.imageIds}
            onChange={(imageIds) => form.setFieldValue('imageIds', imageIds)}
          />
          <Stack>
            <TextInput
              withAsterisk
              label="Titre"
              placeholder="Ma casquette TUC"
              key={form.key('title')}
              {...form.getInputProps('title')}
            />
            <Select
              label="Catégorie"
              placeholder="Choisir"
              data={CATEGORIES}
              onChange={(category) => form.setFieldValue('category', category ?? undefined)}
            />
            <Select
              label="Marque"
              placeholder="Choisir"
              data={BRANDS}
              onChange={(brand) => form.setFieldValue('brand', brand ?? undefined)}
            />
            <Select
              label="Matière"
              placeholder="Choisir"
              data={MATERIALS}
              onChange={(material) => form.setFieldValue('material', material ?? undefined)}
            />
            <Select
              label="Taille"
              placeholder="XXS"
              data={SIZES}
              onChange={(size) =>
                form.setFieldValue('size', size ?? undefined)
              }
            />
            <Select
              label="Etat"
              placeholder="Bon état"
              data={STATE_OPTIONS}
              onChange={(state) =>
                form.setFieldValue('state', state ?? undefined)
              }
            />
            <MultiSelect
              label="Couleur"
              placeholder="Choisir"
              data={COLORS}
              onChange={(colors) =>
                form.setFieldValue('colors', colors)
              }
            />
            <NumberInput
              withAsterisk
              min={0}
              decimalScale={2}
              label="Prix (€)"
              key={form.key('price')}
              {...form.getInputProps('price')}
            />
          </Stack>
        </Group>
        <Textarea
          withAsterisk
          autosize
          minRows={3}
          label="Description"
          key={form.key('description')}
          {...form.getInputProps('description')}
        />
        <Group justify="space-between">
          <Button variant="default">Sauvegarder</Button>
          <Button type="submit" loading={form.submitting}>
            Valider
          </Button>
        </Group>
      </Stack>
    </form>
  )
}

export default SellForm
