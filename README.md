# Thunderstorm Bootstrap

Clone source for a new Thunderstorm product. Sign-in is the org IdP. Product spec lives in Beamz, not `_docs/specs`.

**Use BAI only.** `bai` is `bash build-and-install.sh` from this repo root. Root scripts are hooks: they shallow-clone `serviceVersion` from [`thunder-scripts.json`](thunder-scripts.json) into `.cache/nu-art-service` and exec there. Do not copy that logic into a product.

```bash
git clone --recurse-submodules git@github.com:nu-art-js/thunderstorm-bootstrap.git
cd thunderstorm-bootstrap
bash build-and-install.sh init
```

Submodules: `_thunderstorm`, `_thunderstorm-ext` (idp-client). Empty either means the tree cannot compile.

Confirm after init:

```bash
node -p "require('./node_modules/@nu-art/build-and-install/package.json').version"
# must be 0.500.x
```

Never `bai -i -up=<subset>`. Host tools: `cpio` and `rsync`. Docker is required for `bai -l` and product e2e.

Placeholders (`replace-local`, `replace-staging`, `replace-prod`, `replace-idp-service-id`, MCP key) are filled by the new-product skill after clone. Do not invent GCP, Atlas, or domain steps in this repo.
