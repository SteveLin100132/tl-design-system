# ä»»å?æ¸…å–®ï¼šPhase 1 - Design Token ç³»çµ±

**è¼¸å…¥ä¾†æ?**ï¼š`/specs/002-phase1-design-tokens/` è¨­è??‡ä»¶

**?ç½®?‡ä»¶**ï¼šplan.mdï¼ˆå?å¡«ï??spec.mdï¼ˆå?å¡«ï??research.md?data-model.md?contracts/phase1-design-tokens-contracts.md?quickstart.md

**æ¸¬è©¦ç­–ç•¥**ï¼šä?è¦æ ¼ç´å…¥å¿…è?æ¸¬è©¦ï¼ˆæ??¨å¯é©—è??ˆè??å†ªç­‰æ€§ã€å??…ä??¨ç?é©—è?ï¼?

**çµ„ç??¹å?**ï¼šä?ä½¿ç”¨?…æ?äº‹å?çµ„ï?ç¢ºä?æ¯å€‹æ?äº‹å¯?¨ç?å¯¦ä??‡é?è­‰ã€?

## ?¼å?ï¼š`[ID] [P?] [Story] ?è¿°`

- **[P]**ï¼šå¯å¹³è??·è?ï¼ˆä??Œæ?æ¡ˆã€ç„¡?ªå??ä?è³´ï?
- **[Story]**ï¼šå?ä½¿ç”¨?…æ?äº‹é?æ®µé?æ¨™è?ï¼ˆUS1?US2?US3ï¼?
- ?€?‰ä»»?™æ?è¿°å??ˆå??«ç²¾ç¢ºæ?æ¡ˆè·¯å¾?

## Phase 1ï¼šSetupï¼ˆå…±?¨åŸºç¤ï?

**?®ç?**ï¼šå?å§‹å?ä¸¦ä¸²??`@tl/tokens` å¥—ä»¶??monorepo å·¥å…·?ˆã€?

- [X] T001 ??`packages/tokens/package.json` å»ºç? `@tl/tokens` å¥—ä»¶éª¨æ¶??scripts
- [X] T002 ??`pnpm-workspace.yaml` ?°å? `@tl/tokens` workspace è¨­å?
- [X] T003 [P] ??`packages/tokens/tsconfig.json` ?°å? tokens å¥—ä»¶ TypeScript ç·¨è­¯è¨­å?
- [X] T004 [P] ??`packages/tokens/README.md` å»ºç?å¥—ä»¶ä½¿ç”¨èªªæ??ºç??§å®¹
- [X] T005 ??`turbo.json` è¨­å? tokens å»ºæ?è¼¸å‡º?‡ä?è³´é?ä¿‚å?

---

## Phase 2ï¼šFoundationalï¼ˆé˜»å¡æ€§å?ç½®ï?

**?®ç?**ï¼šå»ºç«‹æ??‰æ?äº‹å…±?¨ä?å¿…é??ˆå??ç??å??‡å»ºæ§‹åŸºç¤è¨­?½ã€?

**?œéµè¦æ?**ï¼šæ­¤?æ®µ?ªå??å?ï¼Œä??¯é?å§‹ä»»ä½•ä½¿?¨è€…æ?äº‹ä»»?™ã€?

- [X] T006 ??`packages/tokens/package.json` å®‰è??å??‡å»ºæ§‹æ??€?¸ä?å¥—ä»¶
- [X] T007 ??`packages/tokens/scripts/extract.ts` å¯¦ä???HTML ?å? CSS è®Šæ•¸æµç?
- [X] T008 [P] ??`packages/tokens/src/lib/token-key-map.ts` å¯¦ä?è®Šæ•¸?ç¨±??token key ?„æ?å°„å·¥??
- [X] T009 [P] ??`packages/tokens/src/lib/type-inference.ts` å¯¦ä? token `$type` ?¨æ–·å·¥å…·
- [X] T010 ??`packages/tokens/src/lib/write-dtcg.ts` å¯¦ä??¯é??¾ç? DTCG JSON è¼¸å‡º??
- [X] T011 ??`packages/tokens/style-dictionary.config.js` å»ºç? Style Dictionary v4 å¤šå¹³?°è¨­å®?
- [X] T012 [P] ??`packages/tokens/tests/fixtures/design-system-sample.html` å»ºç??å?æ¸¬è©¦ fixture
- [X] T013 ??`packages/tokens/tests/extract.test.ts` ?°å??å??‡å??¥æ¨?·å–®?ƒæ¸¬è©?
- [X] T014 ??`packages/tokens/tests/build.test.ts` ?°å? style-dictionary å»ºæ? smoke test
- [X] T015 ??`packages/tokens/src/index.ts` ?°å? tokens å¥—ä»¶?§éƒ¨ helper ?¯å‡º?¥å£

