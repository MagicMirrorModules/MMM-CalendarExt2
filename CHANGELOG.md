# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [2.4.2](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.4.1...v2.4.2) (2026-12-15)

### Chores

* add address to demo config ([4b37092](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/4b3709247b022e7b3839eaa08741e2f250a22dad))
* **deps:** bump github/codeql-action from 4.38.2 to 4.39.5 ([d7b1f84](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/d7b1f84b2c922411e59535dbc7a6e14804cff721))
* sort devDependencies ([5107030](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/5107030af8c45d909d2472f85431f7eca732ba38))
* update dependencies ([d815bba](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/d815bbaaa8f9e2164ac81892ab43adf93d4c1576))

### Code Refactoring

* apply new linter rules to codebase ([0094300](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/009430015caff136ced3c82fccebd9c1dd47ea10))
* derive daily event overflow counts ([e8d09c0](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/e8d09c0d066339b4516f81c3e765ec7524caf5e6))
* extract week layout occupancy calculation ([556cc0e](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/556cc0e63935c62a20208116589526b84246205e))
* extract week row layout calculation ([5c4a80f](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/5c4a80faf9535cf5b32e16ad581afb6e64360b31))
* separate week event layout calculations ([c7e7192](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/c7e719259edb382a58b4a543eddcd50d834382b6))

## [2.4.1](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.4.0...v2.4.1) (2026-10-25)

### Bug Fixes

* enforce minimum timer intervals ([abd1b25](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/abd1b252d37af44745de9cb5f336d69346230dda))
* honor configured calendar scan default ([6a2e560](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/6a2e56056eb64f321a33a9eca349270c19141e22))
* log and default invalid intervals ([08e2898](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/08e2898e0d85c4ee35687c401ed5bb34f310ef4e))

### Chores

* add cooldown configuration for Dependabot updates ([7a80cf9](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/7a80cf9b3f6f2023ab146c10e5a0d67282b269c7))
* **lint:** replace markdownlint with ESLint ([93037f6](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/93037f6f285e97d973baee699d8ebccee3513e10))
* **lint:** replace Stylelint with ESLint CSS ([62042d9](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/62042d90dee8365536fd6788af16a990c877b151))

### Code Refactoring

* remove unused slot width override ([f7ec137](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/f7ec13721dd417db48c5c997971db9863855e38f))

## [2.4.0](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.3.7...v2.4.0) (2026-10-21)

### Features

* **config:** add module config schema ([7322252](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/7322252f59ba4eacc37a92d37fd51d7dcf8c9b01))

### Bug Fixes

* load frontend ESM on MM 2.36 ([8b3a3a7](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/8b3a3a712642cc84acde760905dd288a3a4283a6))

### Chores

* update devDependencies ([2691cee](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/2691ceeac55d843e19ea56c2c522ee3ff98b42b4))

## [2.3.7](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.3.6...v2.3.7) (2026-10-20)

### Chores

