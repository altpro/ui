<!--
  <Combobox v-model="status" name="status" label="Status" :options="statuses" />
  <Combobox v-model="tags" name="tags" label="Tags" :options="tags" multiple :max="3" />
  <Combobox v-model="customerId" name="customer_id" label="Customer" src="/customers/search" :options="[{ value: 42, label: 'Acme Ltd' }]" />
  One trigger styled like .input, showing the value, that opens a popover. The semantics follow the mode:
  - no search: the trigger is a select-only combobox (WAI-ARIA APG) and keeps focus; arrows move
    aria-activedescendant through the listbox, Enter or Space picks (toggles with multiple, the panel staying
    open), typing jumps to a label.
  - with search (searchable, over 12 options, src or create): the trigger is a combobox whose popup is a
    dialog; in it the search box is the combobox for the listbox, with aria-activedescendant.
  The value is submitted by a hidden <select>, so a native form reset and Inertia's reset() put it back as
  they would a select: its options' defaultSelected hold the starting value. Writes to that select from
  outside, a reset("field") included, come back into the model.
  `src` is a URL (GET src?q=…, answering [{ value, label }]) or (q) => Promise<[{ value, label }]>.
  `create` is a URL (POST { label }, answering { value, label }; a 422 shows its error) or (label) => Promise<{ value, label }>.
  `options` seeds the labels of selected values, so with `src` pass the selected records there.
  aria-* attributes go on the trigger, everything else on the wrapper.
-->
<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, useAttrs, useId, watch } from "vue";

const model = defineModel();
const props = defineProps({
  label: { type: String, required: true },
  placeholder: String, // shown on the trigger with nothing selected
  options: { type: Array, default: () => [] }, // [{ value, label }]
  name: String,
  form: String,
  multiple: Boolean,
  searchable: { type: Boolean, default: undefined },
  src: [String, Function],
  create: [String, Function],
  max: Number,
  required: Boolean,
  disabled: Boolean,
  autofocus: Boolean,
});
defineOptions({ inheritAttrs: false });
const attrs = useAttrs();
const split = (aria) => Object.fromEntries(Object.entries(attrs).filter(([k]) => k.startsWith("aria-") === aria));

const id = useId();
const trigger = ref(), pop = ref(), input = ref(), hidden = ref();
const search = computed(() => !!(props.src || props.create) || (props.searchable ?? props.options.length > 12));
const selectOnly = computed(() => !search.value);

// what is selected, as strings, and the labels of everything ever selected or offered
const keys = computed(() => [model.value ?? []].flat().filter((v) => v != null && v !== "").map(String));
const labels = reactive(new Map());
watch(() => props.options, (list) => list.forEach((o) => labels.set(String(o.value), o)), { immediate: true });
const selected = computed(() => keys.value.map((k) => labels.get(k) ?? { value: k, label: k }));
const keySet = computed(() => new Set(keys.value));
const has = (o) => keySet.value.has(String(o.value));
const full = computed(() => props.multiple && keys.value.length >= props.max);
const capped = (o) => full.value && !has(o);

// `drawn` holds the rows in the page: from opening until the panel has faded out, so a closed one costs nothing
const open = ref(false), drawn = ref(false), q = ref(""), active = ref(-1), pinned = ref([]);
const remote = ref([]), loading = ref(false), creating = ref(false), error = ref("");
const matches = computed(() => {
  if (props.src) return remote.value;
  const term = q.value.trim().toLowerCase();
  return term ? props.options.filter((o) => o.label.toLowerCase().includes(term)) : props.options;
});
// a long local list draws its first rows only and the search box narrows it; `src` limits on the server, and
// without a search box there is nothing to narrow with
const LIMIT = 100;
const cut = computed(() => search.value && !props.src && matches.value.length > LIMIT);
const list = computed(() => {
  const found = cut.value ? matches.value.slice(0, LIMIT) : matches.value;
  if (q.value) return found;
  // nothing typed: what is selected but past the limit comes first, so opening still lands on it
  if (!props.multiple) return cut.value ? [...matches.value.slice(LIMIT).filter(has), ...found] : found;
  // and with several, what was selected on opening but is not in the rows, results or options comes first, so it
  // can be unticked; it stays while the panel is open, so a row does not vanish from under the pointer
  const shown = new Set(found.map((o) => String(o.value)));
  return [...pinned.value.filter((o) => !shown.has(String(o.value))), ...found];
});
const canCreate = computed(() => {
  const label = q.value.trim().toLowerCase();
  return !!props.create && !!label && !loading.value && !matches.value.some((o) => o.label.toLowerCase() === label);
});
const count = computed(() => list.value.length + (canCreate.value ? 1 : 0));
const number = (n) => n.toLocaleString();
const status = computed(() => error.value || (creating.value ? "Adding…" : loading.value ? "Searching…" : search.value && !count.value ? "No results"
  : cut.value ? `Showing ${number(LIMIT)} of ${number(matches.value.length)}. Type to narrow.` : ""));
