<!-- Eigene Komponente: nur die Eingabe. „Prüfen“, Rückmeldung und „Lösung zeigen“ zeichnet die Runtime. -->
<script setup lang="ts">
import { computed, ref, useId, watch } from "vue";
import { text } from "./Zufall.ts";
import { generate, type Answer, type Props } from "./Kommunikationsmodell.ts";

const props = defineProps<{
  gespraeche: {
    id: string;
    sender: string;
    empfaenger: string;
    satz: string;
    meint: string;
    versteht: string;
    stellen: string;
    ursachen: string;
    frage: string;
  }[];
  texte: { id: string; text: string }[];
  nurStelle?: boolean;
  seed: number;
  checked?: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();
const id = useId();

const task = computed(() => generate(props.seed, props as Props));
const wahl = ref<string[]>(["", ""]);
watch(
  () => props.seed,
  () => (wahl.value = ["", ""]),
);
const melde = (i: number, w: string) => {
  wahl.value[i] = w;
  const fertig = wahl.value[0] && (props.nurStelle || wahl.value[1]);
  emit("answer", fertig ? wahl.value.filter(Boolean) : undefined);
};
const t = (schluessel: string) => text(props.texte, schluessel);
</script>

<template>
  <div class="modell">
    <p class="frage">{{ t(nurStelle ? "modell.auftrag.stelle" : "modell.auftrag") }}</p>
    <ol class="kette">
      <li class="feld">
        <strong>{{ t("modell.stelle.sender") }}</strong>
        <span>{{ task.gespraech.sender }} {{ t("modell.meint") }} {{ task.gespraech.meint }}</span>
      </li>
      <li class="pfeil" aria-hidden="true">⬇</li>
      <li class="feld">
        <strong>{{ t("modell.stelle.nachricht") }}</strong>
        <span>„{{ task.gespraech.satz }}“</span>
      </li>
      <li class="pfeil" aria-hidden="true">⬇</li>
      <li class="feld">
        <strong>{{ t("modell.stelle.empfaenger") }}</strong>
        <span>{{ task.gespraech.empfaenger }} {{ t("modell.versteht") }} {{ task.gespraech.versteht }}</span>
      </li>
    </ol>
    <fieldset
      v-for="(f, i) in [
        { name: t('modell.wo'), optionen: task.stellen },
        { name: t('modell.warum'), optionen: task.ursachen },
      ].slice(0, nurStelle ? 1 : 2)"
      :key="`${seed}-${i}`"
      class="wahl"
    >
      <legend>{{ f.name }}</legend>
      <label v-for="o in f.optionen" :key="o.id" :class="{ gewaehlt: wahl[i] === o.id }">
        <input
          type="radio"
          :name="`${id}-${seed}-${i}`"
          :value="o.id"
          :checked="wahl[i] === o.id"
          @change="melde(i, o.id)"
        />
        <span>{{ wahl[i] === o.id ? "➜ " : "" }}{{ o.name }}</span>
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.frage {
  font-weight: 700;
}
.kette {
  list-style: none;
  padding: 0;
  margin: 0 0 0.75rem;
  display: grid;
  gap: 0.25rem;
}
.feld {
  display: grid;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
  padding: 0.4rem 0.6rem;
}
.pfeil {
  text-align: center;
  color: var(--page-muted);
}
.wahl {
  display: grid;
  gap: 0.35rem;
  border: 0;
  padding: 0;
  margin: 0 0 0.75rem;
  min-width: 0;
}
.wahl legend {
  font-weight: 700;
}
label {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 2.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.3rem;
  padding: 0.2rem 0.6rem;
  cursor: pointer;
}
label.gewaehlt {
  border: 4px solid var(--page-accent);
}
label:focus-within {
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}
input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
</style>
