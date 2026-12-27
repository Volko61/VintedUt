import { Button, Group, NumberInput, Select } from "@mantine/core";
import { useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { BRANDS, CATEGORIES, COLORS, MATERIALS, SIZES, STATE_OPTIONS } from "../constants";
import { Route, type ItemSearch } from "../routes/search";

/** Advanced filters row shared by desktop and mobile search screens. */
export function FiltersBar() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const search = Route.useSearch();

  const update = (patch: Partial<ItemSearch>) => {
    void navigate({
      to: "/search",
      search: { ...search, ...patch },
      replace: true,
    });
  };

  return (
    <Group gap="sm" align="flex-end" wrap="wrap">
      <Select
        label={t("filters.category")}
        placeholder={t("filters.all")}
        data={CATEGORIES}
        clearable
        w={160}
        value={search.category || null}
        onChange={(value) => update({ category: value ?? "" })}
      />
      <Select
        label={t("filters.size")}
        placeholder={t("filters.all")}
        data={SIZES}
        clearable
        w={110}
        value={search.size || null}
        onChange={(value) => update({ size: value ?? "" })}
      />
      <Select
        label={t("filters.brand")}
        placeholder={t("filters.all")}
        data={BRANDS}
        clearable
        w={150}
        value={search.brand || null}
        onChange={(value) => update({ brand: value ?? "" })}
      />
      <Select
        label={t("filters.color")}
        placeholder={t("filters.all")}
        data={COLORS}
        clearable
        w={140}
        value={search.color || null}
        onChange={(value) => update({ color: value ?? "" })}
      />
      <Select
        label={t("filters.material")}
        placeholder={t("filters.all")}
        data={MATERIALS}
        clearable
        w={150}
        value={search.material || null}
        onChange={(value) => update({ material: value ?? "" })}
      />
      <Select
        label={t("filters.state")}
        placeholder={t("filters.all")}
        data={STATE_OPTIONS}
        clearable
        w={150}
        value={search.state || null}
        onChange={(value) => update({ state: value ?? "" })}
      />
      <NumberInput
        label={t("filters.minPrice")}
        placeholder="0"
        min={0}
        w={100}
        value={search.minPrice || ""}
        onChange={(value) => update({ minPrice: Number(value) || 0 })}
      />
      <NumberInput
        label={t("filters.maxPrice")}
        placeholder="∞"
        min={0}
        w={100}
        value={search.maxPrice || ""}
        onChange={(value) => update({ maxPrice: Number(value) || 0 })}
      />
      <Button
        variant="subtle"
        onClick={() =>
          update({
            category: "",
            size: "",
            brand: "",
            color: "",
            material: "",
            state: "",
            minPrice: 0,
            maxPrice: 0,
          })
        }
      >
        {t("filters.reset")}
      </Button>
    </Group>
  );
}