* **deps-dev:** bump @eslint/json from 1.2.0 to 2.0.0 ([cef6d72](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/cef6d72e44d1aa6eac36cf9492e23ffd0d8acb66))
* **deps-dev:** bump @eslint/json from 2.0.0 to 2.0.1 ([db86793](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/db86793554f91b55fabb4be14a8c0559d6cb2d75))
* **deps-dev:** bump commit-and-tag-version from 12.7.3 to 13.1.2 ([61d442a](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/61d442a311056c2a70604fdccd75561f7dcc67d3))
* **deps-dev:** bump eslint from 10.3.0 to 10.8.0 ([f487319](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/f487319ccd155ff48b047cbf26a23ee47e4f0430))
* **deps-dev:** bump eslint-plugin-import-x from 4.16.2 to 4.17.1 ([d066a4f](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/d066a4f8ba4d614eff34b4accdfd1920a1a6fa68))
* **deps-dev:** bump globals from 17.6.0 to 17.9.0 ([6bdeb85](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/6bdeb85da12394899b3b578431a0abeef74366e2))
* **deps-dev:** bump js-yaml from 4.3.0 to 4.3.1 ([91f528b](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/91f528b94cdb745540b8798269264b41243b2557))
* **deps-dev:** bump linkify-it from 5.0.0 to 5.0.2 ([89bd25f](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/89bd25f5d49ed7d5e5823de387fe8701076ff6b0))
* **deps-dev:** bump lint-staged from 17.0.4 to 17.2.0 ([4291b67](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/4291b67e6151adb4baaaf9ad96b51b12f401caf8))
* **deps-dev:** bump markdownlint-cli2 from 0.23.1 to 0.23.2 ([4e5b8f6](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/4e5b8f6fe94acecfdbb5f4b037fec18f9129f742))
* **deps-dev:** bump stylelint from 17.11.0 to 17.14.1 ([0c4a097](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/0c4a09754c7d202495a923c74cf0bcbbc46a19bf))
* **deps:** bump actions/checkout from 6 to 7 ([89a1ade](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/89a1adebfa266162620d23df3fbbfe709d91849e))
* **deps:** bump actions/setup-node from 6 to 7 ([84926b4](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/84926b43b1dcafbb88451b9076aeb6b2180f8630))
* **deps:** bump dayjs from 1.11.20 to 1.11.21 ([8c1b373](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/8c1b3730d96dfdcdb7dfc747098f90b3557f5a23))
* **deps:** bump fast-uri from 3.1.2 to 3.1.4 ([6a77292](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/6a772929bb208c59af94197d047b2a239f036887))
* **deps:** bump fast-uri from 3.1.4 to 3.1.5 ([cfd442e](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/cfd442ed30cdb5231ffbeda000c8a0147f666eba))
* **deps:** bump github/codeql-action from 3 to 4.37.3 ([99a1493](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/99a1493af5b238de617f34261a8d1c787cceb3c9))
* **deps:** bump github/codeql-action from 4.37.3 to 4.38.2 ([60452f4](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/60452f49206ebd477ea1b1bb608bff625aa0b402))
* **deps:** bump markdown-it and markdownlint-cli2 ([bcf3453](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/bcf3453d906db3079057425656ed8dabb789314f))
* update dependencies ([afb24dd](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/afb24dd9469ac3b56b6f80e8bd91ec7c11d7cdd2))

### Code Refactoring

* migrate scripts to ESM ([a6b523b](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/a6b523b37dd57959852a96f00c631b0045cdb30f))

## [2.3.6](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.3.5...v2.3.6) (2026-05-10)


### Documentation

