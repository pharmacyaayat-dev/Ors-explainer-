# Free Android Development Workflow

This project can be edited and rendered from an Android phone without creating a GitHub Codespace or installing a Linux environment.

## Cost rule

- Do not create a Codespace: it is a metered cloud computer and may incur charges.
- Do not enable paid Copilot usage or paid Actions overages.
- Keep the repository public if you want to use GitHub's free standard hosted-runner allowance for public repositories.
- Check the account's billing and usage page before enabling any optional paid service: https://github.com/settings/billing/summary

## Phone workflow

### 1. AI-assisted coding
Use ChatGPT with the connected GitHub repository to inspect code, propose changes, and make explicitly requested repository edits. This does not require a local model or a Codespace.

### 2. Manual editing
Open the repository in VS Code for the Web:
https://vscode.dev/github/pharmacyaayat-dev/Ors-explainer-

Edit files, review the diff, and commit changes to the `main` branch. On a phone, use Chrome's Desktop site mode and landscape orientation if the editor layout is cramped.

### 3. Build and render
The existing workflow is:
`.github/workflows/render-video.yml`

It supports manual execution (`workflow_dispatch`) and automatically runs after changes to `jobs/active.json`, `src/**`, `package.json`, `remotion.config.ts`, `tsconfig.json`, or the workflow itself.

Open Actions:
https://github.com/pharmacyaayat-dev/Ors-explainer-/actions

Choose **Render requested video** → **Run workflow** → branch `main` → **Run workflow**. When it succeeds, open the run and download the `aayat-video` artifact.

The workflow currently uses a GitHub-hosted standard runner, installs Node dependencies, runs `npm run render`, and uploads `out/aayat-ad.mp4` for seven days.

## Important limitations

- VS Code for the Web is an editor, not a full cloud terminal/build machine.
- ChatGPT provides the AI coding-agent role in this no-Codespaces setup; AI assistance is not embedded inside VS Code.
- GitHub Actions performs the render remotely. For public repositories, standard hosted runners are included at no charge under GitHub's public-repository policy. Keep an eye on account billing and do not enable paid overages.
- Downloading the final MP4 uses phone storage. You can also leave it as a GitHub Actions artifact until you need it.