**æª¢æŸ¥é»?*ï¼šæ??–è?å»ºæ??ºç?è¨­æ–½å·²å??ä?é©—è??šé???

---

## Phase 3ï¼šUser Story 1 - Token ?å???Schema å»ºç?ï¼ˆPriority: P1ï¼?

**?®æ?**ï¼šç”± `docs/design/trendlink-design-system.html` ?¢å‡ºå®Œæ•´ä¸”å¯?ç¾??DTCG raw/semantic schemaï¼Œä¸¦ä¿è?å¼•ç”¨?‰æ???

**?¨ç?æ¸¬è©¦**ï¼šåœ¨ `@tl/tokens` ?·è? extract/build/validateï¼Œç¢ºèª?`packages/tokens/src/raw/*.json`?`packages/tokens/src/semantic/*.json` ??`packages/tokens/dist/tokens.json` å®Œæ•´?ç„¡?¸ç©ºå¼•ç”¨ä¸”ä??ƒç?ç©©å???

### User Story 1 æ¸¬è©¦ä»»å?

- [X] T016 [P] [US1] ??`packages/tokens/tests/validate-refs.test.ts` ?°å?èªæ?å¼•ç”¨é©—è?æ¸¬è©¦
- [X] T017 [P] [US1] ??`packages/tokens/tests/schema-version.test.ts` ?°å? schema ?ˆæœ¬?‡ç?æ§‹é?è­‰æ¸¬è©?
- [X] T018 [P] [US1] ??`packages/tokens/tests/extract-idempotency.test.ts` ?°å??å??ªç??§æ¸¬è©?

### User Story 1 å¯¦ä?ä»»å?

- [X] T019 [P] [US1] ??`packages/tokens/src/raw/color.json` å®šç¾© raw ?²å½© token ç¾¤ç?
- [X] T020 [P] [US1] ??`packages/tokens/src/raw/text.json` å®šç¾© raw ?‡å??è¡¨?¢è??€?‹è‰² token ç¾¤ç?
- [X] T021 [P] [US1] ??`packages/tokens/src/raw/dimension.json` å®šç¾© raw å°ºå¯¸??spacing token ç¾¤ç?
- [X] T022 [P] [US1] ??`packages/tokens/src/raw/typography.json` å®šç¾© raw ?’ç? token ç¾¤ç?
- [X] T023 [P] [US1] ??`packages/tokens/src/raw/gradient.json` å®šç¾© raw æ¼¸å±¤ token ç¾¤ç?
- [X] T024 [P] [US1] ??`packages/tokens/src/raw/shadow.json` å®šç¾© raw ?°å½± token ç¾¤ç?
- [X] T025 [P] [US1] ??`packages/tokens/src/raw/motion.json` å®šç¾© raw ?•æ? token ç¾¤ç?
- [X] T026 [P] [US1] ??`packages/tokens/src/semantic/color.json` å®šç¾©èªæ??²å½© alias token
- [X] T027 [P] [US1] ??`packages/tokens/src/semantic/status.json` å®šç¾©èªæ??€??alias token
- [X] T028 [US1] ??`packages/tokens/scripts/validate-refs.ts` å¯¦ä?èªæ?å¼•ç”¨æª¢æŸ¥?³æœ¬
- [X] T029 [US1] ??`packages/tokens/scripts/validate-schema.ts` å¯¦ä???`$version` semver æª¢æŸ¥??schema ?ˆç?é©—è???
- [X] T030 [US1] ??`packages/tokens/scripts/build-schema.ts` ?°å??¹å±¤ `$version` ?‡å?ä½?schema ?¢ç?æ­¥é?
- [X] T031 [US1] ??`packages/tokens/package.json` ä¸²æ¥ `extract`?`build`?`validate`?`test` ?‡ä»¤

