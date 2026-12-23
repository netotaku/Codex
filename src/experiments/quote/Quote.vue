<script setup>
import { ref, nextTick, onMounted, onUnmounted } from "vue";
import { puzzle, shuffle } from "./puzzle.js";
const props = defineProps({ quotes: Array });
const lives = ref(4),
  streak = ref(0),
  round = ref(0),
  words = ref([]),
  author = ref(""),
  message = ref("");
const board = ref(null),
  restart = ref(null);
let deck = [];
let flashTimer;

function flash(text) {
  clearTimeout(flashTimer);
  message.value = text;
  if (text && lives.value) {
    flashTimer = setTimeout(() => {
      message.value = "";
    }, 1800);
  }
}
onUnmounted(() => clearTimeout(flashTimer));

function deal() {
  if (!deck.length) {
    deck = shuffle(props.quotes);
    if (deck.at(-1).a === author.value && deck.length > 1) deck.reverse();
  }
  const { q, a } = deck.pop();
  author.value = a;
  words.value = puzzle(q);
  round.value++;
}
onMounted(deal);

function focusNext(index = -1) {
  const blanks = Array.from(board.value.querySelectorAll("input:enabled"));
  const target =
    blanks.find((el) => Number(el.dataset.index) > index) || blanks[0];
  target?.focus();
}

async function loseLife(skip = false) {
  lives.value--;
  if (skip) streak.value = 0;
  if (!lives.value) {
    flash("Game over");
    await nextTick();
    restart.value?.focus();
  } else if (skip) {
    deal();
    flash("Skipped −1");
  } else flash("Try again");
}

async function guess(cell, event) {
  const input = event.target;
  if (event.isComposing) return;
  const value = input.value.toLowerCase();
  input.value = "";
  if (!/^[a-z]$/.test(value) || cell.solved || !lives.value) return;
  if (value !== cell.letter) {
    cell.wrong = true;
    return loseLife();
  }
  cell.solved = true;
  cell.wrong = false;
  flash("");
  if (words.value.every((word) => word.every((c) => !c.code || c.solved))) {
    streak.value++;
    flash("Solved!");
    deal();
    await nextTick();
    focusNext();
    return;
  }
  await nextTick();
  focusNext(cell.index);
}
async function again() {
  lives.value = 4;
  streak.value = 0;
  flash("");
  deal();
  await nextTick();
  focusNext();
}
</script>
<template>
  <section class="codeword" aria-label="Codeword puzzle">
    <p>
      Each number stands for one letter. Fill in the blanks using the letters
      already shown. A wrong guess costs one life.
    </p>
    <div v-if="lives" ref="board" class="codeword__board" :key="round">
      <span class="codeword__word" v-for="(word, i) in words" :key="i">
        <template v-for="(cell, j) in word" :key="j">
          <span v-if="cell.code" class="codeword__tile">
            <input
              class="codeword__letter"
              type="text"
              maxlength="1"
              autocapitalize="off"
              autocorrect="off"
              autocomplete="off"
              :spellcheck="false"
              :data-index="cell.index"
              :disabled="cell.solved"
              :value="cell.solved ? cell.letter : ''"
              :aria-label="
                'Word ' +
                (i + 1) +
                ', letter ' +
                (j + 1) +
                ', code ' +
                cell.code
              "
              :aria-invalid="cell.wrong"
              @input="guess(cell, $event)"
              @blur="cell.wrong = false"
              @keydown.enter.prevent="focusNext(cell.index)"
            />
            <span aria-hidden="true">{{ cell.code }}</span>
          </span>
          <span v-else class="codeword__mark">{{ cell.char }}</span>
        </template>
      </span>
      <cite v-if="author" class="codeword__author">— {{ author }}</cite>
    </div>
    <div class="codeword__actions">
      <div class="codeword__score">
        <strong aria-live="polite">♡ {{ lives }} / 4 · Streak {{ streak }}</strong>
        <span class="codeword__flash" role="status">{{ message }}</span>
      </div>
      <button
        v-if="lives"
        class="button button--primary"
        @click="loseLife(true)"
        aria-describedby="skip-cost"
      >
        Next quote
      </button>
      <button
        v-else
        ref="restart"
        class="button button--primary"
        @click="again"
      >
        Play again
      </button>
    </div>
    <p class="codeword__note">
      <span v-if="lives" id="skip-cost">Skipping costs one life and resets your streak. </span>
      <i>Inspirational quotes provided by </i>
      <a href="https://zenquotes.io/">ZenQuotes</a>.
    </p>
  </section>
</template>