const optionId = (i) => `${id}-${i}`;
const activeId = computed(() => (open.value && active.value >= 0 && active.value < count.value ? optionId(active.value) : null));

// The hidden select. The template binds `selected` to the starting values only: Vue writes that as the
// attribute too, which is what a reset goes back to. What is selected now is written here, as the property.
const initial = keys.value;
const submitted = computed(() => [...new Set([...initial, ...keys.value])]);
const domKeys = () => [...hidden.value.selectedOptions].map((o) => o.value).filter(Boolean).join("\n");
let written, parentForm;
watch(() => keys.value.join("\n"), () => {
  for (const o of hidden.value.options) o.selected = o.value ? keys.value.includes(o.value) : !keys.value.length;
  written = domKeys();
  // a real change event, so Inertia's <Form> sees the field change (isDirty) and @change on the wrapper fires
  hidden.value.dispatchEvent(new Event("change", { bubbles: true }));
}, { flush: "post" });
// Something else wrote to the select: a native reset, Inertia's reset(), or its reset("field"), which fires
// no event. Read it into the model, with or without v-model, so the trigger follows at once.
const external = () => {
  if (!hidden.value || domKeys() === written) return;
  written = domKeys();
  const values = written.split("\n").filter(Boolean).map((k) => labels.get(k)?.value ?? k);
  model.value = props.multiple ? values : values[0] ?? null;
};
// so each write to the select or an option calls the native setter and then checks, as React does to track input values
const hook = (el, proto, name) => {
  const native = Object.getOwnPropertyDescriptor(proto, name);
  if (el && !Object.hasOwn(el, name)) Object.defineProperty(el, name, { configurable: true, get: native.get, set(v) { native.set.call(this, v); queueMicrotask(external); } });
};
const hookOption = (el) => hook(el, HTMLOptionElement.prototype, "selected");
// the browser resets before its reset event, Inertia after, so wait either way
const later = () => setTimeout(external);
onMounted(() => {
  written = domKeys();
  hook(hidden.value, HTMLSelectElement.prototype, "value");
  (parentForm = hidden.value.form)?.addEventListener("reset", later);
});
onBeforeUnmount(() => parentForm?.removeEventListener("reset", later));

const close = (refocus) => {
  if (pop.value?.matches(":popover-open")) pop.value.hidePopover();
  if (refocus) trigger.value.focus();
};

function choose(o) {
  if (capped(o)) return;
  labels.set(String(o.value), o);
  if (!props.multiple) {
    model.value = o.value;
    return close(true);
  }
  model.value = has(o) ? model.value.filter((v) => String(v) !== String(o.value)) : [...(model.value ?? []), o.value];
}

function clear() {
  model.value = props.multiple ? [] : null;
  trigger.value.focus();
}

const xsrf = () => decodeURIComponent(document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/)?.[1] ?? "");
async function request(url, body) {
  const headers = { Accept: "application/json", "X-XSRF-TOKEN": xsrf(), ...(body && { "Content-Type": "application/json" }) };
  const res = await fetch(url, { method: body ? "POST" : "GET", headers, body: body && JSON.stringify(body) });
  const data = await res.json().catch(() => null);
  if (res.status === 422) throw new Error(data?.errors?.label?.[0] ?? data?.message);
  if (!res.ok || data == null) throw new Error();
  return data;
}