**æª¢æŸ¥é»?*ï¼šUser Story 1 ?¯ç¨ç«‹é?ä½œä¸¦?¢å‡º?‰æ? DTCG token schema??

---

## Phase 4ï¼šUser Story 2 - CSS è®Šæ•¸ç³»çµ±ï¼ˆPriority: P2ï¼?

**?®æ?**ï¼šç”± schema ?¢å‡ºå®Œæ•´?å¯?ç¾??`:root` CSS custom properties??

**?¨ç?æ¸¬è©¦**ï¼šå»ºæ§?CSS è¼¸å‡ºä¸¦ç¢ºèªæ???schema token ?½å‡º?¾åœ¨ `packages/tokens/dist/variables.css`ï¼Œä??è?å»ºæ?ä½å?çµ„å??¨ä??´ã€?

### User Story 2 æ¸¬è©¦ä»»å?

- [X] T032 [P] [US2] ??`packages/tokens/tests/css-coverage.test.ts` ?°å? CSS è®Šæ•¸è¦†è??‡æ¸¬è©?
- [X] T033 [P] [US2] ??`packages/tokens/tests/css-idempotency.test.ts` ?°å? CSS ?è?å»ºæ??ªç??§æ¸¬è©?

### User Story 2 å¯¦ä?ä»»å?

- [X] T034 [US2] ??`packages/tokens/style-dictionary.config.js` è¨­å? CSS å¹³å°è¼¸å‡º?‡å‘½?è???
- [X] T035 [US2] ??`packages/tokens/dist/variables.css` ?¢ç?ä¸¦æ?äº?CSS è®Šæ•¸?¢ç‰©
- [X] T036 [US2] ??`apps/portal/app/globals.css` ?°å? portal æ®¼å±¤ CSS ?¯å…¥ç¯„ä?
- [X] T037 [US2] ??`specs/002-phase1-design-tokens/contracts/phase1-design-tokens-contracts.md` è£œå? CSS è®Šæ•¸?ˆç?èªªæ?

**æª¢æŸ¥é»?*ï¼šUser Story 2 ?¯ç¨ç«‹é?ä½œï?ä¸?CSS è®Šæ•¸?¯æ?è²»ä¸¦?·æ±ºå®šæ€§è¼¸?ºã€?

---

## Phase 5ï¼šUser Story 3 - Tailwind ?´å?å±¤ï?Priority: P3ï¼?

**?®æ?**ï¼šæ?ä¾›æ?å°„è‡³ token é©…å? CSS è®Šæ•¸??Tailwind presetï¼Œè? utilities ä½¿ç”¨è¨­è?ç³»çµ±?¸å€¼ã€?

**?¨ç?æ¸¬è©¦**ï¼šå? `@tl/tokens/tailwind` è¼‰å…¥æ¸¬è©¦??Tailwind configï¼Œç¢ºèªç???utilities å¼•ç”¨ token è¡ç??¼ï??Œé? Tailwind ?è¨­??

### User Story 3 æ¸¬è©¦ä»»å?

- [X] T038 [P] [US3] ??`packages/tokens/tests/tailwind-preset.test.ts` ?°å? Tailwind preset å½¢ç??‡åŒ¯?ºæ¸¬è©?
- [X] T039 [P] [US3] ??`packages/tokens/tests/tailwind-utilities.test.ts` ?°å? Tailwind utility ?Ÿæ?å¿«ç…§æ¸¬è©¦

### User Story 3 å¯¦ä?ä»»å?

