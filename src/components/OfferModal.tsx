import { Button, Group, Modal, NumberInput, Stack, Text } from "@mantine/core";
import { useState } from "react";

type OfferModalProps = {
  opened: boolean;
  onClose: () => void;
  title: string;
  currentPrice: number;
  onSubmit: (price: number) => void;
  loading?: boolean;
};

/** Shared "make an offer" dialog used on the item page and in chats. */
export function OfferModal({
  opened,
  onClose,
  title,
  currentPrice,
  onSubmit,
  loading = false,
}: OfferModalProps) {
  const [price, setPrice] = useState<number>(currentPrice);

  return (
    <Modal opened={opened} onClose={onClose} title="Faire une offre" centered>
      <Stack>
        <Text size="sm" c="dimmed">
          {title} — {currentPrice}€
        </Text>
        <NumberInput
          label="Nouveau prix"
          min={0}
          decimalScale={2}
          value={price}
          onChange={(value) => setPrice(Number(value) || 0)}
        />
        <Group grow>
          <Button variant="default" onClick={onClose}>
            Annuler
          </Button>
          <Button loading={loading} onClick={() => onSubmit(price)}>
            Valider
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