// debounced; a response for an older query is dropped
let seq = 0, timer;
function find(wait = 250) {
  clearTimeout(timer);
  const n = ++seq;
  loading.value = true;
  error.value = "";
  timer = setTimeout(async () => {
    try {
      const term = q.value.trim();
      const found = typeof props.src === "function" ? await props.src(term) : await request(`${props.src}${props.src.includes("?") ? "&" : "?"}q=${encodeURIComponent(term)}`);
      if (!Array.isArray(found)) throw new Error();
      if (n === seq) remote.value = found;
    } catch {
      if (n === seq) error.value = "Could not load results.";
    } finally {
      if (n === seq) loading.value = false;
    }
  }, wait);
}
watch(q, () => props.src && open.value && find());
// a new query or new results put the first option forward, so Enter picks it
watch([q, remote], () => open.value && (active.value = count.value ? 0 : -1));

async function add() {
  const label = q.value.trim();
  // a second Enter while the first request runs, or a full list, would create a record that is never selected;
  // pick() reaches here for any index past the results, so check the Add option is really there
  if (!canCreate.value || creating.value || full.value) return;
  creating.value = true;
  error.value = "";
  const was = JSON.stringify(model.value ?? null);
  try {
    const o = typeof props.create === "function" ? await props.create(label) : await request(props.create, { label });
    // the reader picked something else while it was being added: the record exists, and a search finds it, but the
    // choice stays theirs. Several values only grow, so the new one joins them.
    if (!props.multiple && JSON.stringify(model.value ?? null) !== was) return;
    if (q.value.trim() === label) q.value = "";
    // a value the reader picked meanwhile stays picked: choose() would toggle it off
    if (!(props.multiple && has(o))) choose(o);
  } catch (e) {
    error.value = e.message || `Could not add “${label}”.`;
  } finally {
    creating.value = false;
  }
}

const pick = (i) => (i === list.value.length ? add() : list.value[i] && choose(list.value[i]));

// beforetoggle runs as the popover opens or closes, so keys that follow at once see the new state;
// toggle runs after, when the search box can take focus
function beforetoggle(e) {
  open.value = e.newState === "open";
  if (open.value) drawn.value = true;
  pinned.value = open.value ? selected.value : [];
  clearTimeout(timer);
  seq++;
  [q.value, loading.value, error.value] = ["", false, ""];
  active.value = open.value && list.value.length ? Math.max(0, list.value.findIndex(has)) : -1;
  if (open.value && props.src) find(0);
}
function toggle(e) {
  // preventScroll: the panel is anchored beside a trigger already in view, and Chrome's scroll on focus can
  // place a panel that has just flipped above its trigger wrongly and scroll the page away from both
  if (e.newState === "open") return search.value && input.value.focus({ preventScroll: true });
  // closed, but still fading out: the rows go when that ends, unless it opened again meanwhile
  Promise.allSettled((pop.value?.getAnimations() ?? []).map((a) => a.finished)).then(() => (drawn.value = open.value));
}

// select-only: type-ahead jumps to the first label starting with what was typed in the last half second
let typed = "", typedAt = 0;
const typeahead = (ch) => {
  typed = (Date.now() - typedAt > 500 ? "" : typed) + ch.toLowerCase();
  typedAt = Date.now();
  const i = list.value.findIndex((o) => o.label.toLowerCase().startsWith(typed));
  if (i >= 0) active.value = i;
};

