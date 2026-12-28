# Deployment troubleshooting

## Release and recovery

Use the repository's Node 22 wrapper and the named GitHub and Vercel credential profiles. Confirm the intended commit is on `origin/main` before publishing. Run the credential preflight, then use `npm run release:production` with scoped credentials.

The wrapper creates a detached checkout, scans it, stages a Vercel deployment without binding the domain, checks its identity and runs the staged probes. Promotion is followed by canonical smoke tests and an identity check. The commit-specific release checkpoint lives outside the checkout.

If a staged probe or production check fails, diagnose the failed phase and use `npm run release:resume` with the same scoped credentials. The wrapper reuses the saved deployment and revalidates the production alias. Never promote around a failed check or start a second deployment to address a cleanup warning.

## Windows checkout cleanup

Git owns removal of the detached working tree. Windows can keep a handle on the empty root after Git has removed its registration. The wrapper checks the exact path against Git, retries transient file locks with bounded backoff and marks any still-locked empty directory for the next release. The marker contains no credentials.

An empty-directory warning leaves the deployment outcome intact. A remaining registration, unexpected file or replaced path needs inspection. Check `git worktree list --porcelain` and the reported path. Preserve any nonempty checkout for review. Never run a global prune or delete environment files to resolve a checkout warning.

A cleanup error after promotion does not establish production status. Confirm the checkpoint is `production_verified` for the expected commit, deployment ID and canonical URL. Use resume if the live binding needs revalidation.

## Service routes

Keep TLS verification enabled. Check GitHub, Vercel control, staged access and the production domain independently. Use the wrapper's bounded route selection and retain the full staged and production checks.

New releases keep per-commit checkpoints in `.tmp/release-state/` and disposable checkouts in `.tmp/release-worktrees/`. Keep the checkpoint until production verification completes. Resume from the same repository and commit.
