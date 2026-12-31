# ---------------------------------------------------------------------------
# CSAMA 2027 - Woodpecker CI build & deploy image
#
#   docker build -t <registry>/csama2027:latest .
#   docker push  <registry>/csama2027:latest
#
# ---------------------------------------------------------------------------

FROM node:22-alpine

# git: the pipeline pushes the gh-site branch
RUN apk add --no-cache git

WORKDIR /deps
COPY package.json package-lock.json ./
RUN npm ci \
    && sha256sum package-lock.json | cut -d' ' -f1 > /deps/lockfile.sha256

WORKDIR /source