* fix View filenames - replace comma-dash with dash ([116a828](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/116a828e5447b545c11a8ed457c99af0543ea1a7))
* improve event filtering, sorting & transformation guidance ([7080781](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/7080781f159f46e37547574911e8647c087f2146))
* improve Transforming section with safer examples and iconMap guidance ([9b12e9c](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/9b12e9c7a21099a6d40e77c982f948749e3c9740)), closes [#465](https://github.com/MagicMirrorModules/MMM-CalendarExt2/issues/465)
* normalize headings ([9406390](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/9406390a4509fe5e4d2db29bbf9022ac59eb1031))


### Chores

* **demo:** migrate iconMap to prefix:name format ([74ee700](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/74ee70002593ec5142e748bbd135e0a23e182233))
* update devDependencies ([861cb04](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/861cb046fe2fb190c7abba083fb4c8fcf53e0bd3))


### Code Refactoring

* **fetcher:** remove dead selfSignedCert code ([f1e8be3](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/f1e8be36617ea037b505c77b9ae2ab03fa2a81b0))

## [2.3.5](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.3.4...v2.3.5) (2026-05-08)


### Bug Fixes

* handle missing SUMMARY without crashing transform ([46bdd94](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/46bdd94760c6fa2f077a1c871ae3536151692f47)), closes [#465](https://github.com/MagicMirrorModules/MMM-CalendarExt2/issues/465)


### Documentation

* fix markdown line length ([56fa86e](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/56fa86ea05a4cc17f7774a84f6bb17925ffdc344))


### Chores

* make release deterministic by skipping pre-commit hooks ([9069267](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/90692674275bbe84fa477f04dd1e24d211b95a71))
* update devDependencies ([f40df39](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/f40df39df1f4531dfc4cb323b7267aa60b5680be))


### Code Refactoring

* extract icon normalization helper ([56ad4f0](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/56ad4f027315bd017fa5730cd6e49677a4f3dddb))
* narrow no-eval suppression to per-line instead of file-wide ([5eeb50b](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/5eeb50bb1eab4aa0b297aa2a6252434f6706ed56))
* remove unimplemented DrawSleeve stub ([6fd670e](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/6fd670e8e3d2afd3a1bf1f8f0d2a6e6b6e5c6611))

## [2.3.4](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.3.3...v2.3.4) (2026-05-07)

### Documentation

* fix transform note and clean up iconMap section ([d7b5c1f](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/d7b5c1fa089b73355780d77d974801dcbc73bb2a))

### Chores

* update dependencies ([2262e40](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/2262e400efb9ed7ed72cf6496b7fc3518c1c80c8))
* update repo URL ([5839bda](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/5839bda5f98859fbab6b11cbabdf5550a78b85a1))

## [2.3.3](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.3.2...v2.3.3) (2026-04-26)

### Chores

* **deps-dev:** bump fast-xml-parser from 5.5.5 to 5.5.9 ([6b37cd2](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/6b37cd263923fafe1298c8e034dc8ad3bc02a12b))
* update dependencies ([d1bb2f5](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/d1bb2f540aefde5ca860594eb18cd462775a0c8f))

## [2.3.2](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.3.1...v2.3.2) (2026-03-15)

### Bug Fixes

* re-register dayjs plugins in start to prevent cross-module conflicts ([f2abe70](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/f2abe703d998fde7681456b7c017819523d1f284))

## [2.3.1](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.3.0...v2.3.1) (2026-03-15)

### Bug Fixes

* update terminology rule to standardize "Bug Fixes" term ([bdca2cb](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/bdca2cb76c6a93767866cfc6e7fb63a32764ac08))

### Chores

* add GitHub issue templates for bug reports and feature requests ([393812d](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/393812d4d258ddcf33548abfbfd7103d43d46968))
* fix typos in docs and source, configure textlint terminology rule ([2cb1d10](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/2cb1d1028c9c2865b51bd2c047fc1d7b6773935e))
* remove .textlintrc.json and add .textlintignore and .textlintrc files ([3776165](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/37761655ada7c257f6ade3bf66f920b28095d775))
* simplify ESLint config ([86fce8c](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/86fce8cc83487ba8009d770e82cdb4cccec2a5cc))
* simplify prepare script ([7ffc693](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/7ffc6932315e337243dd60a2e13e9ba58b5f8e68))
* update dependencies ([a25762d](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/a25762d22a337ec8683c23b113f83d405c83a1b0))

## [2.3.0](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.2.0...v2.3.0) (2026-02-28)

### Features

* add weekStart config option (0=Sunday, 1=Monday) ([309388c](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/309388cbcef145d08ac7e9fb5750e49fa3a52627))

### Bug Fixes

* defer drawEvents to next animation frame to prevent layout race ([922689d](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/922689d2e5e409f9557792ab8166c600fc56fe84)), closes [#258](https://github.com/MagicMirrorModules/MMM-CalendarExt2/issues/258)
* replace day.format("E") with day.day() for weekday CSS classes ([2fbd2c9](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/2fbd2c9b08de49db3e27908048ce87fca060837b)), closes [#443](https://github.com/MagicMirrorModules/MMM-CalendarExt2/issues/443)
* update runner to use ubuntu-latest for Super-Linter workflow ([74391db](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/74391db3dc68dc42fffd502914042f54ad21277c))

### Chores

* update command to run unit tests in automated workflow ([1f51c9c](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/1f51c9c30bb751cc3d2932667319e4d837ec5d39))
* update dependencies ([cfa2f11](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/cfa2f11b7346600961693cafea177e6855c76f2c))
* update node engine requirement to >=20 ([3931811](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/3931811c5bb18c1c6c74c65a567e3a8c31f14b6e))

### Code Refactoring

* extract slot date logic into pure testable helper ([87ef446](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/87ef44619a39266bbe86a6568e3d258ae02b15b0))

## [2.2.0](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.1.0...v2.2.0) (2026-02-21)

### Features

* add iconMap view option for category-based icons ([d2acd9d](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/d2acd9d0b08846261f6e11812e1934c57f173230)), closes [#86](https://github.com/MagicMirrorModules/MMM-CalendarExt2/issues/86)
* migrate from Iconify v1 CDN to iconify-icon web component ([f1681fe](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/f1681fed24412358d10fba2d20405807badd4bb8))

### Chores

* add new types for chore, refactor, and test sections for changelog ([cf780b4](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/cf780b415c6778ded16035f7cc8795e963d6e078))
* update release script to commit all changes ([0456b2c](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/0456b2c7b55e88a63cf97b7322d7425fec9d8e17))

### Code Refactoring

* remove `[CALEXT2]` prefix from log messages ([bda0d31](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/bda0d3101c65d987b744c9a97e9691731f826d60))

## [2.1.0](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.0.2...v2.1.0) (2026-02-20)

### Features

* add CATEGORIES support ([e3e975d](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/e3e975d640170a4ac833915d0bc21b8aa0127e5d)), closes [#86](https://github.com/MagicMirrorModules/MMM-CalendarExt2/issues/86)

### Chores

* add demo config and script ([9378ba6](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/9378ba691e6843549169343edc24b61d6c2a31c8))
* update devDependencies ([1d36f70](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/1d36f702cbb297e42ac8eb06596ba9b3392ab8f2))
* update ESLint config ([af5d35f](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/af5d35f68e930ce46dadaefef2687c4c329edc55))

## [2.0.2](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.0.1...v2.0.2) (2026-01-18)

### Bug Fixes

* update prepare script to handle simple-git-hooks execution ([1a1f4a1](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/1a1f4a1e54f9f98fa3b67b4739611985169a9423))

### Chores

* add package-lock.json to .prettierignore ([471aed8](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/471aed8ab87cdd4fe799050c09e378715f5f1355))
* add textlintrc configuration for terminology rules ([6c11659](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/6c11659a185a6c647ac8be017530353ea8782730))
* change runner from ubuntu-latest to ubuntu-slim in workflows ([3e3f566](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/3e3f566d60260b865fd8d72383b348effdc6adff))
* **deps-dev:** bump globals from 16.5.0 to 17.0.0 ([4e9a57a](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/4e9a57a36c57ea165d2a84f17512bce26d23a61a))
* update devDependencies ([15ae656](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/15ae656fbcfd8b4b30d1db402ecfc59c31758574))
* update markdownlint configuration to include no-duplicate-heading rule ([747af52](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/747af52c0dd9f059a651de9c77f33e7fe8df75cc))

## [2.0.1](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v2.0.0...v2.0.1) (2025-12-18)

### Bug Fixes

* correct forceLocalTZ to use proper timezone handling ([85cb89f](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/85cb89f009205340c2f76929e581660d34888ea3)), closes [#97](https://github.com/MagicMirrorModules/MMM-CalendarExt2/issues/97)

### Documentation

* clarify timeFormat and dateTimeFormat usage for consistent formatting ([1758214](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/175821418f22a4319b00d7a80d73e731cc4b55f2))
* rename showAttendees example image ([d252a4a](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/d252a4ad9b5776784fedee5742b6c7a93f849274))

### Chores

* **deps:** bump actions/checkout from 5 to 6 ([e9d6e59](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/e9d6e593c054d7efdce99443c99f6690d6b34049))
* replace husky with simple-git-hooks for pre-commit linting ([a24b99d](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/a24b99d8540c4e8da7d8e457d2c6800fd92210f1))
* setup commit-and-tag-version ([ef5e911](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/ef5e911c7b85a4e4add07fcd3d3a59ec24272aaf))
* update devDependencies ([1d9b5a3](https://github.com/MagicMirrorModules/MMM-CalendarExt2/commit/1d9b5a358b91a1c1cfa9d424b221625695831f40))

## [2.0.0](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.21...v2.0.0) 2025-11-13

### Major Changes

#### Migration from Moment.js to Day.js

This release replaces Moment.js with the modern Day.js library. While Day.js is API-compatible and extensive testing has been performed, this fundamental change to the module's date handling warrants a major version bump per semantic versioning. Your existing configuration should work unchanged, but edge cases in date/time formatting may exist. Please report any unexpected behavior.

### New Features & Improvements

* feat: display attendees/guests in calendar events (solves [#100](https://github.com/MagicMirrorModules/MMM-CalendarExt2/issues/100))
  * Extract and show attendees from iCal ATTENDEE properties
  * Color-coded status badges (green/red/yellow)
  * Email privacy obfuscation
  * Configurable via showAttendees option (default: enabled)
  * Screenshot:
    ![showAttendees example](docs/Configuration/Views/showAttendees.png)
* feat: add HTTP error cooldown handling (solves [#237](https://github.com/MagicMirrorModules/MMM-CalendarExt2/issues/237))
  * Implement smart retry logic to prevent account lockouts and respect rate limits. Auth errors (401/403) and client errors (4xx) trigger 1-hour cooldowns, rate limits (429) respect Retry-After headers. Server errors (5xx) retry normally.

### Chore & Maintenance

* chore: update devDependencies
* chore: update Node.js setup action to version 6
* chore: update workflows to improve context printing and credential handling
* docs: remove obsolete memo regarding MMM-Carousel bug
* refactor: extract fetch logic to CalendarFetcher class
* refactor: move helper functions to lib directory

## [1.4.21](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.20...v1.4.21) 2025-10-06

* chore: update actions/setup-node to version 5 in automated tests workflow
* chore: update devDependencies
* docs: correct formatting for `slotAltTitleFormat` in week and month views

## [1.4.20](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.19...v1.4.20) 2025-09-08

* chore: update actions/checkout to version 5 in workflows
* chore: update dependencies
* refactor: improve error handling for iCal data parsing

## [1.4.19](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.18...v1.4.19) 2025-08-02

* chore: update devDependencies
* chore: update prepare script to handle missing husky installation gracefully
* chore: update Super-Linter to version 8

## [1.4.18](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.17...v1.4.18) 2025-07-25

* docs: change `var` to `let`
* fix: prevent undefined property access errors in ical.js event parsing (this should fix #401)

## [1.4.17](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.16...v1.4.17) 2025-07-23

* chore: update devDependencies
* refactor: remove empty stop method from NodeHelper
* refactor: replace unmaintained 'ical-expander' with 'ical.js'
  This should fix the issue with recurring events not being displayed correctly (#363).
* refactor: simplify payload handling by removing unused sender parameter

## [1.4.16](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.15...v1.4.16) 2025-07-06

* fix: ensure container visibility by removing hidden class (this should finally fix [#393](https://github.com/MagicMirrorModules/MMM-CalendarExt2/issues/393))
* refactor: improve calendar scanning methods
* refactor: simplify drawEvents method by removing layout wait logic

## [1.4.15](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.14...v1.4.15) 2025-07-06

* chore: update devDependencies
* docs: change clone command order in installation instructions
* docs: fix image URLs in `docs/Tip-Sync-with-MMM-Pages.md`
* docs: remove redundant empty lines in Event-Time documentation
* docs: update URLs in `README`
* refactor: enhance `drawEvents` method with layout readiness check (this should fix [#393](https://github.com/MagicMirrorModules/MMM-CalendarExt2/issues/393))

## [1.4.14](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.13...v1.4.14) 2025-06-03

* chore: add missing type field to `package.json`
* chore: update dependencies
* fix: correct `eventPool` slicing to properly limit items
* refactor: simplify and format code

## [1.4.13](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.12...v1.4.13) 2025-05-18 - Maintenance update

* chore: sort scripts
* chore: update devDependencies
* docs: adapt formatting of `README` and `CHANGELOG` entries for consistency

## [1.4.12](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.11...v1.4.12) 2025-05-17 - Maintenance update

* chore: add `husky` and `lint-staged` for pre-commit hooks
* chore: review linter setup
* chore: update devDependencies
* docs: format `README` and `CHANGELOG` entries for consistency

## [1.4.11](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.10...v1.4.11) 2025-04-30 - Maintenance update

* chore: add Code of Conduct
* chore: sharpen ESLint rules for consistency and error handling
* chore: switch from 'npm run' to 'node --run'
* chore: update devDependencies
* docs: update developer commands in `README`
* docs: update installation instructions to use `npm ci --omit=dev` to avoid installing `devDependencies`
* refactor: remove unused deprecated drawSlots method

## [1.4.10](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.9...v1.4.10) 2025-04-04 - Maintenance update

* fix: Handle null sceneUid correctly in work method. This will fix #383. It was caused by refactoring the code in 1.4.5 - commit 3c19d7c6091a127641e8ad87b27cedd470997e75.
* chore: Update devDependencies
* chore: update Dependabot configuration to include GitHub Actions ecosystem

## [1.4.9](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.8...v1.4.9) 2025-04-03 - Maintenance update

* Update dependencies
* refactor: update ESLint configuration to use new import plugin structure
* chore: add missing links and dates to releases in `CHANGELOG`

## [1.4.8](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.7...v1.4.8) 2025-03-11 - Maintenance update

* Update devDependencies
* Optimize stylelint configuration
* Rewording some parts of the `README`

## [1.4.7](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.6...v1.4.7) 2025-03-04 - Maintenance update

* Update CodeQL workflow
* Switch to superlinter 7
* Add formatting check step to CI
* Replace eslint-plugin-import by eslint-plugin-import
* Update devDependencies
* Simplify ESLint calls
* Remove unused release script
* Sort pakckage.json the npm standard way

## [1.4.6](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.5...v1.4.6) 2025-02-02 - Maintenance update

* Remove unused dependency `valid-url`
* Update dependencies

## [1.4.5](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.4...v1.4.5) 2024-12-06 - Maintenance update

* Optimize ESLint rules
  * remove unused
  * switch to some default settings
  * tightening up some settings
* Update devDependencies

## [1.4.4](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.3...v1.4.4) 2024-11-27

* Get rid of callback function `cb`
* Remove useless assignment and unnecessary use of `undefined`
* Simplify nodeVersion
* Optimize logging
* Update dependencies
* Update URL in `.editorconfig`
* Move Changelog from `README` to `CHANGELOG`
* Add link to LICENSE file in `README`
* Fix Update instructions in `README`

## [1.4.3](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.2...v1.4.3) 2024-10-28 - Maintenance update

* Add linting for Markdown
* Update dependencies
* Add `eslint-plugin-import`
* Remove unused `eslint-plugin-prettier`
* Switch to flat config for prettier and stylelint

## [1.4.2](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.1...v1.4.2) 2024-08-27 - Maintenance update

* Upgrade ESLint to v9
* Switch to ESLint flat config
* Update dependencies
* Disable validating JavaScript, CSS and JSON by super-linter

## [1.4.1](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.4.0...v1.4.1) 2024-01-01 - Maintenance update

* Update dependencies
* Update ESLint env
* Replace eslint-plugin-json by eslint-plugin-jsonc
* Update URLs to MagicMirror project

## [1.4.0](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.3.0...v1.4.0) 2023-10-10

* MODIFIED: Replace external package `node-fetch` by internal `fetch` - With this change, node version 18 or newer is required.

## [1.3.0](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.2.0...v1.3.0) 2022-03-07

* MODIFIED: Reduction of linting issues #158

## [1.2.0](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.1.0...v1.2.0) 2022-02-24

* ADDED: Basic auth support. #138
* MODIFIED: Introduction of Super-Linter and with it a large number of code adjustments (which should have no functional impact). #147

## [1.1.0](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.0.9...v1.1.0) 2022-02-11

* ADDED: Vertical Autosizing, Hidden Footer and Space right of items in week/month view #128
* MODIFIED: Replace deprecated package `request` by `node-fetch` #135
* FIXED: `git clone` problem with Windows #137

## [1.0.9](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.0.8...v1.0.9) 2020-02-14

* ADDED: `positionOrder` of `view`. now you can change the order of that view in region(position) against other modules.

## [1.0.8](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.0.7...v1.0.8) 2020-02-13

* ADDED: `isRecurring` property to `event` object. now you can check this event is recurred or not. You can use this in `filter/sort/transform` callbacks. and CSS class `recurred` will be added to that event.

## [1.0.7](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.0.6...v1.0.7) 2020-01-31

* MODIFIED: Default value of `maxItems` to `1000` from `100` to avoid frequently asking issue of `events of nowadays are not shown`
* MODIFIED: Automatically fixing of unofficial URI from `webcal://` URL to `http://`.

## [1.0.6](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.0.5...v1.0.6) 2019-12-12

* ADDED: `title` of view can have callback function as a value. Now you can make view title contextually

```js
title: "My Weekly",
```

or

```js
title: (mObj) => { // moment object for first slot of view.
  return mObj.format("[My Weekly:] Wo")
},
// This will show "My Weekly: 49TH" as module title.
```

## [1.0.5](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.0.4...v1.0.5) 2019-08-23

* ADDED: can display name of Month (e.g: August) in `month` view (`monthFormat:"MMMM"`)

## [1.0.4](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.0.3...v1.0.4) 2019-03-26

* ADDED: event property `ms_busystatus` is added. (Thanks to @klaernie for the PR)

## [1.0.3](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.0.2...v1.0.3) 2019-03-25

* FIXED: calendar filter is implemented (Sorry, I've totally forgotten it).

## [1.0.2](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.0.1...v1.0.2) 2019-02-14

* FIXED: not visible in second or followed pages of MMM-pages.

## [1.0.1](https://github.com/MagicMirrorModules/MMM-CalendarExt2/compare/v1.0.0...v1.0.1) 2019-02-11

* `view:transform()` is added, now you can modify event value as your wish.