function keydown(e) {
  const char = e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey;
  const last = count.value - 1;
  // with no options, last is -1 and so is every move
  const to = (i) => Math.min(Math.max(i, 0), last);
  const moves = { ArrowDown: to(active.value + 1), ArrowUp: to(active.value - 1) };
  // Home and End move the caret in a search box, and through the options otherwise
  if (selectOnly.value) Object.assign(moves, { Home: to(0), End: last });
  if (e.target === trigger.value && !open.value) {
    if (!(e.key in moves) && !(selectOnly.value && char)) return;
    e.preventDefault();
    // a click, so the trigger is the popover's anchor
    trigger.value.click();
    if (e.key === "Home" || e.key === "End") active.value = moves[e.key];
    if (char) typeahead(e.key);
    return;
  }
  if (e.key in moves) {
    e.preventDefault();
    active.value = moves[e.key];
  } else if (e.key === "Enter" || (selectOnly.value && e.key === " ")) {
    e.preventDefault();
    // while a search runs the results are the last query's, so a fast typist or a barcode scanner would get the wrong one
    if (!loading.value) pick(active.value);
  } else if (selectOnly.value && char) {
    typeahead(e.key);
  }
}

// Escape closes this popover only, not a dialog it sits in; focus leaving the trigger and panel closes it. A component
// unmounting with focus inside it (the page changing) has its refs cleared before the browser reports the focus leaving
const escape = (e) => open.value && (e.preventDefault(), close(true));
const focusout = (e) => ![trigger.value, pop.value].some((el) => el?.contains(e.relatedTarget)) && close();
watch(activeId, (v) => v && nextTick(() => document.getElementById(v)?.scrollIntoView({ block: "nearest" })));
</script>

<template>
  <div class="combobox" v-bind="split(false)" @keydown.esc="escape" @focusout="focusout">
    <select ref="hidden" hidden :name="name && (multiple ? `${name}[]` : name)" :form="form" :multiple="multiple" :disabled="disabled">
      <option v-if="!multiple" :ref="hookOption" value="" :selected="!initial.length" />
      <option v-for="k in submitted" :key="k" :ref="hookOption" :value="k" :selected="initial.includes(k)" />
    </select>
    <button ref="trigger" type="button" class="input" role="combobox" :aria-label="label" :aria-haspopup="selectOnly ? 'listbox' : 'dialog'" :aria-controls="selectOnly ? `${id}-list` : id" :aria-expanded="open" :aria-activedescendant="selectOnly ? activeId : null" :aria-required="required || null" :popovertarget="id" :data-count="multiple && keys.length > 1 ? keys.length : null" :disabled="disabled" :autofocus="autofocus" v-bind="split(true)" @keydown="keydown"><span :data-placeholder="!selected.length || null">{{ selected.map((o) => o.label).join(", ") || placeholder }}</span></button>
    <div :id="id" ref="pop" popover class="dropdown" :role="selectOnly ? null : 'dialog'" :aria-label="selectOnly ? null : label" @beforetoggle="beforetoggle" @toggle="toggle">
      <input v-if="search" ref="input" v-model="q" class="input" type="text" role="combobox" autocomplete="off" aria-autocomplete="list" aria-expanded="true" :aria-label="`Search ${label}`" :aria-controls="`${id}-list`" :aria-activedescendant="activeId" @keydown="keydown">
      <!-- tabindex: Firefox would put the scrolling list in the tab order -->
      <ul :id="`${id}-list`" role="listbox" tabindex="-1" :aria-label="label" :aria-multiselectable="multiple || null">
        <li v-for="(o, i) in drawn ? list : []" :id="optionId(i)" :key="o.value" role="option" :aria-selected="has(o)" :aria-disabled="capped(o) || null" :data-active="i === active || null" @mousedown.prevent @pointermove="active = i" @click="pick(i)">{{ o.label }}</li>
        <li v-if="drawn && canCreate" :id="optionId(list.length)" role="option" aria-selected="false" :aria-disabled="full || null" :data-active="active === list.length || null" @mousedown.prevent @pointermove="active = list.length" @click="pick(list.length)">Add “{{ q.trim() }}”</li>
      </ul>
      <p v-if="search" role="status">{{ status }}</p>
    </div>
    <button v-if="!disabled && keys.length && (multiple || !required)" type="button" class="btn ghost" :aria-label="`Clear ${label}`" @click="clear"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></button>
  </div>
</template>