- [X] T040 [US3] ??`packages/tokens/src/formats/theme-colors.cjs` å¯¦ä? Tailwind ?²å½©? å? formatter
- [X] T041 [US3] ??`packages/tokens/src/formats/preset.cjs` å¯¦ä? Tailwind preset formatter
- [X] T042 [US3] ??`packages/tokens/style-dictionary.config.js` è¨»å? Tailwind ?ªè??¼å??‡å¹³?°è¼¸??
- [X] T043 [US3] ??`packages/tokens/dist/tailwind/preset.js` ?¢ç?ä¸¦æ?äº?Tailwind preset ?¢ç‰©
- [X] T044 [US3] ??`packages/tokens/package.json` ?¯å‡º tailwind å­è·¯å¾‘å?ç´?

**æª¢æŸ¥é»?*ï¼šUser Story 3 ?¯ç¨ç«‹é?ä½œï?ä¸¦å???token é©…å???Tailwind ?´å???

---

## Phase 6ï¼šPolishï¼ˆè·¨?…ä??¶æ?ï¼?

**?®ç?**ï¼šè?é½?CI å®ˆé??è·¨å¥—ä»¶?´å??‡æ?ç¨‹æ?ä»¶ã€?

- [X] T045 ??`.github/workflows/tokens-ci.yml` ?°å? extract/build/diff ?ªç???CI workflow
- [X] T046 [P] ??`tests/unit/package-boundary.test.ts` ?°å? `@tl/tokens` workspace ?Šç??‡å?è¦å??€?´æ–°
- [X] T047 [P] ??`tooling/ci/design-compliance.mjs` ?°å?ç¡¬ç·¨ç¢¼è¨­è¨ˆå€¼åµæ¸¬è??‡æ›´??
- [X] T048 ??`packages/tokens/dist/tokens.js` ?äº¤æ¨™æ? JS è¼¸å‡º?¢ç‰©
- [X] T049 ??`packages/tokens/dist/tokens.json` ?äº¤æ¨™æ? DTCG JSON è¼¸å‡º?¢ç‰©
- [X] T050 ??`specs/002-phase1-design-tokens/quickstart.md` é©—è?ä¸¦æ›´??quickstart ?‡ä»¤æµç?ç¯„ä?

---

## ä¾è³´?‡åŸ·è¡Œé?åº?

### ?æ®µä¾è³´

- **Phase 1ï¼ˆSetupï¼?*ï¼šç„¡ä¾è³´ï¼Œå¯ç«‹å³?‹å?
- **Phase 2ï¼ˆFoundationalï¼?*ï¼šä?è³?Phase 1ï¼Œä??»å??€?‰ä½¿?¨è€…æ?äº?
- **Phase 3ï¼ˆUS1ï¼?*ï¼šä?è³?Phase 2 å®Œæ?
- **Phase 4ï¼ˆUS2ï¼?*ï¼šä?è³?US1 schema è¼¸å‡º??foundational å»ºæ??ºç?
- **Phase 5ï¼ˆUS3ï¼?*ï¼šä?è³?US1 schema è¼¸å‡ºï¼Œä¸¦?€??US2 CSS è®Šæ•¸?ˆç?ä¸€??
- **Phase 6ï¼ˆPolishï¼?*ï¼šä?è³´ç›®æ¨™ä½¿?¨è€…æ?äº‹å???

### ä½¿ç”¨?…æ?äº‹ä?è³?

- **US1ï¼ˆP1ï¼?*ï¼šFoundational å¾Œå³?¯é?å§‹ï?ä¸ä?è³´å…¶ä»–æ?äº?
- **US2ï¼ˆP2ï¼?*ï¼šUS1 å¾Œé?å§‹ï??€ schema ??dist baselineï¼?
- **US3ï¼ˆP3ï¼?*ï¼šUS1 å¾Œé?å§‹ï?ä¸¦é?å°é? US2 CSS è¼¸å‡º???

### ?„æ?äº‹å…§?¨é?åº?

