# ---------------------------------------------------------------------------
# CSAMA 2027 — Woodpecker CI build & deploy image
#
# This image is the runtime the Woodpecker pipeline (.woodpecker.yml) uses to:
#   1. build the site as a static export (NEXT_EXPORT=1, see next.config.ts)
#   2. publish the generated ./out directory to the `gh-site` branch
#      (the publish logic is inlined in .woodpecker.yml)
#
# Woodpecker clones the repository into the workspace (/source) before the
# step runs, so nothing repo-related is baked into the image: it only pins
# the Node version and adds git. Rebuild/push it only when you change the
# Node version or add a system package.
#
# Build and push to your registry:
#   docker build -t <registry>/csama2027:latest .
#   docker push  <registry>/csama2027:latest
# ---------------------------------------------------------------------------

FROM node:22-alpine

# git: deploy/publish-gh-site.sh pushes the gh-site branch
RUN apk add --no-cache git

# Woodpecker's default workspace: the repo is cloned here
WORKDIR /source
