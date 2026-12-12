---
title: "Automating Unity CI/CD with GitHub Actions: from testing to deployment"
description: Two GitHub Actions workflows for Unity with GameCI. One runs the tests, the other builds the project for each platform.
date: 2025-01-31
draft: false
---

_First published on Medium in January 2025. Updated in December 2026 with a few corrections. The action versions are from 2025, so check for newer ones before you copy the code._

Building and testing Unity projects by hand takes time and it is easy to make mistakes. GitHub Actions lets you create CI/CD pipelines directly in your repository. In this guide we'll set up two workflows for a Unity project, automated testing and cross-platform builds, and look at how to extend them with store uploads and beta distribution.

- [Full code example on GitHub](https://github.com/TRavi107/Unity-CICD-Test)
- [GameCI documentation](https://game.ci/docs/github/getting-started)

## 1. Why automate Unity workflows?

- **Consistency**: builds and tests run the same way every time.
- **Speed**: tasks run in parallel, for example several test modes or platforms at once.
- **Visibility**: test results, coverage reports and builds are stored as artifacts.
- **Scalability**: you can add new platforms (Android, iOS) later.

### What is a matrix strategy?

The matrix lets you run jobs in parallel with different configurations. In these workflows it is used to:

- Test in different modes, such as `editmode` and `playmode`.
- Build for different platforms, such as `StandaloneWindows`, `Android` and `iOS`.

The examples start with one option each. Add more to the matrix when you need them.

## 2. Workflow 1: automated testing

This workflow runs Unity tests on every pull request to the main branch.

### Step 1: check out the code with Git LFS

```yaml
- uses: actions/checkout@v4
  with:
    lfs: true # Fetch large files (e.g., Unity assets)
```

Unity projects often use Git LFS (Large File Storage) for textures, models and audio files. The `lfs: true` flag makes sure these files are downloaded too.

### Step 2: cache the Unity Library

```yaml
- uses: actions/cache@v3
  with:
    path: ${{ matrix.projectPath }}/Library
    key: Library-${{ matrix.projectPath }}
```

The Unity `Library` folder contains imported assets and temporary files. Caching it makes the workflow faster because files from earlier runs are reused.

### Step 3: run tests and generate coverage

```yaml
- uses: game-ci/unity-test-runner@v4
  env:
    UNITY_LICENSE: ${{ secrets.UNITY_LICENSE }}
  with:
    testMode: ${{ matrix.testMode }} # e.g., "editmode"
    coverageOptions: "generateHtmlReport;generateBadgeReport"
```

`testMode` can be:

- `editmode`: tests run in the Unity Editor without starting the game, for example to check scripts.
- `playmode`: tests run in the Editor's play mode, so they can simulate gameplay.

`coverageOptions` generates an HTML report and a coverage badge.

### What are GitHub secrets?

Secrets such as `${{ secrets.UNITY_LICENSE }}` are encrypted values stored in your repository settings. They keep credentials like your Unity license out of the workflow files.

To set them up:

1. Go to your GitHub repo, then **Settings → Secrets and variables → Actions**.
2. Add `UNITY_LICENSE`, `UNITY_EMAIL` and `UNITY_PASSWORD`.

### Step 4: upload test results

```yaml
- uses: actions/upload-artifact@v4
  if: always() # Upload even if tests fail
  with:
    name: Test results for ${{ matrix.testMode }}
    path: ${{ steps.tests.outputs.artifactsPath }}
```

`if: always()` uploads the results even if the tests fail, so you can use them for debugging.

### Step 5: upload coverage reports

```yaml
- uses: actions/upload-artifact@v4
  with:
    name: Coverage results for ${{ matrix.testMode }}
    path: ${{ steps.tests.outputs.coveragePath }}
```

Coverage reports show which parts of the code are not tested.

### Complete code for test.yml

Create `test.yml` in the `.github/workflows` directory.

```yaml
name: Test Project

on:
  pull_request:
    branches: ["main"]

jobs:
  testAllModes:
    name: Test in ${{ matrix.testMode }}
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        projectPath: ["."]
        testMode: ["editmode"]

    steps:
      - uses: actions/checkout@v4
        with:
          lfs: true

      - uses: actions/cache@v3
        with:
          path: ${{ matrix.projectPath }}/Library
          key: Library-${{ matrix.projectPath }}
          restore-keys: Library-

      - uses: game-ci/unity-test-runner@v4
        id: tests
        env:
          UNITY_LICENSE: ${{ secrets.UNITY_LICENSE }}
          UNITY_EMAIL: ${{ secrets.UNITY_EMAIL }}
          UNITY_PASSWORD: ${{ secrets.UNITY_PASSWORD }}
        with:
          projectPath: ${{ matrix.projectPath }}
          testMode: ${{ matrix.testMode }}
          artifactsPath: ${{ matrix.testMode }}-artifacts
          githubToken: ${{ secrets.GITHUB_TOKEN }}
          coverageOptions: "generateAdditionalMetrics;generateHtmlReport;generateBadgeReport;assemblyFilters:+my.assembly.*"

      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: Test results for ${{ matrix.testMode }}
          path: ${{ steps.tests.outputs.artifactsPath }}

      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: Coverage results for ${{ matrix.testMode }}
          path: ${{ steps.tests.outputs.coveragePath }}
```

[View test.yml on GitHub](https://github.com/TRavi107/Unity-CICD-Test/blob/main/.github/workflows/test.yml)

## 3. Workflow 2: cross-platform builds

This workflow builds the Unity project for the chosen platforms on every push to main.

### Step 1: check out the full Git history

```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0 # Fetch all commits
```

By default GameCI works out the build version from your Git history and tags, so it needs all the commits.

### Step 2: cache the Library for each platform

```yaml
- uses: actions/cache@v3
  with:
    path: Library
    key: Library-${{ matrix.targetPlatform }}
```

Windows and Android builds generate different files. Separate caches prevent conflicts.

### Step 3: free disk space for Android

```yaml
- if: matrix.targetPlatform == 'Android'
  uses: jlumbroso/free-disk-space@v1.3.1
```

Android builds need a lot of disk space. This step only runs when `Android` is in the matrix.

### Step 4: build the project

```yaml
- uses: game-ci/unity-builder@v4
  with:
    targetPlatform: ${{ matrix.targetPlatform }}
```

Some of the supported platforms:

- `StandaloneWindows`: Windows executable (`.exe`).
- `WebGL`: runs in the browser.
- `iOS` and `Android`: mobile platforms, these need extra setup.

### Step 5: upload the build

```yaml
- uses: actions/upload-artifact@v4
  with:
    name: Build-${{ matrix.targetPlatform }}
    path: build/${{ matrix.targetPlatform }}
```

You can download builds directly from GitHub or use them in a deployment step, for example to itch.io.

### Complete code for build.yml

Create `build.yml` in the `.github/workflows` directory.

```yaml
name: Build project

on:
  push:
    branches: ["main"]

jobs:
  buildForAllSupportedPlatforms:
    name: Build for ${{ matrix.targetPlatform }}
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        targetPlatform: ["StandaloneWindows"]

    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
          lfs: true

      - uses: actions/cache@v3
        with:
          path: Library
          key: Library-${{ matrix.targetPlatform }}
          restore-keys: Library-

      - if: matrix.targetPlatform == 'Android'
        uses: jlumbroso/free-disk-space@v1.3.1

      - uses: game-ci/unity-builder@v4
        env:
          UNITY_LICENSE: ${{ secrets.UNITY_LICENSE }}
          UNITY_EMAIL: ${{ secrets.UNITY_EMAIL }}
          UNITY_PASSWORD: ${{ secrets.UNITY_PASSWORD }}
        with:
          targetPlatform: ${{ matrix.targetPlatform }}

      - uses: actions/upload-artifact@v4
        with:
          name: Build-${{ matrix.targetPlatform }}
          path: build/${{ matrix.targetPlatform }}
```

[View build.yml on GitHub](https://github.com/TRavi107/Unity-CICD-Test/blob/main/.github/workflows/build.yml)

## 4. Next steps

Testing and builds are the base. From here you can add deployment to the same pipeline.

- **Google Play and App Store**: use [Fastlane](https://fastlane.tools/) to upload the `.aab` (Android) or `.ipa` (iOS) after a successful build. GameCI has a [guide for Android](https://game.ci/docs/github/deployment/android).
- **Steam**: use [SteamCMD](https://developer.valvesoftware.com/wiki/SteamCMD) to upload builds. GameCI has a [guide for Steam](https://game.ci/docs/github/deployment/steam).
- **itch.io and others**: use the platform's own command line tool or API.

You can also add crash reporting, for example [Sentry](https://sentry.io/), and read the [GameCI documentation](https://game.ci/docs) for things like custom Docker images.