- ?¡é??ˆå¯«æ¸¬è©¦?é€²å…¥å¯¦ä?
- ?ˆå?ç¾?raw/semantic tokenï¼Œå?å¯¦ä? validator
- validator å®Œæ?å¾Œå?ä¸²æ¥ CI/?ªç??§å??€
- æ¯å€‹æ?äº‹é??ˆé€šé??ªèº«æª¢æŸ¥é»ï??é€²å…¥ä¸‹ä??ªå?ç´?

## ?¯å¹³è¡Œæ???

- **Setup**ï¼šT003?T004 ?¯å¹³è¡?
- **Foundational**ï¼šT008?T009?T012 ?¯åœ¨ T007 å¾Œå¹³è¡?
- **US1**ï¼šT019-T027 ?¯ä?æª”æ??€?‰æ?å¹³è?
- **US2**ï¼šT032?T033 ?¯å¹³è¡Œæ’°å¯?
- **US3**ï¼šT038?T039 ?¯å¹³è¡Œæ’°å¯?
- **Polish**ï¼šT046?T047 ?¯å¹³è¡?

## å¹³è??·è?ç¯„ä?ï¼šUser Story 1

```bash
# raw/semantic å»ºæ¨¡ä»»å??¯å¹³è¡ŒåŸ·è¡?
T019 packages/tokens/src/raw/color.json
T020 packages/tokens/src/raw/text.json
T021 packages/tokens/src/raw/dimension.json
T022 packages/tokens/src/raw/typography.json
T023 packages/tokens/src/raw/gradient.json
T024 packages/tokens/src/raw/shadow.json
T025 packages/tokens/src/raw/motion.json
T026 packages/tokens/src/semantic/color.json
T027 packages/tokens/src/semantic/status.json
```

## å¹³è??·è?ç¯„ä?ï¼šUser Story 3

```bash
# Tailwind é©—è?ä»»å??¯å¹³è¡ŒåŸ·è¡?
T038 packages/tokens/tests/tailwind-preset.test.ts
T039 packages/tokens/tests/tailwind-utilities.test.ts
```

## å¯¦ä?ç­–ç•¥

### MVP ?ªå?ï¼ˆå? User Story 1ï¼?

1. å®Œæ? Phase 1 ??Phase 2
2. å®Œæ? Phase 3ï¼ˆUS1ï¼?
3. é©—è? extract/build/validate æµç???schema å®Œæ•´??
4. US1 æª¢æŸ¥é»é€šé?å¾Œå??²è?ç¤ºç??–å?ä½?

### æ¼¸é€²äº¤ä»?

1. ?ˆäº¤ä»?US1ï¼šæ???+ DTCG schema + validators
2. ?äº¤ä»?US2ï¼šCSS è®Šæ•¸æ¶ˆè²»ä»‹é¢
3. ?äº¤ä»?US3ï¼šTailwind preset ?´å?
4. ?€å¾Œæ”¶??CI/?ªç????ˆè?å®ˆé?

### ?˜é?å¹³è?ç­–ç•¥

1. ?¨å“¡?ˆå???Setup + Foundational
2. ?¶å?ä¾æ?äº‹å?å·¥ï?
   - å·¥ç?å¸?Aï¼šUS1 schema/å»ºæ¨¡/validators
   - å·¥ç?å¸?Bï¼šUS2 CSS è¼¸å‡º/è¦†è??‡é?è­?
   - å·¥ç?å¸?Cï¼šUS3 Tailwind ? å?/preset
3. ?€å¾Œå…±?Œå???Phase 6 ??CI ?‡å?è¦å¼·??

## ?™è¨»

- `[P]` ä»»å?ä»?¡¨?¨ä?è³´æ»¿è¶³å??¯å??¨å¹³è¡ŒåŸ·è¡?
- `[USn]` æ¨™è??ä?ä»»å??°ä½¿?¨è€…æ?äº‹ç??¯è¿½è¹¤æ€?
- è·¯å??‡è¼¸?ºå?ä»?`packages/tokens` ?ºä¸»è¦å¯¦ä½œä?ç½?
- ?€?‰ç”¢?©é?ä¿æ?æ±ºå??§è¼¸?ºï?ä»¥æ»¿è¶?FR-001 ??FR-013 ?„å†ªç­‰æ€§è?æ±?
