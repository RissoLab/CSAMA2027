# ---------------------------------------------------------------------------
# CSAMA 2027 — Woodpecker CI build & deploy image
#
# This image is the runtime the Woodpecker pipeline (.woodpecker.yml) uses to:
#   1. build the site as a static export (NEXT_EXPORT=1, see next.config.ts)
#   2. publish the generated ./out directory to the `gh-site` branch
#      (the publish logic is inlined in .woodpecker.yml)
#
# The site's npm dependencies are baked into the image at /deps/node_modules,
# so the pipeline does NOT run `npm ci`. REBUILD + REPUSH the image whenever
# package.json or package-lock.json change — the pipeline refuses to build
# with a stale image (it compares the lockfile hash baked here against the
# one in the repo):
#
#   docker build -t <registry>/csama2027:latest .
#   docker push  <registry>/csama2027:latest
#
# Note: native packages (e.g. @next/swc) are platform-specific, so build the
# image on the same architecture as the Woodpecker agent (from an ARM Mac for
# an x86 agent: docker buildx build --platform linux/amd64 ...).
# ---------------------------------------------------------------------------

FROM node:22-alpine

# git: the pipeline pushes the gh-site branch
RUN apk add --no-cache git

# Bake the site's npm dependencies (installed from the lockfile) into /deps
# and record the lockfile hash for the staleness check in the pipeline.
# The repo itself is NOT baked in: Woodpecker clones it fresh into the
# workspace on every run.
WORKDIR /deps
COPY package.json package-lock.json ./
RUN npm ci \
    && sha256sum package-lock.json | cut -d' ' -f1 > /deps/lockfile.sha256

# Woodpecker's workspace (v1/v2 default): the repo is cloned here
WORKDIR /source
